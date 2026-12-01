-- =====================================================================
-- 24 · Products: «Переваги» — up to 5 short lines (one per line) shown with ticks on the product page (needs 02)
-- Migration: product_highlights (01.12.2026)
-- =====================================================================
alter table public.products add column if not exists highlights text check (char_length(highlights) <= 600);
