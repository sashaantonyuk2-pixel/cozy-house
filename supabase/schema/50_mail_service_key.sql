-- 50 · Email service for automatic emails (Seller Central → Налаштування → Пошта → «Сервіс розсилки»).
--      The owner picks a provider (Resend / Brevo / Postmark / SendGrid) and pastes its API key. The key is stored only in
--      Supabase Vault (secret "mail_api_key"); private.mail_settings keeps the provider and the last 4 characters for display.
--      Only the Edge Functions (service role) can read the key: public.service_mail_secret(). Test email: Edge Function mail-test.
create table if not exists private.mail_settings (
  id int primary key default 1 check (id = 1),
  provider text not null check (provider in ('resend','brevo','postmark','sendgrid')),
  key_last4 text not null,
  updated_at timestamptz not null default now()
);

create or replace function public.seller_set_mail_key(p_provider text, p_key text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare sid uuid; k text := btrim(coalesce(p_key, '')); pv text := lower(btrim(coalesce(p_provider, '')));
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  if pv not in ('resend','brevo','postmark','sendgrid') then raise exception 'BAD_PROVIDER'; end if;
  if char_length(k) < 10 or char_length(k) > 300 or k ~ '\s' then raise exception 'BAD_KEY'; end if;
  select id into sid from vault.secrets where name = 'mail_api_key';
  if sid is null then perform vault.create_secret(k, 'mail_api_key', 'CozyHouseVibe email service API key');
  else perform vault.update_secret(sid, k); end if;
  insert into private.mail_settings (id, provider, key_last4, updated_at) values (1, pv, right(k, 4), now())
  on conflict (id) do update set provider = excluded.provider, key_last4 = excluded.key_last4, updated_at = now();
  return jsonb_build_object('provider', pv, 'last4', right(k, 4));
end $$;

create or replace function public.seller_mail_status() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare m record;
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  select * into m from private.mail_settings where id = 1;
  return jsonb_build_object('set', m.provider is not null and exists (select 1 from vault.secrets where name = 'mail_api_key'),
    'provider', m.provider, 'last4', m.key_last4, 'updated_at', m.updated_at);
end $$;

create or replace function public.seller_clear_mail_key() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_owner() then raise exception 'NOT_ALLOWED'; end if;
  delete from vault.secrets where name = 'mail_api_key';
  delete from private.mail_settings where id = 1;
end $$;

create or replace function public.service_mail_secret() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('provider', (select provider from private.mail_settings where id = 1),
    'key', (select decrypted_secret from vault.decrypted_secrets where name = 'mail_api_key'));
$$;

revoke execute on function public.seller_set_mail_key(text, text) from public, anon;
revoke execute on function public.seller_mail_status() from public, anon;
revoke execute on function public.seller_clear_mail_key() from public, anon;
grant execute on function public.seller_set_mail_key(text, text) to authenticated;
grant execute on function public.seller_mail_status() to authenticated;
grant execute on function public.seller_clear_mail_key() to authenticated;
revoke execute on function public.service_mail_secret() from public, anon, authenticated;
grant execute on function public.service_mail_secret() to service_role;
