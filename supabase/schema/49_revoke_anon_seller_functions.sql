-- 49 · Security hardening (Supabase security advisor): three Seller Central functions were executable without signing in.
--      They already refused with NOT_ALLOWED (private.is_admin() check inside); now anonymous callers cannot run them at all.
revoke execute on function public.seller_monitor() from anon, public;
revoke execute on function public.seller_error_resolve(bigint) from anon, public;
revoke execute on function public.seller_backup_done() from anon, public;
grant execute on function public.seller_monitor() to authenticated;
grant execute on function public.seller_error_resolve(bigint) to authenticated;
grant execute on function public.seller_backup_done() to authenticated;
