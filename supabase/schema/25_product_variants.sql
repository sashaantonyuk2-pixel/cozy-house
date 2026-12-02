-- 25 · Product variants: own SKU, stock, price and photo for every option combination
-- products.variants = [{"o":{"Color":"Sage"},"sku":"CHV-201-SGE","stock":5,"price":64,"img":2}, …]
--   o      — the exact option choice (same keys/values as products.options)
--   price  — optional, otherwise the product price
--   img    — optional index in products.images shown for this variant
-- When a product has variants, products.stock is always the sum of the variant stocks.

alter table public.products add column if not exists variants jsonb not null default '[]'::jsonb;
do $$ begin
  alter table public.products add constraint products_variants_array
    check (jsonb_typeof(variants) = 'array' and jsonb_array_length(variants) <= 200);
exception when duplicate_object then null; end $$;

-- clean the variant list and keep products.stock = sum of variant stocks
create or replace function private.product_variants_norm() returns trigger
language plpgsql set search_path to '' as $$
declare v jsonb; res jsonb := '[]'::jsonb; tot int := 0; s int; pr numeric; im int;
begin
  if jsonb_typeof(new.variants) is distinct from 'array' or jsonb_array_length(new.variants) = 0 then
    new.variants := '[]'::jsonb; return new;
  end if;
  for v in select * from jsonb_array_elements(new.variants) loop
    if jsonb_typeof(v) <> 'object' or jsonb_typeof(v->'o') <> 'object' or v->'o' = '{}'::jsonb then continue; end if;
    s  := greatest(coalesce(case when (v->>'stock') ~ '^-?\d+$' then (v->>'stock')::int end, 0), 0);
    pr := case when (v->>'price') ~ '^\d+(\.\d+)?$' then round((v->>'price')::numeric, 2) end;
    im := case when (v->>'img') ~ '^\d+$' then (v->>'img')::int end;
    res := res || jsonb_build_array(jsonb_strip_nulls(jsonb_build_object(
      'o', v->'o', 'sku', nullif(left(btrim(coalesce(v->>'sku', '')), 60), ''), 'stock', s, 'price', pr, 'img', im)));
    tot := tot + s;
  end loop;
  new.variants := res;
  if jsonb_array_length(res) > 0 then new.stock := tot; end if;
  return new;
end $$;
drop trigger if exists products_a_variants on public.products;
create trigger products_a_variants before insert or update on public.products
  for each row execute function private.product_variants_norm();

-- move stock of one order line: the chosen variant if the product has variants, otherwise the product
-- strict = true: refuse to go below zero (returns -1); otherwise clamp at zero
create or replace function private.stock_move(p_id text, p_opt jsonb, p_delta int, p_strict boolean default false)
returns int language plpgsql security definer set search_path to '' as $$
declare vs jsonb; i int; cur int; n int;
begin
  select variants into vs from public.products where id = p_id for update;
  if not found then return null; end if;
  if jsonb_array_length(coalesce(vs, '[]'::jsonb)) = 0 then
    if p_strict then
      update public.products set stock = stock + p_delta where id = p_id and stock + p_delta >= 0 returning stock into n;
      return coalesce(n, -1);
    end if;
    update public.products set stock = greatest(stock + p_delta, 0) where id = p_id returning stock into n;
    return n;
  end if;
  if jsonb_typeof(p_opt) is distinct from 'object' then return case when p_strict then -1 else 0 end; end if;
  select (e.n - 1)::int into i from jsonb_array_elements(vs) with ordinality e(v, n) where e.v->'o' = p_opt limit 1;
  if i is null then return case when p_strict then -1 else 0 end; end if;   -- variant no longer exists
  cur := coalesce((vs->i->>'stock')::int, 0);
  if p_strict and cur + p_delta < 0 then return -1; end if;
  n := greatest(cur + p_delta, 0);
  -- stock is listed so the low-stock alert (after update of stock) still fires; the trigger above recounts it
  update public.products set variants = jsonb_set(variants, array[i::text, 'stock'], to_jsonb(n)), stock = stock where id = p_id;
  return n;
