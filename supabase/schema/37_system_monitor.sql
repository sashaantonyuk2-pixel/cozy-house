-- 37 · Seller Central → Моніторинг системи.
--      * site checks: every 5 minutes the database opens the store page (pg_cron + pg_net) and stores whether it answered → real uptime;
--      * client errors: the store and Seller Central report JavaScript errors here (deduplicated, capped);
--      * backups: each downloaded backup is recorded, so the panel shows when the last one was made.
create table if not exists public.system_events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  kind text not null check (kind in ('site', 'backup')),
  ok boolean,            -- null while the site check is still waiting for an answer
  status int,
  ms int,
  note text,
  req_id bigint
);
create index if not exists system_events_kind_at on public.system_events (kind, at desc);
alter table public.system_events enable row level security;
create policy "Seller team reads system events" on public.system_events for select to authenticated using (private.is_admin());
grant select on public.system_events to authenticated;

create table if not exists public.client_errors (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  last_at timestamptz not null default now(),
  hits int not null default 1,
  source text not null check (source in ('store', 'seller')),
  message text not null,
  url text,
  stack text,
  ua text,
  resolved_at timestamptz
);
create index if not exists client_errors_last on public.client_errors (last_at desc);
alter table public.client_errors enable row level security;
create policy "Seller team reads client errors" on public.client_errors for select to authenticated using (private.is_admin());
grant select on public.client_errors to authenticated;

-- anyone (the store's visitors too) may report an error; the same open error only adds a hit; at most 60 new rows a minute
create or replace function public.log_client_error(p_source text, p_message text, p_url text default null, p_stack text default null)
returns void language plpgsql security definer set search_path to '' as $$
declare m text := left(btrim(coalesce(p_message, '')), 500); s text := case when p_source = 'seller' then 'seller' else 'store' end;
begin
  if m = '' then return; end if;
  update public.client_errors set hits = hits + 1, last_at = now(), url = coalesce(left(p_url, 300), url)
   where source = s and message = m and resolved_at is null;
  if found then return; end if;
  if (select count(*) from public.client_errors where at > now() - interval '1 minute') >= 60 then return; end if;
  insert into public.client_errors (source, message, url, stack, ua)
  values (s, m, left(p_url, 300), left(p_stack, 2000), left(current_setting('request.headers', true)::jsonb->>'user-agent', 300));
end $$;
revoke all on function public.log_client_error(text, text, text, text) from public;
grant execute on function public.log_client_error(text, text, text, text) to anon, authenticated;

create or replace function public.seller_error_resolve(p_id bigint default null)
returns void language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  update public.client_errors set resolved_at = now() where resolved_at is null and (p_id is null or id = p_id);
end $$;
revoke all on function public.seller_error_resolve(bigint) from public;
grant execute on function public.seller_error_resolve(bigint) to authenticated;

create or replace function public.seller_backup_done()
returns void language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  insert into public.system_events (kind, ok, note)
  values ('backup', true, (select u.email from auth.users u where u.id = auth.uid()));
end $$;
revoke all on function public.seller_backup_done() from public;
grant execute on function public.seller_backup_done() to authenticated;

-- every 5 minutes: read the answer to the previous check, then open the store page again
create or replace function private.monitor_site() returns void
language plpgsql security definer set search_path to '' as $$
declare rid bigint;
begin
  update public.system_events e
     set ok = (r.status_code between 200 and 399) and not coalesce(r.timed_out, false),
         status = r.status_code,
         ms = greatest(0, round(extract(epoch from (r.created - e.at)) * 1000))::int,
         note = nullif(r.error_msg, '')
    from net._http_response r
   where e.kind = 'site' and e.ok is null and r.id = e.req_id;
  update public.system_events set ok = false, note = 'Немає відповіді'
   where kind = 'site' and ok is null and at < now() - interval '10 minutes';
  rid := net.http_get(url := 'https://sashaantonyuk2-pixel.github.io/cozy-house/', timeout_milliseconds := 10000);
  insert into public.system_events (kind, req_id) values ('site', rid);
  delete from public.system_events where kind = 'site' and at < now() - interval '35 days';
  delete from public.client_errors where last_at < now() - interval '60 days';
end $$;

select cron.schedule('monitor-site', '*/5 * * * *', 'select private.monitor_site()');

-- everything the monitoring page needs in one call (the database time is measured right here)
create or replace function public.seller_monitor() returns jsonb
language plpgsql stable security definer set search_path to '' as $$
declare t0 timestamptz; db_ms numeric; n bigint;
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  t0 := clock_timestamp();
  select count(*) into n from public.products;
  db_ms := round(extract(epoch from (clock_timestamp() - t0)) * 1000, 1);
  return jsonb_build_object(
    'db_ms', db_ms,
    'up', (select jsonb_object_agg(p, v) from (
        select p, case when count(*) filter (where ok is not null) = 0 then null
                  else round(100.0 * count(*) filter (where ok) / count(*) filter (where ok is not null), 2) end as v
          from (values ('d1', interval '1 day'), ('d7', interval '7 days'), ('d30', interval '30 days')) w(p, i)
          left join public.system_events e on e.kind = 'site' and e.at > now() - w.i
         group by p) x),
    'site_ms', (select round(avg(ms)) from public.system_events where kind = 'site' and ok and at > now() - interval '1 day'),
    'checks', (select coalesce(jsonb_agg(jsonb_build_object('at', at, 'ok', ok, 'status', status, 'ms', ms, 'note', note) order by at desc), '[]'::jsonb)
                 from (select * from public.system_events where kind = 'site' and ok is not null order by at desc limit 288) c),
    'backups', (select coalesce(jsonb_agg(jsonb_build_object('at', at, 'by', note) order by at desc), '[]'::jsonb)
                  from (select * from public.system_events where kind = 'backup' order by at desc limit 20) b),
    'errors_open', (select count(*) from public.client_errors where resolved_at is null),
    'errors_24h', (select coalesce(sum(hits), 0) from public.client_errors where last_at > now() - interval '1 day'));
end $$;
revoke all on function public.seller_monitor() from public;
grant execute on function public.seller_monitor() to authenticated;
