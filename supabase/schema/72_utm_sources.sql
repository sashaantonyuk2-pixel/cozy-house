-- 72. Own list of traffic sources (social networks etc.) for the UTM link builder — Seller Central → Маркетинг → UTM-посилання.
--     key = utm_source value (lowercase latin), label = name shown in Seller Central, medium = channel suggested for it.
--     Owner + manager; 20 popular sources pre-filled, more can be added, renamed or removed there.
create table if not exists public.utm_sources (
  key text primary key check (key ~ '^[a-z0-9._-]{1,60}$'),
  label text not null check (char_length(label) between 1 and 60),
  medium text not null default 'social' check (medium ~ '^[a-z0-9._-]{1,60}$'),
  position int not null default 100,
  created_at timestamptz not null default now());
alter table public.utm_sources enable row level security;
drop policy if exists "Owner and manager manage UTM sources" on public.utm_sources;
create policy "Owner and manager manage UTM sources" on public.utm_sources for all to authenticated
  using ((select private.can_catalog())) with check ((select private.can_catalog()));
grant select, insert, update, delete on public.utm_sources to authenticated;
insert into public.utm_sources (key, label, medium, position) values
 ('instagram','Instagram','social',10),('facebook','Facebook','social',20),('tiktok','TikTok','social',30),('pinterest','Pinterest','social',40),
 ('youtube','YouTube','social',50),('threads','Threads','social',60),('x','X (Twitter)','social',70),('reddit','Reddit','social',80),
 ('linkedin','LinkedIn','social',90),('snapchat','Snapchat','social',100),('telegram','Telegram','social',110),('whatsapp','WhatsApp','sms',120),
 ('viber','Viber','sms',130),('google','Google','cpc',140),('bing','Bing','cpc',150),('email','Email','email',160),
 ('newsletter','Розсилка','email',170),('influencer','Блогер','influencer',180),('etsy','Etsy','referral',190),('qr','QR-код','qr',200)
on conflict (key) do nothing;
