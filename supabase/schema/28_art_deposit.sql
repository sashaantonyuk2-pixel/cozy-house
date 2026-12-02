-- 28 · Custom paintings / weaving: deposit before the work starts, the buyer approves the finished piece, balance before shipping.
-- deposit          — the amount to pay before the work starts (set with the quote; = quote_price when paid in full upfront)
-- deposit_paid_at  — the seller marked the deposit as received
-- approved_at      — the buyer approved the finished piece on the request page
-- paid_at          — the seller marked the whole order as paid (balance received)
alter table public.art_requests add column if not exists deposit numeric(10,2);
alter table public.art_requests add column if not exists deposit_paid_at timestamptz;
alter table public.art_requests add column if not exists approved_at timestamptz;
alter table public.art_requests add column if not exists paid_at timestamptz;
do $$ begin
  alter table public.art_requests add constraint art_requests_deposit_check check (deposit is null or deposit >= 0);
exception when duplicate_object then null; end $$;

create or replace function public.art_request_view(p_key uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('no', r.no, 'kind', r.kind, 'item', r.item, 'details', r.details, 'name', split_part(r.name, ' ', 1), 'status', r.status, 'w', r.size_w, 'h', r.size_h, 'faces', r.faces, 'reports', r.reports,
    'needed_by', r.needed_by, 'story', r.story, 'photos', r.photos, 'created_at', r.created_at,
    'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end, 'note', case when r.status <> 'new' then r.quote_note end,
    'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
    'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'files', u.files, 'at', u.created_at) order by u.id desc) from public.art_updates u where u.request_id = r.id), '[]'::jsonb))
  from public.art_requests r where r.key = p_key
$$;

-- the buyer approves the finished piece (then the balance is due, and the seller ships after it's paid)
create or replace function public.art_request_approve(p_key uuid) returns timestamptz
language plpgsql security definer set search_path to '' as $$
declare r record;
begin
  update public.art_requests set approved_at = now()
   where key = p_key and status = 'finished' and approved_at is null returning * into r;
  if not found then raise exception 'NOT_FINISHED'; end if;
  perform private.art_telegram('👍 ' || r.no || ': покупець погодив готову роботу' ||
    case when r.paid_at is null and r.quote_price is not null then E'\nЗалишок до оплати: $' || (r.quote_price - coalesce(case when r.deposit_paid_at is not null then r.deposit end, 0)) else '' end ||
    E'\n' || r.name || ' <' || r.email || '>', r.kind);
  return r.approved_at;
end $$;
grant execute on function public.art_request_approve(uuid) to anon, authenticated;

create or replace function public.my_art_requests() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'key', r.key, 'no', r.no, 'kind', r.kind, 'item', r.item, 'status', r.status, 'w', r.size_w, 'h', r.size_h,
      'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end,
      'deposit', case when r.status <> 'new' then r.deposit end, 'deposit_paid', r.deposit_paid_at, 'approved', r.approved_at, 'paid', r.paid_at,
      'created_at', r.created_at,
      'updates', (select count(*) from public.art_updates u where u.request_id = r.id),
      'unread', coalesce((select count(*) from public.chat_threads t join public.chat_messages m on m.thread_id = t.id
                           where t.art_request_id = r.id and m.sender = 'seller' and m.created_at > coalesce(t.customer_seen_at, '-infinity'::timestamptz)), 0))
    order by r.created_at desc), '[]'::jsonb)
  from public.art_requests r
  where auth.uid() is not null
    and (r.user_id = auth.uid() or lower(r.email) = lower(coalesce((select u.email from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null), '')))
$$;