end $$;
revoke all on function private.stock_move(text, jsonb, int, boolean) from public, anon, authenticated;

-- stock left for a line (variant or product)
create or replace function private.stock_left(p_id text, p_opt jsonb) returns int
language sql stable security definer set search_path to '' as $$
  select case when jsonb_array_length(p.variants) > 0
              then coalesce((select (e->>'stock')::int from jsonb_array_elements(p.variants) e where e->'o' = p_opt limit 1), 0)
              else p.stock end
  from public.products p where p.id = p_id
$$;

-- price, SKU and stock come from the chosen variant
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
  if is_exp then ship := v_exp; dlabel := 'Express shipping (1–2 business days)';
  else ship := v_std; dlabel := 'Standard shipping (3–5 business days)'; end if;
  num := st->'taxRates'->>(c->>'state');
  rate := case when num ~ '^\d+(\.\d+)?$' then least(num::numeric, 20) else 0 end;
  taxable := tot + case when coalesce(st->>'taxShipping', '') in ('true', '1') then ship else 0 end;
  tax := round(taxable * rate / 100, 2);
  return jsonb_build_object('customer', c || jsonb_build_object('delivery', dlabel), 'items', out_items,
    'subtotal', tot, 'shipping', ship, 'tax_rate', rate, 'tax', tax, 'total', tot + ship + tax, 'currency', 'USD');
end $$;

create or replace function private.prepare_order()
returns trigger language plpgsql security definer set search_path to '' as $$
declare q jsonb; it jsonb;
begin
  perform set_config('app.order_ctx', '1', true);
  q := private.quote_order(new.customer, new.items);
  for it in select * from jsonb_array_elements(q->'items') loop
    if private.stock_move(it->>'id', it->'opt', -(it->>'qty')::int, true) < 0 then
      raise exception 'OUT_OF_STOCK:%:%', it->>'name', coalesce(private.stock_left(it->>'id', it->'opt'), 0);
    end if;
  end loop;
  new.customer := q->'customer'; new.items := q->'items';
  new.subtotal := (q->>'subtotal')::numeric; new.shipping := (q->>'shipping')::numeric;
  new.tax_rate := (q->>'tax_rate')::numeric; new.tax := (q->>'tax')::numeric; new.total := (q->>'total')::numeric;
  new.status := 'new';
  new.carrier := null; new.tracking_number := null; new.shipped_at := null; new.delivery_eta := null; new.delivered_at := null; new.payment_status := 'unpaid'; new.payment_method := null; new.payment_ref := null; new.paid_amount := null; new.paid_at := null; new.refund_amount := null; new.refunded_at := null; new.admin_note := null;
  return new;
end $$;

create or replace function private.order_status_change()
returns trigger language plpgsql security definer set search_path to '' as $$
declare it jsonb; was_out boolean; now_out boolean; q int;
begin
  if new.status is distinct from old.status then
    if new.status = 'cancelled' and jsonb_array_length(coalesce(old.shipments, '[]'::jsonb)) > 0 then
      raise exception 'ALREADY_SHIPPED';
    end if;
    perform set_config('app.order_ctx', '1', true);
    was_out := old.status in ('cancelled','returned');
    now_out := new.status in ('cancelled','returned');
    if now_out and not was_out then
      for it in select * from jsonb_array_elements(new.items) loop
        q := greatest(coalesce((it->>'qty')::int, 0) - coalesce((it->>'cancelled_qty')::int, 0), 0);
        if q > 0 then perform private.stock_move(it->>'id', it->'opt', q); end if;
      end loop;
    elsif was_out and not now_out then
      for it in select * from jsonb_array_elements(new.items) loop
        q := greatest(coalesce((it->>'qty')::int, 0) - coalesce((it->>'cancelled_qty')::int, 0), 0);
        if q > 0 then perform private.stock_move(it->>'id', it->'opt', -q); end if;
      end loop;
    end if;
    if new.status = 'shipped' and new.shipped_at is null then new.shipped_at := now(); end if;
    if new.status = 'completed' then new.delivered_at := coalesce(new.delivered_at, now());
    elsif old.status = 'completed' then new.delivered_at := null; end if;
    if new.status = 'returned' then new.returned_at := now(); elsif old.status = 'returned' then new.returned_at := null; new.return_reason := null; end if;
  end if;
  return new;
