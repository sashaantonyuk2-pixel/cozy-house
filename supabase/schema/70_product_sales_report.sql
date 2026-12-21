-- 70. Product sales report for Seller Central → Аналітика → Товари.
--     Per product in [p_from, p_to]: units sold (live qty, cancelled orders and cancelled units excluded), revenue, orders,
--     returned units (return requests received/refunded, or whole orders in status «returned» without a request),
--     product page views and add-to-cart events (anonymous analytics), first/last sale. Owner and manager (private.can_catalog()).
create or replace function public.product_sales_report(p_from timestamptz, p_to timestamptz)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare r jsonb;
begin
  if not (select private.is_admin()) or not (select private.can_catalog()) then raise exception 'not allowed'; end if;
  with o as (
    select o.id, o.created_at, o.status, it.value as x
    from public.orders o, jsonb_array_elements(case when jsonb_typeof(o.items) = 'array' then o.items else '[]'::jsonb end) it
    where o.created_at >= p_from and o.created_at <= p_to and o.status <> 'cancelled'),
  sold as (
    select x->>'id' as pid,
      sum(greatest(coalesce((x->>'qty')::numeric, 0) - coalesce((x->>'cancelled_qty')::numeric, 0), 0)) as units,
      sum(greatest(coalesce((x->>'qty')::numeric, 0) - coalesce((x->>'cancelled_qty')::numeric, 0), 0) * coalesce((x->>'price')::numeric, 0)) as revenue,
      count(distinct id) filter (where greatest(coalesce((x->>'qty')::numeric, 0) - coalesce((x->>'cancelled_qty')::numeric, 0), 0) > 0) as orders,
      min(created_at) as first_at, max(created_at) as last_at,
      max(x->>'name') as name
    from o where x->>'id' is not null group by 1),
  ret as (
    select it.value->>'id' as pid, sum(coalesce((it.value->>'qty')::numeric, 0)) as units
    from public.return_requests q, jsonb_array_elements(case when jsonb_typeof(q.items) = 'array' then q.items else '[]'::jsonb end) it
    where q.created_at >= p_from and q.created_at <= p_to and q.status in ('received', 'refunded')
    group by 1
    union all
    select x->>'id', sum(greatest(coalesce((x->>'qty')::numeric, 0) - coalesce((x->>'cancelled_qty')::numeric, 0), 0))
    from o where status = 'returned' and not exists (select 1 from public.return_requests q where q.order_id = o.id)
    group by 1),
  ev as (
    select product_id as pid, count(*) filter (where type = 'product') as views, count(*) filter (where type = 'cart') as carts
    from public.analytics_events where at >= p_from and at <= p_to and product_id is not null and type in ('product', 'cart')
    group by 1),
  ids as (select pid from sold union select pid from ev)
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', ids.pid, 'name', s.name,
      'units', coalesce(s.units, 0), 'revenue', round(coalesce(s.revenue, 0), 2), 'orders', coalesce(s.orders, 0),
      'returned', coalesce((select sum(units) from ret where ret.pid = ids.pid), 0),
      'views', coalesce(ev.views, 0), 'carts', coalesce(ev.carts, 0),
      'first_at', s.first_at, 'last_at', s.last_at) order by coalesce(s.revenue, 0) desc), '[]'::jsonb)
  into r
  from ids left join sold s on s.pid = ids.pid left join ev on ev.pid = ids.pid;
  return jsonb_build_object('items', r, 'from', p_from, 'to', p_to);
end $$;
revoke all on function public.product_sales_report(timestamptz, timestamptz) from public, anon;
grant execute on function public.product_sales_report(timestamptz, timestamptz) to authenticated;
