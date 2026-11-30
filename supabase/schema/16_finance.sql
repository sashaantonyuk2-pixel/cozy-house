-- =====================================================================
-- 16 · Finance (needs 04, 09, 14). Costs, expenses and profit — Seller Central → «Аналітика» → «Прибуток» / «Витрати». Owner only.
--   order_costs       — costs of one order (separate table: customers can read their own orders, but never these numbers)
--                       items {"<item index>": unit cost}, ship {"<package n>": cost} ("0" = order without packages),
--                       fee / pack (null = not set), extra [{name, amount}]
--   expenses          — general expenses (marketing etc.); monthly = repeats every month from «at» until «until»
--   finance_settings  — one row: payment fee rates, packaging per order, expense categories
--   private.order_costs_init()  — after insert on orders: remembers the purchase price of every item (product_suppliers.cost_price)
--                                 and the fee / packaging at the current rates, so later price changes don't rewrite old orders
--   costs_fill_missing()        — fills only empty purchase prices / fee / packaging in all orders from current values
--   order_cost_ship()           — cost of one package (entered when shipping)
--   finance_report()            — profit report for a period
-- Rules: sales tax is not income; cancelled orders have no revenue; refunds are subtracted (without their tax part; money returned
--   for items cancelled before shipping is not subtracted twice — the order total is already lower); returned goods go back to stock,
--   so their purchase cost is not counted, shipping stays; everything belongs to the date of the order.
-- Migration: finance_costs_expenses_report (30.11.2026)
-- =====================================================================
create table if not exists public.order_costs (
  order_id bigint primary key references public.orders(id) on delete cascade,
  items jsonb not null default '{}'::jsonb,
  ship jsonb not null default '{}'::jsonb,
  fee numeric(12,2),
  pack numeric(12,2),
  extra jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint order_costs_types_check check (jsonb_typeof(items) = 'object' and jsonb_typeof(ship) = 'object'
    and jsonb_typeof(extra) = 'array' and jsonb_array_length(extra) <= 20),
  constraint order_costs_money_check check (coalesce(fee, 0) >= 0 and coalesce(pack, 0) >= 0)
);
create table if not exists public.expenses (
  id bigint generated always as identity primary key,
  at date not null,
  category text not null check (char_length(category) between 1 and 40),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  amount numeric(12,2) not null check (amount > 0),
  monthly boolean not null default false,
  until date,
  created_at timestamptz not null default now(),
  constraint expenses_until_check check (until is null or monthly)
);
create index if not exists expenses_at_idx on public.expenses (at);
create table if not exists public.finance_settings (
  id int primary key default 1 check (id = 1),
  fee_pct numeric(6,3) not null default 0 check (fee_pct between 0 and 100),
  fee_fixed numeric(10,2) not null default 0 check (fee_fixed >= 0),
  pack numeric(10,2) not null default 0 check (pack >= 0),
  categories jsonb not null default '[{"id":"marketing","name":"Маркетинг"},{"id":"services","name":"Сервіси"},{"id":"photo","name":"Фото і контент"},{"id":"taxes","name":"Податки"},{"id":"other","name":"Інше"}]'::jsonb
    check (jsonb_typeof(categories) = 'array' and jsonb_array_length(categories) between 1 and 40)
);
insert into public.finance_settings (id) values (1) on conflict do nothing;

revoke all on public.order_costs, public.expenses, public.finance_settings from anon, authenticated;
grant select, insert, update on public.order_costs to authenticated;
grant select, insert, update, delete on public.expenses to authenticated;
grant select, update on public.finance_settings to authenticated;
alter table public.order_costs enable row level security;
alter table public.expenses enable row level security;
alter table public.finance_settings enable row level security;
create policy "Owner manages order costs" on public.order_costs for all to authenticated
  using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "Owner manages expenses" on public.expenses for all to authenticated
  using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "Owner manages finance settings" on public.finance_settings for all to authenticated
  using ((select private.is_owner())) with check ((select private.is_owner()));

-- purchase price of every item as {"<index>": price}, only where the product has one
create or replace function private.items_costs(p_items jsonb) returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_object_agg((e.n - 1)::text, s.cost_price), '{}'::jsonb)
    from jsonb_array_elements(p_items) with ordinality e(x, n)
    join public.product_suppliers s on s.product_id = e.x->>'id' and s.cost_price is not null;
$$;
revoke all on function private.items_costs(jsonb) from public, anon, authenticated;