end $$;

create or replace function public.seller_cancel_items(p_order bigint, p_lines jsonb, p_reason text default 'Out of stock')
returns jsonb language plpgsql security definer set search_path to '' as $$
declare o record; v_items jsonb; l jsonb; idx int; q int; it jsonb; rem int; v_sub numeric := 0; v_ship numeric; v_taxable numeric; v_tax numeric; st jsonb; old_total numeric; all_gone boolean; v_done boolean;
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  select * into o from public.orders where id = p_order for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if o.status not in ('new','confirmed') then raise exception 'NOT_CANCELLABLE'; end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) = 0 then raise exception 'NO_ITEMS'; end if;
  v_items := o.items; old_total := o.total;
  for l in select * from jsonb_array_elements(p_lines) loop
    begin idx := (l->>'i')::int; q := (l->>'qty')::int; exception when others then raise exception 'BAD_ITEM'; end;
    it := v_items->idx;
    if it is null or q is null or q < 1 then raise exception 'BAD_ITEM'; end if;
    rem := coalesce((it->>'qty')::int, 0) - coalesce((it->>'cancelled_qty')::int, 0) - private.order_shipped_qty(o.shipments, idx);
    if q > rem then raise exception 'TOO_MANY:%', it->>'name'; end if;
    it := it || jsonb_build_object('cancelled_qty', coalesce((it->>'cancelled_qty')::int, 0) + q, 'cancel_reason', left(coalesce(nullif(btrim(p_reason), ''), 'Out of stock'), 120));
    v_items := jsonb_set(v_items, array[idx::text], it);
    perform private.stock_move(it->>'id', it->'opt', q);
  end loop;
  select coalesce(sum((x->>'price')::numeric * greatest((x->>'qty')::int - coalesce((x->>'cancelled_qty')::int, 0), 0)), 0) into v_sub from jsonb_array_elements(v_items) x;
  all_gone := v_sub = 0;
  select coalesce(s.data, '{}'::jsonb) into st from public.store_settings s where s.id = 1;
  v_ship := case when all_gone then 0 else coalesce(o.shipping, 0) end;
  v_taxable := v_sub + case when coalesce(st->>'taxShipping', '') in ('true','1') then v_ship else 0 end;
  v_tax := round(v_taxable * coalesce(o.tax_rate, 0) / 100, 2);
  v_done := jsonb_array_length(o.shipments) > 0 and not exists (select 1 from jsonb_array_elements(v_items) with ordinality e(x, n)
              where (x->>'qty')::int - coalesce((x->>'cancelled_qty')::int, 0) - private.order_shipped_qty(o.shipments, (n - 1)::int) > 0);
  update public.orders as t set items = v_items, subtotal = v_sub, shipping = v_ship, tax = v_tax, total = v_sub + v_ship + v_tax,
         status = case when all_gone then 'cancelled' when v_done then 'shipped' else t.status end
   where t.id = p_order;
  return jsonb_build_object('total', v_sub + v_ship + v_tax, 'old_total', old_total, 'cancelled_all', all_gone,
    'refund_due', case when o.payment_status in ('paid','partially_refunded') then greatest(old_total - (v_sub + v_ship + v_tax), 0) else 0 end);
end $$;
