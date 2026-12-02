-- 36 · Custom paintings & weaving: the buyer's delivery address on the request.
--      The buyer adds or changes it on the request page (until it ships); the seller sees it in the request card and when shipping.
alter table public.art_requests add column if not exists ship_to jsonb;

create or replace function public.art_request_set_address(p_key uuid, p_addr jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare a jsonb; r record; had boolean;
begin
  a := jsonb_build_object(
    'name', btrim(coalesce(p_addr->>'name', '')), 'phone', nullif(btrim(coalesce(p_addr->>'phone', '')), ''),
    'address', btrim(coalesce(p_addr->>'address', '')), 'address2', nullif(btrim(coalesce(p_addr->>'address2', '')), ''),
    'city', btrim(coalesce(p_addr->>'city', '')), 'state', upper(btrim(coalesce(p_addr->>'state', ''))), 'zip', btrim(coalesce(p_addr->>'zip', '')), 'country', 'US');
  if char_length(a->>'name') not between 1 and 120 then raise exception 'BAD_FIELD:name'; end if;
  if (a->>'address') !~ '[0-9]' or (a->>'address') !~ '[A-Za-z]' or char_length(a->>'address') > 150 then raise exception 'BAD_FIELD:address'; end if;
  if char_length(coalesce(a->>'address2', '')) > 60 then raise exception 'BAD_FIELD:address2'; end if;
  if char_length(a->>'city') not between 1 and 100 then raise exception 'BAD_FIELD:city'; end if;
  if (a->>'state') !~ '^[A-Z]{2}$' then raise exception 'BAD_FIELD:state'; end if;
  if (a->>'zip') !~ '^\d{5}(-\d{4})?$' then raise exception 'BAD_FIELD:zip'; end if;
  if char_length(coalesce(a->>'phone', '')) > 40 then raise exception 'BAD_FIELD:phone'; end if;
  select ship_to is not null into had from public.art_requests where key = p_key;
  update public.art_requests set ship_to = a
   where key = p_key and status in ('new', 'quoted', 'accepted', 'painting', 'finished') returning * into r;
  if not found then raise exception 'NOT_EDITABLE'; end if;
  perform private.art_telegram('📦 ' || r.no || ': покупець ' || case when had then 'змінив' else 'вказав' end || ' адресу доставки' || E'\n' ||
    (a->>'name') || ', ' || concat_ws(', ', a->>'address', a->>'address2', a->>'city', (a->>'state') || ' ' || (a->>'zip')), r.kind);
  return a;
end $$;
revoke all on function public.art_request_set_address(uuid, jsonb) from public;
grant execute on function public.art_request_set_address(uuid, jsonb) to anon, authenticated;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'ship_min', r.ship_min, 'ship_max', r.ship_max, 'delivery_eta', case when r.status in ('shipped','delivered') then r.delivery_eta end,
    'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
    'shipped_at', r.shipped_at, 'delivered_at', r.delivered_at, 'cancelled_from', r.cancelled_from, 'cancelled_at', r.cancelled_at, 'ship_to', r.ship_to,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;

create or replace function public.my_art_requests() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'key', r.key, 'no', r.no, 'kind', r.kind, 'item', r.item, 'status', r.status, 'w', r.size_w, 'h', r.size_h,
      'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end,
      'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
      'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
      'created_at', r.created_at, 'has_address', r.ship_to is not null,
      'updates', (select count(*) from public.art_updates u where u.request_id = r.id),
      'unread', coalesce((select count(*) from public.chat_threads t join public.chat_messages m on m.thread_id = t.id
                           where t.art_request_id = r.id and m.sender = 'seller' and m.created_at > coalesce(t.customer_seen_at, '-infinity'::timestamptz)), 0))
    order by r.created_at desc), '[]'::jsonb)
  from public.art_requests r
  where auth.uid() is not null
    and (r.user_id = auth.uid() or lower(r.email) = lower(coalesce((select u.email from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null), '')))
$$;
