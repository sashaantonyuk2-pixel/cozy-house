-- 56 · Seller Central → Журнал дій: who signed in to / out of Seller Central.
--      The app calls seller_signed_in() once the team member is fully in (2FA passed, private.is_admin()),
--      and seller_signed_out() on «Вийти» / auto sign-out. One «login» row per Supabase session (session_id),
--      so reloading the page doesn't add rows. Stored: role, sign-in method (password / Google / Facebook … + 2FA),
--      IP (x-forwarded-for) and a short browser / OS label sent by the app.
create or replace function public.seller_signed_in(p_device text default null) returns void
language plpgsql security definer set search_path to '' as $$
declare sid text := auth.jwt()->>'session_id'; amr jsonb := auth.jwt()->'amr'; ip text;
begin
  if not private.is_admin() then return; end if;
  if sid is not null and exists (select 1 from public.audit_log where table_name = 'auth' and action = 'login' and row_id = sid) then return; end if;
  begin ip := split_part(current_setting('request.headers', true)::json->>'x-forwarded-for', ',', 1); exception when others then ip := null; end;
  insert into public.audit_log(actor, actor_email, table_name, action, row_id, details)
  values ((select auth.uid()), (select email from auth.users where id = (select auth.uid())), 'auth', 'login', sid,
    jsonb_strip_nulls(jsonb_build_object(
      'role', (select a.role from public.admins a where a.user_id = (select auth.uid())),
      'method', (select string_agg(distinct x->>'method', ' + ') from jsonb_array_elements(case when jsonb_typeof(amr) = 'array' then amr else '[]'::jsonb end) x),
      'provider', (select u.raw_app_meta_data->>'provider' from auth.users u where u.id = (select auth.uid())),
      'ip', nullif(btrim(ip), ''),
      'device', nullif(left(btrim(coalesce(p_device, '')), 120), ''))));
end $$;

create or replace function public.seller_signed_out(p_reason text default null) returns void
language plpgsql security definer set search_path to '' as $$
begin
  if (select a.role from public.admins a where a.user_id = (select auth.uid())) is null then return; end if;
  insert into public.audit_log(actor, actor_email, table_name, action, row_id, details)
  values ((select auth.uid()), (select email from auth.users where id = (select auth.uid())), 'auth', 'logout', auth.jwt()->>'session_id',
    jsonb_strip_nulls(jsonb_build_object('reason', case when p_reason = 'idle' then 'idle' end)));
end $$;

revoke all on function public.seller_signed_in(text) from public, anon;
revoke all on function public.seller_signed_out(text) from public, anon;
grant execute on function public.seller_signed_in(text) to authenticated;
grant execute on function public.seller_signed_out(text) to authenticated;
