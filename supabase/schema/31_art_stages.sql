-- 31 · Custom paintings / weaving: five stages that only move forward, cancellation, ready date after the deposit.
-- 1 new (request / talk) → 2 quoted (price offer; the buyer accepts → accepted) → 3 accepted (deposit) →
-- 4 painting → finished (work, photo report, approval, balance) → 5 shipped → delivered.
-- Any open request can be cancelled; if the work had started (painting/finished) the deposit is not refunded.
alter table public.art_requests drop constraint if exists art_requests_status_check;
alter table public.art_requests add constraint art_requests_status_check
  check (status = any (array['new','quoted','accepted','painting','finished','shipped','delivered','declined','closed','cancelled']));
alter table public.art_requests add column if not exists cancel_reason text;
alter table public.art_requests add column if not exists cancelled_from text;
alter table public.art_requests add column if not exists cancelled_at timestamptz;
do $$ begin
  alter table public.art_requests add constraint art_requests_cancel_len check (char_length(cancel_reason) <= 300);
exception when duplicate_object then null; end $$;

create or replace function private.art_stage_guard() returns trigger
language plpgsql set search_path to '' as $$
declare ok boolean;
begin
  if new.status is distinct from old.status then
    ok := case
      when new.status in ('cancelled', 'closed') then old.status not in ('shipped', 'delivered', 'cancelled')
      when old.status = 'new' then new.status = 'quoted'
      when old.status = 'quoted' then new.status in ('accepted', 'declined')
      when old.status = 'accepted' then new.status = 'painting'
      when old.status = 'painting' then new.status = 'finished'
      when old.status = 'finished' then new.status = 'shipped'
      when old.status = 'shipped' then new.status = 'delivered'
      when old.status = 'declined' then new.status = 'quoted'   -- a new offer after a refusal
      else false end;
    if not ok then raise exception 'STEP_ORDER'; end if;
    if new.status = 'painting' and new.deposit_paid_at is null and new.paid_at is null then raise exception 'DEPOSIT_FIRST'; end if;
    if new.status = 'shipped' then
      if new.paid_at is null then raise exception 'PAY_FIRST'; end if;
      if coalesce(btrim(new.carrier), '') = '' then raise exception 'CARRIER_REQUIRED'; end if;
      new.shipped_at := coalesce(new.shipped_at, now());
    end if;
    if new.status = 'delivered' then new.delivered_at := coalesce(new.delivered_at, now()); end if;
    if new.status = 'cancelled' then new.cancelled_at := now(); new.cancelled_from := old.status; end if;
  end if;
  -- the ready-by date is set only once the deposit is in
  if new.quote_ready is distinct from old.quote_ready and new.quote_ready is not null and new.deposit_paid_at is null and new.paid_at is null then
    raise exception 'DATE_AFTER_DEPOSIT';
  end if;
  return new;
end $$;

grant update (cancel_reason) on public.art_requests to authenticated;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'carrier', case when r.status in ('shipped','delivered') then r.carrier end, 'tracking', case when r.status in ('shipped','delivered') then r.tracking end,
    'shipped_at', r.shipped_at, 'delivered_at', r.delivered_at, 'cancelled_from', r.cancelled_from, 'cancelled_at', r.cancelled_at,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;
