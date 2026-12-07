# Сторінки сайту — що де знаходиться

Карта всіх сторінок магазину і Seller Central: адреса, файл з кодом, чи має сторінка окрему адресу для Google.
**Змінюєш або додаєш сторінку → онови цю таблицю** і запиши зміну в `CHANGELOG.md` (як і для бази даних у `supabase/README.md`).

Сайт: https://sashaantonyuk2-pixel.github.io/cozy-house/ (далі — `…/`).

## Як влаштовано

Магазин — **один застосунок**: `index.html` + `assets/store.*.js` (код) + `assets/store.*.css` (стилі). Перехід між сторінками відбувається без перезавантаження, адреса має вигляд `…/#/product/p2`. Код береться з `src/` і збирається командою `cd src && python3 build.py`.

Google не бачить адрес з `#` як окремих сторінок. Тому для **публічних** сторінок (товари, категорії, інформаційні) GitHub автоматично створює **окремі сторінки** з нормальною адресою (`…/p/amber-table-lamp/`):
- там є власний заголовок, опис, фото для прев'ю у Facebook, розмітка для Google;
- покупець одразу потрапляє в застосунок на тому самому товарі.

Створює їх `.github/scripts/seo.py` (запускає `.github/workflows/seo.yml`) після кожного оновлення сайту і щогодини, із живого каталогу. **Руками ці файли не редагувати** — їх перезапише бот.

**Особисті сторінки** (кошик, чекаут, кабінет) окремих адрес не мають і не повинні: вони різні для кожного покупця, Google їх не індексує.

## Магазин (для покупців)

| Сторінка | Адреса в застосунку | Окрема адреса (для Google) | Код у `src/` |
|---|---|---|---|
| Головна | `…/#/` | `…/` | `store/store.js` → `viewHome` |
| Усі товари, пошук | `…/#/shop`, `…/#/shop?q=…` | — (пошук не індексується) | `store/store.js` → `viewShop` |
| Категорія / підкатегорія | `…/#/shop?cat=<id>` (перехресна: `&in=<категорія>`) | ✅ `…/c/<назва>/`, напр. `…/c/home-and-kitchen/` | `store/store.js` → `viewShop` |
| Товар | `…/#/product/<id>` | ✅ `…/p/<назва>/`, напр. `…/p/amber-table-lamp/` | `store/store.js` → `viewProduct` |
| Handmade: картини на замовлення | `…/#/paintings` | ✅ `…/paintings/` | `store/paint.js` |
| Handmade: ткацтво на замовлення | `…/#/handwoven` | ✅ `…/handwoven/` | `store/paint.js` |
| Про нас | `…/#/about` | ✅ `…/about/` | `store/store.js` → `viewAbout` |
| Контакти + форма | `…/#/contacts` | ✅ `…/contacts/` | `store/store.js` → `viewContacts` |
| Доставка й оплата | `…/#/delivery` | ✅ `…/delivery/` | `store/store.js` → `viewText` |
| Повернення (правила) | `…/#/returns` | ✅ `…/returns/` | `store/store.js` → `viewReturns` |
| FAQ | `…/#/faq` | ✅ `…/faq/` | `store/store.js` → `viewFaq` |
| Privacy policy | `…/#/privacy` | ✅ `…/privacy/` | `store/store.js` → `viewLegal` |
| Terms of service | `…/#/terms` | ✅ `…/terms/` | `store/store.js` → `viewLegal` |
| Відстеження замовлення (гості) | `…/#/track` | — | `store/store.js` → `viewTrack` |
| Обране (без входу) | `…/#/favorites` | — | `store/store.js` → `viewFavs` |
| Кошик | `…/#/cart` | — | `store/store.js` → `viewCart` |
| Оформлення замовлення | `…/#/checkout` | — | `store/store.js` → `viewCheckout` |
| Замовлення оформлено | `…/#/order?…` | — | `store/store.js` → `viewOrder` |
| Неіснуюча адреса | будь-яка | `404.html` → пошук за словами з адреси або головна | `404.html` |

### Кабінет покупця (`…/#/account/…`, лише після входу)

