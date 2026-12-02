-- 30 · Seller Central may update the new request fields (deposit, payment marks, shipping).
-- art_requests uses column-level UPDATE grants (RLS still limits rows to the team); 28/29 added columns without them,
-- so saving a quote failed with «permission denied for table art_requests».
-- shipped_at / delivered_at are filled by the stage trigger and need no grant.
grant update (deposit, deposit_paid_at, approved_at, paid_at, carrier, tracking) on public.art_requests to authenticated;
