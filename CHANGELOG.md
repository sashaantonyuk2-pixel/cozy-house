# Журнал змін — CozyHouseVibe

Усі зміни сайту, від найновіших до найстаріших. Сайт: https://sashaantonyuk2-pixel.github.io/cozy-house/

Записи додаються двома способами:
- **вручну** — коротко описуємо, що змінилось і навіщо;
- **автоматично** — якщо зміну залили без запису тут, GitHub сам додасть її сюди з назвою й описом коміту (позначка «авто»).

<!-- NEW ENTRIES BELOW -->

## 2026-12-21 — Account → Returns & refunds: order number never wraps
- Store: return and refund rows are a header line with three columns — «Order # CHV-…» (own column, no wrapping), details (requested/placed date · items · reason or order total), «View order» — and the status / refund note full width below. On phones: number + button on the first line, details on the second.
- Seller Central → Повернення: the first column of the compact rows widened (min 170px, no wrapping) for full order numbers like CHV-261207-3914.


## 2026-12-21 — Повернення: compact rows, full card on click
- Each return is now a one-line row (order no. + date, customer + reason, items + quantity + photo count, refund amount, status); click to open the full card (details, photos, actions, refund, letters).
- Returns that need action (new, approved, received) open automatically; finished ones (refunded, rejected) stay folded. Your own open/close choice is kept while you work (until reload). Photos in the card are smaller (84px).
- Phone: the row takes three lines (no. · date | amount, customer · reason | status, items).


## 2026-12-21 — UTM: built-in guide «Як користуватись»
- Collapsible block at the top of Маркетинг → UTM-посилання (open until closed, remembered `utmHelpOpen`): what UTM is for, the 7 steps of the form, 7 examples (Instagram bio and story, paid Facebook/Instagram ads, Pinterest pin, blogger, newsletter, QR card in the parcel), rules for clean stats (one campaign name per promotion, separate links per place, no UTM on internal links), where to see results.


## 2026-12-21 — UTM: own list of sources (social networks) — add, rename, remove
- DB (72_utm_sources): table `utm_sources` (key = utm_source, label, default medium, position; owner + manager), pre-filled with 20: Instagram, Facebook, TikTok, Pinterest, YouTube, Threads, X, Reddit, LinkedIn, Snapchat, Telegram, WhatsApp, Viber, Google, Bing, Email, Розсилка, Блогер, Etsy, QR-код.
- UTM builder: «Джерело» is now a list from that table + «＋ Нове джерело…» (name, mark auto-made from the name, default channel) — added right there and selected; choosing a source sets its default channel.
- New block «Джерела» under the saved links: rename, change default channel, delete (published links keep working, stats stay), number of links per source. The mark itself can't be changed, so old and new links are counted together.
- Fix: saving a link disabled the wrong button.


## 2026-12-21 — UTM link builder; analytics ready for more traffic
- Seller Central → Маркетинг → new tab «UTM-посилання» (owner + manager): build a link — where it leads (home, product, category, catalog, paintings, weaving, any page), utm_source (suggestions), utm_medium (social, paid_social, cpc, email, influencer, referral, qr, sms, affiliate, display or own), campaign, content, term; values normalised to lowercase latin with «-»; live preview, copy. Products and categories link to their own SEO pages (p/…, c/… from seo-map.json, so social previews show the item), otherwise `?utm…#/product/<id>`.
- Saved links list: visits, orders (+ conversion) and revenue per link for 7/30/90/365 days, search, 25 per page, copy, «Дублювати» (prefills the form), delete with confirmation (a published link keeps working).
- DB (71_utm_links_analytics_scale): table `utm_links` (RLS owner + manager, format checks), RPC `utm_link_stats(from, to)` (first-touch source of each visit, cancelled orders count 0; checked as a signed-in owner); indexes `analytics_events(product_id, at)` and `(campaign, at)` for visits; daily cron «analytics-cleanup» (03:17 UTC) removes raw analytics events older than 400 days in batches — orders/sales are not affected.
- Analytics tables were already paged (25/50/100) and server lists capped (100–1000 rows); the new index and cleanup keep reports fast and the database small as traffic grows.
- New file `src/seller/admin/utm.js` (build.py ADMIN list). «Маркетинг» sub-tabs now show for managers too (SEO tab only where allowed).


