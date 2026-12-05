-- 38 · Category pages: banner (wide photo), subtitle and short description.
--      * banner   — wide photo shown next to the title on a top-level category page (empty → the category photo is used);
--      * subtitle — one line under the title in the banner (top-level categories);
--      * description — 1–3 sentences: under the title on a subcategory page, "About" block at the bottom of a top-level page.
--      Edited in Seller Central → Каталог → Категорії → «Банер і опис». Existing RLS policies of categories apply.
alter table public.categories
  add column if not exists banner text,
  add column if not exists subtitle text,
  add column if not exists description text;
alter table public.categories drop constraint if exists categories_banner_check;
alter table public.categories add constraint categories_banner_check check (char_length(banner) <= 500000);
alter table public.categories drop constraint if exists categories_subtitle_check;
alter table public.categories add constraint categories_subtitle_check check (char_length(subtitle) <= 160);
alter table public.categories drop constraint if exists categories_description_check;
alter table public.categories add constraint categories_description_check check (char_length(description) <= 700);
