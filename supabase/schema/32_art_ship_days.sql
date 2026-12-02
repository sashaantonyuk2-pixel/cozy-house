-- 32 · Custom pieces ship from Ukraine: delivery time in transit is set per request (days, from–to).
alter table public.art_requests add column if not exists ship_min smallint;
alter table public.art_requests add column if not exists ship_max smallint;
do $$ begin
  alter table public.art_requests add constraint art_requests_ship_days check (
    (ship_min is null or ship_min between 1 and 120) and (ship_max is null or ship_max between 1 and 120) and (ship_min is null or ship_max is null or ship_max >= ship_min));
exception when duplicate_object then null; end $$;
grant update (ship_min, ship_max) on public.art_requests to authenticated;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'ship_min', r.ship_min, 'ship_max', r.ship_max,
    'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
    'shipped_at', r.shipped_at, 'delivered_at', r.delivered_at, 'cancelled_from', r.cancelled_from, 'cancelled_at', r.cancelled_at,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;

-- the buyer cancels from the request page (whoever holds the key); after the work started the deposit is kept
create or replace function public.art_request_cancel(p_key uuid) returns text
language plpgsql security definer set search_path to '' as $$
declare r record; kept boolean;
begin
  update public.art_requests set status = 'cancelled'
   where key = p_key and status in ('new','quoted','accepted','painting','finished') returning * into r;
  if not found then raise exception 'NOT_CANCELLABLE'; end if;
  kept := r.cancelled_from in ('painting','finished') and (r.deposit_paid_at is not null or r.paid_at is not null);
  perform private.art_telegram('✕ ' || r.no || ': покупець скасував замовлення' ||
    case when kept then E'\nРобота вже почалась — передоплата не повертається.'
         when r.deposit_paid_at is not null or r.paid_at is not null then E'\nРоботу ще не почато — поверніть передоплату' || coalesce(' $' || r.deposit, '') || '.'
         else '' end || E'\n' || r.name || ' <' || r.email || '>', r.kind);
  return case when kept then 'kept' else 'ok' end;
end $$;
grant execute on function public.art_request_cancel(uuid) to anon, authenticated;