## 2026-12-21 — SEO: site verification, shipping/returns and store markup for Google
- Seller Central → SEO → Головна сторінка (owner): new panel «Підтвердження сайту» — Google Search Console, Bing Webmaster Tools, Pinterest (paste the code or the whole `<meta>` tag; only the code is kept, invalid input rejected) and «Профілі бренду для Google» (https links, one per line); panel «Що Google отримує автоматично». Settings keys `verifyGoogle`, `verifyBing`, `verifyPinterest`, `seoSameAs` (owner-only by `settings_guard`).
- index.html gets a `<!--SEO:SITE-->…<!--/SEO:SITE-->` block (build.py keeps its content on rebuild). The SEO bot fills it: verification metas on every page; on the home page also Organization (name, logo `images/logo-512.png`, tagline, email/phone, Instagram + profiles) and WebSite JSON-LD.
- Product pages: Offer now has `shippingDetails` (the product's own shipping fee or Standard, US, handling = Settings «shipPrep» or the product's lead time if longer, transit = «shipStdDays») and `hasMerchantReturnPolicy` (US, «returnDays» days, by mail, customer pays return shipping, link to /returns/).
- FAQ page: FAQPage JSON-LD built from Settings → FAQ text («## Question» + answer).
- New `images/logo-512.png` (from the site icon). Checked with a local fixture run of seo.py and in Seller Central (owner sees the panels, manager doesn't).


## 2026-12-21 — Seller Central: auto sign-out after 60 minutes of inactivity
- `IDLE_MIN` 30 → 60 (seller.js); the sign-out message uses the constant. Action log shows idle sign-outs as «автоматично, через бездіяльність» (no fixed number, so older entries stay correct).


## 2026-12-21 — «Журнал дій» moved to «Моніторинг системи»
- Owner: the log is now a tab of Моніторинг системи (`#/admin/monitor/log`, after «Помилки»); removed from Налаштування tabs. Old links `#/admin/settings/log` (with `?page=`) redirect there; pagination links follow the new address. Retention setting and filters unchanged.
- Manager (no access to monitoring): still sees «Журнал дій» as its own menu item, as before. Warehouse: no access, as before.
- Team page help text points to the new place.


## 2026-12-21 — Аналітика → Товари: pagination
- The products table is paged like the other analytics tables: «Показувати 25 / 50 / 100 / 250» (remembered, `paPer`), page numbers with «← Назад / Далі →», «1–25 з N». Search, category and sort reset to page 1. Replaces «Показати всі».
- The four cards show 5 items and «і ще N → у таблиці», which opens the table sorted accordingly (ends soon / growth / biggest drop / fewest sales). New sorts: «Найбільше падіння», «Найменше продажів».
- Checked with 128 products.


## 2026-12-21 — Аналітика → Товари: what sells best, trends, reorder planning
- DB (70_product_sales_report): `public.product_sales_report(from, to)` — per product: units (live qty, cancelled orders/units excluded), revenue, orders, returned units (requests received/refunded or whole «returned» orders), product page views and add-to-cart events, first/last sale. Owner + manager (`is_admin()` + `can_catalog()`); checked as a signed-in owner (role authenticated, aal2).
- Seller Central → Аналітика: new tab «Товари» (owner and manager; managers now also see the tab bar with «Відвідування» and «Товари»). Same period selector as the dashboard, compared with the previous period:
  - tiles: units sold, product revenue (with ▲▼ vs previous), products with sales of active, return rate, owner: profit from products (revenue − purchase cost);
  - cards «Пора дозамовити» (out of stock / stock lasts less than lead time + 7 days at the current sales rate), «Ростуть» (+30% and more), «Падають» (−30% and more), «Без продажів»;
  - revenue by top-level category (bars);
  - table of all products: ABC (A = first 80% of revenue), units with trend, orders, revenue, share, conversion (orders / product views; "—" when tracking has fewer views than orders), returns, stock and ≈ days left, owner: margin and profit, advice; search, category filter, sorting (revenue, units, growth, conversion, ends soon, returns, profit), first 15 + «Показати всі», CSV export.
- New file `src/seller/admin/prodan.js` (build.py ADMIN list).


## 2026-12-11 — Fix: "permission denied for function is_owner"
- Migration 59 (auto backups) revoked `private.is_owner()` from PUBLIC; signed-in users lost EXECUTE, so RLS policies calling it failed: order page «Витрати і прибуток», Finance (expenses, finance settings), owner deleting art requests. Migration 69 grants EXECUTE to `authenticated` again (anon still has none; all four policies are `to authenticated`). Checked: other private functions used in RLS (`is_admin`, `can_catalog`, `guest_upload_ok`) are executable.


## 2026-12-11 — «Замовлення постачальникам» collapsed by default
- The order page panel is now a collapsible block, closed by default; the header shows the number of suppliers and «N не завершено» / «усе відправлено». Open/closed state is remembered (localStorage `supoOpen`) and kept after saving.


## 2026-12-11 — Dropship: orders to suppliers (base for supplier integrations)
- DB (67_supplier_orders, 68_backup_supplier_orders): `suppliers.order_method` (manual / email / portal / api — api later per supplier), `order_email`, `account_no`, `blind_ship`, `po_note`, `integration jsonb`; new table `order_supplier_orders` (order × supplier: status draft → sent → confirmed → shipped / problem / cancelled, supplier order no., carrier, tracking, real cost of items and shipping, note; owner + manager via RLS; included in backups).
- Seller Central → supplier card: new panel «Як замовляти (дропшип)».
- Order page: new panel «Замовлення постачальникам» under «Товари і закупівля» — items grouped by supplier; «Заявка постачальнику» dialog with a ready English PO (items, supplier SKU, our SKU, ship-to address, blind-shipping request, account no., extra note): copy / open in mail / CSV / «заявку надіслано» (also marks the items bought); status, supplier order no., carrier + tracking, real costs; «Передати трек покупцю» opens the ship form with these items, carrier and tracking filled in. Warns when a product has no supplier SKU.
- New file `src/seller/admin/suporders.js` (in build.py ADMIN list).


## 2026-12-11 — Shipping per product (once per different item)
- DB (migration 66_per_product_shipping): `products.ship_fee` (empty = Standard rate from settings, 0 = free). `private.quote_order()` now charges shipping once per DIFFERENT product (quantity and variants of the same product don't add), sum of each product's rate; Express = that sum + (Express − Standard) once. Checked: 1 item ×3 = $15, two defaults = $30, default + $20 item = $35.
- Storefront: cart, checkout delivery options and summary use the same rule (`shipFeeOf` / `shipStdOf`); product page shows the item's own delivery price or "Free delivery" and "More of this item ships at no extra cost"; Delivery & returns tab explains the rule. Shipping page text (settings `deliveryText`) updated.
- Seller Central: product editor field «Доставка, $» (help text, validation 0–1000, change log label); Settings → Доставка: Standard is now "за товар" with an explanation, Express help explains the surcharge.


## 2026-12-09 — "Order delivered" notice invites a review, no return prompt
- `private.orders_notify()` (migration 65_delivered_notice_review): delivered text is now "We hope you love it! Share your thoughts with a quick review on the order page." (was "…leave a review or start a return…"). 5 existing notices updated. Returns stay available on the order page and in Returns & refunds.


## 2026-12-09 — Fix: store account signed out when Seller Central signs out
- Seller Central sign-out (incl. the 30-min idle auto sign-out) used the default global scope, which revoked every session of that account — a team member signed in to the store with the same email was logged out there too (seen in the log: idle sign-outs 08.12 20:46, 23:46, 09.12 00:22). Now `signOut({scope:"local"})` — only this Seller Central tab.
- Store "Sign out" is also local now (only this browser); "Sign out on other devices" in the account stays as the explicit way to end other sessions.


## 2026-12-09 — Seller Central SEO: view switch at the top
- SEO page now has a switch under the title: «Товари» (default) · «Категорії та підкатегорії» · «Головна сторінка» (`#/admin/seo?v=cats|home`), each tab shows its ready / total count; only the chosen section is shown.
- Categories block is a normal section in its tab (no longer collapsible).


## 2026-12-09 — SEO for categories and subcategories in Seller Central
- DB: `categories.seo_title`, `categories.seo_desc` (migration 64_category_seo, length check 120/320).
- Seller Central → SEO: new collapsible block «Категорії та підкатегорії» — every category with its subcategories, score 0–3 (title 20–65, meta description 70–160, category text ≥ 80), Google snippet preview, product count (empty categories are marked "not in Google yet"), inline edit form with counters.
- Storefront: category pages and the Paintings / Handwoven landings use the custom SEO title / description when set.
- SEO bot (`.github/scripts/seo.py`): static `/c/<slug>/`, `/paintings/`, `/handwoven/` pages use `seo_title` / `seo_desc` (fallback: name + description as before).


## 2026-12-09 — Weaving: individual quote only (no sizes, prices or timing)
- #/handwoven: the "Price by size" block is gone; hero button and portfolio "Order something like this" now lead to the request form ("Request a quote").
- Hero fact "time to weave" replaced with "Individual quote — price and timing agreed with you"; portfolio cards and the piece dialog no longer show weaving time.
- Request form: "Piece" select (types from the weaving settings + "Something else") and an optional "Size you'd like" width × height (both or none); the size list is removed. Steps: "Describe your piece".
- Paintings page unchanged.


## 2026-12-09 — iPhone: chat no longer zooms / slides off-screen
- All store inputs, selects and textareas use 16px text on phones — iOS Safari stops auto-zooming the page when a field is focused.
- Chat panel on phones follows the visible area above the keyboard (visualViewport height/offset), and the page behind it is locked from scrolling while the chat is open.


## 2026-12-09 — Mobile header: clear category navigation
- Phones (≤860px): the ☰ button moved to the left of the logo and got a "Menu" label; icons (account, wishlist, cart) stay on the same row.
- Menu opens as a left slide-in panel "Shop by category" with subcategories (expand arrows), closes on tap / route change / Esc.
- New row of category chips under the search (All + top categories), swipeable, current category highlighted and scrolled into view.
- Desktop header unchanged. Styles scoped to `.shophead` so Seller Central is not affected.


## 2026-12-08 — Примірка на стіні для товарів
- Міграція `63_product_wall_preview`: `products.wall` = `{w, h, img}` — розмір у дюймах і фото товару без фону (https). Покупцеві фото кімнати, як і раніше, не завантажується.
- Seller Central → товар → блок **«🖼 Примірка на стіні»** (під «Хіт продажів»):
  - ширина й висота в дюймах;
  - **«Завантажити фото без фону»** — лише PNG чи WebP, прозорість зберігається (`toDataURLAlpha`, WebP з альфа-каналом), файл іде в `product-images/wall/…`;
  - перевірки: розмір 1–400″; якщо вказано розмір, потрібне фото;
  - зміна потрапляє у вікно підтвердження збереження (`prodDiff`).
- Сторінка товару: якщо примірку заповнено, під кнопками покупки з'являється **«See it on your wall · W×H in»**. Відкривається те саме вікно, що для картин, але з фіксованим розміром товару, без вибору розміру й повороту. Товар показується вирізаним, з тінню (`.wallart.cut`).
- Перевірено: дзеркало 30″ на лінії 84″ займає 30/84 ширини (0.357); збереження в Seller Central.


## 2026-12-08 — «Price by size»: акуратніший блок, «See it on your wall» вище
- Кнопка **«See it on your wall»** перенесена в панель ціни, одразу під «Order from my photo». Тепер це другорядна кнопка з рамкою: іконка картини, заголовок і підпис «Try this size on a photo of your room». Окремий рядок під розмірами прибрано.
- Розміри стоять в один ряд, разом із «Custom size» (`auto-fit`). На телефоні — по 3 в ряд.
- Примітка «size can vary by 2–9 inches» перенесена в ліву колонку під налаштування, щоб вона не висіла окремо під усім блоком.


## 2026-12-08 — Картини: «See it on your wall» (примірка на стіні)
- `#/paintings`, під «Price by size»: кнопка **«🖼 See it on your wall»** відкриває вікно примірки.
  - Покупець вибирає фото своєї кімнати. Воно читається в браузері (`createObjectURL`), **нікуди не завантажується** і зникає після закриття вікна. Supabase не задіяний.
  - **Масштаб:** пунктирна лінія з двома ручками. Її треба покласти на щось відомої ширини (диван, двері, вікно) і вписати довжину в дюймах (за замовчуванням 84″ — типовий диван).
  - **Картина:** розмір з таблиці або свій розмір покупця, кнопка «⟲ Rotate». Картину можна перетягувати. Вона показується без рамки, з тінню.
  - На картині показується фото, яке покупець уже додав у заявку, або перша робота з портфоліо.
  - Працює мишкою й пальцем (pointer events). На телефоні фото зверху, налаштування під ним.
- Перевірено: картина 18″ на лінії 84″ займає рівно 18/84 ширини дивана (0.214) на комп'ютері й телефоні.


## 2026-12-08 — Turnstile увімкнено повністю
- Власник додав Secret Key (Supabase Secret `TURNSTILE_SECRET` і Authentication → Attack Protection → Turnstile). Перевірено: `captcha-pass` відхиляє фальшивий токен (`invalid-input-response`), Supabase Auth відхиляє запит без токена (`captcha_failed`). Власник увійшов у Seller Central і в кабінет покупця, форма контактів надіслана зі справжнім пропуском.
- `store_settings.captchaOn = true`: форма контактів і заявки на картини та ткацтво без пропуску тепер відхиляються.


## 2026-12-08 — Захист форм від ботів (Cloudflare Turnstile)
- `src/shared/captcha.js`: віджет Turnstile (site key `0x4AAAAAAGmeKP6n3cwbVVL8`, режим `interaction-only`) сам з'являється в кожній `form[data-captcha]`. `Captcha.token(form)` дає токен для Supabase Auth, `Captcha.pass(form)` — одноразовий пропуск для форм бази.
- Захищено:
  - вхід, реєстрація, відновлення пароля, повторне введення пароля при його зміні в кабінеті (`captchaToken` у Supabase Auth);
  - вхід у Seller Central;
  - форма контактів (`messages.captcha`);
  - заявка на картину чи ткацтво (`p.captcha`).
  Для покупця з'являється повідомлення «We couldn’t confirm you’re not a robot…».
- Міграція `62_turnstile`:
  - `private.captcha_passes`, `private.captcha_ok()`, `public.captcha_pass_new()` (лише service_role);
  - тригер `messages_captcha`;
  - перевірка на початку `art_request_submit`.
  Перевірка діє лише коли `store_settings.captchaOn = true`; зараз вимкнено. Перевірено з відкатом: без пропуску — `CAPTCHA`, з пропуском — прийнято, повторно той самий пропуск не працює.
- Edge Function `captcha-pass` (без секрету працює в режимі «вимкнено»).
- CSP Seller Central: дозволено `challenges.cloudflare.com` (script-src, frame-src).
- Що лишилось зробити власнику: Secret Key → Supabase Secrets `TURNSTILE_SECRET` і Supabase → Authentication → Attack Protection → CAPTCHA (Turnstile). Після перевірки ввімкнути `captchaOn`.


## 2026-12-08 — FAQ: оплата, картини й ткацтво на замовлення
- Налаштування `faqText` (дані в базі; раніше показувався текст за замовчуванням). До 4 розділів додано ще 2:
  - **Payments** — способи оплати, безпека (Stripe), коли списуються гроші, валюта, повернення коштів;
  - **Custom paintings & weaving** — як замовити, техніки й стилі, ціна приблизна, передоплата (зазвичай 50%, повертається, поки митець не почав), правки, терміни (2–2.5 тижні + 1–2 тижні доставка), розмір ±2–9″, без рамки, повернення (лише якщо пошкоджено чи брак).
  Усього 27 питань. Умови взяті з «Умов оплати» картин у Seller Central.
- `art.faq` (питання внизу сторінки картин): нові питання про приблизну ціну, передоплату, правки, рамку й повернення. Термін тепер 2–2.5 тижні замість «залежить від розміру».
- `core.js`: `shipDays` за замовчуванням для картин і ткацтва — `[7,14]`.


## 2026-12-08 — Handmade: без «кошиків», поки вантажаться роботи
- Сторінка Handmade (`#/shop?cat=…`, лендинг авторських робіт): поки портфоліо (`art_works`) ще вантажиться, картки колекцій і банер показували запасну картинку категорії (намальований кошик). Потім вона замінювалась на роботу.
- Тепер на час завантаження там світла анімована заглушка (`.ph.ld`, `.banld`), а після завантаження одразу роботи з портфоліо.
- Нова функція `catBanImg(c)`: банер категорії авторських робіт бере власний банер категорії або роботу з портфоліо. Інші категорії не змінились.
- `Paint.load()`: якщо портфоліо не вдалося завантажити, сторінка не лишається з вічною заглушкою, а показує запасну картинку.


## 2026-12-08 — Виправлено: Telegram не повідомляв про нові замовлення
- Причина: Telegram-тригер нових замовлень (07_notifications) називався `orders_notify`. Пізніша міграція створила під тією самою назвою тригер сповіщень покупця (`drop trigger if exists orders_notify`) і тим самим замінила його. Повідомлення «🛒 Нове замовлення» перестали надсилатись, а в дзвіночку Seller Central вони були.
- Міграція `61_order_telegram_trigger`: тригер `orders_telegram_new` (AFTER INSERT → `private.notify_new_order()`). Перевірено в транзакції з відкатом: замовлення ставить повідомлення в чергу відправки в Telegram.
- Таймаут (15 с) не змінювався, він не був причиною: Telegram відповідає за долі секунди.


## 2026-12-08 — Повна копія проєкту на комп'ютер; копії в Supabase вимкнено
- За рішенням власника копії поки зберігаються лише на його комп'ютері. Міграція `60_backup_export`:
  - вимкнено нічну задачу `shop-backup` і видалено збережену копію з `private.backups`;
  - прибрано `seller_backup_list/get/now`;
  - `private.backup_run()` і таблиця лишаються на потім: щоб знову ввімкнути копії в Supabase, достатньо повторити `cron.schedule` з 59;
  - нове: `private.backup_build()` (знімок даних без збереження), `public.seller_backup_export()` (лише власник з 2FA, кожен експорт пишеться в журнал дій) і `public.am_i_owner()`.
- Нова Edge Function `backup-files` (verify_jwt, лише власник з 2FA) повертає підписані посилання (1 год) на всі файли зі сховища.
- Seller Central → Резервні копії → **«Повна копія проєкту»** (бачить лише власник): **«↓ Завантажити повну копію (.zip)»**. Архів збирається в браузері:
  - `data/shop-data.json` — усі дані магазину;
  - `files/<сховище>/…` — усі фото й файли;
  - `README.txt` — що всередині і чого немає (код у GitHub, секрети, паролі).
  - JSZip 3.10.1 підвантажується з jsDelivr з SRI. Є прогрес «Завантажую файли: N з M…». Після завантаження викликається `seller_backup_done`, тож «Моніторинг → Резервні копії» показує дату.
- Нагадування: якщо власник 7 днів не завантажував повну копію на цьому пристрої, на дашборді з'являється смужка «💾 Остання повна копія… — Завантажити копію →».
- «Моніторинг → Резервні копії»: кнопка «↓ Повна копія проєкту (.zip)» для власника. Стара копія товарів і налаштувань (.json) лишилась.


## 2026-12-08 — Автоматичні резервні копії
- Міграція `59_auto_backups`:
  - таблиця `private.backups` (недоступна через API);
  - `private.backup_run()` зберігає JSON-копію бізнес-таблиць: налаштування, категорії, товари й фото товарів, постачальники, замовлення, нотатки, витрати, оплати, повернення, відгуки, повідомлення, чати, заявки на картини й портфоліо, профілі й адреси клієнтів, обране, шаблони відповідей, фінанси, команда;
  - запуск щоночі о 03:37 UTC (pg_cron `shop-backup`). Перша копія зроблена одразу (47 КБ);
  - зберігаються всі копії за 14 днів і недільні — за 8 тижнів;
  - не входять: журнали, аналітика, моніторинг, чернетки оплат, запрошення, секрети (Vault), файли зі сховища.
- RPC лише для власника з 2FA (`private.is_owner()`): `seller_backup_list()`, `seller_backup_get(id)`, `seller_backup_now()`. Ручну копію можна робити не частіше ніж раз на 2 хв, вона пишеться в журнал дій як «Резервна копія додано».
- Seller Central → Резервні копії: новий блок **«Автоматичні копії»**: список (дата, автоматична чи вручну, скільки товарів/замовлень/категорій/клієнтів, розмір), **«↓ Завантажити»** (файл `cozyhousevibe-backup-….json`), **«Зробити копію зараз»**. Пояснення, що копії лежать у тій самій базі й варто періодично завантажувати їх собі.


## 2026-12-08 — Повернення коштів / компенсація з будь-якого оплаченого замовлення
- Seller Central → замовлення → панель «Оплата». Для будь-якого оплаченого замовлення, де ще є що повертати, з'явився блок **«↩ Повернути кошти або компенсація»** (лише власник). Оформлювати повернення товару не потрібно.
  - Причина на вибір: пошкодження чи дефект / затримка доставки / знижка або коригування ціни / повернення вартості доставки / скасування за домовленістю / інше. Є примітка.
  - Повернення часткове (за замовчуванням, суму вписати) або повне.
  - Вікно підтвердження: сума, причина. Для Stripe — «Скасувати повернення буде неможливо». Показує, скільки ще можна буде повернути.
  - Stripe: кошти повертаються на картку через `payments-refund`, причина й примітка пишуться в нотатки замовлення (`order_notes.refund_note`, видно в «Оплата → Повернено»). Без Stripe ставиться лише позначка.
  - Статус замовлення і склад не змінюються.
- `refundChoice(o, inRet, comp)`: у режимі компенсації за замовчуванням часткове повернення з порожньою сумою.


## 2026-12-08 — Очищення історії запусків задач
- Міграція `58_cron_history_cleanup`: `private.cron_history_cleanup()` видаляє записи `cron.job_run_details`, старші за 7 днів. Запускається щоночі о 03:27 UTC (задача `cron-history-cleanup`). Причина: pg_cron сам їх не чистить, а одна лише `monitor-site` додає 288 записів на добу.
- Задачі за розкладом тепер: `auto-deliver-orders` (11:00 UTC), `monitor-site` (кожні 5 хв), `audit-log-cleanup` (03:17 UTC), `cron-history-cleanup` (03:27 UTC).


## 2026-12-08 — Журнал дій: зберігати 180 днів
- Налаштування `logKeepDays` = 180 (дані в базі, на прохання власника). Нічне очищення тепер видаляє записи, старші за 180 днів.


## 2026-12-08 — Журнал дій: автоматичне очищення (90 днів)
- Міграція `57_audit_log_retention`: `private.audit_cleanup()` видаляє з `audit_log` записи, старші за `store_settings.logKeepDays`. За замовчуванням 90 днів, дозволено 30–730. Запускається pg_cron-задачею `audit-log-cleanup` щоночі о 03:17 UTC. Замовлення, оплати й повернення не зачіпаються.
- Seller Central → Журнал дій: власник вибирає «Зберігати записи: 30 / 60 / 90 / 180 / 365 днів». Якщо термін зменшується, спершу з'являється вікно підтвердження. Решта команди бачить лише поточний термін. Під вибором примітка про chargeback у Stripe.


## 2026-12-08 — Журнал дій: входи й виходи з Seller Central
- Seller Central → Журнал дій показує **«🔑 Вхід у Seller Central»** і **«Вихід із Seller Central»**: хто (email), коли, роль (власник / менеджер / склад), спосіб входу (пароль / Google / Facebook + 2FA-код), браузер і система (напр. «Chrome · macOS») та IP. Автоматичний вихід позначено «автоматично, після 30 хв бездіяльності».
- Записи про команду (`team`) підписано «Команда …».
- Міграція `56_seller_signin_log`:
  - `seller_signed_in(p_device)` пише лише для членів команди, які пройшли 2FA. Один запис на сесію Supabase (`row_id` = `session_id`), тож оновлення сторінки не дублює вхід;
  - `seller_signed_out(p_reason)`.
  - Обидві недоступні anon. Записи йдуть в `audit_log` (`table_name = 'auth'`), який не можна змінити чи видалити.
- `seller.js`: `logIn()` після завантаження кабінету, `devLabel()`. `signOut()` спершу записує вихід (чекає не довше 2.5 с).


## 2026-12-08 — Картини й ткацтво: ціни позначено як приблизні
- `#/paintings` і `#/handwoven`, «Price by size»:
  - у підзаголовку: «Choose a size to see an approximate price and the time. The final price depends on your photo (request) and the details, and we confirm it with you before you pay anything.»;
  - на кнопках розмірів «≈ $500»;
  - у панелі ціни підпис **APPROXIMATE PRICE** і сума «≈ $500». Під кнопкою: «This is an estimate. We confirm the final price after we see your photo, before you pay anything.» (у ткацтві — «…after we agree on the colors and details.»).
- На картках технік: «From ≈ $…».


## 2026-12-08 — Картини: окрема ціна для кожної техніки
- Seller Central → Картини → «Сторінка і ціни» → «Ціни за розміром»: замість однієї колонки «Ціна, $» тепер колонка на кожну техніку (**Acrylic painting, $ / Watercolor, $ / Pencil drawing, $**). Назви колонок беруться з розділу «Техніки».
  - Перша колонка — базова ціна (`size.price`). Інші пишуться в `size.prices[<id техніки>]`.
  - Якщо клітинку лишити порожньою, ціна береться з першої колонки ± «Ціна, %» техніки. Сіра підказка в клітинці показує, яка вийде сума.
  - Вікно підтвердження при збереженні показує й ці зміни, напр. «Watercolor: авто → $520».
  - У ткацтві, як і раніше, одна колонка «Ціна».
- `artPrice()`: якщо вибрано техніку (`A.medium`), бере `size.prices[medium]`. Якщо там порожньо — базову ціну × множник техніки, округлено до $5. Ціна за свій розмір рахується пропорційно між цінами саме цієї техніки.
- Сторінка картин: на картці техніки замість «+N% to the price» тепер **«From $…»** (найменша ціна в цій техніці). Ціни в «Price by size» міняються, коли покупець перемикає техніку.


## 2026-12-08 — «Сторінка і ціни»: кнопки збереження завжди під рукою
- Seller Central → Авторські роботи → Картини / Ткацтво → «Сторінка і ціни»:
  - під таблицею розмірів з'явилась кнопка **«Зберегти ціни»** поруч з «+ Розмір». Вона зберігає всю сторінку, перед цим показує вікно зі змінами цін;
  - внизу тепер **закріплена панель** з кнопкою **«Зберегти зміни»**, її видно на будь-якому місці довгої сторінки. Поруч статус: «● Є незбережені зміни» або «Усі зміни збережено»;
  - якщо є незбережені зміни, браузер попередить перед закриттям вкладки.
- Збереження сторінки більше не стирає `shipDays` (термін доставки), хоча цього поля у формі немає.
- Причина звернення: кнопка «Зберегти» була лише в самому кінці довгої форми, і ціни лишались незбереженими.


## 2026-12-08 — Картини й ткацтво: доставка 1–2 тижні
- Налаштування `art.shipDays` і `weave.shipDays` (дані в базі) = `[7, 14]` календарних днів. Раніше було 10–21. За замовчуванням у `artShip()` тепер теж `[7,14]`. Від цього рахуються очікувані дати доставки на сторінці заявки.
- `#/paintings` і `#/handwoven`, панель ціни: новий рядок **Delivery — 1–2 weeks**, між «Time to paint» і «Progress photos and videos».
- FAQ «How is it shipped?» (у базі для картин і за замовчуванням для обох): «…delivery takes a little longer than for our in-stock items: usually 1–2 weeks once it ships.»


## 2026-12-08 — Картини: розміри під стандарти США і примітка про розмір
- Налаштування `art.sizes` (дані в базі): розміри підібрано під розміри Жанни та американські стандарти рамок і полотен:
  - **12×16 in** (≈30×40 см), $1000;
  - **18×24 in** (≈50×70 см), $1500;
  - **24×30 in** (≈60×80 см), $1700;
  - **30×40 in** (≈80×110 см), ціна індивідуально, поки власник не вкаже.
  Термін для всіх розмірів — 2–2.5 weeks. Межа розміру тепер 30×40 in (`max` 1200). Прибрані 8×10, 11×14, 16×20, 24×36 збережено в `art.sizesPrev`.
- Примітка про розмір (`art.sizeNote`, редагується в Seller Central → Картини → «Сторінка» → «Техніки»): під таблицею «Price by size» — «The finished size can vary by 2–9 inches depending on the composition…». Біля поля Size у формі заявки — «(may vary by 2–9 in)».
- Seller Central: поле «Межа розміру» показує ширину й висоту найбільшого розміру з таблиці (30×40), а не завжди 24×….


## 2026-12-08 — Прибрати розмір = одразу зберегти
- Seller Central → Картини / Ткацтво → «Сторінка і ціни»: ✕ біля розміру → вікно «Прибрати цей розмір?» з кнопкою **«Прибрати і зберегти»**. Після підтвердження розмір зникає з таблиці й з сайту одразу, натискати «Зберегти» вже не треба. Друге вікно не показується. Повідомлення: «Розмір прибрано — зміни збережено».
- Якщо в цей час на сторінці є інші незбережені зміни, вони збережуться разом з розміром. Перевірки форми, наприклад англійські тексти, працюють як завжди.
- `artSet(f, {sure:true})` пропускає вікно підтвердження розмірів.


## 2026-12-08 — Картини: термін 2–2.5 тижні
- Налаштування `art.sizes` (дані в базі): термін виконання для всіх 7 розмірів тепер «2–2.5 weeks». Раніше було від 2 до 5 тижнів залежно від розміру.
- `paint.js`: факт «… weeks / time to paint» у банері тепер розуміє дробові тижні (2.5). Раніше з таким значенням пункт зникав.


## 2026-12-08 — Розміри картин і ткацтва: підтвердження змін
- Seller Central → Авторські роботи → Картини / Ткацтво → «Сторінка і ціни» → таблиця розмірів:
  - **✕ біля розміру** відкриває вікно «Прибрати цей розмір?» з розміром, ціною й терміном. Порожній рядок прибирається без питання;
  - **«Зберегти»**: якщо розміри прибрано або змінено ціну чи термін, спершу з'являється вікно «Змінити розміри й ціни картин / ткацтва?» зі списком «Прибрати … / Змінити …: $300 → $350 / Додати …». Без підтвердження нічого не зберігається («Нічого не збережено»). Коли розмір прибирають, кнопка червона.
- Однаково для картин і ткацтва. `artSet` став `async`.


## 2026-12-08 — Банер картин і ткацтва: полотна без рамок
- `#/paintings` і `#/handwoven`, верхній блок:
  - роботи показуються **без рамок і паспарту**, як полотна на стіні: легка тінь, тонкий край, при наведенні піднімаються. Причина: картини доставляються без рамки;
  - роботи **більші й вирівняні по сітці**: одна велика на всю висоту і дві однакові поруч. Права частина займає більше місця. На телефоні велика робота зверху, дві під нею;
  - фон — світліша тепла «стіна» (#f3eee6) з легким світлом і ледь помітною текстурою, без смуги «підлоги». Окремий банер-фото не потрібен.
- Серед фактів під кнопками з'явився пункт **«Ships unframed — ready for your frame»** (лише для картин, коли задано примітку про рамку). На телефоні факти стоять сіткою 2×2.
- Стилі в `src/store/theme.css`, наприкінці. Старі правила `.ptwall` / `.ptfr` у `style.css` перекриваються.


## 2026-12-08 — Картини: основа, стиль, без рамки
- Техніки отримали поле **основа** (`base`): Acrylic painting і Watercolor — **on canvas**, Pencil drawing — **on paper** (на папері лише олівець, так вирішив власник). Основа показується на картці («On canvas») і в списку «Technique» у формі.
- Новий вибір **«Choose a style»**: Realistic / Painterly / Minimalist, з коротким описом. Є і на сторінці, і в полі **Style** у формі. Усе потрапляє в заявку одним рядком, напр. «Watercolor on canvas · Realistic» (`item`).
- Примітка **про рамку** під вибором техніки: «All paintings and drawings ship without a frame…». У «Price by size» додано: «Prices are for the artwork only, without a frame».
- Seller Central → Картини → «Сторінка» → «Техніки»: поле «Основа» (Canvas / Paper / Wood panel), список **«Стилі»** (назва, опис, порядок, додати/прибрати), «Заголовок вибору стилю», «Примітка про рамку».
- `core.js`: `ART_STYLES`, `artStyles()`; у `ART_DEF` додано `styles`, `styleTitle`, `frameNote`.


## 2026-12-08 — Картини на замовлення: вибір техніки
- `#/paintings`: перед «Price by size» з'явився блок **«Choose a technique»**. Зліва фото-оригінал («Your photo»), стрілка, далі картки технік: **Acrylic painting**, **Watercolor**, **Pencil drawing**. У кожній картці приклад, назва, опис англійською і, якщо задано, «+N% to the price». Під блоком примітка, що приклади показують стиль. На телефоні картки гортаються вбік.
- У формі заявки з'явилось поле **Technique**, воно синхронізоване з картками. Вибрана техніка йде в заявку як `item`. Її видно на сторінці заявки, у Seller Central і в Telegram. Схему бази не змінювали.
- Ціни в «Price by size» враховують % вибраної техніки (`artPrice`: новий множник `A.mult`).
- Приклади вирізані з картинки власника без українських підписів: `images/art/medium-{photo,acrylic,watercolor,drawing}.webp`.
- Seller Central → Авторські роботи → Картини → «Сторінка» → новий розділ **«Техніки»**: заголовок і текст блоку, фото «до», список технік (назва, опис, фото, ціна ±%, порядок, «Прибрати», «+ Додати техніку»).
- `core.js`: `ART_MEDIA` (техніки за замовчуванням), `artMedia()`, `artImg()` (шлях `images/…` з репозиторію або https-посилання).


## 2026-12-08 — Митець: Zhanna P.
- Налаштування `art` і `weave` (дані в базі, код не змінювався): блок «Meet the artist» на сторінках картин і ткацтва. Ім'я **Zhanna P.** (так обрав власник), роль «Painter · Kyiv, Ukraine» / «Weaver · Kyiv, Ukraine», розповідь (3 абзаци, тільки підтверджені факти: Київ, понад 10 років) і цитата. Цитати придумані за проханням власника, їх варто показати митцю.
- Портрет і фото з майстерні додаються пізніше в Seller Central → Авторські роботи → Картини / Ткацтво → «Сторінка» → «Про митця».


## 2026-12-08 — Handmade: розповідь про митця з фото
- Сторінки «Custom Paintings» (`#/paintings`) і «Handwoven Decor» (`#/handwoven`), блок «Meet the artist»: портрет, ім'я, хто це, розповідь, нова **цитата митця** (курсивом, з підписом) і новий ряд **до 4 фото з майстерні** з підписами (процес, інструменти, деталі). На телефоні фото йдуть по 2 в ряд.
- Сторінка Handmade, «Meet the artists»: картки стали більшими. На них фото митця на половину картки, підпис колекції, ім'я, роль, цитата (або перші ~190 символів розповіді) і посилання «Read <ім'я>’s story →» на блок митця. На телефоні фото зверху. Якщо портрета немає, береться перше фото з майстерні.
- Seller Central → Картини / Ткацтво → «Сторінка» → «Про митця»: поле «Цитата митця», «Фото з майстерні (до 4)» з підписами, порядком (← →) і «Прибрати». Можна вибрати кілька файлів одразу. Портрет тепер підписаний як вертикальне фото.
- Нові поля в налаштуваннях: `art.artistQuote`, `art.artistPhotos` (`[{url, cap}]`), так само для `weave`.


## 2026-12-08 — «Our story»: новий текст і зручний редактор
- Тексти сторінки «Our story» (заголовок «It started with one lamp», вступ, історія, 4 пункти «How we work», заклик) і текст блоку «Про бренд» на головній записано в налаштування магазину. Попередній варіант збережено в `aboutPrev`, його видно в редакторі.
- Seller Central → Налаштування → «Our story»:
  - розділ перейменовано на «Сторінка «Our story» (історія бренду)», є кнопка «Відкрити сторінку на сайті ↗»;
  - пункти «How we work» тепер редагуються окремими рядками (заголовок + текст), з кнопками ↑ ↓ ✕ і «+ Додати пункт», а не одним текстом у форматі «іконка | заголовок | текст»;
  - фото бренду лежить у цьому ж розділі.
- Вкладку налаштувань «Банер» перейменовано на «Головна».
- Магазин: рядки «How we work» читаються і в старому форматі (`іконка | заголовок | текст`), і в новому (`заголовок | текст`).


## 2026-12-08 — Головна: «Bestsellers» і «Про бренд»
- Головна сторінка: після категорій з'явився блок **Bestsellers**, 4 товари. Рейтинг рахується автоматично за кількістю замовлень за 90 днів (якщо продажів мало — за рік). Скасовані й повернені замовлення не враховуються, товари в наявності йдуть першими. Блок показується, коли продано хоча б 4 різні товари, що зараз у продажу. Товари з нього не повторюються в «Рекомендованих». Список кешується в браузері на годину.
- Унизу головної з'явився блок **«Про бренд»**: фото, заголовок, 2–3 речення й кнопка «Read our story →».
- Міграція `55_bestsellers`: `public.bestsellers()` повертає лише id товарів, без сум і даних покупців. Доступна anon.
- Seller Central → Налаштування → Головна сторінка → «Блоки на головній»: перемикачі для обох блоків, заголовок і текст «Про бренд» (якщо порожньо, береться вступ з «Історії бренду»).
- Seller Central → Історія бренду: нове поле **«Фото бренду»** (`aboutImage`). Фото показується і на сторінці «Our story», і в блоці на головній.


## 2026-12-08 — Картини й ткацтво: оплата передоплати та решти карткою
- Сторінка заявки (`#/paintings/request/…`, `#/handwoven/request/…`): після прийняття ціни з'являється кнопка **«Pay the deposit $…»** (або «Pay $…», якщо оплата повна наперед). Після того як покупець погодив готову роботу, з'являється **«Pay the balance $…»**. Оплата йде через Stripe Checkout (картка, Apple Pay / Google Pay). Коли оплата в Seller Central вимкнена, лишається старий текст про посилання на оплату з листа.
- Після повернення зі Stripe (`?paid=1`) показуємо «We’re confirming your payment…» і перевіряємо статус, поки вебхук не позначить оплату.
- Нова Edge Function `art-pay`. Суму бере тільки з бази, браузер її не передає. Оплата доступна лише тоді, коли вона справді настала.
- `payments-webhook`: для `metadata.kind = art` викликає `art_paid_stripe`.
- Міграція `54_art_stripe`: `payments.art_id`; `art_paid_stripe()` (лише service_role) записує платіж і проставляє `deposit_paid_at` / `paid_at` (при повній оплаті наперед — обидва). Повторний виклик нічого не дублює. Продавець отримує сповіщення «💳 ART-…: покупець оплатив передоплату $…» у дзвіночку й Telegram. Якщо заявку вже скасовано, у сповіщенні є попередження повернути кошти.
- Позначати оплату вручну в Seller Central, як і раніше, можна (наприклад, для банківського переказу).


## 2026-12-08 — Сповіщення: без налаштувань звуку в дзвіночку, автоматично прочитані після дії
- Меню дзвіночка в Seller Central: прибрано блок «Звук і спливаючі повідомлення» (він є в Налаштування → Сповіщення). Унизу — «Усі сповіщення →» і посилання «Налаштування».
- Налаштування → Сповіщення показує лише налаштування звуку й спливаючих (раніше там дублювався список сповіщень).
- Міграція `53_notif_auto_read`: у `seller_notifications` з'явилося поле `ref` (`order:ID`, `return:ID`, `review:ID`, `message:ID`, `art:ID`), його заповнює тригер. Коли команда змінює замовлення, повернення, відгук, повідомлення чи заявку на картину, сповіщення про них автоматично стають прочитаними. Дії покупців, Stripe і службового коду цього не роблять.
- Старі сповіщення про вже оброблені замовлення, повернення й відгуки позначено прочитаними.
- Лічильник на дзвіночку оновлюється після переходу між сторінками й при відкритті меню.


## 2026-12-08 — Аналітика: пагінація таблиць
- Seller Central → Аналітика: таблиці «Звідки приходять», «Рекламні кампанії», «Сторінки входу», «Товари» і «Пошук на сайті» тепер посторінкові — 10 / 25 / 50 рядків (вибір запам'ятовується на пристрої), «← Назад / Далі →», номери сторінок, лічильник «1–10 з 63». Перемикач з'являється, лише коли рядків більше 10.
- Раніше показувались тільки топ-записи (товари — 25, сторінки входу — 10, пошук — 40). Міграція `52_analytics_full_lists`: `analytics_report` віддає до 100 джерел, 300 кампаній, 300 сторінок входу, 1000 товарів, 500 пошукових запитів.


## 2026-12-08 — Пошта: прибрано дубль з «Інтеграцій»
- Seller Central → Інтеграції: прибрано картку «Пошта для покупців» — усі налаштування пошти тепер лише в Налаштування → Пошта.
- Старе посилання `#/admin/settings/integrations/email` автоматично веде на `#/admin/settings/mail`.


## 2026-12-08 — Пошта: скринька з хостингу (SMTP)
- У **Налаштування → Пошта → «Сервіс розсилки»** перший варіант тепер **«Пошта хостингу (SMTP)»**: сервер (наприклад `mail.вашдомен.com`), порт, логін і пароль скриньки. Коли з'являться домен і хостинг, достатньо створити там скриньку (наприклад `orders@вашдомен.com`) і вписати її дані.
- Пароль скриньки зберігається в зашифрованому сховищі Supabase (Vault) і ніде не показується. Щоб змінити лише сервер чи логін, поле пароля можна лишити порожнім.
- **Порт 465 (SSL).** Сервери Supabase не дозволяють вихідні з'єднання на порти 25 і 587, тому Seller Central їх не приймає й пояснює чому. Майже всі хостинги підтримують 465.
- «Надіслати тестовий лист собі» працює й для пошти хостингу. Надсилання через SMTP: `_shared/mail.ts` (nodemailer).
- Інструкцію для листів входу (Supabase → Authentication → SMTP) оновлено: там вводяться ті самі дані скриньки.
- БД: `supabase/schema/51_mail_smtp.sql`.

## 2026-12-08 — Пошта: підключення сервісу розсилки прямо в Seller Central
- **Налаштування → Пошта → «Сервіс розсилки»**: вибір сервісу (Resend, Brevo, Postmark, SendGrid) і поле для API-ключа. Біля кожного сервісу є підказка, де взяти ключ. Кнопки: «Зберегти ключ», «Надіслати тестовий лист собі», «Видалити ключ».
- **Ключ зберігається в зашифрованому сховищі Supabase (Vault)**, а не в налаштуваннях магазину, бо ті публічні. Після збереження показуються лише назва сервісу й останні 4 символи. Зберегти, змінити чи видалити ключ може лише власник, а прочитати — лише серверні функції.
- **Тестовий лист** (Edge Function `mail-test`): надсилає на email власника лист від «Адреси відправника» з підписом. Якщо не вдалося, показує причину: немає адреси відправника, немає ключа або помилка сервісу (наприклад, домен не підтверджено).
- `supabase/functions/_shared/mail.ts` надсилає листи через усі чотири сервіси. Ним користуватимуться й автоматичні листи покупцям, коли їх буде ввімкнено.
- БД: `supabase/schema/50_mail_service_key.sql`.
- Листи входу (підтвердження email, новий пароль) і далі налаштовуються в Supabase → Authentication → SMTP. Це налаштування Supabase, і з сайту його змінити не можна.

## 2026-12-08 — Seller Central: розділ «Пошта» в налаштуваннях
- Нова вкладка **Налаштування → Пошта** (між «Шаблонами» і «Сповіщеннями»), лише для власника. Картка «Пошта для покупців» в Інтеграціях відкриває саме її.
- **Відправник і підпис:** ім'я й адреса відправника, адреса для відповідей (Reply-To), прихована копія листів магазину, **підпис у листах**. Підпис **працює вже зараз**: він підставляється замість `{signature}` у всіх шаблонах листів покупцям.
- **Автоматичні листи покупцям:** перемикачі для підтвердження замовлення, відправлення, затримки, скасованих товарів, повернення коштів, рішення щодо повернення, авторських робіт, прохання про відгук (через N днів після доставки) і покинутого кошика. Вибір зберігається вже зараз і запрацює після підключення сервісу розсилки.
- **Сервіс розсилки:** інструкція, що потрібно для автоматичних листів (власний домен, Resend / Brevo / Postmark / SendGrid, записи SPF / DKIM / DMARC, ключ у Supabase Secrets).
- **Листи входу** (підтвердження email, новий пароль): пояснення, що зараз їх надсилає стандартна пошта Supabase з жорстким лімітом, і як підключити власний SMTP.
- Код: `src/seller/admin/mail.js`.

## 2026-12-08 — Безпека: службові функції Seller Central закрито для неавторизованих
- Аналізатор безпеки Supabase показав, що три службові функції Seller Central (`seller_monitor`, `seller_error_resolve`, `seller_backup_done`) можна викликати без входу. Шкоди не було, бо вони й так відповідали «NOT_ALLOWED». Тепер без входу їх не можна викликати взагалі, а для команди магазину все працює як раніше (`supabase/schema/49_revoke_anon_seller_functions.sql`).
- Решта перевірок аналізатора — очікувана поведінка: публічні функції для покупців мають власні перевірки, а таблиці `checkout_sessions` і `team_invites` закриті повністю.

## 2026-12-07 — Обмеження: не більше 5 штук одного товару в замовленні
- Захист від підозрілих замовлень: покупець може замовити **не більше 5 штук одного товару** за раз. Варіанти (колір, розмір) рахуються разом.
- **Seller Central → Налаштування → Замовлення → «Максимум одного товару в замовленні, шт.»**: порожньо означає 5, `0` — без обмеження. На адміністратора магазину ліміт не діє.
- **На сайті:**
  - поле кількості на сторінці товару й у швидкому перегляді не дає вибрати більше;
  - кошик не дає додати більше, а кнопка «+» показує «Limit 5 per order for this item»;
  - «Buy now» теж обмежено.
- Кошик, збережений до запровадження ліміту (або до того, як ліміт зменшили), при відкритті сайту сам зменшується до ліміту й показує «Some quantities were lowered — limit 5 per order for each item».
- **У базі** (`supabase/schema/48_qty_limit.sql`): перевірка в `private.quote_order`, через яку проходять і звичайні замовлення, і оплата через Stripe. Обійти її з браузера неможливо. Якщо в кошику більше дозволеного, покупець бачить «You can order up to 5 of “…” per order. Please lower the quantity».

## 2026-12-07 — «Кошти без повернення товару»: товар не повертається на склад
- Якщо покупець не отримав посилку (її втрачено або товар не варто пересилати назад) і продавець повертає кошти без повернення товару, товар **не повертається на склад**: він уже поїхав від вас, і доставку оплачено.
- БД (`supabase/schema/47_no_restock.sql`):
  - нова позначка `orders.no_restock`. Її автоматично ставить тригер, щойно заявка на повернення отримує «Кошти без повернення товару»; вручну її змінити не можна;
  - `order_status_change` для таких замовлень не рухає склад, навіть якщо потім змінити статус на «Повернене» чи «Скасоване» або назад;
  - позначку проставлено й для вже наявних заявок «без повернення».
- Seller Central: попередження з'являється в заявці, у вікні підтвердження «Кошти без повернення товару» та в блоці «Оплата» на сторінці замовлення.
- Звичайне повернення («Товар отримано») працює як раніше: повернений товар додається на склад.

## 2026-12-07 — Повернення коштів прямо в заявці на повернення + виправлено поле «Часткове»
- **Seller Central → Повернення:** у заявках «Кошти без повернення товару» та «Отримано» замість посилання «Повернути кошти на сторінці замовлення» тепер є форма повернення коштів:
  - видно, скільки оплачено, скільки вже повернено і до якої суми можна повернути;
  - **За заявкою** (за замовчуванням): товари + податок (+ доставка, якщо повернення безкоштовне), не більше за залишок;
  - **Усю оплачену суму**, тобто весь залишок, наприклад разом із доставкою;
  - **Інша сума**: будь-яка, від $0.01 до залишку;
  - кнопка «↩ Повернути кошти» → вікно підтвердження із сумою → для оплат через Stripe кошти повертаються на картку через Stripe, для інших оплат сума записується в замовлення. Заявка отримує статус «Кошти повернено».
- **Виправлено:** у полі «Часткове» на сторінці замовлення (блок «Оплата») не можна було ввести суму: поле лишалося неактивним після вибору «Часткове». Тепер воно стає активним і отримує фокус. Те саме працює для «Інша сума» в заявці.
- Запит повернення коштів через Stripe винесено в спільну функцію `stripeRefundCall`, яку використовують і сторінка замовлення, і заявки.

## 2026-12-07 — Виправлено: «Кошти без повернення товару» → «permission denied for table return_requests»
- Кнопка «Кошти без повернення товару» в Seller Central → Повернення видавала помилку доступу. Причина: у базі продавцю дозволено змінювати в заявці на повернення лише окремі поля (статус і нотатку), а нове поле `no_return` (з `42_return_shipping.sql`) до цього списку не додали. Попередня перевірка цього не виявила, бо проходила з правами адміністратора бази, а не продавця.
- Виправлено: `supabase/schema/46_return_no_return_grant.sql`. Змінювати поле, як і раніше, можуть лише адміністратори магазину.

## 2026-12-07 — Stripe підключено (тестовий режим), режим розробки вимкнено
- У Supabase → Edge Functions → Secrets додано `STRIPE_SECRET_KEY` (ключ `rk_test_…` з обмеженими доступами з тестового Sandbox) і `STRIPE_WEBHOOK_SECRET`. Webhook у Stripe отримує 5 подій: 4 події `checkout.session.*` і `charge.refunded`.
- Оплату карткою на сайті ввімкнено (`paymentsOn`). На прохання власника вимкнено **режим розробки**: смуга «Coming soon» зникла, оформлювати замовлення може будь-хто. Оплата поки лише **тестова**: справжні картки Stripe у Sandbox не приймає, гроші не списуються.
- Перевірено: сайт створює тестову сторінку оплати Stripe (`cs_test_…`), тож ключ і його доступи працюють.
- **Перед реальними продажами:** у Stripe вимкнути Sandbox, створити живий ключ і новий webhook у живому режимі, замінити обидва секрети в Supabase.

## 2026-12-07 — Stripe: ключі з обмеженими доступами, підказка про неправильний ключ
- Платіжні функції (`payments-checkout`, `payments-refund`, `payments-status`, `payments-webhook`) тепер приймають і **ключ з обмеженими доступами `rk_…`**. Саме такий ключ Stripe створює з варіантом «Full access — except sensitive operations»: виводити гроші ним не можна, а оплати й повернення коштів працюють. Раніше сайт приймав лише `sk_…`. Пробіли на початку чи в кінці секретів тепер ігноруються.
- Перевірка стану (`payments-status?ping=1`) показує лише **тип** збереженого ключа (`rk_test_`, `sk_live_`…), а не сам ключ, і чи додано `STRIPE_WEBHOOK_SECRET`.
- Seller Central → Інтеграції → Stripe:
  - якщо в `STRIPE_SECRET_KEY` вставлено не той ключ (наприклад `whsec_…`), з'являється пояснення, що саме не так;
  - якщо немає `STRIPE_WEBHOOK_SECRET`, з'являється попередження;
  - у тестовому режимі показано позначку «Тестовий режим» і тестову картку;
  - інструкцію оновлено під новий інтерфейс Stripe.

## 2026-12-07 — Журнал дій: пагінація
- Seller Central → Налаштування → **Журнал дій** раніше показував лише 150 останніх записів. Тепер можна переглянути весь журнал посторінково, від найновіших записів:
  - «← Назад», номери сторінок, «Далі →»;
  - лічильник «51–100 з 137»;
  - вибір «Показувати 25 / 50 / 100», який запам'ятовується на цьому пристрої.
- Номер сторінки зберігається в адресі (`#/admin/settings/log?page=2`), тож кнопка «Назад» браузера й оновлення сторінки повертають туди ж.
- Записи завантажуються з бази по одній сторінці, тож журнал відкривається швидко навіть із тисячами записів.

## 2026-12-07 — Подвійне підтвердження видалення категорій і товарів
- **Категорії й підкатегорії** (Seller Central → Категорії → ✕) видаляються у два кроки:
  1. вікно з наслідками: скільки товарів перейде в батьківську категорію чи залишиться без категорії, які перехресні підкатегорії перестануть у ній показуватися, що сторінка на сайті й у Google зникне, а банер, опис і фільтри буде втрачено;
  2. «Остаточне підтвердження»: кнопка «Видалити назавжди» спрацює лише після того, як ви введете назву категорії.
- **Товари** (кнопка видалення в картці товару та «Видалити» для кількох вибраних) видаляються так само у два кроки:
  1. наслідки й порада: якщо товар лише тимчасово не продається, краще зняти галочку «Активний»;
  2. щоб підтвердити, треба ввести слово **ВИДАЛИТИ**.
- В обох вікнах за замовчуванням вибрано «Ні, назад», тож випадковий Enter чи подвійний клік нічого не видалить.

## 2026-12-07 — Сторінки для Google: виправлено збій при одночасному запуску
- 7 грудня запуск «SEO pages» #6 впав з помилкою (exit code 1). Щогодинне оновлення та оновлення після нового коміту відпрацювали майже одночасно, і друге не змогло злити свої згенеровані файли з першим (конфлікт у `p/12/` і `c/12/`). Сайт не постраждав: сторінки оновило перше, і наступні запуски пройшли успішно.
- Тепер бот завжди генерує сторінки з найновішої версії `main`. Якщо хтось встиг оновити `main` раніше, він не зливає файли, а починає заново з новішої версії (до 4 спроб). Згенеровані файли й так щоразу будуються з каталогу заново, тож зливати їх не потрібно.
- `actions/checkout` оновлено до v5, тож попередження «Node.js 20 is deprecated» зникне.

## 2026-12-07 — Чат: покупець може завершити розмову
- У шапці чату на сайті з'явилася кнопка **«End chat»**. Вона видна лише тоді, коли розмова вже є. Після підтвердження («End this chat? …» → End chat / Cancel):
  - розмова закривається;
  - історія стирається з пристрою покупця (з пам'яті браузера);
  - чат показує «Chat ended — … Send a message anytime to start a new chat.» Наступне повідомлення починає нову розмову з чистого аркуша.
- Магазин розмову не втрачає. У Seller Central → Чат вона лежить у «Закриті» з позначкою «Покупець завершив розмову» та підказкою, що в чаті він її вже не бачить і відповісти можна листом.
- Зареєстрований покупець і далі бачить завершену розмову в My account → Messages.
- Якщо магазин натисне «Відкрити знову», позначка «завершив покупець» знімається.
- БД: `supabase/schema/45_chat_end.sql`: колонка `chat_threads.ended_by` і функція `chat_end(key)`, яка закриває лише розмову з цим секретним ключем.

## 2026-12-07 — Інтеграції: Instagram, Threads, Facebook, TikTok (переходи на сайт)
- **Seller Central → Налаштування → Інтеграції:** замість спільної картки «Рекламні платформи» тепер окремі картки Instagram, Threads, Facebook і TikTok. Pinterest лишився в планах. Сторінка кожної картки містить:
  - поле **профілю** (@нік або посилання) — профіль з'являється у футері сайту;
  - **ID пікселя**: Meta Pixel (спільний для Instagram і Facebook) або TikTok Pixel. Код на сайт додається сам;
  - **готові посилання з мітками `utm`** для профілю, Stories, постів і відео з кнопкою «Копіювати», щоб в Аналітиці було видно, звідки прийшла людина;
  - **посилання на каталог товарів** `feed.xml` для міток товарів в Instagram і Facebook та для реклами в TikTok (у Threads каталогу немає);
  - покрокова інструкція підключення.
- **Каталог `feed.xml`:** GitHub генерує його щогодини разом зі сторінками для Google (`.github/scripts/seo.py`). Кожен товар має назву, опис, ціну (і знижку), наявність, фото, категорію та посилання на свою сторінку на сайті.
- **Фото для каталогу:** Instagram і Facebook не приймають WebP, тож Seller Central тепер зберігає поруч з кожним новим WebP-фото товару JPEG-копію, і каталог бере саме її. Для вже завантажених фото є кнопка «Підготувати фото для каталогу» на сторінці інтеграції.
- **Пікселі на сайті** підключаються, лише якщо вказано ID, і не рахують візити власника магазину. Вони надсилають події PageView, ViewContent (перегляд товару), AddToCart, InitiateCheckout і Purchase / CompletePayment. ID товару в подіях збігається з ID у каталозі.
- **Аналітика джерел:** додано Threads, рекламну мітку TikTok (`ttclid`) і мітку Instagram (`igsh`).
- **Футер:** посилання-кнопки Instagram, Threads, Facebook і TikTok, якщо вони вказані. Перевірка не пропускає посилання на чужі сайти.

## 2026-12-07 — Режим «Сайт у розробці»
- **Seller Central → Налаштування → «Режим розробки»** (перший блок): галочка «Сайт у розробці» та поле «Email для тестових замовлень». Режим **увімкнено**.
- Поки режим увімкнено:
  - угорі кожної сторінки магазину є темна смуга 🚧 «Coming soon. We’re still setting up our store, so orders aren’t open yet…»;
  - у чекауті показується те саме попередження, а кнопка «Place order» не створює замовлення;
  - форми заявок на картини й ткацтво теж не надсилаються.
- З адрес, вписаних у «Email для тестових замовлень», можна оформити замовлення чи заявку, щоб перевірити все від початку до кінця.
- Захист працює і в базі даних (`supabase/schema/44_dev_mode.sql`, тригери на `orders` і `art_requests`). Тож замовлення не пройде навіть зі старої відкритої вкладки чи в обхід сайту. Оплати, вже підтверджені Stripe, не блокуються.
- Щоб запустити магазин, зніміть галочку й натисніть «Зберегти налаштування».

## 2026-12-07 — Карта сторінок `docs/PAGES.md`
- Новий документ [docs/PAGES.md](docs/PAGES.md), зроблений за зразком опису бази даних. Для кожної сторінки магазину, кабінету покупця й Seller Central там є адреса, файл з кодом і, якщо є, окрема адреса для Google.
- Окремо пояснено, які сторінки мають окремі адреси для Google (товари, категорії, handmade, інформаційні) і чому особисті (кошик, чекаут, кабінет) їх не мають. Також там описано, що лежить у кожній папці репозиторію і хто її змінює: збірка, бот чи людина вручну.
- Посилання на карту додано в `README.md` і `supabase/README.md`.

## 2026-12-07 — Окремі сторінки для Google, фото у WebP
- **Кожен товар і кожна категорія тепер мають свою сторінку з нормальною адресою**, наприклад `…/cozy-house/p/amber-table-lamp/` чи `…/cozy-house/c/home-and-kitchen/`. Також окремі сторінки є в `paintings/`, `handwoven/`, `about/`, `contacts/`, `delivery/`, `returns/`, `faq/`, `privacy/` і `terms/`. Кожна сторінка має свій заголовок, опис, фото для прев'ю у Facebook і Messenger, а також розмітку для Google: товар, ціну, наявність і рейтинг (для зірочок у пошуку), плюс хлібні крихти.
- Покупець, який відкрив таку сторінку з Google чи з реклами, одразу потрапляє в магазин на тому самому товарі. Адреса стає звичною (`#/product/…`), а мітки `?utm_…` і `?fbclid=…` зберігаються.
- **`sitemap.xml`** зі списком усіх сторінок потрібно один раз додати в Google Search Console.
- Сторінки створює GitHub сам, із живого каталогу: після кожного оновлення сайту та щогодини (`.github/workflows/seo.yml` → `.github/scripts/seo.py`). Додали товар у Seller Central — протягом години в нього з'являється своя сторінка. Сховали товар — сторінка зникає.
- Якщо перейменувати товар, адреса змінюється, а стара автоматично переадресовує на нову. Тож посилання в рекламі та в Google не ламаються (`seo-map.json`).
- `404.html`: якщо адреси не існує, покупця не кидає на порожню сторінку. Зі старої адреси товару він потрапляє в пошук за назвою, з інших — на головну.
- Старі файли `assets/` видаляються лише через добу після нового оновлення. Так браузер, що ще тримає попередню версію сторінки, не залишиться без стилів.
- Код і стилі магазину винесено в окремі файли `assets/store.*.js` і `store.*.css`. Браузер завантажує їх один раз, і всі сторінки використовують спільну копію. Сам `index.html` тепер займає 27 КБ замість 607 КБ.
- Seller Central: нові фото зберігаються у **WebP**, вони приблизно на 30% легші за JPEG. Це працює в Chrome, Edge і Firefox. Safari не вміє записувати WebP, тому там фото, як і раніше, зберігаються в JPEG.

## 2026-12-07 — Перехресні підкатегорії
- Підкатегорію тепер можна показувати одразу в кількох категоріях. Приклад: «Office Furniture» живе в «Меблі» і також з'являється в «Office Products».
- Seller Central → Категорії → «Банер, опис, фільтри» у підкатегорії → новий блок **«Також показувати в»**: галочки з іншими категоріями. Біля назви підкатегорії видно «Також у: …».
- Товари не дублюються: вони належать підкатегорії й видні всюди, де вона показана: у меню, на сторінці категорії (плитки та чипи), у фільтрі «Category», у лічильниках товарів і в пошуку за категорією.
- Хлібні крихти та підсвітка меню йдуть за тією категорією, з якої покупець прийшов (`&in=…` в адресі). Якщо прийшов напряму, показується основна категорія.
- Фільтри (характеристики), призначені категорії, діють і на перехресні підкатегорії.
- Порядок підкатегорій (↑↓), видалення та списки вибору категорії в товарі працюють лише з основною категорією, тож дублів у списках немає. Якщо видалити категорію, вона зникає з «Також показувати в».
- БД: `supabase/schema/43_category_also_parents.sql`, колонка `categories.also_parents`; тригер залишає там лише наявні категорії верхнього рівня.

## 2026-12-06 — Вхід через Facebook: виправлено 404 після входу
- Після входу через Facebook покупець бачив сторінку «404 Page not found»: Facebook дописує до адреси хвіст `#_=_`, а сайт сприймав його як сторінку.
- Тепер будь-яка адреса з `#`, що не є сторінкою сайту, одразу замінюється: покупець потрапляє в кабінет (або на сторінку, з якої почав вхід, чи на головну).
- Вхід через Facebook увімкнено в Supabase (Authentication → Providers → Facebook); кнопка «Continue with Facebook» з'являється автоматично.

## 2026-12-06 — Повернення: кошти без повернення товару
- Seller Central → Повернення: кнопка «Кошти без повернення товару» — у новій заявці (замість звичайного «Схвалити») і в уже схваленій, поки покупець нічого не надіслав (напр. посилку втрачено, покупець не отримав товар, товар не варто везти назад).
- Тоді покупцю не потрібно вказувати трек-номер чи фото етикетки: у його кабінеті — «Return approved — you don’t need to send anything back», форма і нагадування зникають; у вас — «Повернути кошти на сторінці замовлення» і «Позначити: кошти повернено» одразу, без кроку «Товар отримано» (склад не змінюється).
- База: поле no_return; правило «без трек-номера не можна отримати / повернути кошти» його враховує (supabase/schema/42_return_shipping.sql).
- Файли: src/seller/admin/returns.js, src/seller/admin/core.js, src/store/orders.js, src/store/account.js

## 2026-12-05 — Повернення: покупець обов'язково вказує трек-номер або фото етикетки
- Кабінет покупця (Returns & refunds і сторінка замовлення): після схвалення повернення — форма «Ship your return · Required»: перевізник (USPS / UPS / FedEx / DHL / Other) + трек-номер **або** фото етикетки (можна обидва). Після відправки — «📦 You sent the return on … · USPS 9400…».
- «Waiting for you» і червоний лічильник «Returns & refunds» тримаються, доки покупець не вкаже відправку.
- Seller Central → Повернення: у схваленій заявці видно перевізника, трек-номер (посилання на відстеження) і фото етикетки; поки їх немає — жовта плашка, кнопка «Товар отримано» неактивна. Нове сповіщення «Покупець надіслав повернення».
- База не дозволить позначити повернення «отримано» / «кошти повернено», доки покупець з акаунтом не вказав відправку (гостьових повернень не блокує — у гостей немає форми).
- Дрібне: причина повернення в кабінеті покупця тепер людською мовою («Changed my mind», а не changed_mind).
- База: поля return_carrier / return_tracking / return_label / return_shipped_at, функція return_ship(), тригер return_needs_shipment (supabase/schema/42_return_shipping.sql).
- Файли: src/store/orders.js, src/store/account.js, src/store/theme.css, src/seller/admin/returns.js, src/seller/theme.css

## 2026-12-05 — Сторінки картин і ткацтва: блок «Про митця»
- Seller Central → Авторські роботи → (Картини / Ткацтво) → Сторінка і ціни: новий розділ «Про митця» — Заголовок (за замовчуванням «Meet the artist»), Ім’я митця, Хто це (напр. «Painter · Kyiv, Ukraine»), Розповідь про митця (абзаци через порожній рядок), Фото митця — необов’язково.
- На сторінках #/paintings і #/handwoven — окремий блок: фото ліворуч і текст праворуч; без фото — лише текст. Без розповіді блок не показується.
- Сторінка Handmade → «Meet the artists»: картка бере ім’я, «Хто це» і фото митця; «Discover the story» відкриває сторінку напряму й прокручує одразу до блоку «Про митця».
- Поле «Підпис (ім’я художника)» з розділу «Історія» перенесено в «Про митця» (ім’я так само стоїть підписом під історією).
- Файли: src/shared/core.js, src/seller/admin/art.js, src/store/paint.js, src/store/store.js, src/store/theme.css

## 2026-12-05 — Банери для підкатегорій і для Handmade (картини, ткацтво)
- Seller Central → Категорії: «Фото банера» і «Підзаголовок» тепер є і в підкатегоріях (кнопка «Банер, опис, фільтри» для всіх). Для підкатегорій — необов'язково.
- Підкатегорія товарів (напр. Organisation): якщо завантажено банер — над товарами банер-картка (як у категорій) з «хлібними крихтами» Home / Shop / Категорія / Підкатегорія; підзаголовок або опис праворуч від назви. Без банера — як раніше (назва й опис).
- Handmade: банер підкатегорії «Custom Paintings» / «Handwoven Decor» показується в шапці сторінки напряму (#/paintings, #/handwoven) замість стіни робіт і в картці колекції на сторінці Handmade & Custom Art.
- Файли: src/seller/admin/categories.js, src/store/store.js, src/store/paint.js, src/store/theme.css

## 2026-12-05 — Notifications у кабінеті покупця: «Waiting for you» і лічильник
- Угорі розділу Notifications — блок «Waiting for you» (червоний): що чекає на відповідь чи дію покупця — «Approve the photos — request ART-1006», «Review the quote», «Pay the deposit / balance», «Add a delivery address», «Send your return — order …» (повернення схвалено, треба надіслати товар). Кнопка «Open →» веде одразу куди треба.
- Під ним — «Updates» (оновлення замовлень, повернень, авторських робіт) як і раніше.
- Лічильник біля «Notifications» у меню = нові оновлення + те, що чекає дії; червоний, якщо є дія. Після перегляду оновлень у ньому лишаються тільки дії — зникають, коли покупець їх виконає.
- Лічильник біля «Returns & refunds» показує схвалені повернення, які треба надіслати (червоний).
- Файли: src/store/account.js, src/store/theme.css

## 2026-12-05 — Нова сторінка «Handmade & Custom Art»
- Під банером: «Explore our collections» — дві великі картки (Custom Paintings, Traditional Weaving / Handwoven Decor) з фото, назвою зі стрілкою, коротким описом і «Explore collection».
- Смуга переваг: Made by hand · Unique artwork · Custom orders · Creation updates.
- «Meet the artists»: картки художниць (фото, ім’я, «Painting artist» / «Weaving artist», «Discover the story» → сторінка напряму). Блок з’являється, коли в Seller Central → Авторські роботи → Сторінка і ціни заповнено «Підпис (ім’я художника)» або фото історії.
- «About Handmade & Custom Art» (опис категорії) і зелений блок-заклик «Have something special in mind?» з кнопками «Request a painting» / «Request a woven piece».
- Фото колекцій: фото підкатегорії (Seller Central → Категорії) → інакше перша робота з портфоліо цього напряму.
- Файли: src/store/store.js, src/store/theme.css

## 2026-12-05 — Чат для покупців: кнопка «збільшити вікно»
- У шапці чату — кнопка ⤢: вікно чату розширюється приблизно вдвічі (720 px завширшки, майже на всю висоту екрана); повторне натискання ⤡ — повертає звичайний розмір. Вибір запам'ятовується на пристрої.
- На телефоні чат і так на весь екран — кнопки там немає.
- Файли: src/store/chat.js, src/store/theme.css

## 2026-12-05 — Seller Central → Повернення: «Усі» за замовчуванням і пагінація
- Розділ відкривається на «Усі» (кнопка першою); «Нові», «Схвалені», «Отримані», «Кошти повернено», «Відхилені» — фільтри.
- По 10 заявок на сторінці: «← Новіші / Старіші →», «Сторінка N з M · K заявок»; працює з будь-яким фільтром, «↻ Оновити» лишається на тій самій сторінці.
- Посилання з дашборду («Заявки на повернення») і спливаюче повідомлення про нову заявку відкривають одразу фільтр «Нові».
- Файли: src/seller/admin/returns.js, src/seller/admin/core.js, src/seller/admin/dashboard.js, src/seller/admin/notify.js

## 2026-12-05 — Returns & refunds: номер замовлення — посилання
- У кабінеті покупця → Returns & refunds номер замовлення (і в «Return requests», і в «Refunds») тепер посилання — клік відкриває це замовлення.
- Файли: src/store/account.js, src/store/theme.css

## 2026-12-05 — Пагінація сповіщень
- Кабінет покупця → Notifications: по 10 оновлень на сторінці, «← Previous · 1 2 3 · Next →» і «11–20 of 23» (як у My orders). Лічильник нових біля «Updates» рахує всі непрочитані, а не лише на сторінці.
- Seller Central → Сповіщення: по 30 на сторінці, «← Новіші / Старіші →», «Сторінка N з M»; працює і з фільтром «Непрочитані».
- Файли: src/store/account.js, src/seller/admin/notify.js, src/seller/theme.css

## 2026-12-05 — Чат: без імені й email для авторизованих
- Якщо покупець увійшов в акаунт, у чаті більше немає полів «Your name» та «Email» — одразу поле повідомлення. Ім'я береться з профілю, email — з акаунта (у Seller Central видно, хто пише).
- Для гостей поля лишаються, як і раніше (необов'язкові).
- Файли: src/store/chat.js

## 2026-12-05 — Меню акаунта: ім'я веде в кабінет
- У випадаючому меню акаунта ім'я покупця (з email) тепер посилання — один клік відкриває кабінет (My orders). При наведенні — підсвічування і стрілка «›».
- Файли: src/store/auth.js, src/store/theme.css

## 2026-12-05 — Сторінка товару: більше вікно збільшення фото
- Вікно збільшення праворуч (при наведенні на фото) стало ≈ в 1,45 раза більшим за фото (раніше — розміром з фото) і може перекривати блок покупки, як на Amazon; не виходить за низ екрана.
- Файли: src/store/store.js

## 2026-12-05 — «Frequently bought together» — карусель товарів
- На сторінці товару замість набору з загальною сумою і «Add all 3 to cart» — карусель звичайних карток товарів (фото, назва, ціна, знижка, сердечко, власна кнопка кошика). Покупець вибирає й додає будь-який товар окремо.
- Стрілки ‹ › для прокрутки на комп'ютері; на телефоні — гортання пальцем (≈2 картки на екрані).
- Підбір товарів той самий: спершу ті, що реально купували разом, далі схожі з тієї ж категорії; лише в наявності.
- Seller Central → Маркетинг: «Скільки товарів у каруселі» — до 4 / 8 / 12 (за замовчуванням 12).
- Файли: src/store/store.js, src/store/theme.css, src/seller/admin/marketing.js

## 2026-12-05 — Фільтри для кожної категорії й підкатегорії (Seller Central → Категорії)
- У кожній категорії / підкатегорії кнопка «Банер, опис, фільтри» (для підкатегорій — «Опис і фільтри») тепер має блок «Фільтри в каталозі»: список усіх характеристик (Color, Material…) з галочками — які фільтри бачать покупці на сторінці саме цієї (під)категорії. Видно, звідки фільтр успадкований («усі категорії», «з Home & Kitchen»).
- Зняти галочку — фільтр зникає лише для цієї (під)категорії; поставити — з'являється лише в ній. Інші категорії не змінюються. Зберігається кнопкою «Зберегти».
- Сторінка «Характеристики» показує винятки: «крім: Organisation».
- Ці налаштування діють і на редактор товару (характеристики, доступні для товарів цієї підкатегорії).
- Файли: src/shared/core.js, src/seller/admin/categories.js, src/seller/admin/core.js, src/seller/admin/attrs.js, src/seller/theme.css

## 2026-12-05 — Кабінет покупця: переглянуті оновлення більше не висять
- Відкрив «My orders» — оновлення по замовленнях і поверненнях коштів вважаються переглянутими: лічильник біля My orders, на кнопці акаунта і рядок «updates on your orders» у меню зникають.
- Відкрив «Notifications» — усі оновлення позначаються прочитаними (на цьому перегляді нові ще підсвічені, щоб було видно, що саме нове).
- Раніше лічильник зникав лише після відкриття конкретного замовлення.
- Файли: src/store/orders.js, src/store/account.js

## 2026-12-05 — Авторські роботи: прибрано дубль «Усі»
- У рядку етапів прибрано кнопку «Усі» (дублювала «Усі» вгорі). За замовчуванням показуються всі заявки.
- Вибраний етап має «✕» — повторне натискання знову показує всі заявки.
- Файли: src/seller/admin/art.js, src/seller/admin/artlist.js

## 2026-12-05 — Авторські роботи: відправлені — теж в «Активних»
- Вкладка «Активні» тепер показує й відправлені роботи (до моменту «Доставлено»), щоб заявка не «зникала» зі списку одразу після відправки. Доставлені — у «6 · Відправлення» та «Усі».
- Файли: src/seller/admin/artlist.js

## 2026-12-05 — Кабінет покупця: оновлення по авторських роботах окремо від замовлень
- Меню акаунта в шапці: оновлення по картинах / ткацтву більше не рахуються як «updates on your orders» — окремий рядок «N new updates on your custom art →» веде в Custom art; «on your orders» — лише звичайні замовлення та повернення.
- Відкриття розділу Custom art позначає оновлення по авторських роботах прочитаними.
- Лічильник біля My orders і раніше рахував лише замовлення — без змін.
- Файли: src/store/account.js

## 2026-12-05 — Seller Central: «Сповіщення» прибрано з меню
- Пункт «Сповіщення» під «Дашбордом» прибрано — усе є в дзвіночку в шапці; повна стрічка відкривається з дзвіночка («Усі сповіщення →») і з блоку на дашборді.
- Файли: src/seller/admin/core.js

## 2026-12-05 — Дзвіночок у шапці Seller Central: що залишилось без уваги
- На дзвіночку — лічильник: непрочитані сповіщення + заявки, що чекають вашої дії; червоний, якщо є дія.
- Меню дзвіночка: «Потрібна ваша дія» (напр. «ART-1006 — покупець погодив ціну — підтвердити передоплату», веде в заявку) і «Непрочитані сповіщення» (до 8, клік відкриває й позначає прочитаним); далі «Усі сповіщення →» і налаштування звуку.
- Файли: src/seller/admin/notify.js, src/seller/theme.css

## 2026-12-05 — «Авторські роботи»: червоний лічильник дій
- Лічильник біля «Авторські роботи» в меню тепер червоний і показує, скільки заявок чекають вашої дії; додано випадок «покупець погодив ціну — підтвердити передоплату» (саме його не було — тому після згоди клієнта лічильник не з'являвся).
- Повний перелік дій: дати ціну · покупець погодив ціну — підтвердити передоплату · почати роботу · покупець погодив роботу — отримати решту оплати · відправити. Підказка при наведенні показує розбивку.
- Окремий блок «Нові дії покупців» угорі розділу прибрано; лишилися мітки в рядках заявок і плашка «Нове від покупця» у відкритій заявці.
- Файли: src/seller/admin/art.js, src/seller/theme.css

## 2026-12-05 — Авторські роботи: дії покупців прямо в розділі
- Угорі розділу «Авторські роботи» — блок «Нові дії покупців» (погодив готову роботу, погодився / відмовився від ціни, скасував, змінив адресу, нова заявка) з посиланнями на заявки і кнопкою «Позначити переглянутими».
- У таблиці заявок рядок з новою дією підсвічено, під номером — червона мітка «● покупець погодив готову роботу» тощо.
- Відкриття заявки показує зелену плашку «Нове від покупця: …» і позначає ці дії переглянутими.
- Лічильник біля «Авторські роботи» в меню = заявки, де потрібна ваша дія, + заявки з новими діями покупців.
- Файли: src/seller/admin/art.js, src/seller/admin/artlist.js, src/seller/theme.css

## 2026-12-05 — Заклик до дії на кнопці акаунта
- Замість червоної крапки — лічильник на іконці акаунта в шапці: **бежевий** — нові оновлення/повідомлення, **червоний** (з легкою пульсацією двічі) — покупцю потрібно щось зробити (погодити фото, переглянути ціну, внести оплату, вказати адресу).
- У меню акаунта вгорі — блок дії: «Your custom art request needs you — Approve the photos →» (червоний), далі «N new messages about your custom art →», «N new updates on your orders →».
- Підказка при наведенні на кнопку пояснює, що нового.
- Файли: src/store/account.js, src/store/auth.js, src/store/theme.css

## 2026-12-05 — Кабінет покупця: Profile — в кінець меню
- Пункт «Profile» перенесено в самий низ меню кабінету (зміни там рідкі).
- Вхід у кабінет («My account» у шапці, після входу/реєстрації) тепер відкриває «My orders»; профіль — за адресою #/account/profile (і з пункту «Profile» у меню акаунта в шапці).
- Посилання з листа про зміну email веде на сторінку профілю.
- Файли: src/store/account.js, src/store/auth.js

## 2026-12-05 — Кабінет покупця: лічильники біля My orders, Returns & refunds, Custom art
- My orders — кількість нових оновлень по замовленнях (статус, відправка, затримка, повернення коштів); зникають, коли покупець відкриває це замовлення.
- Returns & refunds — нові оновлення по поверненнях; зникають при відкритті розділу.
- Custom art — скільки заявок чекають дії покупця (переглянути ціну, внести передоплату, погодити фото, оплатити решту, вказати адресу) + нові повідомлення від вас; у списку заявок — червоні мітки «Approve the photos», «Review the quote», «Pay the deposit», «Pay the balance».
- База: функція notif_mark_read_by() (supabase/schema/40_customer_notifications.sql).
- Файли: src/store/account.js, src/store/orders.js

## 2026-12-05 — Seller Central: сповіщення на дашборді, лічильник дій в «Авторських роботах»
- Дашборд: новий блок «Сповіщення» (5 останніх, спершу непрочитані, лічильник, «Усі →»).
- Дашборд → «Дії»: пункт «Авторські роботи» з розбивкою, що саме чекає на вас (дати ціну / почати роботу / покупець погодив роботу — отримати решту оплати / відправити).
- Лічильник біля «Авторські роботи» в меню тепер рахує саме заявки, де потрібна ваша дія (раніше — «нові + погодились з ціною», без погодженої готової роботи); підказка при наведенні показує розбивку.
- Файли: src/seller/admin/art.js, src/seller/admin/dashboard.js, src/seller/theme.css

## 2026-12-05 — Сповіщення в Seller Central
- Новий пункт меню «Сповіщення» (одразу під Дашбордом) з лічильником непрочитаних; той самий лічильник — на дзвіночку у шапці, а в його меню — посилання «Усі сповіщення».
- Сторінка зі стрічкою по днях: Усі / Непрочитані / «Позначити всі прочитаними»; клік відкриває потрібне замовлення, заявку, повідомлення.
- Що потрапляє: нові замовлення; замовлення, скасовані покупцем; заявки на повернення; повідомлення з форми; відгуки на модерацію; авторські роботи — нова заявка, покупець погодився / відмовився від ціни, **покупець погодив готову роботу**, скасував, вказав чи змінив адресу.
- Працює без Telegram (усе, що йде в Telegram про авторські роботи, тепер ще й зберігається тут). Дії самої команди в панелі не дублюються як сповіщення. Зберігаються 120 днів.
- Звук і спливаюче повідомлення в панелі тепер є і на погодження готової роботи, скасування замовлення, зміну адреси (раніше — лише на згоду з ціною).
- База: таблиця seller_notifications, функція seller_notif_read(), тригери на orders / return_requests / messages / reviews, оновлена private.art_telegram (міграція seller_notifications, supabase/schema/41_seller_notifications.sql).
- Файли: src/seller/admin/notify.js, src/seller/admin/core.js, src/seller/theme.css, supabase/schema/41_seller_notifications.sql

## 2026-12-05 — Сповіщення в кабінеті покупця
- My account → Notifications: стрічка «Updates» — що змінилося і коли, з посиланням на замовлення / повернення / запит на картину; непрочитані підсвічені, «Mark all as read».
- Лічильник непрочитаних біля пункту «Notifications» у меню і крапка на кнопці акаунта в шапці (перевірка раз на 1,5 хв).
- Сповіщення створює база автоматично, коли ви в Seller Central змінюєте:
  - замовлення: підтверджено, відправлено (повністю або частково, з трек-номером), затримка, доставлено, скасовано, повернено, кошти повернено;
  - повернення: схвалено, відхилено, отримано, кошти повернено;
  - картини / ткацтво: готова ціна, готові фото для підтвердження, відправлено, доставлено, відхилено, скасовано; нові фото процесу.
- Лише для покупців з акаунтом (гості бачать статус через Track your order). Зберігаються останні 200 на покупця.
- База: таблиця customer_notifications, функція notif_mark_read(), тригери на orders / return_requests / art_requests / art_updates (міграція customer_notifications, supabase/schema/40_customer_notifications.sql).
- Файли: src/store/account.js, src/store/theme.css, supabase/schema/40_customer_notifications.sql

## 2026-12-05 — Кабінет покупця: новий Profile
- Personal information: First name / Last name, «Phone number (optional)» з автоформатом +1 (555) 123-4567, email з позначкою «Verified» і посиланням «Change email» (надсилає лист-підтвердження на нову адресу; email змінюється після переходу за посиланням).
- Login & security: Password (••• + «Change password» — та сама перевірка поточного пароля); для входу через Google/Facebook — підказка, що пароль не потрібен. «Active sessions» → «Sign out others» — вихід з акаунта на всіх інших пристроях (тут лишаєтесь у системі).
- Delete account — без змін, окремим блоком унизу.
- Файли: src/store/account.js, src/store/theme.css

## 2026-12-05 — Кабінет покупця: ім'я двома полями (First name / Last name)
- Profile: замість «Full name» — «First name» і «Last name» поруч, як у Checkout; наявне ім'я розбивається автоматично (перше слово — ім'я, решта — прізвище).
- Shipping addresses (додати / редагувати адресу): одержувач теж двома полями, обидва обов'язкові.
- Реєстрація: «First name» і «Last name» замість «Full name».
- У базі ім'я зберігається, як і раніше, одним рядком «Ім'я Прізвище» — у кабінеті продавця нічого не змінюється.
- Файли: src/store/account.js, src/store/auth.js, src/store/theme.css

## 2026-12-05 — My orders: «Show products» у картці замовлення
- Під кількістю товарів — кнопка «Show products ⌄»: розгортає список усіх товарів замовлення прямо в картці (фото, назва, варіант, кількість); повторне натискання — «Hide products».
- Плитка «+N» тепер теж розгортає цей список (а не переходить на іншу сторінку).
- У шапці картки прибрано «View order details» (дублювало кнопку «View order»), лишилося «Invoice».
- Кнопки праворуч не «з'їжджають» вниз при розгортанні списку.
- Файли: src/store/orders.js, src/store/theme.css

## 2026-12-05 — My orders: компактні товари в картці замовлення
- Замість окремого рядка на кожен товар — смужка мініатюр: до 3 фото + плитка «+N» (веде на сторінку замовлення); якщо товарів рівно 4 — показуються всі 4.
- Поруч — «N items · M products»; якщо товар один — його назва, варіант і кількість.
- Наведення на мініатюру показує назву товару, клік відкриває товар.
- Картка будь-якого замовлення тепер однакової висоти, навіть з 20+ товарами.
- Файли: src/store/orders.js, src/store/theme.css

## 2026-12-05 — Кабінет покупця: нове меню і розділи
- Меню «My account» з іконками: Profile · My orders · Returns & refunds · Shipping addresses · Custom art · Wishlist · Messages · Notifications; активний пункт підсвічено.
- Returns & refunds (новий): усі запити на повернення зі статусом (requested / approved / received / refunded / declined) і посилання на замовлення; окремо — повернені кошти (повністю / частково). Підказка, як почати повернення.
- Wishlist тепер усередині кабінету (сітка збережених товарів).
- Messages (новий): усі розмови покупця в чаті (тема, останнє повідомлення, мітка «New reply», якщо магазин відповів); «Open» відкриває розмову в чаті навіть з іншого пристрою; кнопка «Start a new conversation».
- Notifications (новий): листи про замовлення — завжди; «Offers and new arrivals» — згода на розсилку (зберігається в профілі з датою); звук відповідей у чаті на цьому пристрої.
- База: функція my_chats(), поля profiles.marketing_opt_in / marketing_opt_at (міграція account_sections, supabase/schema/39_account_sections.sql).
- Виправлено: червона крапка біля «Custom art» більше не з'являється без нових повідомлень.
- Файли: src/store/account.js, src/store/theme.css, supabase/schema/39_account_sections.sql

## 2026-12-05 — Кабінет покупця: нове оформлення My orders
- Пошук по замовленнях: поле «Search by product or order number» і зелена кнопка; шукає за номером замовлення, назвою товару або артикулом (у вибраному періоді).
- Вкладки статусів: All orders · Active (отримано / готується / відправлено) · Delivered · Cancelled (скасовані й повернені).
- Рядок «N orders» + вибір періоду (Last 30 days, Last 3 months, роки, All time, власні дати); поля власних дат тепер справді ховаються, поки не вибрано «Custom dates».
- Шапка картки замовлення: Order placed · Total · Ship to · Order # з посиланнями «View order details · Invoice» — спокійніший бежево-сірий фон, більший шрифт.
- Порожній результат пошуку/фільтра — підказка і кнопка «Show all orders».
- Файли: src/store/orders.js, src/store/account.js, src/store/theme.css

## 2026-12-05 — Чекаут: новий блок Order summary
- Заголовок «Order summary» і посилання «Edit cart» (повертає в кошик; у режимі «Buy now» посилання немає).
- Кожен товар з маленьким фото, назвою, варіантом, «Qty» і артикулом; ціна праворуч.
- Total виділено: більший шрифт, сума зеленим; під ним «USD · Tax calculated based on shipping address».
- Кнопка «Place order» (або «Continue to payment», коли ввімкнена онлайн-оплата) з іконкою замка — і в блоці замовлення, і під формою; на телефоні лишається лише кнопка під формою. Під час оформлення обидві кнопки блокуються від повторного натискання.
- Файли: src/store/store.js, src/store/theme.css

## 2026-12-05 — Чекаут: нова структура полів адреси
- Порядок блоків: Contact details (email, телефон) → Shipping address → Delivery method → Payment method.
- Shipping address окремим блоком: First name + Last name (поруч), Street address, Apartment/suite (optional), City, State + ZIP code (поруч), Country, «Save this address for future orders» (для покупців з акаунтом).
- Ім'я тепер двома полями; у замовлення йде «Ім'я Прізвище» одним рядком, як і раніше. Збережена адреса підставляє ім'я та прізвище одержувача.
- Підказки в полях: John, Smith, 123 Main Street, Apt 4B, Miami, 33101.
- Файли: src/store/store.js, src/store/account.js, src/store/theme.css

## 2026-12-05 — Кнопка кошика на картці: у кожного кольору своє значення
- Білий — звичайний стан; бежевий — наведення курсора; зелений з галочкою — товар уже в кошику.
- Зелений стан тримається, поки товар у кошику (і після переходу між сторінками); якщо товар прибрати з кошика — кнопка знову біла.
- При додаванні кнопка коротко «пружинить» (вимикається, якщо в системі вибрано «менше анімації»).
- Повторне натискання на зелену кнопку додає ще одну штуку (підказка «In cart — add one more»).
- Файли: src/store/store.js, src/store/theme.css

## 2026-12-05 — Оновлений футер
- Логотип у футері більший (58 px) і світліший, щоб його було добре видно на темно-зеленому; назва 24 px.
- Підпис «Cozy things for your home» — трохи більший; години роботи з іконкою годинника.
- Заголовки колонок (Shop, Contacts, Help) — дрібні великі літери з розрядкою, спокійний шавлієвий колір; посилання світліші, при наведенні підкреслюються.
- Лінія над копірайтом тепер рівно по краю контенту; менше порожнього місця внизу на комп'ютері.
- Телефон: логотип і опис зверху з тонкою лінією, далі Shop і Help у дві колонки, під ними Contacts — футер став удвічі коротшим.
- Файли: src/store/store.js, src/store/theme.css

## 2026-12-05 — Логотип замінено на оригінальний (з іконки додатка)
- Шапка, футер і іконка вкладки: точна векторна копія логотипа CozyHouseVibe (будинок з димарем, шавлієво-зелені лінії, помаранчеве вікно з тим самим відтінком) — без зовнішнього фону.
- У футері лінії світліші шавлієві, щоб логотип було видно на темно-зеленому; вікно того самого кольору.
- Файли: src/store/body.html, src/store/head.html, src/store/theme.css

## 2026-12-05 — Новий логотип (будиночок лініями)
- Логотип у шапці та футері на всіх сторінках магазину: будиночок контурними лініями (темно-зелений, вікно бежеве) замість картинки в квадратній рамці; у футері лінії білі.
- Назва «CozyHouseVibe» — чистий шрифт без засічок, підпис «Cozy things for your home» — сірим під назвою (на телефоні підпис схований, як і раніше).
- Іконка вкладки браузера (favicon) — той самий будиночок.
- Логотип тепер векторний (SVG): чіткий на будь-якому екрані, сторінка стала легшою (~7 КБ менше).
- Файли: src/store/body.html, src/store/head.html, src/store/store.js, src/store/theme.css

## 2026-12-05 — Легка прозорість випадаючих підкатегорій
- Випадаючий список підкатегорій у верхньому меню: фон білий з прозорістю 96% і м'яке розмиття того, що під ним (текст лишається чітким). У браузерах без підтримки розмиття — суцільний білий фон.
- Файли: src/store/theme.css

## 2026-12-05 — Блок переваг на головній без рамки
- Блок «Fast dispatch / Secure checkout / Easy returns / Customer care»: прибрано зовнішню рамку, м'якший теплий фон і заокруглення 10 px, менші вертикальні відступи; заголовки трохи легші, підписи сірим.
- Файли: src/store/theme.css

## 2026-12-05 — Новий вигляд рамки пошуку
- Рамка пошуку: тонка світло-сіра лінія замість товстої зеленої, м'якше заокруглення (8 px), світлий фон поля і кнопки «All»; бежева кнопка пошуку лишилась.
- При натисканні в поле рамка трохи темнішає і з'являється легке бежеве світіння.
- Файли: src/store/theme.css

## 2026-12-05 — Банер і опис для кожної категорії
- Сторінка основної категорії: банер-картка (варіант B) — ліворуч назва і підзаголовок на світло-зеленому фоні, праворуч широке фото; на телефоні фото зверху, текст під ним.
- Внизу сторінки основної категорії — блок «About …» з описом (для пошуку Google).
- Сторінка підкатегорії: без банера, під назвою — опис в 1–2 речення.
- Seller Central → Категорії: кнопка «Банер і опис» (для підкатегорій — «Опис»): фото банера (широке, 1600×800), підзаголовок, опис. Якщо фото банера не завантажене — береться фото категорії; якщо підзаголовка немає — показується кількість товарів.
- База: нові поля categories.banner, subtitle, description (міграція category_banners, supabase/schema/38_category_banners.sql). Для всіх 8 категорій заповнені підзаголовки й описи, для всіх 21 підкатегорії — описи (англійською).
- Файли: src/store/store.js, src/store/theme.css, src/shared/core.js, src/seller/seller.js, src/seller/admin/categories.js, src/seller/admin/core.js, src/seller/theme.css, supabase/schema/38_category_banners.sql

## 2026-12-05 — Категорія: показуються всі підкатегорії, порожні — «Coming soon»
- На сторінці категорії тепер видно **картки всіх підкатегорій**, навіть тих, де ще немає товарів (раніше порожні ховалися, і картки майже ніде не з'являлися).
- Порожня підкатегорія: позначка **«Coming soon»** на фото, підпис «New items on the way». Фото — власне фото підкатегорії, а якщо його немає — фото основної категорії (трохи приглушене).
- Сторінка порожньої підкатегорії: «Coming soon — New items for … are on the way» і кнопка «Back to <категорія>». Кнопки сусідніх підкатегорій теж показують усі підкатегорії.
- Якщо в самій категорії ще немає товарів, під картками — «Coming soon» замість блоку «Popular in …».
- Файли: src/store/store.js, src/store/theme.css.

## 2026-12-05 — Категорія: картки підкатегорій + «Popular in …» замість повного списку
- Сторінка категорії з підкатегоріями тепер коротша: **картки підкатегорій**, під ними блок **«Popular in <категорія>»** — до 8 найпопулярніших товарів (той самий порядок, що й «Popular» у каталозі), і кнопка **«View all N items in <категорія>»**. На комп'ютері також посилання «View all N →» праворуч від заголовка.
- «View all» відкриває повний список товарів категорії з фільтрами й сортуванням (адреса з `&all=1`); картки підкатегорій лишаються зверху.
- Повний список також відкривається одразу, якщо в адресі вже є фільтр, сортування чи пошук, а на сторінках підкатегорій — як і раніше (фільтри + кнопки сусідніх підкатегорій).
- Файли: src/store/store.js, src/store/theme.css.

## 2026-12-05 — Картки підкатегорій по центру
- Картки підкатегорій на сторінці категорії тепер вирівняні по центру сторінки (і на телефоні: неповний останній ряд теж по центру).
- Файли: src/store/theme.css.

## 2026-12-05 — Категорія: картки підкатегорій з фото
- На сторінці категорії, що має підкатегорії (наприклад, Home & Kitchen), під заголовком тепер показуються **картки підкатегорій**: фото, назва й кількість товарів. Натискання відкриває підкатегорію. Нижче, як і раніше, фільтри й товари всієї категорії.
- Фото картки — фото підкатегорії з Seller Central (Каталог → Категорії, натиснути на фото). Якщо його немає — фото першого товару підкатегорії.
- Показуються лише підкатегорії, де є товари (або сторінки авторських робіт). На сторінці самої підкатегорії лишаються компактні кнопки для переходу між сусідніми підкатегоріями.
- На телефоні картки йдуть по дві в ряд.
- Файли: src/store/store.js, src/store/theme.css.

## 2026-12-04 — Моніторинг системи; журнал і резервні копії в Налаштуваннях
- «Журнал дій» і «Резервні копії» тепер є вкладками в Налаштуваннях. Старі посилання ведуть туди. Менеджери, як і раніше, бачать журнал дій окремим пунктом меню.
- Новий пункт меню «Моніторинг системи» (лише для власника) з вкладками Огляд · Помилки · Інтеграції · Продуктивність · Резервні копії.
- Доступність сайту рахується за реальними перевірками: сервер відкриває головну сторінку магазину кожні 5 хвилин (pg_cron + pg_net). Видно доступність за добу, 7 і 30 днів та смужку перевірок за добу.
- Час відповіді API вимірюється з браузера, а час бази даних — на сервері. Також видно стан Stripe і Telegram.
- JavaScript-помилки магазину й Seller Central записуються автоматично. Однакові помилки об'єднуються з лічильником, кожну можна позначити вирішеною.
- Кожна завантажена резервна копія записується: видно, коли й хто зробив останню. Якщо копії немає понад 7 днів, з'являється попередження.
- Supabase: міграція 37_system_monitor.sql (таблиці system_events і client_errors, функції log_client_error, seller_monitor, seller_backup_done, seller_error_resolve, cron monitor-site).

## 2026-12-04 — SEO: фільтри товарів, як у каталозі
- Seller Central → Маркетинг та SEO → SEO → «Товари»: з'явилися пошук (назва, SKU, SEO-заголовок чи опис), сортування, фільтри за категорією, постачальником і видимістю на сайті.
- Швидкі фільтри за станом SEO з лічильниками: Усі · Потребують уваги · Готові · Без SEO-заголовка · Без мета-опису · Без alt фото. Вони поєднуються з іншими фільтрами.

## 2026-12-04 — Авторські роботи: усі заявки разом із фільтром
- «Заявки» в розділі «Авторські роботи» тепер показують і картини, і ткацтво в одному списку (а також на дошці й у календарі). Над етапами — фільтр **Усі · Картини · Ткацтво**; він зберігається при перемиканні етапів і виду (Список / Дошка / Календар). У списку під номером підписано вид роботи (Картина / Ткацтво).
- Відкриття заявки, кнопки кроків і картки на дошці ведуть у правильний розділ за видом роботи. Перемикач «Картини | Ткацтво» лишився для «Портфоліо» й «Сторінка і ціни».
- Файли: src/seller/admin/art.js, artlist.js, artboard.js, src/seller/theme.css.

## 2026-12-04 — Меню: група «Business Management»
- Група «Аналіз і маркетинг» тепер «Business Management»: **CRM** (колишні «Покупці» — управління клієнтами та взаємодія з ними), **Аналітика** (оцінка ефективності бізнесу та фінансових результатів), **Маркетинг та SEO** (залучення й утримання покупців). Пояснення — у підказці при наведенні.
- «Маркетинг» і «SEO» об'єднано в один пункт із вкладками Маркетинг · SEO. Сторінка «Покупці» називається «CRM», у картці покупця — «← CRM».
- Файли: src/seller/admin/core.js, marketing.js, customers.js, customer.js.

## 2026-12-04 — Налаштування: «Загальні» й «Торгівля» перенесено в «Контент сайту»
- Вкладки тепер: Контент сайту · Інтеграції · Шаблони · Сповіщення · Користувачі. «Контент сайту» відкривається першою й містить: Магазин, Головна сторінка (банер), Контакти, Доставка і податок, Замовлення, Shipping & payment, FAQ, Our story, юридичні сторінки. Старі посилання …/settings/trade і …/settings/content ведуть сюди ж.
- Файли: src/seller/admin/settings.js, team.js, core.js.

## 2026-12-04 — Налаштування: вкладки й сторінка «Інтеграції»
- **Вкладки:** Загальні (Магазин, Контакти) · Торгівля (Доставка і податок, Замовлення) · Контент сайту (банер, Shipping & payment, FAQ, Our story, юридичні сторінки) · Інтеграції · Шаблони · Сповіщення · Користувачі. Ряд швидких посилань угорі прибрано. Зберігаються лише змінені поля, тож інші вкладки не зачіпаються.
- **Інтеграції:** картки зі статусом — Telegram і Stripe (Підключено / Не підключено, перевіряється наживо), Google Analytics, Google Merchant Center, Рекламні платформи, API постачальників, Пошта для покупців (Заплановано). Картка відкриває свою сторінку: Telegram — підключення бота, Stripe — онлайн-оплата з кнопкою «Зберегти»; заплановані — опис.
- **Сповіщення:** звук і гучність, тестові звуки, спливаючі повідомлення браузера (те саме, що в дзвіночку) + картка Telegram.
- Посилання «підключити» Telegram на дашборді веде на сторінку інтеграції.
- Файли: src/seller/admin/settings.js, team.js, core.js, dashboard.js, src/seller/theme.css.

## 2026-12-04 — Панель: згорнуте меню зі значками, «Авторські роботи», графік продажів лінією
- **Меню:** «Згорнути меню» тепер лишає вузьку смугу зі значками всіх розділів (назва — при наведенні), лічильники нових замовлень/повідомлень видно маленькими цифрами на значках; групи розділено лініями. Кнопка «»» розгортає назад. На телефоні — як раніше.
- **Авторські роботи:** пункти «Картини» й «Ткацтво» об'єднано в один «Авторські роботи» (лічильник — сума нових заявок обох видів). Усередині вгорі — перемикач «Картини | Ткацтво», під ним як раніше Заявки · Портфоліо · Сторінка і ціни.
- **Дашборд:** «Продажі по днях» тепер «Динаміка продажів» — лінія з точками, пунктирна сітка, суми зліва, дні тижня (Пн…Нд) за тиждень, дати за довший період, години — за день. Наведіть на точку — сума, замовлення, штуки.
- Файли: src/seller/admin/core.js, art.js, dashboard.js, src/seller/theme.css.

## 2026-12-02 — Оформлення замовлення: своя адреса або інша
- Якщо в покупця є збережені адреси, у блоці «Shipping address» вони показані картками (ім'я, адреса, телефон, позначка Default); основна вибрана одразу, поля адреси сховані. Можна вибрати іншу збережену або «Ship to a different address» — тоді відкриваються поля й галочка «Save this address to my account». Посилання «Manage my addresses» веде в кабінет.
- Якщо збереженої адреси немає (або гість) — звичайні поля, як раніше. Якщо в адресі щось не так, поля відкриваються з підсвіченою помилкою.
- Файли: src/store/store.js, src/store/theme.css.

## 2026-12-02 — Картини й ткацтво: адреса доставки в заявці
- **Покупець, сторінка заявки:** новий блок «Delivery address» під ціною — ім'я, вулиця з номером, квартира, місто, штат, ZIP, телефон (лише США). Можна вибрати збережену адресу з кабінету (Use a saved address) або ввести нову з галочкою «Save this address to my account». Змінювати можна до відправлення («Change address»); після відправлення адреса показується лише для перегляду. Поки адреси немає, блок виділено.
- **Кабінет → Custom art:** у заявці без адреси (етапи 2–5) — позначка «Add a delivery address».
- **Панель:** у картці заявки — «Адреса доставки: …» з кнопкою «копіювати» для етикетки (або «покупець ще не вказав»). «Відправити» без адреси не відкривається — підказка попросити покупця додати її; у вікні відправки видно, куди. Коли покупець вказує чи змінює адресу — сповіщення в Telegram («📦 … покупець вказав адресу доставки»).
- **База (supabase/schema/36_art_ship_to.sql, застосовано):** `art_requests.ship_to` (jsonb); `art_request_set_address(key, addr)` з перевіркою полів, лише до відправлення (NOT_EDITABLE); `art_request_view` віддає адресу, `my_art_requests` — `has_address`.

## 2026-12-02 — Сторінки картин і ткацтва без верхнього рядка доставки й святкової смуги
- На сторінках «Custom paintings» і «Handwoven» (і на сторінках заявок) більше не показуються верхній рядок «Ships in 1–2 business days · Delivery in 3–5 business days…» і святкова смуга «Order by … for Christmas» — вироби на замовлення їдуть з-за кордону зі своїми термінами. На решті сайту все як було.
- Файли: src/store/store.js (клас art-mode), src/store/theme.css.

## 2026-12-02 — Відправка 1–2 дні, доставка 3–5 днів; без «з України»; адреси доставки в кабінеті
- **Терміни (виправлення попередніх записів):** відправка 1–2 робочі дні, доставка 3–5 робочих днів (Standard), Express — 1–2 робочі дні. Згадки про відправку з України прибрано скрізь: верхній рядок («Ships in 1–2 business days · Delivery in 3–5 business days · 14-day returns»), перевага на головній («Fast dispatch · 1–2 business days»), сторінка товару, «Delivery & returns», оформлення, «Про нас», сторінка «Доставка», шаблони листів, запасні тексти й FAQ.
- **Панель → Налаштування → Доставка:** поле «Звідки відправляємо» прибрано; «Standard/Express: робочих днів у дорозі» (3–5 / 1–2). Святкова смуга рахує робочі дні (відправка + доставка). Дата доставки в формі відправки за замовчуванням — сьогодні + 5 (Express — 2) робочих днів. Служби доставки замовлень: USPS, UPS, FedEx, DHL, Other.
- **Доставка з-за кордону — лише картини й ткацтво:** на сторінці заявки «Custom pieces ship internationally: we send yours within 1–2 business days after…»; у FAQ обох сторінок — «How is it shipped?» (єдині вироби, що їдуть з-за кордону; доставка довша). У налаштуваннях сторінки поле «Звідки відправляємо» замінено поясненням; служби для виробів — DHL, UPS, FedEx, USPS, Other.
- **Адреси доставки в кабінеті покупця:** новий розділ My account → Shipping addresses — до 10 адрес, одна основна (Edit / Set as default / Remove), лише США, перевірка вулиці з номером і ZIP. Профіль тепер — ім'я й телефон, з посиланням на адреси. При оформленні основна адреса підставляється сама, є вибір «Ship to a saved address» або «A new address…» з галочкою «Save this address to my account».
- **Панель продавця:** у картці покупця — блок «Адреси доставки з кабінету» (основна позначена, кнопка «копіювати» для етикетки); адреси із замовлень показуються окремо. У списку «Покупці» (і в Excel) адреса — основна з кабінету, якщо є, інакше з останнього замовлення.
- **База:** supabase/schema/34_shipping_terms.sql (quote_order пише «Standard shipping (3–5 business days)» / «Express shipping (1–2 business days)», тексти магазину, без shipFrom) і 35_customer_addresses.sql (таблиця customer_addresses: покупець бачить і змінює лише свої, команда магазину — читає; одна основна; seller_customers бере основну адресу). Застосовано в базі. Старі замовлення не змінювались.

## 2026-12-02 — Дата доставки лише вручну; картини й ткацтво — 6 етапів; вироби на замовлення не повертаються
- **Замовлення:** панель більше не рахує «~орієнтовну доставку» і не підставляє дату у форму відправки (замінює пункт про +21 день із попереднього запису). Поле «Очікувана дата доставки» у формі відправки обов'язкове й порожнє; до відправки в замовленні — «вкажете при відправці», у списку — «—».
- **Картини й ткацтво — 6 етапів:** 1. Запит / обговорення → 2. Пропозиція ціни → 3. Передоплата → 4. Виконання → 5. Готове (фото, погодження, оплата решти) → 6. Відправлення. Список, фільтри, дошка (6 колонок) і сторінка покупця (Request · Quote · Deposit · In progress · Ready · Shipping).
- **Дата доставки виробу — вручну при відправці:** у вікні «Відправити» обов'язкова «Очікувана дата доставки» (art_requests.delivery_eta). Прибрано «днів у дорозі» з кроку передоплати, з картки й налаштувань сторінки. Покупець до відправки бачить лише «Ready by …» і «We ship from Ukraine within 1–3 business days after the balance is paid…», після — дату доставки, службу й трек.
- **Повернення:** вироби на замовлення (позиції з терміном виготовлення) не можна вибрати в запиті на повернення (підказка «If one arrived damaged, message us within 48 hours»), база відхиляє їх (MADE_TO_ORDER). На сторінці такого товару — «Made to order — no returns». У правилах повернення в «Items We Can't Accept» додано пункт про вироби на замовлення.
- **База (supabase/schema/33_ship_from_ukraine.sql):** також `art_requests.delivery_eta` (+ право змінювати), `art_request_view` віддає її після відправки; `return_guard` з перевіркою MADE_TO_ORDER; оновлено returnsText.
- Служба доставки — будь-яка: у списку є «Other» з власною назвою.

## 2026-12-02 — Увесь магазин: відправка з України замість «1–2 business days»
- **Налаштування → Доставка і податок:** нові поля — звідки відправляємо (Ukraine), відправка після замовлення (1–3 робочі дні), Standard — днів у дорозі (10–21), Express — днів у дорозі (4–7). Усі тексти й розрахунки беруть терміни звідси (`shipTerms()` у src/shared/core.js).
- **Сайт:** сторінка товару («Ships from Ukraine in 1–3 business days, then about 10–21 days on the way»), блок «Delivery & returns», оформлення («Standard shipping (10–21 days)»), перевага на головній («Ships from Ukraine · in 1–3 business days»), листи/шаблони («ships from Ukraine within 1–3 business days»).
- **База (supabase/schema/33_ship_from_ukraine.sql):** `quote_order` пише в замовлення «Standard shipping (10–21 days)» / «Express shipping (4–7 days)» з налаштувань (старі замовлення не змінюються). Тексти магазину оновлено: верхній рядок «Ships from Ukraine · Delivery in 10–21 days · 14-day returns», «Про нас» (історія й «Shipping»), сторінка «Доставка», варіанти доставки; додано терміни shipFrom/shipPrep/shipStdDays/shipExpDays.
- **Панель:** «Відправити до» = найдовша відправка (3 робочі дні); орієнтовна доставка = відправка + найдовша дорога (21 день, Express — 7); дата доставки за замовчуванням при відправці — сьогодні + 21 (7) днів; служби доставки: Ukrposhta, Nova Poshta, Meest, DHL, UPS, FedEx, USPS, Other (українські треки — через 17track).
- **Святкова смуга:** дедлайн рахується від цих термінів (найдовша відправка + найдовша дорога).
- Запасні тексти (src/shared/demo.js) і FAQ за замовчуванням теж оновлено.

## 2026-12-02 — Картини й ткацтво: доставка з України зі своїми термінами; скасовує покупець
- **База (supabase/schema/32_art_ship_days.sql):** `art_requests.ship_min / ship_max` (днів у дорозі, 1–120) з правами для панелі; `art_request_view` віддає їх. Нова `art_request_cancel(key)` — покупець скасовує сам (етапи 1–4); якщо робота почалась і передоплату отримано — вона не повертається; продавцю Telegram («покупець скасував… передоплата не повертається» / «поверніть передоплату $…»).
- **Сторінка і ціни → Доставка:** звідки відправляємо (типово Ukraine), відправка після оплати (типово 1–3 робочі дні), днів у дорозі (типово 10–21).
- **Заявка (панель):** у кроці «Передоплату отримано» — «Виріб буде готовий до» + «Доставка, днів у дорозі: від–до» (типові з налаштувань) з розрахунком орієнтовної доставки; ті самі поля в картці після передоплати. «Відправити»: служби Ukrposhta, Nova Poshta, Meest, DHL, UPS, FedEx, USPS, Other; українські треки відкриваються через 17track.
- **Кнопку «Скасувати замовлення» з панелі прибрано** — скасування тепер у покупця: на сторінці заявки «Cancel request / Cancel order» з попередженням (до початку роботи передоплата повертається; після — ні, з поясненням). У панелі скасована заявка — «Покупець скасував … на етапі …».
- **Покупець:** «Ready by …», «Estimated delivery … (we ship from Ukraine … delivery takes about 12–25 days)»; до передоплати — «We ship from Ukraine within 1–3 business days after the balance is paid; delivery usually takes 10–21 days»; після відправлення — дата відправки, орієнтовна доставка (дата відправки + днів у дорозі), служба й трек.

## 2026-12-02 — Картини й ткацтво: «Виріб буде готовий до» + орієнтовна доставка
- Поле дати тепер «Виріб буде готовий до» (і для картин, і для ткацтва). Під ним — орієнтовна доставка покупцю: після погодження й оплати решти відправка 1–2 робочі дні + 3–5 робочих днів у дорозі (напр. готовий 28.12 → доставка пт, 1 січ. – ср, 6 січ.), оновлюється, коли змінюєте дату. На етапі 4 у смузі етапів — «готовий до 28.12 · доставка ~06.01».
- Покупець на сторінці заявки: «Ready by …» і «Estimated delivery: … – … (after you approve the finished piece and pay the balance)»; до передоплати — «The ready-by date is set once the deposit is paid. Delivery: we ship within 1–2 business days after the balance is paid, then 3–5 business days in the US.» Повідомлення з ціною в чаті теж містить терміни доставки.
- Терміни — `ART_SHIP` у src/shared/core.js (prep 1–2, transit 3–5 робочих днів), `artEta()`.

## 2026-12-02 — Картини й ткацтво: 5 етапів, лише послідовно; скасування; дата готовності після передоплати
- **Етапи:** 1. Запит / обговорення → 2. Пропозиція ціни → 3. Передоплата → 4. Виконання й фотозвіт → 5. Відправлення. У картці заявки вони зверху на всю ширину з підписами (ціна прийнята, передоплата ✓, «до 28.12», служба), під ними одна кнопка «далі» і «Скасувати замовлення». Вільний список статусів прибрано.
- **База (supabase/schema/31_art_stages.sql):** статус `cancelled`, колонки `cancel_reason`, `cancelled_from`, `cancelled_at`; тригер дозволяє переходи лише вперед і по черзі (STEP_ORDER), скасування — з будь-якого відкритого етапу; дату «готова до» можна вказати лише після передоплати (DATE_AFTER_DEPOSIT).
- **Дата готовності:** у формі ціни поля дати більше немає; дату вказуєте в кроці «Передоплату отримано → 4. Виконання» (передоплата позначається, ставиться дата, етап 4). Повідомлення з ціною в чаті: «We’ll confirm the ready-by date as soon as the deposit is paid».
- **Скасування:** на етапах 1–3 — без утримань (якщо передоплату отримано — нагадування повернути); на етапі 4 — попередження «передоплата не повертається (матеріали й заброньований час)». Покупцю автоматично йде повідомлення в чат заявки; на його сторінці — «Order cancelled» і пояснення про передоплату. Причина — лише для вас.
- **Список і дошка:** фільтри й колонки за 5 етапами (з підетапами в етапі 4), «Скасовані й відмови». На дошці картку можна перенести лише в наступну колонку — відкривається потрібний крок.
- **Покупець:** кроки Request · Quote · Deposit · In progress & photos · Shipping; у кабінеті статуси Request / Quote ready / Deposit due / In progress / Photos ready / Shipped / Delivered / Cancelled.

## 2026-12-02 — «Надіслати ціну» пише покупцю в чат заявки замість листа
- Після «Надіслати ціну» більше не відкривається пошта. Ціна, як і раніше, з'являється на сторінці заявки, а в чат заявки йде повідомлення англійською: ціна, передоплата й решта, дата готовності, ваша примітка, «accept the price at the top of this page». Покупець бачить його в блоці «Messages» і «1 new message» у кабінеті.
- Кнопка «Лист» угорі картки лишилась — за бажанням.
- Файл: src/seller/admin/art.js.

## 2026-12-02 — Виправлено: «permission denied for table art_requests» при збереженні ціни заявки
- Причина: у `art_requests` права на зміну видаються окремо для кожної колонки, а нові колонки з 28/29 (передоплата, позначки оплати, служба доставки й трек) їх не отримали — тому «Надіслати ціну» / «Зберегти» (вони зберігають і передоплату) падали.
- Виправлення (supabase/schema/30_art_grants.sql, застосовано в базі): `grant update (deposit, deposit_paid_at, approved_at, paid_at, carrier, tracking) on art_requests to authenticated` — рядки, як і раніше, обмежені командою (RLS «Catalog team edits art requests»). Код сайту не змінювався.
- Перевірено: інші нові поля (products.variants, highlights) мають права; нові поля чату змінюють лише функції бази.

## 2026-12-02 — Картини й ткацтво: список заявок як замовлення, етапи до відправлення з трек-номером
- **База (supabase/schema/29_art_shipping.sql):** нові статуси `shipped`, `delivered`; колонки `carrier`, `tracking`, `shipped_at`, `delivered_at`. Тригер `art_requests_stage` (private.art_stage_guard): «У роботі» — лише після передоплати (DEPOSIT_FIRST), «Відправлено» — лише після повної оплати й зі службою доставки (PAY_FIRST, CARRIER_REQUIRED); дати відправлення/доставки ставить сам. `art_request_view` і `my_art_requests` віддають службу й трек.
- **Панель → Картини / Ткацтво → Заявки (Список):** таблиця як у замовленнях (src/seller/admin/artlist.js): етап кольором, №, покупець і що, сума, стан оплати («$90 очікуємо», «$75 ✓»), «готова до» (прострочене червоним), кнопка наступного кроку. Етапи: Запит → Ціну надіслано → Чекає передоплату → Передоплату отримано → У роботі → Фото надіслано → Чекає оплату → Оплачено · відправити → Відправлено → Доставлено. Фільтри з кількістю. Кожна дія питає підтвердження; «Відправити» — служба (USPS/UPS/FedEx/DHL/Other) і трек-номер. Клік по рядку — сторінка заявки (колишня картка) з етапом і кнопкою кроку вгорі блоку «Оплата», рядком відправлення з посиланням на трек.
- «Готово — надіслати фото» відкриває звіт із галочкою «Це фото готової роботи» — після «Показати покупцю» статус стає «Готово». «Покупець погодив» — вручну, якщо погодив листом/у чаті.
- У полі «Статус» картки «У роботі» недоступне без передоплати; «Відправлено/Доставлено» — лише через кнопки. Зрозумілі повідомлення замість кодів помилок.
- **Дошка:** колонки Запит · Ціну надіслано · Передоплата · У роботі · Готово · оплата · Відправлено; на картці — підетап («Чекає передоплату», «Фото надіслано», «Чекає оплату»…); «У роботі» без передоплати й «Відправлено» з дошки не дозволяються (підказка).
- **Сайт:** кроки на сторінці заявки Received · Quote · Deposit · Painting/Weaving · Finished · Shipped; статуси «On its way» / «Delivered»; блок відправлення зі службою й трек-посиланням. У кабінеті — Shipped/Delivered і трек.

## 2026-12-02 — Картини й ткацтво: передоплата, погодження готової роботи, решта перед відправкою
- **База (supabase/schema/28_art_deposit.sql):** у `art_requests` — `deposit`, `deposit_paid_at`, `approved_at`, `paid_at`. `art_request_view` і `my_art_requests` віддають їх покупцю; нова `art_request_approve` — покупець погоджує готову роботу (Telegram: «покупець погодив готову роботу, залишок $…»).
- **Панель → Сторінка і ціни → Оплата:** % передоплати (типово 50), поріг повної оплати наперед (типово $150), умови оплати англійською (типовий текст: старт після передоплати, повернення передоплати до початку, правки, решта після погодження фото й перед відправкою, персоналізовані роботи не повертаються).
- **Панель, заявка:** поле «Передоплата, $» біля ціни (порожньо — за налаштуваннями); блок «Оплата»: повна сума, передоплата й решта з кнопками «Позначити отриманою» (з підтвердженням), «покупець погодив роботу …», підказка «можна просити решту, відправляйте після оплати». Статус «У роботі» (у списку чи на дошці) без отриманої передоплати — перепитує. Лист з ціною тепер містить передоплату й решту.
- **Сайт, сторінка заявки:** повна сума, «Deposit to start (50%)», «Balance — after you approve the finished painting, before we ship», позначки «✓ Received», «Payment terms» (відкриті до прийняття ціни), «By accepting, you agree…»; наступний крок після прийняття; коли робота готова — «Approve the finished painting» / «Ask for a change»; після погодження — «Balance due …»; «Paid in full». У кабінеті («Custom art») — стан оплати.

## 2026-12-02 — Шаблони відповідей: можна змінити назву будь-якого шаблону
- Налаштування → Шаблони: поле «Назва» тепер є в усіх шаблонах, не лише у своїх (до 40 символів). Назва листа видна у виборі листа на сторінці замовлення, назва чат-шаблону — на кнопці в чаті.
- «Де замовлення» і «Повернення» в чаті — кнопки, що самі вибирають текст за статусом; їх назва — частина до « · » у назві головного шаблону (напр. «Статус замовлення · у дорозі» → кнопка «Статус замовлення»). Під полем є підказка.
- Стандартна назва не зберігається в базі (лише змінена); якщо повернути стандартні назву й текст — шаблон стає стандартним.
- Файли: src/seller/admin/templates.js, inbox.js.

## 2026-12-02 — Розділ «Маркетинг»: святкова смуга й «Frequently bought together»
- **Панель → Аналіз і маркетинг → Маркетинг** (новий розділ, src/seller/admin/marketing.js; налаштування в `store_settings.mkt`).
  - **Святкова смуга:** вмикач; свято (англ.) і дата, швидкі кнопки Різдво / День закоханих / День матері / День батька (наступна дата рахується сама); за скільки днів показувати (типово 45); тексти з {date} і {holiday}; окремий текст «лише експрес» (якщо експрес увімкнено); текст після дедлайну або смуга зникає. Показано розрахунок останнього дня замовлення (відправка 2 робочі дні + доставка 5 / 2 робочі дні, до дня перед святом) і попередній перегляд. Тексти для покупців — лише англійською.
  - **Frequently bought together:** вмикач і скільки товарів пропонувати (1–3).
- **Сайт:** смуга під верхнім рядком (бежева; «лише експрес» — тепліша), посилання «Shipping details». На сторінці товару блок «Frequently bought together»: фото з «+», галочки, сума, «Add all N to cart»; спершу товари з тих самих замовлень, далі схожі з категорії; лише в наявності, без виробів на замовлення; товари з варіантами — «Choose options».
- **База (supabase/schema/27_fbt.sql):** `fbt_pairs()` — які товари купували разом за рік (лише id товарів, без даних покупців).
- Розрахунок дат (`holidayCut`, `holidayMsg`, `bizBack`, `mktCfg`) — у src/shared/core.js, спільний для сайту й панелі.

## 2026-12-02 — Чат по заявках на картини й ткацтво; заявки в кабінеті покупця
- **База (supabase/schema/26_art_chat.sql):** `chat_threads.art_request_id`, `customer_seen_at`; тема чату `art`. Розмова заявки — звичайна розмова чату з ключем = ключ заявки (тригер `chat_threads_art` сам прив'язує її до заявки, ім'я/email з заявки). Нові функції: `seller_art_chat` (панель відкриває/створює розмову), `art_chat_seen` (покупець прочитав), `my_art_requests` (заявки покупця: з акаунта або на підтверджений email акаунта, з кількістю нових повідомлень).
- **Сайт, сторінка заявки:** блок «Messages» — листування з магазином, фото/PDF, Enter — надіслати; оновлюється кожні ~12 с, звук на нову відповідь. Працює й для гостей за особистим посиланням. Кнопка «Chat with us» внизу → «Message us» (прокручує до блоку).
- **Сайт, кабінет:** вкладка «Custom art» (і в меню акаунта): номер, що замовлено, статус (Quote ready / In progress / Finished…), розмір, ціна, дата, «N new messages», кнопка Open. Червона крапка на кнопці акаунта, коли є нові повідомлення.
- **Панель:** у картці заявки кнопка «Чат» (виділена «Чат · нове», якщо покупець написав) — відкриває розмову в розділі «Чат». Там тема «Картина / ткацтво», номер заявки в списку й посилання «заявка ART-… →» у шапці розмови. Кнопка «Лист» лишається — щоб за потреби повідомити покупця про відповідь (автоматичні листи — після підключення домену).
- Файли: src/store/paint.js, account.js, auth.js, theme.css; src/seller/admin/art.js, inbox.js.

## 2026-12-02 — Адреса в замовленні: копіювання натисканням на рядок
- Прибрано значки копіювання справа в полях адреси. Тепер увесь рядок (Ім'я, Адреса, Місто, Штат, ZIP, Країна, Телефон) — кнопка: натискання копіює значення, рядок коротко підсвічується зеленим з написом «Скопійовано». Курсор над рядком — «копіювати».
- Файли: src/seller/admin/orders.js, core.js, src/seller/theme.css.

## 2026-12-02 — Картини й ткацтво: дошка заявок і календар робіт; перевірка товару перед публікацією
- **Заявки (Картини / Ткацтво):** перемикач «Список · Дошка · Календар».
  - **Дошка:** колонки Нова → Ціну надіслано → Погоджено → У роботі → Готово; картки (фото, номер, покупець, що й розмір, ціна, дата «до», червоне «Прострочено») перетягуються мишею або стрілками ‹ ›. Кожне перенесення питає підтвердження (покупець бачить новий статус); «Ціну надіслано» — лише якщо ціну вже вказано. «Готово» — за останні 45 днів.
  - **Календар:** роботи «Погоджено» й «У роботі» по тижнях (пн–нд, 10 тижнів наперед) за датою «Буде готова до» або датою покупця; окремо «Прострочено», «Пізніше», «Без дати»; пунктиром — ще не погоджені (ціну надіслано); кількість робіт на тиждень.
  - «Відкрити» з дошки/календаря показує саму заявку у списку (?id=…).
  - Новий файл src/seller/admin/artboard.js (додано в build.py).
- **Перевірка товару перед публікацією:** у редакторі вгорі праворуч блок «Перед публікацією: N зауважень» (фото менше 3, немає категорії, короткого/повного опису, переваг, розмірів у характеристиках, собівартості, ціна 0, залишок 0, варіанти без SKU) — оновлюється під час заповнення. Увімкнення «Показувати на сайті» (у редакторі, перемикачем у списку чи масово) з зауваженнями питає підтвердження. У списку товарів біля назви — позначка «N зауважень» з переліком при наведенні. Нічого не блокується.
- Файли: src/seller/admin/artboard.js, art.js, products.js, core.js, src/seller/theme.css, src/build.py.

## 2026-12-02 — Адреса доставки в замовленні розбита на поля
- У блоці «Покупець» адреса тепер рядками в порядку форми оформлення: Ім'я, Адреса, Кв./офіс (якщо є), Місто, Штат (з повною назвою, напр. FL · Florida), ZIP, Країна, Телефон — у кожного свій значок копіювання (зручно заповнювати форму постачальника). Кнопка «Уся адреса» копіює все одним текстом, ✎ — виправити.
- Виправлено: у скопійованій «усій адресі» тепер є рядок Apt/Suite (address2), раніше він губився.
- Список штатів США перенесено в спільний код (src/shared/core.js), щоб ним користувалась і панель.
- Файли: src/seller/admin/orders.js, src/seller/theme.css, src/shared/core.js, src/store/store.js.

## 2026-12-02 — Повноцінні варіанти товару (свій SKU, залишок, ціна, фото), автоматичні SKU, нові товари приховані
- **База (supabase/schema/25_product_variants.sql):** колонка `products.variants` (jsonb: `o` — вибір параметрів, `sku`, `stock`, `price?`, `img?`). Тригер `products_a_variants` чистить список і тримає `products.stock` = сума варіантів. Нові `private.stock_move` / `private.stock_left` — списання/повернення залишку конкретного варіанта. Оновлено `quote_order` (ціна, SKU і залишок — з вибраного варіанта), `prepare_order`, `order_status_change`, `seller_cancel_items`. Товари без варіантів працюють як раніше.
- **Сайт:** на сторінці товару й у швидкому перегляді вибір кольору/розміру змінює ціну, «In stock / Low stock / Sold out», номер Item і фото; варіанти без залишку закреслені. Кошик і оформлення беруть ціну, SKU й фото варіанта. «Купити знову» перевіряє, що варіант ще існує.
- **Панель, редактор товару:** галочка «Окремий SKU, залишок, ціна й фото для кожного варіанта» — таблиця всіх комбінацій параметрів; кнопка «Заповнити порожні SKU» (SKU товару + код значення, напр. CHV-201-SAG); залишок товару = сума. У списку товарів у таких товарів залишок — сума з позначкою «N вар.».
- **Панель, замовлення:** закупівля показує залишок саме варіанта; отримане часткове повернення повертає на склад потрібний варіант.
- **Excel:** нові колонки Parent SKU і Variant — рядки-варіанти під товаром (експорт так само). Порожній SKU — панель дає наступний вільний CHV-…, варіанту — SKU товару + код. Порожні клітинки варіанта — без змін; варіанти, яких немає у файлі, лишаються. Highlights тепер одразу після Short description.
- **Нові товари завжди приховані** (створені вручну й з Excel; колонка Active діє лише для наявних). У списку товарів новий фільтр «Не опубліковані».
- Фото за зовнішнім посиланням у редакторі мають мітку «не в сховищі».
- Шаблон Excel оновлено (CozyHouseVibe — шаблон товарів.xlsx).

## 2026-12-02 — Блок «Покупець» у замовленні (варіант B)
- Ініціали в колі, ім'я, під ним «акаунт/гість · N замовлень · $сума» (або «перше замовлення») — дані з seller_customers, без змін у базі; показується лише тим, кому доступний розділ «Покупці».
- Email і телефон — рядками зі значками, копіювання — маленький значок справа замість підкресленого «копіювати».
- Адреса — у світлій рамці без заливки, значки «копіювати» й «виправити» в куті замість двох великих кнопок; внизу посилання «Відкрити картку покупця →».
- Файли: src/seller/admin/orders.js, src/seller/theme.css.

## 2026-12-02 — Значки в меню «Дії» замовлення
- Біля кожної дії сірий контурний значок (вбудований SVG, без шрифтів): підтвердити — галочка, відправити — вантажівка, доставлено — коробка, дата — календар, затримка — годинник, повернення — стрілка назад, пакувальний лист — принтер; «Скасувати» — червоний хрестик.
- Файли: src/seller/admin/orders.js, src/seller/theme.css.

## 2026-12-02 — Блок «Доставка» у замовленні: прибрано дубль дати
- Прибрано окреме поле «Очікувана доставка» в блоці «Доставка» — воно дублювало дату з форми «Відправити» (і могло показувати іншу). Тепер у блоці лише текст: «Очікувана доставка: ~ср, 09.12 (орієнтовно — точну дату вкажете при відправці)» або точна дата після відправки.
- Дату задають у формі відправки, а змінюють через «Дії → Перенести / Уточнити дату доставки».
- Файл: src/seller/admin/orders.js.

## 2026-12-02 — Дії на сторінці замовлення: меню «Дії» з групами й підказками, підтвердження кожної дії
- Замість списку «Виберіть дію…» — кнопка «Дії ▾» з меню: «Наступний крок» (Підтвердити / Відправити / Доставлено), «Інше» (дата доставки, затримка, повернення, пакувальний лист), окремо внизу червоне «Скасувати замовлення». Під кожною дією — підказка, що станеться.
- Кожна дія спершу питає «точно?» у власному вікні. Для підтвердження, скасування й «Доставлено» вікно показує покупця, суму й товари. За замовчуванням вибрано «Ні, назад», кнопка «Так» активується через пів секунди (від випадкового Enter чи подвійного кліку). Закривається також кліком по фону та Esc.
- Файли: src/seller/admin/orders.js, core.js, purchase.js, src/seller/theme.css.

### 01.12.2026 — Нова сторінка товару
- Три колонки: фото з мініатюрами, факти, блок покупки (ціна один раз, економія, наявність, кількість і кнопка в рядку, доставка, повернення, оплата, «Save», «Ask a question»). Прилипаюча смуга розділів About / Details / Reviews / Delivery & returns з ціною й кнопкою. На телефоні ціна й «Add to cart» завжди внизу.
- Шкала оцінок — від 5 відгуків; без відгуків — один рядок.
- Кабінет: поле «Переваги» (до 5 рядків) у товарі, в Excel — колонка Highlights. База: `products.highlights` — міграція `product_highlights`, `supabase/schema/24_product_highlights.sql`.

### 01.12.2026 — Кабінет: «Повідомлення» як чат
- Папки «Усі», «Потрібна відповідь», «Відповіли», «Архів» → список із пошуком → повідомлення з відповіддю → замовлення покупця. «Усі» — без архіву. Нове стає прочитаним, коли його відкрили; кнопка «Відкрити лист» готує лист із вашим текстом і переносить повідомлення у «Відповіли». База не змінювалась.

### 01.12.2026 — Кабінет: кольори статусів замовлень
- Нове — жовто-помаранчеве, підтверджене — синє, відправлене — фіолетове (часткове — з пунктиром), доставлене — зелене, повернення — помаранчеве, скасоване — червоне. Ті самі кольори у фільтрах над списком. Мітки покупця на сайті не змінено.

### 01.12.2026 — Кабінет: скільки замовлень показувати на сторінці
- Під списком завжди є рядок: «Показувати 10 / 20 / 50 / 100», сторінки, «1–20 з 45». Вибір запам'ятовується на пристрої; при зміні кількості лишається те саме місце списку. Сторінка, якої вже немає, відкриває першу.

### 01.12.2026 — Перемикачі: сайт і кабінет
- Сайт: «In stock only» і «Send me photos and videos of the work» — маленькі округлі перемикачі 30×17.
- Кабінет, «На сайті» і «Хіт»: тонка смужка з круглим бігунком 30×16 замість 40×23, по центру рядка; зона натискання більша за сам перемикач.

### 01.12.2026 — Кабінет: пошук по центру шапки
- Рядок пошуку стоїть посередині вікна, а не біля логотипа (`src/seller/theme.css`).

### 01.12.2026 — Кабінет: пошук по всій панелі та картка покупця
- Рядок пошуку в шапці («/» або Cmd/Ctrl+K): замовлення (номер, ім'я, email, телефон, трек-номер), покупці, товари, заявки, чати, повідомлення, постачальники, розділи меню — лише те, що дозволено ролі.
- Розділ «Покупці»: картка покупця — замовлення, суми, контакти, що купує, повернення, заявки, відгуки, чати, повідомлення. Посилання на картку є й на сторінці замовлення.
- База: функція `seller_customer_ids` (лише для команди) — міграція `customer_card`, `supabase/schema/23_customer_card.sql`.

### 01.12.2026 — Звукові сповіщення: кабінет продавця і чат покупця
- Кабінет: звук на нове замовлення (окремий), чат, лист із форми, повернення, відгук, заявку на картину/ткацтво і згоду з ціною; лічильник у назві вкладки; спливаюче повідомлення браузера (за бажанням). Дзвіночок у шапці: звук, гучність, перевірка. Перевірка кожні 30 с, і коли вкладка у фоні (`src/seller/admin/notify.js`).
- Чат: зареєстрований покупець чує звук на кожну відповідь магазину, гість — коли чат згорнуто або вкладка не на екрані; вимикач у шапці чату, лічильник у назві вкладки.
- Звуки створює браузер, файлів немає (`Beep`, `TabCount` у `src/shared/core.js`). База не змінювалась.

### 01.12.2026 — Виправлено: ціна й кнопка в картках на одній лінії
- Зірки тепер під ціною, тому відгук або довга назва не зсуває кнопку «додати в кошик» в одній із карток.

### 01.12.2026 — Головна: знову всі плитки категорій
- У «Shop by category» показуються всі категорії, і порожні теж. Порожні сховано лише у фільтрах і внизу сайту.

### 01.12.2026 — Кабінет: більший шрифт у замовленнях
- Список і сторінка замовлення: текст приблизно на 1,5 px більший (номери й суми 15,5 замість 14, дати 14 замість 12, позначки оплати 12,5 замість 10,5).

### 01.12.2026 — Вужча кнопка чату
- Кнопка чату 60×64: іконка, під нею «Chat» (було 134×44 «Chat with us»); на телефоні 56×60.

### 01.12.2026 — Фото у спливаючому вікні, однакові ціни й назви
- Фото в чаті, поверненнях, заявках на картини й ткацтво (сайт і кабінет продавця) відкриваються поверх сторінки: стрілки, Esc, клік поруч, гортання пальцем. Cmd/Ctrl+клік — нова вкладка; PDF — як раніше.
- Збільшене фото товару теж закривається кліком по тлу.
- Ціни всюди жирні темні (і зі знижкою), назви товарів одного стилю; копійки завжди двома цифрами ($111.60).

### 01.12.2026 — Пошук: список «All» напівпрозорий
- Крізь список видно розмите тло, як у системному меню; там, де браузер цього не вміє або прозорість вимкнено в системі, — білий.

### 01.12.2026 — Пошук: меню категорій у колишньому вигляді
- Список «All» знову виглядає як раніше (компактний, без ліній, галочка біля вибраного, синє наведення), лише категорії жирні.
- Меню над банером і список «All» знову показують усі категорії й підкатегорії; порожні сховано лише у плитках головної, фільтрах і внизу сайту.

### 01.12.2026 — Пошук: меню категорій із підкатегоріями
- Замість системного списку — власне меню: категорії жирні, розділені лініями, підкатегорії з відступом і світліші; вибране — бежеве. Працює з клавіатури. У фільтрах підкатегорії теж світліші й з відступом.

### 01.12.2026 — Магазин: менше шаблонності, порожні розділи сховано
- Категорії без активних товарів не показуються в меню, на головній, у пошуку, фільтрах і внизу; з'являються самі, щойно додасте товар. Handmade & Custom Art веде на сторінки картин і ткацтва, а не на «Nothing found».
- Вхід без іконки й тіні, номери розділів без кружечків, FAQ і «How we work» без рамок, прямі кути у фільтрів, білі заголовки сторінок, менша кнопка чату, світліше головне фото, вужчий список «All» у пошуку.

### 01.12.2026 — Магазин: бежевий замість коричневого
- Коричневі заливки (пошук, «Buy now», знижки, лічильники, попередження, сторінки картин і ткацтва) — бежевий #E4D8C5 з темним текстом; дрібний текст, обводки й наведення — зелений. Кабінет продавця, помилки (червоні) та зірки не змінено. Стилі — `src/store/theme.css`.

### 01.12.2026 — Головна: блок переваг з іконками
- Замість рядка тексту — панель за макетом: іконка, заголовок, пояснення (Fast dispatch, Secure checkout, Easy returns, Customer care). Кількість днів повернення береться з налаштувань (`returnDays`).

### 01.12.2026 — My orders: новий статус з’являється сам
- Після підтвердження покупець бачить «Preparing» без оновлення сторінки: статуси перевіряються при поверненні у вікно й кожні 30 секунд (не під час заповнення форми). Поточний крок у відстеженні зафарбовано.

### 01.12.2026 — Кабінет: статуси в списку замовлень
- Статус — окрема колонка зліва від номера, залита мітка замість тонкої рамки; кольоровий край рядка, підфарбування рядків і легенду прибрано.
- Позначки «Затримка», «Минула», «Сьогодні», «Немає дати» — словами біля дати доставки (після прибирання емодзі лишався порожній кружечок); кнопка затримки знову з підписом.

### 01.12.2026 — Магазин: трохи товстіший шрифт
- Основний текст 450 замість 400, заголовки й назви товарів 600 замість 500, сірі підписи темніші (`src/store/theme.css`).

### 01.12.2026 — Кабінет продавця: строгий вигляд
- Окремий файл стилів кабінету `src/seller/theme.css` (магазин не змінюється): темна шапка, сірий фон, один шрифт, менші заокруглення, спокійніші кнопки, таблиці й мітки.
- Емодзі прибрано; у меню — лінійні іконки. Повідомлення про помилки — на червоному фоні (`toast`).
- Відступи між кнопками, меню кабінету вище біля шапки. Функції не змінено.

### 01.12.2026 — Ціна доставки: усюди $15
- На сторінці доставки було $12, а в оформленні замовлення $15. Виправлено текст у базі (Supabase, `store_settings.deliveryText`) і значення за замовчуванням у коді.

### 01.12.2026 — Оформлення магазину: менше шаблонності
- Окремий файл стилів магазину `src/store/theme.css` (кабінет продавця не змінюється): шрифти Bitter і Source Sans 3 (з jsDelivr), білий фон, менші заокруглення, картки без рамок і підстрибування, назви категорій під фото, переваги одним рядком.
- Прибрано надписи над заголовками, порожні зірки «(0)», емодзі в текстах магазину, «Quick view» на телефоні; на головній товари по 4 або 2 в ряд.
- «Bestsellers» → «Our picks»; простіші підписи на сторінці «Our story».
- Змінено в базі (Supabase): `store_settings` — тексти банера й «Our story»; `products.category_id` — кружка, ваза, плед, подушка, свічка → Home & Kitchen, кошик → Organisation, вазон → Garden & Outdoor.

### 30.11.2026 — Ткацтво на замовлення
- Сайт `#/handwoven` (категорія Handwoven Decor): портфоліо, вибір виробу й розміру, візерунок і кольори з живим переглядом тканини, історія, звіти, заявка (фото необов'язкові), сторінка заявки WVN-….
- Кабінет «🧵 Ткацтво»: заявки, портфоліо, сторінка і ціни (вироби, розміри, кольори пряжі). Картини й ткацтво — спільний модуль.
- 12 зразків, намальованих програмою (`art/weave-*.jpg`), з приміткою біля галереї; цін немає — «Individual quote».
- База: `art_works.kind`, `art_requests.kind/item/details`, номери WVN; edge function `art-files` (міграція `weaving_page`). Змінено в базі: `art_works`, `store_settings.weave`.

### 30.11.2026 — Картини: сторінку відкрито зі зразками
- Портфоліо: 12 намальованих програмою зразків (`art/sample-*.jpg`, таблиця `art_works`), порівняння фото й картини, етапи роботи. Ціни й терміни за 7 розмірами з макета; більше 24×36 — індивідуально. Змінено в базі (Supabase): `art_works`, `store_settings.art`.
- Примітка біля галереї (що це зразки) — поле в «Картини → Сторінка і ціни».

### 30.11.2026 — Картини на замовлення: сторінка, портфоліо, заявки
- Сайт `#/paintings`: картини в рамах, порівняння фото й картини, портфоліо-плитка з історіями та етапами, історія художника, ціна за розміром (великі — «Individual quote»), термін, заявка з фото. Сторінка закрита, доки її не ввімкнуть у кабінеті; перегляд `#/paintings?preview=1`.
- Сторінка заявки за таємним посиланням: статус, ціна («Accept the price» / «Decline»), фото- і відеозвіти.
- Кабінет «🎨 Картини»: заявки (ціна, дата, статус, звіти, лист), портфоліо, «Сторінка і ціни» (лише власник). Лічильник нових і погоджених; Telegram про нову заявку й відповідь покупця.
- База: `art_works`, `art_requests`, `art_updates`, приватне сховище `art-media`, функції `art_request_submit/view/answer` (міграція `custom_paintings`), edge function `art-files`. Покупці не мають доступу до таблиць; внутрішні нотатки не віддаються.

### 30.11.2026 — Повернення: 14 днів від доставки
- Строк повернення 14 днів від доставки замість 30: налаштування `returnDays` (його перевіряє й сервер), верхній рядок сайту, Return policy, FAQ, Shipping & payment, Our story, тексти за замовчуванням. Змінено також у базі (Supabase, `store_settings`).

### 30.11.2026 — Дата доставки за трек-номером (без сервісу)
- Відправлення: перевізник (USPS, UPS, FedEx, DHL) визначається за трек-номером, дата доставки рахується сама — робочі дні без вихідних і свят США, з урахуванням служби, якщо вона є в номері (UPS, USPS). Дату можна змінити вручну; посилання «Подивитися дату в перевізника».
- Відправлене замовлення: «📅 Уточнити дату доставки» — без позначки «Delayed».
- Список замовлень: фільтр «🔎 Перевірити сьогодні» з кнопками: перевізник, «Доставлено», «Нова дата».
- Покупець бачить «Estimated delivery …» замість «Arriving …».
- Листи: для однієї посилки береться актуальна дата замовлення.

### 30.11.2026 — Templates page: text color (авто)
- Змінені файли: `index.html`, `seller/index.html`, `src/seller/admin/templates.js`
- Коміт: [4d545e4](https://github.com/sashaantonyuk2-pixel/cozy-house/commit/4d545e4186107ed181b9b1ee2343559c893eaa81)

### 30.11.2026 — Захист від старої вкладки та шаблони відповідей
- Налаштування зберігаються по одному полю (`seller_save_settings`): стара вкладка більше не повертає старі тексти. Якщо те саме поле вже змінили в іншій вкладці — кабінет питає, що лишити. Прямий запис у `store_settings` із браузера закрито.
- Категорії й дані постачальника товару теж зберігаються лише зміненими полями; зміни, зроблені під час збереження, не губляться.
- Кабінет підказує «Кабінет оновлено», якщо вкладка відкрита зі старою версією.
- «Налаштування → Шаблони» (власник і менеджер): редагування текстів для чату й листів по замовленню, підстановки даних замовлення, приклад, повернення стандартного тексту, власні шаблони. Таблиця `reply_templates` доступна лише команді. У чаті дані замовлення підставляються тільки для підтвердженого замовлення.
- Міграції `settings_merge_and_templates`, `settings_no_direct_update`.

### 30.11.2026 — FAQ: оформлення
- `#/faq`: пошук по питаннях, 4 теми (замовлення, доставка, повернення, товари), питання розгортаються, блок «Still have a question?» з чатом; дані FAQPage для Google. 13 питань; тексти з посиланнями на сторінки сайту.
- Редактор FAQ: «# Розділ», «## Питання», посилання [текст](#/сторінка).

### 30.11.2026 — Сторінка FAQ (чернетка)
- Нова сторінка `#/faq` з 9 питаннями за чинними правилами магазину, посилання у футері (Help). Текст редагується в «Налаштування → Сторінка FAQ» (`faqText`). Оформлення — пізніше.

### 30.11.2026 — Меню сайту: без Home на комп’ютері
- Пункт «Home» прибрано з меню на комп’ютері (на головну веде логотип); на телефоні лишився.

### 30.11.2026 — Меню сайту: «More» для категорій, що не влізли
- На комп’ютері меню завжди в один рядок; категорії, які не вміщаються, збираються під «More ▾» разом із підкатегоріями (раніше обрізались або переносились на другий рядок). Перераховується при зміні ширини вікна. На телефоні — повний список, як було.

### 30.11.2026 — Підкатегорії світильників
- Supabase `categories`: «Lighting» у Home & Kitchen та «Outdoor Lighting» у Garden & Outdoor (без фото, без товарів).

### 30.11.2026 — Термін виготовлення (made to order)
- Картка товару: «Виготовляється на замовлення» і термін (тижні або робочі дні); Excel: Make days min / max.
- Сайт: «Made to order · ships in 2–3 weeks» на сторінці товару, у швидкому перегляді, каталозі, кошику й оформленні; у замовленні покупця й «Track your order». Для Google — MadeToOrder.
- Кабінет: «Відправити до», орієнтовна доставка й тексти листів рахуються за найдовшим терміном невідправлених товарів; біля товару позначка «на замовлення». Термін фіксується в замовленні на момент покупки.
- Supabase: `products.lead_min / lead_max`, `quote_order` (item.lead), `track_order`; міграція `product_make_time`. Налаштування `deliveryText`: додано речення про вироби на замовлення.

### 30.11.2026 — Нова категорія «Handmade & Custom Art»
- Supabase `categories`: «Handmade & Custom Art» з підкатегоріями «Custom Paintings» і «Handwoven Decor» (без фото, у кінці списку).

### 30.11.2026 — Бренд товару
- Картка товару в кабінеті: поле «Бренд» (з підказками) і «Показувати бренд на сайті». Excel: колонки Brand і Show brand.
- Сайт: «Brand: …» над назвою товару (натискання — товари цього бренду), рядок у характеристиках, пошук за брендом, дані для Google.
- Прихований бренд на сайт і в публічні дані не потрапляє: зберігається лише в `product_suppliers.brand` (власник і менеджер), а `products.brand` заповнюється тільки для показаного. Міграція `product_brand`.

### 30.11.2026 — Внутрішні примітки замовлень закрито від покупців
- Перевірено від імені покупця й гостя: витрати, прибуток, посилання на закупівлю, постачальники й закупівельні ціни недоступні.
- Нова таблиця `order_notes` (лише команда): коментар до повернення, примітка до повернення коштів і службові нотатки переносяться туди автоматично тригером `orders_notes_move`; у замовленні лишаються тільки категорія причини та ID платежу. 2 наявні записи перенесено. У кабінеті примітки показуються на сторінці замовлення. `supabase/schema/19_order_notes.sql`.

### 30.11.2026 — Кілька посилань на закупівлю товару
- Картка товару (блок «Постачальник») і замовлення («Товари і закупівля»): до 10 посилань на товар, кожне з назвою (необов’язково) і кнопкою «Купити ↗». Перше — основне (воно ж у Excel). У замовленні підставляються посилання з картки; «Запам’ятати в картці товару» зберігає весь список.
- Supabase: `product_suppliers.links`, `order_purchases.links`, перевірка `private.links_ok` (`18_order_purchases.sql`).

### 30.11.2026 — Шлях замовлення: Shipped із галочкою
- На сторінці замовлення покупця і «Track your order» крок «Shipped» після відправлення позначено галочкою (раніше порожнє коло виглядало як невиконаний крок). Так само «Order received» для нового. «Preparing» і «Partially shipped» лишаються без галочки, поки тривають.

### 30.11.2026 — Кабінет покупця: Shipped і Delayed разом
- Відправлене із затримкою замовлення в «My orders» показує обидві мітки: «Shipped» і «Delayed» (раніше лише «Delayed»).

### 30.11.2026 — Кабінет покупця: зрозуміліші статуси
- Pending → «Order received», Unshipped → «Preparing», відправлене із затримкою → «Delayed» (раніше «Shipped»); підписи простішою мовою, у скасованого оплаченого — «Refund within 5 business days», у доставленого — «Delivered <дата>». Шлях: Order received → Preparing → Shipped → Delivered. Статуси в кабінеті продавця не змінились.

### 30.11.2026 — Кабінет покупця: Pending до підтвердження
- Нове замовлення покупець бачить як «Pending — Order received, we’ll confirm it shortly»; після підтвердження продавцем — «Unshipped». Раніше (з 27.11) обидва показувались як «Unshipped», і підтвердження нічого не змінювало. Про оплату в Pending нічого не написано.
- «My orders» оновлюється сам, коли покупець повертається на вкладку (якщо не відкрита форма повернення чи скасування).

### 30.11.2026 — Сторінка замовлення: постачальник, посилання на закупівлю, нове розташування
- «Товари і закупівля»: біля кожного товару — постачальник (з картки товару або вибрати, зокрема «＋ Новий постачальник»), посилання на закупівлю, «Купити ↗», позначка «✓ Закуплено» з датою. Зміни — кнопкою «Зберегти»; «Запам’ятати в картці товару» оновлює й товар. Бачать власник і менеджер, склад — ні (і на сервері).
- Шапка замовлення: номер, статус, оплата, термін відправлення, «Написати», «Виберіть дію…» і шлях Нове → Підтверджене → Закупівля N з M → Відправлене → Доставлене.
- Розташування: ліворуч товари, доставка, витрати, історія; праворуч покупець, сума, оплата. «Витрати і прибуток» та «Історія» згортаються, підсумок прибутку видно одразу. Галочки скасування товарів — після «Скасувати товар, якого немає». Блок «Лист покупцю» прибрано (шаблони — у «Написати»).
- Supabase: таблиця `order_purchases` (`supabase/schema/18_order_purchases.sql`).

### 30.11.2026 — Повернення: причини «Wrong item received» і «Changed my mind»
- Форма повернення (акаунт і «Track your order»): нові причини «Wrong item received» (безкоштовна етикетка) і «Changed my mind» (доставку платить покупець). Кабінет: ті самі причини в заявках, у формі «Оформити повернення», у Telegram-сповіщенні; лист про схвалення враховує «не той товар».
- Сервер: скасовані штуки більше не можна вказати в заявці на повернення.
- Виправлено: повернення всіх нескасованих товарів тепер вважається повним (статус замовлення, повернення початкової доставки).
- Supabase: міграція `return_reasons_wrong_item_changed_mind` (`08_returns.sql`).

### 30.11.2026 — Сторінка повернень: нова політика (30 днів)
- `#/returns`: нове оформлення — ключові умови картками, кнопки «Start a return» і «Track your order», зміст збоку, нумеровані розділи, дві картки «хто платить за доставку».
- Новий текст політики від власника (30 днів, безкоштовна етикетка при нашій вині, фото/відео, restocking fee до 50%, розгляд 48 годин, повернення коштів 2 робочі дні, обмін). Зі старої політики збережено те, чого в новій немає: повернення початкової доставки при нашій вині, sales tax у сумі повернення, пошкодження в дорозі — повідомити за 48 годин, що не приймаємо (запалені свічки, final sale), як оформити (акаунт / гість), скасування до відправлення.
- Узгоджено з новою політикою: `returnDays` 14 → 30 (діє і на вже доставлені замовлення), верхня смуга, «Shipping & payment», «Our story», переваги на головній; розгляд заявки — 48 годин; у листі про схвалення — повернення коштів протягом 2 робочих днів.
- Налаштування (Supabase `store_settings`): `returnsText`, `returnDays`, `promo`, `deliveryText`, `aboutValues`, `aboutStory`. Текст далі редагується в «Налаштування → Юридичні сторінки».

### 30.11.2026 — Чат у кабінеті: папки, розмови, замовлення покупця
- «Чат»: лічильники (потрібна відповідь, відкриті, закрито за 30 днів) і чотири колонки — папки «Усі / Потрібна відповідь / Відповіли / Закриті», список розмов, переписка, замовлення покупця. «Потрібна відповідь» — коли останнім писав покупець; нове повідомлення відкриває закриту розмову.
- Список: ім’я, дата, початок повідомлення, номер замовлення, статус, тема; пошук за іменем, email, номером і фільтр за темою (у межах 300 останніх розмов).
- Переписка: тема розмови, закрити / відкрити знову, шаблони англійською (де замовлення, затримка, повернення, вітання), фото й PDF. Чернетка відповіді не губиться, коли приходить нове повідомлення.
- Замовлення: товари, статус, сума, дати, трекінг, вибір із кількох замовлень, перехід до замовлення й дія за статусом; ручна прив’язка за номером. Замовлення з акаунта — підтверджені; знайдені за email із чату або прив’язані вручну — з попередженням, шаблони не підставляють їхній номер і трекінг.
- На вузькому екрані замовлення відкривається кнопкою, на телефоні — список і переписка окремо.
- Supabase: `chat_threads.topic`, `order_id`, `closed_at` (тригер `chat_threads_closed`). Записано в `supabase/schema/17_chat_inbox.sql`.

### 30.11.2026 — Витрати: список замовлень
- «Аналітика → Витрати»: перемикач «Загальні витрати | По замовленнях».
- «По замовленнях»: список замовлень за період (найновіші зверху, по 20, без скасованих) — виручка, закупівля, доставка, інше, прибуток. Пошук за номером, ім’ям, email; фільтр «⚠ Не всі витрати» з лічильником; «Заповнити закупівлю з карток».
- Натискання на замовлення розгортає форму витрат прямо в списку; після збереження рядок і лічильник оновлюються. При закритті незбережених змін кабінет перепитує.
- Виправлено: сторінка «Витрати» на телефоні виходила за ширину екрана.

### 30.11.2026 — Витрати і прибуток
- «Аналітика» → вкладки «Відвідування | Прибуток | Витрати» (останні дві бачить лише власник; період — той самий перемикач).
- «Прибуток»: виручка, усі витрати, чистий прибуток, маржа, порівняння з попереднім періодом, розрахунок по рядках, «Куди йдуть гроші», попередження про замовлення без витрат зі списком і кнопкою «Заповнити порожню закупівлю з карток товарів», експорт в Excel.
- «Витрати»: загальні витрати (дата, стаття, опис, сума), щомісячні з кнопкою «Зупинити», видалення, редактор статей, ставки для нових замовлень (комісія оплати, упаковка).
- Сторінка замовлення → блок «Витрати і прибуток» (власник): закупівля за одиницю, доставка кожної посилки, комісія, упаковка, інші витрати; сума й прибуток рахуються одразу, зберігаються кнопкою. У формі відправлення — поле «Ваші витрати на доставку».
- Закупівельна ціна фіксується в замовленні в момент покупки. Правила: sales tax не дохід; скасовані не дають виручки; повернення коштів віднімаються; закупівля повернених товарів не рахується; усе за датою замовлення.
- Supabase: таблиці `order_costs`, `expenses`, `finance_settings` (лише власник), тригер `orders_costs_init`, функції `finance_report`, `costs_fill_missing`, `order_cost_ship`. Записано в `supabase/schema/16_finance.sql`.

### 30.11.2026 — Налаштування магазину: менеджеру закрито на сервері
- Supabase: тригер `settings_owner_guard`. Менеджер може змінювати лише характеристики товарів (`filters`) і SEO головної (`seoTitle`, `seoDescription`); інші налаштування (ціни доставки, податки, контакти, банер, оплата, тексти) для нього лишаються без змін, навіть в обхід кабінету. Власник змінює все, склад — нічого. Записано в `supabase/schema/14_team.sql`.

### 30.11.2026 — Список замовлень: сортування прибрано
- У списку замовлень кабінету продавця прибрано вибір «Сортування». Замовлення завжди йдуть за датою: найновіші зверху. Старі посилання з `sort=` просто ігнорують цей параметр.
- Виправлено: на вузькому вікні таблиця замовлень не прокручувалась убік, і праві колонки («Статус», «Дата доставки») були обрізані (помилка від 27.11, коли додавалась рамка).

### 28.11.2026 — Список замовлень: причина повернення — у розгорнутому рядку
- Причину повернення («↩ Бракований товар» тощо) прибрано з колонки «Статус» — колонка стала вужчою, «Дата доставки» зсунулась лівіше.
- Причина й дата повернення тепер показуються в розгорнутому рядку (▸) окремим блоком «Повернення».

### 28.11.2026 — Замовлення: «Відправити до» — 2 робочі дні від покупки
- Кабінет продавця: колонку «Підтвердити до» замінено на «Відправити до». Дата рахується автоматично — 2 робочі дні від моменту покупки (час США, схід; вихідні не враховуються), як обіцяно на сайті «Ships within 1–2 business days».
- Поки замовлення не відправлене (нове або підтверджене), дата жирна й червона на рожевому тлі, з позначкою «· сьогодні» або «· прострочено». Після відправлення — сірим «✓ дата відправлення».
- Те саме на сторінці замовлення: у панелі дій «📦 Відправити до …» і в блоці «Доставка».

### 28.11.2026 — Чат: фото й PDF
- Чат на сайті («Chat with us»): кнопка 📎 — можна прикріпити до 5 фото або PDF до повідомлення (також вставити зображення з буфера, Ctrl/Cmd+V). Перед надсиланням видно мініатюри з «×». Можна надіслати лише фото без тексту. Великі фото з телефона автоматично зменшуються (до 1600 px, JPEG), ліміт 10 МБ на файл.
- Фото показуються в чаті мініатюрами (клік — відкрити повністю), PDF — посиланням.
- Кабінет продавця → «Чат»: видно фото й PDF покупця; продавець теж може надсилати фото/PDF (📎 біля поля відповіді). У списку розмов — «📎 Фото / файл», у Telegram-сповіщенні — «📎 Файлів: N».
- Безпека: файли в закритому сховищі `chat-media`. Покупець без акаунта завантажує й бачить лише файли своєї розмови — через нову функцію `chat-files` (тимчасові посилання на 1 годину). Обмеження: лише фото й PDF, 15 завантажень за 10 хвилин.
- Supabase: `chat_messages.files`, оновлені `chat_send` / `chat_fetch`, перевірка файлів `private.chat_files_ok`, функція `chat-files`. Записано в `supabase/schema/15_chat_files.sql` і `supabase/functions/chat-files`.

### 27.11.2026 — Налаштування кабінету: згорнуті розділи
- «Налаштування → Магазин»: усі розділи (Telegram, онлайн-оплата, Магазин, банер головної, Контакти, Доставка й податок, Замовлення, «Shipping & payment», «Our story», юридичні сторінки) тепер згорнуті в рядки з коротким підсумком поточних значень (напр. «Standard $12 · Express вимкнено · податок: 51 штат · повернення 14 дн.», статус Telegram і Stripe).
- Розділ розгортається кліком; угорі — швидкі посилання на кожен розділ (відкривають і прокручують до нього) і кнопка «Розгорнути все / Згорнути все». Кнопка «Зберегти налаштування» зберігає всі розділи, навіть згорнуті.

### 27.11.2026 — «Команда» перенесено в «Налаштування → Користувачі»
- У розділі «Налаштування» вгорі вкладки «🏪 Магазин | 👤 Користувачі». Вкладка «Користувачі» — колишня «Команда» (запрошення, учасники, ролі), без змін у роботі.
- Пункт «Команда» прибрано з меню. Старе посилання `#/admin/team` відкриває «Налаштування → Користувачі».

### 27.11.2026 — Schema note: fix file reference (авто)
- Змінені файли: `supabase/schema/14_team.sql`
- Коміт: [f8d3de1](https://github.com/sashaantonyuk2-pixel/cozy-house/commit/f8d3de1aef2f6be96ac7bf748a3f81ea1fa69fe1)

### 27.11.2026 — Seller Central: користувачі (розділ «Команда») і ролі
- Новий розділ «Система → 🔑 Команда» (лише для власника): запросити користувача за email з роллю, список учасників (роль, коли додано, останній вхід), зміна ролі, «Забрати доступ», активні запрошення (скопіювати посилання, скасувати).
- Запрошення — одноразове посилання (діє 7 днів) з кнопками «Скопіювати» і «Надіслати листом» (готовий лист англійською з інструкцією). Людина входить у кабінет тим самим email (якщо акаунта немає — спершу «Create account» на сайті й підтверджує email), відкриває посилання й налаштовує код 2FA. На екрані входу з посиланням — підказка, що робити.
- Ролі: Власник — усе; Менеджер — замовлення, повернення, чат, повідомлення, відгуки, товари, категорії, постачальники, аналітика, покупці, SEO, журнал (без налаштувань магазину, резервних копій, команди й грошей); Склад — лише «Замовлення» і «Повернення». Меню й сторінки показуються за роллю, недоступні розділи — «Немає доступу».
- Гроші (позначка оплати, повернення коштів, Stripe-повернення) і Telegram-сповіщення — лише власник; для інших у замовленні блок «Оплата» лише для перегляду.
- Supabase: `admins.role`, таблиця `team_invites`, функції `team_list / team_invite / team_cancel_invite / team_set_role / team_remove / team_join`, `private.admin_role / is_owner / can_catalog`; правила доступу до товарів, категорій, налаштувань, постачальників, фото і відгуків — лише власник і менеджер; тригер `orders_money_guard` (гроші — лише власник). Дії з командою пишуться в журнал. Заодно в API-ролей забрано зайві права TRUNCATE/TRIGGER/REFERENCES на таблиці. Записано в `supabase/schema/14_team.sql`.

### 27.11.2026 — Список замовлень: вирівнювання колонок, «Підтвердити до» біля дати
- Колонку «Підтвердити до» перенесено праворуч від «Дата» (замовлення).
- Колонки вирівняно: «Товари» займає все вільне місце (довгі назви обрізаються «…»), решта колонок — по ширині вмісту, тож праворуч більше немає великих порожніх проміжків.

### 27.11.2026 — Прибрано «Очікує оплати» з кабінету продавця і сайту
- Кабінет продавця: у списку замовлень більше немає мітки «Не оплачено» і фільтра «💳 Не оплачені» (мітка «Оплачено»/«Кошти повернено» лишилась). На сторінці замовлення в «Оплаті» для неоплачених — лише тимчасове посилання «✓ Позначити оплаченим вручну». Прибрано шаблони листа «Посилання на оплату». Дашборд: прибрано рядок і нагадування «Очікує оплати».
- Сайт (кабінет покупця, сторінка замовлення, «Track your order», рахунок): прибрано «Awaiting payment», «Payment is being verified», «Balance due» і примітку про посилання на оплату для неоплачених. Нове замовлення показується як «Unshipped — We’re preparing your order», перший крок трекера — «Ordered».

### 27.11.2026 — Замовлення: оплата лише для інформації, повернення коштів — повне або часткове; лінії в списку
- Сторінка замовлення → «Оплата»: прибрано форму зміни статусу/способу/суми оплати й лист «Посилання на оплату» (згодом замовлення створюватимуться лише після оплати). Лишилась інформація: оплачено, сума, спосіб, дата, ID платежу, повернено. Для неоплачених — тимчасове посилання «Позначити оплаченим вручну», поки не підключено оплату на сайті.
- Повернення коштів активне лише коли треба: при оформленні повернення товару («Виберіть дію…» → «↩ Оформити повернення») — вибір «Повне», «Часткове» (сума) або «Без повернення коштів зараз»; після цього в «Оплаті» можна повернути залишок. Також для оплаченого скасованого замовлення і коли скасовано частину товарів (підставляється різниця). Для оплат через Stripe кошти повертаються на картку.
- Список замовлень: чіткі сірі лінії між замовленнями, сильніша лінія під заголовком, рамка навколо таблиці.

### 27.11.2026 — Замовлення: «Виберіть дію…» перенесено на сторінку замовлення
- Зі списку замовлень прибрано колонку з випадаючим списком дій і вбудовані форми відправлення/затримки/повернення. Список — лише для перегляду: ▸ розгортає деталі, номер відкриває замовлення.
- На сторінці замовлення в панелі під заголовком — «Виберіть дію…» з діями за статусом (з підтвердженням): нове — підтвердити, перенести дату доставки, скасувати; підтверджене — відправити, перенести дату, скасувати; відправлене — доставлено, перенести дату (затримка), повернення; доставлене — повернення. Також «🖨 Пакувальний лист». Форма відправлення/повернення відкривається в блоці «Доставка» з прокруткою до неї.
- Дубльовані кнопки дій унизу блоку «Доставка» прибрано.

### 27.11.2026 — Меню кабінету: лічильники для чату, повідомлень, повернень
- Лічильники біля «Чат» (непрочитані чати), «Повідомлення» (нові з форми), «Повернення» (нові заявки) і «Відгуки» (на перевірці) тепер того ж помаранчевого стилю, що й біля «Замовлення» та «Товари», з підказкою при наведенні. Коли нічого нового — лічильник прихований.
- Усі лічильники меню оновлюються самі щохвилини (і коли повертаєтесь на вкладку), без перезавантаження сторінки.

### 27.11.2026 — Замовлення: панель дій на сторінці, «Підтвердити до», лічильник нових
- Сторінка замовлення в кабінеті продавця: під заголовком — панель дій. Для нового замовлення: «⏳ Підтвердіть до …» (червоним, якщо прострочено), орієнтовна дата доставки, кнопки «✓ Підтвердити замовлення», «📅 Перенести дату доставки», «✕ Скасувати». Для підтвердженого — «📦 Відправити» і перенесення дати; для відправленого — «✓ Доставлено» і «⏰ Перенести дату доставки» (форма затримки з причиною).
- «📅 Перенести дату доставки» для нових і підтверджених — дата з підтвердженням, покупець бачить нову дату в «My orders» і на «Track your order».
- Список замовлень: нова колонка «Підтвердити до» — дата для нових замовлень (червоним — прострочено, жовтим — сьогодні), для підтверджених ✓. Колонка «Дата доставки» тепер показує лише дату доставки.
- Меню кабінету: біля «Замовлення» — помаранчевий лічильник нових непідтверджених замовлень (як біля «Товари»), оновлюється після підтвердження чи скасування.

### 27.11.2026 — Замовлення з кількома товарами: скасування товарів і окремі посилки
- Кабінет продавця → сторінка замовлення → «Товари»: у нових і підтверджених замовленнях біля кожного ще не відправленого товару — галочка (і кількість, якщо штук кілька), видно залишок на складі. «✕ Скасувати вибрані» з причиною (Немає в наявності / Пошкоджено на складі / Знято з продажу — покупець бачить англійською) і підтвердженням: товар повертається на склад, сума замовлення, податок і разом перераховуються. Скасовані рядки закреслені з позначкою «✕ Скасовано N шт.». Якщо скасовано все — замовлення скасовується повністю.
- Якщо замовлення вже оплачене, у блоці «Оплата» з’являється нагадування повернути різницю, а форма «↩ Повернути кошти» підставляє саме цю суму. Після скасування кабінет пропонує відкрити лист покупцю (новий шаблон «Скасовані товари»).
- Відправлення: «Усе однією посилкою» або «Кілька посилок — вибрати товари» (товари й кількість у цій посилці), у кожної посилки своя служба, трек-номер і дата доставки (для USPS/UPS/FedEx/DHL трек обов’язковий). Поки поїхала лише частина — статус «Частково відправлене» (фіолетовий), у дії «📦 Відправити решту», у блоці «Доставка» список посилок і «Залишилось відправити». Коли їде остання посилка — «Відправлене», дата доставки = найпізніша з посилок.
- Скасувати все замовлення, коли частина вже відправлена, не можна (ні продавцю, ні покупцю) — лише решту товарів.
- Пакувальний лист для частково відправленого замовлення містить лише те, що ще треба відправити. Шаблон листа «Відправлено» перелічує всі посилки з трек-номерами.
- Сайт: у «My orders», на сторінці замовлення та «Track your order» скасовані товари позначені «✕ Cancelled · out of stock», статус «Partially shipped», окремий блок для кожної посилки (Package 1, 2…) з товарами, службою, трек-номером і кнопкою «Track package ↗». У рахунку (Invoice) — лише фактичні товари й кількість. Повернення можна оформити тільки на нескасовані товари.
- Supabase: колонка `orders.shipments`, функції `seller_cancel_items` і `seller_ship_package` (лише адмін), `track_order` віддає посилки й скасовані кількості, рух складу враховує скасовані штуки, повне скасування після відправки посилки блокується. Записано в `supabase/schema/04_orders.sql`.

### 27.11.2026 — Замовлення: розгортання рядка стрілкою на початку
- На початку кожного рядка списку замовлень — кнопка-стрілка ▸: розгортає під рядком панель на всю ширину таблиці (покупець: телефон, email, спосіб доставки, адреса, оплата, служба доставки й трек-номер із посиланням, коментар; товари з SKU, кількістю й сумою; «Відкрити замовлення →»), повторне натискання згортає. Ім’я покупця в рядку — звичайним текстом (стрілку біля імені прибрано).

### 27.11.2026 — Замовлення: колонка «Дата доставки»
- Колонку «Терміни» перейменовано на «Дата доставки»; прибрано рядок «✓ підтверджено»; дата показується просто датою («чт, 03.12», орієнтовна — «~пн, 07.12», для доставлених — фактична). У нових замовленнях над датою лишився дедлайн «Підтв. до …» (з «прострочено» червоним).

### 27.11.2026 — Замовлення: колонка «Терміни» (підтвердити до / доставка)
- У списку замовлень нова колонка «Терміни»: для нового — «Підтв. до <день>» (1 робочий день після оформлення за часом Нью-Йорка, вихідні не рахуються; у день дедлайну — помаранчевим, після — червоним «прострочено»); для інших — «✓ підтверджено». Другий рядок — «Доставка <день>»: вказана дата доставки, або орієнтовна «~» за способом доставки (Standard: 5 робочих днів + 2 на відправку, Express: 2 + 2), для доставлених — фактична дата «Доставлено …».
- Ті самі терміни показуються на сторінці замовлення в блоці «Доставка». Дата доставки з колонки «Статус» перенесена сюди.

### 27.11.2026 — Список замовлень: служба доставки й трек-номер — у розгорнутому рядку
- У колонці «Статус» більше не показуються служба доставки й трек-номер (лишились статус, дата доставки й значки попереджень). Вони видно, коли розгорнути покупця (▶ біля імені) — рядок «📦 USPS · 9400…» з посиланням для відстеження — і на сторінці замовлення.

### 27.11.2026 — Відправка: «Інший» → «Власна доставка»
- У списку служб доставки пункт «Інший» перейменовано на «Власна доставка». Якщо його вибрати, у поле назви для покупця одразу підставляється «Local delivery» (можна змінити); трек-номер для власної доставки необов’язковий.

### 27.11.2026 — Відправка: трек-номер обов’язковий для служб доставки
- У формі «📦 Відправити» для USPS, UPS, FedEx і DHL трек-номер обов’язковий: без нього замовлення не позначається відправленим, поле підсвічується, з’являється підказка «Вкажіть трек-номер …». Для «Інший» (власна чи внутрішня доставка) номер необов’язковий.
- Підказка в полі змінюється разом зі службою: «Трек-номер USPS (обов’язково)» / «Номер відправлення (необов’язково)». Після відправки статус — «Відправлене» (у покупця — Shipped).

### 27.11.2026 — Пакувальний лист перенесено всередину замовлення
- Пакує постачальник, тож «🖨 Пакувальний лист» прибрано зі списку дій у рядках «Замовлень» і з шапки сторінки замовлення. Тепер це невелике посилання в блоці «Доставка» на сторінці замовлення: «🖨 Пакувальний лист — якщо постачальнику потрібен аркуш у посилку».

### 27.11.2026 — «Зв’язатися з покупцем»: без дзвінка й SMS
- З панелі «💬 Зв’язатися з покупцем» прибрано кнопки «📞 Зателефонувати» і «💬 SMS». Лишились email, чат на сайті та повідомлення з форми; телефон покупця, як і раніше, видно в блоці «Покупець».

### 27.11.2026 — «Зв’язатися з покупцем»: написати в чат або поштою
- У панелі «💬 Зв’язатися з покупцем» на сторінці замовлення — перемикач «💬 Чат на сайті / ✉️ Email» над тим самим полем тексту й шаблонами.
- Чат: після підтвердження повідомлення одразу надсилається в чат покупця на сайті з позначкою «[Order CHV-…]» і з’являється в розділі «Чат». Доступно, якщо покупець уже писав у «Chat with us» (чат прив’язаний до браузера покупця, першим пише він); інакше варіант неактивний з поясненням.
- Email: як і раніше, відкривається пошта з готовим листом (тема, адреса, підпис). Якщо в замовленні немає email — доступний лише чат або дзвінок.

### 27.11.2026 — Замовлення: прибрано внутрішні нотатки
- З сторінки замовлення в кабінеті продавця прибрано блок «📝 Нотатки», зі списку замовлень — значок 📝. Уже збережені нотатки лишаються в базі (`orders.admin_note`), але в кабінеті не показуються.

### 27.11.2026 — Сторінка замовлення: «Зв’язатися з покупцем»
- У шапці сторінки замовлення в кабінеті продавця — кнопка «💬 Зв’язатися з покупцем». Вона відкриває панель: email покупця, «📞 Зателефонувати», «💬 SMS», «Відкрити чат з покупцем» (якщо покупець писав у чат на сайті — шукається за email або акаунтом), «Повідомлення з форми: N» (з форми контактів за email або номером замовлення).
- Там же лист покупцю: шаблони «Свій текст», «Оплату отримано», «Відправлено», «Затримка доставки» (якщо є), «Посилання на оплату», «Попросити відгук» — тема й текст підставляються, їх можна редагувати; «✉️ Відкрити лист у пошті» відкриває вашу пошту з адресою покупця, номером замовлення й підписом магазину.

### 27.11.2026 — Замовлення: дії одним випадним списком із підтвердженням
- Замість кнопки «✓ Підтвердити» / «📦 Відправити» і меню «Дії ▾» у кожному рядку — один випадний список «Виберіть дію…» з діями, доступними для статусу (Підтвердити замовлення, Відправити, Позначити доставленим, Затримка доставки, Оформити повернення, Скасувати замовлення, Пакувальний лист, Відкрити замовлення).
- Після вибору: підтвердження / скасування / доставка питають «Підтвердити замовлення CHV-…?» і виконуються лише після «OK»; відправка, затримка й повернення відкривають свою форму під рядком. Список одразу повертається до «Виберіть дію…».

### 27.11.2026 — Замовлення: кнопка «Дії ▾» як на Amazon
- У списку замовлень біля кожного рядка — головна дія кнопкою («✓ Підтвердити» для нового, «📦 Відправити» для підтвердженого, «✓ Доставлено» для відправленого) і кнопка «Дії ▾» зі списком словами: Підтвердити замовлення, Відправити, Позначити доставленим, Затримка доставки, Оформити повернення, Скасувати замовлення (червоним), Пакувальний лист, «Відкрити замовлення →». Показуються лише дії, доступні для статусу. Меню закривається після вибору або кліку поза ним.
- Значки ✕ / ↩ / ⏰ / ✓ у рядку замінено цим меню.

### 27.11.2026 — Кабінет покупця: статуси замовлень як на Amazon
- «My orders», сторінка замовлення й «Track your order» показують статуси Pending (нове, оплата ще не підтверджена — «Payment is being verified»), Unshipped (оплачене або підтверджене, ще не відправлене — «We’re preparing your order», з датою доставки, якщо є), Shipped («Arriving …»; при затримці «Delayed — now arriving …» з причиною), Cancelled; також Delivered і Returned. Пояснення статусу — при наведенні на позначку.
- Трекер із кружечками: Pending → Unshipped → Shipped → Delivered (оплачене нове замовлення вже на кроці Unshipped).
- Кабінет продавця без змін.

### 27.11.2026 — Замовлення: статус змінюється лише діями
- Прибрано випадний список статусу (і в списку замовлень, і на сторінці замовлення) — замість нього кольорова позначка статусу. Замовлення лишається «Нове», доки не відбулася дія.
- Дії за статусом: Нове → «✓ Підтвердити» або «✕ Скасувати» (позначка «Оплачено» / «Позначити оплаченим» підтверджує нове замовлення автоматично); Підтверджене → «📦 Відправити» або «✕ Скасувати»; Відправлене → ✓ Доставлено / ⏰ Затримка / ↩ Повернення (і автоматична доставка за датою); Доставлене → ↩ Повернення; Повернення і Скасоване — кінцеві.
- «Відправити» тепер доступне лише для підтверджених замовлень. Скасування питає підтвердження, повертає товари на склад і нагадує повернути кошти, якщо замовлення оплачене.

### 27.11.2026 — Кабінет продавця на всю ширину екрана
- Кабінет більше не обмежений шириною 1220 px по центру: меню стоїть біля лівого краю (відступ 16 px), логотип — над ним, робоча частина займає решту екрана (на 1600 px — ~1300 px замість ~940). Так само, коли меню сховане. На телефоні без змін.
- На широких екранах колонка «Товари» в замовленнях ширша (менше обрізання назв).

### 27.11.2026 — Кабінет продавця → Замовлення: тонкі рядки
- Рядок замовлення ~55 px замість ~125: кожна клітинка в один рядок — номер (👤 — покупець з акаунтом, «гість» у підказці) і під ним дрібна позначка оплати; покупець; товари через кому з «…» (повний список при наведенні); сума; статус — кольоровий список, поруч «📅 дата доставки» текстом і значки ⚠ / 📦 / ⏰ з поясненням при наведенні; дії — «📦 Відправити» і значки ✓ (доставлено), ⏰ (затримка), ↩ (повернення), 🖨.
- Кольори статусів збережено (світлий фон рядка + тонка смуга зліва). Таблиця вміщається в ширину без прокручування вбік.
- Змінити дату доставки тепер можна на сторінці замовлення або у формі відправки (у списку вона показується текстом). Відступи в усіх таблицях кабінету менші, мініатюри товарів 40 px.

### 27.11.2026 — Кабінет продавця: таблиці в стилі Amazon
- Усі таблиці кабінету (замовлення, товари, покупці тощо): білий фон, чіткі тонкі лінії між рядками, вміст вирівняний по верху, заголовки колонок — звичайні темні підписи (без великих літер), легке підсвічування рядка під мишкою.
- Замовлення: замість кольорового фону й смуги — статус кольоровим словом над списком зміни статусу (червоне «Нове», зелене «Підтверджене», синє «Відправлене» тощо); легенда — тонкі кольорові риски.
- Товари: ширша колонка «Назва» (назви в 1–2 рядки), назва товару — зеленим жирним, як посилання.

### 27.11.2026 — Кабінет продавця → Замовлення: тонший вигляд статусів
- Фон рядків ледь помітний, смуга статусу зліва 2 px (була 4), список статусу без жирного шрифту — з кольоровою крапкою й тонкою рамкою, повна назва статусу видна.
- Кнопки-фільтри статусів менші й легші (крапка 7 px, звичайна вага шрифту, вибрана — тонка рамка кольору статусу); легенда — кольорові крапки.
- Попередження («Немає дати доставки», «Затримка», «Дата доставки минула») — тонка кольорова лінія зліва замість масивних кольорових блоків.

### 27.11.2026 — Кабінет продавця → Замовлення: сторінки, період, фільтр за статусом, кольори
- За замовчуванням показуються всі замовлення, по 20 на сторінку (з сервера лише поточна сторінка): «← Назад · 1 2 3 · Далі →», «1–20 з 47».
- Фільтр за статусом із кількістю: Усі · 🔴 Нові / не підтверджені · 🟢 Підтверджені · 🔵 Відправлені · Доставлені · 🟠 Повернення · ⚫ Скасовані; окремо «📦 Потребують відправлення» і «💳 Не оплачені». Лічильники враховують вибраний період і пошук.
- Період: Увесь час, Сьогодні, 7 / 30 днів, 3 / 6 місяців, поточний і два попередні роки, «Свої дати…» (від–до). Сортування: спочатку нові / старі, сума більша → менша / менша → більша. Усе зберігається в адресі сторінки.
- Пошук (номер, ім’я, телефон, email) тепер шукає по всіх замовленнях на сервері, а не лише в завантажених.
- Рядки підсвічені за статусом: світлий фон і кольорова смуга зліва (червоний — нове/не підтверджене, зелений — підтверджене, синій — відправлене, сіро-зелений — доставлене, помаранчевий — повернення, сірий — скасоване); випадний список статусу — того самого кольору; над таблицею легенда.

### 27.11.2026 — Виправлено: «в кошик» відкривав товар замість додавання
- Причина: велике прев'ю при наведенні спливало поверх сусідньої картки й перехоплювало клік по її кнопці «в кошик» (відкривався товар із прев'ю).
- Тепер прев'ю не приймає кліків (клік проходить на картку під ним), закривається одразу, щойно мишка зійшла з фото, і при будь-якому кліку; якщо поруч з карткою немає місця — прев'ю не показується. Фото в прев'ю гортаються рухом мишки по фото картки зліва направо (підказка «Move across the photo to see all N»).

### 27.11.2026 — Сторінка товару: розмітка як на Amazon
- Широкий екран (від 1100 px): три колонки — фото (~400 px, мініатюри вертикально ліворуч; наведення на мініатюру одразу перемикає фото) · опис (хлібні крихти, назва, рейтинг, Item #, ціна, короткий опис, варіанти) · «Buy box» праворуч (ціна, доставка, наявність, кількість, ♡, «Add to cart», «Buy now», Ships from / Returns / Payment). Фото й Buy box «прилипають» під час прокручування.
- 861–1100 px: фото ліворуч, опис і Buy box одне під одним праворуч. Телефон: одна колонка, мініатюри під фото, як раніше.
- Лупа (збільшення як на Amazon) працює з новими розмірами.

### 27.11.2026 — Сторінка товару: збільшення фото як на Amazon
- На комп'ютері при наведенні на фото товару з'являється квадрат-лупа, що рухається за мишкою, а праворуч (поверх опису) — велике вікно зі збільшеною в ~2,3 раза ділянкою. Під фото підказка «Roll over image to zoom in · Click to open expanded view». Клік, як і раніше, відкриває фото на весь екран; працює для кожного фото в галереї.
- На телефонах і планшетах — без змін: натискання відкриває фото на весь екран.

### 27.11.2026 — Кабінет покупця: сторінки замовлень і архів за періодом
- «My orders» завантажує по 10 замовлень (з сервера лише поточна сторінка), знизу «← Previous · 1 2 3 · Next →»; після перемикання список показується з початку.
- Вибір періоду «N orders placed in…»: Last 30 days, Last 3 months (за замовчуванням), Last 6 months, кожен рік від першого замовлення, All time, Custom dates… (від–до, кнопка «Show»). Старіші замовлення — в архіві за цим вибором; якщо за період немає замовлень — підказка й кнопка «Show all orders». Період і сторінка — в адресі (`?period=6m&page=2`).
- Сторінка одного замовлення тепер завантажує лише це замовлення (раніше — останні 50), а заявки на повернення — лише для показаних замовлень.

### 27.11.2026 — Каталог: велике прев'ю товару при наведенні
- На комп'ютері, якщо затримати мишку на фото товару ~0,7 с, поруч із карткою спливає велике прев'ю (420 px): головне фото, мініатюри всіх фото (до 6; наведення на мініатюру перемикає фото), назва, ціна й рейтинг. Натискання відкриває товар. Прев'ю стає праворуч або ліворуч від картки (де є місце) і не залазить на шапку; ховається, коли мишка йде, при прокручуванні, переході на іншу сторінку, «Quick view», «в кошик» чи «♡».
- На телефонах і планшетах (без мишки) не показується — там «Quick view» і сторінка товару, як і раніше.

### 27.11.2026 — Профіль покупця: «Change password» як опція
- Замість завжди відкритої форми — рядок «Password ••••••••» з кнопкою «Change password»; натискання відкриває форму (поточний, новий, повтор), «Cancel» ховає її. Після успішної зміни форма закривається, з'являється «Password updated ✓».

### 27.11.2026 — Оформлення замовлення: заглушки Apple Pay, Google Pay і картки
- У блоці «Payment method» (поки онлайн-оплата Stripe вимкнена) показуються неактивні варіанти: кнопки Apple Pay і Google Pay та поля картки (номер, MM / YY, CVC) з позначкою «Coming soon». Поля вимкнені й без назв — нічого не збирається і не надсилається. Під ними: «For now: we’ll email you a secure payment link…». Замовлення оформлюється, як і раніше, зі способом «Card — we’ll email you a secure payment link».
- Виправлено: кошик і оформлення замовлення на екранах, вужчих за ~1270px, впирались у лівий край вікна (правило `.cartgrid` обнуляло бічні відступи).

### 27.11.2026 — Оплата: прибрано банківський переказ
- Supabase (`store_settings`): зі способів оплати прибрано «Bank transfer» — при оформленні лишилась лише «Card — we’ll email you a secure payment link»; у тексті «Shipping & payment» тепер «Payment: by card via a secure payment link.»
- Картка переваги під банером: «Secure payment — card payments» замість «card or bank transfer». Те саме у значеннях за замовчуванням (demo.js).
- У кабінеті продавця «Bank transfer» лишився лише у внутрішньому списку способів, якими можна вручну позначити отриману оплату (для старих замовлень).

### 27.11.2026 — Гості: замовлення переходять в акаунт, повернення без акаунта
- Гостьові замовлення автоматично прив'язуються до акаунта з тим самим email, щойно email акаунта підтверджено (реєстрація, підтвердження, вхід через Google); якщо людина вже мала акаунт і купувала як гість — замовлення з'являться в «My orders» при наступному вході (повідомлення «N earlier orders added to your account»). Їхні заявки на повернення теж переходять в акаунт.
- Повернення для гостей: на сторінці «Track your order» (номер + email) у доставленого замовлення є кнопка «↩ Return items» з тією самою формою (товари, кількість, причина, коментар, фото/відео, підтвердження стану). Правила ті самі: лише після доставки, у межах строку повернення, одна активна заявка. Статус заявки показується там само. До доставки — підказка, коли відкриється повернення.
- Безпека: заявку гостя приймає лише сервер після перевірки номера + email; фото гостя можна завантажити лише в одноразову папку з кодом, виданим на 2 години, лише для доставленого замовлення без активної заявки.
- Supabase (міграція `guest_orders_link_and_guest_returns`): функції `link_guest_orders`, `claim_guest_orders`, `guest_return_start`, `guest_return_request`, `guest_upload_ok`; тригер на `auth.users`; таблиця `private.guest_return_tokens`; правило сховища для гостьових фото; `return_guard` (гостьовий режим) і `track_order` (+ статус повернення).

### 27.11.2026 — Головна: без великого заголовка над категоріями
- Прибрано великий заголовок «Shop by category»: над мозаїкою лишився тонкий рядок «CATEGORIES» ліворуч і «View all →» праворуч, мозаїка піднялась ближче до банера. Заголовок лишився в коді невидимим (для Google і програм читання екрана).

### 27.11.2026 — Головна: категорії мозаїкою
- Блок «Shop by category» перероблено на мозаїку: назва поверх фото на легкому затемненні зі стрілкою, плитки однакової висоти, наближення фото при наведенні.
- Розклад автоматичний для будь-якої кількості категорій, без поодиноких плиток: 5, 7, 9–11 — велика перша плитка (перша категорія з кабінету) + 4 або 6 малих (+ ряд, розтягнутий на всю ширину); інакше рівномірні ряди до 4 (6 → 3+3, 13 → 4+3+3+3). На телефоні: велика плитка на всю ширину, далі по 2, непарна остання — на всю ширину.
- Верхнє меню переноситься на другий рядок до ширини 1400px (довші назви категорій більше не обрізаються на 1280px).

### 27.11.2026 — Кабінет продавця: «Характеристики» — вкладка в «Товарах»
- Пункт «Характеристики» прибрано з лівого меню. Тепер у розділі «Товари» зверху вкладки «📦 Список товарів | 🏷 Характеристики» (з кількістю); пункт меню «Товари» підсвічений на обох. Адреса вкладки та сама: `#/admin/attrs`.

### 26.11.2026 — Характеристики товарів і фільтри в каталозі
- Новий розділ кабінету «Каталог → 🏷 Характеристики»: власник сам додає характеристики (назва англійською, список значень — кожне з нового рядка, для кольору можна код #e8dcc7), вибирає категорії/підкатегорії, де вони потрібні, і чи показувати їх як фільтр на сайті. Зміни — лише кнопкою з переліком змін; прибрання значення попереджає, зі скількох товарів воно зникне.
- Стартовий набір (store_settings.filters): Color, Material (усі категорії), Room (Home & Kitchen), Pet type і Pet size (Pet Supplies), Activity (Sports & Outdoors), Power source (Tools & Home Improvement), Age (Toys & Games).
- Редактор товару: блок «🏷 Характеристики» — значення вибираються «таблетками» (можна кілька), без вільного введення; список міняється разом із категорією товару; зміни видно в підтвердженні збереження.
- Сайт: у каталозі з'являються фільтри за характеристиками з кількістю товарів і кружечками кольорів (кілька значень однієї характеристики — «або», різні характеристики — «і»), вибрані значення — у чипах над товарами; посилання `?f_color=Beige,White`. На сторінці товару характеристики показуються в таблиці «Specifications». Фільтр з'являється, щойно хоч один товар має значення.
- Supabase (міграція `products_filter_attrs`): у `products` додано `attrs jsonb` (за замовчуванням `{}`).

### 26.11.2026 — Редактор товару: захист від випадкового збереження
- Enter у полях редактора товару (назва, ціна, SKU тощо) більше не зберігає товар — лише кнопка «Зберегти зміни».
- Перед збереженням показується перелік змін («Назва: A → B», «Ціна: $48 → $52», «Опис: змінено», «Фото: 3 → 4»…) і треба підтвердити; якщо змін немає — нічого не зберігається.
- Якщо вийти з редактора з незбереженими змінами (посилання в кабінеті або закриття вкладки) — кабінет питає, чи вийти без збереження.

### 26.11.2026 — Кабінет продавця → Товари: зміни лише кнопкою «Зберегти»
- Зміни прямо в таблиці товарів (код SKU, ціна, стара ціна, залишок, «На сайті», «Хіт», порядок ↑↓) більше не зберігаються автоматично. Змінені рядки підсвічуються, а внизу з'являється панель «Незбережені зміни: N — Скасувати / 💾 Зберегти зміни». «Скасувати» повертає все як було.
- Якщо піти зі сторінки «Товари» з незбереженими змінами — кабінет питає: зберегти чи відкинути; при закритті вкладки браузер попереджає. Поки є незбережені зміни, автооновлення даних не перезаписує їх.
- Дії з товарами (дублювати, видалити, масова зміна ціни, показати/приховати, масове видалення) не виконуються, доки незбережені зміни не збережено або скасовано. «Показати/Приховати» для вибраних товарів тепер теж питає підтвердження.
- Редактор товару, як і раніше, зберігає лише кнопкою «Зберегти».

### 26.11.2026 — Кабінет продавця → Категорії: фото по кліку, назва — кнопкою «Зберегти»
- Прибрано кнопки «Фото» і «Скинути фото». Нове фото завантажується натисканням на картинку категорії (при наведенні — значок 📷).
- Назва категорії/підкатегорії більше не зберігається автоматично: поруч із полем кнопка «Зберегти» (стає активною, коли назву змінено; також працює Enter).

### 26.11.2026 — Доставка: автоматично за датою, затримка доставки
- Статус «Виконане» перейменовано на «Доставлене» і прибрано зі списку статусів (ручний вибір). Відправлене замовлення стає «Доставлене» автоматично наступного ранку після очікуваної дати доставки (щоденна задача pg_cron о 11:00 UTC ≈ 6–7 ранку за Нью-Йорком; дата доставки = ввечері очікуваного дня). Для ранньої доставки є кнопка «✓ Доставлено».
- Нова кнопка «⏰ Затримка» на відправлених замовленнях: нова дата (не раніше завтра), причина зі списку (Carrier delay, Weather conditions, High holiday volume, Address issue, Item restocking) або своя англійською; за бажанням одразу відкривається лист покупцю (новий шаблон «Затримка доставки»). Поки стоїть затримка, автоматична доставка чекає нової дати.
- Попередження в замовленнях продавця: «📦 Доставка очікується сьогодні — перевірте трекінг», «⚠ Дата доставки минула», «⚠ Немає дати доставки — не стане «Доставлене» автоматично».
- Покупець: у «My orders» помаранчева позначка «Delayed · Now arriving …» з причиною; на сторінці замовлення й «Track your order» — блок «Your delivery is running late… New estimated delivery…», у трекері «Now expected …».
- Supabase (міграція `orders_delay_and_auto_deliver`): у `orders` додано `delay_reason`, `delayed_at`; функція `private.auto_deliver_orders()`; увімкнено pg_cron, задача `auto-deliver-orders`; `track_order` повертає затримку.

### 26.11.2026 — Повернення в кабінеті покупця: підказка і виправлення форми
- Повернення, як і раніше, доступне лише для доставлених замовлень (статус «Delivered»), протягом строку повернення; у формі ті самі 4 причини (Found a better price, Item arrived in poor condition, Defective item, Doesn’t look as expected) з безкоштовним поверненням для браку/пошкодження.
- На сторінці замовлення, яке ще не доставлено (new, confirmed, shipped), тепер написано: «Returns open once your order is delivered — within N days of delivery».
- Виправлено: рядок підтвердження стану товару у формі повернення не переносився й виходив за край екрана (особливо на телефоні); форма повернення й скасування більше не ширша за сторінку.

### 26.11.2026 — Фото категорій: студійний стиль
- Інтер'єрні фото категорій замінено на студійні (один предмет на світлому/теплому тлі, як були попередні демо-фото), вибрані власником, з Unsplash (Unsplash License): рослина в білому горщику, керамічний чайник, блокнот, цуценя з коробками, кросівок, молоток, дерев'яний кубик.
- Файли `images/categories/*-studio.webp`, 800×800, 10–155 KB; Supabase: `categories.image` переведено на ці файли. Попередні інтер'єрні фото видалено з репозиторію.

### 26.11.2026 — Головна: без кількості товарів у категоріях
- У блоці «Shop by category» під назвою категорії більше не показується кількість товарів («2 items»); відступ під назвою вирівняно.

### 26.11.2026 — Категорії: легке наближення фото
- На комп'ютері фото категорії плавно наближується (на 7%) при наведенні мишки; на телефоні — один раз, коли картка з'являється на екрані. Для людей із вимкненими анімаціями в системі (reduced motion) ефект вимкнено.

### 26.11.2026 — Фото категорій
- Для всіх 7 категорій поставлено «живі» інтер'єрні фото з Unsplash (Unsplash License — безкоштовно для магазину, підпис автора не потрібен), вибрані власником: подвір'я з рослинами (Garden & Outdoor), дерев'яна кухня (Home & Kitchen), робоче місце (Office Products), собака на лежанці (Pet Supplies), людина з рюкзаком у лісі (Sports & Outdoors), майстерня з інструментами (Tools & Home Improvement), дерев'яні іграшки біля вікна (Toys & Games).
- Файли: `images/categories/*.webp`, 800×800, 87–231 KB.
- Supabase: у `categories.image` прописано повні адреси цих файлів на GitHub Pages (для категорій, де фото ще не було). Змінити фото можна як і раніше — у кабінеті, «Категорії» → «Фото».

### 26.11.2026 — Add category photos (Unsplash License) (авто)
- Змінені файли: `images/categories/garden-outdoor.webp`, `images/categories/home-kitchen.webp`, `images/categories/office-products.webp`, `images/categories/pet-supplies.webp`, `images/categories/sports-outdoors.webp`, `images/categories/tools-home-improvement.webp`, `images/categories/toys-games.webp`
- Коміт: [4ad43f5](https://github.com/sashaantonyuk2-pixel/cozy-house/commit/4ad43f5dcd197cb60a47fca73c7e89937f74d408)

### 26.11.2026 — Головна: переваги під банером стали картками-посиланнями
- Емодзі 🚚 💳 ↺ 💬 замінено на однакові тонкі іконки (вбудовані в код) у зелених кружечках.
- Кожна перевага — компактна біла картка зі стрілкою (висота рядка як і раніше): «Fast dispatch» і «Secure payment» ведуть на «Shipping & payment», «Easy returns» — на «Returns & refunds», «Support» відкриває чат (якщо чат недоступний — сторінку контактів). При наведенні — теракотова рамка.
- На телефоні картки 2×2; додано відступ між банером і картками.

### 26.11.2026 — Кабінет покупця: нові «My orders» і сторінка замовлення
- «My orders» — картки як на Amazon: сіра шапка (дата, сума, «Ship to» з адресою, номер замовлення, «View order details» · «Invoice»), фото кожного товару (до 3, далі «+ N more items») і короткий статус без трекера: «Shipped · Arriving Sat, Nov 28», «Delivered · Nov 19», «Awaiting payment», «Cancelled»; позначка статусу повернення. Праворуч кнопки за статусом: View order, Write a review, Return items / Cancel order, Buy it again.
- Нова сторінка замовлення `#/account/orders/<номер>`: хлібні крихти, та сама шапка, той самий трекер доставки (4 кроки), дата доставки, перевізник і номер трекінгу з кнопкою «Track package», статус повернення; товари з фото, «Buy it again» для окремого товару, «View item», «Write a review» (відкриває відгуки на сторінці товару); праворуч адреса, підсумок замовлення й оплата, кнопки повернення, скасування й «Buy whole order again».
- Кнопки «Return items» і «Cancel order» зі списку відкривають сторінку замовлення одразу з формою.
- Виправлено: на екранах, вужчих за ~1270px, сторінки кабінету, трекінгу, контактів та інші впирались у лівий край вікна (правило `.section` обнуляло бічні відступи).

### 26.11.2026 — Футер: інший набір значків оплати
- У футері тепер завжди показуються 5 значків: Mastercard, Visa, PayPal, Apple Pay, Google Pay (на прохання власника). Значки American Express, Discover і «банківський переказ» прибрано; набір більше не залежить від налаштувань оплати.

### 26.11.2026 — Футер: значки способів оплати
- У нижньому рядку футера (поруч із ©) показуються значки оплати: Visa, Mastercard, American Express, Discover і банківський переказ. Значки намальовані прямо в коді сайту, без зовнішніх картинок.
- Набір залежить від налаштувань: картки — коли оплата карткою є серед способів оплати; Apple Pay і Google Pay — лише коли ввімкнено онлайн-оплату Stripe; «банківський переказ» — коли він є в списку способів оплати.
- Виправлено: на екранах, вужчих за ~1270px, текст футера впирався в лівий край вікна (зникали бічні відступи). Під нижнім рядком додано місце, щоб значки не ховались під кнопкою «Chat with us».

### 26.11.2026 — Підкатегорії
- Кабінет продавця → «Категорії»: список став деревом (категорія → підкатегорії з відступом). Кнопка «+ Підкатегорія» біля кожної категорії; для підкатегорій працюють перейменування, фото, порядок ↑↓ у межах своєї категорії й видалення. Число товарів у категорії враховує підкатегорії.
- Видалити категорію, в якій є підкатегорії, не можна, доки їх не видалено; товари з видаленої підкатегорії переходять у її категорію.
- Картка товару, фільтр «Товари» й Excel: категорія вибирається зі списку з підкатегоріями («Pet Supplies › Dog Toys»); Excel-імпорт розуміє такий запис і сам створює відсутні категорію/підкатегорію.
- Сайт: у верхньому меню при наведенні на категорію випадає список її підкатегорій; на телефоні підкатегорії розгортаються стрілкою в меню. На сторінці категорії — кнопки підкатегорій під заголовком, у фільтрі зліва — підкатегорії з відступом, хлібні крихти «Home / Shop / Категорія / Підкатегорія» (і на сторінці товару). Категорія показує товари всіх своїх підкатегорій; пошук у шапці теж.
- Верхнє меню на екранах 861–1240px стало компактнішим і переноситься на другий рядок, щоб категорії не ховались за краєм.
- Supabase: у `categories` додано `parent_id` (посилання на категорію) і перевірку «лише два рівні» (міграція `categories_parent`).

### 25.11.2026 — Профіль покупця: квартира в адресі та зміна пароля
- У «Profile» додано поле «Apartment, suite, unit, floor» (необов'язкове); воно зберігається в акаунті й саме підставляється при оформленні замовлення.
- Supabase: у таблицю `profiles` додано колонку `address_line2` (до 60 символів); у списку «Покупці» кабінету продавця адреса з профілю тепер показується разом із квартирою (міграція `profiles_address_line2`).
- У «Profile» додано блок «Change password»: поточний пароль, новий і повтор; спершу перевіряється поточний пароль. Блок видно лише тим, хто входить через email і пароль (не через Google / Facebook).

### 25.11.2026 — Кабінет покупця: «Profile» замість «My details»
- Розділ «My details» перейменовано на «Profile» (меню акаунта, бічне меню кабінету, заголовок сторінки).
- Кнопку «Save details» перейменовано на «Save changes».

### 25.11.2026 — Кабінет продавця: меню згруповано
- Пункти меню розбито на групи з підписами: **Продажі** (Замовлення, Повернення), **Спілкування** (Чат, Повідомлення, Відгуки), **Каталог** (Товари, Категорії, Постачальники), **Аналіз і маркетинг** (Аналітика, Покупці, SEO), **Система** (Налаштування, Журнал дій, Резервні копії). Дашборд — першим, як і раніше.
- Щоденне — угорі, аналітика й покупці — нижче, системне — в самому кінці.
- На комп’ютері пункти трохи компактніші; якщо меню не вміщується по висоті (невеликий ноутбук), воно прокручується окремо від сторінки. На телефоні — та сама стрічка в новому порядку, без підписів груп.

### 25.11.2026 — Кабінет продавця: розділ «📈 Аналітика»
- **Власна анонімна аналітика магазину**, без Google Analytics, без cookies і без персональних даних. Сайт записує: відвідування (звідки прийшли — Instagram, Google, прямі заходи, UTM-кампанії; тип пристрою), перегляди сторінок і товарів, додавання в кошик, початок оформлення, замовлення, пошук на сайті й кліки по блоках головної (банер, переваги, категорії, «Обирають найчастіше», «Щойно надійшли»).
- Новий розділ меню **«📈 Аналітика»**: огляд (відвідування, перегляди товарів, кошик, замовлення, конверсія, виручка — з порівнянням із попереднім періодом), **воронка продажів** з підказкою, на якому кроці відпадає найбільше покупців, графік відвідувань по днях, джерела трафіку з конверсією й виручкою, пристрої, сторінки входу, рекламні кампанії (UTM), кліки по блоках головної, товари (перегляди → кошик → продажі, позначка «дивляться, але не купують»), пошукові запити (позначка «нічого не знайдено»), підказка, як позначати посилання UTM-мітками. Період — той самий перемикач, що на дашборді.
- На **дашборді** — нова картка «📈 Відвідування»: відвідування, кошик, конверсія, головне джерело.
- Ваші власні візити не рахуються на пристроях, де ви входили в кабінет продавця. Посилання з `?notrack=1` теж не рахуються.
- Виручка в аналітиці береться із самих замовлень за номером (скасовані не враховуються).
- **Політика конфіденційності** (у базі й запасний текст на сайті): додано абзац про анонімну статистику відвідувань, що зберігається до 2 років; дата — November 25, 2026.
- База: таблиця `analytics_events` (читати може лише адмін), функції `track` (анонімний запис, до 30 подій за раз, з перевірками) і `analytics_report` (звіт лише для адміна), автоочищення подій старших за 2 роки. Схема — `supabase/schema/13_analytics.sql`. Дані збираються з 25.11.2026.

### 25.11.2026 — Кабінет продавця: дашборд адаптовано під різні екрани
- **Відступи по краях:** вміст кабінету більше не впирається в край вікна — найпомітніше було при схованому лівому меню (кнопка «Додати товар» стояла впритул до краю). Тепер 24 px з кожного боку (16 px на телефоні).
- **Плитки показників:** великі суми (напр. $1,363,596.96) більше не обрізаються «…» — шрифт автоматично зменшується під ширину плитки.
- Довгі тексти (причини повернень, підписи в плитках, рядки «Очікує оплати» тощо) переносяться, а не вилазять за межі.
- **Телефон:** перемикач періоду (Сьогодні / 7 / 30 / 90 днів / Свій період) займає всю ширину, на вузьких екранах — у два рядки; кнопка «Додати товар» на всю ширину; поля дат «Свій період» не вилазять.

### 25.11.2026 — Постачальники: список-таблиця, статуси й поля зі списком значень
- Розділ **«🏭 Постачальники»** тепер за замовчуванням показує **таблицю**: назва (під нею країна · умови оплати · валюта), статус, тип, контакт, кількість товарів (з попередженням «N закінчуються»), склад у штуках і за закупкою, середня маржа, строк поставки, рейтинг. Сортування — кліком по заголовку колонки. Можна перемкнутись на «Картки», вибір запам’ятовується.
- Зверху — підсумки: активні постачальники, товарів від постачальників, склад за закупкою, «Пора дозамовити».
- Фільтри: Усі робочі / Активні / Призупинені / Архів; пошук також за країною.
- У картці постачальника нові поля **зі списком значень**: статус (Активний / Призупинено / Архів), тип (Оптовик / Виробник / Дропшипінг / Маркетплейс / Handmade-майстер), країна (список + можна вписати свою), умови оплати (Передоплата 100% / 50/50 / Net 15 / Net 30 / Після отримання / Інше…), спосіб оплати, валюта закупки (USD / EUR / UAH / CNY / GBP), строк поставки «від–до» в днях, доставка від постачальника, повернення браку, рейтинг ★1–5.
- Архівні постачальники не показуються у виборі постачальника в товарі; призупинені позначені «(призупинено)».
- База: нові колонки в `suppliers` (`status`, `kind`, `country`, `currency`, `payment_method`, `lead_days_min/max`, `shipping`, `defect_returns`, `rating`) з перевірками значень — міграція `suppliers_list_fields`, схема в `supabase/schema/09_suppliers.sql`. Наявні дані не змінено (Ebay — статус «Активний»).

### 25.11.2026 — Список бажань в акаунті, «Buy again», «Delete my account»
- **Список бажань в акаунті:** для покупців з акаунтом ♡ зберігаються в базі (нова таблиця `wishlists`) — той самий список на телефоні й комп’ютері; вподобане до входу додається в акаунт автоматично. При виході зі списку бажань на цьому пристрої нічого не лишається.
- **«🔁 Buy again»** у My orders (для відправлених, доставлених, скасованих і повернених замовлень): додає в кошик товари із замовлення, **якщо вони є в наявності** (не більше залишку); товари, яких немає, зняті з продажу або зі зміненими варіантами, не додаються — покупець бачить, що саме й чому.
- **«Delete my account»** у My details: видаляє акаунт, профіль і список бажань після підтвердження словом DELETE. Минулі замовлення лишаються в історії магазину (для податків і обліку), але без прив’язки до акаунта. Неможливо, поки є замовлення чи повернення в процесі; акаунт власника магазину видалити так не можна. Функція бази `delete_my_account`, запис у журналі дій.
- Схема — `supabase/schema/12_wishlists_accounts.sql`.

### 25.11.2026 — Вхід і реєстрація — окремим модулем коду
- Код кабінету покупця розділено на три файли: **`store/auth.js`** — вхід і реєстрація (email + пароль, Google, Facebook, «Forgot password», новий пароль, сесія, меню акаунта); **`store/account.js`** — «My account» і «My details»; **`store/orders.js`** — збереження замовлення, «My orders», скасування, повернення, інвойс. Форма «Contact us» перенесена до решти сторінок магазину.
- Для покупців нічого не змінилося — перевірено всі екрани (Sign in, Create account, Reset password, My details, My orders, Invoice).
- Дані акаунтів, як і раніше, зберігаються окремо від даних магазину — у захищеній частині Supabase Auth (паролі лише в зашифрованому вигляді).

### 25.11.2026 — Увімкнено вхід через Google
- Створено застосунок Google (Google Cloud, проєкт «CozyHouseVibe», екран згоди з посиланнями на сайт, Privacy Policy і Terms) і ввімкнено провайдера Google у Supabase → Authentication. На сторінках Sign in і Create account з’явилася кнопка **«Continue with Google»**. Перевірено: Supabase правильно переадресовує на вхід Google і назад на сайт.
- Facebook ще не підключено (кнопка з’явиться автоматично після ввімкнення — див. `docs/social-login.md`).

### 25.11.2026 — Вхід і реєстрація через Google та Facebook (готово, чекає ввімкнення)
- На сторінках **Sign in** і **Create account** — кнопки «Continue / Sign up with Google» і «… with Facebook» (з логотипами). Вони з’являються автоматично, щойно провайдер увімкнено в Supabase (зараз увімкнено лише email, тому кнопок не видно).
- Після входу через Google/Facebook покупець повертається туди, звідки почав (напр. на оформлення замовлення); профіль створюється автоматично з іменем з акаунта.
- Інструкція з підключення: `docs/social-login.md`.

### 25.11.2026 — Окреме сховище фото товарів, сайт удвічі легший
- **Фото товарів — в окремому сховищі** Supabase Storage (`product-images`) і в новій таблиці-каталозі **`product_images`** (товар, порядок, шлях у сховищі, підпис). Таблиця оновлюється сама, коли змінюються фото товару; підписи зберігаються при зміні порядку.
- **Кабінет → «Товари»:** якщо є фото, які ще лежать разом із кодом сайту (на GitHub), з’являється повідомлення «🗂 N фото ще не в сховищі» і кнопка **«Перенести в сховище»** — переносить їх одним кліком (під вашим входом з 2FA) і оновлює посилання. Нові фото з кабінету й так завантажуються в сховище.
- **Сайт став удвічі легшим:** демо-фото більше не вшиті в код (було 456 КБ → стало 260 КБ на сторінку магазину), тепер це звичайні файли в `/images` (лише для демо й запасного варіанту).
- Безпека кабінету: дозволено читати файли з власного сайту (`connect-src 'self'`) — потрібно для перенесення фото.
- Схема — `supabase/schema/11_product_images.sql`.

### 25.11.2026 — Опис бази: модуль оплати
- `supabase/schema/04_orders.sql`: спільна функція розрахунку `private.quote_order` і новий тригер оформлення (резервує залишок атомарно — не продасть більше, ніж є).
- Новий `supabase/schema/10_payments.sql`: `checkout_sessions`, `payments`, `checkout_quote`, `am_i_admin`. Перевірено в кабінеті: блок «💳 Онлайн-оплата» показує «Не підключено», доки немає ключів Stripe.

### 25.11.2026 — Модуль онлайн-оплати (Stripe), поки вимкнений
- Окремий модуль оплати: 4 серверні функції в Supabase (`payments-checkout`, `payments-webhook`, `payments-status`, `payments-refund`), таблиці `checkout_sessions` і `payments`, спільна функція розрахунку суми `private.quote_order` (звичайні замовлення тепер теж рахуються через неї). Код — `supabase/functions/`.
- Коли увімкнено: на оформленні «Continue to payment» → сторінка оплати Stripe → **замовлення створюється лише після оплати** (одразу «Paid»), сторінка «Thank you — your order is confirmed»; якщо товар закінчився під час оплати — автоматичне повернення коштів. У кабінеті повернення коштів для таких замовлень іде через Stripe.
- Зараз модуль **вимкнений**: ключів Stripe немає, сайт працює як раніше. Підключення: Кабінет → Налаштування → «💳 Онлайн-оплата (Stripe)» → «Як підключити».

### 25.11.2026 — Повернення лише після доставки, скасування до відправлення
- **Повернення** («↩ Return items») тепер доступне лише після доставки (статус «Delivered»), протягом 14 днів від дати доставки. Для відправлених замовлень покупець бачить: «Returns can be requested after delivery, within 14 days». База теж не прийме заявку до доставки.
- **Скасування до відправлення:** у My orders для нових і підтверджених замовлень кнопка **«✕ Cancel order»** з вибором причини (Ordered by mistake / Changed my mind / Found a better price / Delivery takes too long / Other). Гості можуть скасувати на сторінці **Track your order** (номер замовлення + email). Після відправлення скасувати не можна.
- При скасуванні: статус «Скасоване», товар повертається на склад, у нотатці замовлення — «Cancelled by customer …: причина», у Telegram приходить «❌ Покупець скасував замовлення …» (і нагадування повернути кошти, якщо було оплачено). Нова функція бази `cancel_order`.
- Сторінку Returns & Refunds доповнено розділом «Cancel before it ships».
- Форма повернення: кнопка вибору фото/відео тепер своя, англійською («📎 Choose photos or video», список вибраних файлів) — раніше текст кнопки залежав від мови комп’ютера.

### 25.11.2026 — Розділ «🏭 Постачальники» в кабінеті продавця
- Новий розділ меню **«Постачальники»**: картка на кожного постачальника — назва, контактна особа, email, телефон, сайт, адреса, умови оплати, строк поставки, мінімальне замовлення, нотатки. На картці: кількість товарів, залишок на складі й його вартість за закупівельною ціною; у картці — таблиця товарів постачальника з SKU, закупкою, ціною й маржею.
- У товарі постачальник тепер **обирається зі списку** (або «＋ Новий» прямо з товару); у товарі лишаються лише SKU постачальника, закупівельна ціна й посилання. «Товари за SKU постачальника» теж обирають постачальника зі списку.
- На сторінці «Товари» — фільтр «Усі постачальники / конкретний / без постачальника».
- Excel: колонка Supplier — назва з довідника; нові назви при імпорті автоматично створюють постачальника.
- База: нова таблиця `suppliers` (лише для адміна), `product_suppliers` тепер посилається на неї (`supplier_id`). Схема — `supabase/schema/09_suppliers.sql`.

### 25.11.2026 — Постачальники й SKU постачальника в кабінеті продавця
- У редакторі товару новий блок **«🏭 Постачальник»**: постачальник (з підказками з уже введених), **SKU постачальника**, закупівельна ціна, посилання на товар у постачальника. Автоматично рахується націнка й маржа.
- На сторінці «Товари» — рядок **«＋ Товар за SKU постачальника»**: вводите постачальника й SKU → якщо такий товар уже є, він відкривається; якщо ні — створюється новий товар із заповненими даними постачальника. У списку під кодом товару видно 🏭 SKU постачальника; пошук працює і за SKU постачальника, і за назвою постачальника. Попередження, якщо такий SKU постачальника вже є в іншому товарі.
- **Excel:** у експорті й шаблоні нові колонки Supplier, Supplier SKU, Cost price, Supplier URL; при імпорті товар шукається також за Supplier SKU (можна оновлювати закупівельні ціни з прайсу постачальника).
- Безпека: ці дані зберігаються в окремій таблиці `product_suppliers`, яку може читати лише адмін (з 2FA). Покупці й відвідувачі сайту їх не бачать — перевірено. Структура — `supabase/schema/09_suppliers.sql`.

### 25.11.2026 — Інвойс: блок «Bill from» з адресою магазину
- В інвойсі додано блок **Bill from**: CozyHouseVibe, 1835 NW 112th Avenue, Bay #178, Miami, FL 33172, United States, email (береться з Налаштування → Контакти). «Bill to» лишається покупцем — так за стандартом рахунку.

### 25.11.2026 — Інвойс доступний для всіх замовлень
- Кнопка «🧾 Invoice» у My orders тепер є в кожному замовленні (крім скасованих), а не лише після оплати. Неоплачений інвойс показує «Payment: Awaiting payment», «Balance due» дорівнює сумі замовлення, і є примітка, що посилання на оплату прийде на email. Після оплати той самий інвойс показує «Paid», дату й суму оплати та Balance due $0.
- Дата інвойсу — дата замовлення.

### 25.11.2026 — Кабінет покупця повністю англійською
- У покупця в My orders було «Shipped with Інший»: служба доставки й спосіб оплати зберігались українською, бо їх обирають у кабінеті продавця. Тепер кабінет продавця лишається українським, але в замовлення записує англійські значення: служба «Інший» → **Other**, оплата «Банківський переказ / Готівка / Інше / Payoneer (посилання на оплату)» → **Bank transfer / Cash / Other / Payoneer (payment link)**.
- Назву іншої служби доставки кабінет приймає лише англійською (її бачить покупець).
- Для старих замовлень сайт сам перекладає ці значення англійською (в історії замовлень, трекінгу й інвойсі). У базі замовлення CHV-261124-6241 виправлено: «Інший» → «Other».

### 25.11.2026 — Інвойс можна скачати PDF-файлом
- На сторінці інвойсу (кабінет покупця → My orders → «🧾 Invoice») кнопка **«⬇ Download PDF»** — одразу завантажує файл `CozyHouseVibe-Invoice-<номер>.pdf` (формат Letter). Кнопка «🖨 Print» залишилась.
- Бібліотека для PDF (html2pdf.js 0.10.1, cdnjs, з перевіркою цілісності SRI) завантажується лише при натисканні кнопки — на швидкість сайту не впливає.
- Інвойс з’являється, коли замовлення позначене як оплачене.

### 25.11.2026 — Податок з продажів за штатом доставки (усі штати)
- Податок тепер рахується для **кожного штату**, куди їде замовлення: ставка штату + середній місцевий податок за даними Tax Foundation на 1 липня 2026 (напр. AZ 8.54%, CA 9.03%, NY 8.54%, TX 8.2%, NJ 6.625%; FL — 7% як у Маямі-Дейд). У штатах без податку з продажів (AK, DE, MT, NH, OR) — 0%, і на оформленні це видно: «no sales tax in OR».
- Ставки можна змінити в Кабінет → Налаштування → «🚚 Доставка і податок» (рядки `XX=ставка`).
- Сповіщення в Telegram про нове замовлення тепер показує розбивку: товари, доставка, податок (штат і %), разом, а також місто й штат.
- Точна ставка залежить від міста/ZIP; тут — середня по штату. Де бізнес зобов’язаний сплачувати зібраний податок — уточнити з бухгалтером.

### 25.11.2026 — Виправлено: сповіщення в Telegram іноді не доходили
- Замовлення CHV-261125-7177 не прийшло в Telegram: сервер Telegram відповідав довше за 5 секунд (ліміт очікування в базі), і повідомлення губилося. Ліміт збільшено до 15 секунд для всіх сповіщень (замовлення, повідомлення, чат, закінчення товару, заявки на повернення, підключення бота).
- Пропущене сповіщення про CHV-261125-7177 надіслано повторно (Telegram підтвердив доставку).

### 25.11.2026 — Прибрано безкоштовну доставку від $100
- Доставка Standard тепер завжди **$12**, незалежно від суми замовлення (Express — $25, якщо ввімкнена). Опцію «безкоштовна доставка від суми» прибрано повністю: з розрахунку в базі даних, кошика, оформлення, картки товару й налаштувань кабінету.
- Верхня смуга сайту: «Ships within 1–2 business days · 14-day returns» (змінюється в Налаштування → «Текст у верхній смузі»). Зі сторінки Shipping & payment прибрано «Free on orders over $100».

### 25.11.2026 — Позначка авторських прав (All rights reserved)
- Додано файл `LICENSE`: код, дизайн, тексти, фото й назва CozyHouseVibe — власність магазину; копіювати чи використовувати без письмового дозволу заборонено. Те саме — у README і в коді сторінок магазину й кабінету.
- Репозиторій можна тримати публічним: перевірено, що в ньому немає паролів, токенів чи секретних ключів (лише публічний ключ Supabase, який і так видно на сайті).

### 25.11.2026 — Доставка $12, податок з продажів, інвойс, повернення з фото, база покупців
- **Доставка:** лише Standard (3–5 робочих днів) за **$12**, безкоштовно від $100. **Express (1–2 дні, $25) вмикається й вимикається** в Кабінет → Налаштування → «🚚 Доставка і податок» (зараз вимкнена). Ціни й поріг змінюються там же.
- **Податок з продажів (sales tax):** рахується за штатом доставки — Флорида **7%**, інші штати 0% (ставки змінюються в налаштуваннях у форматі `FL=7`). На оформленні видно окремі рядки: товари, доставка, «Estimated sales tax (FL 7%)», разом. Суму, доставку й податок рахує база даних — підробити в браузері неможливо; у замовленнях зберігаються окремо (`subtotal`, `shipping`, `tax`, `tax_rate`).
- **Адреса:** поле «Street address (house number and street)» обов’язкове й має містити номер будинку; «Apartment, suite, unit, floor» — необов’язкове.
- **Інвойс:** після оплати в кабінеті покупця (My orders) з’являється кнопка «🧾 Invoice» — сторінка рахунку з усіма сумами, яку можна роздрукувати або зберегти в PDF.
- **Повернення (14 днів):** у My orders кнопка «↩ Return items» — вибір товарів і кількості, причина (Found a better price / Item arrived in poor condition / Defective item / Doesn’t look as expected), фото або відео (обов’язково), підтвердження збереження товарного вигляду й упаковки. Брак або поганий стан — повернення безкоштовне (наша етикетка), інші причини — доставку оплачує покупець. Нова таблиця `return_requests`, приватне сховище фото `return-media`, сповіщення в Telegram.
- **Кабінет → «🔁 Повернення»:** заявки з фото/відео, сума до повернення, кнопки «Схвалити / Відхилити / Товар отримано / Кошти повернено», готові листи покупцю; при «отримано» товар повертається на склад. На дашборді — дія «Заявки на повернення». Причини повернення в замовленнях оновлено.
- **Сторінки Returns & Refunds і Shipping & payment** переписано під нові правила (оновлено в налаштуваннях магазину в базі).
- **Покупці:** у списку тепер адреса; кнопка «⬇ Експорт в Excel» — усі покупці з ім’ям, email, телефоном, адресою, кількістю замовлень і сумою.
- **Виправлено:** форма «Налаштування» в кабінеті зберігала лише блок «Магазин» — через помилку в розмітці (була з початку) зміни банера, контактів, сторінок і юридичних текстів не зберігались. Тепер зберігаються всі поля.
- Структура бази в `supabase/schema` оновлена (04, 01, 06, новий 08_returns.sql).

### 25.11.2026 — Дашборд за першим макетом, бокове меню можна сховати
- Дашборд перебудовано за затвердженим макетом: угорі «Доброго ранку! Стан магазину: …» з поясненням, що прострочено; зліва «Дії» і «Комунікації»; праворуч один блок **«Огляд показників»** з 12 плиток:
  - продажі за період (з сумою за сьогодні й міні-графіком), відкриті замовлення, повідомлення покупців, відгуки, оплати, склад;
  - замовлення, продано товарів, середній чек, повернення, скасовано, стан Telegram-сповіщень.
- Нижче — графік «Продажі по днях» і «Статистика повернень» (кількість, товари, сума й відшкодування, частка, причини). Вибір періоду, включно зі своїм, залишився.
- **Бокове меню можна сховати** кнопкою «« Сховати меню» і повернути кнопкою ☰. Вибір запам'ятовується; зі схованим меню сторінка ширша, і плитки дашборду стають у 6 колонок, як на макеті.

### 25.11.2026 — Кабінет продавця: новий Дашборд і розділення на модулі
- **«Огляд» тепер «📊 Дашборд»** у стилі Amazon Seller Central (бокове меню залишилось як було):
  - **Вибір періоду:** Сьогодні (графік по годинах), 7 / 30 / 90 днів або «Свій період» з датами «з… по…» (довгі періоди — графік по тижнях).
  - **Продажі за період:** сума замовлень, кількість замовлень, продано товарів (шт.), середній чек — зі зміною до попереднього такого ж періоду; графік продажів.
  - **Статистика повернень:** кількість повернень, повернено товарів (шт.), сума повернених замовлень і скільки відшкодовано, частка повернень (%), причини повернень.
  - **«Дії»** — що зробити зараз (відправити замовлення, відповісти в чаті, нові повідомлення, очікує оплати, відгуки на модерації, поповнити склад), кожна веде у свій розділ.
  - **«Зараз у магазині»:** відкриті замовлення (нові / підтверджені / у дорозі), оплати й неоплачені, склад, рейтинг відгуків, повідомлення покупців, скасовані.
  - **«Комунікації»** — останні повідомлення з чату, форми й відгуки; **«Стан магазину»** — «Добрий» або «Потребує уваги» (прострочена відправка, чат без відповіді понад добу, товар закінчився).
  - Списку товарів на дашборді немає (прибрано «Топ товарів» і «Без продажів»).
- Код кабінету (один файл на 120 КБ) розділено на модулі за розділами: дашборд, замовлення, товари, Excel, категорії, покупці, підтримка, відгуки, SEO, налаштування, журнал і копії (`src/seller/admin/`). Для роботи нічого не змінилося — перевірено всі розділи.

### 25.11.2026 — Структура бази даних збережена в репозиторії
- Нова папка `supabase/`: опис усієї структури бази (таблиці, правила доступу, тригери, функції), розбитий за розділами — основа, клієнти, товари, відгуки, замовлення, підтримка (форма й чат), налаштування, Telegram-сповіщення.
- Без даних клієнтів і без секретів. Файли перевірено на живій базі в тестовому режимі (з відкатом) — виконуються без помилок; у самій базі нічого не змінено.
- Тепер базу можна відновити з нуля, а зміни структури матимуть історію, як і код.

### 25.11.2026 — Код вітрини й кабінету продавця розділено
- Вихідний код розкладено на три частини: `src/shared/` (спільне: підключення до Supabase, дані товарів, переклади, фото, стилі), `src/store/` (тільки вітрина: сторінки, кошик, checkout, акаунт покупця, чат), `src/seller/` (тільки кабінет продавця: адмін-розділи, вхід з 2FA, власний запуск і обробка подій).
- Кабінет більше не містить коду вітрини (кошик, checkout, чат тощо), а вітрина не містить жодних перевірок «чи це кабінет». Тепер зміни в одній частині не зачіпають іншу.
- Для покупців і для продавця нічого не змінилося: адреси, дані, вхід і функції ті самі. Перевірено локально: усі сторінки вітрини, кошик, Buy now, пошук, чат, сторінка входу в кабінет, усі розділи кабінету, фільтри.

### 24.11.2026 — Адреса в юридичних сторінках
- У Privacy Policy і Terms of Service замість «[Business address]» тепер адреса магазину: 1835 NW 112th Avenue, Bay #178, Miami, FL 33172. Береться автоматично з Налаштування → Контакти → «Адреса» (у текстах — позначка {address}).
- Ще потрібно замінити: [Business legal name] і [State].

### 24.11.2026 — SEO, меню з категоріями, адреса у футері
- **Кабінет → «🔎 SEO»:** SEO головної сторінки (заголовок, опис) і для кожного товару — SEO-заголовок, мета-опис, підпис до фото (alt) з лічильниками символів; прев'ю «як у Google»; оцінка 0–4 (заголовок, опис, alt, довжина опису товару) і фільтр «Потребують уваги».
- **На сайті:** для кожної сторінки свій заголовок вкладки й мета-опис (товар, категорія, сторінки), прев'ю для соцмереж (Open Graph з фото), розмітка товару для Google (ціна, наявність, артикул, рейтинг).
- **Меню вгорі:** Home, All products і всі категорії товарів (оновлюються автоматично). Shipping & payment, Our story і Contacts — у футері (колонка Help і Contacts).
- **Адреса** у футері й на сторінці Contacts: 1835 NW 112th Avenue, Bay #178, Miami, FL 33172. Змінюється в Налаштування → Контакти → «Адреса».
- База: колонки `products.seo_title`, `seo_description`, `image_alt`; адреса в налаштуваннях магазину.

### 24.11.2026 — Власний порядок товарів на сайті
- Кабінет → Товари → «Сортування» → **«Мій порядок на сайті»**: біля кожного товару номер позиції й стрілки ↑ ↓. Порядок зберігається в базі одразу.
- На сайті в каталозі (сортування за замовчуванням «Popular») товари показуються саме в цьому порядку; товари без позиції — після впорядкованих (спочатку ті, що в наявності).
- База: колонка `products.position`.

### 24.11.2026 — Сортування товарів у кабінеті
- Кабінет → Товари: список «Сортування» — спочатку нові, **залишок: менше → більше** (товари, що закінчуються, — угорі), залишок: більше → менше, назва, ціна, код (SKU). Сортування зберігається разом із пошуком, категорією та фільтрами «Закінчуються» / «Немає».

### 24.11.2026 — Сторінка замовлення, оплата, код товару, банер без кнопок
- **Сторінка замовлення в кабінеті** (натиснути номер замовлення в списку): товари з фото, варіантами й кодом; покупець з кнопками «копіювати»; адреса у форматі для етикетки з кнопкою «📋 Скопіювати адресу» і «✏️ Виправити»; статус, відправка, трек-номер і дата доставки; пакувальний лист; **📝 нотатки** (бачите лише ви); **історія** (оформлення, зміни статусу, оплати, адреси — хто й коли).
- **💳 Оплата окремо від доставки:** Не оплачено → Оплачено (спосіб, сума, дата, ID платежу) → Частково повернено / Кошти повернено. Кнопка «✓ Оплачено $…», форма повернення коштів з перевіркою суми. У списку замовлень — позначка оплати й фільтр «💳 Не оплачені». Нові замовлення завжди «Не оплачено».
- **✉️ Готові листи покупцю англійською:** посилання на оплату, оплату отримано, замовлення відправлено (з трек-номером і датою доставки), прохання про відгук — відкривають пошту з готовим текстом.
- **Покупець бачить оплату** у «My orders» і «Track your order»: «Awaiting payment — we’ll email you a secure payment link» / «Payment received» / «Refunded».
- **Код товару (SKU, «Item #»)** на сайті: сторінка товару, швидкий перегляд, кошик, міні-кошик, оформлення, «My orders», «Track your order».
- **Кабінет → Товари:** окрема колонка «Код (SKU)», яку можна змінювати прямо в таблиці (дублікати не допускаються); пошук товарів і **замовлень** за кодом товару.
- **Банер без кнопок:** увесь банер клікабельний і веде в каталог. Кнопки можна повернути: Налаштування → Головна сторінка → «Показувати кнопки на банері».
- База: колонки оплати й `admin_note` у `orders`, журнал змін фіксує оплату й зміну адреси, `track_order` повертає статус оплати.

### 24.11.2026 — Імпорт/експорт товарів через Excel і контроль залишків
- **Кабінет → Товари → «⬇ Експорт в Excel»:** усі товари у файл `.xlsx` (ID, артикул, назва, категорія, ціна, стара ціна, залишок, на сайті, хіт, описи, характеристики, варіанти, посилання на фото).
- **«⬆ Імпорт з Excel»:** файли .xlsx, .xls, .csv (Excel, Google Таблиці, Numbers). Товари шукаються за ID, потім за артиклом; не знайдено — створюється новий; нові категорії створюються автоматично. Порожня клітинка = поле не змінюється. Перед збереженням — таблиця «що зміниться» (було → стане), список рядків з помилками, які буде пропущено. Є шаблон з аркушем «Інструкція».
- **Залишки:** товари із залишком на порозі або нижче підсвічуються жовтим, без залишку — червоним, з позначками «мало» / «немає»; фільтри «⚠️ Закінчуються» і «❌ Немає»; лічильник біля «Товари» в меню; на Огляді плитка «закінчуються / немає» веде до списку.
- **Поріг** задається в Налаштування → Магазин → «Поріг «закінчується», шт.» (за замовчуванням 3).
- **Telegram:** «⚠️ Закінчується: … залишилось N шт.», коли залишок опускається до порогу, і «❌ Закінчився товар», коли стає 0 — після продажу або ручної зміни; без повторів на кожен продаж.
- Модуль Excel (SheetJS 0.18.5) завантажується лише при імпорті/експорті, з перевіркою цілісності файлу.
- База: тригер `products_low_stock` (`private.notify_low_stock`).

### 24.11.2026 — Новий головний банер (варіант A)
- Головний банер тепер на всю ширину: велике живе фото інтер'єру, ліворуч заголовок, текст і кнопки «Shop now» та «Our story». На телефоні — окреме вертикальне фото, текст унизу, кнопки на всю ширину.
- Фото: кераміка, ваза й книги на комоді — автор Priscilla Du Preez, Unsplash (https://unsplash.com/photos/IUGQc0ak7c0), безкоштовно для комерційного використання за Unsplash License. Файли `images/hero-banner.webp` (~230 КБ) і `images/hero-banner-mobile.webp` (~140 КБ).
- **Кабінет → Налаштування → «Головна сторінка»:** фото для комп'ютера, окреме фото для телефона, текст кнопки, куди веде кнопка (усі товари, категорія, новинки, Our story) і «головна точка фото» (що не обрізати на різних екранах).

### 24.11.2026 — Кнопка «Buy now»
- На сторінці товару й у швидкому перегляді під «Add to cart» з'явилась кнопка **«Buy now»**: одразу відкриває оформлення замовлення лише з цим товаром (з обраними кольором/розміром і кількістю).
- Кошик при цьому не змінюється: на оформленні видно «⚡ Buy now: you’re checking out just this item. Your cart is saved — go to cart», а після замовлення товари в кошику лишаються.
- Без вибору обов'язкових варіантів купити не можна — сайт попросить обрати колір/розмір. Для товарів, яких немає в наявності, кнопка прихована.

### 24.11.2026 — Карусель фото товару
- **Сторінка товару:** фото гортаються пальцем на телефоні, стрілками ‹ › на комп'ютері (з'являються при наведенні) і клавішами ← →; лічильник «2 / 4», крапки внизу, мініатюри під фото підсвічують поточне фото.
- **Перегляд на весь екран:** натискання на фото або кнопку ⤢ у кутку — фото на темному фоні з гортанням, мініатюрами, клавішами ← → і Esc.
- **Швидкий перегляд (Quick view):** така сама карусель.
- **Картки в каталозі:** при наведенні миші показується друге фото товару, а в кутку — «N photos», якщо фото кілька.
- Кілька фото на товар додаються як і раніше: Кабінет → Товари → Редагувати → «Фото» (можна вибрати кілька файлів одразу, перше фото — головне, порядок змінюється стрілками).

### 24.11.2026 — Дата доставки та інші служби доставки
- **Кабінет → Замовлення → «📦 Відправити»:** нове поле «📅 Очікувана дата доставки» (підставляється автоматично: Express +2 робочі дні, Standard +5, можна змінити). Для «Інший» з'являється поле «Назва служби доставки», а в трек-номер можна вписати внутрішній номер служби.
- Для підтверджених і відправлених замовлень дату доставки можна змінити прямо в таблиці замовлень. Внутрішні номери, які не відстежуються онлайн, позначені «(не відстежується)».
- **Фактична дата доставки** ставиться автоматично, коли статус змінюється на «Виконане» (і прибирається, якщо статус повернути назад).
- **Покупець бачить** у «My orders» і на «Track your order»: «📅 Estimated delivery: Sat, Nov 28», службу доставки й номер; для служб без онлайн-відстеження — пояснення, що статус оновить магазин; після доставки — «✓ Delivered on …».
- База: колонки `orders.delivery_eta`, `orders.delivered_at`; оновлено `order_status_change`, `prepare_order`, `track_order`.

### 24.11.2026 — Обов'язкові поля при оформленні, трекер замовлення, без самовивозу
- **Самовивіз прибрано:** у способах доставки лишились Standard (3–5 днів) і Express (1–2 дні); рядок про самовивіз прибрано й зі сторінки «Shipping & payment».
- **Оформлення замовлення:** обов'язкові ім'я, **email**, телефон, адреса, місто, **штат** (список штатів США) і **ZIP**; квартира/офіс — необов'язково, країна — United States. Підказки під полями: неправильний email, телефон менше 10 цифр, ZIP не з 5 цифр. Те саме перевіряє база — замовлення без цих даних не створиться. Email зберігається малими літерами.
- **Трекер у кабінеті покупця («My orders»):** шкала Order placed → Confirmed → Shipped → Delivered з датами, перевізник і трек-номер з кнопкою «Track package ↗», товари з варіантами й адреса доставки.
- **Сторінка «Track your order»** для гостей без акаунта: номер замовлення + email → статус, трек-номер і товари. Посилання — у футері (Help) і на сторінці після оформлення замовлення (номер підставляється сам). Знайти чуже замовлення без правильного email не можна.
- База: оновлено перевірку замовлень (`private.prepare_order`), нова функція `track_order`; у налаштуваннях магазину змінено способи доставки й текст сторінки доставки.

### 24.11.2026 — Сповіщення про чат після відповіді продавця
- Якщо покупець пише знову після вашої відповіді, сповіщення в Telegram приходить завжди (раніше могло пропуститись, якщо минуло менше 10 хв). Без сповіщення лишаються тільки швидкі повідомлення підряд, на які ви ще не відповіли.
- Посилання «Відповісти» в сповіщенні відкриває одразу потрібну розмову.
- Зміна в базі (`private.notify_chat`), файли сайту не змінювались.

### 24.11.2026 — Сповіщення в Telegram підключено
- Бот @cozyhousevibe_orders_bot підключено, тестове сповіщення доставлено.
- Виправлено: повторне збереження того самого токена в Налаштуваннях більше не скидає підключення (раніше після цього сповіщення вимикались). Кабінет показує «Цей токен уже збережено — підключення не змінилось».

### 24.11.2026 — Виправлено підключення сповіщень у Telegram
- Кнопка «Підключити» в Налаштуваннях видавала помилку: база чекала відповіді від Telegram лише 1 секунду. Тепер очікування до 15 секунд (зміна в базі, функція `seller_link_telegram`; файли сайту не змінювались).
- Тестове повідомлення бота тепер пояснює, що приходитиме: замовлення, повідомлення з форми «Contact us» і з чату на сайті.

### 24.11.2026 — Зірки видно й у товарів без відгуків
- Товари без відгуків тепер показують сірі порожні зірки: на картках — «☆☆☆☆☆ (0)», у швидкому перегляді — «No reviews yet», на сторінці товару — «No reviews yet · Write a review» (натискання прокручує до блоку відгуків). Щойно з'являється перший опублікований відгук, зірки заповнюються за середньою оцінкою.

### 24.11.2026 — Чат на сайті
- **Кнопка «Chat with us»** у правому нижньому куті на кожній сторінці магазину (на телефоні — кругла кнопка, чат відкривається на весь екран).
- Покупець пише без реєстрації: ім'я й email необов'язкові (email — щоб можна було відповісти листом, якщо він пішов із сайту). Розмова зберігається в його браузері: повернувшись, він бачить історію і нові відповіді; непрочитані відповіді показуються червоним лічильником на кнопці.
- **Кабінет продавця → «💬 Чат»:** список розмов (непрочитані позначені й рахуються в меню), листування, відповідь (Enter — надіслати), «✉️ Відповісти листом», закрити / видалити розмову, сторінка сайту, з якої написав покупець. Покупець бачить відповідь за кілька секунд, якщо сайт відкритий.
- **Сповіщення в Telegram** про нове повідомлення в чаті (перше в розмові або після 10 хв тиші) — працює, коли сповіщення підключено в Налаштуваннях.
- **Безпека:** кожен відвідувач має випадковий секретний ключ і бачить лише свою розмову; прочитати чужі чати чи писати від імені магазину неможливо; обмеження проти спаму (20 повідомлень за 10 хв у розмові).
- Privacy Policy за замовчуванням тепер згадує повідомлення в чаті.
- База: таблиці `chat_threads`, `chat_messages`, функції `chat_send`, `chat_fetch`.

### 24.11.2026 — Варіанти товару, відгуки із зірками, юридичні сторінки, історія бренду
- **Email магазину:** замість демо-адреси тепер `cozyhousevibe3@gmail.com` (футер, Contacts, юридичні сторінки).
- **Варіанти товару (колір, розмір):** у кабінеті продавця в редакторі товару новий блок «Варіанти» — назва параметра й значення через кому (до 5 параметрів). На сторінці товару й у швидкому перегляді покупець обирає кожен параметр кнопками; без вибору додати в кошик не можна. Різні варіанти — окремі рядки в кошику. Обраний варіант видно в кошику, замовленні, кабінеті продавця, пакувальному листі, «My orders» і сповіщенні в Telegram. База перевіряє, що варіант справді існує. Залишок поки спільний для всіх варіантів товару.
- **Відгуки із зірками:** на сторінці товару — середня оцінка, розподіл за зірками і список відгуків; зірки й кількість відгуків на картках товарів. Написати відгук може лише покупець з акаунтом (один відгук на товар); позначка «✓ Verified purchase» ставиться автоматично, якщо він купував цей товар. Відгук з'являється на сайті лише після схвалення в кабінеті: новий розділ «⭐ Відгуки» (нові / опубліковані / відхилені, лічильник нових у меню).
- **Юридичні сторінки:** Privacy Policy, Terms of Service, Returns & Refunds (шаблони для США), посилання у футері в новій колонці «Help», на сторінці товару (повернення) і при оформленні замовлення. Тексти редагуються в кабінеті: Налаштування → «Юридичні сторінки». ⚠️ Потрібно замінити [Business legal name], [Business address], [State].
- **Історія бренду:** сторінка «Our story» (замість «About») — великий заголовок з фото, історія, блоки «Our promise to you» з іконками, заклик до покупок. Редагується в кабінеті: Налаштування → «Історія бренду».
- **Логотип у футері** поруч із назвою магазину.
- Скрипт збирання `src/build.py` тепер працює й без Node.js — через JavaScriptCore, вбудований у macOS.
- База: колонка `products.options`, таблиця `reviews` з правилами доступу (RLS) і модерацією, оновлено перевірку замовлень і сповіщення в Telegram.

### 24.11.2026 — Прибрано телефон магазину
- Телефон `+1 (000) 000-0000` прибрано з сайту: футер, сторінка Contacts і сторінка після замовлення. Зв'язок із магазином — через email і форму «Contact us».
- Зміна в налаштуваннях магазину (Supabase → `store_settings`), файли сайту не змінювались.
- Телефон покупця при оформленні замовлення залишається обов'язковим (потрібен перевізнику).

### 24.11.2026 — Аналітика, повернення, покупці, повідомлення
- **Огляд з аналітикою:** продажі, кількість замовлень, середній чек і продані одиниці за 7 / 30 / 90 днів з порівнянням із попереднім періодом; графік продажів по днях; лічильники «чекають відправлення» і «нові повідомлення».
- **Топ товарів** за виручкою й кількістю та список **«Без продажів»** — товари в наявності, які ніхто не купив за період.
- **Повернення:** кнопка «↩ Повернення» для відправлених/виконаних замовлень, причина (пошкоджено, не той товар, не відповідає опису, передумав, інше) і коментар. Товари автоматично повертаються на склад; покупець бачить статус «Returned».
- **Покупці:** список усіх покупців (з акаунтом і гостей, об'єднаних за email/телефоном) — контакти, місто, кількість замовлень, сума покупок, остання покупка, позначка «постійний»; пошук; кнопка «Замовлення» відкриває замовлення цього покупця.
- **Повідомлення:** на сайті на сторінці Contacts з'явилася форма **«Contact us»** (ім'я, email, номер замовлення, повідомлення; захист від спаму). Повідомлення приходять у кабінет у розділ «✉️ Повідомлення» (вхідні / нові / відповіли / архів, лічильник нових у меню) і в Telegram, якщо сповіщення підключено. Кнопка «Відповісти» відкриває лист покупцю.
- **Вихідний код** сайту й кабінету додано в папку `src/` разом зі скриптом збирання `build.py`.
- Онлайн-оплату карткою (Stripe) відкладено: Stripe поки не відкриває акаунти з України.

### 24.11.2026 — Кабінет продавця: склад, відправлення, пакувальні листи, сповіщення
- **Автоматичне списання залишків:** при замовленні залишок товару зменшується, при скасуванні замовлення — повертається на склад. Замовити більше, ніж є, неможливо — покупець бачить «Only N left of …».
- **Захист цін:** сума й ціни замовлення тепер рахуються в базі за поточним каталогом, а не беруться з браузера покупця.
- **Відправлення з трек-номером:** кнопка «📦 Відправити» → перевізник (USPS, UPS, FedEx, DHL, інший) і трек-номер → статус «Відправлене». Покупець бачить трек-номер і посилання «track package» у кабінеті «My orders».
- **Фільтр «Потребують відправлення»** (нові й підтверджені) відкривається за замовчуванням; **пошук** за номером, іменем, телефоном або email.
- **Пакувальний лист (🖨):** аркуш для друку з адресою, товарами, артикулами й кількістю — вкласти в посилку.
- **Сповіщення в Telegram** про кожне нове замовлення (номер, товари, сума, покупець, посилання в кабінет). Налаштування: Кабінет → Налаштування → «Сповіщення в Telegram». Токен бота зберігається зашифрованим у базі.
- Кабінет більше не перезаписує залишки, змінені замовленнями: зберігаються лише поля, які продавець справді змінив; каталог у кабінеті оновлюється автоматично.

### 24.11.2026 — Кабінет продавця (Seller Central)
- Адмін-панель доступна за окремою адресою: **https://sashaantonyuk2-pixel.github.io/cozy-house/seller/** (за рішенням власника — у підпапці репозиторію магазину). На сторінках магазину посилань на неї немає.
- Вхід: email + пароль, потім **обов'язковий код 2FA** із застосунку-автентифікатора (Google Authenticator, Microsoft Authenticator, Authy). При першому вході — налаштування через QR-код.
- Доступ мають лише акаунти, позначені в базі як продавець. Інші бачать «Немає доступу».
- Розділи: Огляд, Замовлення (контакти покупця, адреса, зміна статусу), Товари (ціни, залишки, фото, описи, характеристики), Категорії, Налаштування, Журнал дій, Резервні копії.
- Зміни зберігаються в базі одразу й з'являються в магазині; стан видно вгорі («✓ Усі зміни збережено»).
- Захист сторінки: автоматичний вихід після 30 хв бездіяльності або при закритті браузера, сесія не переноситься в інші вкладки, сторінка не індексується пошуковиками, не відкривається всередині чужих сайтів, обмежено звідки сторінка може завантажувати скрипти й куди надсилати дані.

### 23.11.2026 — Товари в базі даних, адмінка винесена окремо
- Товари, категорії й налаштування магазину тепер зберігаються в базі Supabase (таблиці `products`, `categories`, `store_settings`). Магазин завантажує їх звідти, тож зміни з кабінету продавця з'являються на сайті без перевикладання файлів. Якщо база недоступна, показується вбудована копія каталогу.
- З сайту магазину **повністю прибрано код адмін-панелі** і посилання «Admin». Кабінет продавця буде окремим сайтом (`cozy-house-seller`, згодом `seller.cozyhousevibe.com`).
- Демо-фото товарів лежать окремими файлами в папці `images/`.
- Безпека в базі: змінювати товари, ціни, категорії, налаштування й статуси замовлень може лише акаунт продавця **з підтвердженим двофакторним входом (2FA)**. Без коду з телефону навіть з правильним паролем змінити нічого не можна.
- Замовлення не можна видалити чи змінити їх суму — лише статус. Усі зміни записуються в незмінний журнал дій (`audit_log`).
- Фото товарів, які завантажує продавець, зберігаються в Supabase Storage (`product-images`, лише JPG/PNG/WebP до 5 МБ).

### 23.11.2026 — Меню акаунта «Account ▾» (варіант D)
- У шапці кнопка «Hello, sign in / Account ▾» (після входу — «Hi, ім'я / Account ▾»).
- При наведенні (на комп'ютері) або натисканні (на телефоні) відкривається меню: для гостя — кнопка **Sign in**, посилання «New customer? Start here» (реєстрація), My orders, My details, Wishlist; після входу — ім'я й email, ті самі посилання й кнопка **Sign out**.
- Меню закривається кліком поза ним, клавішею Esc або при переході на іншу сторінку.

### 23.11.2026 — Помітний вхід в особистий кабінет
- У шапці біля іконки акаунта тепер є підпис «Hello / Sign in», а після входу — «Hi, ім'я / My account» (на комп'ютері).
- У мобільному меню додано пункт «Sign in / Register» («My account» після входу).
- Виправлено великі відступи між пунктами мобільного меню.

### 23.11.2026 — Акаунти покупців і база даних
- Підключено базу даних **Supabase** (PostgreSQL), проєкт `cozyhousevibe`, регіон США (us-east-1), безкоштовний план.
- Таблиці: `profiles` (ім'я, телефон, адреса покупця) і `orders` (замовлення: номер, покупець, товари, сума, статус). Логіни й паролі зберігає Supabase Auth окремо й захищено.
- Правила доступу (RLS): гість може лише створити замовлення; покупець бачить і змінює тільки свій профіль і бачить тільки свої замовлення; змінити статус замовлення чи чужі дані не можна.
- На сайті: іконка акаунта в шапці, сторінки **Sign in / Create account / Forgot password**, кабінет «My details» (адреса для доставки) і «My orders» (історія зі статусами), Sign out.
- Оформлення замовлення: для покупців з акаунтом дані підставляються автоматично; гостям — підказка «Sign in for faster checkout». Додано поля State і ZIP.
- Усі замовлення (і гостей, і покупців з акаунтом) тепер зберігаються в базі — їх видно в Supabase → Table Editor → `orders`.

### 23.11.2026 — Нові фото товарів в одному стилі
- Намальовані ілюстрації замінено на фотореалістичні студійні знімки (3D-рендер): однаковий світлий фон, кам'яна підставка, м'яке бокове світло — усі 8 демо-товарів в одному стилі.
- Нове головне фото на першому екрані: лавка з вазою, свічкою, чашкою й лампою, кошик і рослина поруч.
- Фото категорій оновились автоматично (беруться з першого товару категорії).
- Фото стиснуті у WebP — усі разом важать ~140 КБ, сайт завантажується швидко.
- Це демо-фото: їх варто замінити справжніми фото ваших товарів, коли вони будуть.

### 23.11.2026 — Пошук, швидкий перегляд, фільтри, міні-кошик
- **Пошук як в Amazon** у шапці на кожній сторінці: вибір категорії, підказки під час введення (запит, запит у категорії, товари з фото й ціною), виділення збігів, прощає помилки й множину (pilows → Pillow, vases → Vase), керування стрілками/Enter/Esc, останні пошуки. Сторінка результатів «Results for …» з сортуванням «Best match».
- **Швидкий перегляд**: кнопка «Quick view» на картці товару відкриває вікно з фото, ціною, наявністю, кількістю й кнопкою «Add to cart» без переходу на сторінку товару. На телефоні відкривається знизу.
- **Фільтри в каталозі**: бічна панель (на телефоні — кнопка «Filters» і висувна панель) з категоріями й кількістю товарів, діапазонами цін і полями Min/Max, «In stock only». Активні фільтри показуються плашками з ×, є «Clear all». Товари показуються по 12 з кнопкою «Show more».
- **Міні-кошик**: після «Add to cart» і при натисканні на іконку кошика праворуч виїжджає панель зі списком товарів, зміною кількості, видаленням, сумою, прогресом до безкоштовної доставки й кнопками Checkout / View cart.
- Виправлено: на телефоні таблиця товарів в адмінці розтягувала сторінку.

### 23.11.2026 — Журнал змін
- Додано цей файл `CHANGELOG.md`.
- Налаштовано автоматичне ведення журналу: кожне оновлення сайту, залите без запису тут, GitHub додає сюди сам (`.github/workflows/changelog.yml`).

### 23.11.2026 — Посилання на сайт у README
- Угорі README тепер є посилання «Open the store», щоб відкривати сайт прямо зі сторінки репозиторію.

### 23.11.2026 — Перша версія магазину
- Магазин для покупців англійською, ціни в доларах ($).
- Головна сторінка, каталог з пошуком, категоріями й сортуванням, сторінки товарів з фото та характеристиками.
- Обране, кошик, оформлення замовлення (ім'я, телефон, доставка, оплата).
- Сторінки Shipping & payment, About, Contacts. Адреси магазину на сайті немає — лише час роботи.
- Демо-товари (8 шт.) з ілюстраціями — тимчасові, до заміни на реальні.
- Адмін-панель у репозиторій не входить, зберігається окремо.
