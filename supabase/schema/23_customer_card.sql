-- =====================================================================
-- 23 · Seller Central: customer card (needs 14). Ties the key used by seller_customers() (account email) with the account id,
--   so the card also finds orders placed with another email. Admins only, returns nothing but id and key.
-- Migration: customer_card (01.12.2026)
-- =====================================================================
create or replace function public.seller_customer_ids(p_key text default null, p_user uuid default null)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare r jsonb;
begin
  if not private.is_admin() then raise exception 'NOT_ALLOWED'; end if;
  select jsonb_build_object('user_id', u.id, 'key', lower(u.email)) into r from auth.users u
   where case when p_user is not null then u.id = p_user else lower(u.email) = lower(btrim(p_key)) end limit 1;
  return coalesce(r, '{}'::jsonb);
end; $$;
revoke all on function public.seller_customer_ids(text, uuid) from public, anon;
grant execute on function public.seller_customer_ids(text, uuid) to authenticated;
