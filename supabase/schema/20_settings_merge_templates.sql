-- =====================================================================
-- 20 · Settings saved key by key + editable reply templates (needs 06, 14)
-- Migration: settings_merge_and_templates (30.11.2026)
-- =====================================================================
-- Seller Central sends only the keys changed in this tab and the values it started from. A key that somebody changed in the
-- meantime (DB value differs from both the old and the new one) is not written but returned in «conflicts».
-- Value null removes the key. p_force: keys to write despite the conflict (confirmed by the person).
-- Direct UPDATE is revoked, so an old tab with the old code can't overwrite the settings either.
create or replace function public.seller_save_settings(p_set jsonb, p_was jsonb default '{}'::jsonb, p_force text[] default '{}')
returns jsonb language plpgsql security definer set search_path to '' as $$
declare cur jsonb; k text; v jsonb; bad text[] := '{}'; nw jsonb;
begin
  if not private.can_catalog() then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if p_set is null or jsonb_typeof(p_set) <> 'object' then raise exception 'BAD_DATA'; end if;
  select s.data into cur from public.store_settings s where s.id = 1 for update;
  nw := cur;
  for k, v in select * from jsonb_each(p_set) loop
    if not (k = any(coalesce(p_force, '{}'))) and cur ? k and coalesce(cur->k, 'null') <> v
       and cur->k is distinct from coalesce(p_was->k, 'null'::jsonb) then
      bad := bad || k;
    elsif v = 'null'::jsonb then nw := nw - k;
    else nw := nw || jsonb_build_object(k, v);
    end if;
  end loop;
  if nw is distinct from cur then
    update public.store_settings set data = nw where id = 1 returning data into nw;
  end if;
  return jsonb_build_object('data', nw, 'conflicts', to_jsonb(bad));
end $$;
revoke all on function public.seller_save_settings(jsonb, jsonb, text[]) from public, anon;
grant execute on function public.seller_save_settings(jsonb, jsonb, text[]) to authenticated;
revoke insert, update, delete, truncate on public.store_settings from anon, authenticated;

-- Reply templates. id «mail.ship», «chat.track» … = changed text of a built-in template (defaults are in src/seller/admin/templates.js);
-- «mail.u…» / «chat.u…» = the shop's own template. Team reads, owner and manager edit; customers have no access.
create table if not exists public.reply_templates (
  id text primary key check (id ~ '^(mail|chat)\.[a-z0-9_]{1,40}$'),
  label text check (char_length(label) <= 40),
  subject text check (char_length(subject) <= 200),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
revoke all on public.reply_templates from anon, authenticated;
grant select, insert, update, delete on public.reply_templates to authenticated;
alter table public.reply_templates enable row level security;
create policy "Team reads templates" on public.reply_templates for select to authenticated using ((select private.is_admin()));
create policy "Catalog team adds templates" on public.reply_templates for insert to authenticated with check ((select private.can_catalog()));
create policy "Catalog team edits templates" on public.reply_templates for update to authenticated using ((select private.can_catalog())) with check ((select private.can_catalog()));
create policy "Catalog team deletes templates" on public.reply_templates for delete to authenticated using ((select private.can_catalog()));
create trigger reply_templates_updated_at before update on public.reply_templates for each row execute function public.set_updated_at();
