-- 71. Ready for more traffic + UTM link builder.
--   a) index for product reports (product_sales_report, analytics_report products) on analytics_events(product_id, at)
--   b) raw analytics events older than 400 days are removed daily (03:17 UTC) in batches — reports cover up to a year
--      with a year-ago comparison; orders and sales history are not touched.
--   c) public.utm_links — links built in Seller Central → Маркетинг → UTM-посилання (owner + manager);
--      public.utm_link_stats(from, to) — visits / orders / revenue per (source, medium, campaign) from the same anonymous
--      analytics as «Аналітика → Відвідування» (first-touch source of each visit, cancelled orders count 0).
create index if not exists analytics_events_product_at on public.analytics_events (product_id, at) where product_id is not null;
create index if not exists analytics_events_campaign_at on public.analytics_events (campaign, at) where campaign is not null and type = 'visit';

create or replace function private.analytics_cleanup() returns integer
language plpgsql security definer set search_path to '' as $$
declare n int := 0; d int;
begin
  loop
    delete from public.analytics_events where id in (select id from public.analytics_events where at < now() - interval '400 days' limit 20000);
    get diagnostics d = row_count; n := n + d;
    exit when d < 20000 or n >= 500000;
  end loop;
  return n;
end $$;
revoke all on function private.analytics_cleanup() from public, anon, authenticated;
select cron.unschedule(jobid) from cron.job where jobname = 'analytics-cleanup';
select cron.schedule('analytics-cleanup', '17 3 * * *', 'select private.analytics_cleanup()');

create table if not exists public.utm_links (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  target text not null check (char_length(target) <= 300),
  url text not null check (char_length(url) <= 1000 and url ~ '^https://'),
  source text not null check (source ~ '^[a-z0-9._-]{1,60}$'),
  medium text not null check (medium ~ '^[a-z0-9._-]{1,60}$'),
  campaign text not null check (campaign ~ '^[a-z0-9._-]{1,80}$'),
  content text check (content ~ '^[a-z0-9._-]{1,80}$'),
  term text check (term ~ '^[a-z0-9._+-]{1,80}$'),
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now());
alter table public.utm_links enable row level security;
drop policy if exists "Owner and manager manage UTM links" on public.utm_links;
create policy "Owner and manager manage UTM links" on public.utm_links for all to authenticated
  using ((select private.can_catalog())) with check ((select private.can_catalog()));
grant select, insert, update, delete on public.utm_links to authenticated;

create or replace function public.utm_link_stats(p_from timestamptz, p_to timestamptz)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare r jsonb;
begin
  if not (select private.is_admin()) or not (select private.can_catalog()) then raise exception 'not allowed'; end if;
  with ev as (select * from public.analytics_events where at >= p_from and at <= p_to),
  v as (select e.visit,
          (array_agg(e.source order by e.at) filter (where e.type = 'visit'))[1] as source,
          (array_agg(e.medium order by e.at) filter (where e.type = 'visit'))[1] as medium,
          (array_agg(e.campaign order by e.at) filter (where e.type = 'visit'))[1] as campaign
        from ev e group by e.visit),
  pur as (select distinct on (e.label) e.visit, case when o.status = 'cancelled' then 0 else coalesce(o.total, e.value, 0) end as val
          from ev e left join public.orders o on o.order_no = e.label
          where e.type = 'purchase' and e.label is not null order by e.label, e.at)
  select coalesce(jsonb_agg(jsonb_build_object('source', source, 'medium', medium, 'campaign', campaign,
           'visits', visits, 'orders', orders, 'revenue', revenue)), '[]'::jsonb) into r
  from (select lower(coalesce(v.source, '')) as source, lower(coalesce(v.medium, '')) as medium, lower(v.campaign) as campaign,
          count(*) as visits, count(*) filter (where exists (select 1 from pur where pur.visit = v.visit)) as orders,
          round(coalesce(sum((select sum(val) from pur where pur.visit = v.visit)), 0), 2) as revenue
        from v where v.campaign is not null and v.campaign <> '' group by 1, 2, 3) x;
  return r;
end $$;
revoke all on function public.utm_link_stats(timestamptz, timestamptz) from public, anon;
grant execute on function public.utm_link_stats(timestamptz, timestamptz) to authenticated;
