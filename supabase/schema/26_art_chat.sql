-- 26 · Chat for custom paintings / weaving requests + the buyer's requests in the account
-- A request's conversation is an ordinary chat thread whose visitor_key = the request key:
-- the buyer reads/writes it with chat_fetch / chat_send from the request page (works for guests too),
-- the seller answers in Seller Central → «Чат» (topic «art»).

alter table public.chat_threads add column if not exists art_request_id bigint references public.art_requests(id) on delete set null;
alter table public.chat_threads add column if not exists customer_seen_at timestamptz;
create unique index if not exists chat_threads_art_uq on public.chat_threads (art_request_id) where art_request_id is not null;
alter table public.chat_threads drop constraint if exists chat_threads_topic_check;
alter table public.chat_threads add constraint chat_threads_topic_check
  check (topic = any (array['shipping','return','product','payment','other','art']));

-- a thread whose visitor key is a request key belongs to that request
create or replace function private.chat_art_link() returns trigger
language plpgsql security definer set search_path to '' as $$
declare r record;
begin
  if new.art_request_id is null then
    select id, name, email, user_id into r from public.art_requests where key = new.visitor_key;
    if found then
      new.art_request_id := r.id; new.topic := coalesce(new.topic, 'art');
      new.name := coalesce(new.name, left(r.name, 80)); new.email := coalesce(new.email, r.email); new.user_id := coalesce(new.user_id, r.user_id);
    end if;
  end if;
  return new;
end $$;
drop trigger if exists chat_threads_art on public.chat_threads;
create trigger chat_threads_art before insert on public.chat_threads for each row execute function private.chat_art_link();

-- the seller opens (or starts) the conversation of a request
create or replace function public.seller_art_chat(p_request bigint) returns uuid
language plpgsql security definer set search_path to '' as $$
declare r public.art_requests%rowtype; tid uuid;
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  select * into r from public.art_requests where id = p_request;
  if not found then raise exception 'NOT_FOUND'; end if;
  select id into tid from public.chat_threads where art_request_id = r.id or visitor_key = r.key limit 1;
  if tid is null then
    insert into public.chat_threads (visitor_key, user_id, name, email, page, topic, art_request_id)
    values (r.key, r.user_id, left(r.name, 80), r.email,
            '#/' || case when r.kind = 'weave' then 'handwoven' else 'paintings' end || '/request/' || r.key, 'art', r.id)
    returning id into tid;
  end if;
  return tid;
end $$;
revoke all on function public.seller_art_chat(bigint) from public, anon;
grant execute on function public.seller_art_chat(bigint) to authenticated;

-- the buyer has read the shop's messages of this request (whoever holds the key)
create or replace function public.art_chat_seen(p_key uuid) returns void
language sql security definer set search_path to '' as $$
  update public.chat_threads set customer_seen_at = now() where visitor_key = p_key and art_request_id is not null
$$;
grant execute on function public.art_chat_seen(uuid) to anon, authenticated;

-- the signed-in buyer's requests: sent from the account, or with the account's (confirmed) email
create or replace function public.my_art_requests() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'key', r.key, 'no', r.no, 'kind', r.kind, 'item', r.item, 'status', r.status, 'w', r.size_w, 'h', r.size_h,
      'price', case when r.status <> 'new' then r.quote_price end, 'ready', case when r.status <> 'new' then r.quote_ready end,
      'created_at', r.created_at,
      'updates', (select count(*) from public.art_updates u where u.request_id = r.id),
      'unread', coalesce((select count(*) from public.chat_threads t join public.chat_messages m on m.thread_id = t.id
                           where t.art_request_id = r.id and m.sender = 'seller' and m.created_at > coalesce(t.customer_seen_at, '-infinity'::timestamptz)), 0))
    order by r.created_at desc), '[]'::jsonb)
  from public.art_requests r
  where auth.uid() is not null
    and (r.user_id = auth.uid() or lower(r.email) = lower(coalesce((select u.email from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null), '')))
$$;
revoke all on function public.my_art_requests() from public, anon;
grant execute on function public.my_art_requests() to authenticated;
