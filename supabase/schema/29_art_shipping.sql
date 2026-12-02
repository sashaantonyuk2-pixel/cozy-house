-- 29 · Custom paintings / weaving: shipping step and stage rules
-- Flow: new (request) → quoted → accepted (deposit due) → painting (only after the deposit) → finished (photo sent,
-- the buyer approves, balance) → shipped (only when fully paid; carrier + tracking) → delivered.
alter table public.art_requests drop constraint if exists art_requests_status_check;
alter table public.art_requests add constraint art_requests_status_check
  check (status = any (array['new','quoted','accepted','painting','finished','shipped','delivered','declined','closed']));
alter table public.art_requests add column if not exists carrier text;
alter table public.art_requests add column if not exists tracking text;
alter table public.art_requests add column if not exists shipped_at timestamptz;
alter table public.art_requests add column if not exists delivered_at timestamptz;
do $$ begin
  alter table public.art_requests add constraint art_requests_ship_len check (char_length(carrier) <= 60 and char_length(tracking) <= 80);
exception when duplicate_object then null; end $$;

-- the work starts only after the deposit; it ships only when fully paid
create or replace function private.art_stage_guard() returns trigger
language plpgsql set search_path to '' as $$
begin
  if new.status is distinct from old.status then
    if new.status = 'painting' and new.deposit_paid_at is null and new.paid_at is null then raise exception 'DEPOSIT_FIRST'; end if;
    if new.status = 'shipped' then
      if new.paid_at is null then raise exception 'PAY_FIRST'; end if;
      if coalesce(btrim(new.carrier), '') = '' then raise exception 'CARRIER_REQUIRED'; end if;
      new.shipped_at := coalesce(new.shipped_at, now());
    end if;
    if new.status = 'delivered' then new.delivered_at := coalesce(new.delivered_at, now()); end if;
  end if;
  return new;
end $$;
drop trigger if exists art_requests_stage on public.art_requests;
create trigger art_requests_stage before update on public.art_requests for each row execute function private.art_stage_guard();

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
    'shipped_at', r.shipped_at, 'delivered_at', r.delivered_at,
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
      'created_at', r.created_at,
      'updates', (select count(*) from public.art_updates u where u.request_id = r.id),
      'unread', coalesce((select count(*) from public.chat_threads t join public.chat_messages m on m.thread_id = t.id
                           where t.art_request_id = r.id and m.sender = 'seller' and m.created_at > coalesce(t.customer_seen_at, '-infinity'::timestamptz)), 0))
    order by r.created_at desc), '[]'::jsonb)
  from public.art_requests r
  where auth.uid() is not null
    and (r.user_id = auth.uid() or lower(r.email) = lower(coalesce((select u.email from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null), '')))
$$;
