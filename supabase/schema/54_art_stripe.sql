-- 54 · Custom paintings / weaving: the buyer pays the deposit (after accepting the price) and the balance
--      (after approving the finished piece) by card on the request page — Stripe Checkout via the art-pay function.
--      payments-webhook calls art_paid_stripe() with the service role: it records the payment, marks
--      deposit_paid_at / paid_at (paid in full upfront → both) and notifies the seller (feed + Telegram).
--      The seller can still mark a payment received by hand (bank transfer etc.).

alter table public.payments add column if not exists art_id bigint references public.art_requests(id) on delete set null;
create index if not exists payments_art_id_idx on public.payments (art_id) where art_id is not null;

create or replace function public.art_paid_stripe(p_id bigint, p_part text, p_amount numeric, p_ref text)
 returns text language plpgsql security definer set search_path to '' as $$
declare r public.art_requests; is_full boolean; what text;
begin
  if p_part not in ('deposit', 'balance') then raise exception 'BAD_PART'; end if;
  select * into r from public.art_requests where id = p_id for update;
  if not found then return 'unknown'; end if;
  insert into public.payments (art_id, provider, provider_ref, amount, currency, status)
       values (p_id, 'stripe', p_ref, p_amount, 'USD', 'succeeded')
  on conflict (provider_ref) do nothing;
  if not found then return 'already'; end if;
  is_full := r.deposit is not null and r.deposit >= r.quote_price;
  if p_part = 'deposit' then
    update public.art_requests set deposit_paid_at = coalesce(deposit_paid_at, now()),
           paid_at = case when is_full then coalesce(paid_at, now()) else paid_at end where id = p_id;
    what := case when is_full then 'повну оплату' else 'передоплату' end;
  else
    update public.art_requests set paid_at = coalesce(paid_at, now()) where id = p_id;
    what := 'решту';
  end if;
  perform private.art_telegram('💳 ' || r.no || ': покупець оплатив ' || what || ' $' || to_char(p_amount, 'FM999999990.00') || ' карткою (Stripe)'
    || case when r.status in ('cancelled', 'closed', 'declined') then E'\n⚠️ Заявку вже скасовано — поверніть кошти у Stripe.' else '' end,
    case when r.kind = 'weave' then 'weave' else 'paint' end);
  return 'ok';
end $$;
revoke all on function public.art_paid_stripe(bigint, text, numeric, text) from public, anon, authenticated;
grant execute on function public.art_paid_stripe(bigint, text, numeric, text) to service_role;
