-- 35 · Shipping addresses in the customer account (My account → Shipping addresses): several per customer, one default.
--      The customer manages their own; the seller team reads them (customer card in Seller Central).
--      Existing addresses from profiles are copied in as the default address.
create table if not exists public.customer_addresses (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  phone text check (char_length(phone) <= 40),
  address text not null check (char_length(btrim(address)) between 1 and 150),
  address2 text check (char_length(address2) <= 60),
  city text not null check (char_length(btrim(city)) between 1 and 100),
  state text not null check (state ~ '^[A-Z]{2}$'),
  zip text not null check (zip ~ '^\d{5}(-\d{4})?$'),
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists customer_addresses_user_idx on public.customer_addresses (user_id);
create unique index if not exists customer_addresses_one_default on public.customer_addresses (user_id) where is_default;
alter table public.customer_addresses enable row level security;

create policy "Customers manage their own addresses" on public.customer_addresses for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Seller team reads customer addresses" on public.customer_addresses for select to authenticated
  using (private.is_admin());

grant select, insert, update, delete on public.customer_addresses to authenticated;

-- at most 10 addresses; the first one becomes the default; a new default clears the old one
create or replace function private.address_guard() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  new.user_id := coalesce(old.user_id, new.user_id);
  new.updated_at := now();
  if tg_op = 'INSERT' then
    if (select count(*) from public.customer_addresses a where a.user_id = new.user_id) >= 10 then raise exception 'TOO_MANY_ADDRESSES'; end if;
    if not exists (select 1 from public.customer_addresses a where a.user_id = new.user_id) then new.is_default := true; end if;
  end if;
  if new.is_default then
    update public.customer_addresses a set is_default = false where a.user_id = new.user_id and a.is_default and a.id is distinct from new.id;
  end if;
  return new;
end $$;
create trigger customer_addresses_guard before insert or update on public.customer_addresses for each row execute function private.address_guard();

-- removing the default address makes the newest remaining one the default
create or replace function private.address_after_delete() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  -- skip when the whole account is being deleted (the user row is already gone)
  if old.is_default and exists (select 1 from auth.users u where u.id = old.user_id) then
    update public.customer_addresses a set is_default = true
     where a.id = (select b.id from public.customer_addresses b where b.user_id = old.user_id order by b.created_at desc limit 1);
  end if;
  return null;
end $$;
create trigger customer_addresses_after_delete after delete on public.customer_addresses for each row execute function private.address_after_delete();

-- copy the addresses already saved in profiles (only complete U.S. ones)
insert into public.customer_addresses (user_id, name, phone, address, address2, city, state, zip, is_default)
select p.id, coalesce(nullif(btrim(p.full_name), ''), split_part(u.email, '@', 1)), nullif(btrim(p.phone), ''), btrim(p.address_line), nullif(btrim(p.address_line2), ''),
       btrim(p.city), upper(btrim(p.state)), btrim(p.zip), true
  from public.profiles p join auth.users u on u.id = p.id
 where coalesce(btrim(p.address_line), '') <> '' and coalesce(btrim(p.city), '') <> ''
   and upper(btrim(coalesce(p.state, ''))) ~ '^[A-Z]{2}$' and btrim(coalesce(p.zip, '')) ~ '^\d{5}(-\d{4})?$'
   and not exists (select 1 from public.customer_addresses a where a.user_id = p.id);

-- Seller Central → Покупці: the default address from the customer's account comes first, then the last order's address
create or replace function public.seller_customers()
 returns table(ckey text, name text, email text, phone text, address text, city text, state text, zip text, has_account boolean, orders_count bigint, spent numeric, last_order timestamp with time zone, joined timestamp with time zone)
 language plpgsql stable security definer set search_path to ''
as $function$
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  return query
  with ord as (
    select coalesce(lower(u.email), nullif(lower(btrim(o.customer->>'email')), ''),
                    'tel:' || regexp_replace(coalesce(o.customer->>'phone', ''), '\D', '', 'g')) as k,
           o.customer as c, o.total, o.status, o.created_at
      from public.orders o left join auth.users u on u.id = o.user_id),
  agg as (
    select k,
      count(*) filter (where status not in ('cancelled','returned')) as n,
      coalesce(sum(total) filter (where status not in ('cancelled','returned')), 0) as spent,
      max(created_at) as last_at,
      (array_agg(c->>'name' order by created_at desc))[1] as nm,
      (array_agg(c->>'phone' order by created_at desc))[1] as ph,
      (array_agg(c->>'address' order by created_at desc))[1] as ad,
      (array_agg(c->>'city' order by created_at desc))[1] as ct,
      (array_agg(c->>'state' order by created_at desc))[1] as stt,
      (array_agg(c->>'zip' order by created_at desc))[1] as zp,
      (array_agg(nullif(c->>'email', '') order by created_at desc))[1] as em
    from ord group by k),
  acc as (
    select lower(u.email) as k, p.full_name, coalesce(nullif(p.phone, ''), a.phone) as phone,
           concat_ws(', ', a.address, nullif(a.address2, '')) as address_line, a.city, a.state, a.zip, a.id is not null as has_addr, u.created_at
      from auth.users u left join public.profiles p on p.id = u.id
      left join public.customer_addresses a on a.user_id = u.id and a.is_default)
  select coalesce(agg.k, acc.k),
         coalesce(nullif(acc.full_name, ''), agg.nm),
         coalesce(acc.k, agg.em, case when agg.k like 'tel:%' then null else agg.k end),
         coalesce(nullif(acc.phone, ''), agg.ph),
         case when acc.has_addr then acc.address_line else agg.ad end,
         case when acc.has_addr then acc.city else agg.ct end,
         case when acc.has_addr then acc.state else agg.stt end,
         case when acc.has_addr then acc.zip else agg.zp end,
         acc.k is not null,
         coalesce(agg.n, 0), coalesce(agg.spent, 0), agg.last_at, acc.created_at
    from agg full outer join acc on acc.k = agg.k
   order by coalesce(agg.spent, 0) desc, agg.last_at desc nulls last;
end; $function$;
