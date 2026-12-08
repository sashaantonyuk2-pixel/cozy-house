-- 63 · «See it on your wall» for products (wall décor: posters, mirrors, clocks, shelves…).
--      products.wall = {w, h} in inches + img: a photo of the item without background (transparent WebP/PNG in product-images).
--      The buyer's room photo never leaves the browser; only this one cut-out picture per product is stored.
alter table public.products add column if not exists wall jsonb
  check (wall is null or (jsonb_typeof(wall) = 'object' and (wall->>'w')::numeric between 1 and 400 and (wall->>'h')::numeric between 1 and 400
         and coalesce(wall->>'img','') ~ '^https://'));
comment on column public.products.wall is 'See it on your wall: {w, h} in inches + img (photo of the item without background, transparent WebP/PNG). Null = no preview.';
