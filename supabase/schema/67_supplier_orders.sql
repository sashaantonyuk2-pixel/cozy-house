-- 67. Dropship: how each supplier takes orders + one "supplier order" (PO) per order and supplier.
--     suppliers.order_method: manual (buy on their site) | email (send the PO by email) | portal (enter in their B2B portal) | api (later, per supplier)
--     order_supplier_orders: status draft → sent → confirmed → shipped (problem / cancelled), supplier's order no., tracking, real costs.
--     Same access as order_purchases: owner and manager (private.can_catalog()).
alter table public.suppliers
  add column if not exists order_method text not null default 'manual',
  add column if not exists order_email text,
  add column if not exists account_no text,
  add column if not exists blind_ship boolean not null default true,
  add column if not exists po_note text,
  add column if not exists integration jsonb not null default '{}'::jsonb;
alter table public.suppliers drop constraint if exists suppliers_order_method_chk;
alter table public.suppliers add constraint suppliers_order_method_chk check (order_method in ('manual','email','portal','api'));
alter table public.suppliers drop constraint if exists suppliers_po_len_chk;
alter table public.suppliers add constraint suppliers_po_len_chk check (char_length(coalesce(order_email,'')) <= 200 and char_length(coalesce(account_no,'')) <= 80 and char_length(coalesce(po_note,'')) <= 1000);

create table if not exists public.order_supplier_orders (
  order_id bigint not null references public.orders(id) on delete cascade,
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  status text not null default 'draft' check (status in ('draft','sent','confirmed','shipped','problem','cancelled')),
  sup_order_no text check (char_length(sup_order_no) <= 80),
  sent_at timestamptz, confirmed_at timestamptz, shipped_at timestamptz,
  carrier text check (char_length(carrier) <= 40),
  tracking text check (char_length(tracking) <= 80),
  cost_items numeric(10,2) check (cost_items >= 0),
  cost_ship numeric(10,2) check (cost_ship >= 0),
  note text check (char_length(note) <= 1000),
  updated_at timestamptz not null default now(),
  primary key (order_id, supplier_id));
create index if not exists order_supplier_orders_status on public.order_supplier_orders(status) where status not in ('shipped','cancelled');
create index if not exists order_supplier_orders_supplier on public.order_supplier_orders(supplier_id);
alter table public.order_supplier_orders enable row level security;
drop policy if exists "Owner and manager manage supplier orders" on public.order_supplier_orders;
create policy "Owner and manager manage supplier orders" on public.order_supplier_orders for all to authenticated
  using ((select private.can_catalog())) with check ((select private.can_catalog()));
grant select, insert, update, delete on public.order_supplier_orders to authenticated;

-- 68_backup_supplier_orders: order_supplier_orders added to the table lists of private.backup_run / backup_build (59, 60).
