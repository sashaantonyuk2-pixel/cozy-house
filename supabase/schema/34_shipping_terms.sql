-- 34 · Shipping terms: ships in 1–2 business days, delivery 3–5 business days; no "ships from Ukraine" anywhere.
--      Only custom paintings and handwoven pieces ship internationally (texts in the code). Replaces the texts of 33.
create or replace function private.quote_order(c jsonb, items jsonb)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare it jsonb; pr record; out_items jsonb := '[]'::jsonb; tot numeric := 0; q int;
        o jsonb; chosen jsonb; pick text; opt_out jsonb; line jsonb; v jsonb; v_price numeric; v_sku text; v_stock int; v_name text;
        st jsonb; num text; v_std numeric; v_exp numeric; exp_on boolean; is_exp boolean;
        ship numeric; rate numeric; taxable numeric; dlabel text; tax numeric;
begin
  c := coalesce(c, '{}'::jsonb);
  if coalesce(btrim(c->>'name'), '') = '' then raise exception 'BAD_FIELD:name'; end if;
  if coalesce(c->>'email', '') !~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' then raise exception 'BAD_FIELD:email'; end if;
  if char_length(regexp_replace(coalesce(c->>'phone', ''), '\D', '', 'g')) < 10 then raise exception 'BAD_FIELD:phone'; end if;
  if coalesce(btrim(c->>'address'), '') !~ '[0-9]' or coalesce(c->>'address', '') !~ '[A-Za-z]' then raise exception 'BAD_FIELD:address'; end if;
  if coalesce(btrim(c->>'city'), '') = '' then raise exception 'BAD_FIELD:city'; end if;
  if coalesce(c->>'state', '') !~ '^[A-Z]{2}$' then raise exception 'BAD_FIELD:state'; end if;
  if coalesce(c->>'zip', '') !~ '^\d{5}(-\d{4})?$' then raise exception 'BAD_FIELD:zip'; end if;
  if char_length(coalesce(c->>'address2', '')) > 100 then raise exception 'BAD_FIELD:address2'; end if;
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) = 0 or jsonb_array_length(items) > 100 then raise exception 'BAD_ITEMS'; end if;
  c := c || jsonb_build_object('email', lower(btrim(c->>'email')));

  for it in select * from jsonb_array_elements(items) loop
    begin q := (it->>'qty')::int; exception when others then q := null; end;
    if q is null or q < 1 or q > 999 then raise exception 'BAD_QTY'; end if;
    select p.id, p.name, p.sku, p.price, p.stock, p.active, p.options, p.variants, p.lead_min, p.lead_max into pr from public.products p where p.id = it->>'id';
    if not found or not pr.active then raise exception 'UNAVAILABLE:%', left(coalesce(it->>'name', 'item'), 120); end if;
    chosen := case when jsonb_typeof(it->'opt') = 'object' then it->'opt' else '{}'::jsonb end;
    opt_out := '{}'::jsonb;
    for o in select * from jsonb_array_elements(coalesce(pr.options, '[]'::jsonb)) loop
      if jsonb_array_length(coalesce(o->'values', '[]'::jsonb)) = 0 then continue; end if;
      pick := chosen->>(o->>'name');
      if pick is null or not (o->'values') ? pick then raise exception 'OPTION_REQUIRED:%:%', pr.name, o->>'name'; end if;
      opt_out := opt_out || jsonb_build_object(o->>'name', pick);
    end loop;
    v_price := pr.price; v_sku := pr.sku; v_stock := pr.stock; v_name := pr.name;
    if jsonb_array_length(coalesce(pr.variants, '[]'::jsonb)) > 0 then
      select e into v from jsonb_array_elements(pr.variants) e where e->'o' = opt_out limit 1;
      if v is null then raise exception 'OPTION_REQUIRED:%:variant', pr.name; end if;
      v_price := coalesce((v->>'price')::numeric, pr.price);
      v_sku := coalesce(nullif(v->>'sku', ''), pr.sku);
      v_stock := coalesce((v->>'stock')::int, 0);
      v_name := pr.name || ' (' || (select string_agg(value, ', ') from jsonb_each_text(opt_out)) || ')';
    end if;
    if v_stock < q then raise exception 'OUT_OF_STOCK:%:%', v_name, v_stock; end if;
    line := jsonb_build_object('id', pr.id, 'name', pr.name, 'sku', v_sku, 'price', v_price, 'qty', q);
    if opt_out <> '{}'::jsonb then line := line || jsonb_build_object('opt', opt_out); end if;
    if pr.lead_max is not null then line := line || jsonb_build_object('lead', jsonb_build_array(pr.lead_min, pr.lead_max)); end if;
    out_items := out_items || jsonb_build_array(line);
    tot := tot + v_price * q;
  end loop;

  select coalesce(s.data, '{}'::jsonb) into st from public.store_settings s where s.id = 1;
  st := coalesce(st, '{}'::jsonb);
  num := st->>'shipStandard'; v_std := case when num ~ '^\d+(\.\d+)?$' then num::numeric else 12 end;
  num := st->>'shipExpress';  v_exp := case when num ~ '^\d+(\.\d+)?$' then num::numeric else 25 end;
  exp_on := coalesce(st->>'expressOn', '') in ('true', '1');
  is_exp := exp_on and coalesce(c->>'delivery', '') ~* 'express';
  -- labels follow the shop's shipping terms (Settings → Доставка): business days on the way, "3–5" style
  if is_exp then ship := v_exp; dlabel := 'Express shipping (' || coalesce(replace(substring(st->>'shipExpDays' from '\d+\s*[–-]\s*\d+'), '-', '–'), substring(st->>'shipExpDays' from '\d+'), '1–2') || ' business days)';
  else ship := v_std; dlabel := 'Standard shipping (' || coalesce(replace(substring(st->>'shipStdDays' from '\d+\s*[–-]\s*\d+'), '-', '–'), substring(st->>'shipStdDays' from '\d+'), '3–5') || ' business days)'; end if;
  num := st->'taxRates'->>(c->>'state');
  rate := case when num ~ '^\d+(\.\d+)?$' then least(num::numeric, 20) else 0 end;
  taxable := tot + case when coalesce(st->>'taxShipping', '') in ('true', '1') then ship else 0 end;
  tax := round(taxable * rate / 100, 2);
  return jsonb_build_object('customer', c || jsonb_build_object('delivery', dlabel), 'items', out_items,
    'subtotal', tot, 'shipping', ship, 'tax_rate', rate, 'tax', tax, 'total', tot + ship + tax, 'currency', 'USD');
end $$;

update public.store_settings set data = (data - 'shipFrom') || jsonb_build_object(
  'shipPrep', '1–2', 'shipStdDays', '3–5', 'shipExpDays', '1–2',
  'promo', 'Ships in 1–2 business days · Delivery in 3–5 business days · 14-day returns',
  'deliveryOptions', E'Standard shipping (3–5 business days)\nExpress shipping (1–2 business days)',
  'aboutStory', replace(data->>'aboutStory', 'In-stock orders ship from Ukraine within 1–3 business days and usually arrive in 10–21 days.', 'In-stock orders ship within 1–2 business days and arrive in 3–5 business days.'),
  'aboutValues', replace(data->>'aboutValues', 'In-stock orders ship from Ukraine within 1–3 business days; delivery takes about 10–21 days.', 'In-stock orders ship within 1–2 business days; delivery takes 3–5 business days.'),
  'deliveryText', replace(replace(data->>'deliveryText',
      'We pack and ship every order from Ukraine within 1–3 business days after confirmation.', 'We pack and ship every order within 1–2 business days after confirmation.'),
      'Standard shipping — about 10–21 days to the U.S., $15.', 'Standard shipping — 3–5 business days, $15.'))
where id = 1;
