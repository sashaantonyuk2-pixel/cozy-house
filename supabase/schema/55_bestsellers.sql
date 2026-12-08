-- 55 · Home page «Bestsellers»: product ids ranked by how many orders they were in
--      (last 90 days; if fewer than 4 products sold then — last 365 days). Not cancelled / returned, cancelled lines excluded.
--      Counted per order, not per unit, so one big order can't push a product to the top. Returns only ids — no amounts, no customer data.
create or replace function public.bestsellers() returns jsonb
language sql stable security definer set search_path to '' as $$
  with l as (
    select distinct o.id as oid, o.created_at, x->>'id' as pid
      from public.orders o, jsonb_array_elements(o.items) x
     where o.status not in ('cancelled', 'returned') and o.created_at > now() - interval '365 days'
       and coalesce((x->>'qty')::int, 0) - coalesce((x->>'cancelled_qty')::int, 0) > 0 and x->>'id' is not null
  ), r90 as (
    select pid, count(*) n, max(created_at) last from l where created_at > now() - interval '90 days' group by 1
  ), r365 as (
    select pid, count(*) n, max(created_at) last from l group by 1
  ), r as (
    select * from r90 where (select count(*) from r90) >= 4
    union all
    select * from r365 where (select count(*) from r90) < 4
  )
  select coalesce(jsonb_agg(pid order by n desc, last desc), '[]'::jsonb) from (select * from r order by n desc, last desc limit 12) z
$$;
revoke all on function public.bestsellers() from public;
grant execute on function public.bestsellers() to anon, authenticated;
