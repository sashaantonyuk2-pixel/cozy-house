-- 41 · Seller Central → Сповіщення: a saved feed of events for the shop team (works without Telegram).
--      Written by the database:
--        * every custom-art event that also goes to Telegram (private.art_telegram): new request, the customer
--          accepted / declined the price, approved the finished work, cancelled, added or changed the delivery address;
--        * new orders, orders cancelled by the customer, new return requests, contact messages and reviews to moderate.
--      Changes made by the team itself (private.is_admin()) are not announced back to the team.
create table if not exists public.seller_notifications (
  id bigint generated always as identity primary key,
  kind text not null check (char_length(kind) <= 30),
  title text not null check (char_length(title) <= 300),
  body text check (char_length(body) <= 500),
  link text check (char_length(link) <= 300),
  created_at timestamp with time zone default now() not null,
  read_at timestamp with time zone
);
create index if not exists seller_notifications_created_idx on public.seller_notifications (created_at desc);
alter table public.seller_notifications enable row level security;
drop policy if exists "Admins read seller notifications" on public.seller_notifications;
create policy "Admins read seller notifications" on public.seller_notifications for select to authenticated
  using ((select private.is_admin()));
revoke insert, update, delete on public.seller_notifications from anon, authenticated;

create or replace function public.seller_notif_read(p_id bigint default null)
 returns void language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  update public.seller_notifications set read_at = now() where read_at is null and (p_id is null or id = p_id);
end $$;
revoke all on function public.seller_notif_read(bigint) from public, anon;
grant execute on function public.seller_notif_read(bigint) to authenticated;

create or replace function private.notify_seller(p_kind text, p_title text, p_body text, p_link text)
 returns void language plpgsql security definer set search_path to '' as $$
begin
  insert into public.seller_notifications (kind, title, body, link) values (p_kind, left(p_title, 300), left(p_body, 500), left(p_link, 300));
  delete from public.seller_notifications where created_at < now() - interval '120 days';
exception when others then return;
end $$;

-- custom art: everything sent to Telegram is also saved to the feed (even when Telegram is off)
create or replace function private.art_telegram(msg text, kind text)
 returns void language plpgsql security definer set search_path to '' as $$
declare s record; tok text; rno text := substring(msg from '[A-Z]{2,4}-[0-9]+'); rid bigint;
begin
  if rno is not null then select id into rid from public.art_requests where no = rno limit 1; end if;
  perform private.notify_seller('art', split_part(msg, E'\n', 1), nullif(substr(msg, length(split_part(msg, E'\n', 1)) + 2), ''),
    '#/admin/art' || case when rid is not null then '?id=' || rid else case when kind = 'weave' then '?kind=weave' else '' end end);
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

-- orders: new order; cancelled by the customer
create or replace function private.orders_seller_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if tg_op = 'INSERT' then
    perform private.notify_seller('order', 'Нове замовлення ' || new.order_no || ' · $' || to_char(new.total, 'FM999999990.00'),
      nullif(concat_ws(', ', new.customer->>'name', new.customer->>'city', new.customer->>'state'), ''), '#/admin/order/' || new.id);
  elsif new.status = 'cancelled' and old.status is distinct from 'cancelled' and not private.is_admin() then
    perform private.notify_seller('action', 'Покупець скасував замовлення ' || new.order_no, nullif(new.customer->>'name', ''), '#/admin/order/' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists orders_seller_notify on public.orders;
create trigger orders_seller_notify after insert or update of status on public.orders for each row execute function private.orders_seller_notify();

create or replace function private.returns_seller_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
declare no text;
begin
  select order_no into no from public.orders where id = new.order_id;
  perform private.notify_seller('return', 'Нова заявка на повернення · ' || coalesce(no, ''), nullif(new.reason, ''), '#/admin/returns');
  return new;
end $$;
drop trigger if exists returns_seller_notify on public.return_requests;
create trigger returns_seller_notify after insert on public.return_requests for each row execute function private.returns_seller_notify();

create or replace function private.messages_seller_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  perform private.notify_seller('message', 'Повідомлення від ' || coalesce(nullif(new.name, ''), new.email, 'покупця'), left(new.body, 160), '#/admin/messages?t=' || new.id);
  return new;
end $$;
drop trigger if exists messages_seller_notify on public.messages;
create trigger messages_seller_notify after insert on public.messages for each row execute function private.messages_seller_notify();

create or replace function private.reviews_seller_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if new.status = 'pending' then
    perform private.notify_seller('review', 'Новий відгук · ' || coalesce(nullif(new.name, ''), 'покупець') || ' · ' || new.rating || ' з 5', left(coalesce(new.title, new.body), 160), '#/admin/reviews');
  end if;
  return new;
end $$;
drop trigger if exists reviews_seller_notify on public.reviews;
create trigger reviews_seller_notify after insert on public.reviews for each row execute function private.reviews_seller_notify();
