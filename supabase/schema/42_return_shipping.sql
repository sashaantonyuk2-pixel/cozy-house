-- 42 · Returns: the customer confirms sending the parcel back — carrier + tracking number and/or a photo of the label.
--      Columns on return_requests; the customer writes them only through public.return_ship() (approved returns, own rows).
--      The label photo lives in the private bucket return-media under "<user id>/…" (same policies as the return photos).
alter table public.return_requests
  add column if not exists return_carrier text check (char_length(return_carrier) <= 40),
  add column if not exists return_tracking text check (char_length(return_tracking) <= 60),
  add column if not exists return_label text check (char_length(return_label) <= 300),
  add column if not exists return_shipped_at timestamp with time zone;

create or replace function public.return_ship(p_id bigint, p_carrier text, p_tracking text, p_label text)
 returns void language plpgsql security definer set search_path to '' as $$
declare r public.return_requests; no text; c text := nullif(btrim(coalesce(p_carrier, '')), ''); t text := nullif(upper(regexp_replace(coalesce(p_tracking, ''), '\s+', '', 'g')), ''); l text := nullif(btrim(coalesce(p_label, '')), '');
begin
  select * into r from public.return_requests where id = p_id for update;
  if r.id is null or r.user_id is distinct from auth.uid() then raise exception 'NOT_FOUND'; end if;
  if r.status <> 'approved' then raise exception 'NOT_APPROVED'; end if;
  if t is null and l is null then raise exception 'NEED_TRACKING_OR_LABEL'; end if;
  if t is not null and (c is null or t !~ '^[A-Z0-9-]{6,40}$') then raise exception 'BAD_TRACKING'; end if;
  if l is not null and l not like auth.uid()::text || '/%' then raise exception 'BAD_LABEL'; end if;
  update public.return_requests set return_carrier = left(c, 40), return_tracking = t, return_label = coalesce(l, return_label),
    return_shipped_at = now(), updated_at = now() where id = p_id;
  select order_no into no from public.orders where id = r.order_id;
  perform private.notify_seller('return', 'Покупець надіслав повернення · ' || coalesce(no, ''),
    coalesce(nullif(concat_ws(' ', c, t), ''), 'Фото етикетки додано'), '#/admin/returns?status=approved');
end $$;
revoke all on function public.return_ship(bigint, text, text, text) from public, anon;
grant execute on function public.return_ship(bigint, text, text, text) to authenticated;

-- A return of a signed-in customer can't be marked received / refunded until the customer reported the shipment
-- (tracking number or label photo). Guest returns (no account) are not blocked — they have no form for it.
create or replace function private.return_needs_shipment() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if new.status in ('received', 'refunded') and old.status = 'approved' and new.user_id is not null and new.return_shipped_at is null then
    raise exception 'RETURN_NOT_SHIPPED' using hint = 'The customer has to add the tracking number or a photo of the label first.';
  end if;
  return new;
end $$;
drop trigger if exists return_needs_shipment on public.return_requests;
create trigger return_needs_shipment before update of status on public.return_requests for each row execute function private.return_needs_shipment();

-- Refund without sending the item back (lost parcel, item not received, not worth shipping back): the seller sets
-- no_return = true; then the customer needs no tracking / label and the return can go straight to «refunded».
alter table public.return_requests add column if not exists no_return boolean default false not null;
create or replace function private.return_needs_shipment() returns trigger
 language plpgsql security definer set search_path to '' as $$
begin
  if new.status in ('received', 'refunded') and old.status = 'approved' and new.user_id is not null
     and new.return_shipped_at is null and not coalesce(new.no_return, false) then
    raise exception 'RETURN_NOT_SHIPPED' using hint = 'The customer has to add the tracking number or a photo of the label first.';
  end if;
  return new;
end $$;
