-- 40 · My account → Notifications: an in-site feed of updates for signed-in customers.
--      Rows are written only by triggers (security definer) when the shop changes something:
--        * orders: confirmed, shipped (whole or part), delayed, delivered, cancelled, returned, refunded;
--        * return requests: approved, declined, received, refunded;
--        * custom art requests: quote ready, photos ready for approval, shipped, delivered, declined, cancelled;
--        * custom art progress photos (art_updates).
--      Customers can only read their own rows and mark them read through notif_mark_read().
create table if not exists public.customer_notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (char_length(kind) <= 30),
  title text not null check (char_length(title) <= 200),
  body text check (char_length(body) <= 500),
  link text check (char_length(link) <= 300),
  created_at timestamp with time zone default now() not null,
  read_at timestamp with time zone
);
create index if not exists customer_notifications_user_idx on public.customer_notifications (user_id, created_at desc);
alter table public.customer_notifications enable row level security;
drop policy if exists "Customers read own notifications" on public.customer_notifications;
create policy "Customers read own notifications" on public.customer_notifications for select to authenticated
  using (user_id = (select auth.uid()));
revoke insert, update, delete on public.customer_notifications from anon, authenticated;

create or replace function public.notif_mark_read(p_id bigint default null)
 returns void language sql security definer set search_path to '' as $$
  update public.customer_notifications set read_at = now()
   where user_id = auth.uid() and read_at is null and (p_id is null or id = p_id);
$$;
revoke all on function public.notif_mark_read(bigint) from public, anon;
grant execute on function public.notif_mark_read(bigint) to authenticated;

create or replace function private.notify_customer(p_user uuid, p_kind text, p_title text, p_body text, p_link text)
 returns void language plpgsql security definer set search_path to '' as $$
begin
  if p_user is null then return; end if;
  insert into public.customer_notifications (user_id, kind, title, body, link)
  values (p_user, p_kind, left(p_title, 200), left(p_body, 500), left(p_link, 300));
  -- keep the newest 200 per customer
  delete from public.customer_notifications where user_id = p_user and id not in
    (select id from public.customer_notifications where user_id = p_user order by created_at desc limit 200);
end $$;

-- ---------- orders ----------
create or replace function private.orders_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
declare no text := new.order_no; l text := '#/account/orders/' || new.order_no;
  ns int := coalesce(jsonb_array_length(case when jsonb_typeof(new.shipments) = 'array' then new.shipments end), 0);
  os int := coalesce(jsonb_array_length(case when jsonb_typeof(old.shipments) = 'array' then old.shipments end), 0);
begin
  if new.user_id is null then return new; end if;
  if new.status is distinct from old.status then
    case new.status
      when 'confirmed' then perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' confirmed', 'We’re preparing your order for shipping.', l);
      when 'shipped' then perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' has shipped',
        coalesce(nullif(concat_ws(' ', new.carrier, new.tracking_number), ''), 'Your order is on its way.'), l);
      when 'completed' then perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' was delivered', 'We hope you love it! Share your thoughts with a quick review on the order page.', l);
      when 'cancelled' then perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' was cancelled',
        case when new.payment_status in ('paid', 'partially_refunded') then 'Your payment will be refunded to the original payment method.' else null end, l);
      when 'returned' then perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' was returned', 'Your refund is being processed.', l);
      else null;
    end case;
  elsif ns > os and new.status = 'confirmed' then
    perform private.notify_customer(new.user_id, 'order', 'Part of order ' || no || ' has shipped', 'The remaining items will ship separately.', l);
  end if;
  if new.delayed_at is not null and new.delayed_at is distinct from old.delayed_at then
    perform private.notify_customer(new.user_id, 'order', 'Order ' || no || ' is delayed',
      coalesce(nullif(new.delay_reason, ''), 'We’re sorry — your delivery will take a little longer.'), l);
  end if;
  if new.payment_status in ('refunded', 'partially_refunded') and new.payment_status is distinct from old.payment_status then
    perform private.notify_customer(new.user_id, 'refund', case when new.payment_status = 'refunded' then 'Refund issued for order ' else 'Partial refund issued for order ' end || no,
      'Refunds can take 5–10 business days to appear.', l);
  end if;
  return new;