create or replace function private.order_costs_init() returns trigger
language plpgsql security definer set search_path to '' as $$
declare f record;
begin
  begin
    select * into f from public.finance_settings where id = 1;
    insert into public.order_costs (order_id, items, fee, pack)
    values (new.id, private.items_costs(new.items),
            case when f.fee_pct > 0 or f.fee_fixed > 0 then round(new.total * f.fee_pct / 100 + f.fee_fixed, 2) end,
            case when f.pack > 0 then f.pack end)
    on conflict do nothing;
  exception when others then null;   -- cost bookkeeping must never block an order
  end;
  return new;
end $$;
revoke all on function private.order_costs_init() from public, anon, authenticated;
create trigger orders_costs_init after insert on public.orders for each row execute function private.order_costs_init();

create or replace function public.costs_fill_missing() returns integer
language plpgsql security definer set search_path to '' as $$
declare f record; n int;
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  select * into f from public.finance_settings where id = 1;
  with src as (
    select o.id, private.items_costs(o.items) as ic,
           case when f.fee_pct > 0 or f.fee_fixed > 0 then round(coalesce(o.paid_amount, o.total) * f.fee_pct / 100 + f.fee_fixed, 2) end as fee,
           case when f.pack > 0 then f.pack end as pk
      from public.orders o where o.status <> 'cancelled'),
  up as (
    insert into public.order_costs as c (order_id, items, fee, pack)
    select id, ic, fee, pk from src where ic <> '{}'::jsonb or fee is not null or pk is not null
    on conflict (order_id) do update set items = excluded.items || c.items, fee = coalesce(c.fee, excluded.fee),
           pack = coalesce(c.pack, excluded.pack), updated_at = now()
     where (excluded.items || c.items, coalesce(c.fee, excluded.fee), coalesce(c.pack, excluded.pack)) is distinct from (c.items, c.fee, c.pack)
    returning 1)
  select count(*) into n from up;
  return n;
end $$;

create or replace function public.order_cost_ship(p_order bigint, p_n int, p_cost numeric) returns void
language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  if p_cost is null or p_cost < 0 or p_n < 0 or p_n > 20 then raise exception 'BAD_COST'; end if;
  insert into public.order_costs as c (order_id, ship) values (p_order, jsonb_build_object(p_n::text, round(p_cost, 2)))
  on conflict (order_id) do update set ship = c.ship || excluded.ship, updated_at = now();
end $$;

create or replace function private.jsum(p jsonb) returns numeric
language sql immutable set search_path to '' as $$
  select coalesce(sum(case when jsonb_typeof(value) = 'number' then value::text::numeric end), 0) from jsonb_each(coalesce(p, '{}'::jsonb)); $$;

