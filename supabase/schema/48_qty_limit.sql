-- 48 · Max quantity of one product per order (anti-abuse): store_settings.data.maxQtyPerItem — default 5, 0 = no limit.
--      All variants of a product count together. Checked in private.quote_order (used by orders → prepare_order and by
--      checkout_quote → Stripe), so it cannot be bypassed from the browser. Admins (Seller Central) are not limited.
--      Error: QTY_LIMIT:<product name>:<limit> — the storefront shows "You can order up to N of “…” per order".
create or replace function private.qty_limit_check(items jsonb) returns void language plpgsql stable security definer set search_path = '' as $$
declare lim int; num text; r record;
begin
  if (select private.is_admin()) then return; end if;
  select s.data->>'maxQtyPerItem' into num from public.store_settings s where s.id = 1;
  lim := case when num ~ '^\d+$' then num::int else 5 end;
  if lim <= 0 then return; end if;
  for r in
    select it->>'id' id, sum(case when (it->>'qty') ~ '^\d+$' then (it->>'qty')::int else 0 end) q
    from jsonb_array_elements(items) it group by it->>'id'
  loop
    if r.q > lim then
      raise exception 'QTY_LIMIT:%:%', left(coalesce((select p.name from public.products p where p.id = r.id), 'item'), 120), lim;
    end if;
  end loop;
end $$;
revoke execute on function private.qty_limit_check(jsonb) from public;

-- add the check to quote_order (right after the customer fields are validated)
do $mig$
declare d text;
begin
  d := pg_get_functiondef('private.quote_order'::regproc);
  if position('qty_limit_check' in d) = 0 then
    d := replace(d, $x$  c := c || jsonb_build_object('email', lower(btrim(c->>'email')));$x$,
                    $x$  perform private.qty_limit_check(items);
  c := c || jsonb_build_object('email', lower(btrim(c->>'email')));$x$);
    if position('qty_limit_check' in d) = 0 then raise exception 'quote_order: anchor not found'; end if;
    execute d;
  end if;
end $mig$;