end $$;
drop trigger if exists orders_notify on public.orders;
create trigger orders_notify after update on public.orders for each row execute function private.orders_notify();

-- ---------- return requests ----------
create or replace function private.returns_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
declare no text;
begin
  if new.status is not distinct from old.status or new.user_id is null then return new; end if;
  select order_no into no from public.orders where id = new.order_id;
  perform private.notify_customer(new.user_id, 'return',
    case new.status when 'approved' then 'Return approved — order ' when 'rejected' then 'Return request declined — order '
      when 'received' then 'We’ve received your return — order ' when 'refunded' then 'Return refunded — order ' else 'Return updated — order ' end || coalesce(no, ''),
    case new.status when 'approved' then 'Check your email for the return instructions.' when 'refunded' then 'Refunds can take 5–10 business days to appear.' else null end,
    '#/account/returns');
  return new;
end $$;
drop trigger if exists returns_notify on public.return_requests;
create trigger returns_notify after update of status on public.return_requests for each row execute function private.returns_notify();

-- ---------- custom art ----------
create or replace function private.art_link(r public.art_requests) returns text
 language sql immutable set search_path to '' as $$
  select '#/' || case when r.kind = 'weave' then 'handwoven' else 'paintings' end || '/request/' || r.key::text;
$$;
create or replace function private.art_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
declare what text := case when new.kind = 'weave' then 'handwoven piece' else 'painting' end;
begin
  if new.user_id is null or new.status is not distinct from old.status then return new; end if;
  case new.status
    when 'quoted' then perform private.notify_customer(new.user_id, 'art', 'Your quote is ready — request ' || new.no, 'See the price and timing for your ' || what || '.', private.art_link(new));
    when 'finished' then perform private.notify_customer(new.user_id, 'art', 'Photos of your ' || what || ' are ready', 'Please take a look and approve them — request ' || new.no || '.', private.art_link(new));
    when 'shipped' then perform private.notify_customer(new.user_id, 'art', 'Your ' || what || ' has shipped', coalesce(nullif(concat_ws(' ', new.carrier, new.tracking), ''), 'Request ' || new.no), private.art_link(new));
    when 'delivered' then perform private.notify_customer(new.user_id, 'art', 'Your ' || what || ' was delivered', 'Request ' || new.no, private.art_link(new));
    when 'declined' then perform private.notify_customer(new.user_id, 'art', 'Update on request ' || new.no, 'Unfortunately we can’t take this request.', private.art_link(new));
    when 'cancelled' then perform private.notify_customer(new.user_id, 'art', 'Request ' || new.no || ' was cancelled', null, private.art_link(new));
    else null;
  end case;
  return new;
end $$;
drop trigger if exists art_notify on public.art_requests;
create trigger art_notify after update of status on public.art_requests for each row execute function private.art_notify();

create or replace function private.art_update_notify() returns trigger
 language plpgsql security definer set search_path to '' as $$
declare r public.art_requests;
begin
  select * into r from public.art_requests where id = new.request_id;
  if r.user_id is not null then
    perform private.notify_customer(r.user_id, 'art', 'New progress photos — request ' || r.no,
      coalesce(nullif(left(new.body, 160), ''), 'See how your ' || case when r.kind = 'weave' then 'handwoven piece' else 'painting' end || ' is coming along.'), private.art_link(r));
  end if;
  return new;
end $$;
drop trigger if exists art_update_notify on public.art_updates;
create trigger art_update_notify after insert on public.art_updates for each row execute function private.art_update_notify();

-- mark read everything about one order (link) or of one kind (e.g. 'return') — used when the customer opens that page
create or replace function public.notif_mark_read_by(p_link text default null, p_kind text default null)
 returns void language sql security definer set search_path to '' as $$
  update public.customer_notifications set read_at = now()
   where user_id = auth.uid() and read_at is null
     and (p_link is not null or p_kind is not null)
     and (p_link is null or link = p_link) and (p_kind is null or kind = p_kind);
$$;
revoke all on function public.notif_mark_read_by(text, text) from public, anon;
grant execute on function public.notif_mark_read_by(text, text) to authenticated;
