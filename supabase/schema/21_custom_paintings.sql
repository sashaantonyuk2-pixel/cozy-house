-- =====================================================================
-- 21 · Custom paintings (needs 06, 07, 14, 20). Page settings: store_settings.data.art (public; art.on = page is open).
--   art_works    — portfolio (public, active rows); pictures in product-images/art/
--   art_requests — quote requests; art_updates — progress photos / videos. Customers have NO table access: they open their request by
--                  its secret key (art_request_view / art_request_answer); files go through the edge function art-files.
--   bucket art-media (private): r/<key>/<uuid>.<ext> customer's photos, u/<request id>/<uuid>.<ext> progress files
-- Migration: custom_paintings (30.11.2026)
-- =====================================================================
create table if not exists public.art_works (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  category text check (char_length(category) <= 40),
  story text check (char_length(story) <= 4000),
  size text check (char_length(size) <= 60),
  materials text check (char_length(materials) <= 120),
  time_text text check (char_length(time_text) <= 60),
  image text not null check (image ~ '^https://' and char_length(image) <= 500),
  w integer check (w between 1 and 20000), h integer check (h between 1 and 20000),
  ref_image text check (ref_image ~ '^https://' and char_length(ref_image) <= 500),
  stages jsonb not null default '[]'::jsonb check (jsonb_typeof(stages) = 'array' and jsonb_array_length(stages) <= 8),
  position integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
revoke all on public.art_works from anon, authenticated;
grant select on public.art_works to anon, authenticated;
grant insert, update, delete on public.art_works to authenticated;
alter table public.art_works enable row level security;
create policy "Anyone sees active works" on public.art_works for select to anon, authenticated using (active);
create policy "Team sees all works" on public.art_works for select to authenticated using ((select private.is_admin()));
create policy "Catalog team adds works" on public.art_works for insert to authenticated with check ((select private.can_catalog()));
create policy "Catalog team edits works" on public.art_works for update to authenticated using ((select private.can_catalog())) with check ((select private.can_catalog()));
create policy "Catalog team deletes works" on public.art_works for delete to authenticated using ((select private.can_catalog()));

create table if not exists public.art_requests (
  id bigint generated always as identity primary key,
  no text generated always as ('ART-' || (1000 + id)::text) stored,
  key uuid not null unique,
  user_id uuid references auth.users(id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) <= 200),
  size_w numeric check (size_w > 0 and size_w <= 400), size_h numeric check (size_h > 0 and size_h <= 400),
  faces integer not null default 0 check (faces between 0 and 20),
  reports boolean not null default false,
  needed_by date,
  story text check (char_length(story) <= 4000),
  photos jsonb not null default '[]'::jsonb check (jsonb_typeof(photos) = 'array' and jsonb_array_length(photos) <= 5),
  status text not null default 'new' check (status in ('new','quoted','accepted','painting','finished','declined','closed')),
  quote_price numeric(10,2) check (quote_price > 0), quote_ready date, quote_note text check (char_length(quote_note) <= 2000),
  team_note text check (char_length(team_note) <= 2000),
  answered_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists art_requests_status on public.art_requests (status, created_at desc);
create index if not exists art_requests_user on public.art_requests (user_id);
revoke all on public.art_requests from anon, authenticated;
grant select, delete on public.art_requests to authenticated;
grant update (status, quote_price, quote_ready, quote_note, team_note) on public.art_requests to authenticated;
alter table public.art_requests enable row level security;
create policy "Catalog team reads art requests" on public.art_requests for select to authenticated using ((select private.can_catalog()));
create policy "Catalog team edits art requests" on public.art_requests for update to authenticated using ((select private.can_catalog())) with check ((select private.can_catalog()));
create policy "Owner deletes art requests" on public.art_requests for delete to authenticated using ((select private.is_owner()));
create trigger art_requests_updated_at before update on public.art_requests for each row execute function public.set_updated_at();

create table if not exists public.art_updates (
  id bigint generated always as identity primary key,
  request_id bigint not null references public.art_requests(id) on delete cascade,
  body text check (char_length(body) <= 2000),
  files jsonb not null default '[]'::jsonb check (jsonb_typeof(files) = 'array' and jsonb_array_length(files) <= 6),
  created_at timestamptz not null default now(),
  check (char_length(btrim(coalesce(body, ''))) > 0 or jsonb_array_length(files) > 0)
);
create index if not exists art_updates_request on public.art_updates (request_id);
revoke all on public.art_updates from anon, authenticated;
grant select, insert, delete on public.art_updates to authenticated;
alter table public.art_updates enable row level security;
create policy "Catalog team reads art updates" on public.art_updates for select to authenticated using ((select private.can_catalog()));
create policy "Catalog team adds art updates" on public.art_updates for insert to authenticated with check ((select private.can_catalog()));
create policy "Catalog team deletes art updates" on public.art_updates for delete to authenticated using ((select private.can_catalog()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('art-media', 'art-media', false, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime','video/webm'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
create policy "Catalog team views art media" on storage.objects for select to authenticated using (bucket_id = 'art-media' and (select private.can_catalog()));
create policy "Catalog team uploads art media" on storage.objects for insert to authenticated with check (bucket_id = 'art-media' and (storage.foldername(name))[1] = 'u' and (select private.can_catalog()));
create policy "Catalog team deletes art media" on storage.objects for delete to authenticated using (bucket_id = 'art-media' and (select private.can_catalog()));

create or replace function private.art_telegram(msg text) returns void
language plpgsql security definer set search_path to '' as $$
declare s record; tok text;
begin
  select * into s from private.notify_settings where id = 1;
  if not coalesce(s.enabled, false) or s.telegram_chat_id is null then return; end if;
  select decrypted_secret into tok from vault.decrypted_secrets where name = 'telegram_bot_token';
  if tok is null then return; end if;
  perform net.http_post(url := 'https://api.telegram.org/bot' || tok || '/sendMessage',
    body := jsonb_build_object('chat_id', s.telegram_chat_id, 'disable_web_page_preview', true, 'text',
      msg || E'\n\nhttps://sashaantonyuk2-pixel.github.io/cozy-house/seller/#/admin/art'),
    headers := '{"Content-Type":"application/json"}'::jsonb, timeout_milliseconds := 15000);
exception when others then return;
end $$;
revoke all on function private.art_telegram(text) from public, anon, authenticated;

create or replace function public.art_request_submit(p_key uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path to '' as $$
declare st jsonb; nm text; em text; w numeric; h numeric; ph jsonb := '[]'::jsonb; x text; r record;
begin
  select coalesce(s.data->'art', '{}'::jsonb) into st from public.store_settings s where s.id = 1;
  if coalesce(st->>'on', '') <> 'true' then raise exception 'ART_OFF'; end if;
  if p_key is null or jsonb_typeof(p) is distinct from 'object' then raise exception 'BAD_DATA'; end if;
  nm := left(btrim(coalesce(p->>'name', '')), 120); em := lower(left(btrim(coalesce(p->>'email', '')), 200));
  if nm = '' then raise exception 'NO_NAME'; end if;
  if em !~ '^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$' then raise exception 'BAD_EMAIL'; end if;
  if jsonb_typeof(p->'photos') is distinct from 'array' then raise exception 'NO_PHOTO'; end if;
  if jsonb_array_length(p->'photos') not between 1 and 5 then raise exception 'NO_PHOTO'; end if;
  for x in select jsonb_array_elements_text(p->'photos') loop
    if x !~ ('^r/' || p_key || '/[0-9a-f-]{36}\.(jpg|png|webp)$') or not exists (select 1 from storage.objects o where o.bucket_id = 'art-media' and o.name = x)
      then raise exception 'BAD_PHOTO'; end if;
    ph := ph || to_jsonb(x);
  end loop;
  if (p->>'w') ~ '^\d{1,3}(\.\d{1,2})?$' then w := (p->>'w')::numeric; end if;
  if (p->>'h') ~ '^\d{1,3}(\.\d{1,2})?$' then h := (p->>'h')::numeric; end if;
  if coalesce(w, 1) not between 1 and 400 or coalesce(h, 1) not between 1 and 400 then raise exception 'BAD_SIZE'; end if;
  perform pg_advisory_xact_lock(hashtext('art_request'));
  if (select count(*) from public.art_requests q where q.email = em and q.created_at > now() - interval '1 day') >= 5
     or (select count(*) from public.art_requests q where q.created_at > now() - interval '1 hour') >= 40 then raise exception 'TOO_MANY'; end if;
  if exists (select 1 from public.art_requests q where q.key = p_key) then raise exception 'ALREADY_SENT'; end if;
  insert into public.art_requests (key, user_id, name, email, size_w, size_h, faces, reports, needed_by, story, photos)
  values (p_key, (select auth.uid()), nm, em, w, h,
    case when (p->>'faces') ~ '^\d{1,2}$' then least((p->>'faces')::int, 20) else 0 end, coalesce(p->>'reports', '') = 'true',
    case when (p->>'needed_by') ~ '^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$' then private.art_date(p->>'needed_by') end,
    nullif(left(btrim(coalesce(p->>'story', '')), 4000), ''), ph)
  returning * into r;
  perform private.art_telegram('🎨 Нова заявка на картину ' || r.no || E'\n' || r.name || ' <' || r.email || '>' ||
    coalesce(E'\nРозмір: ' || trim_scale(r.size_w) || '×' || trim_scale(r.size_h) || ' in', '') || coalesce(E'\n\n' || left(r.story, 800), ''));
  return jsonb_build_object('no', r.no);
end $$;
create or replace function private.art_date(t text) returns date language plpgsql immutable set search_path to '' as $$
begin return t::date; exception when others then return null; end $$;
revoke all on function private.art_date(text) from public, anon, authenticated;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;
create or replace function public.art_request_answer(p_key uuid, p_accept boolean) returns text
language plpgsql security definer set search_path to '' as $$
declare r record;
begin
  update public.art_requests set status = case when p_accept then 'accepted' else 'declined' end, answered_at = now()
   where key = p_key and status = 'quoted' and quote_price is not null and p_accept is not null returning * into r;
  if not found then raise exception 'NOT_QUOTED'; end if;
  perform private.art_telegram(case when p_accept then '✅ ' || r.no || ': покупець погодився на ціну $' || r.quote_price else '✕ ' || r.no || ': покупець відмовився' end || E'\n' || r.name || ' <' || r.email || '>');
  return r.status;
end $$;
revoke all on function public.art_request_submit(uuid, jsonb), public.art_request_view(uuid), public.art_request_answer(uuid, boolean) from public;
grant execute on function public.art_request_submit(uuid, jsonb), public.art_request_view(uuid), public.art_request_answer(uuid, boolean) to anon, authenticated;
