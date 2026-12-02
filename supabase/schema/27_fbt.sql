-- 27 · «Frequently bought together»: which products were bought in the same order (last 365 days, not cancelled/returned).
-- Returns only product ids: {"p1":["p4","p7"], …} — up to 6 per product, most frequent first. No customer data.
create or replace function public.fbt_pairs() returns jsonb
language sql stable security definer set search_path to '' as $$
  with o as (
    select id, items from public.orders
     where status not in ('cancelled', 'returned') and created_at > now() - interval '365 days'
  ), l as (
    select distinct o.id as oid, x->>'id' as pid
      from o, jsonb_array_elements(o.items) x
     where coalesce((x->>'qty')::int, 0) - coalesce((x->>'cancelled_qty')::int, 0) > 0 and x->>'id' is not null
  ), p as (
    select a.pid as a, b.pid as b, count(*) as n from l a join l b on a.oid = b.oid and a.pid <> b.pid group by 1, 2
  ), r as (
    select a, b, n, row_number() over (partition by a order by n desc, b) as rn from p
  )
  select coalesce(jsonb_object_agg(a, arr), '{}'::jsonb)
    from (select a, jsonb_agg(b order by rn) as arr from r where rn <= 6 group by a) z
$$;
revoke all on function public.fbt_pairs() from public;
grant execute on function public.fbt_pairs() to anon, authenticated;
