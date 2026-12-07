-- 52: Analytics lists for pagination in Seller Central.
-- The report used to return only the top 10–50 rows per table (sources 15, campaigns 15, landing 10, products 50, searches 40).
-- Seller Central now pages these tables itself, so the caps are raised: sources 100, campaigns 300, landing 300, products 1000, searches 500.
-- Everything else is unchanged from 13_analytics.sql.
create or replace function public.analytics_report(p_from timestamptz, p_to timestamptz, p_tz text default 'UTC') returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb; tz text := case when exists(select 1 from pg_timezone_names where name = p_tz) then p_tz else 'UTC' end;
begin
  if not (select private.is_admin()) then raise exception 'not allowed'; end if;
  with ev as (select * from public.analytics_events where at >= p_from and at <= p_to),
  pur as (select distinct on (e.label) e.visit, e.label,
            case when o.status = 'cancelled' then 0 else coalesce(o.total, e.value, 0) end as val
          from ev e left join public.orders o on o.order_no = e.label
          where e.type = 'purchase' and e.label is not null order by e.label, e.at),
  v as (select e.visit, min(e.at) as first_at,
          (array_agg(e.source order by e.at) filter (where e.type='visit'))[1] as source,
          (array_agg(e.medium order by e.at) filter (where e.type='visit'))[1] as medium,
          (array_agg(e.campaign order by e.at) filter (where e.type='visit'))[1] as campaign,
          (array_agg(e.device order by e.at) filter (where e.type='visit'))[1] as device,
          (array_agg(e.path order by e.at) filter (where e.type in ('visit','page')))[1] as landing,
          bool_or(e.type='product') as viewed, bool_or(e.type='cart') as carted, bool_or(e.type='checkout') as checkout,
          bool_or(e.type='purchase') as bought,
          count(*) filter (where e.type='page') as pages
        from ev e group by e.visit),
  vr as (select v.*, coalesce((select sum(val) from pur where pur.visit = v.visit),0) as revenue from v)
  select jsonb_build_object(
    'visits', (select count(*) from vr),
    'viewed', (select count(*) from vr where viewed),
    'carted', (select count(*) from vr where carted),
    'checkout', (select count(*) from vr where checkout),
    'bought', (select count(*) from vr where bought),
    'purchases', (select count(*) from pur),
    'revenue', (select coalesce(sum(val),0) from pur),
    'pages', (select count(*) from ev where type='page'),
    'bounce', (select count(*) from vr where pages <= 1 and not viewed and not carted),
    'first_event', (select min(at) from public.analytics_events),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('d',d,'visits',n,'bought',b) order by d),'[]') from
       (select to_char(first_at at time zone tz,'YYYY-MM-DD') d, count(*) n, count(*) filter (where bought) b from vr group by 1) x),
    'sources', (select coalesce(jsonb_agg(jsonb_build_object('source',s,'visits',n,'carted',c,'bought',b,'revenue',rv) order by n desc),'[]') from
       (select coalesce(nullif(source,''),'direct') s, count(*) n, count(*) filter (where carted) c, count(*) filter (where bought) b, sum(revenue) rv from vr group by 1 order by 2 desc limit 100) x),
    'campaigns', (select coalesce(jsonb_agg(jsonb_build_object('campaign',s,'medium',m,'visits',n,'bought',b,'revenue',rv) order by n desc),'[]') from
       (select campaign s, max(medium) m, count(*) n, count(*) filter (where bought) b, sum(revenue) rv from vr where campaign is not null group by 1 order by 3 desc limit 300) x),
    'devices', (select coalesce(jsonb_agg(jsonb_build_object('device',s,'visits',n,'bought',b) order by n desc),'[]') from
       (select coalesce(device,'desktop') s, count(*) n, count(*) filter (where bought) b from vr group by 1) x),
    'landing', (select coalesce(jsonb_agg(jsonb_build_object('path',s,'visits',n,'bought',b) order by n desc),'[]') from
       (select coalesce(landing,'/') s, count(*) n, count(*) filter (where bought) b from vr group by 1 order by 2 desc limit 300) x),
    'blocks', (select coalesce(jsonb_agg(jsonb_build_object('block',s,'clicks',n,'visits',u) order by n desc),'[]') from
       (select label s, count(*) n, count(distinct visit) u from ev where type='click' and label is not null group by 1 order by 2 desc limit 30) x),
    'home_visits', (select count(distinct visit) from ev where type='page' and path='/'),
    'products', (select coalesce(jsonb_agg(jsonb_build_object('id',s,'views',vw,'viewers',u,'carts',c) order by vw desc),'[]') from
       (select product_id s, count(*) filter (where type='product') vw, count(distinct visit) filter (where type='product') u, count(distinct visit) filter (where type='cart') c
          from ev where product_id is not null and type in ('product','cart') group by 1 order by 2 desc limit 1000) x),
    'sales', (select coalesce(jsonb_agg(jsonb_build_object('id',s,'qty',q)),'[]') from
       (select it->>'id' s, sum(coalesce((it->>'qty')::numeric,0)) q from public.orders o, jsonb_array_elements(o.items) it
          where o.created_at >= p_from and o.created_at <= p_to and o.status <> 'cancelled' group by 1) x),
    'searches', (select coalesce(jsonb_agg(jsonb_build_object('q',s,'n',n,'results',rs) order by n desc),'[]') from
       (select lower(btrim(label)) s, count(distinct visit) n, min(value) rs from ev where type='search' and label is not null group by 1 order by 2 desc limit 500) x)
  ) into r;
  return r;
end $$;
