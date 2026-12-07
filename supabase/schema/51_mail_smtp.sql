-- 51 · Hosting mailbox over SMTP (Seller Central → Налаштування → Пошта → «Пошта хостингу (SMTP)»).
--      Host, port and login are kept in private.mail_settings, the mailbox password in Vault (same secret "mail_api_key").
--      Supabase Edge Functions cannot open outbound connections on ports 25 and 587, so 25/587 are refused here: use 465 (SSL).
--      An empty password keeps the saved one. Saving an API-key provider clears the SMTP fields.
alter table private.mail_settings drop constraint if exists mail_settings_provider_check;
alter table private.mail_settings add constraint mail_settings_provider_check check (provider in ('resend','brevo','postmark','sendgrid','smtp'));
alter table private.mail_settings add column if not exists smtp_host text, add column if not exists smtp_port int, add column if not exists smtp_user text;

create or replace function public.seller_set_mail_smtp(p_host text, p_port int, p_user text, p_pass text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare sid uuid; h text := lower(btrim(coalesce(p_host, ''))); u text := btrim(coalesce(p_user, '')); pw text := coalesce(p_pass, '');
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  if h !~ '^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$' or char_length(h) > 200 then raise exception 'BAD_HOST'; end if;
  if p_port is null or p_port in (25, 587) or p_port < 1 or p_port > 65535 then raise exception 'BAD_PORT'; end if;
  if u = '' or char_length(u) > 200 then raise exception 'BAD_USER'; end if;
  select id into sid from vault.secrets where name = 'mail_api_key';
  if pw = '' then
    if sid is null or not exists (select 1 from private.mail_settings where id = 1 and provider = 'smtp') then raise exception 'NO_PASSWORD'; end if;
  else
    if char_length(pw) > 300 then raise exception 'BAD_PASSWORD'; end if;
    if sid is null then perform vault.create_secret(pw, 'mail_api_key', 'CozyHouseVibe email service API key / SMTP password');
    else perform vault.update_secret(sid, pw); end if;
  end if;
  insert into private.mail_settings (id, provider, key_last4, smtp_host, smtp_port, smtp_user, updated_at)
  values (1, 'smtp', case when pw = '' then coalesce((select key_last4 from private.mail_settings where id = 1), '') else right(pw, 2) end, h, p_port, u, now())
  on conflict (id) do update set provider = 'smtp', key_last4 = excluded.key_last4, smtp_host = h, smtp_port = p_port, smtp_user = u, updated_at = now();
  return jsonb_build_object('provider', 'smtp', 'host', h, 'port', p_port, 'user', u);
end $$;

create or replace function public.seller_set_mail_key(p_provider text, p_key text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare sid uuid; k text := btrim(coalesce(p_key, '')); pv text := lower(btrim(coalesce(p_provider, '')));
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  if pv not in ('resend','brevo','postmark','sendgrid') then raise exception 'BAD_PROVIDER'; end if;
  if char_length(k) < 10 or char_length(k) > 300 or k ~ '\s' then raise exception 'BAD_KEY'; end if;
  select id into sid from vault.secrets where name = 'mail_api_key';
  if sid is null then perform vault.create_secret(k, 'mail_api_key', 'CozyHouseVibe email service API key / SMTP password');
  else perform vault.update_secret(sid, k); end if;
  insert into private.mail_settings (id, provider, key_last4, updated_at) values (1, pv, right(k, 4), now())
  on conflict (id) do update set provider = excluded.provider, key_last4 = excluded.key_last4, smtp_host = null, smtp_port = null, smtp_user = null, updated_at = now();
  return jsonb_build_object('provider', pv, 'last4', right(k, 4));
end $$;

create or replace function public.seller_mail_status() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare m record;
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  select * into m from private.mail_settings where id = 1;
  return jsonb_build_object('set', m.provider is not null and exists (select 1 from vault.secrets where name = 'mail_api_key'),
    'provider', m.provider, 'last4', m.key_last4, 'updated_at', m.updated_at, 'host', m.smtp_host, 'port', m.smtp_port, 'user', m.smtp_user);
end $$;

create or replace function public.service_mail_secret() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('provider', m.provider, 'host', m.smtp_host, 'port', m.smtp_port, 'user', m.smtp_user,
    'key', (select decrypted_secret from vault.decrypted_secrets where name = 'mail_api_key'))
  from (select 1) x left join private.mail_settings m on m.id = 1;
$$;

revoke execute on function public.seller_set_mail_smtp(text, int, text, text) from public, anon;
grant execute on function public.seller_set_mail_smtp(text, int, text, text) to authenticated;
revoke execute on function public.service_mail_secret() from public, anon, authenticated;
grant execute on function public.service_mail_secret() to service_role;