create or replace function public.finance_report(p_from timestamptz, p_to timestamptz, p_dfrom date, p_dto date) returns jsonb
language plpgsql stable security definer set search_path to '' as $$
declare r jsonb;
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  with o as (
    select o.id, o.order_no, o.created_at, o.status, o.items, o.shipments, o.total, coalesce(o.tax, 0) tax, coalesce(o.shipping, 0) shipping,
           coalesce(o.subtotal, o.total - coalesce(o.shipping, 0) - coalesce(o.tax, 0)) sales,
           o.payment_status in ('paid','partially_refunded','refunded') paid,
           coalesce(o.refund_amount, 0) refund, coalesce(o.paid_amount, o.total) paid_amount,
           coalesce(c.items, '{}'::jsonb) ci, coalesce(c.ship, '{}'::jsonb) cs, c.fee, c.pack, coalesce(c.extra, '[]'::jsonb) ce
      from public.orders o left join public.order_costs c on c.order_id = o.id
     where o.created_at >= p_from and o.created_at <= p_to),
  a as (
    select o.*, o.status = 'cancelled' cancelled,
           case when o.status = 'cancelled' then 0
                when o.status = 'returned' and not o.paid then o.total
                else least(greatest(o.refund - greatest(o.paid_amount - o.total, 0), 0), o.total) end refund_net,
           (select coalesce(sum(greatest((x->>'qty')::int - coalesce((x->>'cancelled_qty')::int, 0), 0) * (o.ci->>((n - 1)::text))::numeric), 0)
              from jsonb_array_elements(o.items) with ordinality e(x, n)) cogs_all,
           (select count(*) from jsonb_array_elements(o.items) with ordinality e(x, n)
             where (x->>'qty')::int - coalesce((x->>'cancelled_qty')::int, 0) > 0 and not (o.ci ? (n - 1)::text)) miss_items,
           (select count(*) from jsonb_array_elements(case when jsonb_array_length(o.shipments) > 0 then o.shipments
                                                           when o.status in ('shipped','completed','returned') then '[{"n":0}]'::jsonb else '[]'::jsonb end) s
             where not (o.cs ? (s->>'n'))) miss_ship,
           (select coalesce(sum((x->>'amount')::numeric), 0) from jsonb_array_elements(o.ce) x) extra_sum
      from o),
  b as (
    select a.*,
           case when cancelled then 0 else sales end v_sales, case when cancelled then 0 else shipping end v_ship,
           case when total > 0 then round(refund_net * (total - tax) / total, 2) else 0 end v_refund,
           case when status in ('cancelled','returned') then 0 else cogs_all end v_cogs,
           private.jsum(cs) v_label, case when cancelled and not paid then 0 else coalesce(fee, 0) end v_fee,
           case when cancelled then 0 else coalesce(pack, 0) end v_pack, extra_sum v_extra,
           case when status in ('cancelled','returned') then 0 else miss_items end v_miss_i,
           case when cancelled then 0 else miss_ship end v_miss_s
      from a),
  f as (select b.*, v_sales + v_ship - v_refund v_rev, v_cogs + v_label + v_fee + v_pack + v_extra v_cost from b),
  e as (
    select x.id, (x.at + (g || ' months')::interval)::date d, x.category, x.name, x.amount, x.monthly, x.until, x.at
      from public.expenses x,
           lateral generate_series(0, case when x.monthly then greatest(((extract(year from p_dto) - extract(year from x.at)) * 12 + extract(month from p_dto) - extract(month from x.at))::int, 0) else 0 end) g
     where (x.at + (g || ' months')::interval)::date between p_dfrom and p_dto
       and (x.until is null or (x.at + (g || ' months')::interval)::date <= x.until))
  select jsonb_build_object(
    'orders_count', (select count(*) from f where not cancelled),
    'sales', coalesce((select sum(v_sales) from f), 0), 'shipping', coalesce((select sum(v_ship) from f), 0), 'refunds', coalesce((select sum(v_refund) from f), 0),
    'tax', coalesce((select sum(tax) from f where not cancelled), 0), 'revenue', coalesce((select sum(v_rev) from f), 0),
    'cogs', coalesce((select sum(v_cogs) from f), 0), 'label', coalesce((select sum(v_label) from f), 0), 'fee', coalesce((select sum(v_fee) from f), 0),
    'pack', coalesce((select sum(v_pack) from f), 0), 'extra', coalesce((select sum(v_extra) from f), 0),
    'general', coalesce((select sum(amount) from e), 0),
    'missing_count', (select count(*) from f where v_miss_i + v_miss_s > 0),
    'missing', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'no', order_no, 'items', v_miss_i, 'ship', v_miss_s) order by created_at desc)
                           from (select * from f where v_miss_i + v_miss_s > 0 order by created_at desc limit 50) m), '[]'::jsonb),
    'by_category', coalesce((select jsonb_agg(jsonb_build_object('id', category, 'sum', s) order by s desc) from (select category, sum(amount) s from e group by 1) z), '[]'::jsonb),
    'expenses', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'd', d, 'category', category, 'name', name, 'amount', amount, 'monthly', monthly, 'until', until, 'start', at) order by d desc, id desc) from e), '[]'::jsonb),
    'orders', coalesce((select jsonb_agg(jsonb_build_object('no', order_no, 'at', created_at, 'status', status, 'revenue', v_rev, 'cogs', v_cogs, 'label', v_label, 'fee', v_fee, 'pack', v_pack, 'extra', v_extra, 'profit', v_rev - v_cost, 'missing', v_miss_i + v_miss_s > 0) order by created_at desc)
                          from (select * from f where not cancelled or v_cost > 0 order by created_at desc limit 2000) q), '[]'::jsonb)
  ) into r;
  return r;
end $$;

do $$ declare fn text; begin
  foreach fn in array array['public.costs_fill_missing()','public.order_cost_ship(bigint,int,numeric)','public.finance_report(timestamptz,timestamptz,date,date)'] loop
    execute format('revoke all on function %s from public, anon', fn);
    execute format('grant execute on function %s to authenticated', fn);
  end loop;
end $$;
revoke all on function private.jsum(jsonb) from public, anon, authenticated;
