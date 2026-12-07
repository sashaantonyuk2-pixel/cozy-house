-- 45 · Customer can end a chat («End chat» in the chat widget).
--      The conversation is closed (status 'closed', ended_by = 'customer'), the widget forgets it on that device and the
--      next message starts a new conversation. The shop keeps the closed conversation in Seller Central → Чат («Закриті»);
--      a signed-in customer still sees it under My account → Messages. Reopening (by the shop) clears ended_by.
alter table public.chat_threads add column if not exists ended_by text;
alter table public.chat_threads drop constraint if exists chat_threads_ended_by_check;
alter table public.chat_threads add constraint chat_threads_ended_by_check check (ended_by is null or ended_by in ('customer'));

create or replace function private.chat_closed_at() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status = 'closed' and old.status is distinct from 'closed' then new.closed_at := now();
  elsif new.status <> 'closed' then new.closed_at := null; new.ended_by := null; end if;
  return new;
end $$;

create or replace function public.chat_end(p_key uuid) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if p_key is null then return false; end if;
  update public.chat_threads set status = 'closed', ended_by = 'customer' where visitor_key = p_key and status <> 'closed';
  return found;
end $$;
revoke execute on function public.chat_end(uuid) from public;
grant execute on function public.chat_end(uuid) to anon, authenticated;
