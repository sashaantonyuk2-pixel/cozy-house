-- 44 · «Сайт у розробці»: while store_settings.data.devMode is true, the shop takes no orders and no custom art requests,
--      except from the e-mails listed in store_settings.data.devTesters (test orders) and from the seller (admin).
--      Switched in Seller Central → Налаштування → «Режим розробки». The storefront shows a banner and blocks checkout
--      itself; these triggers are the safety net (an old open tab, a direct API call). Payments confirmed by Stripe
--      (service role) are never blocked.
create or replace function private.dev_mode_guard() returns trigger language plpgsql security definer set search_path = '' as $$
declare s jsonb; em text; testers text;
begin
  if coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb->>'role', '') = 'service_role' then return new; end if;
  select data into s from public.store_settings where id = 1;
  if s is null or coalesce(s->>'devMode', 'false') <> 'true' then return new; end if;
  if (select private.is_admin()) then return new; end if;
  em := lower(trim(coalesce(case when tg_table_name = 'orders' then new.customer->>'email' else to_jsonb(new)->>'email' end, '')));
  testers := lower(coalesce(s->>'devTesters', ''));
  if em <> '' and em = any(regexp_split_to_array(testers, '[\s,;]+')) then return new; end if;
  raise exception 'store_in_development' using errcode = 'P0001', hint = 'The store is not taking orders yet';
end $$;
revoke execute on function private.dev_mode_guard() from public;
drop trigger if exists orders_dev_mode on public.orders;
create trigger orders_dev_mode before insert on public.orders for each row execute function private.dev_mode_guard();
drop trigger if exists art_requests_dev_mode on public.art_requests;
create trigger art_requests_dev_mode before insert on public.art_requests for each row execute function private.dev_mode_guard();
