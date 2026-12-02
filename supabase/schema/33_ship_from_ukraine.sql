-- 33 · Orders ship from Ukraine: delivery labels in orders come from the shipping terms in settings; shop texts updated.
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
  -- labels follow the shop's shipping terms (Settings → Доставка): days on the way, "10–21" style
  if is_exp then ship := v_exp; dlabel := 'Express shipping (' || coalesce(replace(substring(st->>'shipExpDays' from '\d+\s*[–-]\s*\d+'), '-', '–'), substring(st->>'shipExpDays' from '\d+'), '4–7') || ' days)';
  else ship := v_std; dlabel := 'Standard shipping (' || coalesce(replace(substring(st->>'shipStdDays' from '\d+\s*[–-]\s*\d+'), '-', '–'), substring(st->>'shipStdDays' from '\d+'), '10–21') || ' days)'; end if;
  num := st->'taxRates'->>(c->>'state');
  rate := case when num ~ '^\d+(\.\d+)?$' then least(num::numeric, 20) else 0 end;
  taxable := tot + case when coalesce(st->>'taxShipping', '') in ('true', '1') then ship else 0 end;
  tax := round(taxable * rate / 100, 2);
  return jsonb_build_object('customer', c || jsonb_build_object('delivery', dlabel), 'items', out_items,
    'subtotal', tot, 'shipping', ship, 'tax_rate', rate, 'tax', tax, 'total', tot + ship + tax, 'currency', 'USD');
end $$;

-- shipping terms and the shop texts that mentioned «1–2 business days» / the U.S. warehouse
update public.store_settings set data = data || jsonb_build_object(
  'shipFrom', 'Ukraine', 'shipPrep', '1–3', 'shipStdDays', '10–21', 'shipExpDays', '4–7',
  'promo', 'Ships from Ukraine · Delivery in 10–21 days · 14-day returns',
  'deliveryOptions', E'Standard shipping (10–21 days)\nExpress shipping (4–7 days)',
  'aboutStory', replace(data->>'aboutStory', 'In-stock orders ship from our U.S. warehouse within 1–2 business days.', 'In-stock orders ship from Ukraine within 1–3 business days and usually arrive in 10–21 days.'),
  'aboutValues', replace(data->>'aboutValues', 'In-stock orders ship from the U.S. within 1–2 business days.', 'In-stock orders ship from Ukraine within 1–3 business days; delivery takes about 10–21 days.'),
  'deliveryText', replace(replace(replace(data->>'deliveryText',
      'We pack and ship every order within 1–2 business days after confirmation.', 'We pack and ship every order from Ukraine within 1–3 business days after confirmation.'),
      'Standard shipping — 3–5 business days, $15.', 'Standard shipping — about 10–21 days to the U.S., $15. You get a tracking number as soon as your order ships.'),
      'Express shipping (1–2 business days) is offered at checkout when available.', 'Express shipping is offered at checkout when available.'))
where id = 1;

-- custom pieces: the delivery date is entered by hand when shipping
alter table public.art_requests add column if not exists delivery_eta date;
grant update (delivery_eta) on public.art_requests to authenticated;
create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'ship_min', r.ship_min, 'ship_max', r.ship_max, 'delivery_eta', case when r.status in ('shipped','delivered') then r.delivery_eta end,
    'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
    'shipped_at', r.shipped_at, 'delivered_at', r.delivered_at, 'cancelled_from', r.cancelled_from, 'cancelled_at', r.cancelled_at,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;

-- made-to-order items can't be returned
create or replace function private.return_guard() returns trigger
language plpgsql security definer set search_path to '' as $$
declare o record; base timestamptz; days int; num text; it jsonb; oi jsonb; idx int; q int; out_items jsonb := '[]'::jsonb; m jsonb;
  g text := coalesce(current_setting('app.guest_return', true), ''); guest boolean; gtok text; prefix text;
begin
  guest := g <> '' and split_part(g, ':', 1) = new.order_id::text;
  gtok := case when guest then split_part(g, ':', 2) end;
  select * into o from public.orders where id = new.order_id;
  if not found then raise exception 'NOT_YOUR_ORDER'; end if;
  if not guest and (o.user_id is null or o.user_id is distinct from auth.uid()) then raise exception 'NOT_YOUR_ORDER'; end if;
  if o.status <> 'completed' then raise exception 'NOT_DELIVERED'; end if;
  select s.data->>'returnDays' into num from public.store_settings s where s.id = 1;
  days := case when num ~ '^\d{1,3}$' then num::int else 14 end;
  base := coalesce(o.delivered_at, now());
  if now() > base + make_interval(days => days) then raise exception 'RETURN_WINDOW_CLOSED'; end if;
  if exists (select 1 from public.return_requests r where r.order_id = new.order_id and r.status <> 'rejected') then raise exception 'ALREADY_REQUESTED'; end if;
  if jsonb_typeof(new.items) <> 'array' or jsonb_array_length(new.items) = 0 then raise exception 'NO_ITEMS'; end if;
  for it in select * from jsonb_array_elements(new.items) loop
    begin idx := (it->>'i')::int; q := (it->>'qty')::int; exception when others then raise exception 'BAD_ITEM'; end;
    oi := o.items->idx;
    if oi is null or q is null or q < 1 or q > coalesce((oi->>'qty')::int, 0) - coalesce((oi->>'cancelled_qty')::int, 0) then raise exception 'BAD_ITEM'; end if;
    if jsonb_typeof(oi->'lead') = 'array' then raise exception 'MADE_TO_ORDER'; end if;
    out_items := out_items || jsonb_build_array(jsonb_build_object('i', idx, 'id', oi->>'id', 'name', oi->>'name', 'sku', oi->>'sku', 'price', oi->'price', 'qty', q)
                 || case when oi ? 'opt' then jsonb_build_object('opt', oi->'opt') else '{}'::jsonb end);
  end loop;
  if jsonb_typeof(new.media) <> 'array' or jsonb_array_length(new.media) < 1 then raise exception 'NO_MEDIA'; end if;
  prefix := case when guest then 'guest/' || gtok || '/' else auth.uid()::text || '/' end;
  for m in select * from jsonb_array_elements(new.media) loop
    if jsonb_typeof(m) <> 'string' or left(m #>> '{}', char_length(prefix)) <> prefix or char_length(m #>> '{}') > 200 then raise exception 'BAD_MEDIA'; end if;
  end loop;
  new.items := out_items; new.user_id := case when guest then o.user_id else auth.uid() end; new.status := 'requested'; new.seller_note := null; new.created_at := now(); new.updated_at := now();
  new.free_return := new.reason in ('defective', 'poor_condition', 'wrong_item');
  new.details := nullif(btrim(coalesce(new.details, '')), '');
  return new;
end; $$;

update public.store_settings set data = jsonb_set(data, '{returnsText}', to_jsonb(replace(data->>'returnsText',
  E'## 8. Items We Can''t Accept\n- Candles that have been burned',
  E'## 8. Items We Can''t Accept\n- Made-to-order and custom items (custom paintings, handwoven pieces and anything marked “Made to order”). If one arrives damaged, message us within 48 hours of delivery with photos.\n- Candles that have been burned')))
where id = 1 and data->>'returnsText' like '%## 8. Items We Can''t Accept%';
