-- 57 · Журнал дій: automatic cleanup. Rows older than store_settings.logKeepDays (default 90, allowed 30–730)
--      are deleted every night at 03:17 UTC by pg_cron. Only audit_log is cleaned — orders, payments, returns stay.
create or replace function private.audit_cleanup() returns int
language plpgsql security definer set search_path to '' as $$
declare d int; n int;
begin
  select case when (s.data->>'logKeepDays') ~ '^\d{1,4}$' then (s.data->>'logKeepDays')::int end into d from public.store_settings s where s.id = 1;
  d := least(730, greatest(30, coalesce(d, 90)));
  delete from public.audit_log where at < now() - make_interval(days => d);
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function private.audit_cleanup() from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'audit-log-cleanup';
select cron.schedule('audit-log-cleanup', '17 3 * * *', 'select private.audit_cleanup()');
