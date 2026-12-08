-- 58 · Scheduled-task run history (cron.job_run_details) is not cleaned by pg_cron itself; monitor-site alone adds
--      288 rows a day. Keep the last 7 days: cleaned every night at 03:27 UTC.
create or replace function private.cron_history_cleanup() returns int
language plpgsql security definer set search_path to '' as $$
declare n int;
begin
  delete from cron.job_run_details where coalesce(end_time, start_time) < now() - interval '7 days';
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function private.cron_history_cleanup() from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'cron-history-cleanup';
select cron.schedule('cron-history-cleanup', '27 3 * * *', 'select private.cron_history_cleanup()');
