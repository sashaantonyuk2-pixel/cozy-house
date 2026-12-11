-- 60 · Backups go to the owner's computer for now (owner's decision, 2026-12-08):
--      the nightly copy inside Supabase (59) is switched off and its stored copies removed;
--      Seller Central → Резервні копії → «Повна копія проєкту» builds a ZIP in the browser:
--      shop data from seller_backup_export() + every uploaded file (Edge Function backup-files gives signed links).
--      private.backup_run() stays for later, when copies in Supabase are wanted again: re-run the cron.schedule from 59.
select cron.unschedule(jobid) from cron.job where jobname = 'shop-backup';
delete from private.backups;
drop function if exists public.seller_backup_list();
drop function if exists public.seller_backup_get(bigint);
drop function if exists public.seller_backup_now();

create or replace function private.backup_build() returns jsonb
language plpgsql security definer set search_path to '' as $$
declare t text; d jsonb := '{}'::jsonb; c jsonb := '{}'::jsonb; rws jsonb;
  tabs text[] := array['store_settings','categories','products','product_images','product_suppliers','suppliers',
    'orders','order_notes','order_costs','order_purchases','order_supplier_orders','payments','return_requests','reviews','messages',
    'chat_threads','chat_messages','art_requests','art_updates','art_works','profiles','customer_addresses','wishlists',
    'reply_templates','expenses','finance_settings','admins'];
begin
  foreach t in array tabs loop
    if to_regclass('public.' || t) is null then continue; end if;
    execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb) from public.%I x', t) into rws;
    d := d || jsonb_build_object(t, rws);
    c := c || jsonb_build_object(t, jsonb_array_length(rws));
  end loop;
  return jsonb_build_object('format', 'cozyhousevibe-backup-1', 'created_at', now(), 'counts', c, 'tables', d);
end $$;
revoke all on function private.backup_build() from public, anon, authenticated;

-- owner with 2FA only; every export is written to the action log
create or replace function public.seller_backup_export() returns jsonb
language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  insert into public.audit_log(table_name, action, details) values ('backup', 'export', '{"name":"Повна копія проєкту завантажена"}');
  return private.backup_build();
end $$;
revoke all on function public.seller_backup_export() from public, anon;
grant execute on function public.seller_backup_export() to authenticated;

-- for the backup-files function (called with the user's token): am I the owner with 2FA?
create or replace function public.am_i_owner() returns boolean
language sql stable security definer set search_path to '' as $$ select private.is_owner() $$;
revoke all on function public.am_i_owner() from public, anon;
grant execute on function public.am_i_owner() to authenticated;
