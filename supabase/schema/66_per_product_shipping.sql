-- 66. Shipping per product: products.ship_fee (null = the shop's Standard rate, 0 = free).
--     private.quote_order(): standard shipping = sum over DIFFERENT products in the order (any quantity / variant counts once);
--     express = that sum + (shipExpress − shipStandard) once. Same rule in the storefront (shipFeeOf / shipStdOf in store.js).
alter table public.products add column if not exists ship_fee numeric(8,2);
alter table public.products drop constraint if exists products_ship_fee_chk;
alter table public.products add constraint products_ship_fee_chk check (ship_fee is null or (ship_fee >= 0 and ship_fee <= 1000));
-- quote_order: see the live definition (34_shipping_terms.sql + 48_qty_limit.sql + this change):
--   select ... p.ship_fee ...; if not (pr.id = any(seen)) then seen := seen || pr.id; std_sum := std_sum + coalesce(pr.ship_fee, v_std); end if;
--   ship := case when is_exp then std_sum + greatest(v_exp - v_std, 0) else std_sum end;
