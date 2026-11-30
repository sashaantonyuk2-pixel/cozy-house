-- =====================================================================
-- 17 · Chat inbox (needs 05, 04). Seller Central → «Чат»: folders, topic, linked order.
--   topic     — chosen by the seller; order_id — order linked by the seller; closed_at — set by the trigger
--   «Потрібна відповідь» = open and the last message is the customer's (last_customer_at >= last_at); computed in the page.
-- Migration: chat_inbox_topic_order (30.11.2026)
-- =====================================================================
alter table public.chat_threads add column if not exists topic text;
alter table public.chat_threads add column if not exists order_id bigint references public.orders(id) on delete set null;
alter table public.chat_threads add column if not exists closed_at timestamptz;
alter table public.chat_threads add constraint chat_threads_topic_check check (topic in ('shipping','return','product','payment','other'));
create index if not exists chat_threads_order_idx on public.chat_threads (order_id) where order_id is not null;
grant update (topic, order_id) on public.chat_threads to authenticated;
create or replace function private.chat_closed_at() returns trigger
language plpgsql set search_path to '' as $$
begin
  if new.status = 'closed' and old.status is distinct from 'closed' then new.closed_at := now();
  elsif new.status <> 'closed' then new.closed_at := null; end if;
  return new;
end $$;
create trigger chat_threads_closed before update of status on public.chat_threads for each row execute function private.chat_closed_at();
