-- SEO title / meta description per category and subcategory (edited in Seller Central → SEO → Категорії)
alter table public.categories add column if not exists seo_title text, add column if not exists seo_desc text;
alter table public.categories add constraint categories_seo_len check (char_length(coalesce(seo_title,''))<=120 and char_length(coalesce(seo_desc,''))<=320);
