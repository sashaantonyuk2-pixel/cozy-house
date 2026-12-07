-- 53 · Seller Central → Сповіщення: a notification becomes read by itself once the team has acted on what it is about.
--      seller_notifications.ref = 'order:<id>' | 'return:<id>' | 'review:<id>' | 'message:<id>' | 'art:<id>' —
--      filled on insert by a trigger (from the link, or from the order number / review author in the title),
--      so the existing notify functions stay unchanged.
--      Any change made by the team (private.is_admin()) to that row marks its unread notifications read:
--        orders — status, address, tracking…; returns — approve / reject / receive / refund…; reviews — approve / reject;
--        contact messages — opened / replied / archived; custom art — any step.
--      Changes made by customers, Stripe or other service code never mark anything read.

alter table public.seller_notifications add column if not exists ref text check (char_length(ref) <= 40);
create index if not exists seller_notifications_ref_unread_idx on public.seller_notifications (ref) where read_at is null;

create or replace function private.notif_ref_of(p_kind text, p_title text, p_link text, p_at timestamptz)
 returns text language plpgsql stable security definer set search_path to '' as $$
declare r text; no text := substring(p_title from '[A-Z]{2,4}-[0-9]{6}-[0-9]+');
begin
  if p_kind in ('order', 'action') and p_link ~ '^#/admin/order/[0-9]+$' then return 'order:' || substring(p_link from '([0-9]+)$'); end if;
  if p_kind = 'message' and p_link ~ '\?t=[0-9]+$' then return 'message:' || substring(p_link from '\?t=([0-9]+)$'); end if;
  if p_kind = 'art' and p_link ~ '\?id=[0-9]+$' then return 'art:' || substring(p_link from '\?id=([0-9]+)$'); end if;
  if p_kind = 'return' and no is not null then
    select 'return:' || x.id into r from public.return_requests x join public.orders o on o.id = x.order_id
     where o.order_no = no and x.created_at <= p_at + interval '1 minute' order by x.created_at desc limit 1;
    return r;
  end if;
  if p_kind = 'review' then
    select 'review:' || v.id into r from public.reviews v
     where p_title = 'Новий відгук · ' || coalesce(nullif(v.name, ''), 'покупець') || ' · ' || v.rating || ' з 5'
       and v.created_at between p_at - interval '1 minute' and p_at + interval '1 minute'
     order by v.created_at desc limit 1;
    return r;
  end if;
  return null;
end $$;
revoke all on function private.notif_ref_of(text, text, text, timestamptz) from public, anon, authenticated;

create or replace function private.notif_ref_fill() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if new.ref is null then new.ref := private.notif_ref_of(new.kind, new.title, new.link, coalesce(new.created_at, now())); end if;
  return new;
exception when others then return new;
end $$;
revoke all on function private.notif_ref_fill() from public, anon, authenticated;
create or replace trigger notif_ref_fill before insert on public.seller_notifications for each row execute function private.notif_ref_fill();

-- the team changed a row → its notifications are done
create or replace function private.notif_acted() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if private.is_admin() then
    update public.seller_notifications set read_at = now()
     where read_at is null and ref = tg_argv[0] || ':' || new.id;
  end if;
  return new;
exception when others then return new;
end $$;
revoke all on function private.notif_acted() from public, anon, authenticated;

create or replace trigger notif_acted after update on public.orders for each row execute function private.notif_acted('order');
create or replace trigger notif_acted after update on public.return_requests for each row execute function private.notif_acted('return');
create or replace trigger notif_acted after update on public.reviews for each row execute function private.notif_acted('review');
create or replace trigger notif_acted after update on public.messages for each row execute function private.notif_acted('message');
create or replace trigger notif_acted after update on public.art_requests for each row execute function private.notif_acted('art');

-- one-off (run 2026-12-08): ref for older rows, and mark read what had already been handled
update public.seller_notifications set ref = private.notif_ref_of(kind, title, link, created_at) where ref is null;
update public.seller_notifications n set read_at = now() where read_at is null and (
  (kind = 'order' and exists (select 1 from public.orders o where n.ref = 'order:' || o.id and o.status <> 'new')) or
  (kind = 'return' and title like 'Нова заявка%' and exists (select 1 from public.return_requests r where n.ref = 'return:' || r.id and r.status <> 'requested')) or
  (kind = 'review' and exists (select 1 from public.reviews v where n.ref = 'review:' || v.id and v.status <> 'pending')) or
  (kind = 'message' and exists (select 1 from public.messages m where n.ref = 'message:' || m.id and m.status <> 'new')));
