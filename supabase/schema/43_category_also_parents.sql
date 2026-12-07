-- 43 · Cross-listed subcategories: a subcategory has one main parent (parent_id) and can also be shown
--      under other top-level categories (also_parents). Products stay in the subcategory and appear
--      wherever it is shown. Edited in Seller Central → Категорії → «Банер, опис, фільтри» → «Також показувати в».
alter table public.categories add column if not exists also_parents text[] not null default '{}';
-- keep only existing top-level categories, never the main parent or itself; top-level categories have none
create or replace function private.categories_also_clean() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.parent_id is null then new.also_parents := '{}'; return new; end if;
  new.also_parents := coalesce((select array_agg(distinct a) from unnest(new.also_parents) a
    where a <> new.id and a <> new.parent_id
      and exists (select 1 from public.categories c where c.id = a and c.parent_id is null)), '{}');
  return new;
end $$;
drop trigger if exists categories_also_clean on public.categories;
create trigger categories_also_clean before insert or update of also_parents, parent_id on public.categories
  for each row execute function private.categories_also_clean();
