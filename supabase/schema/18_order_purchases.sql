-- =====================================================================
-- 18 · Purchases for orders (needs 04, 09, 14). Seller Central → order page → «Товари і закупівля».
--   One row per order item (idx = position in orders.items): supplier, link to buy it, when it was bought.
--   Empty supplier / link = taken from the product card (product_suppliers). Owner and manager only.
-- Migration: order_purchases (30.11.2026)
-- =====================================================================
create table if not exists public.order_purchases (
  order_id bigint not null references public.orders(id) on delete cascade,
  idx int not null check (idx between 0 and 200),
  supplier_id uuid references public.suppliers(id) on delete set null,
  url text check (char_length(url) <= 500 and url ~* '^https?://'),
  bought_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (order_id, idx)
);
create index if not exists order_purchases_supplier_idx on public.order_purchases (supplier_id) where supplier_id is not null;
revoke all on public.order_purchases from anon, authenticated;
grant select, insert, update on public.order_purchases to authenticated;
alter table public.order_purchases enable row level security;
create policy "Owner and manager manage purchases" on public.order_purchases for all to authenticated
  using ((select private.can_catalog())) with check ((select private.can_catalog()));

-- Several purchase links per product / order item: links = [{url, name}], the first one = supplier_url / url.
-- Migration: purchase_links (30.11.2026)
create or replace function private.links_ok(p jsonb) returns boolean
language sql immutable set search_path to '' as $$
  select p is null or (jsonb_typeof(p) = 'array' and jsonb_array_length(p) <= 10 and not exists (
    select 1 from jsonb_array_elements(case when jsonb_typeof(p) = 'array' then p else '[]'::jsonb end) x
     where jsonb_typeof(x) <> 'object' or coalesce(x->>'url', '') !~* '^https?://' or char_length(x->>'url') > 500 or char_length(coalesce(x->>'name', '')) > 60));
$$;
grant execute on function private.links_ok(jsonb) to authenticated;
alter table public.product_suppliers add column if not exists links jsonb not null default '[]'::jsonb;
alter table public.product_suppliers add constraint product_suppliers_links_check check (private.links_ok(links));
alter table public.order_purchases add column if not exists links jsonb;
alter table public.order_purchases add constraint order_purchases_links_check check (private.links_ok(links));
