-- =====================================================================
-- 19 · Internal order notes (needs 04, 14). Customers can read their own rows of public.orders, so seller notes live here (team only).
--   admin_note, the text after «Category:» in return_reason and «Refund: …» in payment_ref are moved here by a trigger on every update,
--   whoever writes them (Seller Central, cancel_order(), payments webhook). In orders only the return category and the payment id stay.
-- Migration: order_notes_team_only (30.11.2026)
-- =====================================================================
create table if not exists public.order_notes (
  order_id bigint primary key references public.orders(id) on delete cascade,
  admin_note text,
  return_note text,
  refund_note text,
  updated_at timestamptz not null default now()
);
revoke all on public.order_notes from anon, authenticated;
grant select on public.order_notes to authenticated;
alter table public.order_notes enable row level security;
create policy "Team reads order notes" on public.order_notes for select to authenticated using ((select private.is_admin()));

create or replace function private.order_notes_move() returns trigger
language plpgsql security definer set search_path to '' as $$
declare a text; r text; f text; m text[];
begin
  a := nullif(btrim(coalesce(new.admin_note, '')), '');
  if new.return_reason ~ '^[^:]+:\s*\S' then
    r := btrim(substr(new.return_reason, position(':' in new.return_reason) + 1));
    new.return_reason := btrim(split_part(new.return_reason, ':', 1));
  end if;
  m := regexp_match(coalesce(new.payment_ref, ''), '^(.*?)(?: · )?Refund: (.+)$');
  if m is not null then f := btrim(m[2]); new.payment_ref := nullif(btrim(m[1]), ''); end if;
  new.admin_note := null;
  if a is not null or r is not null or f is not null then
    insert into public.order_notes as n (order_id, admin_note, return_note, refund_note) values (new.id, a, r, f)
    on conflict (order_id) do update set
      admin_note = left(concat_ws(E'\n', n.admin_note, excluded.admin_note), 4000),
      return_note = coalesce(excluded.return_note, n.return_note),
      refund_note = left(concat_ws(' · ', n.refund_note, excluded.refund_note), 1000), updated_at = now();
  end if;
  return new;
end $$;
revoke all on function private.order_notes_move() from public, anon, authenticated;
create trigger orders_notes_move before update on public.orders for each row execute function private.order_notes_move();

-- existing notes
update public.orders set admin_note = admin_note
 where admin_note is not null or return_reason ~ '^[^:]+:\s*\S' or payment_ref ~ 'Refund: ';
