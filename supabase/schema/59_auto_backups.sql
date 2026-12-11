-- 59 · Automatic backups of the shop data, inside the database (private schema — not reachable through the API).
--      Every night at 03:37 UTC private.backup_run() saves a JSON snapshot of the business tables
--      (catalog, settings, orders, payments, returns, reviews, messages, chats, custom art, customers' addresses/profiles,
--      suppliers, finance, reply templates, team). Kept: every copy for 14 days + Sunday copies for 8 weeks.
--      Protects against mistakes (deleted products, broken settings, wrong bulk edits). It is NOT an off-site copy:
--      the owner downloads a file from Seller Central → Резервні копії; Supabase Pro adds daily platform backups.
--      Not included: logs / analytics / monitoring, checkout drafts, invites, secrets (Vault), uploaded files (Storage).
create table if not exists private.backups (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  kind text not null default 'auto' check (kind in ('auto', 'manual')),
  made_by text,
  counts jsonb not null default '{}'::jsonb,
  data jsonb not null
);
revoke all on private.backups from public, anon, authenticated;

create or replace function private.backup_run(p_kind text default 'auto', p_by text default null) returns bigint
language plpgsql security definer set search_path to '' as $$
declare t text; d jsonb := '{}'::jsonb; c jsonb := '{}'::jsonb; rws jsonb; v_id bigint;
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
  insert into private.backups(kind, made_by, counts, data)
  values (case when p_kind = 'manual' then 'manual' else 'auto' end, p_by, c,
          jsonb_build_object('format', 'cozyhousevibe-backup-1', 'created_at', now(), 'tables', d))
  returning backups.id into v_id;
  delete from private.backups b where b.at < now() - interval '14 days'
     and not (extract(isodow from b.at at time zone 'UTC') = 7 and b.at > now() - interval '56 days');
  return v_id;
end $$;
revoke all on function private.backup_run(text, text) from public, anon, authenticated;

create or replace function private.is_owner() returns boolean
language sql stable security definer set search_path to '' as $$
  select private.is_admin() and exists (select 1 from public.admins a where a.user_id = (select auth.uid()) and a.role = 'owner')
$$;
revoke all on function private.is_owner() from public, anon;
grant execute on function private.is_owner() to authenticated;  -- 69: RLS policies (order_costs, expenses, finance_settings, art_requests) call it as the signed-in user

-- Seller Central (owner with 2FA only)
create or replace function public.seller_backup_list() returns jsonb
language plpgsql stable security definer set search_path to '' as $$
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'at', b.at, 'kind', b.kind, 'by', b.made_by, 'counts', b.counts,
      'size', pg_column_size(b.data)) order by b.at desc) from private.backups b), '[]'::jsonb);
end $$;
create or replace function public.seller_backup_get(p_id bigint) returns jsonb
language plpgsql stable security definer set search_path to '' as $$
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  return (select b.data from private.backups b where b.id = p_id);
end $$;
create or replace function public.seller_backup_now() returns bigint
language plpgsql security definer set search_path to '' as $$
declare v_id bigint;
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  if exists (select 1 from private.backups b where b.kind = 'manual' and b.at > now() - interval '2 minutes') then raise exception 'TOO_SOON'; end if;
  v_id := private.backup_run('manual', (select u.email from auth.users u where u.id = (select auth.uid())));
  insert into public.audit_log(table_name, action, row_id, details) values ('backup', 'insert', v_id::text, '{"name":"Резервна копія вручну"}');
  return v_id;
end $$;
revoke all on function public.seller_backup_list() from public, anon;
revoke all on function public.seller_backup_get(bigint) from public, anon;
revoke all on function public.seller_backup_now() from public, anon;
grant execute on function public.seller_backup_list() to authenticated;
grant execute on function public.seller_backup_get(bigint) to authenticated;
grant execute on function public.seller_backup_now() to authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'shop-backup';
select cron.schedule('shop-backup', '37 3 * * *', 'select private.backup_run()');
select private.backup_run();