| Розділ | Адреса | Код у `src/` |
|---|---|---|
| Вхід / реєстрація / забули пароль / новий пароль | `#/account`, `#/account/register`, `#/account/forgot`, `#/account/reset` | `store/auth.js` |
| My orders (+ рахунок PDF) | `#/account/orders`, `#/account/invoice/<№>` | `store/orders.js` |
| Returns & refunds | `#/account/returns` | `store/orders.js` |
| Custom art (картини, ткацтво) | `#/account/art` | `store/paint.js`, `store/account.js` |
| Wishlist | `#/account/wishlist` | `store/account.js` |
| Messages | `#/account/messages` | `store/account.js`, `store/chat.js` |
| Notifications | `#/account/notifications` | `store/account.js` |
| Shipping addresses | `#/account/addresses` | `store/account.js` |
| Profile (особисті дані, вхід і безпека) | `#/account/profile` | `store/account.js` |

Спільне для всіх сторінок магазину: смуга «Coming soon» (режим розробки), шапка, меню, футер, кошик-шторка, чат (з кнопкою «End chat») — `store/body.html`, `store/store.js`, `store/chat.js`; стилі — `shared/style.css` + `store/theme.css`; дані й допоміжні функції — `shared/core.js`, підключення до бази — `shared/supabase.js`.

## Seller Central (кабінет продавця)

Окремий застосунок: `…/seller/` (файл `seller/index.html`), прихований від Google, вхід з паролем і кодом 2FA. Збирається тим самим `src/build.py`; код — `src/seller/` (вхід і синхронізація — `seller.js`, розділи — `admin/<розділ>.js`).

| Розділ меню | Адреса | Код у `src/seller/admin/` |
|---|---|---|
| Дашборд | `seller/#/admin` | `dashboard.js` |
| Сповіщення (дзвіночок → «Усі») | `#/admin/updates` | `notify.js` |
| Замовлення, посилки, закупівля | `#/admin/orders` | `orders.js`, `parcels.js`, `purchase.js` |
| Повернення | `#/admin/returns` | `returns.js` |
| Авторські роботи | `#/admin/art` | `art.js`, `artboard.js`, `artlist.js` |
| Чат | `#/admin/chat` | `inbox.js` |
| Повідомлення (форма Contact us) | `#/admin/messages` | `support.js` |
| Відгуки | `#/admin/reviews` | `reviews.js` |
| Товари (+ імпорт Excel) | `#/admin/products` | `products.js`, `excel.js` |
| Категорії (банер, опис, фільтри, «Також показувати в») | `#/admin/categories` | `categories.js` |
| Характеристики (фільтри) | `#/admin/attrs` | `attrs.js` |
| Постачальники | `#/admin/suppliers` | `suppliers.js` |
| CRM (покупці, картка покупця) | `#/admin/customers` | `customers.js`, `customer.js` |
| Аналітика, фінанси | `#/admin/analytics` | `analytics.js`, `finance.js` |
| Маркетинг та SEO | `#/admin/marketing` | `marketing.js`, `seo.js`, `search.js` |
| Налаштування (у т.ч. «Режим розробки»), шаблони листів, команда | `#/admin/settings` | `settings.js`, `templates.js`, `team.js` |
| Інтеграції: Telegram, Stripe, Instagram, Threads, Facebook, TikTok… | `#/admin/settings/integrations`, `…/integrations/<назва>` | `settings.js` (пікселі на сайті — `store/track.js` → `Px`) |
| Пошта (відправник, підпис, автоматичні листи, сервіс розсилки) | `#/admin/settings/mail` | `mail.js` |
| Моніторинг системи | `#/admin/monitor` | `monitor.js`, `system.js` |
| Журнал дій | `#/admin/settings/log` | `settings.js` |

## Файли в корені репозиторію

| Файл / папка | Що це | Хто змінює |
|---|---|---|
| `index.html`, `assets/` | магазин (зібраний) | `src/build.py` |
| `seller/index.html` | Seller Central (зібраний) | `src/build.py` |
| `p/`, `c/`, `paintings/`, `handwoven/`, `about/`, `contacts/`, `delivery/`, `returns/`, `faq/`, `privacy/`, `terms/` | окремі сторінки для Google | бот (`seo.py`) |
| `sitemap.xml` | список усіх сторінок для Google Search Console | бот (`seo.py`) |
| `feed.xml` | каталог товарів для Instagram/Facebook (Meta Commerce Manager) і TikTok | бот (`seo.py`) |
| `seo-map.json` | товар/категорія → адреса; старі адреси перейменованих товарів | бот (`seo.py`) |
| `404.html` | сторінка «не знайдено» → переадресація в магазин | вручну |
| `images/`, `art/` | демо-фото і зразки робіт | вручну |
| `src/` | вихідний код | вручну |
| `supabase/` | структура бази даних (див. `supabase/README.md`) | вручну |
| `docs/` | інструкції (ця карта, вхід через Google/Facebook) | вручну |
