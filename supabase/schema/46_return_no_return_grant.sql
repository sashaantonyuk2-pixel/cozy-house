-- 46 · Fix: Seller Central «Кошти без повернення товару» failed with "permission denied for table return_requests".
--      return_requests uses column-level UPDATE grants (status, seller_note); the no_return column from 42 was never
--      granted. RLS still limits updates to admins (policy «Admins handle return requests»).
grant update (no_return) on public.return_requests to authenticated;
