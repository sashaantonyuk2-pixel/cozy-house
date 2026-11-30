-- =====================================================================
-- 22 · Second «made for you» page: handwoven (needs 21). Same tables, kind = 'paint' | 'weave'.
--   Page settings: store_settings.data.art (paintings) and .weave (weaving). Request numbers: ART-… / WVN-…
--   art_requests.item — product type (Wall hanging, Rug…), details — pattern and colors. Photos are optional for weaving.
-- Migration: weaving_page (30.11.2026)
-- =====================================================================
alter table public.art_works add column if not exists kind text not null default 'paint' check (kind in ('paint','weave'));
alter table public.art_requests add column if not exists kind text not null default 'paint' check (kind in ('paint','weave'));
alter table public.art_requests add column if not exists item text check (char_length(item) <= 60);
alter table public.art_requests add column if not exists details text check (char_length(details) <= 400);
alter table public.art_requests alter column no set expression as ((case when kind = 'weave' then 'WVN-' else 'ART-' end) || (1000 + id)::text);

create or replace function private.art_telegram(msg text, kind text) returns void
language plpgsql security definer set search_path to '' as $$
declare s record; tok text;
begin
  select * into s from private.notify_settings where id = 1;
  if not coalesce(s.enabled, false) or s.telegram_chat_id is null then return; end if;
  select decrypted_secret into tok from vault.decrypted_secrets where name = 'telegram_bot_token';
  if tok is null then return; end if;
  perform net.http_post(url := 'https://api.telegram.org/bot' || tok || '/sendMessage',
    body := jsonb_build_object('chat_id', s.telegram_chat_id, 'disable_web_page_preview', true, 'text',
      msg || E'\n\nhttps://sashaantonyuk2-pixel.github.io/cozy-house/seller/#/admin/' || case when kind = 'weave' then 'weave' else 'art' end),
    headers := '{"Content-Type":"application/json"}'::jsonb, timeout_milliseconds := 15000);
exception when others then return;
end $$;
revoke all on function private.art_telegram(text, text) from public, anon, authenticated;

create or replace function public.art_request_submit(p_key uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path to '' as $$
declare st jsonb; nm text; em text; w numeric; h numeric; ph jsonb := '[]'::jsonb; x text; r record; kd text := case when p->>'kind' = 'weave' then 'weave' else 'paint' end;
begin
  select coalesce(s.data->(case when kd = 'weave' then 'weave' else 'art' end), '{}'::jsonb) into st from public.store_settings s where s.id = 1;
  if coalesce(st->>'on', '') <> 'true' then raise exception 'ART_OFF'; end if;
  if p_key is null or jsonb_typeof(p) is distinct from 'object' then raise exception 'BAD_DATA'; end if;
  nm := left(btrim(coalesce(p->>'name', '')), 120); em := lower(left(btrim(coalesce(p->>'email', '')), 200));
  if nm = '' then raise exception 'NO_NAME'; end if;
  if em !~ '^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$' then raise exception 'BAD_EMAIL'; end if;
  if jsonb_typeof(p->'photos') is distinct from 'array' then raise exception 'NO_PHOTO'; end if;
  if jsonb_array_length(p->'photos') not between (case when kd = 'weave' then 0 else 1 end) and 5 then raise exception 'NO_PHOTO'; end if;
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
  insert into public.art_requests (key, kind, item, details, user_id, name, email, size_w, size_h, faces, reports, needed_by, story, photos)
  values (p_key, kd, nullif(left(btrim(coalesce(p->>'item', '')), 60), ''), nullif(left(btrim(coalesce(p->>'details', '')), 400), ''), (select auth.uid()), nm, em, w, h,
    case when (p->>'faces') ~ '^\d{1,2}$' then least((p->>'faces')::int, 20) else 0 end, coalesce(p->>'reports', '') = 'true',
    case when (p->>'needed_by') ~ '^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$' then private.art_date(p->>'needed_by') end,
    nullif(left(btrim(coalesce(p->>'story', '')), 4000), ''), ph)
  returning * into r;
  perform private.art_telegram(case when kd = 'weave' then '🧵 Нова заявка на ткацтво ' else '🎨 Нова заявка на картину ' end || r.no || E'\n' || r.name || ' <' || r.email || '>' ||
    coalesce(E'\n' || r.item, '') || coalesce(E'\nРозмір: ' || trim_scale(r.size_w) || '×' || trim_scale(r.size_h) || ' in', '') || coalesce(E'\n' || r.details, '') || coalesce(E'\n\n' || left(r.story, 800), ''), kd);
  return jsonb_build_object('no', r.no);
end $$;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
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
  perform private.art_telegram(case when p_accept then '✅ ' || r.no || ': покупець погодився на ціну $' || r.quote_price else '✕ ' || r.no || ': покупець відмовився' end || E'\n' || r.name || ' <' || r.email || '>', r.kind);
  return r.status;
end $$;
drop function if exists private.art_telegram(text);
