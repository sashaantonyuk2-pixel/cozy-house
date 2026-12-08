-- 62 · Cloudflare Turnstile (bot protection) for the contact form and custom-art requests.
--      Browser: Turnstile widget → token → Edge Function captcha-pass verifies it with Cloudflare (secret TURNSTILE_SECRET)
--      and stores a one-time pass here → the form sends the pass → the database accepts the form only with a fresh pass.
--      Enforced only while store_settings.captchaOn = true (switched on after the secret is set and a test passes).
--      Sign-up / sign-in / password reset use Supabase Auth's own CAPTCHA (Dashboard → Authentication → Attack Protection).
create table if not exists private.captcha_passes (
  pass uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);
revoke all on private.captcha_passes from public, anon, authenticated;

create or replace function private.captcha_ok(p_pass text) returns boolean
language plpgsql security definer set search_path to '' as $$
declare n int;
begin
  if coalesce((select (s.data->>'captchaOn')::boolean from public.store_settings s where s.id = 1), false) is not true then return true; end if;
  if coalesce(p_pass, '') !~ '^[0-9a-f-]{36}$' then return false; end if;
  delete from private.captcha_passes where pass = p_pass::uuid and created_at > now() - interval '10 minutes';
  get diagnostics n = row_count;
  delete from private.captcha_passes where created_at < now() - interval '1 hour';
  return n > 0;
end $$;
revoke all on function private.captcha_ok(text) from public, anon, authenticated;

-- contact form: the pass comes in messages.captcha (never stored)
alter table public.messages add column if not exists captcha text;
grant insert (captcha) on public.messages to anon, authenticated;
create or replace function private.message_captcha() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  if current_user in ('anon', 'authenticated') or coalesce(auth.role(), '') in ('anon', 'authenticated') then
    if not private.captcha_ok(new.captcha) then raise exception 'CAPTCHA'; end if;
  end if;
  new.captcha := null;
  return new;
end $$;
drop trigger if exists messages_captcha on public.messages;
create trigger messages_captcha before insert on public.messages for each row execute function private.message_captcha();

-- custom-art request: the pass comes in p->>'captcha' (added at the start of art_request_submit)
do $do$
declare d text := pg_get_functiondef('public.art_request_submit(uuid,jsonb)'::regprocedure);
begin
  if position('captcha_ok' in d) = 0 then
    d := replace(d, E'begin\n  select coalesce(s.data->', E'begin\n  if not private.captcha_ok(p->>''captcha'') then raise exception ''CAPTCHA''; end if;\n  select coalesce(s.data->');
    if position('captcha_ok' in d) = 0 then raise exception 'art_request_submit: anchor not found'; end if;
    execute d;
  end if;
end $do$;

-- the Edge Function creates passes through this (the private schema is not exposed to the API)
create or replace function public.captcha_pass_new() returns uuid
language sql security definer set search_path to '' as $$ insert into private.captcha_passes default values returning pass $$;
revoke all on function public.captcha_pass_new() from public, anon, authenticated;
grant execute on function public.captcha_pass_new() to service_role;
