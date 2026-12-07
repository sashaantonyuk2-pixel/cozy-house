-- 47 · Refund without the item coming back (parcel lost / customer never received it) must not put the item back in stock:
--      it left the warehouse and shipping was paid. When a return request gets no_return = true, its order is flagged
--      no_restock; order_status_change then skips stock moves for that order (e.g. if it is later set to «Повернене»
--      or «Скасоване»). The flag is set only by this trigger, never by the client.
alter table public.orders add column if not exists no_restock boolean not null default false;

create or replace function private.return_no_restock() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.no_return and (tg_op = 'INSERT' or old.no_return is distinct from true) and new.order_id is not null then
    update public.orders set no_restock = true where id = new.order_id;
  end if;
  return new;
end $$;
drop trigger if exists return_requests_no_restock on public.return_requests;
create trigger return_requests_no_restock after insert or update of no_return on public.return_requests
  for each row execute function private.return_no_restock();

create or replace function private.order_status_change() returns trigger language plpgsql security definer set search_path = '' as $$
declare it jsonb; was_out boolean; now_out boolean; q int;
begin
  if new.status is distinct from old.status then
    if new.status = 'cancelled' and jsonb_array_length(coalesce(old.shipments, '[]'::jsonb)) > 0 then
      raise exception 'ALREADY_SHIPPED';
    end if;
    perform set_config('app.order_ctx', '1', true);
    was_out := old.status in ('cancelled','returned');
    now_out := new.status in ('cancelled','returned');
    if new.no_restock then
      null;  -- goods never came back (refund without return): stock stays as it is
    elsif now_out and not was_out then
      for it in select * from jsonb_array_elements(new.items) loop
        q := greatest(coalesce((it->>'qty')::int, 0) - coalesce((it->>'cancelled_qty')::int, 0), 0);
        if q > 0 then perform private.stock_move(it->>'id', it->'opt', q); end if;
      end loop;
    elsif was_out and not now_out then
      for it in select * from jsonb_array_elements(new.items) loop
        q := greatest(coalesce((it->>'qty')::int, 0) - coalesce((it->>'cancelled_qty')::int, 0), 0);
        if q > 0 then perform private.stock_move(it->>'id', it->'opt', -q); end if;
      end loop;
    end if;
    if new.status = 'shipped' and new.shipped_at is null then new.shipped_at := now(); end if;
    if new.status = 'completed' then new.delivered_at := coalesce(new.delivered_at, now());
    elsif old.status = 'completed' then new.delivered_at := null; end if;
    if new.status = 'returned' then new.returned_at := now(); elsif old.status = 'returned' then new.returned_at := null; new.return_reason := null; end if;
  end if;
  return new;
end $$;

-- existing requests already marked «без повернення»
update public.orders o set no_restock = true from public.return_requests r where r.order_id = o.id and r.no_return;
