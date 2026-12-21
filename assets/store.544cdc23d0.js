const I18N={
uk:{home:"Головна",shop:"Каталог",delivery:"Доставка й оплата",contacts:"Контакти",about:"Про нас",favorites:"Обране",cart:"Кошик",
shopNow:"До каталогу",learnMore:"Про нас",categories:"Категорії",allCats:"Усі категорії",featured:"Наш вибір",newArrivals:"Новинки",viewAll:"Дивитися все →",
perk1:"Швидка відправка",perk1s:"{prep} робочі дні",perk2:"Оплата при отриманні",perk2s:"або на картку",perk3:"Обмін і повернення",perk3s:"{days} днів",perk4:"Підтримка",perk4s:"відповідаємо щодня",
items:"товарів",search:"Пошук товарів…",sort:"Сортування",sortPop:"Популярні",sortNew:"Нові",sortCheap:"Спочатку дешевші",sortExp:"Спочатку дорожчі",sortName:"За назвою",inStockOnly:"Лише в наявності",
noResults:"Нічого не знайдено",noResultsS:"Спробуйте інший запит або категорію.",resetFilters:"Скинути фільтри",
sale:"Знижка",out:"Немає в наявності",inStock:"В наявності",low:"Закінчується",newL:"Новинка",
addToCart:"Додати в кошик",added:"Додано в кошик",goCart:"До кошика",notAvail:"Немає в наявності",
description:"Опис",specs:"Характеристики",sku:"Артикул",related:"Схожі товари",deliveryInfo:"Доставка й оплата",
cartEmpty:"Кошик порожній",cartEmptyS:"Додайте товари з каталогу.",remove:"Видалити",subtotal:"Товари",shipping:"Доставка",shipCarrier:"за тарифами перевізника",total:"Разом",checkout:"Оформити замовлення",continueShop:"Продовжити покупки",free:"безкоштовно",
checkoutT:"Оформлення замовлення",contactsT:"Контактні дані",name:"Ім'я та прізвище",phone:"Телефон",email:"Email",city:"Місто",address:"Відділення або адреса",comment:"Коментар до замовлення",deliveryM:"Спосіб доставки",paymentM:"Спосіб оплати",yourOrder:"Ваше замовлення",placeOrder:"Підтвердити замовлення",required:"Заповніть обов'язкові поля",
orderT:"Дякуємо за замовлення!",orderNo:"Номер замовлення",orderSent:"Замовлення надіслано магазину. Ми зв'яжемося з вами найближчим часом для підтвердження.",orderSend:"Щоб завершити, надішліть замовлення магазину зручним способом — текст уже підготовлено:",sendEmail:"Надіслати на email",sendTg:"Скопіювати й відкрити Telegram",sendViber:"Відкрити Viber",call:"Подзвонити",copy:"Скопіювати текст",copied:"Скопійовано",backHome:"На головну",
favEmpty:"Тут поки порожньо",favEmptyS:"Натисніть ♡ на товарі, щоб зберегти його.",
hours:"Графік",writeUs:"Напишіть нам",rights:"Усі права захищено",qty:"К-сть",pcs:"шт.",
adminOff:"Адмін-панель вимкнена в опублікованій версії сайту. Керуйте магазином у робочому файлі.",
},
en:{home:"Home",shop:"Shop",delivery:"Shipping & payment",contacts:"Contacts",about:"About",favorites:"Wishlist",cart:"Cart",
shopNow:"Shop now",learnMore:"About us",categories:"Categories",allCats:"All categories",featured:"Our picks",newArrivals:"New arrivals",viewAll:"View all",
perk1:"Fast dispatch",perk1s:"{prep} business days",perk2:"Secure checkout",perk2s:"Protected payments",perk3:"Easy returns",perk3s:"{days}-day return policy",perk4:"Customer care",perk4s:"Here to help",
items:"items",search:"Search products…",sort:"Sort",sortPop:"Popular",sortNew:"Newest",sortCheap:"Price: low to high",sortExp:"Price: high to low",sortName:"Name",inStockOnly:"In stock only",
noResults:"Nothing found",noResultsS:"Try another search or category.",resetFilters:"Reset filters",
sale:"Sale",out:"Sold out",inStock:"In stock",low:"Low stock",newL:"New",
addToCart:"Add to cart",added:"Added to cart",goCart:"View cart",notAvail:"Sold out",
description:"Description",specs:"Details",sku:"SKU",related:"You may also like",deliveryInfo:"Shipping & payment",
cartEmpty:"Your cart is empty",cartEmptyS:"Add something from the shop.",remove:"Remove",subtotal:"Subtotal",shipping:"Shipping",shipCarrier:"carrier rates",total:"Total",checkout:"Checkout",continueShop:"Continue shopping",free:"free",
checkoutT:"Checkout",contactsT:"Contact details",name:"Full name",phone:"Phone",email:"Email",city:"City",address:"Street address",comment:"Order notes",deliveryM:"Delivery method",paymentM:"Payment method",yourOrder:"Your order",placeOrder:"Place order",required:"Please fill in the required fields",
orderT:"Thank you for your order!",orderNo:"Order number",orderSent:"Your order was sent to the store. We'll contact you shortly to confirm it.",orderSend:"To finish, send the order to the store — the message is ready:",sendEmail:"Send by email",sendTg:"Copy & open Telegram",sendViber:"Open Viber",call:"Call",copy:"Copy text",copied:"Copied",backHome:"Back to home",
favEmpty:"Nothing saved yet",favEmptyS:"Tap ♡ on a product to save it.",
hours:"Hours",writeUs:"Write to us",rights:"All rights reserved",qty:"Qty",pcs:"pcs",
adminOff:"The admin panel is disabled in the published site. Manage the store in your working file.",
searchPh:"Search CozyHouseVibe",allShort:"All",searchFor:"Search for",inCat:"in",resultsFor:"Results for",bestMatch:"Best match",recent:"Recent searches",clear:"Clear",noMatch:"No products match",popularNow:"Popular right now",products:"Products",suggestions:"Suggestions",quickView:"Quick view",viewDetails:"View full details",close:"Close",yourCart:"Your cart",viewCart:"View cart",filters:"Filters",category:"Category",price:"Price",availability:"Availability",min:"Min",max:"Max",apply:"Apply",clearAll:"Clear all",under:"Under",over:"Over",showMore:"Show more",showing:"Showing",of:"of",showResults:"Show results",
}};

/* Demo / fallback photos — plain image files in /images (nothing embedded in the code).
   Real product photos live in Supabase Storage (bucket product-images), catalogued in table product_images. */
const PHOTO=(()=>{const base=(typeof location!=="undefined"&&/\/seller\//.test(location.pathname)?"../":"")+"images/",o={};
 ["vase","lamp","throw","mug","candle","plant","pillow","basket","hero"].forEach(k=>o[k]=base+k+".webp");return o})();

function art(kind,bg1,bg2){
const T="#c47d5f",T2="#e2a985",S="#6f8a6b",S2="#93ab8c",C="#f3ead9",D="#3e4f42";
const objs={
vase:`<path d="M262 170h76v34c0 14 56 40 56 120 0 70-40 116-94 116s-94-46-94-116c0-80 56-106 56-120z" fill="${T}"/><path d="M300 204c-30 30-60 60-60 120 0 50 24 92 60 106" stroke="${T2}" stroke-width="14" fill="none" opacity=".55"/><rect x="252" y="160" width="96" height="18" rx="8" fill="#a9654b"/><path d="M300 165c-6-60 10-90 40-110M300 165c4-50-30-70-58-84" stroke="${S}" stroke-width="5" fill="none"/><ellipse cx="346" cy="58" rx="26" ry="11" transform="rotate(-30 346 58)" fill="${S2}"/><ellipse cx="240" cy="80" rx="24" ry="10" transform="rotate(25 240 80)" fill="${S}"/>`,
lamp:`<path d="M215 150h170l40 120H175z" fill="${C}"/><path d="M215 150h170l40 120H175z" fill="url(#sh)" opacity=".35"/><rect x="292" y="270" width="16" height="120" fill="#b98a5f"/><ellipse cx="300" cy="420" rx="78" ry="22" fill="#a8764f"/><path d="M230 410q70-40 140 0v12q-70 26-140 0z" fill="${T}"/><ellipse cx="300" cy="275" rx="125" ry="12" fill="#f9d7a7" opacity=".6"/>`,
throw:`<rect x="150" y="190" width="300" height="200" rx="26" fill="${S}"/><rect x="150" y="230" width="300" height="16" fill="${S2}"/><rect x="150" y="270" width="300" height="10" fill="${C}" opacity=".6"/><rect x="150" y="320" width="300" height="16" fill="${S2}"/><path d="M150 380h300v22c0 10-8 18-18 18H168c-10 0-18-8-18-18z" fill="#58705a"/><g stroke="${C}" stroke-width="4">${Array.from({length:14},(_,i)=>`<line x1="${164+i*21}" y1="418" x2="${164+i*21}" y2="438"/>`).join("")}</g>`,
mug:`<rect x="200" y="210" width="170" height="190" rx="30" fill="${T}"/><path d="M370 250h22c34 0 34 90 0 90h-22" stroke="${T}" stroke-width="20" fill="none"/><rect x="200" y="210" width="170" height="34" rx="17" fill="#a9654b"/><path d="M236 260v110" stroke="${T2}" stroke-width="12" opacity=".5" stroke-linecap="round"/><path d="M265 190c-14-24 14-34 0-60M305 190c-14-24 14-34 0-60" stroke="#fff" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>`,
candle:`<rect x="220" y="230" width="160" height="180" rx="22" fill="${C}"/><rect x="220" y="300" width="160" height="70" fill="${S2}"/><text x="300" y="343" font-family="Georgia" font-size="22" text-anchor="middle" fill="#fff">CEDAR</text><rect x="296" y="200" width="8" height="32" fill="${D}"/><path d="M300 140c22 26 22 52 0 62-22-10-22-36 0-62z" fill="#f2a65a"/><path d="M300 165c10 14 10 26 0 32-10-6-10-18 0-32z" fill="#ffe2a8"/><circle cx="300" cy="180" r="60" fill="#ffd590" opacity=".18"/>`,
plant:`<path d="M215 300h170l-22 120H237z" fill="${T}"/><rect x="205" y="290" width="190" height="24" rx="10" fill="#a9654b"/><g fill="${S}"><ellipse cx="250" cy="220" rx="26" ry="70" transform="rotate(-30 250 220)"/><ellipse cx="350" cy="220" rx="26" ry="70" transform="rotate(30 350 220)"/><ellipse cx="300" cy="190" rx="28" ry="90"/></g><g fill="${S2}"><ellipse cx="215" cy="260" rx="18" ry="48" transform="rotate(-62 215 260)"/><ellipse cx="385" cy="260" rx="18" ry="48" transform="rotate(62 385 260)"/></g>`,
cushion:`<path d="M170 210q130-40 260 0q30 90 0 180q-130 40-260 0q-30-90 0-180z" fill="${C}"/><path d="M170 210q130-40 260 0q30 90 0 180q-130 40-260 0q-30-90 0-180z" fill="url(#dots)"/><circle cx="300" cy="300" r="12" fill="#d8c8ae"/><path d="M190 230q110 70 220 0M190 370q110-70 220 0" stroke="#e4d6bf" stroke-width="6" fill="none"/>`,
basket:`<path d="M175 250h250l-30 160H205z" fill="#c9a06b"/><g stroke="#a57d4c" stroke-width="6">${Array.from({length:5},(_,i)=>`<line x1="${180+i*6}" y1="${280+i*30}" x2="${420-i*6}" y2="${280+i*30}"/>`).join("")}</g><g stroke="#b28856" stroke-width="5">${Array.from({length:9},(_,i)=>`<line x1="${200+i*25}" y1="252" x2="${215+i*21}" y2="408"/>`).join("")}</g><rect x="165" y="236" width="270" height="24" rx="12" fill="#b08550"/><path d="M230 240q70-110 140 0" stroke="#a57d4c" stroke-width="12" fill="none"/><path d="M200 262q100 40 200 0" fill="${S2}" opacity=".9"/>`,
hero:`<rect x="70" y="330" width="460" height="22" rx="8" fill="#b9946c"/><rect x="90" y="352" width="18" height="160" fill="#a27e58"/><rect x="492" y="352" width="18" height="160" fill="#a27e58"/><g transform="translate(-55 70) scale(.62)"><path d="M262 170h76v34c0 14 56 40 56 120 0 70-40 116-94 116s-94-46-94-116c0-80 56-106 56-120z" fill="${T}"/><path d="M300 165c-6-80 10-120 50-150M300 165c4-70-30-100-70-120" stroke="${S}" stroke-width="7" fill="none"/><ellipse cx="350" cy="18" rx="34" ry="13" transform="rotate(-30 350 18)" fill="${S2}"/><ellipse cx="228" cy="48" rx="30" ry="12" transform="rotate(25 228 48)" fill="${S}"/></g><g transform="translate(190 100) scale(.58)"><rect x="220" y="230" width="160" height="180" rx="22" fill="${C}"/><rect x="220" y="300" width="160" height="70" fill="${S2}"/><rect x="296" y="200" width="8" height="32" fill="${D}"/><path d="M300 140c22 26 22 52 0 62-22-10-22-36 0-62z" fill="#f2a65a"/></g><g transform="translate(250 60) scale(.62)"><path d="M215 300h170l-22 120H237z" fill="#d9c7aa"/><g fill="${S}"><ellipse cx="250" cy="220" rx="26" ry="70" transform="rotate(-30 250 220)"/><ellipse cx="350" cy="220" rx="26" ry="70" transform="rotate(30 350 220)"/><ellipse cx="300" cy="190" rx="28" ry="90"/></g></g><circle cx="455" cy="120" r="54" fill="#fbf1df" opacity=".9"/>`
};
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b59a7a"/></linearGradient><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.2" fill="#e5d8c2"/></pattern></defs><rect width="600" height="600" fill="url(#g)"/><ellipse cx="300" cy="${kind==="hero"?520:440}" rx="${kind==="hero"?260:170}" ry="22" fill="#000" opacity=".07"/>${objs[kind]}</svg>`;
return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
function demoState(){
const now=Date.now();
const cats=[{id:"decor",name:"Home Décor"},{id:"lighting",name:"Lighting"},{id:"textiles",name:"Textiles"},{id:"kitchen",name:"Kitchen & Dining"},{id:"plants",name:"Plants & Planters"},{id:"storage",name:"Storage"}].map(c=>({...c,image:""}));
const P=(id,name,cat,price,old,stock,feat,kind,bg,short,desc,specs,i)=>({id,name,sku:"CHV-"+(100+i),cat,price,oldPrice:old,stock,active:true,featured:feat,images:[PHOTO[kind]||art(kind,bg[0],bg[1])],short,desc,specs,created:now-(20+i)*86400000});
return{version:2,
settings:{name:"CozyHouseVibe",tagline:"Cozy things for your home",currency:"$",currencyPos:"before",lang:"en",
promo:"Ships in 1–2 business days · Delivery in 3–5 business days · 14-day returns",shipStandard:15,shipExpress:25,expressOn:false,taxRates:{AK:0.0,AL:9.46,AR:9.48,AZ:8.54,CA:9.03,CO:7.89,CT:6.35,DC:6.0,DE:0.0,FL:7.0,GA:7.56,HI:4.5,IA:6.94,ID:6.03,IL:8.98,IN:7.0,KS:8.71,KY:6.0,LA:10.13,MA:6.25,MD:6.0,ME:5.5,MI:6.0,MN:8.14,MO:8.44,MS:7.06,MT:0.0,NC:7.1,ND:7.09,NE:6.98,NH:0.0,NJ:6.625,NM:7.68,NV:8.24,NY:8.54,OH:7.29,OK:9.06,OR:0.0,PA:6.34,RI:7.0,SC:7.49,SD:6.11,TN:9.61,TX:8.2,UT:7.42,VA:5.77,VT:6.43,WA:9.57,WI:5.72,WV:6.6,WY:5.39},taxShipping:false,returnDays:14,
heroEyebrow:"New season · New collection",heroTitle:"Comfort you can feel",heroText:"Ceramics, textiles and lighting for a home you love coming back to. Thoughtfully chosen pieces in warm, natural tones.",
phone:"",email:"cozyhousevibe3@gmail.com",telegram:"",viber:"",instagram:"",hours:"Mon–Fri 9am–6pm",
deliveryOptions:"Standard shipping (3–5 business days)\nExpress shipping (1–2 business days)",
paymentOptions:"Card — we’ll email you a secure payment link",
faqText:"# Orders & account\n\n## Do I need an account to order?\nNo, you can check out as a guest. With an account you can see all your orders, invoices and returns in one place.\n\n## Can I change or cancel my order?\nYou can cancel your order until it ships: [My orders](#/account/orders) → Cancel order, or on the [Track your order](#/track) page. If you've already paid, we'll refund you in full within 5 business days.\n\nTo change the delivery address, please [contact us](#/contacts) as soon as possible.\n\n## Is sales tax included in the price?\nSales tax is added at checkout based on your shipping address, in the states where we're required to collect it.\n\n# Shipping & delivery\n\n## When will my order ship?\nWe pack and ship in-stock orders within 1–2 business days after confirmation. Made-to-order items take longer — their ship time is shown on the product page.\n\n## How long does delivery take?\nStandard shipping takes 3–5 business days after your order ships, and you get a tracking number right away. Express shipping is offered at checkout when available. See [Shipping & payment](#/delivery).\n\n## How can I track my order?\nUse the [Track your order](#/track) page with your order number (it starts with CHV-) and email, or open [My orders](#/account/orders). Some orders ship in several packages — each one has its own tracking.\n\n## Do you ship outside the United States?\nRight now we ship within the United States only.\n\n# Returns & refunds\n\n## What is your return policy?\nYou can request a return within **{returnDays} days** of delivery. Items must be unused and in their original packaging. See our [Return policy](#/returns).\n\n## How do I start a return?\nOnce your order is delivered, go to [My orders](#/account/orders) → Return items. If you checked out as a guest, use the [Track your order](#/track) page. Please add photos or a video of the item.\n\n## Who pays for return shipping?\nIf the item is damaged, defective or incorrect, we send you a prepaid label. In other cases return shipping is paid by you.\n\n## When will I get my refund?\nWe review your request within 48 hours and refund you within 2 business days after we receive and inspect the item. Your bank may take a few more days to show it.\n\n# Products\n\n## What does “Made to order” mean?\nThe item is made after you order it, so it takes longer to ship. You'll see the time on the product page, in your cart and in your order.\n\n## What if my item arrives damaged?\nWe're sorry if that happens! Please [start a return](#/returns) or [contact us](#/contacts) within 48 hours of delivery and add photos of the item and its packaging.",
deliveryText:"We pack and ship every order within 1–2 business days after confirmation.\n\nStandard shipping — 3–5 business days, $15. You get a tracking number as soon as your order ships.\nExpress shipping is offered at checkout when available.\n\nSales tax is added at checkout based on your shipping address, in the states where we're required to collect it.\n\nPayment: by card via a secure payment link. After payment, your invoice is available in your account under My orders.\n\nReturns: within 14 days of delivery — see our Return policy.",
aboutText:"CozyHouseVibe is a small shop for a cozy, lived-in home.\n\nWe hand-pick ceramics, textiles, lighting and accessories that make a space feel warmer, and work with independent makers and trusted small producers.",
formEndpoint:"",
privacyText:"Last updated: November 25, 2026\n\nThis Privacy Policy explains how {store} (\"we\", \"us\") collects, uses and protects your personal information when you visit {site} or buy from us. {store} is operated by [Business legal name], {address}.\n\n## Information we collect\n- **Contact details** you give us: name, email, phone number and shipping address when you place an order, create an account, send us a message or chat with us.\n- **Chat messages** you send through the chat on our site.\n- **Order details:** the products you buy, order totals and delivery information.\n- **Account details:** your email and a password (stored securely and never visible to us), plus any saved address.\n- **Reviews** you choose to publish, shown with the name you enter.\n- **Basic technical data** your browser sends automatically (such as device and browser type).\n\nYour cart and recent searches are saved only in your own browser (your wishlist is also saved in your account if you have one).\n\n## How we use your information\n- To process, ship and deliver your orders and handle returns.\n- To reply to your questions (by chat or email) and send messages about your order.\n- To run your account and keep the store secure.\n- To meet our legal, tax and accounting obligations.\n\nWe do not sell or rent your personal information, and we do not share it for cross-context behavioral advertising.\n\n## Who we share it with\nOnly with service providers that help us run the store, and only as needed: our hosting and database provider, our payment provider (we never see or store your full card number), and shipping carriers (name, address and phone for delivery). We may also disclose information if the law requires it.\n\n## Cookies and similar technology\nWe use your browser's local storage for essential features such as your cart and sign-in.\n\nWe also keep **anonymous visit statistics** to understand how the store is used: which pages and products are viewed, what is added to the cart, what is searched for on our site, which website or link brought you here (for example Instagram or Google) and your device type (phone, tablet or computer). This uses a random visit number stored in your browser — no cookies, no name, email or IP address, and it is never used for advertising or shared with anyone. Visit statistics are kept for up to 2 years.\n\nWe don't use advertising cookies. If we add advertising tools, we will update this policy and ask for your consent where required.\n\n## How long we keep it\nWe keep order records for as long as needed for tax and accounting purposes (usually up to 7 years). You can ask us to delete your account at any time.\n\n## Your rights\nYou can ask us to access, correct or delete your personal information, or to stop sending you marketing messages. California residents have additional rights under the CCPA/CPRA, including the right to know what we collect and the right not to be discriminated against for using these rights. To make a request, email us at {email}. We will respond within 45 days.\n\n## Children\nOur store is not directed to children under 13, and we do not knowingly collect their information.\n\n## Changes\nWe may update this policy from time to time. The date at the top shows the latest version.\n\n## Contact\nQuestions about privacy? Email {email}.",
termsText:"Last updated: November 24, 2026\n\nThese Terms of Service apply to your use of {store} at {site} and to any purchase you make from us. {store} is operated by [Business legal name], {address}. By using the site or placing an order, you agree to these terms.\n\n## Products and pricing\nWe try to describe and photograph every product accurately. Colors may look slightly different on your screen, and handmade items can vary a little from piece to piece. Prices are shown in U.S. dollars and may change at any time. If a product is listed at an incorrect price, we may cancel the order and refund you in full.\n\n## Orders\nYour order is an offer to buy. We accept it when we confirm it or ship it. We may refuse or cancel an order — for example, if an item is out of stock, the price was wrong, or we suspect fraud. If we cancel after you've paid, you'll get a full refund.\n\n## Payment\nPayment is due when you place your order unless we agree otherwise. Applicable sales tax may be added at checkout.\n\n## Shipping\nWe ship within the United States. Delivery times are estimates and are not guaranteed. Risk of loss passes to you when the package is delivered to the carrier-confirmed address. See Shipping & payment for details.\n\n## Returns\nReturns and refunds are covered by our Returns & Refunds policy.\n\n## Your account\nKeep your password safe. You are responsible for activity on your account. Let us know right away at {email} if you think someone else has used it.\n\n## Reviews and content\nIf you post a review, you confirm it reflects your genuine experience, and you give us permission to display it on our site. We may remove content that is false, offensive or unrelated to the product.\n\n## Intellectual property\nThe site's text, photos, logo and design belong to {store} or its licensors and may not be copied without permission.\n\n## Limitation of liability\nTo the fullest extent permitted by law, our total liability for any claim related to a purchase is limited to the amount you paid for that order. We are not liable for indirect or consequential damages. Nothing in these terms limits rights you have under consumer protection law.\n\n## Governing law\nThese terms are governed by the laws of the State of [State], USA.\n\n## Changes\nWe may update these terms. The version posted when you place an order applies to that order.\n\n## Contact\n{email}",
returnsText:"Last updated: November 30, 2026\n\nWe want you to be completely satisfied with your purchase. If you need to return an item, please review the guidelines below to ensure a smooth process.\n\n= 14 days | to request a return after delivery\n= Free label | if the item is damaged, defective or incorrect\n= 48 hours | to review your request\n= 2 business days | to refund after we inspect the return\n\n## 1. Return Window and Eligibility\nYou may request a return within **14 days of delivery**. To be eligible for a full refund, the item must be in the same condition that you received it: unworn or unused, with tags, and in its original packaging. You will also need the receipt or proof of purchase.\n\n## 2. Return Shipping and Costs\nThe party responsible for return shipping costs depends on the reason for the return:\n\n- **Seller-Fault Returns (Free Return Label Provided):** If you received a damaged, defective, or incorrect item, we will provide a prepaid return shipping label. You will not be responsible for any return shipping costs, and we will also refund the original shipping.\n- **Buyer-Fault Returns (Customer-Paid Return):** If you are returning an item because you found a better price, changed your mind, or did not like the product, you will be responsible for arranging and paying for the return shipping yourself. Original shipping costs are non-refundable in these cases.\n\n## 3. Returns for Damaged or Defective Items\nTo initiate a return for an item that arrived damaged or defective, you must provide photo or video evidence of the damage/defect. This is required for our system to review and approve the return request. Without this evidence, the return request may not be accepted.\n\nPlease report items damaged in transit within 48 hours of delivery.\n\n## 4. Restocking Fees for Non-Original Condition\nWe reserve the right to apply a restocking fee if an item is returned in a condition that is materially different from how it was shipped. This includes items with missing accessories, damaged original packaging, or signs of use.\n\n**Fee Structure:** The restocking fee may be up to 50% of the item price, depending on the severity of the damage or missing parts.\n\n## 5. Processing Time\nOnce you submit a return request, please allow 48 hours for our team to review and process it. You will receive an email with further instructions (including your return label, if applicable) once it is approved.\n\n## 6. Refund Process\nRefunds will be issued to your original payment method within 2 business days after we receive and inspect the returned item. The refund includes the item price and the sales tax paid on it. Please note that it may take additional time for your bank or credit card company to process and post the refund.\n\n## 7. Exchanges\nThe fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.\n\n## 8. Items We Can't Accept\n- Candles that have been burned\n- Final-sale items (marked as such on the product page)\n\n## 9. How to Start a Return\nReturns open once your order is delivered.\n\n- Go to **My orders → Return items** in your account. If you checked out as a guest, use the **Track your order** page with your order number (it starts with CHV-) and email.\n- Choose the items and the reason, and add photos or a video of the item and its packaging.\n- Once your request is approved, pack the items in their original packaging with all tags, parts and accessories, and ship them back.\n- Please keep your tracking number.\n\n## 10. Cancel Before It Ships\nChanged your mind before your order ships? Cancel it yourself in **My orders → Cancel order** (or on the **Track your order** page with your order number and email). If you've already paid, we'll refund you in full within 5 business days. Once an order has shipped it can't be cancelled — you can return it after delivery.\n\n## 11. Contact Us\nIf you have any questions or concerns about your return, please contact our customer support team at {email}. We are here to help and will do our best to resolve any issues promptly.",
aboutTitle:"Made for slow, cozy living",
aboutIntro:"CozyHouseVibe is a small, independent home goods shop. We gather warm, natural pieces — ceramics, textiles, lighting and décor — that make a house feel like home.",
aboutStory:"It started with a simple idea: home should be the place you most want to be. A soft throw on the sofa, a warm lamp in the evening, a favorite mug in the morning — small things that make an ordinary day feel calmer.\n\nWe keep our collection small on purpose. Every piece is chosen for natural materials, honest craftsmanship and a calm, timeless look — things you'll keep using for years, not trends you'll replace next season.\n\nOrders ship within 1–2 business days and arrive in 3–5 business days, and if something isn't right, returns are easy within 14 days of delivery. Behind the shop are real people who read every message, so if you have a question, just write to us.",
aboutValues:"🌿 | Natural materials | Cotton, linen, ceramic, wood and seagrass — materials that feel good and age beautifully.\n✋ | Thoughtfully chosen | A small collection where every piece earns its place in a cozy home.\n🚚 | Fast shipping | Packed with care and shipped within 1–2 business days; delivery takes 3–5 business days.\n↺ | Easy returns | Not quite right? Return unused items within 14 days of delivery.",
aboutCta:"Make your home a little cozier",
aboutImage:""},
categories:cats,
products:[
P("p1","Terra Ceramic Vase","decor",48,58,12,true,"vase",["#f1e9dc","#e6d3bf"],"Handmade, with a matte terracotta glaze.","A handmade ceramic vase with a soft matte glaze. Works for dried stems and fresh flowers alike — the inside is glazed and watertight.\n\nEvery piece is slightly different because it’s made by hand.",[["Material","Ceramic"],["Height","9.5 in"],["Color","Terracotta"]],0),
P("p2","Amber Table Lamp","lighting",89,null,5,true,"lamp",["#ece7dc","#dcd4c3"],"Linen shade, solid oak base. Warm, diffused light.","A table lamp with a natural linen shade and an oak base. Gives a soft, warm glow for the bedroom or living room.\n\nBulb not included.",[["Socket","E26"],["Height","16.5 in"],["Material","Oak, linen"]],1),
P("p3","Sage Cotton Throw 50×67\"","textiles",69,null,8,true,"throw",["#eef0e8","#dfe4d6"],"Dense weave, soft natural cotton.","A 100% cotton throw with decorative tassels. Anti-static and machine washable at 86°F.",[["Size","50 × 67 in"],["Fabric","100% cotton"],["Care","Machine wash cold"]],2),
P("p4","Morning Handmade Mug 12 oz","kitchen",24,null,24,false,"mug",["#f4ede4","#e9dccd"],"A generous mug for coffee or tea.","A ceramic mug with a handle that fits your whole hand. Dishwasher and microwave safe.",[["Capacity","12 oz"],["Material","Stoneware"]],3),
P("p5","Linen & Cedar Scented Candle","decor",32,null,3,false,"candle",["#f0ece3","#e2dccd"],"Soy wax, cotton wick, ~40-hour burn.","A soy wax candle scented with fresh linen and cedarwood. Reuse the glass jar for small things once it’s finished.",[["Burn time","~40 hours"],["Wax","Soy"],["Weight","7 oz"]],4),
P("p6","Ceramic Planter with Plant","plants",42,null,0,false,"plant",["#edf0e6","#dce3d2"],"Drainage hole and saucer included.","A matte ceramic planter with a drainage hole and saucer, sold with an easy-care houseplant.",[["Diameter","5.5 in"],["Material","Ceramic"]],5),
P("p7","Bouclé Throw Pillow 18×18\"","textiles",39,45,15,true,"cushion",["#f2ede5","#e5dccf"],"Textured bouclé, removable cover.","A cream bouclé throw pillow. The cover has a hidden zipper and can be removed and washed.",[["Size","18 × 18 in"],["Insert","Polyester fill"]],6),
P("p8","Woven Storage Basket","storage",54,null,7,false,"basket",["#f1ebe0","#e3d6c2"],"Natural seagrass with sturdy handles.","A seagrass basket for throws, toys or laundry. Light, strong and holds its shape.",[["Size","16 × 14 in"],["Material","Seagrass"]],7)
]};
}

/* ===== Supabase connection (shared). The publishable key is public by design; data is protected by RLS in the database. ===== */
const SB_URL="https://wkbrbrykqjdyovtdxflo.supabase.co",SB_KEY="sb_publishable_UZiqJFbTofapMmGhPmkDeg_t_bBxD0m";
const SITE_URL="https://sashaantonyuk2-pixel.github.io/cozy-house/";
let sb=null;
const authErr=e=>{const m=(e&&e.message)||String(e);
 if(/Invalid login/i.test(m))return"Wrong email or password.";
 if(/already registered|already exists/i.test(m))return"An account with this email already exists. Try signing in.";
 if(/Email not confirmed/i.test(m))return"Please confirm your email first — check your inbox.";
 if(/not authorized|Error sending|sending.*email/i.test(m))return"We couldn’t send an email right now. Please contact us and we’ll help.";
 if(/rate limit|too many/i.test(m))return"Too many attempts. Please wait a minute and try again.";
 if(/Password should/i.test(m))return"Password must be at least 8 characters.";
 if(/Failed to fetch|NetworkError/i.test(m))return"Can’t reach the server. Check your connection and try again.";
 return m};
/* ===== Error reporting → Seller Central → Моніторинг системи → Помилки.
   Only errors from this site's own scripts (not browser extensions), at most 5 different ones per page load. ===== */
(()=>{const seen=new Set(),src=/\/seller\//.test(location.pathname)?"seller":"store";
 const send=(msg,stack)=>{msg=String(msg||"").slice(0,500);if(!msg||seen.has(msg)||seen.size>=5)return;
  if(/^Script error\.?$|ResizeObserver loop|Failed to fetch|NetworkError|Load failed|AbortError/i.test(msg))return;
  seen.add(msg);try{sb&&sb.rpc("log_client_error",{p_source:src,p_message:msg,p_url:location.href.split("?")[0].slice(0,300),p_stack:String(stack||"").slice(0,2000)}).then(()=>{},()=>{})}catch(e){}};
 window.addEventListener("error",e=>{if(e.filename&&!e.filename.startsWith(location.origin))return;send(e.message,e.error&&e.error.stack)});
 window.addEventListener("unhandledrejection",e=>{const r=e.reason;if(r&&r.stack&&/extension:\/\//.test(r.stack))return;send(r&&r.message||r,r&&r.stack)});
})();

/* ===== shared core (storefront + Seller Central): state, helpers, catalog mapping ===== */
const $=s=>document.querySelector(s);
const app=$("#app");
let S=null; // store state
const LS={get(k,d){try{const v=localStorage.getItem("chv_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("chv_"+k,JSON.stringify(v))}catch(e){}}};
let lang="en";
const t=k=>(I18N[lang]||I18N.uk)[k]??I18N.uk[k]??k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const money=n=>{n=Number(n)||0;const v=n.toLocaleString(lang==="en"?"en-US":"uk-UA",{minimumFractionDigits:Math.round(n*100)%100?2:0,maximumFractionDigits:2});const c=S.settings.currency||"";return S.settings.currencyPos==="before"?c+v:v+" "+c};
const ICON={
bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-9.2C1.7 7.4 4 4 7.4 4c2 0 3.6 1.2 4.6 2.8C13 5.2 14.6 4 16.6 4 20 4 22.3 7.4 21 10.8 19 15.6 12 20 12 20z"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};

function normalize(st){const d=demoState().settings;st.settings={...d,...(st.settings||{}),lang:"en"};return st}
/* «Переваги» of a product: up to 5 short lines */
const hlLines=v=>String(v||"").split("\n").map(x=>x.replace(/^[\s•✓–-]+/,"").trim().slice(0,100)).filter(Boolean).slice(0,5);
const fromRow=r=>({attrs:r.attrs&&typeof r.attrs==="object"&&!Array.isArray(r.attrs)?r.attrs:{},id:r.id,name:r.name,sku:r.sku||"",cat:r.category_id||"",price:+r.price,oldPrice:r.old_price==null?null:+r.old_price,stock:r.stock,active:r.active,featured:r.featured,short:r.short_description||"",highlights:r.highlights||"",desc:r.description||"",specs:Array.isArray(r.specs)?r.specs:[],images:Array.isArray(r.images)?r.images:[],options:Array.isArray(r.options)?r.options:[],variants:Array.isArray(r.variants)?r.variants:[],position:+r.position||0,seoTitle:r.seo_title||"",seoDesc:r.seo_description||"",imgAlt:r.image_alt||"",brand:r.brand||"",leadMin:r.lead_min||null,shipFee:r.ship_fee==null?null:+r.ship_fee,leadMax:r.lead_max||null,wall:r.wall&&r.wall.img&&+r.wall.w>0&&+r.wall.h>0?{w:+r.wall.w,h:+r.wall.h,img:r.wall.img}:null,created:Date.parse(r.created_at)||Date.now()});
const toRow=p=>({attrs:p.attrs&&typeof p.attrs==="object"?p.attrs:{},id:p.id,name:p.name,sku:p.sku||null,category_id:p.cat||null,price:+p.price||0,old_price:p.oldPrice==null||p.oldPrice===""?null:+p.oldPrice,stock:hasVar(p)?p.variants.reduce((a,v)=>a+Math.max(0,parseInt(v.stock)||0),0):Math.max(0,parseInt(p.stock)||0),active:!!p.active,featured:!!p.featured,short_description:p.short||null,highlights:hlLines(p.highlights).join("\n")||null,description:p.desc||null,specs:p.specs||[],images:p.images||[],options:p.options||[],variants:vClean(p),position:Math.max(0,parseInt(p.position)||0),seo_title:(p.seoTitle||"").trim()||null,seo_description:(p.seoDesc||"").trim()||null,image_alt:(p.imgAlt||"").trim()||null,brand:p.brandShow!==false&&String(p.brand||"").trim()||null,lead_min:p.leadMax?p.leadMin||p.leadMax:null,ship_fee:p.shipFee==null||p.shipFee===""?null:+p.shipFee,lead_max:p.leadMax||null,wall:p.wall&&/^https:\/\//.test(p.wall.img||"")&&+p.wall.w>=1&&+p.wall.w<=400&&+p.wall.h>=1&&+p.wall.h<=400?{w:+p.wall.w,h:+p.wall.h,img:p.wall.img}:null});
async function fetchCatalog(){
 const[c,p,s,rv]=await Promise.all([sb.from("categories").select("*").order("position"),sb.from("products").select("*").order("created_at",{ascending:false}),sb.from("store_settings").select("data").eq("id",1).maybeSingle(),sb.from("reviews").select("id,product_id,name,rating,title,body,verified,created_at").eq("status","approved").order("created_at",{ascending:false}).limit(1000)]);
 const err=c.error||p.error||s.error;if(err)throw err;
 return normalize({version:3,settings:(s.data&&s.data.data)||{},categories:c.data.map(x=>({id:x.id,name:x.name,image:x.image||"",parent:x.parent_id||"",also:Array.isArray(x.also_parents)?x.also_parents:[],banner:x.banner||"",subtitle:x.subtitle||"",desc:x.description||"",seoTitle:x.seo_title||"",seoDesc:x.seo_desc||""})),products:p.data.map(fromRow),reviews:rv&&!rv.error&&Array.isArray(rv.data)?rv.data:[]})}

const prod=id=>S.products.find(p=>p.id===id);
const catOf=id=>S.categories.find(c=>c.id===id);
/* «Сайт у розробці» (Seller Central → Налаштування): banner + no orders / art requests, except test e-mails (devTesters) */
const devOn=()=>{const v=S.settings&&S.settings.devMode;return v===true||v==="1"||v==="true"};
const devTester=e=>!!e&&String((S.settings||{}).devTesters||"").toLowerCase().split(/[\s,;]+/).filter(Boolean).includes(String(e).trim().toLowerCase());
/* social profiles (Seller Central → Інтеграції): a handle (@shop) or a full link → a safe https link, or "" */
const SOC=[["instagram","Instagram"],["threads","Threads"],["facebook","Facebook"],["tiktok","TikTok"]];
const SOC_HOST={instagram:/(^|\.)instagram\.com$/,threads:/(^|\.)threads\.(net|com)$/,facebook:/(^|\.)(facebook|fb)\.com$/,tiktok:/(^|\.)tiktok\.com$/};
function socialUrl(k,v){v=String(v||"").trim();if(!v)return "";
 if(/^https?:\/\//i.test(v)){try{const u=new URL(v);return u.protocol==="https:"&&SOC_HOST[k]&&SOC_HOST[k].test(u.hostname)?u.href:""}catch(e){return ""}}
 const h=v.replace(/^@/,"").replace(/^(www\.)?[a-z.]+\.(com|net)\//i,"").replace(/^@/,"").split(/[/?#\s]/)[0];if(!/^[\w.\-]{1,60}$/.test(h))return "";
 return {instagram:"https://www.instagram.com/"+h+"/",threads:"https://www.threads.net/@"+h,facebook:"https://www.facebook.com/"+h,tiktok:"https://www.tiktok.com/@"+h}[k]||""}
const pixelId=k=>{const v=String((S.settings||{})[k]||"").trim();return k==="metaPixel"?(/^\d{8,20}$/.test(v)?v:""):(/^[A-Z0-9]{8,30}$/i.test(v)?v.toUpperCase():"")};
const DEV_MSG="We’re still setting up our store, so orders aren’t open yet. Feel free to look around — we’ll be launching soon!";
/* subcategories: two levels only. A category's "parent" is "" for top-level ones */
const catParent=c=>c&&c.parent&&catOf(c.parent)?catOf(c.parent):null;
const topCats=()=>S.categories.filter(c=>!catParent(c));
/* a subcategory has one main parent (parent) and can also be shown under other top-level categories (also) */
const ownSubs=id=>S.categories.filter(c=>c.parent===id&&id);
const subCats=id=>S.categories.filter(c=>id&&(c.parent===id||(c.also||[]).includes(id)&&catParent(c)));
/* link to a subcategory as seen from a top category: cross-listed ones carry &in=<top>, so breadcrumbs and the sidebar follow that top */
const inPar=(x,top)=>top&&x.parent!==top&&(x.also||[]).includes(top)?top:"";
const inCat=(p,id)=>{if(!id||p.cat===id)return true;const c=catOf(p.cat);return !!c&&(c.parent===id||(c.also||[]).includes(id))};
/* product characteristics (S.settings.filters): {id,name,values:[{v,c?}],cats:[category ids, empty = all],filter:false to hide from the shop filters}
   product.attrs = {filterId:[values]} */
const FILTERS=()=>Array.isArray(S.settings.filters)?S.settings.filters:[];
/* characteristics (filters) of a category: assigned to all categories, to it or to its parent — minus the ones switched off for it (f.off) */
const filtFor=catId=>{const c=catOf(catId),ids=c?[c.id,c.parent,...(c.also||[])].filter(Boolean):[];return FILTERS().filter(f=>(!f.cats||!f.cats.length||f.cats.some(x=>ids.includes(x)))&&!(f.off||[]).includes(catId))};
const pAttr=(p,fid)=>p&&p.attrs&&Array.isArray(p.attrs[fid])?p.attrs[fid]:[];
const swColor=c=>/^#[0-9a-f]{3,8}$/i.test(c||"")||/^conic-gradient\([#0-9a-f,\s]+\)$/i.test(c||"")?c:"";
const swatch=(f,v)=>{const x=(f.values||[]).find(o=>o.v===v),c=x&&swColor(x.c);return c?`<span class="swatch" style="background:${c}"></span>`:""};
const catLabel=c=>c?(catParent(c)?catParent(c).name+" › ":"")+c.name:"";
const visible=()=>S.products.filter(p=>p.active);

const optList=p=>(p&&Array.isArray(p.options)?p.options:[]).filter(o=>o&&o.name&&Array.isArray(o.values)&&o.values.length);
const lkey=l=>l.id+"|"+(l.opt?Object.keys(l.opt).sort().map(k=>k+"="+l.opt[k]).join("&"):"");
const optStr=(opt,p)=>{if(!opt||typeof opt!=="object")return"";const ks=p?optList(p).map(o=>o.name).filter(k=>k in opt):Object.keys(opt);return(ks.length?ks:Object.keys(opt)).map(k=>k+": "+opt[k]).join(" · ")};
const optOk=(l,p)=>optList(p).every(o=>l.opt&&o.values.includes(l.opt[o.name]));
const US_STATES=[["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],["PR","Puerto Rico"]];
/* ===== marketing (S.settings.mkt): holiday shipping banner, «Frequently bought together» ===== */
const MKT_DEF={holiday:{on:false,name:"Christmas",date:"",lead:45,msg:"Order by {date} for {holiday} delivery",last:"Last chance: choose Express by {date} for {holiday} delivery",after:"",afterOn:false},fbt:{on:true,max:2}};
const mktCfg=()=>{const m=S.settings.mkt||{};return{holiday:{...MKT_DEF.holiday,...(m.holiday||{})},fbt:{...MKT_DEF.fbt,...(m.fbt||{})}}};
const nyDay=()=>new Date().toLocaleDateString("en-CA",{timeZone:"America/New_York"});
/* shop shipping terms (Settings → Доставка): ship within prep business days, then business days on the way (standard / express); "1–2" style strings */
const rngParse=(v,d)=>{const m=String(v??"").match(/(\d+)\s*[–-]\s*(\d+)/)||String(v??"").match(/(\d+)/);if(!m)return d;const a=+m[1],b=+(m[2]||m[1]);return b>=a&&a>=0?[a,b]:d};
const rngTxt=a=>a[0]===a[1]?String(a[0]):a[0]+"–"+a[1];
const shipTerms=()=>{const s=S.settings;return{prep:rngParse(s.shipPrep,[1,2]),std:rngParse(s.shipStdDays,[3,5]),exp:rngParse(s.shipExpDays,[1,2])}};
/* n business days back (Mon–Fri) from an ISO day */
function bizBack(iso,n){const d=new Date(iso+"T12:00:00");let k=0;while(k<n){d.setDate(d.getDate()-1);if(d.getDay()%6)k++}return d.toISOString().slice(0,10)}
function bizFwd(iso,n){const d=new Date(iso+"T12:00:00");let k=0;while(k<n){d.setDate(d.getDate()+1);if(d.getDay()%6)k++}return d.toISOString().slice(0,10)}
/* custom pieces (paintings, weaving) ship internationally — the only items shipped from abroad: after the buyer approves the piece and pays the balance we ship in shipPrep business days,
   then shipDays calendar days on the way (per request ship_min/ship_max, otherwise the page settings) */
function artShip(kind,r){const A=artCfg(kind),P=Array.isArray(A.shipPrep)?A.shipPrep:[1,2],T=Array.isArray(A.shipDays)?A.shipDays:[7,14];return{prep:P,transit:r&&r.ship_min?[+r.ship_min,+(r.ship_max||r.ship_min)]:T}}
const calFwd=(iso,n)=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
/* estimate: from the ready date (prep + transit) or, once shipped, from the ship date (transit only) */
function artEta(ready,kind,r){const S=artShip(kind,r);if(r&&r.shipped_at){const d=String(r.shipped_at).slice(0,10);return[calFwd(d,S.transit[0]),calFwd(d,S.transit[1])]}if(!/^\d{4}-\d{2}-\d{2}$/.test(ready||""))return null;return[calFwd(bizFwd(ready,S.prep[0]),S.transit[0]),calFwd(bizFwd(ready,S.prep[1]),S.transit[1])]}
/* last order days that still arrive the day before the holiday: ships within the longest prep (business days), then the longest time on the way (days) */
function holidayCut(h,expOn){if(!h||!/^\d{4}-\d{2}-\d{2}$/.test(h.date||""))return null;const eve=new Date(h.date+"T12:00:00");eve.setDate(eve.getDate()-1);const by=eve.toISOString().slice(0,10),T=shipTerms();
 return{std:bizBack(by,T.std[1]+T.prep[1]),exp:expOn?bizBack(by,T.exp[1]+T.prep[1]):null}}
/* what the banner says today (null = nothing to show) */
function holidayMsg(h,expOn,today){if(!h||!h.on)return null;const c=holidayCut(h,expOn);if(!c)return null;today=today||nyDay();
 const start=new Date(h.date+"T12:00:00");start.setDate(start.getDate()-(+h.lead||45));if(today<start.toISOString().slice(0,10)||today>h.date)return null;
 const fd=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),fill=(t,d)=>String(t||"").replace(/\{date\}/g,d?fd(d):"").replace(/\{holiday\}/g,h.name||"holiday");
 if(today<=c.std)return{kind:"std",text:fill(h.msg,c.std)};
 if(c.exp&&today<=c.exp)return{kind:"exp",text:fill(h.last,c.exp)};
 return h.afterOn&&String(h.after||"").trim()?{kind:"after",text:fill(h.after)}:null}
/* variants: p.variants=[{o:{Color:"Sage"},sku,stock,price?,img?}] — own SKU/stock/price/photo per option combination; p.stock = sum */
const vKey=o=>Object.keys(o||{}).sort().map(k=>k+"="+o[k]).join("&");
const hasVar=p=>!!(p&&Array.isArray(p.variants)&&p.variants.length);
const varOf=(p,opt)=>{if(!hasVar(p)||!opt)return null;const k=vKey(opt);return p.variants.find(v=>vKey(v.o)===k)||null};
const vPrice=(p,opt)=>{const v=varOf(p,opt);return v&&v.price!=null&&v.price!==""&&!isNaN(+v.price)?+v.price:+p.price};
const vStock=(p,opt)=>hasVar(p)?(v=>v?Math.max(0,+v.stock||0):0)(varOf(p,opt)):Math.max(0,+p.stock||0);
const vSku=(p,opt)=>{const v=varOf(p,opt);return v&&v.sku||p.sku||""};
const vImg=(p,opt)=>{const v=varOf(p,opt);return v&&Number.isInteger(+v.img)&&v.img!==""&&v.img!=null&&p.images&&p.images[+v.img]?+v.img:null};
const vClean=p=>hasVar(p)?p.variants.filter(v=>v&&v.o&&Object.keys(v.o).length).map(v=>{const r={o:v.o,stock:Math.max(0,parseInt(v.stock)||0)};if(String(v.sku||"").trim())r.sku=String(v.sku).trim().slice(0,60);if(v.price!=null&&v.price!==""&&!isNaN(+v.price)&&+v.price>=0)r.price=Math.round(+v.price*100)/100;if(v.img!=null&&v.img!==""&&Number.isInteger(+v.img))r.img=+v.img;return r}):[];
/* every option combination (cartesian), in the order of p.options */
const vCombos=opts=>(opts||[]).filter(o=>o&&o.name&&(o.values||[]).length).reduce((acc,o)=>acc.flatMap(a=>o.values.map(v=>({...a,[o.name]:v}))),[{}]).filter(o=>Object.keys(o).length);
/* stock change for one order line (variant-aware) */
function stockAdd(p,opt,q){if(!p)return;if(hasVar(p)){const v=varOf(p,opt);if(v)v.stock=Math.max(0,(+v.stock||0)+q);p.stock=p.variants.reduce((a,v)=>a+(+v.stock||0),0)}else p.stock=Math.max(0,(+p.stock||0)+q)}

const fmtDate=d=>new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
let toastT;function toast(msg,extra=""){const el=$("#toast");const bad=/^⚠/.test(msg);el.classList.toggle("bad",bad);el.innerHTML="<span>"+esc(bad?String(msg).replace(/^⚠[\ufe0e\ufe0f]?\s*/,""):msg)+"</span>"+extra;el.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("show"),2800)}
const img0=p=>p.images&&p.images[0]||art("vase","#efece4","#e4ddd0");
function stockState(p){return p.stock<=0?"out":p.stock<=3?"low":"in"}
const nItems=n=>{if(lang==="en")return n+" "+(n===1?"item":"items");const m=n%10,h=n%100;return n+" "+(m===1&&h!==11?"товар":m>=2&&m<=4&&(h<12||h>14)?"товари":"товарів")};
const isNew=p=>Date.now()-(p.created||0)<14*86400000&&!p.oldPrice;

const X='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

function catImg(c){if(c.image)return c.image;const p=visible().find(p=>inCat(p,c.id)&&p.images&&p.images[0]);return p?p.images[0]:art("basket","#efece4","#e4ddd0")}

function copy(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast(t("copied"))).catch(()=>{const tmp=document.createElement("textarea");tmp.value=s;document.body.appendChild(tmp);tmp.select();try{document.execCommand("copy");toast(t("copied"))}catch(_){}tmp.remove()})}
/* values saved by the seller that customers see (old orders may have Ukrainian ones) */
const EN_VAL={"Інший":"Other","Інше":"Other","Банківський переказ":"Bank transfer","Готівка":"Cash","Payoneer (посилання на оплату)":"Payoneer (payment link)"};
const enVal=v=>{v=String(v??"");return EN_VAL[v]||(/[А-Яа-яІіЇїЄєҐґ]/.test(v)?"Other":v)};
/* carrier tracking links (used by customer orders and the seller order page) */
function trackUrl(c,n){n=encodeURIComponent(String(n||"").trim());if(!n)return"";c=String(c||"").toLowerCase();
 if(c.includes("usps"))return"https://tools.usps.com/go/TrackConfirmAction?tLabels="+n;if(c.includes("ups"))return"https://www.ups.com/track?tracknum="+n;
 if(c.includes("fedex"))return"https://www.fedex.com/fedextrack/?trknbr="+n;if(c.includes("dhl"))return"https://www.dhl.com/us-en/home/tracking/tracking-express.html?submit=1&tracking-id="+n;
 if(/ukrposhta|укрпошт|nova|нова пошт|meest|міст|epost|17track/.test(c))return"https://t.17track.net/en#nums="+n;return""}

/* ===== chat attachments (storefront + Seller Central) ===== */
const CHAT_TYPES=["image/jpeg","image/png","image/webp","image/gif","image/heic","image/heif","application/pdf"],CHAT_MAX=10*1024*1024,CHAT_FILES=5;
/* big photos → JPEG up to 1600 px (smaller, faster); GIF, PDF and anything the browser can't draw are sent as is */
async function shrinkImage(file,max=1600){if(!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type))return{blob:file,type:file.type};
 try{const bm=await createImageBitmap(file),k=Math.min(1,max/Math.max(bm.width,bm.height));if(k===1&&file.size<1.5e6&&file.type!=="image/heic"&&file.type!=="image/heif")return{blob:file,type:file.type};
  const c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
  const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));return b?{blob:b,type:"image/jpeg"}:{blob:file,type:file.type}}catch(e){return{blob:file,type:file.type}}}
function chatFilesHtml(files,urls){if(!files||!files.length)return"";
 return `<div class="cfiles">${files.map(f=>{const u=urls&&urls[f.path];return /^image\//.test(f.type)&&!/hei[cf]/.test(f.type)
  ?(u?`<a href="${esc(u)}" target="_blank" rel="noopener" class="cfimg"><img src="${esc(u)}" alt="${esc(f.name||"Photo")}" loading="lazy"></a>`:`<span class="cfimg cfwait" data-path="${esc(f.path)}">…</span>`)
  :`<a class="cfdoc" ${u?`href="${esc(u)}" target="_blank" rel="noopener"`:""} data-path="${esc(f.path)}">${esc(f.name||"File")}</a>`}).join("")}</div>`}
function chatPickCheck(list,have){const ok=[],bad=[];[...list].forEach(f=>{if(!CHAT_TYPES.includes(f.type)&&!/\.(heic|heif)$/i.test(f.name))bad.push(f.name+" — only photos or PDF");else if(f.size>CHAT_MAX*3)bad.push(f.name+" — too large");else ok.push(f)});
 return{ok:ok.slice(0,Math.max(0,CHAT_FILES-have)),bad,over:ok.length>CHAT_FILES-have}}

/* ===== make time (made-to-order products): [min, max] business days; 5 business days = 1 week. Nothing = ships within 1–2 business days.
   Products: leadMin / leadMax; order items remember it as item.lead. */
const leadOf=p=>p&&p.leadMax?[p.leadMin||p.leadMax,p.leadMax]:null;
function leadTxt(L,ua){if(!L)return"";const w=L[0]%5===0&&L[1]%5===0,a=w?L[0]/5:L[0],b=w?L[1]/5:L[1],r=a===b?String(a):a+"–"+b;
 return ua?r+" "+(w?"тиж.":"роб. дн."):r+" "+(w?(b===1?"week":"weeks"):b===1?"business day":"business days")}
const leadMaxOf=list=>list.filter(Boolean).reduce((m,x)=>!m||x[1]>m[1]?x:m,null);
/* the longest make time among the items of an order that still have to ship (all items once everything has shipped) */
function orderLead(o){const it=(o.items||[]).map((x,i)=>({x,q:(+x.qty||0)-(+x.cancelled_qty||0),s:(o.shipments||[]).reduce((a,p)=>a+(p.items||[]).filter(l=>+l.i===i).reduce((b,l)=>b+(+l.qty||0),0),0)})).filter(z=>z.q>0),left=it.filter(z=>z.q>z.s);
 return leadMaxOf((left.length?left:it).map(z=>Array.isArray(z.x.lead)&&z.x.lead.length===2?z.x.lead.map(Number):null))}
const shipsIn=o=>{const L=orderLead(o),T=shipTerms();return L?"includes made-to-order items and ships in "+leadTxt(L):`ships within ${rngTxt(T.prep)} business days`};

/* ===== made-for-you pages: paintings (#/paintings, S.settings.art) and weaving (#/handwoven, S.settings.weave) ===== */
/* painting techniques: the buyer picks one on #/paintings; it goes to the request as «item»; pct = price change in % */
const ART_MEDIA=[{id:"acrylic",name:"Acrylic painting",base:"Canvas",desc:"Rich color and visible brushstrokes. Bright, textured and made to last.",img:"images/art/medium-acrylic.webp",pct:0},
 {id:"watercolor",name:"Watercolor",base:"Canvas",desc:"Soft, airy color with gentle washes. Light and delicate, lovely for portraits and nature.",img:"images/art/medium-watercolor.webp",pct:0},
 {id:"drawing",name:"Pencil drawing",base:"Paper",desc:"Graphite pencils in black and white. Classic, detailed and quietly expressive.",img:"images/art/medium-drawing.webp",pct:0}];
/* painting styles: the buyer picks one together with the technique */
const ART_STYLES=[{id:"realistic",name:"Realistic",desc:"True to your photo, with fine detail and natural color."},
 {id:"painterly",name:"Painterly",desc:"Looser, expressive strokes. Less detail, more mood."},
 {id:"minimal",name:"Minimalist",desc:"Simple shapes and a calm, limited palette."}];
const artStyles=A=>(Array.isArray(A.styles)?A.styles:[]).filter(m=>m&&String(m.name||"").trim());
/* «images/…» = a file in this repo (works from the store and from Seller Central), https://… = uploaded */
const artImg=u=>/^https:\/\//.test(u||"")?u:/^images\/[\w\/.-]+$/.test(u||"")?(typeof location!=="undefined"&&/\/seller\//.test(location.pathname)?"../":"")+u:"";
const artMedia=A=>(Array.isArray(A.media)?A.media:[]).filter(m=>m&&String(m.name||"").trim());
const ART_DEF={on:false,mediaTitle:"Choose a technique",mediaText:"The same photo can turn into very different pictures. Pick the look that fits your room. Not sure? Leave a note in your request and we’ll help you choose.",mediaPhoto:"images/art/medium-photo.webp",media:ART_MEDIA,styles:ART_STYLES,styleTitle:"Choose a style",sizeNote:"The finished size can vary by 2–9 inches depending on the composition. Need an exact size, for example to fit a frame? Mention it in your request.",frameNote:"All paintings and drawings ship without a frame, so you can choose one that suits your room.",title:"Your photo, painted by hand",lead:"Send us a photo or any picture you love. We paint it in the size you choose, and you can follow the work as it happens.",
 fromTitle:"Made from a photo or a picture",fromText:"A family portrait, your pet, the house you grew up in, a place from a trip. A phone photo is enough.",fromList:"Any photo, screenshot or picture as a reference\nAny size\nPhotos and videos of the work on request",
 galNote:"",storyTitle:"The story behind the canvas",story:"",artist:"",storyImg:"",storyImg2:"",artistTitle:"Meet the artist",artistRole:"",artistBio:"",artistImg:"",
 sizes:[[8,10],[11,14],[12,16],[16,20],[18,24],[24,30],[24,36]].map(([w,h])=>({w,h,price:null,time:""})),max:864,face:0,
 repTitle:"Watch it being painted",repText:"If you’d like, we send photos and short videos while we work.",
 faq:"## What photo do I need?\nA clear photo that isn’t too dark. If it isn’t good enough, we’ll ask for another one before we start.\n\n## How long does it take?\nIt depends on the size. The exact date comes with your quote.\n\n## How is it shipped?\nCustom pieces ship internationally — they are the only items in our shop sent from abroad, so delivery takes a little longer than for our in-stock items: usually 1–2 weeks once it ships. We send your piece within 1–2 business days after the balance is paid, and you’ll see the delivery date and tracking number on your request page once it ships.\n\n## Do I pay now?\nNo. First we look at your photo and send the final price.",shipPrep:[1,2],shipDays:[7,14],depPct:50,depFull:150,payTerms:"We start once the deposit is paid. The ready-by date counts from that day.\nThe deposit is fully refundable until we start; after that it covers our time and materials.\nOne or two small changes are included. Bigger changes after we start are quoted separately.\nWhen it’s finished, we send you photos. The balance is due once you approve them, and we ship after it’s paid.\nCustom pieces can’t be returned unless they arrive damaged or have a defect."};
const WV_T=["Wall hanging","Table runner","Pillow cover","Throw","Rug"];
const WV_DEF={on:false,title:"Woven by hand for your home",lead:"Choose a piece, a size and the colors, or send us a photo of your room. We weave it by hand, and you can follow the work as it happens.",
 fromTitle:"Your colors, your pattern",fromText:"Try the colors and the pattern here. The picture shows the idea; we confirm the yarn colors with you before we start.",fromList:"Pick the colors or match them to a photo of your room\nAny size\nPhotos and videos of the work on request",
 galNote:"",storyTitle:"The story behind the loom",story:"",artist:"",storyImg:"",storyImg2:"",artistTitle:"Meet the artist",artistRole:"",artistBio:"",artistImg:"",
 colors:"Natural #efe6d4\nSand #d8bf98\nTerracotta #b5654a\nMustard #d1a13f\nSage #8c9f82\nForest #3c5743\nDusty blue #7d97a8\nIndigo #34466b\nRose #c99490\nCharcoal #3a3a3a",
 sizes:[["Wall hanging",12,24],["Wall hanging",18,30],["Wall hanging",24,36],["Table runner",14,48],["Table runner",14,72],["Pillow cover",18,18],["Pillow cover",20,20],["Throw",50,60],["Rug",24,36],["Rug",36,60]].map(([type,w,h])=>({type,w,h,price:null,time:""})),max:0,face:0,
 repTitle:"Watch it being woven",repText:"If you’d like, we send photos and short videos while we work.",
 faq:"## Can you match the colors of my room?\nSend us a photo of the room. We choose the yarn colors with you before we start.\n\n## How long does it take?\nIt depends on the piece and the size. The exact date comes with your quote.\n\n## How is it shipped?\nCustom pieces ship internationally — they are the only items in our shop sent from abroad, so delivery takes a little longer than for our in-stock items: usually 1–2 weeks once it ships. We send your piece within 1–2 business days after the balance is paid, and you’ll see the delivery date and tracking number on your request page once it ships.\n\n## Do I pay now?\nNo. First we look at your request and send the final price.",shipPrep:[1,2],shipDays:[7,14],depPct:50,depFull:150,payTerms:"We start once the deposit is paid. The ready-by date counts from that day.\nThe deposit is fully refundable until we start; after that it covers our time and materials.\nOne or two small changes are included. Bigger changes after we start are quoted separately.\nWhen it’s finished, we send you photos. The balance is due once you approve them, and we ship after it’s paid.\nCustom pieces can’t be returned unless they arrive damaged or have a defect."};
const ART_K={paint:{set:"art",cat:"custom-paintings",path:"paintings",def:ART_DEF},weave:{set:"weave",cat:"handwoven-decor",path:"handwoven",def:WV_DEF}};
/* deposit for a custom piece: the whole price up to depFull, otherwise depPct % of it */
const artDeposit=(price,A)=>{price=+price;if(!(price>0))return null;const full=+A.depFull||0,pct=Math.max(10,Math.min(100,+A.depPct||50));return price<=full||pct>=100?Math.round(price*100)/100:Math.round(price*pct)/100};
const artCfg=k=>{const K=ART_K[k]||ART_K.paint,a=S.settings[K.set]||{};return{...K.def,...a,sizes:Array.isArray(a.sizes)?a.sizes:K.def.sizes}};
const wvColors=A=>String(A.colors||"").split("\n").map(l=>l.trim().match(/^(.{1,30}?)\s+(#[0-9a-f]{6})$/i)).filter(Boolean).map(m=>({n:m[1],c:m[2]})).slice(0,16);
const artSz=(w,h,ft)=>`${+w}×${+h} in`+(ft&&w>=24&&h>=36&&w%12===0&&h%12===0?` (${w/12}×${h/12} ft)`:"");
/* price and time for a size: listed size → its price; a custom size between two listed ones → in proportion to the area;
   larger than the limit (or no price) → null = individual quote. Weaving: sizes of one product type; the limit is its largest listed size */
function artPrice(w,h,faces,A,type){A=A||artCfg();if(type!=null&&A.sizes.some(s=>s.type)){const L=A.sizes.filter(s=>s.type===type);A={...A,sizes:L,max:Math.max(0,...L.map(s=>s.w*s.h))}}
 const a=w*h,k=1+(+A.face||0)/100*Math.max(0,faces||0),pz=s=>A.medium&&s.prices&&+s.prices[A.medium]>0?+s.prices[A.medium]:+s.price>0?(A.mult>0&&A.mult!==1?Math.round(+s.price*A.mult/5)*5:+s.price):null,P=A.sizes.filter(s=>pz(s)>0).map(s=>({a:s.w*s.h,p:pz(s)})).sort((x,y)=>x.a-y.a),ex=A.sizes.find(s=>s.w===w&&s.h===h||s.w===h&&s.h===w),T=[...A.sizes].sort((x,y)=>x.w*x.h-y.w*y.h).find(s=>s.w*s.h>=a&&s.time);
 const big=!(a>0)||a>(+A.max||0);let p=null;if(!big){if(ex)p=pz(ex);else if(P.length){if(a<=P[0].a)p=P[0].p;else for(let i=1;i<P.length;i++)if(a<=P[i].a){p=P[i-1].p+(P[i].p-P[i-1].p)*(a-P[i-1].a)/(P[i].a-P[i-1].a);break}}}
 return{big,price:p==null?null:ex&&k===1?p:Math.round(p*k/5)*5,time:big?"":ex?ex.time||"":T?T.time:""}}

/* ===== photos in chats, returns, requests open in a pop-up over the page (shared). Any link that wraps an image and has target=_blank.
   Cmd/Ctrl-click still opens the file in a new tab; PDFs and other files open as before. */
const ImgPop={L:[],i:0,d:null,
 t(en,uk){return document.documentElement.lang==="uk"?uk:en},
 el(){if(this.d)return this.d;const d=this.d=document.createElement("dialog");d.id="imgPop";d.setAttribute("aria-label",this.t("Photo","Фото"));
  d.innerHTML=`<button type="button" class="ipx" data-ip="x" aria-label="${this.t("Close","Закрити")}">×</button><button type="button" class="ipn ipprev" data-ip="-1" aria-label="${this.t("Previous photo","Попереднє фото")}">‹</button><figure><img alt=""><p class="iperr" hidden></p></figure><button type="button" class="ipn ipnext" data-ip="1" aria-label="${this.t("Next photo","Наступне фото")}">›</button><div class="ipc" aria-live="polite"></div>`;
  document.body.appendChild(d);
  d.addEventListener("click",e=>{const b=e.target.closest("[data-ip]");if(b){if(b.dataset.ip==="x")d.close();else this.go(+b.dataset.ip);return}if(e.target.tagName!=="IMG")d.close()});
  d.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="ArrowLeft")this.go(-1);else if(e.key==="ArrowRight")this.go(1);else if(e.key==="Escape"){e.preventDefault();d.close()}});
  d.addEventListener("close",()=>{d.querySelector("img").removeAttribute("src");document.documentElement.classList.remove("ipopen")});
  const im=d.querySelector("img");im.addEventListener("error",()=>{if(!im.getAttribute("src"))return;im.hidden=true;const p=d.querySelector(".iperr");p.hidden=false;p.textContent=this.t("This photo could not be loaded. Please refresh the page.","Не вдалося завантажити фото. Оновіть сторінку.")});
  im.addEventListener("load",()=>{im.hidden=false;d.querySelector(".iperr").hidden=true});
  let x0=null;d.addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});d.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)this.go(dx<0?1:-1)},{passive:true});
  return d},
 show(){const d=this.el(),x=this.L[this.i],im=d.querySelector("img"),n=this.L.length;im.hidden=false;d.querySelector(".iperr").hidden=true;im.src=x.src;im.alt=x.alt||this.t("Photo","Фото");
  d.querySelectorAll(".ipn").forEach(b=>b.hidden=n<2);d.querySelector(".ipc").textContent=n>1?`${this.i+1} / ${n}`:""},
 go(k){if(this.L.length<2)return;this.i=(this.i+k+this.L.length)%this.L.length;this.show()},
 open(a){const box=a.closest("[data-imgs],.cfiles,.ptmd,.artmd,.retmedia")||a.parentNode,as=[...box.querySelectorAll('a[target="_blank"]')].filter(x=>x.querySelector("img"));
  this.L=as.map(x=>({src:x.href,alt:x.querySelector("img").alt}));this.i=Math.max(0,as.indexOf(a));this.el();this.show();document.documentElement.classList.add("ipopen");if(!this.d.open)this.d.showModal();this.d.querySelector(".ipx").focus()}};
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[target="_blank"][href]');if(!a||!a.querySelector("img")||a.closest("footer"))return;e.preventDefault();ImgPop.open(a)});
window.addEventListener("hashchange",()=>{if(ImgPop.d&&ImgPop.d.open)ImgPop.d.close()});

/* ===== sounds of new events (shared): made by the browser, no files. Browsers allow sound only after the first click or key on the page. */
const Beep={ctx:null,
 on:()=>LS.get("sndOn",true)!==false,vol:()=>Math.min(1,Math.max(.05,+LS.get("sndVol",.6)||.6)),
 unlock(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!this.ctx)this.ctx=new A();if(this.ctx.state!=="running")this.ctx.resume().catch(()=>{})}catch(e){}},
 play(kind,test){if(!this.on()&&!test)return false;this.unlock();const c=this.ctx;if(!c)return false;
  /* [frequency, start s, length s, loudness] */
  const N=kind==="order"?[[659,0,.22,.5],[880,.16,.22,.5],[1109,.32,.5,.5]]:[[784,0,.16,.32],[988,.11,.32,.32]];
  const go=()=>{const t0=c.currentTime+.02,v=this.vol();N.forEach(([f,s,d,g])=>{const o=c.createOscillator(),a=c.createGain();o.type="sine";o.frequency.value=f;a.gain.setValueAtTime(0,t0+s);a.gain.linearRampToValueAtTime(g*v,t0+s+.015);a.gain.exponentialRampToValueAtTime(.0008,t0+s+d);o.connect(a);a.connect(c.destination);o.start(t0+s);o.stop(t0+s+d+.03)})};
  if(c.state==="running"){go();return true}
  if(test)c.resume().then(go).catch(()=>{});return false}};
["pointerdown","keydown"].forEach(k=>document.addEventListener(k,()=>Beep.unlock(),{capture:true,passive:true}));
/* number of new events in the tab title: «(2) …»; gone once the tab is opened */
const TabCount={n:0,
 strip:s=>s.replace(/^\(\d+\) /,""),
 draw(){const b=this.strip(document.title),w=this.n?`(${this.n}) ${b}`:b;if(document.title!==w)document.title=w},
 set(n){this.n=n;this.draw()},add(k){this.set(this.n+k)}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)TabCount.set(0)});
{const tt=document.querySelector("title");if(tt&&window.MutationObserver)new MutationObserver(()=>TabCount.draw()).observe(tt,{childList:true,characterData:true,subtree:true})}

/* ===== Cloudflare Turnstile (bot protection) =====
   Forms with data-captcha get an invisible-unless-needed widget (appearance «interaction-only»).
   Captcha.token(form) → Turnstile token for Supabase Auth (captchaToken) — sign-in, sign-up, password reset.
   Captcha.pass(form)  → one-time pass from the captcha-pass Edge Function for the contact form and art requests
                          (the database checks it while store_settings.captchaOn = true).
   The site key is public; the secret lives only in Supabase (Edge Function secret + Auth → Attack Protection). */
const TURNSTILE_KEY="0x4AAAAAAGmeKP6n3cwbVVL8";
const Captcha={W:new Map(),busy:null,
 key(){return (typeof S!=="undefined"&&S.settings&&S.settings.turnstileKey)||TURNSTILE_KEY},
 load(){if(window.turnstile)return Promise.resolve(window.turnstile);if(this.busy)return this.busy;
  this.busy=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;s.onload=()=>res(window.turnstile);s.onerror=()=>{this.busy=null;rej(new Error("captcha script"))};document.head.appendChild(s)});return this.busy},
 /* put a widget into every form[data-captcha] on the page (called by a MutationObserver) */
 scan(){if(!this.key())return;document.querySelectorAll("form[data-captcha]").forEach(f=>{if(f.querySelector(".cfts"))return;const box=document.createElement("div");box.className="cfts";
  const btn=f.querySelector("button.primary:not([type=button]),button[type=submit]")||f.lastElementChild;f.insertBefore(box,(btn&&btn.parentNode===f?btn:null)||null);
  this.load().then(t=>{if(!box.isConnected)return;const id=t.render(box,{sitekey:this.key(),appearance:"interaction-only",theme:"light",size:"flexible",action:f.dataset.captcha||"form","refresh-expired":"auto",callback:()=>{box.dataset.ok=1},"error-callback":()=>{box.dataset.err=1}});this.W.set(box,id)}).catch(()=>{box.dataset.err=1})})},
 widget(f){const b=f&&f.querySelector(".cfts");return b&&this.W.has(b)?[b,this.W.get(b)]:[b,null]},
 /* wait for the token (usually instant; up to 15 s if Cloudflare asks the visitor to click) */
 async token(f){const[b,id]=this.widget(f);if(!b||id==null){if(b&&!b.dataset.err)await new Promise(r=>setTimeout(r,1200));const[b2,id2]=this.widget(f);if(!b2||id2==null)return ""}
  const[,wid]=this.widget(f);for(let i=0;i<60;i++){const t=window.turnstile&&window.turnstile.getResponse(wid);if(t)return t;await new Promise(r=>setTimeout(r,250))}return ""},
 reset(f){const[,id]=this.widget(f);if(id!=null&&window.turnstile)try{window.turnstile.reset(id)}catch(e){}},
 async pass(f){const t=await this.token(f);if(!t)return "";try{const r=await fetch(SB_URL+"/functions/v1/captcha-pass",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({token:t})});const d=await r.json().catch(()=>({}));return d.pass||""}catch(e){return ""}finally{this.reset(f)}}};
if(typeof document!=="undefined"&&typeof MutationObserver!=="undefined"){const go=()=>Captcha.scan();new MutationObserver(()=>{clearTimeout(Captcha._t);Captcha._t=setTimeout(go,60)}).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",go)}

/* ===== Anonymous visit statistics → public.track() → Seller Central «Аналітика» =====
   No cookies and no personal data: a random visit id (localStorage, new after 30 min idle), the page path,
   product ids, home-page block names, search words, traffic source (utm/referrer) and device type.
   Skipped for the shop owner (set when signing in to Seller Central), with ?notrack=1, and for automated browsers. */
const Trk={q:[],timer:null,lastPath:null,once:new Set(),
 off(){try{return LS.get("noTrack",false)||/[?&]notrack=1/.test(location.search+location.hash)||navigator.webdriver===true}catch(e){return true}},
 rid(){const a=new Uint8Array(8);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")},
 source(){const u=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.split("?")[1]||""),g=k=>(u.get(k)||h.get(k)||"").trim();
  let source=g("utm_source").toLowerCase(),medium=g("utm_medium").toLowerCase(),campaign=g("utm_campaign");
  if(!source&&g("gclid")){source="google";medium=medium||"cpc"}
  if(!source&&g("ttclid")){source="tiktok";medium=medium||"cpc"}
  if(!source&&(g("igsh")||g("igshid")))source="instagram";
  if(!source&&g("fbclid"))source="facebook";
  if(!source){let host="";try{host=document.referrer?new URL(document.referrer).hostname.replace(/^(www|m|l|lm)\./,""):""}catch(e){}
   if(host&&host!==location.hostname&&!/stripe\.com$/.test(host)){
    const M=[["google","google"],["bing","bing"],["duckduckgo","duckduckgo"],["yahoo","yahoo"],["instagram","instagram"],["threads","threads"],["facebook","facebook"],["fb.","facebook"],["pinterest","pinterest"],["pin.it","pinterest"],["tiktok","tiktok"],["youtube","youtube"],["t.co","twitter"],["twitter","twitter"],["x.com","twitter"],["t.me","telegram"],["telegram","telegram"],["etsy","etsy"],["chatgpt","chatgpt"],["openai","chatgpt"]];
    const m=M.find(([k])=>host.includes(k));source=m?m[1]:host;
    medium=medium||(/^(google|bing|duckduckgo|yahoo)$/.test(source)?"organic":/^(instagram|threads|facebook|pinterest|tiktok|youtube|twitter|telegram)$/.test(source)?"social":"referral")}}
  return{source:source||"direct",medium,campaign}},
 device(){const ua=navigator.userAgent||"",w=Math.min(screen.width||innerWidth,innerWidth);
  return /iPad|Tablet/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua))?"tablet":/Mobi|Android|iPhone/i.test(ua)||w<700?"mobile":"desktop"},
 visit(path){const now=Date.now(),s=this.source();let v=LS.get("visit",null);
  const fresh=!v||!v.id||now-v.last>30*60000||(s.campaign&&s.campaign!==v.c);
  if(fresh){v={id:this.rid(),c:s.campaign||""};this.once.clear();this.q.push({visit:v.id,type:"visit",path,source:s.source,medium:s.medium||null,campaign:s.campaign||null,device:this.device()})}
  v.last=now;LS.set("visit",v);return v.id},
 path(){const p=(location.hash.slice(1)||"/").split("?")[0].split("/").filter(Boolean);
  return "/"+(p[0]==="product"||p[0]==="account"&&p[1]!=="invoice"?p.slice(0,2):p.slice(0,1)).join("/")},
 ev(type,o={}){if(this.off())return;try{const id=this.visit(this.path());this.q.push({visit:id,type,...o});clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),1500)}catch(e){}},
 one(key,type,o){if(this.once.has(key))return;this.once.add(key);this.ev(type,o)},
 flush(){clearTimeout(this.timer);while(this.q.length){const events=this.q.splice(0,30);
  try{fetch(SB_URL+"/rest/v1/rpc/track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({events})}).catch(()=>{})}catch(e){}}},
 /* called by the router after every render */
 page(parts){const path=this.path();if(path===this.lastPath)return;this.lastPath=path;
  this.ev("page",{path});Px.page();
  if(parts[0]==="product"&&parts[1]){this.ev("product",{product_id:String(parts[1]).slice(0,80),path});Px.view(parts[1])}
  if(parts[0]==="checkout"){this.ev("checkout",{path});Px.checkout()}},
 product(id){this.ev("product",{product_id:String(id).slice(0,80),path:this.path()})},
 cart(id,qty){this.ev("cart",{product_id:String(id).slice(0,80),value:Math.max(1,+qty||1)});Px.cart(id,qty)},
 search(q,n){const s=String(q||"").trim().toLowerCase().slice(0,120);if(s)this.one("s:"+s,"search",{label:s,value:+n||0})},
 purchase(no,total){if(!no)return;if(!this.once.has("o:"+no))Px.purchase(no,total);this.one("o:"+no,"purchase",{label:String(no).slice(0,120),value:total==null?null:Math.round(+total*100)/100});this.flush()}};
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a,button");const b=a&&a.closest("[data-track]");if(b)Trk.ev("click",{label:b.dataset.track})},true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)Trk.flush()});
addEventListener("pagehide",()=>Trk.flush());

/* ===== Meta Pixel (Instagram, Facebook, Threads ads) and TikTok Pixel — only when their IDs are set in
   Seller Central → Інтеграції, never for the shop owner / ?notrack=1 / automated browsers (same rule as Trk).
   Events: PageView, ViewContent (product), AddToCart, InitiateCheckout, Purchase. content_id = product id = id in feed.xml */
const Px={on:{},
 init(){if(Trk.off())return;const m=pixelId("metaPixel"),t=pixelId("tiktokPixel");
  if(m&&!this.on.meta){this.on.meta=1;!function(f,b,e,v,n,a,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];a=b.createElement(e);a.async=!0;a.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(a,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",m)}
  if(t&&!this.on.tt){this.on.tt=1;!function(w,d,n){w.TiktokAnalyticsObject=n;const q=w[n]=w[n]||[];q.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];q.setAndDefer=function(o,m){o[m]=function(){o.push([m].concat([].slice.call(arguments,0)))}};q.methods.forEach(m=>q.setAndDefer(q,m));q.instance=function(id){const e=q._i[id]||[];q.methods.forEach(m=>q.setAndDefer(e,m));return e};q.load=function(id,o){const u="https://analytics.tiktok.com/i18n/pixel/events.js";q._i=q._i||{};q._i[id]=[];q._i[id]._u=u;q._t=q._t||{};q._t[id]=+new Date;q._o=q._o||{};q._o[id]=o||{};const s=d.createElement("script");s.async=!0;s.src=u+"?sdkid="+id+"&lib="+n;const x=d.getElementsByTagName("script")[0];x.parentNode.insertBefore(s,x)};q.load(t)}(window,document,"ttq")}},
 fire(meta,tt,data){try{this.init();if(this.on.meta&&window.fbq&&meta)fbq("track",meta,data.m);if(this.on.tt&&window.ttq&&tt)tt==="page"?ttq.page():ttq.track(tt,data.t)}catch(e){}},
 item(id,qty){const p=typeof prod==="function"?prod(id):null,price=p?+p.price||0:0;return{id:String(id),name:p?p.name:"",price,qty:Math.max(1,+qty||1)}},
 page(){this.fire("PageView","page",{})},
 /* settings (with the pixel IDs) arrive after the first page view: catch that page up once */
 late(){const was=!!(this.on.meta||this.on.tt);this.init();if(!was&&(this.on.meta||this.on.tt)){this.page();const p=(location.hash.slice(1)||"/").split("?")[0].split("/").filter(Boolean);if(p[0]==="product"&&p[1])this.view(p[1])}},
 view(id){const i=this.item(id);this.fire("ViewContent","ViewContent",{m:{content_ids:[i.id],content_type:"product",content_name:i.name,value:i.price,currency:"USD"},t:{contents:[{content_id:i.id,content_type:"product",content_name:i.name,price:i.price}],value:i.price,currency:"USD"}})},
 cart(id,qty){const i=this.item(id,qty);this.fire("AddToCart","AddToCart",{m:{content_ids:[i.id],content_type:"product",value:i.price*i.qty,currency:"USD"},t:{contents:[{content_id:i.id,content_type:"product",quantity:i.qty,price:i.price}],value:i.price*i.qty,currency:"USD"}})},
 lines(){try{return (typeof coLines==="function"?coLines():[]).map(l=>({id:String(l.p.id),qty:l.qty,price:+l.pr||+l.p.price||0}))}catch(e){return[]}},
 checkout(){const L=this.lines(),v=L.reduce((a,l)=>a+l.price*l.qty,0);this.fire("InitiateCheckout","InitiateCheckout",{m:{content_ids:L.map(l=>l.id),content_type:"product",num_items:L.reduce((a,l)=>a+l.qty,0),value:v,currency:"USD"},t:{contents:L.map(l=>({content_id:l.id,content_type:"product",quantity:l.qty,price:l.price})),value:v,currency:"USD"}})},
 purchase(no,total){const L=this.lines(),v=total==null?L.reduce((a,l)=>a+l.price*l.qty,0):+total;this.fire("Purchase","CompletePayment",{m:{content_ids:L.map(l=>l.id),content_type:"product",value:v,currency:"USD"},t:{contents:L.map(l=>({content_id:l.id,content_type:"product",quantity:l.qty,price:l.price})),value:v,currency:"USD",order_id:String(no)}})}};

/* ===== Customer sign-in & registration (Supabase Auth) — storefront only =====
   Session state, header account menu, Sign in / Create account / Forgot / Reset password screens,
   Sign in with Google / Facebook. Profile is in account.js; orders, invoices and returns in orders.js. */
let user=null,profile=null,authReady=false;
function sbInit(){
 try{if(!window.supabase||!window.supabase.createClient)return;
  sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:"pkce",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  sb.auth.onAuthStateChange((ev,session)=>{const was=user&&user.id;user=session?session.user:null;if(!user)profile=null;if(!user||user.id!==was){try{Addr.list=null}catch(e){}}
   setTimeout(()=>{acctBadge();if(user&&(was||null)!==user.id){syncFavs();claimGuest()}
    if(ev==="PASSWORD_RECOVERY"){location.hash="#/account/reset";return}
    if((was||null)!==(user&&user.id||null)&&/^#\/(account|checkout|orders)/.test(location.hash))render()},0)});
  sb.auth.getSession().then(({data})=>{user=data.session?data.session.user:null;authReady=true;acctBadge();if(user){syncFavs();claimGuest()}
   if(/[?&]code=|[?&]error/.test(location.search)){const next=(/^#\/./.test(location.hash)?location.hash:"")||LS.get("afterLogin","")||"#/account";LS.set("afterLogin","");history.replaceState(null,"",location.pathname+next);if(user)setTimeout(()=>{toast("Signed in");if(location.hash!==next)location.hash=next;else render()},0)}
   if(/^#\/(account|checkout|orders)/.test(location.hash))render()});
 }catch(e){sb=null}}
function acctBadge(){const b=$("#acctBtn");if(!b)return;b.classList.toggle("on",!!user);
 const nm=user&&((profile&&profile.full_name)||(user.user_metadata&&user.user_metadata.full_name)||"").split(" ")[0];
 const l=$("#acctLbl");if(l)l.innerHTML=`<small>${user?`Hi${nm?", "+esc(nm):""}`:"Hello, sign in"}</small><b>Account <i class="chev"></i></b>`;
 const m=$("#navAcct");if(m)m.textContent=user?"My account":"Sign in / Register";
 const mu=$("#acctMenu");if(!mu)return;
 const links=`<a role="menuitem" href="#/account/orders">${ICON.bag.replace("<svg",'<svg width="18" height="18"')} My orders</a><a role="menuitem" href="#/account/profile">${ICON.user.replace("<svg",'<svg width="18" height="18"')} Profile</a><a role="menuitem" href="#/favorites">${ICON.heart.replace("<svg",'<svg width="18" height="18"')} Wishlist</a>${user?`<a role="menuitem" href="#/account/art"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/></svg> Custom art<span class="acdot" data-artun hidden></span></a>`:""}`;
 mu.innerHTML=user?`<a class="amhead" href="#/account" role="menuitem" title="Go to your account"><b>${esc(nm||"Your account")} <i aria-hidden="true">›</i></b><span>${esc(user.email)}</span></a><div id="amAlerts"></div><div class="amlinks">${links}</div><button class="btn block sm" data-act="signout" role="menuitem">Sign out</button>`
  :`<a class="btn primary block" href="#/account" role="menuitem">Sign in</a><p class="amnew">New customer? <a href="#/account/register" role="menuitem">Start here</a></p><div class="amlinks">${links}</div>`}
function closeAcct(){const w=$("#acctWrap");if(w){w.classList.remove("open");$("#acctBtn").setAttribute("aria-expanded","false")}}
async function loadProfile(){if(!sb||!user)return null;if(profile)return profile;const{data}=await sb.from("profiles").select("*").eq("id",user.id).maybeSingle();profile=data||{id:user.id};return profile}
function authShell(title,sub,body){return `<div class="shell section"><div class="authbox"><div class="authhead"><h1>${title}</h1>${sub?`<p class="muted">${sub}</p>`:""}</div>${body}</div></div>`}
function notReady(){return authShell("Account","",`<div class="note">${sb?"Loading…":"Accounts are unavailable right now. You can still place orders as a guest."}</div>`)}
/* auth screens: the page for a visitor who is not signed in (or while loading), otherwise null */
function viewAuth(sub){
 if(!sb)return notReady();
 if(!authReady){return authShell("Account","",`<p class="muted" style="text-align:center">Loading…</p>`)}
 if(sub==="reset")return authShell("Set a new password","Choose a new password for your account.",`<form class="stack" data-form="acReset" novalidate><div><label class="lbl">New password</label><input class="field" name="password" type="password" autocomplete="new-password" minlength="8" required></div><div id="acMsg"></div><button class="btn primary block">Save password</button></form>`);
 if(!user){
  if(sub==="register")return authShell("Create account","Save your details for faster checkout and see your orders in one place.",`${socialHtml("Sign up")}<form class="stack" data-form="acRegister" data-captcha="signup" novalidate>
   <div class="namerow"><div><label class="lbl">First name</label><input class="field" name="first" autocomplete="given-name" maxlength="60" placeholder="John" required></div><div><label class="lbl">Last name</label><input class="field" name="last" autocomplete="family-name" maxlength="60" placeholder="Smith" required></div></div>
   <div><label class="lbl">Email</label><input class="field" name="email" type="email" autocomplete="email" required></div>
   <div><label class="lbl">Password</label><div class="pw"><input class="field" name="password" type="password" autocomplete="new-password" minlength="8" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div><div class="help">At least 8 characters.</div></div>
   <div id="acMsg"></div><button class="btn primary block">Create account</button>
   <p class="muted small" style="text-align:center">Already have an account? <a class="textlink" href="#/account">Sign in</a></p></form>`);
  if(sub==="forgot")return authShell("Reset password","Enter your email and we’ll send you a link to set a new password.",`<form class="stack" data-form="acForgot" data-captcha="forgot" novalidate><div><label class="lbl">Email</label><input class="field" name="email" type="email" autocomplete="email" required></div><div id="acMsg"></div><button class="btn primary block">Send reset link</button><p class="muted small" style="text-align:center"><a class="textlink" href="#/account">← Back to sign in</a></p></form>`);
  return authShell("Sign in","Welcome back to CozyHouseVibe.",`${socialHtml("Continue")}<form class="stack" data-form="acLogin" data-captcha="login" novalidate>
   <div><label class="lbl">Email</label><input class="field" name="email" type="email" autocomplete="email" required></div>
   <div><label class="lbl" style="display:flex;justify-content:space-between">Password <a class="textlink small" href="#/account/forgot">Forgot password?</a></label><div class="pw"><input class="field" name="password" type="password" autocomplete="current-password" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>
   <div id="acMsg"></div><button class="btn primary block">Sign in</button>
   <div class="author"><span>New here?</span></div><a class="btn block" href="#/account/register">Create an account</a></form>`);
 }
 return null}
/* ===== Sign in with Google / Facebook (buttons appear only for providers switched on in Supabase → Authentication → Providers) ===== */
let SOCIAL=null;
const SOCIAL_ICON={google:'<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',facebook:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>'};
async function loadSocial(){if(SOCIAL)return SOCIAL;try{const r=await fetch(SB_URL+"/auth/v1/settings",{headers:{apikey:SB_KEY}});const d=await r.json();SOCIAL=["google","facebook"].filter(p=>d.external&&d.external[p])}catch(e){SOCIAL=[]}return SOCIAL}
function socialHtml(verb){setTimeout(async()=>{const L=await loadSocial(),box=$("#socialBox");if(!box)return;
  box.innerHTML=L.length?L.map(p=>`<button type="button" class="btn block socialbtn" data-act="oauth" data-p="${p}">${SOCIAL_ICON[p]} ${verb} with ${p==="google"?"Google":"Facebook"}</button>`).join("")+`<div class="author"><span>or use email</span></div>`:"";box.hidden=!L.length},0);
 return `<div id="socialBox" class="socialbox" hidden></div>`}
async function oauthLogin(p){const next=LS.get("afterLogin",null)||"#/account";LS.set("afterLogin",next);
 const{error}=await sb.auth.signInWithOAuth({provider:p,options:{redirectTo:SITE_URL,...(p==="google"?{queryParams:{prompt:"select_account"}}:{})}});
 if(error)acMsg(esc(authErr(error)))}
function acMsg(html,ok){const m=$("#acMsg");if(m)m.innerHTML=`<div class="${ok?"okbox":"note"}" style="margin-bottom:4px">${html}</div>`}
async function authSubmit(k,f){
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");const busy=b=>{btn.disabled=b};
 const email=String(fd.email||"").trim().toLowerCase();
 try{
 if(k==="acLogin"){if(!email||!fd.password)return acMsg("Enter your email and password.");busy(true);
  const tk=await Captcha.token(f);const{error}=await sb.auth.signInWithPassword({email,password:fd.password,...(tk?{options:{captchaToken:tk}}:{})});Captcha.reset(f);busy(false);if(error)return acMsg(esc(authErr(error)));
  toast("Signed in");location.hash=LS.get("afterLogin","")||"#/account";LS.set("afterLogin","");return}
 if(k==="acRegister"){const name=(String(fd.first||"").trim()+" "+String(fd.last||"").trim()).trim();
  if(!String(fd.first||"").trim()||!String(fd.last||"").trim()||!/^\S+@\S+\.\S+$/.test(email))return acMsg("Enter your first name, last name and a valid email.");if(String(fd.password).length<8)return acMsg("Password must be at least 8 characters.");
  busy(true);const tk=await Captcha.token(f);const{data,error}=await sb.auth.signUp({email,password:fd.password,options:{data:{full_name:name},emailRedirectTo:SITE_URL,...(tk?{captchaToken:tk}:{})}});Captcha.reset(f);busy(false);
  if(error)return acMsg(esc(authErr(error)));
  if(data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length)return acMsg("An account with this email already exists. <a class='textlink' href='#/account'>Sign in</a>");
  if(!data.session){f.innerHTML=`<div class="okbox">Almost done! We sent a confirmation link to <b>${esc(email)}</b>. Open it to activate your account.</div>`;return}
  toast("Account created");location.hash=LS.get("afterLogin","")||"#/account";LS.set("afterLogin","");return}
 if(k==="acForgot"){if(!/^\S+@\S+\.\S+$/.test(email))return acMsg("Enter a valid email.");busy(true);
  const tk=await Captcha.token(f);const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:SITE_URL,...(tk?{captchaToken:tk}:{})});Captcha.reset(f);busy(false);if(error)return acMsg(esc(authErr(error)));
  f.innerHTML=`<div class="okbox">If an account exists for <b>${esc(email)}</b>, a reset link is on its way.</div>`;return}
 if(k==="acReset"){if(String(fd.password).length<8)return acMsg("Password must be at least 8 characters.");busy(true);
  const{error}=await sb.auth.updateUser({password:fd.password});busy(false);if(error)return acMsg(esc(authErr(error)));toast("Password updated");location.hash="#/account";return}
 }catch(e){busy(false);acMsg(esc(authErr(e)))}}
/* guest orders placed with this account's (confirmed) email join the account — then they appear in My orders */
let claimDone=null;
function claimGuest(){if(!sb||!user||claimDone===user.id)return;claimDone=user.id;
 sb.rpc("claim_guest_orders").then(({data,error})=>{if(error||!data)return;toast(`${data} earlier order${data===1?"":"s"} added to your account`);if(location.hash.startsWith("#/account"))render()}).catch(()=>{})}

/* ===== My account (signed-in customer): account router and Profile =====
   Sign-in / registration screens are in auth.js; orders, invoices, returns and cancellation in orders.js. */
function viewAccount(parts){
 const sub=parts[1]||"";
 const a=viewAuth(sub);if(a)return a;
 if(sub==="invoice"){setTimeout(()=>fillInvoice(parts[2]),0);return `<div class="shell section invpage"><div id="invBox"><p class="muted">Loading invoice…</p></div></div>`}
 const el=`<div class="shell section"><div class="acct"><div class="acctside"><div class="authicon">${ICON.user}</div><b id="acName">${esc((user.user_metadata&&user.user_metadata.full_name)||"")}</b><span class="muted small">${esc(user.email)}</span>
  <h2 class="acnavh">My account</h2><nav class="acnav">${AC_NAV.map(([k,l,ic])=>`<a href="#/account${k?"/"+k:""}" class="${(sub||"orders")===k?"on":""}" ${(sub||"orders")===k?'aria-current="page"':""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg><span>${l}</span>${k==="art"?`<span class="acbadge" data-artneed hidden></span>`:k==="orders"?`<span class="acbadge" data-ordun hidden></span>`:k==="returns"?`<span class="acbadge" data-retun hidden></span>`:k==="notifications"?`<span class="acbadge" data-notun hidden></span>`:""}</a>`).join("")}</nav><button class="btn block" data-act="signout">Sign out</button></div>
  <div id="acMain"><p class="muted">Loading…</p></div></div></div>`;
 setTimeout(()=>{({"":fillOrders,profile:fillProfile,orders:fillOrders,art:fillMyArt,addresses:()=>Addr.fill(),returns:fillReturns,wishlist:fillWish,messages:fillMsgs,notifications:fillNotif}[sub]||fillProfile)();ArtUnread.check(true)},0);
 return el}
/* signed in with email + password (not only Google / Facebook) */
function hasPw(){const u=user||{};return (u.identities||[]).some(i=>i.provider==="email")||((u.app_metadata||{}).providers||[]).includes("email")}
const pwf=(k,l,ac,full)=>`<div class="${full?"full":""}"><label>${l}</label><div class="pw"><input class="field" name="${k}" type="password" autocomplete="${ac}" maxlength="72" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>`;
async function fillProfile(){const box=$("#acMain");if(!box)return;const p=await loadProfile()||{};
 const f=(k,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label><input class="field" name="${k}" value="${esc(p[k]||"")}" autocomplete="${o.ac||"off"}" maxlength="${o.max||100}" ${o.type?`type="${o.type}"`:""}${o.ph?` placeholder="${o.ph}"`:""}></div>`;
 const[n1,n2]=splitName(p.full_name||(user.user_metadata&&user.user_metadata.full_name)||""),ver=!!(user.email_confirmed_at||user.confirmed_at),pw=hasPw(),prov=((user.app_metadata||{}).provider||"").replace(/^./,c=>c.toUpperCase());
 box.innerHTML=`<h1 style="margin-top:0">Profile</h1><form class="panel" data-form="acProfile"><h2>Personal information</h2><div class="form">
  <div><label>First name</label><input class="field" name="first" value="${esc(n1)}" autocomplete="given-name" maxlength="60" placeholder="John"></div><div><label>Last name</label><input class="field" name="last" value="${esc(n2)}" autocomplete="family-name" maxlength="60" placeholder="Smith"></div>
  <div class="full"><label>Phone number <span class="muted small">(optional)</span></label><input class="field" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${esc(fmtUsPhone(p.phone||""))}" placeholder="+1 (555) 123-4567" data-usphone></div>
  <div class="full acemail"><div><label>Email address</label><div class="acemv">${esc(user.email)}</div>${ver?`<span class="acver"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>Verified</span>`:`<span class="acver no">Not verified yet</span>`}</div>${pw?`<button type="button" class="linkbtn textlink" data-acemail aria-expanded="false">Change email</button>`:""}</div></div>
  <p class="help">Where should we deliver? Add and manage your addresses in <a class="textlink" href="#/account/addresses">Shipping addresses</a> — we’ll fill them in for you at checkout.</p><div id="acMsg"></div><button class="btn primary" style="margin-top:8px">Save changes</button></form>
  <form class="panel acemailform" data-form="acEmail" hidden novalidate><h2>Change email</h2><div class="form"><div class="full"><label>New email address</label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" placeholder="name@example.com" required></div></div><p class="help">We’ll send a confirmation link to the new address. Your email changes after you open that link.</p><div class="emmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">Send confirmation link</button><button type="button" class="btn" data-acemail>Cancel</button></div></form>
  <div class="panel acsec"><h2>Login &amp; security</h2>
  ${pw?`<div class="pwpanel"><div class="pwhead acsrow"><div><b>Password</b><span class="muted pwdots" aria-hidden="true">••••••••••••</span></div><button type="button" class="btn sm" data-act="pwopen" aria-expanded="false" aria-controls="pwForm">Change password</button></div>
  <form data-form="acPassword" id="pwForm" data-captcha="reauth" novalidate hidden><div class="form">
  ${pwf("current","Current password","current-password",true)}${pwf("password","New password","new-password")}${pwf("password2","Repeat new password","new-password")}</div>
  <p class="help">At least 8 characters. <a class="textlink" href="#/account/forgot">Forgot your current password?</a></p><div class="pwmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">Update password</button><button type="button" class="btn" data-act="pwopen">Cancel</button></div></form></div>`:`<div class="acsrow"><div><b>Sign-in</b><span class="muted">You sign in with ${esc(prov||"your social account")} — no password needed.</span></div></div>`}
  <div class="acsrow"><div><b>Active sessions</b><span class="muted">Sign out from other devices and browsers.</span></div><button type="button" class="linkbtn textlink" data-acothers>Sign out others</button></div></div>
  <div class="panel dangerzone"><h2>Delete account</h2><p class="small" style="margin:0 0 10px">Permanently delete your account, saved details and wishlist. Past orders stay in our records for tax and accounting, but will no longer be linked to you. This can’t be undone.</p>
  <button class="btn danger sm" data-act="delacct">Delete my account</button>
  <form class="stack" data-form="delacct" hidden style="margin-top:12px"><label class="lbl">Type <b>DELETE</b> to confirm</label><input class="field" name="confirm" autocomplete="off" placeholder="DELETE" style="max-width:220px"><div class="delmsg"></div><div><button class="btn danger">Permanently delete account</button></div></form></div>`}
/* show / hide the change-password form */
function pwToggle(open){const f=$("#pwForm"),b=document.querySelector('.pwhead [data-act="pwopen"]');if(!f)return;const on=open===undefined?f.hidden:open;
 f.hidden=!on;if(b){b.hidden=on;b.setAttribute("aria-expanded",on)}if(on){f.querySelector(".pwmsg").innerHTML="";f.current.focus()}else{f.reset();b&&b.focus()}}
/* ===== change password (email accounts): check the current password first, then set the new one ===== */
async function changePassword(f){const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button:not(.pwtoggle)"),box=f.querySelector(".pwmsg");
 const say=(t,ok)=>{box.innerHTML=`<div class="${ok?"okbox":"note"}" style="margin-bottom:4px">${t}</div>`};
 if(!fd.current)return say("Enter your current password.");
 if(String(fd.password).length<8)return say("New password must be at least 8 characters.");
 if(fd.password!==fd.password2)return say("New passwords don’t match.");
 if(fd.password===fd.current)return say("New password must be different from the current one.");
 btn.disabled=true;try{
  const tk=await Captcha.token(f);const chk=await sb.auth.signInWithPassword({email:user.email,password:fd.current,...(tk?{options:{captchaToken:tk}}:{})});Captcha.reset(f);
  if(chk.error){btn.disabled=false;return say(/invalid/i.test(chk.error.message)?"Current password is incorrect.":esc(authErr(chk.error)))}
  const{error}=await sb.auth.updateUser({password:fd.password});btn.disabled=false;
  if(error)return say(esc(authErr(error)));
  f.reset();toast("Password updated ✓");pwToggle(false)}
 catch(e){btn.disabled=false;say(esc(authErr(e)))}}
/* ===== wishlist saved in the account (same list on every device) ===== */
async function syncFavs(){if(!sb||!user)return;try{
 const{data,error}=await sb.from("wishlists").select("product_id");if(error)throw error;
 const remote=data.map(r=>r.product_id),local=favs.filter(id=>!remote.includes(id)&&prod(id));
 if(local.length)await sb.from("wishlists").insert(local.map(product_id=>({product_id})));
 favs=[...new Set([...remote,...local])];LS.set("favs",favs);badges();
 document.querySelectorAll('[data-act="fav"]').forEach(b=>b.classList.toggle("on",favs.includes(b.dataset.id)));if(location.hash.startsWith("#/favorites"))render()}catch(e){console.warn("wishlist sync failed",e&&e.message)}}
function favRemote(id,on){if(!sb||!user)return;(on?sb.from("wishlists").insert({product_id:id}):sb.from("wishlists").delete().eq("product_id",id)).then(({error})=>{if(error&&!/duplicate/i.test(error.message))console.warn("wishlist save failed",error.message)})}
/* ===== delete my account ===== */
async function deleteAccount(f){const msg=f.querySelector(".delmsg"),btn=f.querySelector("button");msg.innerHTML="";
 if(f.confirm.value.trim()!=="DELETE"){msg.innerHTML=`<div class="note">Please type DELETE to confirm.</div>`;return}
 btn.disabled=true;const{error}=await sb.rpc("delete_my_account",{p_confirm:"DELETE"});btn.disabled=false;
 if(error){const m=error.message||"",n=(m.match(/:(\d+)/)||[])[1];
  msg.innerHTML=`<div class="note">${/OPEN_ORDERS/.test(m)?`You have ${n} order${n==="1"?"":"s"} in progress. You can delete your account once ${n==="1"?"it’s":"they’re"} delivered or cancelled.`:/OPEN_RETURNS/.test(m)?"You have a return in progress. You can delete your account once it’s completed.":/ADMIN_ACCOUNT/.test(m)?"This account manages the shop and can’t be deleted here.":"Couldn’t delete the account. Please try again or contact us."}</div>`;return}
 try{await sb.auth.signOut({scope:"local"})}catch(e){}
 user=null;profile=null;favs=[];LS.set("favs",favs);LS.set("buyer",{});badges();acctBadge();toast("Your account has been deleted");location.hash="#/"}
async function acSubmit(k,f){
 if(k==="acNotif")return saveNotif(f);
 if(k==="acRetShip")return retShip(f);
 if(k==="acEmail")return changeEmail(f);
 if(k==="acOrdSearch"){location.hash=ordLink({s:f.s.value.trim().slice(0,80),page:""});return}
 if(k==="acPeriod"){const per=f.period.value;if(per==="custom"){if(!f.from.value&&!f.to.value){f.from.focus();return}if(f.from.value&&f.to.value&&f.from.value>f.to.value){const x=f.from.value;f.from.value=f.to.value;f.to.value=x}location.hash=ordLink({period:"custom",from:f.from.value,to:f.to.value,page:""});return}location.hash=ordLink({period:per,page:"",from:"",to:""});return}
 if(k==="acPassword")return changePassword(f);
 if(k==="acAddr")return Addr.save(f);
 if(k!=="acProfile")return authSubmit(k,f);
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");const busy=b=>{btn.disabled=b};
 try{
 if(k==="acProfile"){busy(true);const row={id:user.id};fd.full_name=(String(fd.first||"").trim()+" "+String(fd.last||"").trim()).trim();["full_name","phone"].forEach(x=>row[x]=String(fd[x]||"").trim()||null);
  const{data,error}=await sb.from("profiles").upsert(row).select().maybeSingle();busy(false);if(error)return acMsg(esc(authErr(error)));profile=data;
  if(row.full_name)sb.auth.updateUser({data:{full_name:row.full_name}}).catch(()=>{});const n=$("#acName");if(n)n.textContent=row.full_name||"";acMsg("Saved ✓",true);return}
 }catch(e){busy(false);acMsg(esc(authErr(e)))}}
/* My orders: choosing a period applies at once (custom dates — after «Show») */
document.addEventListener("change",e=>{const t=e.target;if(!t.matches||!t.matches('[data-form="acPeriod"] [name=period]'))return;const c=t.form.querySelector(".ocustom");
 if(t.value==="custom"){c.hidden=false;t.form.from.focus();return}c.hidden=true;t.form.requestSubmit()});

/* ===== Custom art requests in the account (paintings, weaving): status, price, new messages from the shop ===== */
const MA_ST={new:"Request",quoted:"Quote ready",accepted:"Deposit due",painting:"In progress",finished:"Photos ready",shipped:"Shipped",delivered:"Delivered",declined:"Declined",closed:"Closed",cancelled:"Cancelled"};
async function fillMyArt(){const box=$("#acMain");if(!box)return;if(NotifUnread.art){NotifUnread.n-=NotifUnread.art;NotifUnread.art=0;NotifUnread.show();sb.rpc("notif_mark_read_by",{p_kind:"art"}).then(()=>{})}
 const{data,error}=await sb.rpc("my_art_requests");if(!$("#acMain"))return;if(error){box.innerHTML=`<div class="note">Couldn’t load your requests. Please refresh the page.</div>`;return}
 const L=Array.isArray(data)?data:[],on=["paint","weave"].filter(k=>artCfg(k).on===true);
 const ic='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.5"/></svg>';
 box.innerHTML=`<h1 style="margin-top:0">Custom art</h1><p class="muted" style="margin-top:-6px">Your requests for paintings and handwoven pieces. Open one to see the quote, progress photos and messages.</p>
 ${L.length?`<div class="panel myart">${L.map(r=>{const V=r.kind==="weave",st=r.status==="accepted"&&r.deposit_paid?"In progress":MA_ST[r.status]||r.status;return `<a class="marow" href="#/${V?"handwoven":"paintings"}/request/${esc(r.key)}"><span class="maic">${ic}</span><span><span class="maname">${esc(r.no)}${r.item?" · "+esc(r.item):V?"":" · Painting"}</span><span class="mast ${esc(r.status)}">${esc(st)}</span>${artNeedsMe(r)&&artNeedTxt(r)?`<span class="manew">${artNeedTxt(r)}</span>`:""}${+r.unread?`<span class="manew">${+r.unread} new ${+r.unread===1?"message":"messages"}</span>`:""}${r.has_address===false&&["quoted","accepted","painting","finished"].includes(r.status)?`<span class="manew">Add a delivery address</span>`:""}<div class="mameta">${r.w&&r.h?artSz(r.w,r.h,V)+" · ":""}${r.price!=null?money(+r.price)+" · ":""}${(()=>{const P=+r.price,D=r.deposit!=null?+r.deposit:null;if(r.price==null||D==null||["declined","closed"].includes(r.status))return"";if(r.paid)return"paid in full · ";if(r.deposit_paid)return D>=P?"paid · ":r.approved?`balance ${money(P-D)} due · `:"deposit paid · ";return r.status==="new"||r.status==="quoted"?`deposit ${money(D)} · `:`deposit ${money(D)} due · `})()}${r.carrier?esc(r.carrier)+(r.tracking?" "+esc(r.tracking):""):r.ready?"ready by "+fmtDay(r.ready):"requested "+fmtDate(r.created_at)}${+r.updates?` · ${+r.updates} progress ${+r.updates===1?"update":"updates"}`:""}</div></span><span class="btn sm">Open</span></a>`}).join("")}</div>`
 :`<div class="empty"><b>No custom requests yet</b>${on.length?`Want something one of a kind?<br><br>${on.map(k=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Handwoven pieces":"Custom paintings"}</a>`).join(" ")}`:""}</div>`}`}
/* a dot on the account button when the shop has written about a custom request */
const ArtUnread={at:0,n:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.show(0);return}if(!force&&Date.now()-this.at<120000)return this.show(this.n);this.at=Date.now();
  try{const{data}=await sb.rpc("my_art_requests");const L=Array.isArray(data)?data:[];this.n=L.reduce((a,r)=>a+(+r.unread||0),0);this.need=L.filter(artNeedsMe).length;this.list=L}catch(e){}this.show(this.n)},
 show(n){document.querySelectorAll("[data-artun]").forEach(x=>{x.hidden=!n;x.textContent=n||""});{const t=n+(this.need||0);document.querySelectorAll("[data-artneed]").forEach(x=>{x.hidden=!t;x.textContent=t;x.title=[this.need?`${this.need} waiting for you`:"",n?`${n} new ${n===1?"message":"messages"}`:""].filter(Boolean).join(" · ")})}const art=n;n=n+(typeof NotifUnread!=="undefined"?NotifUnread.n:0);acctAlert(art,n-art,this.need||0)}};
/* header account button: count of what's new — beige for updates, red when the customer has to do something; the account menu says what */
function acctAlert(msgs,upd,need){const b=$("#acctBtn");if(!b)return;const N=typeof NotifUnread!=="undefined"?NotifUnread:{ord:0,ret:0,art:0},oUp=(N.ord||0)+(N.ret||0),aUp=N.art||0,tot=msgs+upd+need;let d=b.querySelector(".acnew");
 if(tot&&!d){d=document.createElement("span");d.className="acnew";d.setAttribute("aria-hidden","true");b.appendChild(d)}if(!tot&&d)d.remove();
 if(d){d.textContent=tot>9?"9+":tot;d.classList.toggle("act",!!need)}b.classList.toggle("hasnew",!!tot);
 const parts=[need?`${need} ${need===1?"request needs":"requests need"} your action`:"",msgs?`${msgs} new ${msgs===1?"message":"messages"}`:"",upd?`${upd} new ${upd===1?"update":"updates"}`:""].filter(Boolean);b.title=parts.join(" · ");
 const a=$("#amAlerts");if(a)a.innerHTML=(need?`<a class="amcta" href="#/account/art" role="menuitem"><b>${need===1?"Your custom art request needs you":`${need} custom art requests need you`}</b><span>${artNeedLine()} →</span></a>`:"")+(msgs?`<a class="aminfo" href="#/account/art" role="menuitem">${msgs} new ${msgs===1?"message":"messages"} about your custom art →</a>`:"")+(aUp?`<a class="aminfo" href="#/account/art" role="menuitem">${aUp} new ${aUp===1?"update":"updates"} on your custom art →</a>`:"")+(oUp?`<a class="aminfo" href="#/account/${N.ord?"orders":"returns"}" role="menuitem">${oUp} new ${oUp===1?"update":"updates"} on your orders →</a>`:"")}
function artNeedLine(){const L=ArtUnread.list||[];const t=L.filter(artNeedsMe).map(artNeedTxt).filter(Boolean);return t.length?[...new Set(t)].join(", "):"Open your requests"}
/* the account menu / button also shows new messages about custom requests */
{const f=acctBadge;acctBadge=function(){f();ArtUnread.check()}}

/* ===== Shipping addresses (My account → Shipping addresses): up to 10, one default; the seller sees them in the customer card ===== */
const Addr={list:null,
 async load(force){if(!sb||!user)return[];if(this.list&&!force)return this.list;const{data,error}=await sb.from("customer_addresses").select("*").order("is_default",{ascending:false}).order("created_at",{ascending:false});if(error)throw error;this.list=data||[];return this.list},
 line(a){return [a.address,a.address2,a.city,[a.state,a.zip].join(" ")].filter(Boolean).join(", ")},
 card(a){return `<div class="adrcard${a.is_default?" def":""}"><div><b>${esc(a.name)}</b>${a.is_default?' <span class="adrdef">Default</span>':""}<div>${esc(a.address)}${a.address2?", "+esc(a.address2):""}</div><div>${esc(a.city)}, ${esc(a.state)} ${esc(a.zip)}</div><div class="muted small">United States${a.phone?" · "+esc(a.phone):""}</div></div>
  <div class="adracts"><button type="button" class="btn sm" data-act="adredit" data-id="${a.id}">Edit</button>${a.is_default?"":`<button type="button" class="btn sm" data-act="adrdef" data-id="${a.id}">Set as default</button>`}<button type="button" class="linkbtn" data-act="adrdel" data-id="${a.id}">Remove</button></div></div>`},
 form(a){a=a||{};const p=profile||{},v=k=>esc(a[k]??(a.id?"":({name:p.full_name||(user.user_metadata&&user.user_metadata.full_name)||"",phone:p.phone||""})[k]||""));
  return `<form class="panel" data-form="acAddr" novalidate>${a.id?`<input type="hidden" name="id" value="${a.id}">`:""}<h2>${a.id?"Edit address":"Add a shipping address"}</h2><div class="form">
  ${(()=>{const[n1,n2]=splitName(a.name??(a.id?"":p.full_name||(user.user_metadata&&user.user_metadata.full_name)||""));return `<div><label>First name <span class="req">*</span></label><input class="field" name="first" autocomplete="given-name" maxlength="60" value="${esc(n1)}" placeholder="John" required></div><div><label>Last name <span class="req">*</span></label><input class="field" name="last" autocomplete="family-name" maxlength="60" value="${esc(n2)}" placeholder="Smith" required></div>`})()}
  <div class="full"><label>Street address (house number and street) <span class="req">*</span></label><input class="field" name="address" autocomplete="address-line1" maxlength="150" value="${v("address")}" placeholder="123 Main St" required><div class="ferr" data-for="address"></div></div>
  <div class="full"><label>Apartment, suite, unit, floor <span class="muted small">(optional)</span></label><input class="field" name="address2" autocomplete="address-line2" maxlength="60" value="${v("address2")}" placeholder="Apt 4B"></div>
  <div><label>City <span class="req">*</span></label><input class="field" name="city" autocomplete="address-level2" maxlength="100" value="${v("city")}" required></div>
  <div><label>State <span class="req">*</span></label><select class="field" name="state" autocomplete="address-level1" required><option value="">Select state</option>${US_STATES.map(([c,n])=>`<option value="${c}" ${a.state===c?"selected":""}>${n}</option>`).join("")}</select></div>
  <div><label>ZIP code <span class="req">*</span></label><input class="field" name="zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" value="${v("zip")}" placeholder="12345" required><div class="ferr" data-for="zip"></div></div>
  <div><label>Phone <span class="muted small">(for the carrier)</span></label><input class="field" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${v("phone")}" placeholder="(555) 123-4567"></div>
  <div><label>Country</label><input class="field" value="United States" disabled></div>
  ${a.is_default?"":`<label class="check full"><input type="checkbox" name="is_default" value="1" ${!a.id&&!(this.list||[]).length?"checked disabled":""}> Use as my default shipping address</label>`}</div>
  <div id="acMsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">${a.id?"Save address":"Add address"}</button><button type="button" class="btn" data-act="adrcancel">Cancel</button></div></form>`},
 async fill(edit){const box=$("#acMain");if(!box)return;let L;try{L=await this.load(true)}catch(e){box.innerHTML=`<div class="note">Couldn’t load your addresses. Please refresh the page.</div>`;return}if(!$("#acMain"))return;
  const ed=edit==="new"?{}:edit?L.find(a=>String(a.id)===String(edit)):null;
  box.innerHTML=`<h1 style="margin-top:0">Shipping addresses</h1><p class="muted" style="margin-top:-6px">Where we deliver your orders. Your default address is filled in at checkout — you can pick another one there.</p>
  ${ed?this.form(ed):`${L.length?`<div class="adrlist">${L.map(a=>this.card(a)).join("")}</div>`:`<div class="empty"><b>No saved addresses yet</b>Add one and we’ll fill it in for you at checkout.</div>`}${L.length<10?`<button type="button" class="btn primary" data-act="adradd" style="margin-top:14px">+ Add address</button>`:`<p class="help">You can save up to 10 addresses.</p>`}`}`;
  if(ed){const i=box.querySelector("input[name=name]");i&&(ed.id?null:i.value?box.querySelector("input[name=address]").focus():i.focus())}},
 async save(f){const fd=Object.fromEntries(new FormData(f));["first","last","address","address2","city","zip","phone"].forEach(k=>fd[k]=String(fd[k]||"").trim());fd.name=(fd.first+" "+fd.last).trim();
  const errs={};if(!fd.first)errs.first=1;if(!fd.last)errs.last=1;if(!/\d/.test(fd.address)||!/[A-Za-z]/.test(fd.address))errs.address="Enter the house number and street";if(!fd.city)errs.city=1;if(!/^[A-Z]{2}$/.test(fd.state||""))errs.state=1;if(!/^\d{5}(-\d{4})?$/.test(fd.zip))errs.zip="Enter a 5-digit ZIP code";
  const bad=Object.keys(errs);f.querySelectorAll(".field").forEach(i=>i.classList.toggle("bad",bad.includes(i.name)));f.querySelectorAll(".ferr").forEach(x=>{const m=errs[x.dataset.for];x.textContent=typeof m==="string"?m:""});
  if(bad.length){acMsg("Please fill in the highlighted fields.");const b=f.querySelector(".field.bad");b&&b.focus();return}
  const row={name:fd.name,address:fd.address,address2:fd.address2||null,city:fd.city,state:fd.state,zip:fd.zip,phone:fd.phone||null};if(fd.is_default||(!fd.id&&!(this.list||[]).length))row.is_default=true;
  const btn=f.querySelector("button.primary");btn.disabled=true;
  const{error}=fd.id?await sb.from("customer_addresses").update(row).eq("id",fd.id):await sb.from("customer_addresses").insert(row);btn.disabled=false;
  if(error)return acMsg(/TOO_MANY/.test(error.message)?"You can save up to 10 addresses.":"Couldn’t save the address. Please check it and try again.");
  toast(fd.id?"Address saved ✓":"Address added ✓");this.fill()},
 async setDefault(id){const{error}=await sb.from("customer_addresses").update({is_default:true}).eq("id",id);if(error)return toast("Couldn’t update the address");toast("Default address updated ✓");this.fill()},
 async remove(id){const a=(this.list||[]).find(x=>String(x.id)===String(id));if(!a||!confirm(`Remove this address?\n\n${this.line(a)}`))return;
  const{error}=await sb.from("customer_addresses").delete().eq("id",id);if(error)return toast("Couldn’t remove the address");toast("Address removed");this.fill()},
 /* checkout: the address fields filled from a saved address */
 toForm(f,a){if(!f||!a)return;const set=(k,v)=>{if(f[k])f[k].value=v||""};if(a.name&&f.first&&typeof splitName==="function"){const[n1,n2]=splitName(a.name);set("first",n1);set("last",n2)}set("address",a.address);set("address2",a.address2);set("city",a.city);set("state",a.state);set("zip",a.zip);if(a.phone&&f.phone&&!f.phone.value)f.phone.value=a.phone;
  f.state.dispatchEvent(new Event("change",{bubbles:true}));const sv=f.querySelector("[name=saveaddr]");if(sv){sv.checked=false;sv.closest("label").hidden=true}},
 same(a,fd){const n=s=>String(s||"").trim().toLowerCase();return n(a.address)===n(fd.address)&&n(a.address2)===n(fd.address2)&&n(a.city)===n(fd.city)&&a.state===fd.state&&n(a.zip)===n(fd.zip)},
 /* after checkout: save a new address to the account if the customer ticked the box */
 async saveFromCheckout(fd){if(!sb||!user||!fd.saveaddr)return;try{const L=await this.load(true);if(L.some(a=>this.same(a,fd))||L.length>=10)return;
  await sb.from("customer_addresses").insert({name:fd.name,address:fd.address,address2:fd.address2||null,city:fd.city,state:fd.state,zip:fd.zip,phone:fd.phone||null,...(L.length?{}:{is_default:true})});this.list=null}catch(e){}}};

/* ===== My account: menu and the sections Returns & refunds, Wishlist, Messages, Notifications ===== */
const AC_NAV=[ ["orders","My orders",'<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>'],
 ["returns","Returns & refunds",'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'],
 ["addresses","Shipping addresses",'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'],
 ["art","Custom art",'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>'],
 ["wishlist","Wishlist",'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>'],
 ["messages","Messages",'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 20 12z"/>'],
 ["notifications","Notifications",'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'],
 ["profile","Profile",'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.6 3.7-5.5 7-5.5s6.1 1.9 7 5.5"/>']];
const acHead=(h,sub)=>`<h1 style="margin-top:0">${h}</h1>${sub?`<p class="muted" style="margin-top:-6px">${sub}</p>`:""}`;
/* Returns & refunds: the customer's return requests (with status) and orders that were refunded */
async function fillReturns(){const box=$("#acMain");if(!box)return;if(NotifUnread.ret){NotifUnread.n-=NotifUnread.ret;NotifUnread.ret=0;NotifUnread.show();sb.rpc("notif_mark_read_by",{p_kind:"return"}).then(()=>{})}
 const[R,F]=await Promise.all([sb.from("return_requests").select("id,order_id,user_id,status,reason,free_return,created_at,seller_note,items,return_carrier,return_tracking,return_label,return_shipped_at,no_return").order("created_at",{ascending:false}).limit(100),
  sb.from("orders").select("id,order_no,created_at,total,payment_status,status").in("payment_status",["refunded","partially_refunded"]).order("created_at",{ascending:false}).limit(100)]);
 if(!$("#acMain"))return;if(R.error||F.error){box.innerHTML=`<div class="note">Couldn’t load your returns. Please refresh the page.</div>`;return}
 const L=R.data||[],ids=[...new Set(L.map(r=>r.order_id))],ON={};
 if(ids.length){const{data}=await sb.from("orders").select("id,order_no").in("id",ids);(data||[]).forEach(o=>ON[o.id]=o.order_no)}if(!$("#acMain"))return;
 const days=+((S.settings||{}).returnDays)||14,RF=F.data||[];
 box.innerHTML=acHead("Returns &amp; refunds",`You can return items within ${days} days of delivery. To start a return, open the order in <a class="textlink" href="#/account/orders?st=delivered">My orders</a> and choose “Return items”.`)+
 `<div class="panel"><h2>Return requests</h2>${L.length?L.map(r=>{const no=ON[r.order_id],n=(r.items||[]).reduce((s,i)=>s+(+i.qty||1),0);return `<div class="acrow acret"><div class="acrethd"><b class="acretno">${no?`Order # <a class="acordno" href="#/account/orders/${encodeURIComponent(no)}">${esc(no)}</a>`:"Order"}</b><span class="muted small acretmeta">Requested ${fmtDate(r.created_at)}${n?` · ${n} item${n===1?"":"s"}`:""}${r.reason?` · ${esc((typeof RET_REASONS!=="undefined"&&RET_REASONS[r.reason]||[r.reason])[0])}`:""}</span>${no?`<a class="btn sm" href="#/account/orders/${encodeURIComponent(no)}">View order</a>`:"<span></span>"}</div>${retStatus(r)}</div>`}).join(""):`<p class="muted" style="margin:0">You haven’t requested any returns.</p>`}</div>
 <div class="panel"><h2>Refunds</h2>${RF.length?RF.map(o=>`<div class="acrow acret"><div class="acrethd"><b class="acretno">Order # <a class="acordno" href="#/account/orders/${encodeURIComponent(o.order_no)}">${esc(o.order_no)}</a></b><span class="muted small acretmeta">Placed ${fmtDate(o.created_at)} · order total ${money(o.total)}</span><a class="btn sm" href="#/account/orders/${encodeURIComponent(o.order_no)}">View order</a></div><div class="small" style="margin-top:6px">${o.payment_status==="refunded"?"Refunded in full":"Partially refunded"} to your original payment method. Refunds can take 5–10 business days to appear.</div></div>`).join(""):`<p class="muted" style="margin:0">No refunds yet.</p>`}</div>`}
/* Wishlist inside the account */
function fillWish(){const box=$("#acMain");if(!box)return;const L=favs.map(prod).filter(p=>p&&p.active);
 box.innerHTML=acHead("Wishlist",L.length?`${L.length} saved item${L.length===1?"":"s"}. Tap the heart on any product to add or remove it.`:"")+(L.length?`<div class="grid acwish">${L.map(card).join("")}</div>`:`<div class="panel"><div class="empty" style="border:0;padding:30px 0"><b>${t("favEmpty")}</b>${t("favEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`)}
/* Messages: the customer's chat conversations; «Open» continues one in the chat window */
async function fillMsgs(){const box=$("#acMain");if(!box)return;
 const{data,error}=await sb.rpc("my_chats");if(!$("#acMain"))return;
 if(error){box.innerHTML=`<div class="note">Couldn’t load your messages. Please refresh the page.</div>`;return}
 const L=Array.isArray(data)?data:[];
 box.innerHTML=acHead("Messages","Your conversations with our team. We usually reply within one business day.")+
 `<div class="panel">${L.length?L.map(c=>`<div class="acrow"><div><b>${esc(c.topic||(c.order_no?"About order # "+c.order_no:"Conversation"))}</b>${c.replied?' <span class="acnewtag">New reply</span>':""}<span class="muted small"> · ${fmtDate(c.last_at||c.created_at)}${c.status==="closed"?" · closed":""}</span>${c.preview?`<div class="small acprev">${esc(c.preview)}</div>`:""}</div><button class="btn sm" data-acchat="${esc(c.key)}">Open</button></div>`).join(""):`<p class="muted" style="margin:0 0 4px">No messages yet.</p>`}
 <div style="margin-top:14px"><button class="btn primary" data-acchat="new">Start a new conversation</button> <a class="btn" href="#/contacts">Contact form</a></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-acchat]");if(!b||typeof Chat==="undefined")return;const k=b.dataset.acchat;
 if(k==="new"||k!==Chat.key){Chat.key=k==="new"?null:k;Chat.msgs=[];Chat.last=0;LS.set("chatKey",Chat.key);LS.set("chatMsgs",[]);Chat.badge&&Chat.badge()}
 if(!$("#chatBtn")&&Chat.init)Chat.init();if($("#chatPanel"))Chat.toggle(true)});
/* Notifications: order emails are always sent; offers by email (saved to the profile); chat sound on this device */
async function fillNotif(){const box=$("#acMain");if(!box)return;if(typeof ArtUnread!=="undefined"&&!ArtUnread.list){ArtUnread.at=0;await ArtUnread.check(true)}
 const{data}=await sb.from("profiles").select("marketing_opt_in").eq("id",user.id).maybeSingle();if(!$("#acMain"))return;
 const on=!!(data&&data.marketing_opt_in),snd=typeof Beep!=="undefined"&&Beep.on();
 /* 10 per page, newest first: #/account/notifications?page=N */
 const PG=10,qs=new URLSearchParams(location.hash.split("?")[1]||""),[N,U]=await Promise.all([sb.from("customer_notifications").select("id,kind,title,body,link,created_at,read_at",{count:"exact"}).order("created_at",{ascending:false}).range(0,0),sb.from("customer_notifications").select("id",{count:"exact",head:true}).is("read_at",null)]);if(!$("#acMain"))return;
 const total=N.count||0,pages=Math.max(1,Math.ceil(total/PG)),page=Math.min(pages,Math.max(1,parseInt(qs.get("page"))||1));
 const P=await sb.from("customer_notifications").select("id,kind,title,body,link,created_at,read_at").order("created_at",{ascending:false}).range((page-1)*PG,page*PG-1);if(!$("#acMain"))return;
 const L=P.data||[],un=U.count||0,nl=n=>"#/account/notifications"+(n>1?"?page="+n:"");
 const pager=pages>1?`<nav class="opager" aria-label="Notification pages">${page>1?`<a class="btn sm" href="${nl(page-1)}">← Previous</a>`:`<span class="btn sm" aria-disabled="true">← Previous</span>`}<span class="opnums">${Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=7||n===1||n===pages||Math.abs(n-page)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="muted">…</span>':"")+(n===page?`<b aria-current="page">${n}</b>`:`<a href="${nl(n)}">${n}</a>`)).join("")}</span>${page<pages?`<a class="btn sm" href="${nl(page+1)}">Next →</a>`:`<span class="btn sm" aria-disabled="true">Next →</span>`}</nav>`:"";
 const WA=(typeof ArtUnread!=="undefined"&&ArtUnread.list||[]).filter(artNeedsMe),{data:RA}=await sb.from("return_requests").select("id,order_id,created_at").eq("status","approved").is("return_shipped_at",null).eq("no_return",false).limit(20);if(!$("#acMain"))return;
 const RON={};if(RA&&RA.length){const{data:o}=await sb.from("orders").select("id,order_no").in("id",RA.map(r=>r.order_id));(o||[]).forEach(x=>RON[x.id]=x.order_no)}
 const wait=[...WA.map(r=>({t:(artNeedTxt(r)||"Open your request")+" — request "+r.no,s:r.kind==="weave"?"Handwoven piece":"Custom painting",h:"#/"+(r.kind==="weave"?"handwoven":"paintings")+"/request/"+encodeURIComponent(r.key)})),...(RA||[]).map(r=>({t:"Send your return — order "+(RON[r.order_id]||""),s:"Your return was approved. Ship the items, then add the tracking number or a photo of the label.",h:"#/account/returns"}))];
 box.innerHTML=acHead("Notifications","Updates about your orders, returns and custom art.")+(wait.length?`<div class="panel acwait"><h2>Waiting for you <span class="acbadge act">${wait.length}</span></h2>${wait.map(w=>`<a class="acnote unread act" href="${esc(w.h)}"><span class="acnic k-act" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg></span><span class="acntx"><b>${esc(w.t)}</b><span>${esc(w.s)}</span></span><span class="acgo">Open →</span></a>`).join("")}</div>`:"")+`<div class="panel acfeed"><div class="acfeedhead"><h2>Updates${un?` <span class="acbadge">${un}</span>`:""}</h2>${un?`<button type="button" class="linkbtn textlink" data-notall>Mark all as read</button>`:""}</div>
 ${L.length?L.map(x=>`<a class="acnote ${x.read_at?"":"unread"}" href="${esc(x.link||"#/account")}" data-notid="${x.id}"><span class="acnic k-${esc(x.kind)}" aria-hidden="true">${NOTIF_IC[x.kind]||NOTIF_IC.order}</span><span class="acntx"><b>${esc(x.title)}</b>${x.body?`<span>${esc(x.body)}</span>`:""}<small>${notifAgo(x.created_at)}</small></span>${x.read_at?"":`<i class="acndot" aria-label="Unread"></i>`}</a>`).join("")+pager+(total>PG?`<p class="muted small" style="margin:10px 0 0;text-align:center">${(page-1)*PG+1}–${Math.min(total,page*PG)} of ${total}</p>`:""):`<p class="muted" style="margin:0">No updates yet. We’ll let you know here when your order status changes or there’s news about your custom art.</p>`}</div>
 <form class="panel acnotif" data-form="acNotif"><h2 style="margin:0">Email preferences</h2>
 <label class="acsw"><input type="checkbox" checked disabled><span><b>Order and delivery updates</b><small>Order confirmation, shipping and tracking details by email to ${esc(user.email)}. These are always on so you never miss your order.</small></span></label>
 <label class="acsw"><input type="checkbox" name="promo" ${on?"checked":""}><span><b>Offers and new arrivals</b><small>Occasional emails about new collections and special offers. Unsubscribe any time.</small></span></label>
 <label class="acsw"><input type="checkbox" name="snd" ${snd?"checked":""}><span><b>Sound for chat replies</b><small>Play a soft sound when we reply in the chat (on this device).</small></span></label>
 <div><button class="btn primary">Save preferences</button></div></form>`;
 /* everything listed here is now seen: counters go away (the highlight stays on this visit) */
 if(un){NotifUnread.n=0;NotifUnread.ord=0;NotifUnread.ret=0;NotifUnread.art=0;NotifUnread.show();sb.rpc("notif_mark_read",{p_id:null}).then(()=>{})}}
async function saveNotif(f){const b=f.querySelector("button.primary");b.disabled=true;LS.set("sndOn",!!f.snd.checked);
 const on=!!f.promo.checked,{error}=await sb.from("profiles").upsert({id:user.id,marketing_opt_in:on,marketing_opt_at:on?new Date().toISOString():null});b.disabled=false;
 toast(error?"Couldn’t save. Please try again.":"Preferences saved ✓")}

/* Profile: US phone shown as +1 (555) 123-4567 while typing */
function fmtUsPhone(v){let d=String(v||"").replace(/\D/g,"");if(!d)return"";if(d.length===11&&d[0]==="1")d=d.slice(1);if(d.length>10)return String(v);
 return "+1 "+(d.length>3?`(${d.slice(0,3)}) `:"("+d)+(d.length>6?`${d.slice(3,6)}-${d.slice(6)}`:d.slice(3))}
document.addEventListener("input",e=>{const i=e.target;if(!i.matches||!i.matches("[data-usphone]"))return;const end=i.selectionStart===i.value.length;let d=i.value.replace(/^\s*\+1\s*/,"").replace(/\D/g,"");if(d.length===11&&d[0]==="1")d=d.slice(1);
 if(e.inputType&&e.inputType.startsWith("delete")&&!/\d$/.test(i.value))return;if(end)i.value=d.length?fmtUsPhone(d.slice(0,10)):""});
/* Profile: change email (Supabase sends a confirmation link to the new address); sign out on other devices */
document.addEventListener("click",async e=>{const t=e.target.closest&&e.target.closest("[data-acemail],[data-acothers]");if(!t)return;
 if(t.hasAttribute("data-acemail")){const f=$('[data-form="acEmail"]'),b=$("button[data-acemail][aria-expanded]");if(!f)return;f.hidden=!f.hidden;if(b)b.setAttribute("aria-expanded",String(!f.hidden));if(!f.hidden){f.querySelector(".emmsg").innerHTML="";f.email.focus()}else f.reset();return}
 if(!confirm("Sign out of your account on all other devices and browsers? You’ll stay signed in here."))return;t.disabled=true;
 const{error}=await sb.auth.signOut({scope:"others"});t.disabled=false;toast(error?"Couldn’t sign out other devices. Please try again.":"Signed out on other devices ✓")});
async function changeEmail(f){const em=String(f.email.value||"").trim().toLowerCase(),box=f.querySelector(".emmsg"),btn=f.querySelector("button.primary");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){box.innerHTML=`<div class="note">Please enter a valid email, e.g. name@example.com</div>`;f.email.focus();return}
 if(em===String(user.email||"").toLowerCase()){box.innerHTML=`<div class="note">That’s already your email.</div>`;return}
 btn.disabled=true;const{error}=await sb.auth.updateUser({email:em},{emailRedirectTo:SITE_URL+"#/account/profile"});btn.disabled=false;
 box.innerHTML=error?`<div class="note">${esc(authErr(error))}</div>`:`<div class="note ok">Check ${esc(em)} — we’ve sent a link to confirm your new email. Until then, keep using ${esc(user.email)}.</div>`}

/* ===== in-site notifications for customers: order status, returns, custom art (written by database triggers) ===== */
const NOTIF_IC={order:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
 refund:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
 return:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
 art:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.5"/></svg>'};
function notifAgo(t){const m=Math.round((Date.now()-Date.parse(t))/60000);if(m<1)return"Just now";if(m<60)return m+" min ago";const h=Math.round(m/60);if(h<24)return h+" h ago";const d=Math.round(h/24);return d<7?d+(d===1?" day ago":" days ago"):fmtDate(t)}
const NotifUnread={n:0,ord:0,ret:0,art:0,at:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.n=0;this.show();return}if(!force&&Date.now()-this.at<60000)return this.show();this.at=Date.now();
  try{const[{data,error},RW]=await Promise.all([sb.from("customer_notifications").select("kind").is("read_at",null).limit(300),sb.from("return_requests").select("id",{count:"exact",head:true}).eq("status","approved").is("return_shipped_at",null).eq("no_return",false)]);this.retWait=(RW&&RW.count)||0;if(!error){const L=data||[];this.n=L.length;this.ord=L.filter(x=>x.kind==="order"||x.kind==="refund").length;this.ret=L.filter(x=>x.kind==="return").length;this.art=L.filter(x=>x.kind==="art").length}}catch(e){}this.show()},
 show(){const put=(a,v)=>document.querySelectorAll(a).forEach(x=>{x.hidden=!v;x.textContent=v>99?"99+":v||""});{const need=(typeof ArtUnread!=="undefined"&&ArtUnread.need)||0,rw=this.retWait||0,t=this.n+need+rw;put("[data-notun]",t);document.querySelectorAll("[data-notun]").forEach(x=>x.classList.toggle("act",!!(need+rw)))}put("[data-ordun]",this.ord||0);put("[data-retun]",(this.ret||0)+(this.retWait||0));document.querySelectorAll("[data-retun]").forEach(x=>x.classList.toggle("act",!!this.retWait));if(typeof ArtUnread!=="undefined")ArtUnread.show(ArtUnread.n)}};
{const f=acctBadge;acctBadge=function(){f();NotifUnread.check()}}
setInterval(()=>{if(!document.hidden)NotifUnread.check()},90000);
document.addEventListener("click",async e=>{const a=e.target.closest&&e.target.closest("[data-notid],[data-notall]");if(!a||!sb)return;
 if(a.hasAttribute("data-notall")){a.disabled=true;await sb.rpc("notif_mark_read",{p_id:null});NotifUnread.n=0;NotifUnread.show();if(location.hash.startsWith("#/account/notifications"))fillNotif();return}
 if(a.classList.contains("unread")){a.classList.remove("unread");const d=a.querySelector(".acndot");d&&d.remove();NotifUnread.n=Math.max(0,NotifUnread.n-1);NotifUnread.show();sb.rpc("notif_mark_read",{p_id:+a.dataset.notid}).then(()=>{})}});

/* custom art requests where the customer has something to do: accept the price, pay the deposit, approve the photos, pay the balance, add an address */
function artNeedsMe(r){const P=+r.price||0,D=r.deposit!=null?+r.deposit:0;return r.status==="quoted"||(r.status==="accepted"&&!r.deposit_paid&&D>0)||(r.status==="finished"&&!r.approved)||(r.status==="finished"&&r.approved&&!r.paid&&P>D)||(r.has_address===false&&["quoted","accepted","painting","finished"].includes(r.status))}
function artNeedTxt(r){const P=+r.price||0,D=r.deposit!=null?+r.deposit:0;return r.status==="quoted"?"Review the quote":r.status==="accepted"&&!r.deposit_paid&&D>0?"Pay the deposit":r.status==="finished"&&!r.approved?"Approve the photos":r.status==="finished"&&r.approved&&!r.paid&&P>D?"Pay the balance":""}
{const f=acctBadge;acctBadge=function(){f();if(typeof ArtUnread!=="undefined")ArtUnread.show(ArtUnread.n)}}

/* ===== Orders (storefront): saving a new order, My orders, cancel before shipping, returns, invoice ===== */
async function saveOrderToDb(o){
 if(!sb)return{ok:false};const c=o.c;
 const customer={name:c.name,phone:c.phone,email:c.email||null,delivery:c.delivery,city:c.city,state:c.state||null,zip:c.zip||null,address:c.address||null,payment:c.payment,comment:c.comment||null};
 for(let i=0;i<3;i++){
  const row={order_no:o.no,customer,items:o.lines.map(l=>({id:l.id,name:l.name,sku:l.sku||null,price:l.price,qty:l.qty,...(l.opt?{opt:l.opt}:{})})),total:o.total,currency:"USD",user_id:user?user.id:null};
  const{error}=await sb.from("orders").insert(row);
  if(!error){Trk.purchase(o.no,o.total);return{ok:true}}
  const m=error.message||"";
  if(/duplicate|unique/i.test(m)){o.no=o.no.slice(0,-4)+Math.floor(1000+Math.random()*9000);continue}
  let r=m.match(/OUT_OF_STOCK:(.+):(\d+)/);if(r)return{ok:false,stock:true,msg:+r[2]>0?`Only ${r[2]} left of “${r[1]}”. Please update the quantity in your cart.`:`“${r[1]}” just sold out. Please remove it from your cart.`};
  if(/store_in_development/.test(m))return{ok:false,msg:DEV_MSG};
  {const ql=m.match(/QTY_LIMIT:(.+):(\d+)/);if(ql)return{ok:false,msg:`You can order up to ${ql[2]} of “${ql[1]}” per order. Please lower the quantity.`}}
  r=m.match(/BAD_FIELD:(\w+)/);if(r)return{ok:false,stock:true,msg:`Please check your ${{name:"name",email:"email address",phone:"phone number",address:"street address (house number and street)",city:"city",state:"state",zip:"ZIP code"}[r[1]]||"details"}.`};
  r=m.match(/OPTION_REQUIRED:(.+):[^:]+$/);if(r)return{ok:false,stock:true,msg:`The options for “${r[1]}” have changed. Please remove it from your cart and add it again.`};
  r=m.match(/UNAVAILABLE:(.+)/);if(r)return{ok:false,stock:true,msg:`“${r[1]}” is no longer available. Please remove it from your cart.`};
  console.warn("order save failed",m);return{ok:false}}
 return{ok:false}}

const RET_REASONS={better_price:["Found a better price",0],poor_condition:["Item arrived in poor condition",1],defective:["Defective item",1],wrong_item:["Wrong item received",1],not_as_expected:["Doesn’t look as expected",0],changed_mind:["Changed my mind",0]};
const RET_MAX_FILES=6,RET_MAX_MB=50;
function retWindow(o){const days=shipCfg().days,base=o.delivered_at?Date.parse(o.delivered_at):Date.now();return{until:base+days*864e5,days}}
function canReturn(o){return o.status==="completed"&&Date.now()<=retWindow(o).until}
function canCancel(o){return["new","confirmed"].includes(o.status)&&!(o.shipments||[]).length}
const CANCEL_REASONS=["Ordered by mistake","Changed my mind","Found a better price","Delivery takes too long","Other"];
function cancelForm(o,guestEmail){return `<form class="cancelform" data-form="cancelord" data-no="${esc(o.order_no)}" ${guestEmail?`data-email="${esc(guestEmail)}"`:""} hidden><b>Cancel order ${esc(o.order_no)}?</b><p class="small muted" style="margin:0">You can cancel until the order ships. ${["paid","partially_refunded"].includes(o.payment_status)?"Your payment will be refunded to the original payment method within 5 business days.":"Nothing will be charged."}</p><select class="field" name="reason" aria-label="Reason">${CANCEL_REASONS.map(r=>`<option>${r}</option>`).join("")}</select><div class="cancelmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn danger">Yes, cancel order</button><button type="button" class="btn" data-act="cancelopen" data-no="${esc(o.order_no)}">Keep order</button></div></form>`}
async function submitCancel(f){const msg=f.querySelector(".cancelmsg"),btn=f.querySelector("button.danger");btn.disabled=true;
 const{data,error}=await sb.rpc("cancel_order",{p_no:f.dataset.no,p_email:f.dataset.email||null,p_reason:f.reason.value});btn.disabled=false;
 if(error){const m=error.message||"";msg.innerHTML=`<div class="note">${/ALREADY_SHIPPED/.test(m)?"This order has already shipped, so it can’t be cancelled. Once it’s delivered you can request a return.":/ALREADY_CANCELLED/.test(m)?"This order is already cancelled.":"Couldn’t cancel the order. Please try again or contact us."}</div>`;return}
 toast("Order "+data.order_no+" cancelled");if(f.dataset.email){const tf=$('[data-form="track"]');tf&&tf.requestSubmit()}else fillOrders()}
function retStatus(r){const free=r.free_return,note=r.seller_note?`<br><span class="muted">Note from us: ${esc(r.seller_note)}</span>`:"";
 const M={requested:`↩ Return requested on ${fmtDate(r.created_at)}. We’ll review it and reply by email within 48 hours.`,
  approved:`✓ Return approved. ${free?"We’ll email you a prepaid return label — return shipping is free.":"Please ship the item(s) to the address in our email. Return shipping is paid by you."} Pack the items in their original packaging.`,
  rejected:`Your return request was declined.`,received:`We’ve received your return. Your refund is being processed.`,refunded:`Your refund has been issued. It can take 5–10 business days to appear.`};
 if(r.status==="approved"&&r.no_return)return `<div class="retstat r-approved">✓ Return approved — you don’t need to send anything back. Your refund is being processed and you’ll see it here once it’s issued.${note}</div>`;
 const shipped=r.return_shipped_at?`<div class="retshipped">📦 You sent the return on ${fmtDate(r.return_shipped_at)}${r.return_tracking?` · ${esc(r.return_carrier||"")} <b>${esc(r.return_tracking)}</b>`:""}${r.return_label?" · label photo added":""}. ${r.status==="approved"?"We’ll let you know as soon as it arrives.":""}</div>`:"";
 return `<div class="retstat r-${r.status}">${M[r.status]||esc(r.status)}${note}${shipped}</div>${r.status==="approved"&&!r.return_shipped_at&&typeof user!=="undefined"&&user&&r.user_id!==null?retShipForm(r):""}`}
/* approved return: the customer adds the tracking number and/or a photo of the label */
const RET_CARRIERS=["USPS","UPS","FedEx","DHL","Other"];
function retShipForm(r){return `<form class="retship" data-form="acRetShip" data-id="${r.id}" novalidate><b>Ship your return <span class="retreq">Required</span></b><p class="small muted">After you drop off the parcel, add the tracking number or a photo of the shipping label. We can only accept and refund your return once we have it.</p>
 <div class="retshiprow"><select class="field" name="carrier" aria-label="Carrier"><option value="">Carrier</option>${RET_CARRIERS.map(c=>`<option>${c}</option>`).join("")}</select><input class="field" name="tracking" maxlength="60" placeholder="Tracking number" autocomplete="off" aria-label="Tracking number"></div>
 <div class="retshipor"><span>or</span></div>
 <label class="retlabel"><input type="file" name="label" accept="image/*" hidden><span class="btn sm">📷 Add a photo of the label</span><span class="retlabeln muted small"></span></label>
 <p class="err small" data-err></p><button class="btn primary sm">Confirm return shipment</button></form>`}
document.addEventListener("change",e=>{const i=e.target;if(i.name==="label"&&i.closest&&i.closest(".retship")){const n=i.closest(".retlabel").querySelector(".retlabeln");n.textContent=i.files[0]?i.files[0].name:""}});
async function retShip(f){const err=f.querySelector("[data-err]"),btn=f.querySelector("button.primary"),c=f.carrier.value,t=f.tracking.value.replace(/\s+/g,"").toUpperCase(),file=f.label.files[0];err.textContent="";
 if(!t&&!file)return err.textContent="Add the tracking number or a photo of the label.";
 if(t&&!c)return err.textContent="Choose the carrier.";if(t&&!/^[A-Z0-9-]{6,40}$/.test(t))return err.textContent="Please check the tracking number.";
 if(file&&(!/^image\//.test(file.type||"")&&!/\.(heic|heif)$/i.test(file.name)))return err.textContent="Please add a photo (JPG, PNG or HEIC).";
 if(file&&file.size>RET_MAX_MB*1048576)return err.textContent=`The photo must be under ${RET_MAX_MB} MB.`;
 btn.disabled=true;btn.textContent="Sending…";
 try{let path=null;if(file){const ext=((file.name.match(/\.([a-z0-9]{2,5})$/i)||[])[1]||"jpg").toLowerCase();path=`${user.id}/label-${f.dataset.id}-${Date.now()}.${ext}`;const{error}=await sb.storage.from("return-media").upload(path,file,{contentType:file.type||undefined,upsert:false});if(error)throw error}
  const{error}=await sb.rpc("return_ship",{p_id:+f.dataset.id,p_carrier:t?c:null,p_tracking:t||null,p_label:path});if(error)throw error;
  toast("Thanks! We’ll confirm when your return arrives ✓");if(typeof NotifUnread!=="undefined"){NotifUnread.retWait=Math.max(0,(NotifUnread.retWait||1)-1);NotifUnread.show()}render()}
 catch(e){btn.disabled=false;btn.textContent="Confirm return shipment";err.textContent=/NOT_APPROVED/.test(e.message||"")?"This return isn’t approved yet.":/BAD_TRACKING/.test(e.message||"")?"Please check the tracking number.":"Couldn’t send. Please try again."}}
function retForm(o,guestEmail){const w=retWindow(o);return `<form class="retform" data-form="retreq" data-id="${o.id}" data-no="${esc(o.order_no)}" ${guestEmail?`data-email="${esc(guestEmail)}"`:""} hidden novalidate>
 <h4>Return items <span class="muted small">· within ${w.days} days of delivery (until ${fmtDate(w.until)})</span></h4>
 <fieldset><legend>Which items?</legend>${o.items.some(i=>liveQty(i)&&i.lead)?`<p class="small muted" style="margin:0 0 8px">Made-to-order items can’t be returned. If one arrived damaged, please message us within 48 hours of delivery with photos.</p>`:""}${o.items.map((i,k)=>liveQty(i)&&!i.lead?`<label class="retitem"><input type="checkbox" name="ri" value="${k}" ${o.items.filter(x=>liveQty(x)&&!x.lead).length===1?"checked":""}><span>${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""}</span>${liveQty(i)>1?`<select class="field" name="rq${k}" aria-label="Quantity">${Array.from({length:liveQty(i)},(_,n)=>`<option value="${n+1}" ${n+1===liveQty(i)?"selected":""}>${n+1}</option>`).join("")}</select>`:`<input type="hidden" name="rq${k}" value="1">`}</label>`:"").join("")}</fieldset>
 <fieldset><legend>Reason</legend>${Object.entries(RET_REASONS).map(([k,[l,free]])=>`<label class="retreason"><input type="radio" name="reason" value="${k}"><span><b>${l}</b><small>${free?"Free return — we send you a prepaid label":"Return shipping is paid by you"}</small></span></label>`).join("")}</fieldset>
 <label class="lbl">Tell us more <span class="muted small">(optional)</span></label><textarea class="field" name="details" maxlength="2000" placeholder="What happened? For a defect, please describe it."></textarea>
 <label class="lbl">Photos or video of the item <span class="req">*</span></label><label class="filepick"><input type="file" name="media" accept="image/*,video/mp4,video/quicktime,video/webm" multiple><span class="btn sm">Choose photos or video</span><span class="filenames">No files selected</span></label>
 <div class="help">Up to ${RET_MAX_FILES} files, ${RET_MAX_MB} MB each. Show the item, its condition and the packaging${"; for a defect — the defect itself"}.</div>
 <label class="check"><input type="checkbox" name="agree" value="1"> I confirm the item is unused and kept in its original condition and packaging (except for the reported defect).</label>
 <div class="retmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary">Send return request</button><button type="button" class="btn" data-act="retopen" data-id="${o.id}">Cancel</button></div>
 <p class="small muted" style="margin:0">See our <a class="textlink" href="#/returns" target="_blank">Return policy</a>.</p></form>`}
function orderTotals(o){const sub=o.subtotal!=null?+o.subtotal:+o.total;return `<div class="ototals"><div class="row small"><span>${t("subtotal")}</span><span>${money(sub)}</span></div><div class="row small"><span>${t("shipping")}</span><span>${+o.shipping?money(o.shipping):t("free")}</span></div><div class="row small"><span>Sales tax${+o.tax_rate?` (${esc(o.customer&&o.customer.state||"")} ${+o.tax_rate}%)`:""}</span><span>${money(o.tax||0)}</span></div><div class="row small"><b>${t("total")}</b><b>${money(o.total)}</b></div></div>`}
let MY_ORDERS={},MY_RETURNS={};
/* ===== My orders: list (Amazon-style cards with product photos) and one order's page (#/account/orders/<order no>) =====
   The list shows only a short status; the step tracker, tracking number and all actions are on the order page. */
const oItemImg=i=>{const p=prod(i.id),vi=p&&vImg(p,i.opt);return p?(vi!=null?p.images[vi]:img0(p)):art("basket","#efece4","#e4ddd0")};
const oItemLink=i=>{const p=prod(i.id);return p&&p.active?"#/product/"+encodeURIComponent(p.id):""};
const oUrl=(o,act)=>"#/account/orders/"+encodeURIComponent(o.order_no)+(act?"?act="+act:"");
const RET_SHORT={requested:"Return requested",approved:"Return approved",received:"Return received",refunded:"Refund issued"};
/* items can be cancelled one by one (out of stock) and an order can ship in several packages */
const liveQty=i=>Math.max((+i.qty||0)-(+i.cancelled_qty||0),0);
const isPartShip=o=>o.status==="confirmed"&&(o.shipments||[]).length>0;
function oCancNote(i){return +i.cancelled_qty?`<span class="ocancel small">✕ ${liveQty(i)?`${+i.cancelled_qty} cancelled`:"Cancelled"} · ${esc(String(i.cancel_reason||"Out of stock").toLowerCase())}</span>`:""}
/* order status as shown to the customer in plain words: Order received · Preparing · Partially shipped · Shipped (+ Delayed) · Delivered · Cancelled · Returned */
function oStatus(o){
 if(o.status==="cancelled")return{k:"off",pill:"Cancelled",head:"Order cancelled",sub:["paid","partially_refunded"].includes(o.payment_status)?"Refund within 5 business days":o.payment_status==="refunded"?"Refund issued":"",desc:"This order was cancelled."};
 if(o.status==="returned")return{k:"off",pill:"Returned",head:"Order returned",desc:"Your return was processed."};
 if(o.status==="completed")return{k:"del",pill:"Delivered",head:o.delivered_at?"Delivered "+fmtDate(o.delivered_at):"Delivered",sub:canReturn(o)?"Returns open until "+fmtDate(retWindow(o).until):"",desc:"Your order was delivered."};
 if(o.status==="shipped"&&o.delayed_at)return{k:"ship",pill:"Shipped",late:true,head:o.delivery_eta?"Now arriving "+fmtDay(o.delivery_eta):"Your delivery is running late",sub:o.delay_reason||"",desc:"Your order is on its way."};
 if(o.status==="shipped")return{k:"ship",pill:"Shipped",head:o.delivery_eta?"Estimated delivery "+fmtDay(o.delivery_eta):"On its way",desc:"Your order is on its way."};
 if(isPartShip(o))return{k:"ship",pill:"Partially shipped",head:`${o.shipments.length} package${o.shipments.length>1?"s":""} on the way`,sub:"The rest ships separately",desc:"Part of your order has shipped; the remaining items will ship separately."};
 if(o.status==="new")return{k:"new",pill:"Order received",head:"We’ll confirm it shortly",desc:"We’ve received your order and will confirm it shortly."};
 return{k:"prep",pill:"Preparing",head:"We’re getting your order ready",sub:o.delivery_eta?"Estimated delivery "+fmtDay(o.delivery_eta):orderLead(o)?"Made to order · ships in "+leadTxt(orderLead(o)):"",desc:"Your order is confirmed and will ship soon."}}
function oBar(o,inList){const c=o.customer||{};return `<div class="ocbar"><div><small>Order placed</small>${fmtDate(o.created_at)}</div><div><small>Total</small>${money(o.total)}</div>
 ${c.name?`<div class="ocship"><small>Ship to</small><details class="ocaddr"><summary>${esc(c.name)}</summary><div>${esc(c.name)}<br>${esc(c.address||"")}<br>${esc([c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "))}<br>United States</div></details></div>`:"<div></div>"}
 <div class="ocno"><small>Order # ${esc(o.order_no)}</small>${inList&&o.status!=="cancelled"?`<a href="#/account/invoice/${encodeURIComponent(o.order_no)}">Invoice</a>`:""}</div></div>`}
function oCard(o){const r=MY_RETURNS[o.id],st=oStatus(o),items=o.items||[],shown=items.slice(0,3),canRet=canReturn(o)&&(!r||r.status==="rejected");
 const acts=[`<a class="btn primary sm" href="${oUrl(o)}">View order</a>`];
 if(o.status==="completed")acts.push(`<a class="btn sm" href="${oUrl(o,"review")}">Write a review</a>`);
 if(canRet)acts.push(`<a class="btn sm" href="${oUrl(o,"return")}">Return items</a>`);
 else if(canCancel(o))acts.push(`<a class="btn sm" href="${oUrl(o,"cancel")}">Cancel order</a>`);
 if(acts.length<3&&["completed","shipped","cancelled","returned"].includes(o.status))acts.push(`<button class="btn sm" data-act="buyagain" data-id="${o.id}">Buy it again</button>`);
 return `<article class="ocard">${oBar(o,true)}<div class="ocbody"><div class="ocmain">
 <div class="ocstat"><span class="opill o-${st.k}" title="${esc(st.desc||"")}">${st.pill}</span>${st.late?`<span class="opill o-late">Delayed</span>`:""}<b>${esc(st.head)}</b>${st.sub&&!(r&&RET_SHORT[r.status])?`<span class="muted small">${esc(st.sub)}</span>`:""}${r&&RET_SHORT[r.status]?`<span class="opill o-ret">${RET_SHORT[r.status]}</span>`:""}</div>
 ${(()=>{const N=items.length,k=N>4?3:N,more=N-k,qty=items.reduce((a,i)=>a+(liveQty(i)||+i.qty||1),0),one=items[0]||{};
  return `<div class="octhumbs">${items.slice(0,k).map(i=>{const h=oItemLink(i);return h?`<a href="${h}" title="${esc(i.name)}"><img src="${esc(oItemImg(i))}" alt="${esc(i.name)}" loading="lazy"></a>`:`<span title="${esc(i.name)}"><img src="${esc(oItemImg(i))}" alt="${esc(i.name)}" loading="lazy"></span>`}).join("")}${more?`<button type="button" class="ocmore" data-ocshow="${o.id}" aria-label="Show all ${N} products">+${more}</button>`:""}
  <div class="ocsum">${N===1?`<b>${oItemLink(one)?`<a class="ocname" href="${oItemLink(one)}">${esc(one.name)}</a>`:esc(one.name)}</b><span>${one.opt?esc(optStr(one.opt,prod(one.id)))+" · ":""}Qty ${qty}</span>${oCancNote(one)}`:`<b>${qty} item${qty===1?"":"s"}</b><button type="button" class="ocshow" data-ocshow="${o.id}" aria-expanded="false" aria-controls="ocl${o.id}"><span>Show products</span><i aria-hidden="true"></i></button>${items.some(i=>+i.cancelled_qty)?`<span class="ocancel small">Some items cancelled</span>`:""}`}</div></div>
  ${N>1?`<div class="oclist" id="ocl${o.id}" hidden>${items.map(i=>{const h=oItemLink(i);return `<div class="ocli">${h?`<a href="${h}" tabindex="-1">`:"<span>"}<img src="${esc(oItemImg(i))}" alt="" loading="lazy">${h?"</a>":"</span>"}<div>${h?`<a class="ocname" href="${h}">${esc(i.name)}</a>`:`<span class="ocname">${esc(i.name)}</span>`}<span class="muted small">${i.opt?esc(optStr(i.opt,prod(i.id)))+" · ":""}Qty ${liveQty(i)||+i.qty||1}</span>${oCancNote(i)}</div></div>`}).join("")}</div>`:""}`})()}
 </div><div class="ocacts">${acts.join("")}</div></div></article>`}
function oDetail(o){const r=MY_RETURNS[o.id],c=o.customer||{},canRet=canReturn(o)&&(!r||r.status==="rejected"),n=(o.items||[]).reduce((s,i)=>s+liveQty(i),0);
 const again=["completed","shipped","cancelled","returned"].includes(o.status);
 return `<div class="crumbs odcrumbs"><a href="#/account">My account</a> › <a href="#/account/orders">My orders</a> › ${esc(o.order_no)}</div>
 <div class="odhead"><div><h2>Order ${esc(o.order_no)}</h2><span class="muted small">Placed ${fmtDate(o.created_at)} · ${n} item${n===1?"":"s"}</span></div>
 <div class="odtop">${o.status!=="cancelled"?`<a class="btn sm" href="#/account/invoice/${encodeURIComponent(o.order_no)}">Invoice</a>`:""}<a class="btn sm" href="#/contacts">Contact us</a></div></div>
 <article class="ocard">${oBar(o,false)}<div class="odtrack">${orderTracker(o)}${r?retStatus(r):""}</div></article>
 <div class="odgrid"><div class="panel oditems"><h3>Items</h3>${(o.items||[]).map((i,ix)=>{const h=oItemLink(i),p=prod(i.id);return `<div class="oditem ${liveQty(i)?"":"odcanc"}">${h?`<a href="${h}" tabindex="-1">`:"<span>"}<img src="${esc(oItemImg(i))}" alt="" loading="lazy">${h?"</a>":"</span>"}
  <div class="odinfo">${h?`<a class="ocname" href="${h}">${esc(i.name)}</a>`:`<span class="ocname">${esc(i.name)}</span>`}<span class="muted small">${i.opt?esc(optStr(i.opt,p))+" · ":""}${i.sku?`Item # ${esc(i.sku)} · `:""}Qty ${liveQty(i)||+i.qty||1} · ${money(+i.price||0)} each</span>${oCancNote(i)}
  <div class="odbtns">${again&&h?`<button class="btn sm" data-act="buyagain" data-id="${o.id}" data-ix="${ix}">Buy it again</button>`:""}${h?`<a class="btn sm" href="${h}">View item</a>`:`<span class="muted small">No longer available</span>`}${o.status==="completed"&&h?`<a class="btn sm" href="${h}?review=1">Write a review</a>`:""}</div></div>
  <b class="odprice">${money((+i.price||0)*liveQty(i))}</b></div>`}).join("")}</div>
 <aside class="odside"><div class="panel"><h3>Ship to</h3><p class="small" style="margin:0;line-height:1.6">${esc(c.name||"")}<br>${esc(c.address||"")}<br>${esc([c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "))}<br>United States${c.phone?`<br><span class="muted">${esc(c.phone)}</span>`:""}</p>${c.delivery?`<p class="small muted" style="margin:8px 0 0">${esc(c.delivery)}</p>`:""}</div>
 <div class="panel"><h3>Order summary</h3>${orderTotals(o)}${o.payment_status==="paid"?`<p class="small" style="margin:8px 0 0;color:#2f6b37">✓ Paid</p>`:""}</div>
 ${canRet||canCancel(o)||again?`<div class="panel odacts">${canRet?`<button class="btn block" data-act="retopen" data-id="${o.id}">↩ Return items</button>`:""}${canCancel(o)?`<button class="btn block" data-act="cancelopen" data-no="${esc(o.order_no)}">✕ Cancel order</button>`:""}${again?`<button class="btn block" data-act="buyagain" data-id="${o.id}">Buy whole order again</button>`:""}
 ${["new","confirmed","shipped"].includes(o.status)?`<p class="small muted" style="margin:0">↩ Returns open once your order is delivered — within ${shipCfg().days} days of delivery.</p>`:""}</div>`:""}</aside></div>
 ${canRet?retForm(o):""}${canCancel(o)?cancelForm(o):""}`}
const ORD_TABS=[["","All orders",null],["active","Active",["new","confirmed","shipped"]],["delivered","Delivered",["completed"]],["cancelled","Cancelled",["cancelled","returned"]]];
const ORDER_COLS="id,order_no,status,items,total,subtotal,shipping,tax,tax_rate,created_at,carrier,tracking_number,shipped_at,customer,delivery_eta,delivered_at,payment_status,delay_reason,delayed_at,shipments",ORD_PAGE=10;
/* period for «My orders»: 30d / 3m (default) / 6m / a year / all / custom (from–to) → [from ISO or null, to ISO or null, label] */
function ordPeriod(q){const per=q.get("period")||"3m",now=new Date(),ago=d=>new Date(now.getTime()-d*864e5).toISOString();
 if(per==="30d")return[ago(30),null,"the last 30 days"];if(per==="6m")return[ago(182),null,"the last 6 months"];if(per==="all")return[null,null,"all time"];
 if(/^\d{4}$/.test(per))return[new Date(+per,0,1).toISOString(),new Date(+per+1,0,1).toISOString(),per];
 if(per==="custom"){const f=q.get("from"),t=q.get("to");const ok=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||"");
  return[ok(f)?new Date(f+"T00:00:00").toISOString():null,ok(t)?new Date(new Date(t+"T00:00:00").getTime()+864e5).toISOString():null,ok(f)||ok(t)?`${ok(f)?fmtDate(f+"T12:00:00"):"…"} – ${ok(t)?fmtDate(t+"T12:00:00"):"today"}`:"all time"]}
 return[ago(91),null,"the last 3 months"]}
const ordLink=o=>{const q=new URLSearchParams((location.hash.split("?")[1])||"");Object.entries(o).forEach(([k,v])=>v===""||v==null?q.delete(k):q.set(k,v));const s=q.toString();return "#/account/orders"+(s?"?"+s:"")};
async function loadReturns(ids){MY_RETURNS={};if(!ids.length)return;const{data}=await sb.from("return_requests").select("id,order_id,user_id,status,reason,free_return,created_at,seller_note,return_carrier,return_tracking,return_label,return_shipped_at,no_return").in("order_id",ids).order("created_at",{ascending:false});
 (data||[]).forEach(r=>{if(!MY_RETURNS[r.order_id]||MY_RETURNS[r.order_id].status==="rejected")MY_RETURNS[r.order_id]=r})}
async function fillOrders(){const box=$("#acMain");if(!box)return;
 const h=location.hash.slice(1).split("?"),no=decodeURIComponent((h[0].split("/")[3])||""),q=new URLSearchParams(h[1]||""),act=q.get("act");
 MY_ORDERS={};
 /* one order's page: load just that order */
 if(no){const{data,error}=await sb.from("orders").select(ORDER_COLS).eq("order_no",no).limit(1);if(!$("#acMain"))return;
  if(error){box.innerHTML=`<div class="note">${esc(authErr(error))}</div>`;return}
  const o=(data||[])[0];
  if(!o){box.innerHTML=`<div class="panel"><div class="empty" style="border:0;padding:30px 0"><b>Order not found</b>We couldn’t find order ${esc(no)} in your account.<br><br><a class="btn" href="#/account/orders">← My orders</a></div></div>`;return}
  MY_ORDERS[o.id]=o;if(typeof NotifUnread!=="undefined"&&NotifUnread.ord)sb.rpc("notif_mark_read_by",{p_link:"#/account/orders/"+o.order_no}).then(()=>NotifUnread.check(true));MY_ORDERS[o.id]=o;await loadReturns([o.id]);if(!$("#acMain"))return;
  box.innerHTML=oDetail(o);
  if(act==="return"||act==="cancel"){const f=act==="return"?$(`[data-form="retreq"][data-id="${o.id}"]`):$(`[data-form="cancelord"][data-no="${o.order_no}"]`);if(f){f.hidden=false;setTimeout(()=>{f.scrollIntoView({block:"center"});const x=f.querySelector("input,select");x&&x.focus({preventScroll:true})},60)}}
  else if(act==="review"){const it=$(".oditems");it&&setTimeout(()=>it.scrollIntoView({block:"start"}),60)}
  return}
 /* the customer is looking at their orders: order and refund updates are seen */
 if(typeof NotifUnread!=="undefined"&&NotifUnread.ord){NotifUnread.n=Math.max(0,NotifUnread.n-NotifUnread.ord);NotifUnread.ord=0;NotifUnread.show();Promise.all(["order","refund"].map(k=>sb.rpc("notif_mark_read_by",{p_kind:k}))).then(()=>NotifUnread.check(true))}
 /* list: one page (10) of the chosen period */
 const[from,to,label]=ordPeriod(q),page=Math.max(1,parseInt(q.get("page"))||1);
 /* status tab (all / active / delivered / cancelled) is filtered in the database; the search (order # or product name) — here, over up to 500 orders of the period */
 const stf=ORD_TABS.some(x=>x[0]===q.get("st"))?q.get("st")||"":"",srch=(q.get("s")||"").trim().slice(0,80),sl=srch.toLowerCase();
 let qq=sb.from("orders").select(ORDER_COLS,{count:"exact"}).order("created_at",{ascending:false});qq=srch?qq.limit(500):qq.range((page-1)*ORD_PAGE,page*ORD_PAGE-1);
 if(from)qq=qq.gte("created_at",from);if(to)qq=qq.lt("created_at",to);if(stf)qq=qq.in("status",ORD_TABS.find(x=>x[0]===stf)[2]);
 let[{data,error,count},first]=await Promise.all([qq,sb.from("orders").select("created_at").order("created_at",{ascending:true}).limit(1)]);
 if(!error&&srch){const hit=(data||[]).filter(o=>String(o.order_no||"").toLowerCase().includes(sl.replace(/^#/,""))||(o.items||[]).some(i=>String(i.name||"").toLowerCase().includes(sl)||String(i.sku||"").toLowerCase().includes(sl)));count=hit.length;data=hit.slice((page-1)*ORD_PAGE,page*ORD_PAGE)}
 if(!$("#acMain"))return;
 if(error){box.innerHTML=`<div class="note">${esc(authErr(error))}</div>`;return}
 (data||[]).forEach(o=>MY_ORDERS[o.id]=o);await loadReturns((data||[]).map(o=>o.id));if(!$("#acMain"))return;
 const key=(q.get("period")||"")+"|"+page+"|"+(q.get("from")||"")+"|"+(q.get("to")||"")+"|"+stf+"|"+srch,moved=fillOrders.last!=null&&fillOrders.last!==key;fillOrders.last=key;
 const total=count||0,pages=Math.max(1,Math.ceil(total/ORD_PAGE)),per=q.get("period")||"3m",y0=new Date().getFullYear(),y1=first.data&&first.data[0]?new Date(first.data[0].created_at).getFullYear():y0;
 const years=[];for(let y=y0;y>=Math.min(y1,y0);y--)years.push(String(y));
 const opts=[["30d","Last 30 days"],["3m","Last 3 months"],["6m","Last 6 months"],...years.map(y=>[y,y]),["all","All time"],["custom","Custom dates…"]];
 const pager=pages>1?`<nav class="opager" aria-label="Order pages">${page>1?`<a class="btn sm" href="${ordLink({page:page-1})}">← Previous</a>`:`<span class="btn sm" aria-disabled="true">← Previous</span>`}
  <span class="opnums">${Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=7||n===1||n===pages||Math.abs(n-page)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="muted">…</span>':"")+(n===page?`<b aria-current="page">${n}</b>`:`<a href="${ordLink({page:n})}">${n}</a>`)).join("")}</span>
  ${page<pages?`<a class="btn sm" href="${ordLink({page:page+1})}">Next →</a>`:`<span class="btn sm" aria-disabled="true">Next →</span>`}</nav>`:"";
 box.innerHTML=`<div class="odhead" style="margin-bottom:14px"><h1 style="margin:0">My orders</h1></div>
 <form class="osearch" data-form="acOrdSearch" role="search"><input class="field" name="s" type="search" value="${esc(srch)}" placeholder="Search by product or order number" aria-label="Search your orders" maxlength="80"><button class="btn primary" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button></form>
 <nav class="otabs" aria-label="Order status">${ORD_TABS.map(([v,l])=>`<a class="${stf===v?"on":""}" href="${ordLink({st:v,page:""})}" ${stf===v?'aria-current="page"':""}>${l}</a>`).join("")}</nav>
 ${srch?`<p class="osfound">Results for “${esc(srch)}” · <a class="textlink" href="${ordLink({s:"",page:""})}">Clear search</a></p>`:""}
 <form class="operiod" data-form="acPeriod"><span><b>${total}</b> order${total===1?"":"s"}</span><select class="field" name="period" aria-label="Period">${opts.map(([v,l])=>`<option value="${v}" ${per===v?"selected":""}>${l}</option>`).join("")}</select>
  <span class="ocustom" ${per==="custom"?"":"hidden"}><input class="field" type="date" name="from" value="${esc(q.get("from")||"")}" aria-label="From"><span>–</span><input class="field" type="date" name="to" value="${esc(q.get("to")||"")}" aria-label="To"><button class="btn sm primary">Show</button></span></form>
 ${data.length?data.map(oCard).join("")+pager:srch||stf?`<div class="panel"><div class="empty" style="border:0;padding:30px 0"><b>No ${stf&&stf!=="all"?ORD_TABS.find(x=>x[0]===stf)[1].toLowerCase()+" ":""}orders${srch?` matching “${esc(srch)}”`:""} in ${esc(label)}</b>Try another search or a longer period.<br><br><a class="btn" href="${ordLink({s:"",st:"",period:"all",page:"",from:"",to:""})}">Show all orders</a></div></div>`:`<div class="panel"><div class="empty" style="border:0;padding:30px 0"><b>No orders in ${esc(label)}</b>${per==="all"?"Your orders will show up here.":"Try a longer period — older orders are kept in your archive."}<br><br>${per==="all"?`<a class="btn primary" href="#/shop">${t("shopNow")} →</a>`:`<a class="btn" href="${ordLink({period:"all",page:"",from:"",to:""})}">Show all orders</a>`}</div></div>`}`;
 if(moved){const hb=(document.querySelector(".header")||{offsetHeight:0}).offsetHeight;window.scrollTo({top:Math.max(0,box.getBoundingClientRect().top+scrollY-hb-12),behavior:"smooth"})}}
async function submitReturn(f){const msg=f.querySelector(".retmsg"),err=h=>{msg.innerHTML=`<div class="note">${h}</div>`};msg.innerHTML="";
 const idx=[...f.querySelectorAll("[name=ri]:checked")].map(x=>+x.value);if(!idx.length)return err("Please choose the item(s) you’d like to return.");
 const reason=(f.querySelector("[name=reason]:checked")||{}).value;if(!reason)return err("Please choose a reason.");
 const files=[...f.media.files];if(!files.length)return err("Please add at least one photo or video of the item.");
 if(files.length>RET_MAX_FILES)return err(`Please add up to ${RET_MAX_FILES} files.`);
 if(files.some(x=>x.size>RET_MAX_MB*1048576))return err(`Each file must be under ${RET_MAX_MB} MB.`);
 if(files.some(x=>!/^(image|video)\//.test(x.type||"")&&!/\.(heic|heif)$/i.test(x.name)))return err("Please add photos or videos only.");
 if(!f.agree.checked)return err("Please confirm the condition of the item.");
 const btn=f.querySelector("button.primary");btn.disabled=true;btn.textContent="Uploading…";
 const guest=f.dataset.email||"";
 try{let tok="";if(guest){const r=await sb.rpc("guest_return_start",{p_no:f.dataset.no,p_email:guest});if(r.error)throw r.error;tok=r.data}
  const paths=[];for(let k=0;k<files.length;k++){const x=files[k],ext=((x.name.match(/\.([a-z0-9]{2,5})$/i)||[])[1]||"bin").toLowerCase(),p=guest?`guest/${tok}/${f.dataset.no}-${Date.now()}-${k}.${ext}`:`${user.id}/${f.dataset.no}-${Date.now()}-${k}.${ext}`;
   const{error}=await sb.storage.from("return-media").upload(p,x,{contentType:x.type||undefined,upsert:false});if(error)throw error;paths.push(p)}
  const items=idx.map(i=>({i,qty:+((f.querySelector(`[name=rq${i}]`)||{}).value||1)}));
  const{error}=guest?await sb.rpc("guest_return_request",{p_no:f.dataset.no,p_email:guest,p_token:tok,p_reason:reason,p_details:f.details.value.trim()||null,p_items:items,p_media:paths}):await sb.from("return_requests").insert({order_id:+f.dataset.id,reason,details:f.details.value.trim()||null,items,media:paths});
  if(error)throw error;if(guest){toast("Return request sent ✓");const tf=$('[data-form="track"]');tf&&tf.requestSubmit();return}
  if(error)throw error;toast("Return request sent ✓");fillOrders()}
 catch(e){const m=(e&&e.message)||"";btn.disabled=false;btn.textContent="Send return request";
  err(/RETURN_WINDOW_CLOSED/.test(m)?"The return window for this order has closed.":/ALREADY_REQUESTED/.test(m)?"A return for this order has already been requested.":/MADE_TO_ORDER/.test(m)?"Made-to-order items can’t be returned. If one arrived damaged, please message us.":/NOT_RETURNABLE|NOT_DELIVERED/.test(m)?"Returns open once your order is delivered.":/NOT_FOUND/.test(m)?"We couldn’t match this order number and email.":/TOKEN_EXPIRED/.test(m)?"This page was open too long — please send the request again.":/mime|type/i.test(m)?"This file type isn’t supported. Please use JPG, PNG, HEIC or MP4/MOV video.":/size|large/i.test(m)?`A file is too large (max ${RET_MAX_MB} MB).`:"Couldn’t send your request. Please try again or contact us.")}}
/* ===== Invoice (download as PDF / print) ===== */
function loadHtml2pdf(){if(window.html2pdf)return Promise.resolve(window.html2pdf);return new Promise((res,rej)=>{const s=document.createElement("script");
 s.src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";s.integrity="sha512-GsLlZN/3F2ErC5ifS5QtgpiJtWd43JWSuIgh7mbzZ8zBps+dvLusV+eNQATqgA/HdeKFVgA5v3S/cIrLF7QnIg==";s.crossOrigin="anonymous";s.referrerPolicy="no-referrer";
 s.onload=()=>window.html2pdf?res(window.html2pdf):rej(new Error("PDF library failed to load"));s.onerror=()=>rej(new Error("PDF library failed to load"));document.head.appendChild(s)})}
async function downloadInvoice(btn){const el=$(".invoice");if(!el)return;const no=btn.dataset.no||"invoice",txt=btn.textContent;btn.disabled=true;btn.textContent="Preparing PDF…";
 try{const h=await loadHtml2pdf();el.classList.add("pdfmode");
  await h().set({margin:[10,10,12,10],filename:`CozyHouseVibe-Invoice-${no}.pdf`,image:{type:"jpeg",quality:.96},html2canvas:{scale:2,useCORS:true,backgroundColor:"#ffffff"},jsPDF:{unit:"mm",format:"letter",orientation:"portrait"},pagebreak:{mode:["css","legacy"]}}).from(el).save();
  toast("Invoice downloaded ✓")}catch(e){toast("Couldn’t create the PDF — use Print → Save as PDF instead.")}
 finally{el.classList.remove("pdfmode");btn.disabled=false;btn.textContent=txt}}
async function fillInvoice(no){const box=$("#invBox");if(!box)return;
 const{data:o,error}=await sb.from("orders").select("*").eq("order_no",decodeURIComponent(no||"")).maybeSingle();if(!$("#invBox"))return;
 if(error||!o){box.innerHTML=`<div class="empty"><b>Invoice not found</b><a class="textlink" href="#/account/orders">← My orders</a></div>`;return}
 if(o.status==="cancelled"){box.innerHTML=`<div class="empty"><b>This order was cancelled</b><a class="textlink" href="#/account/orders">← My orders</a></div>`;return}
 const isPaid=["paid","partially_refunded","refunded"].includes(o.payment_status),paidAmt=isPaid?+(o.paid_amount??o.total):0;
 const st=S.settings,c=o.customer||{},logo=($(".brand img")||{}).src||"",sub=o.subtotal!=null?+o.subtotal:+o.total,d=x=>x?fmtDate(x):"—";
 const PAY={unpaid:"",paid:"Paid",partially_refunded:"Paid · partially refunded",refunded:"Refunded"};
 box.innerHTML=`<div class="invbar noprint"><a class="textlink" href="#/account/orders">← My orders</a><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-act="invpdf" data-no="${esc(o.order_no)}">⬇ Download PDF</button><button class="btn" data-act="invprint">Print</button></span></div>
 <article class="invoice"><div class="invh"><div class="invfrom">${logo?`<img src="${esc(logo)}" alt="" width="54" height="54">`:""}<div><b class="invname">${esc(st.name)}</b><p>${esc(st.address||"").replace(/\n/g,"<br>")}${st.email?`<br>${esc(st.email)}`:""}<br>${esc(SITE_URL.replace(/^https?:\/\//,"").replace(/\/$/,""))}</p></div></div>
 <div class="invmeta"><h1>Invoice</h1><table><tr><th>Invoice #</th><td>INV-${esc(o.order_no)}</td></tr><tr><th>Invoice date</th><td>${d(o.created_at)}</td></tr><tr><th>Order #</th><td>${esc(o.order_no)}</td></tr><tr><th>Order date</th><td>${d(o.created_at)}</td></tr>${PAY[o.payment_status]?`<tr><th>Payment</th><td>${PAY[o.payment_status]}${o.payment_method?" · "+esc(enVal(o.payment_method)):""}</td></tr>`:""}</table></div></div>
 <section class="invparties"><div><h3>Bill from</h3><p><b>${esc(st.name)}</b><br>${esc(st.address||"").replace(/\n/g,"<br>")}<br>United States${st.email?`<br>${esc(st.email)}`:""}</p></div><div><h3>Bill to</h3><p>${esc(c.name||"")}<br>${esc(c.email||"")}${c.phone?`<br>${esc(c.phone)}`:""}</p></div><div><h3>Ship to</h3><p>${esc(c.name||"")}<br>${esc(c.address||"")}<br>${esc([c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "))}<br>United States</p></div><div><h3>Shipping method</h3><p>${esc(enVal(c.delivery||"Standard shipping"))}</p></div></section>
 <table class="invitems"><thead><tr><th>Item</th><th>SKU</th><th class="num">Qty</th><th class="num">Unit price</th><th class="num">Amount</th></tr></thead><tbody>${(o.items||[]).filter(liveQty).map(i=>`<tr><td>${esc(i.name)}${i.opt?`<br><small>${esc(optStr(i.opt))}</small>`:""}${+i.cancelled_qty?`<br><small>${+i.cancelled_qty} cancelled (${esc(String(i.cancel_reason||"Out of stock").toLowerCase())})</small>`:""}</td><td>${esc(i.sku||"—")}</td><td class="num">${liveQty(i)}</td><td class="num">${money(i.price)}</td><td class="num">${money((+i.price||0)*liveQty(i))}</td></tr>`).join("")}</tbody></table>
 <table class="invtot"><tr><th>Subtotal</th><td>${money(sub)}</td></tr><tr><th>Shipping</th><td>${+o.shipping?money(o.shipping):"Free"}</td></tr><tr><th>Sales tax${+o.tax_rate?` (${esc(c.state||"")} ${+o.tax_rate}%)`:""}</th><td>${money(o.tax||0)}</td></tr><tr class="grand"><th>Total (USD)</th><td>${money(o.total)}</td></tr>
 ${isPaid?`<tr><th>Paid${o.paid_at?" "+d(o.paid_at):""}</th><td>${money(paidAmt)}</td></tr>`:""}${+o.refund_amount?`<tr><th>Refunded${o.refunded_at?" "+d(o.refunded_at):""}</th><td>−${money(o.refund_amount)}</td></tr>`:""}${isPaid?`<tr><th>Balance due</th><td>${money(Math.max(0,Math.round(((+o.total)-paidAmt)*100)/100))}</td></tr>`:""}</table>
 <div class="invfoot">Thank you for shopping with ${esc(st.name)}! Returns are accepted within ${shipCfg().days} days of delivery — see ${esc(SITE_URL.replace(/^https?:\/\//,""))}#/returns. Questions? ${esc(st.email||"")}</div></article>`}
/* ===== Buy again: adds the order's items that are still available and in stock ===== */
function buyAgain(id,ix){const o=MY_ORDERS[id];if(!o)return;let added=0;const miss=[];
 (o.items||[]).filter((_,k)=>ix==null||k===ix).forEach(i=>{const p=prod(i.id),nm=i.name||"An item";
  if(!p||!p.active)return miss.push(nm+" (no longer available)");
  if(p.stock<=0)return miss.push(nm+" (out of stock)");
  let opt=null;if(optList(p).length){opt=i.opt&&typeof i.opt==="object"?i.opt:null;if(!opt||!optOk({opt},p)||hasVar(p)&&!varOf(p,opt))return miss.push(nm+" (options changed — please choose again)")}
  const line={id:p.id,qty:0,...(opt?{opt}:{})},k=lkey(line);let l=lineByKey(k);if(!l){l=line;cart.push(l)}
  const can=Math.min(+i.qty||1,lineMax(l));if(can<=0){if(!l.qty)cart=cart.filter(x=>x!==l);return miss.push(nm+" (no more in stock)")}
  l.qty+=can;added+=can;if(can<(+i.qty||1))miss.push(`${nm} (only ${can} added)`)});
 setCart(cart);
 if(!added){toast(miss.length?"These items aren’t available right now":"Nothing to add");return}
 openCart();const d=$("#cartDrawer .dbody");if(d&&miss.length)d.insertAdjacentHTML("afterbegin",`<div class="note small" style="margin-bottom:10px">Added ${added} item${added===1?"":"s"} from order ${esc(o.order_no)}. Not added: ${miss.map(esc).join("; ")}.</div>`);
 toast(`Added ${added} item${added===1?"":"s"} to your cart`)}
/* «My orders» picks up a new status by itself: when the customer comes back to the tab or window and every 30 s while it is visible.
   Only statuses are asked for; the page is redrawn when one changed, never while a form is open or being filled in. */
let ordSeenAt=Date.now(),ordBusy=false;
const ordFormOpen=()=>{const a=document.activeElement;return /[?&]act=/.test(location.hash)||!!(a&&a.matches("input,textarea,select"))||!!document.querySelector('#acMain [data-form="retreq"]:not([hidden]),#acMain [data-form="cancelord"]:not([hidden])')};
const ordWatch=()=>!document.hidden&&/^#\/account\/orders/.test(location.hash)&&user&&sb&&$("#acMain")&&!ordFormOpen();
async function ordCheck(){const ids=Object.keys(MY_ORDERS);if(ordBusy||!ids.length||!ordWatch()||Date.now()-ordSeenAt<10000)return;ordBusy=true;ordSeenAt=Date.now();
 try{const h=location.hash,{data,error}=await sb.from("orders").select("id,status,delivery_eta,delayed_at,payment_status").in("id",ids);
  if(!error&&h===location.hash&&ordWatch()&&(data||[]).some(n=>{const o=MY_ORDERS[n.id];return o&&["status","delivery_eta","delayed_at","payment_status"].some(k=>(n[k]||"")!==(o[k]||""))}))await fillOrders()}
 catch(e){}finally{ordBusy=false}}
document.addEventListener("visibilitychange",ordCheck);window.addEventListener("focus",ordCheck);setInterval(ordCheck,30000);

/* My orders: «Show products» opens the full list of an order's products right in the card */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ocshow]");if(!b)return;const c=b.closest(".ocard"),L=c&&c.querySelector(".oclist"),t=c&&c.querySelector(".ocshow");if(!L)return;
 L.hidden=!L.hidden;if(t){t.setAttribute("aria-expanded",String(!L.hidden));t.querySelector("span").textContent=L.hidden?"Show products":"Hide products"}});

/* ===== live chat widget (storefront) =====
   The visitor gets a secret random key (kept in this browser). Messages go through the database
   functions chat_send / chat_fetch, so nobody can read another visitor's conversation. */
const Chat={key:null,msgs:[],last:0,seen:0,isOpen:false,timer:null,busy:false,pend:[],urls:{},
 icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4.5"/></svg>',
 init(){
  if(!sb||$("#chatBtn"))return;
  this.key=LS.get("chatKey",null);this.msgs=LS.get("chatMsgs",[]);this.last=this.msgs.reduce((m,x)=>Math.max(m,x.id||0),0);this.seen=LS.get("chatSeen",0);
  const b=document.createElement("button");b.id="chatBtn";b.className="chatbtn";b.type="button";b.setAttribute("aria-label","Chat with us");b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","chatPanel");
  b.innerHTML=this.icon+'<span class="chatlbl">Chat</span><span class="chatdot" id="chatDot" hidden></span>';b.addEventListener("click",()=>this.toggle());document.body.appendChild(b);
  const p=document.createElement("section");p.id="chatPanel";p.className="chatpanel";p.setAttribute("role","dialog");p.setAttribute("aria-label","Chat");p.hidden=true;document.body.appendChild(p);this.applyBig();
  {const fit=()=>this.fitVV();const V=window.visualViewport;if(V){V.addEventListener("resize",fit);V.addEventListener("scroll",fit)}addEventListener("resize",fit)}
  p.addEventListener("submit",e=>{e.preventDefault();e.stopPropagation();this.send(e.target)});
  p.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.name==="body"&&!e.isComposing){e.preventDefault();e.target.form.requestSubmit()}if(e.key==="Escape")this.toggle(false)});
  p.addEventListener("click",e=>{if(e.target.closest("[data-chatclose]"))this.toggle(false);if(e.target.closest("[data-chatbig]")){LS.set("chatBig",!this.big());this.applyBig();this.render&&0;const b=e.target.closest("[data-chatbig]");const on=this.big();b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Make chat smaller":"Make chat bigger");b.title=on?"Make smaller":"Make bigger";b.innerHTML=on?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';const L=$("#chatList");if(L)L.scrollTop=L.scrollHeight}const sn=e.target.closest("[data-chatsnd]");if(sn){LS.set("sndOn",!Beep.on());sn.outerHTML=this.soundBtn();const b=p.querySelector("[data-chatsnd]");b&&b.focus();if(Beep.on())Beep.play("msg");return}const rm=e.target.closest("[data-chatrm]");if(rm){const x=this.pend.splice(+rm.dataset.chatrm,1)[0];if(x&&x.thumb)URL.revokeObjectURL(x.thumb);this.drawPend()}});
  p.addEventListener("click",e=>{const bar=$("#chatEndBar");if(e.target.closest("[data-chatend]")&&bar){bar.hidden=false;const b=bar.querySelector("[data-chatendok]");b&&b.focus()}
   if(e.target.closest("[data-chatendno]")&&bar)bar.hidden=true;if(e.target.closest("[data-chatendok]"))this.end()});
  p.addEventListener("change",e=>{if(e.target.matches("[data-chatfile]"))this.pick(e.target)});
  p.addEventListener("paste",e=>{const fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(fs.length){e.preventDefault();this.pick({files:fs,set value(v){}})}});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&this.key)this.poll()});
  this.badge();if(this.key)this.poll()},
 toggle(v){this.isOpen=v===undefined?!this.isOpen:v;const p=$("#chatPanel"),b=$("#chatBtn");p.hidden=!this.isOpen;b.classList.toggle("on",this.isOpen);b.setAttribute("aria-expanded",String(this.isOpen));this.fitVV();
  if(this.isOpen){this.render();this.markSeen();if(this.key)this.poll();setTimeout(()=>{const t=p.querySelector("textarea, input");t&&t.focus({preventScroll:true})},50)}else{b.focus({preventScroll:true});this.schedule()}},
 signed:()=>typeof user!=="undefined"&&!!user,
 /* sound of the shop's replies: signed-in customers — every message; guests — only while the chat is closed or the tab is hidden */
 ring(n){const k=n.filter(m=>m.sender==="seller").length;if(!k)return;if(this.signed()||!this.isOpen||document.hidden){const id=Math.max(...n.map(m=>m.id||0));if(id>LS.get("chatRang",0)){LS.set("chatRang",id);Beep.play("msg")}}if(document.hidden)TabCount.add(k)},
 soundBtn(){const on=Beep.on();return `<button type="button" class="iconbtn" data-chatsnd aria-pressed="${on}" title="${on?"Sound on":"Sound off"}" aria-label="${on?"Turn sound off":"Turn sound on"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${on?'<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="m17 9.5 5 5M22 9.5l-5 5"/>'}</svg></button>`},
 schedule(){clearTimeout(this.timer);if(!this.key)return;this.timer=setTimeout(()=>this.poll(),document.hidden?(this.signed()?45000:120000):this.isOpen?4000:this.signed()?20000:40000)},
 async poll(){clearTimeout(this.timer);if(!this.key||!sb)return;
  try{const{data,error}=await sb.rpc("chat_fetch",{p_key:this.key,p_after:this.last});
   if(!error&&data){const n=(data.messages||[]).filter(m=>!this.msgs.some(x=>x.id===m.id));
    if(data.status==="none"&&!n.length&&this.msgs.length){/* conversation was deleted by the shop */this.key=null;this.msgs=[];this.last=0;LS.set("chatKey",null);LS.set("chatMsgs",[]);if(this.isOpen)this.render();this.badge();return}
    if(n.length){this.msgs=this.msgs.concat(n).slice(-150);this.last=this.msgs.reduce((m,x)=>Math.max(m,x.id||0),0);LS.set("chatMsgs",this.msgs);if(this.isOpen){this.drawList();this.markSeen()}this.badge();this.ring(n)}}}catch(e){}
  this.schedule()},
 /* «End chat»: the shop keeps the conversation (closed); this device forgets it, the next message opens a new one */
 async end(){const k=this.key,b=$("[data-chatendok]");if(b)b.disabled=true;
  if(k&&sb){try{await sb.rpc("chat_end",{p_key:k})}catch(e){}}
  clearTimeout(this.timer);this.key=null;this.msgs=[];this.last=0;this.seen=0;this.pend=[];this.urls={};this.ended=true;
  ["chatKey","chatMsgs","chatSeen","chatRang"].forEach(x=>LS.set(x,x==="chatMsgs"?[]:null));
  this.badge();this.render();toast("Chat ended")},
 markSeen(){const s=this.msgs.filter(m=>m.sender==="seller").reduce((m,x)=>Math.max(m,x.id),0);if(s>this.seen){this.seen=s;LS.set("chatSeen",s)}this.badge()},
 badge(){const n=this.msgs.filter(m=>m.sender==="seller"&&m.id>this.seen).length,d=$("#chatDot");if(d){d.hidden=!n||this.isOpen;d.textContent=n||""}},
 time(at){const d=new Date(at);return isNaN(d)?"":d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})},
 bubbles(){return this.msgs.map(m=>`<div class="cmsg ${m.sender==="seller"?"them":"me"}">${String(m.body||"").trim()?`<div class="cb">${esc(m.body)}</div>`:""}${chatFilesHtml(m.files,this.urls)}<small>${m.sender==="seller"?esc(S.settings.name)+" · ":""}${this.time(m.at)}</small></div>`).join("")},
 drawList(){const L=$("#chatList");if(!L)return;L.innerHTML=(this.ended&&!this.msgs.length?`<p class="cnote">Chat ended — thanks for reaching out! Send a message anytime to start a new chat.</p>`:"")+this.welcome()+this.bubbles()+(this.msgs.length&&!this.msgs.some(m=>m.sender==="seller")?`<p class="cnote">Thanks! We’ll reply right here${this.email()?" — and by email if you’ve left the site":""}.</p>`:"");L.scrollTop=L.scrollHeight;this.loadUrls()},
 async loadUrls(){const need=[...new Set(this.msgs.flatMap(m=>(m.files||[]).map(f=>f.path)))].filter(p=>!this.urls[p]);if(!need.length||!this.key)return;
  try{const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"read",key:this.key,paths:need})});const d=await r.json();
   if(d&&d.urls&&Object.keys(d.urls).length){Object.assign(this.urls,d.urls);const L=$("#chatList");if(L){const at=L.scrollHeight-L.scrollTop-L.clientHeight<40;L.innerHTML=this.welcome()+this.bubbles()+(this.msgs.length&&!this.msgs.some(m=>m.sender==="seller")?`<p class="cnote">Thanks! We’ll reply right here${this.email()?" — and by email if you’ve left the site":""}.</p>`:"");if(at)L.scrollTop=L.scrollHeight;L.querySelectorAll("img").forEach(i=>i.addEventListener("load",()=>{if(at)L.scrollTop=L.scrollHeight},{once:true}))}}}catch(e){}},
 pendHtml(){return this.pend.length?this.pend.map((x,i)=>`<span class="cpend">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:"📄"}<span>${esc(x.file.name)}</span><button type="button" data-chatrm="${i}" aria-label="Remove ${esc(x.file.name)}">×</button></span>`).join(""):""},
 drawPend(){const b=$("#chatPend");if(b){b.innerHTML=this.pendHtml();b.hidden=!this.pend.length}},
 pick(input){const err=$("#chatErr"),c=chatPickCheck(input.files,this.pend.length);input.value="";
  c.ok.forEach(f=>this.pend.push({file:f,thumb:/^image\/(jpeg|png|webp|gif)$/.test(f.type)?URL.createObjectURL(f):""}));
  err.textContent=c.bad.length?"Can’t attach: "+c.bad.join("; "):c.over?"Up to "+CHAT_FILES+" files per message.":"";this.drawPend()},
 async upload(x){const{blob,type}=await shrinkImage(x.file);if(blob.size>CHAT_MAX)throw new Error("TOO_BIG");
  const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"upload",key:this.key,type,size:blob.size})});const d=await r.json();
  if(!r.ok||!d.path)throw new Error(d.error||"UPLOAD");const{error}=await sb.storage.from("chat-media").uploadToSignedUrl(d.path,d.token,blob,{contentType:type});if(error)throw error;
  return{path:d.path,name:x.file.name.replace(/\.(heic|heif)$/i,type==="image/jpeg"?".jpg":"$&").slice(0,120),type,size:blob.size}},
 /* bigger chat window (remembered on this device) */
 /* phones: keep the panel exactly inside the visible area above the keyboard (iOS Safari doesn't shrink 100dvh) */
 fitVV(){const p=$("#chatPanel");if(!p)return;const mob=innerWidth<=600&&this.isOpen,V=window.visualViewport;document.documentElement.classList.toggle("chatlock",mob);
  if(mob&&V){p.style.height=Math.round(V.height)+"px";p.style.top=Math.round(V.offsetTop)+"px";p.style.bottom="auto";}else{p.style.height=p.style.top=p.style.bottom=""}},
 big(){return !!LS.get("chatBig",false)},applyBig(){const p=$("#chatPanel");if(p)p.classList.toggle("big",this.big())},
 email(){const me=this.me();return me?me.email:LS.get("chatEmail","")},
 /* signed-in customer: name and email come from the account — no need to type them */
 me(){if(typeof user==="undefined"||!user||!user.email)return null;const m=user.user_metadata||{};return{email:user.email,name:String((typeof profile!=="undefined"&&profile&&profile.full_name)||m.full_name||m.name||"").trim().slice(0,80)}},
 welcome(){return `<div class="cmsg them"><div class="cb">Hi there! Questions about a product, shipping or your order? Send us a message and we’ll get back to you.</div></div>`},
 render(){const p=$("#chatPanel");if(!p)return;const st=S.settings,first=!this.msgs.length,logo=($(".brand img")||{}).src||"";
  const nm=LS.get("chatName","")||(typeof profile!=="undefined"&&profile&&profile.full_name)||"",em=this.email()||(typeof user!=="undefined"&&user&&user.email)||"";
  p.innerHTML=`<header class="chead">${logo?`<img src="${esc(logo)}" alt="">`:""}<div><b>${esc(st.name)}</b><small>${st.hours?"We reply "+esc(st.hours):"We usually reply within a few hours"}</small></div>${this.key&&this.msgs.length?`<button type="button" class="cend" data-chatend title="End this conversation">End chat</button>`:""}${this.soundBtn()}<button type="button" class="iconbtn cbig" data-chatbig aria-pressed="${this.big()}" aria-label="${this.big()?"Make chat smaller":"Make chat bigger"}" title="${this.big()?"Make smaller":"Make bigger"}">${this.big()?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'}</button><button type="button" class="iconbtn" data-chatclose aria-label="Close chat">${X}</button></header><div class="cendbar" id="chatEndBar" role="alertdialog" aria-label="End chat" hidden><p><b>End this chat?</b> The conversation will be cleared from this device${this.me()?" (you can still find it in My account → Messages)":""}. Your next message starts a new chat.</p><div><button type="button" class="btn primary sm" data-chatendok>End chat</button><button type="button" class="btn sm" data-chatendno>Cancel</button></div></div>
  <div class="clist" id="chatList" aria-live="polite"></div>
  <form class="cform" novalidate>${first&&!this.me()?`<div class="cfields"><input class="field" name="name" maxlength="80" placeholder="Your name" autocomplete="name" value="${esc(nm)}"><input class="field" name="email" type="email" maxlength="200" placeholder="Email (so we can reply if you leave)" autocomplete="email" value="${esc(em)}"></div>`:""}
  <div class="cpends" id="chatPend" ${this.pend.length?"":"hidden"}>${this.pendHtml()}</div><div class="crow"><label class="cattach" title="Attach photos or PDF"><input type="file" accept="image/*,application/pdf" multiple hidden data-chatfile><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/></svg><span class="sr-only">Attach photos</span></label><textarea class="field" name="body" rows="1" maxlength="2000" placeholder="Type your message…" aria-label="Message"></textarea><button class="btn primary" aria-label="Send">Send</button></div><div class="cerr" id="chatErr"></div></form>`;
  this.drawList()},
 async send(f){if(this.busy)return;const fd=Object.fromEntries(new FormData(f)),body=String(fd.body||"").trim(),err=$("#chatErr");err.textContent="";
  if(!body&&!this.pend.length)return;const me=this.me(),email=me?me.email:String(fd.email||"").trim(),name=me?me.name:String(fd.name||"").trim();
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent="Please check your email address.";return}
  this.ended=false;
  if(!this.key){this.key=(crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)));LS.set("chatKey",this.key)}
  this.busy=true;const btn=f.querySelector("button.primary");btn.disabled=true;let files=[];
  if(this.pend.length){btn.textContent="Uploading…";try{for(const x of this.pend)files.push(await this.upload(x))}catch(e){this.busy=false;btn.disabled=false;btn.textContent="Send";err.textContent=/TOO_MANY/.test(e.message)?"Too many files — please wait a few minutes.":/TOO_BIG/.test(e.message)?"A file is too large (max 10 MB).":/BAD_TYPE/.test(e.message)?"Only photos or PDF can be attached.":"Couldn’t upload the file. Please try again.";return}btn.textContent="Send"}
  const{error}=await sb.rpc("chat_send",{p_key:this.key,p_body:body,p_name:name||null,p_email:email||null,p_page:location.hash.slice(0,300)||"#/",p_files:files.length?files:null});
  this.busy=false;btn.disabled=false;
  if(error){err.textContent=/TOO_MANY/.test(error.message)?"You’re sending messages too fast. Please wait a few minutes.":/BAD_EMAIL/.test(error.message)?"Please check your email address.":"Couldn’t send. Please try again or email "+(S.settings.email||"us")+".";return}
  this.pend.forEach(x=>x.thumb&&URL.revokeObjectURL(x.thumb));this.pend=[];this.drawPend();
  if(name)LS.set("chatName",name);if(email)LS.set("chatEmail",email);
  const wasFirst=!this.msgs.length;await this.poll();if(wasFirst)this.render();else{f.body.value="";f.body.style.height=""}
  const t=$("#chatPanel textarea");t&&t.focus({preventScroll:true})}
};
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#chatPanel")&&e.target.tagName==="TEXTAREA"){const t=e.target;t.style.height="auto";t.style.height=Math.min(120,t.scrollHeight)+"px"}});
setTimeout(()=>Chat.init(),0);

/* ===== Made for you: paintings (#/paintings) and weaving (#/handwoven) — portfolio, prices, quote request, …/request/<secret key> =====
   Portfolio — art_works (public); requests — RPC art_request_submit / _view / _answer; photos — edge function art-files. */
const Paint={all:null,kind:"paint",medium:"",style:"",type:"",pat:"Diamonds",cols:[],size:null,cust:[20,24],faces:0,reports:true,files:[],busy:false,
get works(){return this.all&&this.all.filter(x=>(x.kind||"paint")===this.kind)},
K(){return ART_K[this.kind]},wv(){return this.kind==="weave"},
on(k){return artCfg(k||this.kind).on===true},
setKind(path){const k=path==="handwoven"?"weave":"paint";if(k!==this.kind){this.kind=k;this.size=null;this.type="";this.files=[];this.cust=k==="weave"?[24,36]:[20,24]}},
PATS:["Plain","Stripes","Checks","Diamonds","Herringbone"],
/* which of the chosen colors a thread crossing gets (x, y — thread numbers) */
patAt(p,x,y,n){if(p==="Plain"||n<2)return 0;if(p==="Stripes"){const t=y%26;return t<8?0:t<12?1%n:t<15?0:t<20?2%n:t<23?3%n:0}if(p==="Checks")return((x%24<12?0:1)+(y%24<12?0:2))%n;
 if(p==="Diamonds"){const d=Math.abs(x%32-16)+Math.abs(y%32-16);return d<4?2%n:d<9?0:d<14?1%n:d<17?0:d<20?3%n:0}
 const c=Math.floor(x/10)%2?x%10:9-x%10;return Math.floor((y+c)/5)%n},
weave(cv){const x=cv.getContext("2d"),A=artCfg("weave"),C=wvColors(A),c=this.cols.map(n=>(C.find(z=>z.n===n)||{}).c).filter(Boolean),L=c.length?c:["#efe6d4"],t=6,w=cv.width,h=cv.height;
 for(let j=0;j<h/t;j++)for(let i=0;i<w/t;i++){const over=(i+j)%2,X=i*t,Y=j*t;x.fillStyle=L[this.patAt(this.pat,i,j,L.length)];x.fillRect(X,Y,t,t);x.fillStyle=over?"rgba(255,255,255,.16)":"rgba(0,0,0,.10)";over?x.fillRect(X,Y+1,t,2):x.fillRect(X+1,Y,2,t);x.fillStyle="rgba(0,0,0,.14)";over?x.fillRect(X,Y+t-1,t,1):x.fillRect(X+t-1,Y,1,t)}},
drawWv(){const cv=$("#wvCv");if(!cv)return;this.weave(cv);document.querySelectorAll("[data-wvc]").forEach(b=>{const i=this.cols.indexOf(b.dataset.wvc);b.setAttribute("aria-pressed",i>=0);b.querySelector("i").textContent=i>=0?i+1:""});document.querySelectorAll("[data-wvp]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.wvp===this.pat));const t=document.querySelectorAll(".wvsum");t.forEach(e=>e.textContent=this.wvDetails())},
wvDetails(){return `Pattern: ${this.pat} · Colors: ${this.cols.join(", ")||"to choose together"}`},
fileFn(b){return fetch(SB_URL+"/functions/v1/art-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify(b)}).then(async r=>{const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||"NETWORK");return d})},
async load(){if(!sb){this.all=this.all||[];return}const{data,error}=await sb.from("art_works").select("id,kind,title,category,story,size,materials,time_text,image,w,h,ref_image,stages").eq("active",true).order("position").order("created_at",{ascending:false}).limit(200);if(error){console.warn("art works",error.message);this.all=this.all||[];return}const first=!this.all;this.all=data||[];if(first&&/^#\/(paintings|handwoven)\/?(\?|$)/.test(location.hash))render()},
img(u,alt,w,h,eager){return `<img src="${esc(u)}" alt="${esc(alt||"")}"${w&&h?` width="${+w}" height="${+h}"`:""}${eager?"":' loading="lazy"'} decoding="async">`},
safe(u){return /^https:\/\//.test(u||"")?u:""},
view(parts,q){this.setKind(parts[0]);if(parts[1]==="request")return this.reqView(parts[2],q);
 const K=this.K(),V=this.wv(),A=artCfg(this.kind);if(!A.on&&q.get("preview")!=="1"){location.replace("#/shop?cat="+K.cat);return""}
 if(!this.all){this.load()}
 const W=this.works||[],hero=W.slice(0,3),ba=W.find(x=>this.safe(x.ref_image)),st=W.find(x=>(x.stages||[]).length>=3),cats=[...new Set(W.map(x=>x.category).filter(Boolean))],L=s=>String(s||"").split("\n").map(x=>x.trim()).filter(Boolean),story=String(A.story||"").replace(/\r/g,"").split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),faq=this.faq(A.faq);
 const types=V?[...new Set(A.sizes.map(s=>s.type).filter(Boolean))]:[];if(V&&!types.includes(this.type))this.type=types[0]||"";if(this.size==null||V&&this.size>=0&&(A.sizes[this.size]||{}).type!==this.type)this.size=V?A.sizes.findIndex(s=>s.type===this.type):Math.min(3,A.sizes.length-1);if(!A.sizes.length)this.size=-1;const cols=V?wvColors(A):[];this.cols=this.cols.filter(n=>cols.some(c=>c.n===n));if(V&&!this.cols.length)this.cols=cols.filter(c=>["Natural","Terracotta","Forest"].includes(c.n)).map(c=>c.n);
 const times=A.sizes.map(s=>s.time).filter(Boolean),mine=LS.get("artReq",[]),ready=S.products.some(p=>p.active&&p.cat===K.cat),n=A.sizes[0];
 const wk=times.every(t=>/^\d+([.,]\d+)?(\s*[–-]\s*\d+([.,]\d+)?)?\s*weeks?$/i.test(t))?times.flatMap(t=>t.replace(/,/g,".").match(/\d+(\.\d+)?/g)).map(Number):[],lo=Math.min(...wk),hi=Math.max(...wk),facts=[V?["Individual quote","price and timing agreed with you"]:wk.length?[lo===hi?`${lo} week${lo>1?"s":""}`:`${lo}–${hi} weeks`,V?"time to weave":"time to paint"]:null,V?["Your colors","and your pattern"]:n?[`${n.w}×${n.h} in and up`,"any custom size"]:["Any size","you choose"],["Photos and videos","of the work, on request"],!V&&A.frameNote?["Ships unframed","ready for your frame"]:null].filter(Boolean);
 return `${A.on?"":`<div class="ptprev">Preview. Customers don’t see this page yet — open it in Seller Central → ${V?"Ткацтво":"Картини"} → Сторінка і ціни.</div>`}
 ${(()=>{this._ban=((catOf(ART_K[V?"weave":"paint"].cat)||{}).banner)||"";return ""})()}<section class="pthero${V?" wv":""}${hero.length||this.safe(this._ban)?"":" solo"}"><div class="shell"><div><h1>${esc(A.title)}</h1><p>${esc(A.lead)}</p><div class="ptbtns"><button type="button" class="btn primary" data-pt="go" data-to="${V?"ptreq":"ptprice"}">${V?"Request a quote":"Get a price"}</button>${W.length?`<button type="button" class="btn" data-pt="go" data-to="ptgal">${V?"See our work":"See our paintings"}</button>`:""}</div><div class="ptfacts">${facts.map(([a,b])=>`<div><b>${esc(a)}</b>${esc(b)}</div>`).join("")}</div></div>
 ${this.safe(this._ban)?`<div class="ptban"><img src="${esc(this._ban)}" alt="" fetchpriority="high"></div>`:hero.length?`<div class="ptwall n${hero.length}">${hero.map((x,i)=>`<button type="button" class="ptfr f${i}" data-pt="open" data-id="${esc(x.id)}" aria-label="${esc(x.title)}">${this.img(x.image,x.title,x.w,x.h,true)}</button>`).join("")}</div>`:""}</div></section>
 <section class="ptsec"><div class="shell ptba${ba||V?"":" solo"}">${V?`<div class="wvbox"><canvas id="wvCv" width="720" height="520" role="img" aria-label="Preview of the pattern and colors"></canvas></div>`:ba?`<div class="ptslide" style="--x:50%">${this.img(ba.image,ba.title+", painting",ba.w,ba.h)}<div class="top"><img src="${esc(ba.ref_image)}" alt="The customer’s photo" loading="lazy"></div><i class="l">Photo</i><i class="r">Painting</i><span class="kn" aria-hidden="true">⇄</span><input type="range" min="0" max="100" value="50" data-ptba aria-label="Compare the photo and the painting"></div>`:""}
 <div><h2>${esc(A.fromTitle)}</h2><p class="ptlead">${esc(A.fromText)}</p><ul class="pttick">${L(A.fromList).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${V?`<div class="wvpick"><b class="small">Pattern</b><div class="ptchips" role="group" aria-label="Pattern">${this.PATS.map(p=>`<button type="button" data-wvp="${p}" aria-pressed="false">${p}</button>`).join("")}</div><b class="small">Colors, up to 4</b><div class="wvcols" role="group" aria-label="Colors">${cols.map(c=>`<button type="button" data-wvc="${esc(c.n)}" aria-pressed="false" title="${esc(c.n)}"><em style="background:${c.c}"></em><i></i><span>${esc(c.n)}</span></button>`).join("")}</div></div>`:""}</div></div></section>
 ${W.length?`<section class="ptsec ptpaper" id="ptgal"><div class="shell"><div class="pttop"><div><h2>Portfolio</h2><p class="ptlead">Open a ${V?"piece":"painting"} to read its story and see how it was made.</p>${A.galNote?`<p class="ptnote">${esc(A.galNote)}</p>`:""}</div>${cats.length>1?`<div class="ptchips" role="group" aria-label="Filter the portfolio">${["All",...cats].map((c,i)=>`<button type="button" data-pt="cat" data-c="${i?esc(c):""}" aria-pressed="${!i}">${esc(c)}</button>`).join("")}</div>`:""}</div>
 <div class="ptmas">${W.map(x=>`<button type="button" class="ptcard" data-pt="open" data-id="${esc(x.id)}" data-c="${esc(x.category||"")}" aria-label="${esc(x.title)}">${this.img(x.image,x.title,x.w,x.h)}<span><b>${esc(x.title)}</b>${esc([x.size,V?"":x.time_text].filter(Boolean).join(" · "))}</span></button>`).join("")}</div></div></section>`:""}
 ${story.length?`<section class="ptsec"><div class="shell ptstory${this.safe(A.storyImg)?"":" solo"}">${this.safe(A.storyImg)?`<div class="pic${this.safe(A.storyImg2)?" two":""}"><img src="${esc(A.storyImg)}" alt="" loading="lazy">${this.safe(A.storyImg2)?`<div><img src="${esc(A.storyImg2)}" alt="" loading="lazy"></div>`:""}</div>`:""}<div><h2>${esc(A.storyTitle)}</h2>${story.map((p,i)=>`<p${i?"":' class="first"'}>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}${A.artist?`<p class="sign">${esc(A.artist)}</p>`:""}</div></div></section>`:""}
 ${(()=>{const bio=String(A.artistBio||"").replace(/\r/g,"").split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),im=this.safe(A.artistImg),ph=(Array.isArray(A.artistPhotos)?A.artistPhotos:[]).filter(x=>x&&this.safe(x.url)).slice(0,4),q=String(A.artistQuote||"").trim();if(!bio.length)return "";
  return `<section class="ptsec ptartist-s" id="ptartist"><div class="shell"><div class="ptartist${im?"":" solo"}">${im?`<div class="pic"><img src="${esc(A.artistImg)}" alt="${esc(A.artist||"The artist")}" loading="lazy"></div>`:""}<div><p class="ptkick">${esc(A.artistTitle||"Meet the artist")}</p>${A.artist?`<h2>${esc(A.artist)}</h2>`:""}${A.artistRole?`<p class="ptrole">${esc(A.artistRole)}</p>`:""}${bio.map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}${q?`<blockquote class="ptquote"><p>“${esc(q.replace(/^[“"]|[”"]$/g,""))}”</p>${A.artist?`<cite>${esc(A.artist)}</cite>`:""}</blockquote>`:""}</div></div>
  ${ph.length?`<div class="ptaph n${ph.length}">${ph.map(x=>`<figure><img src="${esc(x.url)}" alt="${esc(x.cap||(A.artist?A.artist+" at work":"In the studio"))}" loading="lazy">${x.cap?`<figcaption>${esc(x.cap)}</figcaption>`:""}</figure>`).join("")}</div>`:""}</div></section>`})()}
 ${(()=>{if(V)return "";const M=artMedia(A);if(!M.length)return "";if(!M.some(m=>m.id===this.medium))this.medium=M[0].id;const src=artImg(A.mediaPhoto);
  return `<section class="ptsec ptmedsec" id="ptmed"><div class="shell"><h2>${esc(A.mediaTitle||"Choose a technique")}</h2>${A.mediaText?`<p class="ptlead">${esc(A.mediaText)}</p>`:""}<div class="ptmedw${src?"":" nosrc"}">${src?`<figure class="ptmsrc"><img src="${esc(src)}" alt="Example photo" loading="lazy"><figcaption>Your photo</figcaption></figure><span class="ptmarr" aria-hidden="true">→</span>`:""}<div class="ptmeds n${M.length}" role="radiogroup" aria-label="Technique">${M.map(m=>{const im=artImg(m.img);return `<button type="button" class="ptmed" role="radio" data-pt="medium" data-m="${esc(m.id)}" aria-checked="${m.id===this.medium}">${im?`<img src="${esc(im)}" alt="${esc(m.name)} example" loading="lazy">`:""}<b>${esc(m.name)}</b>${m.base?`<em class="ptbase">On ${esc(String(m.base).toLowerCase())}</em>`:""}${m.desc?`<span>${esc(m.desc)}</span>`:""}${(f=>f?`<small>From ≈ $${f}</small>`:"")(this.fromPrice(m.id))}</button>`}).join("")}</div></div>${(()=>{const St=artStyles(A);if(!St.length)return "";if(!St.some(x=>x.id===this.style))this.style=St[0].id;return `<div class="ptstyles"><h3>${esc(A.styleTitle||"Choose a style")}</h3><div class="ptstyl n${St.length}" role="radiogroup" aria-label="Style">${St.map(x=>`<button type="button" class="ptsty" role="radio" data-pt="style" data-s="${esc(x.id)}" aria-checked="${x.id===this.style}"><b>${esc(x.name)}</b>${x.desc?`<span>${esc(x.desc)}</span>`:""}</button>`).join("")}</div></div>`})()}
  <p class="muted small ptmnote">Examples show the technique. Your piece is painted by hand from your photo, so it will look a little different.</p>${A.frameNote?`<p class="ptframe">${esc(A.frameNote)}</p>`:""}</div></section>`})()}
 ${V?"":`<section class="ptsec ptprice" id="ptprice"><div class="shell"><h2>Price by size</h2><p class="ptlead">Choose ${V?"a piece and ":""}a size to see an approximate price and the time. The final price depends on your ${V?"request":"photo"} and the details, and we confirm it with you before you pay anything. Large ${V?"pieces":"paintings"} are quoted individually.${!V&&A.frameNote?" Prices are for the artwork only, without a frame.":""}</p>${types.length>1?`<div class="ptchips pttypes" role="group" aria-label="Piece">${types.map(x=>`<button type="button" data-pt="type" data-t="${esc(x)}" aria-pressed="${x===this.type}">${esc(x)}</button>`).join("")}</div>`:""}<div class="ptpg"><div><div class="ptsizes">${A.sizes.map((s,i)=>{if(V&&s.type!==this.type)return"";const k=70/Math.max(...A.sizes.filter(z=>!V||z.type===this.type).map(z=>Math.max(z.w,z.h)));return `<button type="button" class="ptsz" data-pt="size" data-i="${i}"><em style="width:${Math.round(s.w*k)}px;height:${Math.round(s.h*k)}px"></em>${artSz(s.w,s.h,V)}<small></small></button>`}).join("")}<button type="button" class="ptsz" data-pt="size" data-i="-1"><em class="cu"></em>Custom size<small>any size</small></button></div>
 <div class="ptopt"><label class="cust">Width, in<input class="field" type="number" min="1" max="400" value="${this.cust[0]}" data-ptin="w" inputmode="decimal"></label><label class="cust">Height, in<input class="field" type="number" min="1" max="400" value="${this.cust[1]}" data-ptin="h" inputmode="decimal"></label>${V?"":`<label>People or pets in the picture<select class="field" data-ptin="faces">${["None","1","2","3","4","5 or more"].map((x,i)=>`<option value="${i}" ${this.faces===i?"selected":""}>${x}</option>`).join("")}</select></label>`}<label class="ck"><input type="checkbox" data-ptin="reports" ${this.reports?"checked":""}> Send me photos and videos of the work</label></div>${!V&&A.sizeNote?`<p class="ptsznote">${esc(A.sizeNote)}</p>`:""}</div>
 <div class="ptout" aria-live="polite" id="ptOut"></div></div></div></section>`}
 <section class="ptsec"><div class="shell"><h2>${esc(A.repTitle)}</h2><p class="ptlead">${esc(A.repText)}</p>${st?`<div class="ptprog">${st.stages.slice(0,4).map(g=>`<figure>${this.img(g.url,g.text||"")}<figcaption>${esc(g.text||"")}</figcaption></figure>`).join("")}</div>`:""}
 <ol class="pthow">${[V?["Describe your piece","The size, colors and pattern you’d like"]:["Send your photo","With the size you’d like"],["Get the final price",V?"We look at your request and reply by email":"We look at your photo and reply by email"],["Confirm",V?"We start weaving after you agree to the price and colors":"We start painting after you agree to the price"],["Follow the work","Photos and videos on request"],["Receive it at home","With a tracking number"]].map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol></div></section>
 <section class="ptsec ptpaper" id="ptreq"><div class="shell ptrq"><div><h2>${V?"Tell us what to weave":"Tell us what to paint"}</h2><p class="ptlead">You pay nothing now. We look at your ${V?"request":"photo"} and send the final price and date.</p>${mine.length?`<div class="ptmine"><b>Your requests</b>${mine.map(m=>`<a class="textlink" href="#/${m.p==="handwoven"?"handwoven":"paintings"}/request/${esc(m.key)}">${esc(m.no)}</a>`).join(" ")}</div>`:""}<div class="ptfaq">${faq.map(x=>`<details class="faqq"><summary>${esc(x.t)}</summary><div class="legal">${richText(x.a)}</div></details>`).join("")}</div>${ready?`<p style="margin-top:18px"><a class="textlink" href="#/shop?cat=${K.cat}&all=1">See ready-made ${V?"pieces":"paintings"} →</a></p>`:""}</div>
 <form class="ptform" data-form="artreq" data-captcha="artreq" novalidate><label class="full ptdrop"><input type="file" accept="image/*" multiple data-ptfile><b>Add your photos${V?" (optional)":""}</b><span>${V?"Your room, a pattern or a sketch, up to 5 photos":"Up to 5 photos"}</span></label><div class="full ptpend" id="ptPend"></div>
 ${!V&&artMedia(A).length?`<label>Technique<select class="field" name="medium" data-ptin="medium">${artMedia(A).map(m=>`<option value="${esc(m.id)}" ${m.id===this.medium?"selected":""}>${esc(m.name)}${m.base?" · on "+esc(String(m.base).toLowerCase()):""}</option>`).join("")}</select></label>`:""}${!V&&artStyles(A).length?`<label>Style<select class="field" name="style" data-ptin="style">${artStyles(A).map(x=>`<option value="${esc(x.id)}" ${x.id===this.style?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`:""}${V?`<label>Piece<select class="field" name="item" data-ptin="type">${types.map(x=>`<option ${x===this.type?"selected":""}>${esc(x)}</option>`).join("")}<option value="Other" ${this.type==="Other"?"selected":""}>Something else</option></select></label><div class="wvsize"><span>Size you’d like, in <em class="muted small">(optional)</em></span><div><input class="field" type="number" min="1" max="400" name="ww" placeholder="Width" inputmode="decimal" aria-label="Width, inches"><i>×</i><input class="field" type="number" min="1" max="400" name="wh" placeholder="Height" inputmode="decimal" aria-label="Height, inches"></div></div>`:`<label>Size${!V&&A.sizeNote?` <span class="muted small">(may vary by 2–9 in)</span>`:""}<select class="field" name="size" data-ptin="size">${A.sizes.map((s,i)=>V&&s.type!==this.type?"":`<option value="${i}">${V?esc(s.type)+", ":""}${artSz(s.w,s.h,V)}</option>`).join("")}<option value="-1">${V&&this.type?esc(this.type)+", custom":"Custom"} size</option></select></label>`}<label>Needed by (optional)<input class="field" type="date" name="needed_by" min="${new Date().toISOString().slice(0,10)}"></label>
 <label>Name<input class="field" name="name" maxlength="120" autocomplete="name" value="${esc(LS.get("ctName",""))}"></label><label>Email<input class="field" name="email" type="email" maxlength="200" autocomplete="email" value="${esc(user&&user.email||LS.get("ctEmail",""))}"></label>
 ${V?`<div class="full wvline"><b class="small">Pattern and colors</b><span class="wvsum"></span></div>`:""}<label class="full">Your story or wishes<textarea class="field" name="story" rows="4" maxlength="4000" placeholder="${V?"Where it will hang or lie, what matters to you":"Who is in the photo, what matters to you, what to change"}"></textarea></label><input name="website" tabindex="-1" autocomplete="off" class="pthp" aria-hidden="true">
 <label class="full ck"><input type="checkbox" data-ptin="reports" ${this.reports?"checked":""}> Send me photos and videos of the work</label><div class="full" id="ptMsg" role="alert"></div><button class="btn primary full">Request a quote</button></form></div></section>`},
faq(t){const Q=[];let q=null;String(t||"").replace(/\r/g,"").split("\n").forEach(l=>{const m=l.match(/^##\s+(.+)$/);if(m)Q.push(q={t:m[1].trim(),a:""});else if(q)q.a+=l+"\n"});return Q.filter(x=>x.a.trim())},
after(){this.draw();this.drawPend();this.mas();if(this.wv())this.drawWv()},
/* masonry: every picture goes to the shortest column, so the reading order is left to right */
mas(c){const b=document.querySelector(".ptmas");if(!b)return;const n=innerWidth<=640?2:innerWidth<=1000?3:4;if(+b.dataset.n===n&&c===undefined)return;b.dataset.n=n;const all=b._c||(b._c=[...b.querySelectorAll(".ptcard")]);if(c!==undefined)b._f=c;const L=all.filter(x=>!b._f||x.dataset.c===b._f),H=Array(n).fill(0),C=H.map(()=>{const d=document.createElement("div");d.className="ptcol";return d});
 L.forEach(x=>{const i=H.indexOf(Math.min(...H)),w=(this.works||[]).find(y=>y.id===x.dataset.id)||{};C[i].appendChild(x);H[i]+=w.w&&w.h?w.h/w.w:1});b.replaceChildren(...C)},
dims(){const s=artCfg(this.kind).sizes[this.size];return this.size>=0&&s?[s.w,s.h]:this.cust},
cfgM(id){const A=artCfg(this.kind);if(this.wv())return A;const m=artMedia(A).find(x=>x.id===(id||this.medium));return m?{...A,medium:m.id,mult:+m.pct?1+(+m.pct)/100:1}:A},
fromPrice(id){const A=this.cfgM(id),L=A.sizes.map(s=>artPrice(s.w,s.h,0,A).price).filter(x=>x>0);return L.length?Math.min(...L):null},
medName(){if(this.wv())return "";const A=artCfg(this.kind),m=artMedia(A).find(x=>x.id===this.medium),st=artStyles(A).find(x=>x.id===this.style);return [m?String(m.name).trim()+(m.base?" on "+String(m.base).trim().toLowerCase():""):"",st?String(st.name).trim():""].filter(Boolean).join(" · ").slice(0,60)},
draw(){const o=$("#ptOut");if(!o)return;const V=this.wv(),A=this.cfgM(),[w,h]=this.dims(),r=artPrice(w,h,V?0:this.faces,A,V?this.type:undefined);
 document.querySelectorAll(".ptsz").forEach(b=>{const i=+b.dataset.i;b.setAttribute("aria-pressed",i===this.size);if(i>=0){const p=artPrice(A.sizes[i].w,A.sizes[i].h,V?0:this.faces,A,V?this.type:undefined);b.querySelector("small").textContent=p.price!=null?"≈ $"+p.price:"individual quote"}});
 document.querySelectorAll(".ptopt .cust").forEach(x=>x.hidden=this.size>=0);document.querySelectorAll('[data-ptin="reports"]').forEach(x=>x.checked=this.reports);const sl=document.querySelector('select[data-ptin="size"]');if(sl)sl.value=String(this.size);document.querySelectorAll('[data-pt="medium"]').forEach(b=>b.setAttribute("aria-checked",b.dataset.m===this.medium));const ms=document.querySelector('select[data-ptin="medium"]');if(ms&&this.medium)ms.value=this.medium;document.querySelectorAll('[data-pt="style"]').forEach(b=>b.setAttribute("aria-checked",b.dataset.s===this.style));const ss=document.querySelector('select[data-ptin="style"]');if(ss&&this.style)ss.value=this.style;
 o.innerHTML=`<dl>${V&&this.type?`<dt>Piece</dt><dd>${esc(this.type)}</dd>`:""}<dt>Size</dt><dd>${w>0&&h>0?artSz(w,h,V):"—"}</dd><dt>Time to ${V?"weave":"paint"}</dt><dd>${r.time?esc(r.time):"comes with the quote"}</dd><dt>Delivery</dt><dd>${(([a,b])=>a%7===0&&b%7===0?(a===b?`${a/7} week${a>7?"s":""}`:`${a/7}–${b/7} weeks`):`${a}–${b} days`)(artShip(this.kind).transit)}</dd><dt>Progress photos and videos</dt><dd>${this.reports?"Yes":"No"}</dd></dl>${r.price==null?"":`<div class="totl">Approximate price</div>`}<div class="tot${r.price==null?" q":""}">${r.price==null?"Individual quote":"≈ $"+r.price}</div><button type="button" class="btn primary" data-pt="go" data-to="ptreq">${r.price==null?"Request a quote":V?"Order this piece":"Order from my photo"}</button>${V?"":`<button type="button" class="ptwallbtn" data-pt="wall"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="5" y="4" width="14" height="11" rx="1"/><path d="M5 12l4-3 3 2 3-3 4 3"/><path d="M3 20h18M8 20v-3h8v3"/></svg><span><b>See it on your wall</b><em>Try this size on a photo of your room</em></span></button>`}<small>${r.price==null?`We look at your ${V?"request":"photo"} and send the price by email.`:V?"This is an estimate. We confirm the final price after we agree on the colors and details.":"This is an estimate. We confirm the final price after we see your photo, before you pay anything."}</small>`},
/* another piece type: only the price block and the size list of the form change, so typed text stays */
redraw(){const A=artCfg(this.kind),y=document.createElement("div");y.innerHTML=this.view([this.K().path],new URLSearchParams("preview=1"));[".ptprice .ptpg",".pttypes"].forEach(s=>{const a=document.querySelector(s),b=y.querySelector(s);if(a&&b)a.replaceWith(b)});const a=document.querySelector('select[data-ptin="size"]'),b=y.querySelector('select[data-ptin="size"]');if(a&&b)a.innerHTML=b.innerHTML;this.draw()},
drawPend(){const b=$("#ptPend");if(b)b.innerHTML=this.files.map((x,i)=>`<span class="cpend"><img src="${esc(x.thumb)}" alt=""><span>${esc(x.file.name)}</span><button type="button" data-pt="rm" data-i="${i}" aria-label="Remove ${esc(x.file.name)}">×</button></span>`).join("")},
pick(list){const m=$("#ptMsg"),bad=[];[...list].forEach(f=>{if(!/^image\//.test(f.type)&&!/\.(heic|heif)$/i.test(f.name))bad.push(f.name+" isn’t a photo");else if(f.size>4e7)bad.push(f.name+" is too large");else if(this.files.length>=5)bad.push("Up to 5 photos");else this.files.push({file:f,thumb:URL.createObjectURL(f)})});m.innerHTML=bad.length?`<div class="note">${esc([...new Set(bad)].join(". "))}</div>`:"";this.drawPend()},
async submit(f){const m=$("#ptMsg"),say=x=>{m.innerHTML=`<div class="note">${esc(x)}</div>`},name=f.name.value.trim(),email=f.email.value.trim(),V=this.wv(),[w,h]=V?[f.ww.value.trim(),f.wh.value.trim()].map(x=>x===""?"":+x):this.dims();if(this.busy||f.website.value)return;
 if(!this.files.length&&!this.wv())return say("Please add at least one photo.");if(!name){f.name.focus();return say("Please enter your name.")}if(!/^\S+@\S+\.\S+$/.test(email)){f.email.focus();return say("Please enter a valid email.")}
 if(V?(w!==""||h!=="")&&!(w>=1&&h>=1&&w<=400&&h<=400):!(w>=1&&h>=1&&w<=400&&h<=400))return say(V?"Please enter both the width and height in inches, or leave them empty.":"Please enter the width and height in inches.");if(!sb)return say("Can’t send right now. Please contact us.");
 if(!artCfg(this.kind).on)return say("Preview: requests open when the page is published.");if(devOn()&&!devTester(email))return say(DEV_MSG);
 const b=f.querySelector("button.primary"),key=crypto.randomUUID();this.busy=true;b.disabled=true;
 try{const photos=[];for(let i=0;i<this.files.length;i++){b.textContent=`Uploading photo ${i+1} of ${this.files.length}…`;const{blob,type}=await shrinkImage(this.files[i].file,2400);if(!/^image\/(jpeg|png|webp)$/.test(type))throw new Error("BAD_TYPE");const d=await this.fileFn({action:"upload",key,type,size:blob.size});const{error}=await sb.storage.from("art-media").uploadToSignedUrl(d.path,d.token,blob,{contentType:type});if(error)throw error;photos.push(d.path)}
  b.textContent="Sending…";const captcha=await Captcha.pass(f);const{data,error}=await sb.rpc("art_request_submit",{p_key:key,p:{...(captcha?{captcha}:{}),kind:this.kind,...(V?{item:f.item?f.item.value:this.type,details:this.wvDetails()}:this.medName()?{item:this.medName()}:{}),name,email,photos,w:String(w),h:String(h),faces:String(this.wv()?0:this.faces),reports:String(this.reports),needed_by:f.needed_by.value||"",story:f.story.value}});if(error)throw error;
  const P=this.K().path;LS.set("artReq",[{key,no:data.no,p:P},...LS.get("artReq",[])].slice(0,10));LS.set("ctName",name);LS.set("ctEmail",email);this.files=[];location.hash="#/"+P+"/request/"+key}
 catch(e){const t=String(e&&e.message||e);say(/CAPTCHA/.test(t)?"We couldn’t confirm you’re not a robot. Please wait a moment and send again.":/BAD_TYPE/.test(t)?"One of the photos has a format we can’t read. Please use JPG or PNG.":/TOO_BIG/.test(t)?"One of the photos is too large (10 MB max).":/TOO_MANY/.test(t)?"You’ve sent several requests already. We’ll get back to you soon.":/ART_OFF/.test(t)?"We’re not taking requests right now.":"Couldn’t send your request. Please try again or contact us.")}
 finally{this.busy=false;b.disabled=false;b.textContent="Request a quote"}},
open(id){const x=(this.works||[]).find(y=>y.id===id);if(!x)return;let d=$("#ptDlg");if(!d){d=document.createElement("dialog");d.id="ptDlg";document.body.appendChild(d);d.addEventListener("click",e=>{if(e.target===d)d.close()})}
 const rows=[["Size",x.size],["Materials",x.materials],["Time",this.wv()?"":x.time_text]].filter(r=>r[1]),st=x.stages||[];d.setAttribute("aria-label",x.title);
 d.innerHTML=`<div class="ptlb"><div class="im">${this.img(x.image,x.title,x.w,x.h,true)}</div><div class="tx"><button type="button" class="x" data-pt="close" aria-label="Close">✕</button><h2>${esc(x.title)}</h2>${String(x.story||"").split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}${rows.length?`<dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`:""}${this.safe(x.ref_image)||st.length?`<b class="small">How it was made</b><div class="pr">${this.safe(x.ref_image)?`<figure>${this.img(x.ref_image,"Photo")}<figcaption>Photo</figcaption></figure>`:""}${st.map(g=>`<figure>${this.img(g.url,g.text||"")}<figcaption>${esc(g.text||"")}</figcaption></figure>`).join("")}</div>`:""}${artCfg(this.kind).galNote?`<p class="ptnote">${esc(artCfg(this.kind).galNote)}</p>`:""}<button type="button" class="btn primary block" data-pt="go" data-to="${this.wv()?"ptreq":"ptprice"}">Order something like this</button></div></div>`;d.showModal();d.scrollTop=0},
/* ---- request page (secret link) ---- */
ST:{new:["Request received","We’re looking at your photo and will email you the price."],quoted:["Your quote is ready","Please check the price and the date below."],accepted:["Price confirmed","We’ll contact you by email about payment and start painting after that."],painting:["Being painted","New photos and videos appear below."],finished:["Finished","Your painting is ready."],declined:["Declined","You declined this quote. Changed your mind? Send us a message."],closed:["Closed","This request is closed. Contact us if you have questions."],shipped:["On its way","Your painting has shipped. You can track it below."],delivered:["Delivered","We hope you love it! Thank you for ordering from us."],cancelled:["Order cancelled","This order has been cancelled."]},
ST2:{new:["Request received","We’re looking at your request and will email you the price."],accepted:["Price confirmed","We’ll contact you by email about payment and start weaving after that."],painting:["Being woven","New photos and videos appear below."],finished:["Finished","Your piece is ready."],shipped:["On its way","Your piece has shipped. You can track it below."],delivered:["Delivered","We hope you love it! Thank you for ordering from us."],cancelled:["Order cancelled","This order has been cancelled."]},
reqView(key,q){key=String(key||"").toLowerCase();this.paidWait=q&&q.get&&q.get("paid")==="1"?{key,n:0}:null;setTimeout(()=>this.reqFill(key),0);return `<div class="shell section ptrqp" id="ptRq"><p class="muted">Loading…</p></div>`},
async reqFill(key){const box=$("#ptRq");if(!box)return;const bad=t=>{box.innerHTML=`<div class="empty"><b>${t}</b><br><br><a class="btn" href="#/${this.K().path}">Back</a></div>`};
 if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(key)||!sb)return bad("Request not found");
 const{data:r,error}=await sb.rpc("art_request_view",{p_key:key});if(!$("#ptRq"))return;if(error)return bad("Couldn’t load the request. Please try again.");if(!r)return bad("Request not found");
 const files=[...(r.photos||[]).map(p=>({path:p,type:"image/"})),...r.updates.flatMap(u=>u.files||[])];let U={};if(files.length)try{U=(await this.fileFn({action:"read",key})).urls||{}}catch(e){}
 if(!$("#ptRq"))return;const md=f=>{const u=U[f.path];return u?/^video\//.test(f.type||"")||/\.(mp4|mov|webm)$/i.test(f.path)?`<video src="${esc(u)}" controls preload="metadata" playsinline></video>`:`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`:`<span class="muted small">File isn’t available</span>`},V=r.kind==="weave",s=V&&this.ST2[r.status]||this.ST[r.status]||this.ST.new;
 this.paidChk(r,key);const SI={new:0,quoted:1,accepted:2,painting:3,finished:4,shipped:5,delivered:6},ix=r.status in SI?SI[r.status]:-1;
 $("#ptRq").innerHTML=`<div class="crumbs"><a href="#/${V?"handwoven":"paintings"}">${V?"Handwoven":"Custom paintings"}</a> / ${esc(r.no)}</div><h1>${esc(s[0])}</h1><p class="ptlead">${esc(s[1])}</p>
 ${ix>=0?`<ol class="ptst">${["Request","Quote","Deposit","In progress","Ready","Shipping"].map((x,i)=>`<li class="${i<ix?"done":i===ix?"cur":""}"${i===ix?' aria-current="step"':""}>${x}</li>`).join("")}</ol>`:""}
 ${r.status==="cancelled"?`<div class="ptcancel">${["painting","finished"].includes(r.cancelled_from)&&(r.deposit_paid||r.paid)?`As the work had already started, the deposit${r.deposit!=null?" of "+money(+r.deposit):""} isn’t refundable: it covers the materials and the time reserved for your order, as described in the payment terms.`:r.deposit_paid?`Your deposit${r.deposit!=null?" of "+money(+r.deposit):""} will be refunded to you.`:"If you have any questions, please write to us below."}</div>`:""}${r.carrier?`<div class="ptship"><div><b>${r.status==="delivered"?"Delivered":"Shipped"}</b>${r.shipped_at?` · ${fmtDay(String(r.shipped_at).slice(0,10))}`:""}${r.status==="shipped"&&r.delivery_eta?`<br><span class="small">Estimated delivery: <b>${fmtDay(r.delivery_eta)}</b></span>`:""}</div><div>${esc(r.carrier)}${r.tracking?` · ${(u=>u?`<a class="textlink" href="${esc(u)}" target="_blank" rel="noopener">${esc(r.tracking)} ↗</a>`:esc(r.tracking))(trackUrl(r.carrier,r.tracking))}`:""}</div></div>`:""}${r.price!=null?`<div class="ptquote">${this.payHtml(r,V,key)}</div>`:""}<div id="ptAddr">${this.addrHtml(r,key)}</div>
 ${r.updates.length?`<h2>Progress</h2>${r.updates.map(u=>`<div class="ptup"><small class="muted">${fmtDate(u.at)}</small>${u.body?`<p>${esc(u.body).replace(/\n/g,"<br>")}</p>`:""}<div class="ptmd">${(u.files||[]).map(md).join("")}</div></div>`).join("")}`:""}
 ${ArtChat.html(V)}
 <h2>Your request</h2><p>${r.item?`<b>${esc(r.item)}</b> · `:""}${r.w&&r.h?`<b>${artSz(r.w,r.h,V)}</b>`:""}${r.details?` · ${esc(r.details)}`:""}${r.faces?` · people or pets: ${r.faces>=5?"5 or more":r.faces}`:""}${r.reports?" · with progress photos and videos":""}${r.needed_by?` · needed by ${fmtDay(r.needed_by)}`:""}</p>${r.story?`<p>${esc(r.story).replace(/\n/g,"<br>")}</p>`:""}<div class="ptmd sm">${(r.photos||[]).map(p=>md({path:p,type:"image/"})).join("")}</div>
 <p class="small muted" style="margin-top:20px">Keep this link to follow your ${V?"order":"painting"}. Anyone with the link can see this page.</p><div class="ptbtns"><button type="button" class="btn" data-pt="copy">Copy link</button><button type="button" class="btn" data-pt="go" data-to="ptChat">Message us</button></div>${["new","quoted","accepted","painting","finished"].includes(r.status)?(()=>{const started=["painting","finished"].includes(r.status)&&(r.deposit_paid||r.paid),D=r.deposit!=null?money(+r.deposit):"",msg=started?`The work on your ${V?"piece":"painting"} has already started, so the deposit${D?" of "+D:""} isn’t refundable — it covers the materials and the time reserved for your order (see the payment terms).\n\nCancel the order anyway?`:r.deposit_paid?`Cancel this order?\n\nThe work hasn’t started yet, so your deposit${D?" of "+D:""} will be refunded.`:"Cancel this request?";return `<p class="ptcanc"><button type="button" class="linkbtn" data-pt="cancel" data-k="${esc(key)}" data-msg="${esc(msg)}">Cancel ${r.status==="new"||r.status==="quoted"?"request":"order"}</button>${started?` <span class="muted small">· the deposit isn’t refundable once the work has started</span>`:""}</p>`})():""}`;ArtChat.start(key)},
/* delivery address for the custom piece: the buyer adds or changes it until it ships; the seller sees it in the request card */
addrTxt(a){return a?[a.address,a.address2,a.city,[a.state,a.zip].join(" ")].filter(Boolean).join(", "):""},
addrHtml(r,key,edit){this.addrR={r,key};const a=r.ship_to,thing=r.kind==="weave"?"piece":"painting";
 if(["cancelled","declined","closed"].includes(r.status))return"";
 if(["shipped","delivered"].includes(r.status))return a?`<div class="ptaddr"><h2>Delivery address</h2><p><b>${esc(a.name)}</b><br>${esc(this.addrTxt(a))}, United States</p></div>`:"";
 if(a&&!edit)return `<div class="ptaddr"><h2>Delivery address</h2><p><b>${esc(a.name)}</b><br>${esc(this.addrTxt(a))}, United States${a.phone?`<br><span class="muted small">${esc(a.phone)}</span>`:""}</p><button type="button" class="btn sm" data-pt="addredit">Change address</button> <span class="muted small">You can change it until your ${thing} ships.</span></div>`;
 const AL=typeof user!=="undefined"&&user&&Addr.list||[],src=a||AL.find(x=>x.is_default)||AL[0]||{},p=typeof profile!=="undefined"&&profile||{},v=k=>esc(src[k]||(k==="name"?p.full_name||"":k==="phone"?p.phone||"":""));
 if(typeof user!=="undefined"&&user&&!Addr.list)Addr.load().then(()=>{const b=$("#ptAddr");if(b&&!b.dataset.touched&&this.addrR)b.innerHTML=this.addrHtml(this.addrR.r,this.addrR.key,edit)}).catch(()=>{Addr.list=[]});
 return `<form class="ptaddr${a?"":" need"}" data-form="ptaddr" data-k="${esc(key)}" novalidate><h2>Delivery address</h2><p class="muted small" style="margin-top:-6px">${a?"Where should we send it?":`Where should we send your ${thing}? We ship to the United States. Add it now so we can ship as soon as it’s ready.`}</p>
 ${AL.length?`<div style="margin:0 0 10px"><label class="lbl">Use a saved address</label><select class="field" data-act="ptaddrpick" aria-label="Saved addresses"><option value="">—</option>${AL.map(x=>`<option value="${x.id}">${esc(this.addrTxt(x))}${x.is_default?" (default)":""}</option>`).join("")}</select></div>`:""}
 <div class="form"><div class="full"><label>Full name <span class="req">*</span></label><input class="field" name="name" autocomplete="name" maxlength="120" value="${v("name")}"></div>
 <div class="full"><label>Street address (house number and street) <span class="req">*</span></label><input class="field" name="address" autocomplete="address-line1" maxlength="150" value="${v("address")}" placeholder="123 Main St"><div class="ferr" data-for="address"></div></div>
 <div class="full"><label>Apartment, suite, unit, floor <span class="muted small">(optional)</span></label><input class="field" name="address2" autocomplete="address-line2" maxlength="60" value="${v("address2")}" placeholder="Apt 4B"></div>
 <div><label>City <span class="req">*</span></label><input class="field" name="city" autocomplete="address-level2" maxlength="100" value="${v("city")}"></div>
 <div><label>State <span class="req">*</span></label><select class="field" name="state" autocomplete="address-level1"><option value="">Select state</option>${US_STATES.map(([c,n])=>`<option value="${c}" ${src.state===c?"selected":""}>${n}</option>`).join("")}</select></div>
 <div><label>ZIP code <span class="req">*</span></label><input class="field" name="zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" value="${v("zip")}" placeholder="12345"><div class="ferr" data-for="zip"></div></div>
 <div><label>Phone <span class="muted small">(for the carrier)</span></label><input class="field" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${v("phone")}" placeholder="(555) 123-4567"></div>
 ${typeof user!=="undefined"&&user&&!AL.length?`<label class="check full"><input type="checkbox" name="saveaddr" value="1" checked> Save this address to my account</label>`:""}</div>
 <div class="ptaddrmsg"></div><div class="ptbtns"><button class="btn primary">Save delivery address</button>${a?`<button type="button" class="btn" data-pt="addrcancel">Cancel</button>`:""}</div></form>`},
async saveAddr(f){const fd=Object.fromEntries(new FormData(f));["name","address","address2","city","zip","phone"].forEach(k=>fd[k]=String(fd[k]||"").trim());const box=f.querySelector(".ptaddrmsg"),say=t=>{box.innerHTML=`<div class="note">${t}</div>`};
 const errs={};if(!fd.name)errs.name=1;if(!/\d/.test(fd.address)||!/[A-Za-z]/.test(fd.address))errs.address="Enter the house number and street";if(!fd.city)errs.city=1;if(!/^[A-Z]{2}$/.test(fd.state||""))errs.state=1;if(!/^\d{5}(-\d{4})?$/.test(fd.zip))errs.zip="Enter a 5-digit ZIP code";
 const bad=Object.keys(errs);f.querySelectorAll(".field").forEach(i=>i.classList.toggle("bad",bad.includes(i.name)));f.querySelectorAll(".ferr").forEach(x=>{const m=errs[x.dataset.for];x.textContent=typeof m==="string"?m:""});
 if(bad.length){say("Please fill in the highlighted fields.");const b=f.querySelector(".field.bad");b&&b.focus();return}
 const btn=f.querySelector("button.primary");btn.disabled=true;const{data,error}=await sb.rpc("art_request_set_address",{p_key:f.dataset.k,p_addr:{name:fd.name,address:fd.address,address2:fd.address2,city:fd.city,state:fd.state,zip:fd.zip,phone:fd.phone}});btn.disabled=false;
 if(error)return say(/NOT_EDITABLE/.test(error.message||"")?"This order has already shipped, so the address can’t be changed. Please message us.":"Couldn’t save the address. Please check it and try again.");
 if(fd.saveaddr&&typeof Addr!=="undefined")Addr.saveFromCheckout(fd);
 toast("Delivery address saved ✓");if(this.addrR){this.addrR.r.ship_to=data;const b=$("#ptAddr");if(b){delete b.dataset.touched;b.innerHTML=this.addrHtml(this.addrR.r,this.addrR.key)}}},
/* price box: total, deposit to start, balance after the buyer approves the finished piece; payment terms */
payHtml(r,V,key){const P=+r.price,D=r.deposit!=null?+r.deposit:null,full=D!=null&&D>=P,B=D!=null?Math.round((P-D)*100)/100:null,A=artCfg(V?"weave":"paint"),thing=V?"piece":"painting",pct=D!=null&&P>0?Math.round(D/P*100):0;
 const T=String(A.payTerms||"").split("\n").map(x=>x.trim()).filter(Boolean),ok=x=>`<span class="ptok">✓ ${x}</span>`;
 const lines=D==null?"":full?`<div class="ptpl"><span>Paid in full before we start</span><b>${money(P)}</b>${r.paid||r.deposit_paid?ok("Paid"):""}</div>`
  :`<div class="ptpl"><span>Deposit to start${pct?` (${pct}%)`:""}</span><b>${money(D)}</b>${r.deposit_paid?ok("Received"):""}</div><div class="ptpl"><span>Balance — after you approve the finished ${thing}, before we ship</span><b>${money(B)}</b>${r.paid?ok("Received"):""}</div>`;
 let step="";
 if(r.status==="accepted"&&!r.deposit_paid&&D!=null)step=shipCfg().pay?`<p class="ptstep"><b>Next step:</b> ${full?"payment":"the deposit"} of ${money(D)}. We start right after it’s paid.</p>${this.payBtn(key,"deposit",`Pay ${full?"":"the deposit "}${money(D)}`)}`:`<p class="ptstep"><b>Next step:</b> ${full?"payment":"the deposit"} of ${money(D)}. We’ll send you a secure payment link by email and start right after it’s paid.</p>`;
 else if(r.status==="finished"&&!r.approved)step=`<p class="ptstep"><b>Your ${thing} is finished!</b> Please look at the photos below. If you love it, approve it here${!full&&B?` — then the balance of ${money(B)} is due and we ship it right after`:" and we’ll ship it"}. Want a small change? Write to us in Messages.</p><div class="ptbtns"><button type="button" class="btn primary" data-pt="approve" data-k="${esc(key)}" data-b="${!full&&B&&!r.paid?money(B):""}">Approve the finished ${thing}</button><button type="button" class="btn" data-pt="go" data-to="ptChat">Ask for a change</button></div>`;
 else if(r.status==="finished"&&r.approved&&!r.paid&&!full&&B)step=shipCfg().pay?`<p class="ptstep">${ok("You approved it")} Balance due: <b>${money(B)}</b>. We ship right after it’s paid.</p>${this.payBtn(key,"balance",`Pay the balance ${money(B)}`)}`:`<p class="ptstep">${ok("You approved it")} Balance due: <b>${money(B)}</b>. We’ll send you a payment link and ship right after it’s paid.</p>`;
 else if(r.paid)step=`<p class="ptstep">${ok("Paid in full")} Thank you!</p>`;
 const terms=T.length?`<details class="ptterms" ${r.status==="quoted"?"open":""}><summary>Payment terms</summary><ul>${T.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:"";
 const acc=D==null||full?`Accept the price of ${money(P)}?`:`Accept the price of ${money(P)}?\n\nTo start, a deposit of ${money(D)} is due. The balance of ${money(B)} is due once you approve the finished ${thing}.`;
 return `<div class="tot">${money(P)}</div><div class="muted small" style="margin-top:-4px">Total price</div>${lines?`<div class="ptpay">${lines}</div>`:""}${(S=>["cancelled","shipped","delivered"].includes(r.status)?"":`<p>${r.ready?`Ready by <b>${fmtDay(r.ready)}</b><br>`:`<span class="muted small">The ready-by date is set once the deposit is paid.</span><br>`}<span class="muted small">Custom pieces ship internationally: we send yours within ${S.prep.join("–")} business days after ${full?"you approve the finished "+thing:"the balance is paid"}. You’ll see the delivery date and the tracking number here once it ships.</span></p>`)(artShip(V?"weave":"paint",r))}${r.note?`<p>${esc(r.note).replace(/\n/g,"<br>")}</p>`:""}${step}${terms}
 ${r.status==="quoted"?`<div class="ptbtns"><button type="button" class="btn primary" data-pt="ans" data-k="${esc(key)}" data-v="1" data-msg="${esc(acc)}">Accept the price</button><button type="button" class="btn" data-pt="ans" data-k="${esc(key)}" data-v="0">Decline</button></div>${T.length?`<p class="muted small" style="margin:8px 0 0">By accepting, you agree to the payment terms above.</p>`:""}`:""}`},
payBtn(key,part,label){return this.paidWait?"":`<div class="ptbtns"><button type="button" class="btn primary" data-pt="pay" data-k="${esc(key)}" data-part="${part}">${esc(label)}</button></div><p class="muted small" style="margin:8px 0 0">Secure card payment by Stripe. Apple Pay and Google Pay work where your device supports them.</p>`},
async pay(b){b.disabled=true;const t=b.textContent;b.textContent="Opening secure payment…";
 try{const r=await fetch(SB_URL+"/functions/v1/art-pay",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({key:b.dataset.k,part:b.dataset.part,return_url:location.origin+location.pathname})});const d=await r.json().catch(()=>({}));
  if(d.url){location.href=d.url;return}
  toast(d.error==="NOT_DUE"?"This payment isn’t due right now. Please refresh the page.":d.error==="PAYMENTS_OFF"||d.error==="PAYMENTS_NOT_CONFIGURED"?"Card payment isn’t available right now. We’ll send you a payment link by email.":"Couldn’t open the payment page. Please try again.")}catch(e){toast("Couldn’t open the payment page. Please try again.")}
 b.disabled=false;b.textContent=t},
/* back from Stripe (?paid=1): the webhook marks the payment a few seconds later — show a note and re-check */
paidChk(r,key){const w=this.paidWait;if(!w||w.key!==key)return;const box=$("#ptRq");
 const done=r.status!=="accepted"&&r.status!=="finished"||(r.status==="accepted"?r.deposit_paid||r.paid:r.paid);
 if(done){this.paidWait=null;toast("Payment received — thank you!");history.replaceState(null,"",location.href.replace(/\?paid=1$/,""));return}
 if(++w.n>12){this.paidWait=null;return}
 setTimeout(()=>{const b=$("#ptRq");if(b&&this.paidWait)this.reqFill(key)},2500);
 requestAnimationFrame(()=>{const x=$("#ptRq");if(x&&!x.querySelector(".ptpaying"))x.insertAdjacentHTML("afterbegin",`<div class="ptpaying" role="status">Thank you! We’re confirming your payment — this takes a few seconds.</div>`)})},
async cancel(b){if(!confirm(b.dataset.msg||"Cancel this order?"))return;b.disabled=true;const{data,error}=await sb.rpc("art_request_cancel",{p_key:b.dataset.k});if(error){b.disabled=false;return toast(/NOT_CANCELLABLE/.test(error.message)?"This order can’t be cancelled anymore.":"Couldn’t cancel. Please try again.")}toast(data==="kept"?"Your order has been cancelled.":"Your order has been cancelled. We’ll be in touch.");this.reqFill(b.dataset.k)},
async approve(b){const bal=b.dataset.b;if(!confirm(`Approve the finished piece?${bal?`\n\nThe balance of ${bal} will be due, and we ship right after it’s paid.`:""}`))return;b.disabled=true;
 const{error}=await sb.rpc("art_request_approve",{p_key:b.dataset.k});if(error){b.disabled=false;return toast("Couldn’t save. Please try again.")}toast("Thank you! We’ll be in touch about shipping.");this.reqFill(b.dataset.k)},
async answer(b){const ok=b.dataset.v==="1";if(!confirm(ok?(b.dataset.msg||"Accept this price?"):"Decline this quote?"))return;b.disabled=true;const{error}=await sb.rpc("art_request_answer",{p_key:b.dataset.k,p_accept:ok});if(error)toast(/NOT_QUOTED/.test(error.message)?"This quote has changed. Please check the page again.":"Couldn’t save. Please try again.");this.reqFill(b.dataset.k)}
};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pt]");if(!b)return;const a=b.dataset.pt,d=$("#ptDlg");
 if(a==="go"){if(d&&d.open)d.close();const t=document.getElementById(b.dataset.to);if(t)t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
 else if(a==="addredit"||a==="addrcancel"){const x=$("#ptAddr");if(x&&Paint.addrR)x.innerHTML=Paint.addrHtml(Paint.addrR.r,Paint.addrR.key,a==="addredit")}
 else if(a==="approve")Paint.approve(b);else if(a==="pay")Paint.pay(b);else if(a==="cancel")Paint.cancel(b);else if(a==="open")Paint.open(b.dataset.id);else if(a==="close")d.close();
 else if(a==="cat"){b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));Paint.mas(b.dataset.c)}
 else if(a==="type"){Paint.type=b.dataset.t;Paint.size=null;Paint.redraw()}else if(a==="size"){Paint.size=+b.dataset.i;Paint.draw()}else if(a==="medium"){Paint.medium=b.dataset.m;Paint.draw()}else if(a==="wall")Wall.open();else if(a==="style"){Paint.style=b.dataset.s;Paint.draw()}else if(a==="rm"){Paint.files.splice(+b.dataset.i,1);Paint.drawPend()}
 else if(a==="ans")Paint.answer(b);else if(a==="copy")copy(location.href)});
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset)return;if(t.dataset.ptba!=null){t.parentNode.style.setProperty("--x",t.value+"%");return}const k=t.dataset.ptin;if(!k)return;
 if(k==="w")Paint.cust[0]=+t.value||0;else if(k==="h")Paint.cust[1]=+t.value||0;else if(k==="faces")Paint.faces=+t.value;else if(k==="medium")Paint.medium=t.value;else if(k==="style")Paint.style=t.value;else if(k==="type"){Paint.type=t.value;return}else if(k==="reports")Paint.reports=t.checked;else if(k==="size"){Paint.size=+t.value;if(Paint.size<0){const x=$("#ptprice");x&&x.scrollIntoView({block:"center"})}}Paint.draw()});
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.ptfile!=null){Paint.pick(e.target.files);e.target.value=""}});
addEventListener("resize",()=>Paint.mas());
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-wvp],[data-wvc]");if(!b)return;if(b.dataset.wvp)Paint.pat=b.dataset.wvp;else{const n=b.dataset.wvc,i=Paint.cols.indexOf(n);if(i>=0){if(Paint.cols.length>1)Paint.cols.splice(i,1)}else if(Paint.cols.length>=4)return toast("Up to 4 colors");else Paint.cols.push(n)}Paint.drawWv()});

/* ===== messages on a custom request page: the request key is the chat key (chat_fetch / chat_send),
   so it works for guests and on any device; the shop answers in Seller Central → «Чат» ===== */
const ArtChat={key:null,msgs:[],urls:{},pend:[],timer:null,busy:false,ready:false,
 html(V){return `<section class="ptchat" id="ptChat" aria-labelledby="ptcH"><h2 id="ptcH">Messages</h2><div class="ptclist" id="ptcList" aria-live="polite"><p class="muted small">Loading…</p></div>
 <form class="ptcform" id="ptcForm" novalidate><div class="cpends" id="ptcPend" hidden></div><div class="crow"><label class="cattach" title="Attach photos"><input type="file" accept="image/*,application/pdf" multiple hidden data-ptcfile><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/></svg><span class="sr-only">Attach photos</span></label><textarea class="field" name="body" rows="1" maxlength="2000" placeholder="Write a message about your ${V?"order":"painting"}…" aria-label="Message"></textarea><button class="btn primary" type="submit">Send</button></div><p class="cerr" id="ptcErr" role="alert"></p></form></section>`},
 start(key){clearTimeout(this.timer);this.key=key;this.msgs=[];this.urls={};this.pend=[];this.ready=false;this.poll()},
 last(){return this.msgs.reduce((m,x)=>Math.max(m,x.id||0),0)},
 async poll(){clearTimeout(this.timer);if(!this.key||!$("#ptcList")){this.key=null;return}
  try{const{data,error}=await sb.rpc("chat_fetch",{p_key:this.key,p_after:this.last()});
   if(!error&&data){const n=(data.messages||[]).filter(m=>!this.msgs.some(x=>x.id===m.id));
    if(n.length||!this.ready){this.msgs=this.msgs.concat(n);this.draw();if(n.some(m=>m.sender==="seller")){sb.rpc("art_chat_seen",{p_key:this.key}).then(()=>{},()=>{});if(this.ready){Beep.play("msg");if(document.hidden)TabCount.add(1)}}}this.ready=true}}catch(e){}
  this.timer=setTimeout(()=>this.poll(),document.hidden?60000:12000)},
 time(at){const d=new Date(at);return isNaN(d)?"":d.toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})},
 draw(){const L=$("#ptcList");if(!L)return;
  L.innerHTML=this.msgs.length?this.msgs.map(m=>`<div class="cmsg ${m.sender==="seller"?"them":"me"}">${String(m.body||"").trim()?`<div class="cb">${esc(m.body)}</div>`:""}${chatFilesHtml(m.files,this.urls)}<small>${m.sender==="seller"?esc(S.settings.name):"You"} · ${this.time(m.at)}</small></div>`).join(""):`<p class="muted small ptcempty">Have a question or want to change something? Write to us here — we’ll reply on this page.</p>`;
  L.scrollTop=L.scrollHeight;this.loadUrls()},
 async loadUrls(){const need=[...new Set(this.msgs.flatMap(m=>(m.files||[]).map(f=>f.path)))].filter(p=>!this.urls[p]);if(!need.length||!this.key)return;
  try{const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"read",key:this.key,paths:need})});const d=await r.json();if(d&&d.urls&&Object.keys(d.urls).length){Object.assign(this.urls,d.urls);this.draw()}}catch(e){}},
 drawPend(){const b=$("#ptcPend");if(!b)return;b.innerHTML=this.pend.map((x,i)=>`<span class="cpend">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:"📄"}<span>${esc(x.file.name)}</span><button type="button" data-ptcrm="${i}" aria-label="Remove ${esc(x.file.name)}">×</button></span>`).join("");b.hidden=!this.pend.length},
 pick(input){const err=$("#ptcErr"),c=chatPickCheck(input.files,this.pend.length);input.value="";c.ok.forEach(f=>this.pend.push({file:f,thumb:/^image\/(jpeg|png|webp|gif)$/.test(f.type)?URL.createObjectURL(f):""}));
  if(err)err.textContent=c.bad.length?"Can’t attach: "+c.bad.join("; "):c.over?"Up to "+CHAT_FILES+" files per message.":"";this.drawPend()},
 async upload(x){const{blob,type}=await shrinkImage(x.file);if(blob.size>CHAT_MAX)throw new Error("TOO_BIG");
  const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"upload",key:this.key,type,size:blob.size})});const d=await r.json();
  if(!r.ok||!d.path)throw new Error(d.error||"UPLOAD");const{error}=await sb.storage.from("chat-media").uploadToSignedUrl(d.path,d.token,blob,{contentType:type});if(error)throw error;
  return{path:d.path,name:x.file.name.replace(/\.(heic|heif)$/i,type==="image/jpeg"?".jpg":"$&").slice(0,120),type,size:blob.size}},
 async send(f){if(this.busy||!this.key)return;const body=String(f.body.value||"").trim(),err=$("#ptcErr");err.textContent="";if(!body&&!this.pend.length)return;
  this.busy=true;const btn=f.querySelector("button.primary");btn.disabled=true;let files=[];
  if(this.pend.length){btn.textContent="Uploading…";try{for(const x of this.pend)files.push(await this.upload(x))}catch(e){this.busy=false;btn.disabled=false;btn.textContent="Send";err.textContent=/TOO_MANY/.test(e.message)?"Too many files — please wait a few minutes.":/TOO_BIG/.test(e.message)?"A file is too large (max 10 MB).":/BAD_TYPE/.test(e.message)?"Only photos or PDF can be attached.":"Couldn’t upload the file. Please try again.";return}btn.textContent="Send"}
  const{error}=await sb.rpc("chat_send",{p_key:this.key,p_body:body,p_name:null,p_email:null,p_page:location.hash.slice(0,300),p_files:files.length?files:null});
  this.busy=false;btn.disabled=false;
  if(error){err.textContent=/TOO_MANY/.test(error.message)?"You’re sending messages too fast. Please wait a few minutes.":"Couldn’t send. Please try again.";return}
  this.pend.forEach(x=>x.thumb&&URL.revokeObjectURL(x.thumb));this.pend=[];this.drawPend();f.body.value="";f.body.style.height="";await this.poll()}
};
document.addEventListener("submit",e=>{if(e.target.id==="ptcForm"){e.preventDefault();ArtChat.send(e.target)}});
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.ptcfile!=null)ArtChat.pick(e.target)});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ptcrm]");if(b){const x=ArtChat.pend.splice(+b.dataset.ptcrm,1)[0];if(x&&x.thumb)URL.revokeObjectURL(x.thumb);ArtChat.drawPend()}});
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#ptcForm")&&e.target.tagName==="TEXTAREA"){const t=e.target;t.style.height="auto";t.style.height=Math.min(140,t.scrollHeight)+"px"}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.target.closest&&e.target.closest("#ptcForm")&&e.target.tagName==="TEXTAREA"){e.preventDefault();e.target.form.requestSubmit()}});

/* delivery address on the request page: fill from a saved address; typing keeps the form from being redrawn */
document.addEventListener("change",e=>{const el=e.target;if(!el.matches||!el.matches('[data-act="ptaddrpick"]'))return;const f=el.closest("form"),a=(Addr.list||[]).find(x=>String(x.id)===el.value);if(!a||!f)return;["name","address","address2","city","state","zip","phone"].forEach(k=>{if(f[k])f[k].value=a[k]||""});const b=$("#ptAddr");if(b)b.dataset.touched="1"});
document.addEventListener("input",e=>{const f=e.target.form;if(f&&f.dataset.form==="ptaddr"){const b=$("#ptAddr");if(b)b.dataset.touched="1"}});

/* ===== «See it on your wall»: the buyer's room photo + the painting at real scale, all in the browser =====
   Nothing is uploaded: the photo is read with createObjectURL and dropped when the dialog closes.
   Scale: a ruler with two handles — the buyer puts it over something of known width (a sofa, a door) and types its length. */
const Wall={room:"",art:"",ppi:0,ruler:null,pos:null,sz:null,rot:false,o:null,
 sizes(){const A=artCfg("paint");return (A.sizes||[]).filter(s=>s.w>0&&s.h>0)},
 cur(){const[w,h]=Paint.dims?Paint.dims():[0,0];return w>0&&h>0?[w,h]:(this.sizes()[0]?[this.sizes()[0].w,this.sizes()[0].h]:[16,20])},
 artSrc(){const f=(Paint.files||[]).find(x=>x&&x.file&&/^image\//.test(x.file.type||""));if(f){if(!this._fu||this._ff!==f.file){if(this._fu)URL.revokeObjectURL(this._fu);this._fu=URL.createObjectURL(f.file);this._ff=f.file}return this._fu}
  const w=(Paint.all||[]).find(x=>(x.kind||"paint")==="paint"&&/^https:/.test(x.image||""));return w?w.image:""},
 open(o){this.o=o&&o.img?o:null;let d=$("#wallDlg");if(!d){d=document.createElement("dialog");d.id="wallDlg";d.className="walldlg";d.setAttribute("aria-label","See it on your wall");document.body.appendChild(d);
   d.addEventListener("close",()=>this.clear());d.addEventListener("click",e=>{if(e.target===d)d.close()})}
  this.sz=this.o?[+this.o.w,+this.o.h]:this.cur();this.rot=false;this.art=this.o?this.o.img:this.artSrc();d.innerHTML=this.html();d.showModal();this.bind(d);this.paint()},
 clear(){if(this.room)URL.revokeObjectURL(this.room);this.room="";this.ppi=0;this.ruler=null;this.pos=null},
 html(){const S=this.o?[]:this.sizes(),[w,h]=this.sz;return `<div class="wallhd"><h2>See it on your wall</h2><button type="button" class="wallx" data-w="close" aria-label="Close">✕</button></div>
  <div class="wallbody"><div class="wallstage" id="wallStage">${this.room?"":`<label class="wallpick"><input type="file" accept="image/*" data-w="photo" hidden><b>Choose a photo of your room</b><span>Stand straight in front of the wall. The photo stays on your device — we don’t upload or keep it.</span><span class="btn primary">Choose photo</span></label>`}</div>
  <div class="wallside">${this.o?`<div class="wallmeas"><b>${esc(this.o.name||"This item")}</b><span>Size: ${esc(String(w))}×${esc(String(h))} in</span></div>`:`<label>Size<select class="field" data-w="size">${S.map(s=>`<option value="${s.w}x${s.h}" ${s.w===w&&s.h===h||s.w===h&&s.h===w?"selected":""}>${s.w}×${s.h} in</option>`).join("")}${S.some(s=>s.w===w&&s.h===h||s.w===h&&s.h===w)?"":`<option value="${w}x${h}" selected>${w}×${h} in (your size)</option>`}</select></label>
   <button type="button" class="btn sm" data-w="rot">⟲ Rotate</button>`}
   <div class="wallmeas"><b>1. Set the scale</b><span>Drag the ends of the dotted line over something you know the width of — a sofa, a door, a window.</span><label>That line is<input class="field" type="number" min="5" max="400" step="1" value="${this.ruler?this.ruler.len:84}" data-w="len" inputmode="numeric"> in</label><span class="muted small">A typical sofa is 84 in, a door is 32–36 in.</span></div>
   <div class="wallmeas"><b>2. Move the ${this.o?"item":"painting"}</b><span>Drag it where you’d hang it.</span></div>
   ${this.room?`<label class="btn sm">Another photo<input type="file" accept="image/*" data-w="photo" hidden></label>`:""}
   <p class="muted small">${this.o?"The size is to scale; colors and lighting will look a little different in your room.":"The painting is shown without a frame. Real colors and texture will look a little different."}</p></div></div>`},
 bind(d){d.onclick=e=>{const b=e.target.closest("[data-w]");if(!b)return;const k=b.dataset.w;if(k==="close")d.close();else if(k==="rot"){this.rot=!this.rot;this.paint()}};
  d.onchange=e=>{const t=e.target,k=t.dataset.w;if(k==="photo"&&t.files[0]){if(!/^image\//.test(t.files[0].type))return toast("Please choose a photo (JPG or PNG).");if(this.room)URL.revokeObjectURL(this.room);this.room=URL.createObjectURL(t.files[0]);this.ruler=null;this.pos=null;d.innerHTML=this.html();this.bind(d);this.paint()}
   else if(k==="size"){const[w,h]=t.value.split("x").map(Number);this.sz=[w,h];this.paint()}};
  d.oninput=e=>{if(e.target.dataset.w==="len"&&this.ruler){this.ruler.len=Math.max(5,Math.min(400,+e.target.value||84));this.paint()}}},
 paint(){const st=$("#wallStage");if(!st||!this.room)return;let im=st.querySelector("img.room");
  if(!im){st.innerHTML=`<img class="room" alt="Your room" src="${this.room}"><div class="wallart" id="wallArt" role="img" aria-label="Painting preview"></div><svg class="wallruler" id="wallRuler"><line/></svg><span class="wallh" data-h="0" aria-label="Ruler start"></span><span class="wallh" data-h="1" aria-label="Ruler end"></span><span class="walllbl" id="wallLbl"></span>`;im=st.querySelector("img.room");im.onload=()=>this.paint();this.drag(st);return}
  const W=im.clientWidth,H=im.clientHeight;if(!W)return;
  if(!this.ruler)this.ruler={a:[W*.3,H*.78],b:[W*.7,H*.78],len:+(($("#wallDlg [data-w=len]")||{}).value)||84};
  const R=this.ruler,px=Math.hypot(R.b[0]-R.a[0],R.b[1]-R.a[1]);this.ppi=px/R.len;
  let[w,h]=this.sz;if(this.rot)[w,h]=[h,w];
  const aw=w*this.ppi,ah=h*this.ppi;if(!this.pos)this.pos=[W/2,H*.38];const[cx,cy]=this.pos,art=$("#wallArt");
  Object.assign(art.style,{width:aw+"px",height:ah+"px",left:(cx-aw/2)+"px",top:(cy-ah/2)+"px",backgroundImage:this.art?`url("${this.art}")`:""});art.classList.toggle("noimg",!this.art);art.classList.toggle("cut",!!this.o);
  const ln=st.querySelector("#wallRuler line");ln.setAttribute("x1",R.a[0]);ln.setAttribute("y1",R.a[1]);ln.setAttribute("x2",R.b[0]);ln.setAttribute("y2",R.b[1]);
  st.querySelectorAll(".wallh").forEach(h=>{const p=R[h.dataset.h==="0"?"a":"b"];h.style.left=p[0]+"px";h.style.top=p[1]+"px"});
  const l=$("#wallLbl");l.textContent=R.len+" in";l.style.left=(R.a[0]+R.b[0])/2+"px";l.style.top=(R.a[1]+R.b[1])/2+"px";art.title=`${w}×${h} in`},
 drag(st){let mode=null,off=[0,0];const pt=e=>{const r=st.getBoundingClientRect();return[Math.max(0,Math.min(r.width,e.clientX-r.left)),Math.max(0,Math.min(r.height,e.clientY-r.top))]};
  st.addEventListener("pointerdown",e=>{const h=e.target.closest(".wallh"),a=e.target.closest("#wallArt");if(!h&&!a)return;e.preventDefault();st.setPointerCapture(e.pointerId);const p=pt(e);
   if(h)mode=h.dataset.h==="0"?"a":"b";else{mode="art";off=[p[0]-this.pos[0],p[1]-this.pos[1]]}});
  st.addEventListener("pointermove",e=>{if(!mode)return;const p=pt(e);if(mode==="art")this.pos=[p[0]-off[0],p[1]-off[1]];else this.ruler[mode]=p;this.paint()});
  const up=()=>{mode=null};st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);addEventListener("resize",()=>{if($("#wallDlg[open]")){this.ruler=null;this.pos=null;this.paint()}})}};

/* ===== storefront (index.html) ===== */
const EMBED=JSON.parse(document.getElementById("store-data").textContent||"null");

/* ===== data: embedded snapshot + live database ===== */
function save(){} /* storefront keeps cart/favs in the browser; Seller Central syncs to the database */
async function load(){
 const cached=LS.get("catalog",null);
 S=normalize(cached&&cached.products?cached:(EMBED?JSON.parse(JSON.stringify(EMBED)):demoState()));
 S.products.forEach(p=>{p.images=(p.images||[]).map(u=>String(u).startsWith("photo:")?PHOTO[u.slice(6)]||"":u)});
 refreshCatalog();
}
async function refreshCatalog(){
 if(!sb)return;
 try{const st=await fetchCatalog();const changed=JSON.stringify(st)!==JSON.stringify(S);S=st;LS.set("catalog",st);
  if(changed){chrome();if(!/^#\/(checkout|account|order)/.test(location.hash))render()}}
 catch(e){console.warn("catalog load failed",e&&e.message)}}

/* ===== visitor state ===== */
let cart=LS.get("cart",[]),favs=LS.get("favs",[]);
/* options (variants): p.options=[{name:"Color",values:["Sage","Oat"]}], cart line {id,qty,opt:{Color:"Sage"}} */
function cartLines(){return cart.map(l=>({...l,k:lkey(l),p:prod(l.id)})).filter(l=>l.p&&l.p.active&&optOk(l,l.p)&&(!hasVar(l.p)||varOf(l.p,l.opt))).map(l=>({...l,pr:vPrice(l.p,l.opt),sku:vSku(l.p,l.opt)}))}
/* «max N of one item per order» (Seller Central → Налаштування → Замовлення; default 5, 0 = no limit) — all variants of a product together */
function qtyLimit(){const v=String((S.settings||{}).maxQtyPerItem??"").trim(),n=/^\d+$/.test(v)?+v:5;return n>0?n:Infinity}
function lineMax(l){const p=prod(l.id);if(!p)return 0;const k=lkey(l),others=cart.filter(x=>x.id===l.id&&lkey(x)!==k).reduce((s,x)=>s+x.qty,0),byLimit=Math.max(0,qtyLimit()-others);
 if(hasVar(p))return Math.min(vStock(p,l.opt),byLimit);return Math.min(Math.max(0,p.stock-others),byLimit)}
const limitMsg=()=>`Limit ${qtyLimit()} per order for this item`;
/* a cart saved before the limit (or before the shop lowered it) is trimmed to the limit, once settings are known */
function clampCart(){const lim=qtyLimit();if(lim===Infinity||!cart.length)return;const tot={};let cut=false;
 cart.forEach(l=>{const used=tot[l.id]||0,ok=Math.max(0,Math.min(l.qty,lim-used));if(ok<l.qty){l.qty=ok;cut=true}tot[l.id]=used+l.qty});
 if(cut){cart=cart.filter(l=>l.qty>0);setCart(cart);toast(`Some quantities were lowered — limit ${lim} per order for each item`)}}
const lineByKey=k=>cart.find(x=>lkey(x)===k);
/* "Buy now": checkout of a single item without touching the cart */
let buyNow=LS.get("buynow",null);
const isBuyNow=()=>/[?&]buy=1/.test(location.hash)&&!!buyNow&&!!prod(buyNow.id);
function coLines(){return isBuyNow()?[{...buyNow,k:lkey(buyNow),p:prod(buyNow.id)}].filter(l=>l.p&&l.p.active&&optOk(l,l.p)&&(!hasVar(l.p)||varOf(l.p,l.opt))).map(l=>({...l,pr:vPrice(l.p,l.opt),sku:vSku(l.p,l.opt)})):cartLines()}
const coTotal=()=>coLines().reduce((s,l)=>s+l.pr*l.qty,0);
function startBuyNow(id,q,opt){const p=prod(id),sk=vStock(p,opt);if(!p||sk<=0)return toast("No more in stock");Trk.cart(id,q);if((q||1)>qtyLimit())toast(limitMsg());buyNow={id,qty:Math.max(1,Math.min(sk,qtyLimit(),q||1)),...(opt?{opt}:{})};LS.set("buynow",buyNow);closeLayers(true);location.hash="#/checkout?buy=1"}
const lImg=l=>{const i=vImg(l.p,l.opt);return i!=null?l.p.images[i]:img0(l.p)};
function cartTotal(){return cartLines().reduce((s,l)=>s+l.pr*l.qty,0)}
function setCart(c){cart=c;LS.set("cart",cart);badges();addSync()}
/* card cart buttons: white = normal, beige = hover, green with a check = this product is in the cart */
const inCart=id=>cart.some(l=>l.id===id&&l.qty>0);
function addSync(){document.querySelectorAll(".addbtn[data-id]").forEach(b=>{const on=inCart(b.dataset.id);if(on&&!b.classList.contains("in")){b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),400)}b.classList.toggle("in",on);b.setAttribute("aria-label",on?"In cart — add one more":t("addToCart"));b.title=on?"In cart":t("addToCart")})}
function addToCart(id,q=1,opt=null){const p=prod(id);if(!p||p.stock<=0)return;
 if(optList(p).length&&!opt){closeLayers(true);location.hash="#/product/"+id;toast("Please choose "+optList(p).map(o=>o.name.toLowerCase()).join(" and "));return}
 Trk.cart(id,q);
 const nl={id,qty:0,...(opt?{opt}:{})},k=lkey(nl);let l=lineByKey(k);if(!l){l=nl;cart.push(l)}
 const max=lineMax(l),lim=qtyLimit(),inCart=cart.filter(x=>x.id===id).reduce((s,x)=>s+x.qty,0);if(max<=l.qty){if(!l.qty)cart=cart.filter(x=>x!==l);toast(inCart>=lim?"You already have "+lim+" in your cart — "+limitMsg().toLowerCase():max?"You already have all "+max+" in your cart":"No more in stock");return}
 if(l.qty+q>max&&inCart-l.qty+max>=lim)toast(limitMsg());
 l.qty=Math.min(max,l.qty+q);setCart(cart);openCart()}
function optsHtml(p,scope){const L=optList(p);if(!L.length)return"";
 return `<div class="opts" data-scope="${scope}" data-pid="${esc(p.id)}">${L.map((o,i)=>`<fieldset class="optset"><legend>${esc(o.name)}: <b class="optval"></b></legend><div class="optchips">${o.values.map(v=>`<label class="optchip"><input type="radio" name="${scope}-o${i}" value="${esc(v)}" data-oname="${esc(o.name)}" data-act="optpick"><span>${esc(v)}</span></label>`).join("")}</div></fieldset>`).join("")}</div>`}
function readOpts(p,scope){const L=optList(p);if(!L.length)return{ok:true,opt:null};const box=document.querySelector(`.opts[data-scope="${scope}"]`),opt={};
 for(const o of L){const c=box&&[...box.querySelectorAll("input:checked")].find(i=>i.dataset.oname===o.name);if(!c){if(box){box.classList.add("need");const fs=[...box.querySelectorAll(".optset")].find(f=>f.querySelector(`[data-oname="${CSS.escape(o.name)}"]`));fs&&fs.scrollIntoView({block:"center",behavior:"smooth"})}toast("Please choose "+o.name.toLowerCase());return{ok:false}}opt[o.name]=c.value}
 return{ok:true,opt}}

/* variants: chips without stock are struck through; a full choice switches price, stock, SKU and photo */
function optSync(scope){const box=document.querySelector(`.opts[data-scope="${scope}"]`);if(!box)return;const p=prod(box.dataset.pid);if(!p)return;
 const L=optList(p),pick={};box.querySelectorAll("input:checked").forEach(i=>pick[i.dataset.oname]=i.value);
 if(hasVar(p))box.querySelectorAll("input[data-oname]").forEach(i=>{const w={...pick,[i.dataset.oname]:i.value},ok=p.variants.some(v=>Object.keys(w).every(k=>v.o[k]===w[k])&&(+v.stock||0)>0),ch=i.closest(".optchip");ch.classList.toggle("oos",!ok);ch.title=ok?"":t("out")});
 if(!hasVar(p)||!L.every(o=>pick[o.name]!=null))return;
 const pr=vPrice(p,pick),sk=vStock(p,pick),sku=vSku(p,pick),im=vImg(p,pick),disc=p.oldPrice>pr,st=sk<=0?"out":sk<=3?"low":"in"; 
 const root=scope==="qv"?$("#qv"):document;if(!root)return;
 const ph=`<span class="price">${money(pr)}</span>${disc?`<span class="old">${money(p.oldPrice)}</span>`:""}`;
 root.querySelectorAll(scope==="qv"?".pricebox":".buybox .pricebox,.pdmini").forEach(b=>{const btn=b.querySelector(".btn");b.innerHTML=ph;if(btn)b.appendChild(btn)});
 if(scope==="pdp"){const sv=root.querySelector(".pdsave");if(sv)sv.textContent=disc?"You save "+money(p.oldPrice-pr):"";const m=root.querySelector(".pdmeta");if(m){let e=m.querySelector(".pdsku");if(!e){e=[...m.children].find(x=>/^Item /.test(x.textContent))||document.createElement("span");m.appendChild(e)}e.className="pdsku";e.textContent=sku?"Item "+sku:""}}
 else{const e=root.querySelector(".skuline");if(e)e.textContent=sku?"Item # "+sku:""}
 const sEl=root.querySelector(scope==="qv"?".qvi .stock":".buybox .stock");if(sEl){sEl.className="stock "+st;sEl.textContent=st==="out"?t("out"):st==="low"?t("low"):t("inStock")}
 const q=root.querySelector(scope==="qv"?"#qvq":"#pq");if(q){const mx=Math.min(sk,qtyLimit());q.max=Math.max(1,mx);if(+q.value>mx&&mx>0)q.value=mx;q.disabled=sk<=0}
 root.querySelectorAll(scope==="qv"?'[data-act="qvadd"]':'[data-act="addq"]').forEach(b=>{b.disabled=sk<=0;if(!b.dataset.lbl)b.dataset.lbl=b.textContent;b.textContent=sk<=0?t("notAvail"):b.dataset.lbl});
 const bn=root.querySelector('[data-act="buynow"]');if(bn)bn.hidden=sk<=0;
 if(im!=null){const c=root.querySelector(`.car[data-car="${scope}"]`);if(c)carGo(c,im)}
}
/* reviews */
const revsOf=id=>(S.reviews||[]).filter(r=>r.product_id===id);
function rating(id){const R=revsOf(id);return R.length?{avg:R.reduce((s,r)=>s+(+r.rating||0),0)/R.length,n:R.length}:null}
function stars(v,size){const pct=Math.max(0,Math.min(100,v/5*100));return `<span class="stars" role="img" aria-label="${(+v).toFixed(1)} out of 5 stars"${size?` style="font-size:${size}px"`:""}><span class="s-bg" aria-hidden="true">★★★★★</span><span class="s-fg" aria-hidden="true" style="width:${pct}%">★★★★★</span></span>`}
function toggleFav(id){const on=!favs.includes(id);favs=on?[...favs,id]:favs.filter(x=>x!==id);LS.set("favs",favs);badges();favRemote(id,on);document.querySelectorAll(`[data-act="fav"][data-id="${id}"]`).forEach(b=>b.classList.toggle("on",favs.includes(id)))}
function badges(){$("#cartCount").textContent=cart.reduce((s,l)=>s+(prod(l.id)?l.qty:0),0)||"";$("#favCount").textContent=favs.filter(prod).length||""}

/* ===== search (Amazon-style) ===== */
const norm=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const tokens=q=>norm(q).split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean);
const stem=w=>w.length>4&&/(ches|shes|xes|sses)$/.test(w)?w.slice(0,-2):w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w;
function near(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function scoreOf(p,toks){
 const c=catOf(p.cat),name=norm(p.name),cat=norm(c?catLabel(c):""),rest=norm([p.brand,p.short,p.desc,p.sku,...(p.specs||[]).flat()].join(" "));
 const nw=name.split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean),aw=(cat+" "+rest).split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean);
 let s=0;
 for(const t of toks){let b=0;
  const st=stem(t);
  if(nw.some(w=>w.startsWith(t)||stem(w)===st))b=10;else if(name.includes(t))b=7;else if(cat.includes(t))b=6;else if(aw.some(w=>w.startsWith(t)))b=4;
  else if(aw.some(w=>stem(w)===st))b=4;
  else if(t.length>=4&&nw.concat(cat.split(/[^a-z0-9\u0400-\u04ff]+/)).some(w=>w.length>=4&&((st.length>=4&&near(st,stem(w)))||near(t,w)||near(t,w.slice(0,t.length)))))b=2;
  if(!b)return 0;s+=b}
 if(name.startsWith(toks.join(" ")))s+=5;if(p.stock>0)s+=1;if(p.featured)s+=.5;return s}
function searchProducts(q,cat){const toks=tokens(q);if(!toks.length)return[];return visible().filter(p=>inCat(p,cat)).map(p=>[p,scoreOf(p,toks)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function hl(text,toks){let h=esc(text);toks.filter(t=>t.length>1).forEach(t=>{h=h.replace(new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig"),"\u0001$1\u0002")});return h.replace(/\u0001/g,"<mark>").replace(/\u0002/g,"</mark>")}
const shopLink=(q,cat)=>{const n=new URLSearchParams();if(q)n.set("q",q);if(cat)n.set("cat",cat);return"#/shop"+(n.toString()?"?"+n:"")};
const HS={i:-1,items:[]};
const hsIn=()=>$("#hsInput"),hsCat=()=>$("#hsCat"),hsList=()=>$("#hsList");
function hsOpen(html){const l=hsList();l.innerHTML=html;l.hidden=false;hsIn().setAttribute("aria-expanded","true")}
function hsClose(){const l=hsList();if(!l)return;l.hidden=true;l.innerHTML="";HS.i=-1;HS.items=[];hsIn().setAttribute("aria-expanded","false")}
function hsRender(){
 const q=hsIn().value.trim(),cat=hsCat().value;HS.i=-1;HS.items=[];
 const ic='<span class="ic">'+ICON.search+'</span>';
 if(!q){const rec=LS.get("recent",[]);if(!rec.length)return hsClose();
  HS.items=rec.map(r=>shopLink(r,""));
  return hsOpen(`<div class="hs-label"><span>${t("recent")}</span><button type="button" data-act="hsclear">${t("clear")}</button></div>`+rec.map((r,i)=>`<div class="hs-item q" role="option" data-i="${i}">${ic}<span class="tx">${esc(r)}</span><span></span></div>`).join(""))}
 const toks=tokens(q),res=searchProducts(q,cat),top=res.slice(0,6);
 const catIds=[...new Set(res.map(p=>p.cat).filter(Boolean))].filter(id=>id!==cat).slice(0,2);
 let html=`<div class="hs-item q" role="option" data-i="0">${ic}<span class="tx">${t("searchFor")} “<em>${esc(q)}</em>”${cat&&catOf(cat)?` ${t("inCat")} ${esc(catOf(cat).name)}`:""}</span><span></span></div>`;HS.items.push(shopLink(q,cat));
 catIds.forEach(id=>{HS.items.push(shopLink(q,id));html+=`<div class="hs-item q" role="option" data-i="${HS.items.length-1}">${ic}<span class="tx">${esc(q)} <small style="display:inline">${t("inCat")}</small> <em>${esc(catOf(id).name)}</em></span><span></span></div>`});
 if(top.length){html+=`<div class="hs-sep"></div><div class="hs-label"><span>${t("products")}</span></div>`;top.forEach(p=>{HS.items.push("#/product/"+p.id);const c=catOf(p.cat);html+=`<div class="hs-item" role="option" data-i="${HS.items.length-1}"><img src="${esc(img0(p))}" alt=""><span class="tx">${hl(p.name,toks)}<small>${esc(c?c.name:"")}${p.stock<=0?" · "+t("out"):""}</small></span><span class="pr ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span></div>`})}
 else html+=`<div class="hs-empty">${t("noMatch")} “${esc(q)}”</div>`;
 hsOpen(html)}
function hsMove(d){const els=[...hsList().querySelectorAll(".hs-item")];if(!els.length)return;HS.i=(HS.i+d+els.length)%els.length;els.forEach((e,i)=>e.classList.toggle("on",i===HS.i));els[HS.i].scrollIntoView({block:"nearest"})}
function hsGo(href,q){if(q){const r=[q,...LS.get("recent",[]).filter(x=>norm(x)!==norm(q))].slice(0,6);LS.set("recent",r)}hsClose();hsIn().blur();if(location.hash===href)render();else location.hash=href}
function hsSetup(){
 const inp=hsIn(),f=$("#hsearch");
 hsCat().innerHTML=`<option value="">${t("allShort")}</option>`+topCats().map(c=>`<option value="${c.id}">${esc(c.name)}</option>`+subCats(c.id).map(x=>`<option value="${x.id}">\u00a0\u00a0${esc(x.name)}</option>`).join("")).join("");
 hcBuild();
 inp.placeholder=t("searchPh");
 if(f.dataset.ready)return;f.dataset.ready=1;
 inp.addEventListener("input",hsRender);inp.addEventListener("focus",hsRender);
 hsCat().addEventListener("change",()=>{if(inp.value.trim())hsRender()});
 inp.addEventListener("keydown",e=>{if(hsList().hidden&&e.key!=="Enter"){if(e.key==="ArrowDown")hsRender();return}
  if(e.key==="ArrowDown"){e.preventDefault();hsMove(1)}else if(e.key==="ArrowUp"){e.preventDefault();hsMove(-1)}else if(e.key==="Escape"){hsClose()}
  else if(e.key==="Enter"&&HS.i>=0){e.preventDefault();const href=HS.items[HS.i];hsGo(href,href.startsWith("#/shop")?new URLSearchParams(href.split("?")[1]).get("q"):"")}});
 f.addEventListener("submit",e=>{e.preventDefault();const q=inp.value.trim();if(!q&&!hsCat().value)return;hsGo(shopLink(q,hsCat().value),q)});
 hsList().addEventListener("mousedown",e=>{const it=e.target.closest(".hs-item");if(!it)return;e.preventDefault();const href=HS.items[+it.dataset.i];hsGo(href,href.startsWith("#/shop")?new URLSearchParams(href.split("?")[1]).get("q"):"")});
 document.addEventListener("mousedown",e=>{if(!e.target.closest("#hsearch"))hsClose()});
}
/* category list of the search: own menu, because the system one can't show categories and subcategories differently */
function hcBuild(){const m=$("#hcMenu");if(!m)return;const o=(id,n,c)=>`<button type="button" role="option" class="hc-o ${c}" data-hc="${esc(id)}" tabindex="-1">${esc(n)}</button>`;
 m.innerHTML=o("",t("allShort"),"hc-all")+topCats().map(c=>{const L=subCats(c.id);return `<div class="hc-g" role="group" aria-label="${esc(c.name)}">${o(c.id,c.name,"hc-top")}${L.map(x=>o(x.id,x.name,"hc-sub")).join("")}</div>`}).join("");hcLabel()}
function hcLabel(){const b=$("#hcBtn"),c=catOf(hsCat().value),n=c?c.name:t("allShort");if(!b)return;b.firstElementChild.textContent=n;b.setAttribute("aria-label","Search in category: "+n);
 document.querySelectorAll("#hcMenu .hc-o").forEach(x=>x.setAttribute("aria-selected",x.dataset.hc===(c?c.id:"")))}
function hcClose(focus){const m=$("#hcMenu");if(!m||m.hidden)return;m.hidden=true;$("#hcBtn").setAttribute("aria-expanded","false");if(focus)$("#hcBtn").focus()}
function hcOpen(){const m=$("#hcMenu");hsClose();hcLabel();m.hidden=false;m.scrollTop=0;$("#hcBtn").setAttribute("aria-expanded","true");const x=m.querySelector('[aria-selected="true"]')||m.firstElementChild;x.focus({preventScroll:true});x.scrollIntoView({block:"nearest"})}
function hcPick(id){hsCat().value=id;hcLabel();hcClose();hsIn().focus();hsCat().dispatchEvent(new Event("change"))}
document.addEventListener("click",e=>{if(e.target.closest("#hcBtn")){if($("#hcMenu").hidden)hcOpen();else hcClose(true);return}const o=e.target.closest(".hc-o");if(o)return hcPick(o.dataset.hc);if(!e.target.closest("#hcMenu"))hcClose()});
document.addEventListener("keydown",e=>{const m=$("#hcMenu");if(e.target.id==="hcBtn"&&m.hidden&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();return hcOpen()}
 if(!m||m.hidden)return;if(e.key==="Escape"){e.preventDefault();return hcClose(true)}if(e.key==="Tab")return hcClose();
 const L=[...m.querySelectorAll(".hc-o")],i=L.indexOf(document.activeElement);let n=-1;
 if(e.key==="ArrowDown")n=Math.min(L.length-1,i+1);else if(e.key==="ArrowUp")n=Math.max(0,i-1);else if(e.key==="Home")n=0;else if(e.key==="End")n=L.length-1;
 else if(e.key.length===1&&/\S/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&i>=0){const k=e.key.toLowerCase();n=L.findIndex((x,j)=>j>i&&x.textContent.toLowerCase().startsWith(k));if(n<0)n=L.findIndex(x=>x.textContent.toLowerCase().startsWith(k))}
 if(n>=0){e.preventDefault();L[n].focus()}});
function hsSync(path,q){if(path==="/shop"){hsIn().value=q.get("q")||"";hsCat().value=q.get("cat")||""}else if(path==="/"){hsIn().value="";hsCat().value=""};hcLabel();hcClose()}

/* ===== home: «Shop by category» mosaic. Lays out any number of categories without a lonely tile:
   5, 7, 9–11 → a big first tile + 4 or 6 small ones (+ one stretched row); otherwise rows (≤4 → one row, 6 → 3+3, else rows of 4);
   an incomplete last row stretches to full width. Phone: big tile full width, then 2 per row, odd last tile full width. ===== */
/* filters and footer show only categories with something inside (the menu, the search list and the home tiles show all): active products or an open made-to-order page (paintings, weaving) */
const artOfCat=id=>Object.keys(ART_K).find(k=>ART_K[k].cat===id&&Paint.on(k));
const catOpen=c=>visible().some(p=>inCat(p,c.id))||!!artOfCat(c.id)||subCats(c.id).some(x=>artOfCat(x.id));
const openCats=()=>{const L=topCats().filter(catOpen);return L.length?L:topCats()};
const openSubs=id=>subCats(id).filter(catOpen);
function catMosaic(L){const n=L.length;if(!n)return"";
 const tile=(c,cls)=>`<a class="ctile ${cls||""}" href="#/shop?cat=${c.id}"><img src="${esc(catImg(c))}" alt="" loading="lazy"><span class="ctname">${esc(c.name)}</span></a>`;
 const big=[5,7,9,10,11].includes(n),k=n===5?4:6;let html="",rest=L,idx=0;
 const oddLast=i=>{const small=big?n-1:n;return small%2===1&&i===n-1?"wide-m":""};
 if(big){html+=`<div class="cm-top cm-k${k}">${tile(L[0],"big")}<div class="cm-small">${L.slice(1,1+k).map((c,j)=>tile(c,oddLast(1+j))).join("")}</div></div>`;rest=L.slice(1+k);idx=1+k}
 /* balanced rows of up to 4: 6 → 3+3, 13 → 4+3+3+3 — never a row with a single tile */
 const m=rest.length,r=Math.ceil(m/4),sizes=Array.from({length:r},(_,i)=>Math.floor(m/r)+(i<m%r?1:0));let i=0;
 sizes.forEach(sz=>{html+=`<div class="cm-row">${rest.slice(i,i+sz).map((c,j)=>tile(c,oddLast(idx+i+j))).join("")}</div>`;i+=sz});
 return `<div class="catmosaic">${html}</div>`}
/* ===== category photos: gentle zoom — on hover (mouse) and once when the card scrolls into view (touch screens) ===== */
let catIO=null;
function catZoom(){const L=document.querySelectorAll(".cat:not(.zin),.ctile:not(.zin)");if(!L.length)return;
 if(!("IntersectionObserver" in window)||!matchMedia("(hover:none)").matches)return;
 catIO=catIO||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("zin");catIO.unobserve(e.target)}}),{threshold:.55});
 L.forEach(c=>catIO.observe(c))}
/* ===== home: perks row under the banner — compact link cards with line icons (support opens the chat) ===== */
const PERK_SVG=Object.fromEntries(Object.entries({
 truck:'<path d="M3 6.5h10.5v10H3z"/><path d="M13.5 10H18l3 3.2v3.3h-7.5"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17.2" cy="17.6" r="1.9"/>',
 shield:'<path d="M12 3l7.5 3v5.6c0 4.4-3.2 7.8-7.5 9.4-4.3-1.6-7.5-5-7.5-9.4V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
 box:'<path d="M20 11.5V7.8L12 3.2 4 7.8v8.8l8 4.6 1.5-.9"/><path d="m4 7.8 8 4.6 8-4.6M12 12.4v8.8M8 5.5l8 4.6"/><path d="m16 18 2 2 3.5-3.5"/>',
 care:'<path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><path d="M4 14.5h2a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 6 20.5a2 2 0 0 1-2-2zM20 14.5h-2a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5 2 2 0 0 0 2-2z"/>'
}).map(([k,d])=>[k,`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`]));
const PERKS=[["truck","perk1","#/delivery"],["shield","perk2","#/delivery"],["box","perk3","#/returns"],["care","perk4",""]];
/* ===== checkout: payment method placeholders (Apple Pay, Google Pay, card) — inactive until online payments are switched on.
   The card fields are disabled and have no name: nothing is collected or sent. The order is placed with the payment-link method. ===== */
function payStub(method){const soon='<span class="paysoon">Coming soon</span>';
 return `<input type="hidden" name="payment" value="${esc(method)}">
 <div class="paystub" aria-disabled="true">
  <div class="paywallets"><button type="button" class="paywallet apple" disabled aria-label="Apple Pay (coming soon)">${PAY_SVG.applepay}${soon}</button><button type="button" class="paywallet google" disabled aria-label="Google Pay (coming soon)">${PAY_SVG.googlepay}${soon}</button></div>
  <div class="payor"><span>or pay with card</span></div>
  <div class="paycardwrap">${soon}<fieldset class="paycard" disabled><legend class="sr-only">Card details (coming soon)</legend>
   <div class="paycardrow"><input class="field" placeholder="1234 1234 1234 1234" autocomplete="off" aria-label="Card number" inputmode="none"><span class="paycardbrands">${PAY_SVG.visa}${PAY_SVG.mastercard}</span></div>
   <div class="paycardrow2"><input class="field" placeholder="MM / YY" autocomplete="off" aria-label="Expiry date" inputmode="none"><input class="field" placeholder="CVC" autocomplete="off" aria-label="CVC" inputmode="none"></div>
  </fieldset></div>
 </div>
 <div class="paynow"><div><b>For now: we’ll email you a secure payment link</b><br><span class="small muted">Place your order and we’ll send a link to pay by card within a few hours. Apple Pay, Google Pay and card checkout here are coming soon.</span></div></div>`}
/* ===== footer: payment method badges (drawn in code, no external images): Mastercard, Visa, PayPal, Apple Pay, Google Pay ===== */
const PAY_SVG={
 visa:`<svg viewBox="0 0 38 24" role="img" aria-label="Visa"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="16.2" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="900" font-style="italic" fill="#1a1f71" letter-spacing=".3">VISA</text></svg>`,
 mastercard:`<svg viewBox="0 0 38 24" role="img" aria-label="Mastercard"><rect width="38" height="24" rx="4" fill="#fff"/><circle cx="15.5" cy="12" r="6.6" fill="#eb001b"/><circle cx="22.5" cy="12" r="6.6" fill="#f79e1b"/><path d="M19 6.4a6.6 6.6 0 0 1 0 11.2 6.6 6.6 0 0 1 0-11.2z" fill="#ff5f00"/></svg>`,
 amex:`<svg viewBox="0 0 38 24" role="img" aria-label="American Express"><rect width="38" height="24" rx="4" fill="#1f72cd"/><text x="19" y="15.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8.6" font-weight="900" fill="#fff" letter-spacing=".4">AMEX</text></svg>`,
 discover:`<svg viewBox="0 0 38 24" role="img" aria-label="Discover"><rect width="38" height="24" rx="4" fill="#fff"/><text x="4" y="14.6" font-family="Arial,Helvetica,sans-serif" font-size="6.4" font-weight="800" fill="#231f20">DISC</text><circle cx="24.3" cy="12.4" r="3.3" fill="#f48120"/><text x="28" y="14.6" font-family="Arial,Helvetica,sans-serif" font-size="6.4" font-weight="800" fill="#231f20">VER</text></svg>`,
 applepay:`<svg viewBox="0 0 38 24" role="img" aria-label="Apple Pay"><rect width="38" height="24" rx="4" fill="#000"/><path fill="#fff" d="M11.1 8.4c.4-.5.7-1.2.6-1.9-.6 0-1.3.4-1.8.9-.4.4-.7 1.1-.6 1.8.7.1 1.4-.3 1.8-.8zm.6 1c-1 0-1.8.6-2.3.6s-1.2-.5-2-.5c-1 0-2 .6-2.5 1.5-1.1 1.9-.3 4.6.8 6.1.5.7 1.1 1.5 1.9 1.5.8 0 1-.5 2-.5s1.2.5 2 .5 1.3-.7 1.8-1.5c.6-.8.8-1.6.8-1.7 0 0-1.6-.6-1.6-2.4 0-1.5 1.2-2.2 1.3-2.3-.7-1-1.8-1.1-2.2-1.1z"/><text x="16" y="16.3" font-family="-apple-system,Helvetica,Arial,sans-serif" font-size="9.6" font-weight="600" fill="#fff">Pay</text></svg>`,
 googlepay:`<svg viewBox="0 0 38 24" role="img" aria-label="Google Pay"><rect width="38" height="24" rx="4" fill="#fff"/><path d="M13.6 12.2c0-.4 0-.8-.1-1.1H9v2.1h2.6c-.1.6-.5 1.1-1 1.5v1.2h1.6c.9-.9 1.4-2.2 1.4-3.7z" fill="#4285f4"/><path d="M9 16.8c1.3 0 2.4-.4 3.2-1.2l-1.6-1.2c-.4.3-1 .5-1.6.5-1.3 0-2.3-.8-2.7-2H4.7v1.3c.8 1.6 2.4 2.6 4.3 2.6z" fill="#34a853"/><path d="M6.3 12.9c-.2-.6-.2-1.2 0-1.8V9.8H4.7a4.8 4.8 0 0 0 0 4.4l1.6-1.3z" fill="#fbbc04"/><path d="M9 9.1c.7 0 1.3.2 1.8.7l1.4-1.4A4.8 4.8 0 0 0 4.7 9.8l1.6 1.3c.4-1.2 1.4-2 2.7-2z" fill="#ea4335"/><text x="16" y="15.8" font-family="Arial,Helvetica,sans-serif" font-size="8.8" font-weight="600" fill="#5f6368">Pay</text></svg>`,
 paypal:`<svg viewBox="0 0 38 24" role="img" aria-label="PayPal"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="15.4" text-anchor="middle" font-family="Verdana,Arial,Helvetica,sans-serif" font-size="8.4" font-weight="700" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text></svg>`,
 bank:`<svg viewBox="0 0 38 24" role="img" aria-label="Bank transfer"><rect width="38" height="24" rx="4" fill="#fff"/><path d="M19 4.6 11.2 8.4v1.3h15.6V8.4z M12.6 10.8h1.8v5.6h-1.8z m3.5 0h1.8v5.6h-1.8z m3.9 0h1.8v5.6H20z m3.5 0h1.8v5.6h-1.8z M11.2 17.4h15.6v1.8H11.2z" fill="#385a46"/></svg>`};
function payIcons(){return `<span class="payicons" aria-label="Accepted payment methods">${["mastercard","visa","paypal","applepay","googlepay"].map(k=>`<span class="payic">${PAY_SVG[k]}</span>`).join("")}</span>`}
/* «Frequently bought together» (Seller Central → Маркетинг): products bought in the same orders, then similar ones from the category */
const FBT={data:null,async load(){if(this.data)return this.data;try{const{data,error}=await sb.rpc("fbt_pairs");this.data=!error&&data&&typeof data==="object"?data:{}}catch(e){this.data={}}return this.data}};
async function fbtFill(id){const box=$("#fbt"),cfg=mktCfg().fbt,p=prod(id);if(!box||!cfg.on||!p||p.stock<=0)return;
 const ok=x=>x&&x.active&&x.id!==p.id&&x.stock>0&&!leadOf(x),co=(((sb?await FBT.load():{})||{})[id]||[]).map(prod).filter(ok),c=catOf(p.cat),par=c&&catParent(c),rk=x=>(x.featured?2:0)+((rating(x.id)||{}).avg||0)/5;
 const sim=visible().filter(x=>ok(x)&&x.cat===p.cat).sort((a,b)=>rk(b)-rk(a)).concat(visible().filter(x=>ok(x)&&par&&catParent(catOf(x.cat))===par&&x.cat!==p.cat).sort((a,b)=>rk(b)-rk(a)));
 /* carousel of products that go with this one: each card has its own add-to-cart, nothing is summed */
 const L=[...new Set([...co,...sim])].slice(0,+cfg.max>=4?Math.min(12,+cfg.max):12);if(!L.length||!$("#fbt"))return;
 box.innerHTML=`<div class="fbthead"><h2 id="fbtH">Frequently bought together</h2>${L.length>2?`<div class="fbtnav"><button type="button" class="iconbtn" data-fbtgo="-1" aria-label="Previous products">‹</button><button type="button" class="iconbtn" data-fbtgo="1" aria-label="Next products">›</button></div>`:""}</div>
 <div class="fbtrail" id="fbtRail" tabindex="0" aria-label="Products that go well with ${esc(p.name)}">${L.map(card).join("")}</div>`;
 box.hidden=false;fbtNav()}
function fbtNav(){const r=$("#fbtRail");if(!r)return;const a=r.scrollLeft<=4,b=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;document.querySelectorAll("[data-fbtgo]").forEach(x=>{x.disabled=x.dataset.fbtgo==="-1"?a:b});if(a&&b)document.querySelectorAll(".fbtnav").forEach(n=>n.hidden=true)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-fbtgo]");if(!b)return;const r=$("#fbtRail");if(r)r.scrollBy({left:(+b.dataset.fbtgo)*r.clientWidth*.9,behavior:"smooth"})});
document.addEventListener("scroll",e=>{if(e.target&&e.target.id==="fbtRail")fbtNav()},true);
function fbtTotal(){const box=$("#fbt");if(!box)return;const ids=[...box.querySelectorAll("[data-fbt]:checked")].map(i=>i.dataset.fbt),tot=ids.reduce((s,id,i)=>{const x=prod(id);if(!x)return s;if(i===0&&hasVar(x)){const r=document.querySelector('.opts[data-scope="pdp"]'),pk={};r&&r.querySelectorAll("input:checked").forEach(c=>pk[c.dataset.oname]=c.value);return s+vPrice(x,pk)}return s+(+x.price||0)},0);
 box.querySelectorAll("[data-fimg]").forEach(i=>i.classList.toggle("off",!ids.includes(i.dataset.fimg)));$("#fbtTot").textContent=money(tot);const b=$("#fbtBtn");b.textContent=ids.length===1?"Add to cart":ids.length===box.querySelectorAll("[data-fbt]").length?`Add all ${ids.length} to cart`:`Add ${ids.length} items to cart`}
function fbtAdd(){const box=$("#fbt");if(!box)return;const ids=[...box.querySelectorAll("[data-fbt]:checked")].map(i=>i.dataset.fbt),main=prod(ids[0]);if(!main)return;
 const r=readOpts(main,"pdp");if(!r.ok)return;addToCart(main.id,1,r.opt);ids.slice(1).forEach(id=>addToCart(id,1,null))}
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.fbt!=null)fbtTotal()});
/* holiday shipping banner (Seller Central → Маркетинг) */
function holBar(){const b=$("#holbar");if(!b)return;const m=holidayMsg(mktCfg().holiday,shipCfg().expOn);b.hidden=!m;if(!m)return;b.className="holbar "+m.kind;
 b.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zm0 0c1.5-3 5-3.5 5-1.5S14 8 12 8z"/></svg><span>${esc(m.text)}</span>${m.kind!=="after"?`<a href="#/delivery">Shipping details</a>`:""}`}
/* ===== chrome ===== */
function chrome(){
 try{clampCart()}catch(e){}
 const st=S.settings;document.title=st.name+(st.tagline?" — "+st.tagline:"");
 $("#promo").textContent=st.promo||"";holBar();try{Px.late()}catch(e){}{const db=$("#devbar");if(db){db.hidden=!devOn();db.innerHTML=devOn()?`<span aria-hidden="true">🚧</span> <b>Coming soon.</b> ${esc(DEV_MSG)}`:""}}$("#brandName").textContent=st.name;$("#brandTag").textContent=st.tagline||"";
 $("#nav").innerHTML=[["#/",t("home")],["#/shop","All products"]].map(([h,l])=>`<a href="${h}"${h==="#/"?' class="navhome"':""}>${esc(l)}</a>`).join("")+topCats().map(c=>{const subs=subCats(c.id);if(!subs.length)return `<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`;
  return `<div class="navitem"><a href="#/shop?cat=${c.id}" class="navpar" aria-haspopup="true">${esc(c.name)}<span class="navcaret" aria-hidden="true"></span></a><button type="button" class="navexp" data-act="navexp" aria-expanded="false" aria-label="${esc(c.name)}: subcategories"></button>
  <div class="navsubs"><a href="#/shop?cat=${c.id}" class="navall">All ${esc(c.name)}</a>${subs.map(x=>`<a href="#/shop?cat=${x.id}${inPar(x,c.id)?"&in="+c.id:""}">${esc(x.name)}</a>`).join("")}</div></div>`}).join("")+`<a href="#/account" class="navacct" id="navAcct">${user?"My account":"Sign in / Register"}</a>`;navFit();
 $("#mcats").innerHTML=`<a href="#/shop" class="mcall">All</a>`+topCats().map(c=>`<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`).join("");
 const c=S.settings;
 const logo=($(".brand .logo")||{}).outerHTML||"";
 $("#footer").innerHTML=`<div class="shell foot"><div><a class="footlogo" href="#/">${logo}<span>${esc(c.name)}</span></a><p class="foottag">${esc(c.tagline)}</p>${c.hours?`<p class="foothours"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${esc(c.hours)}</p>`:""}</div>
 <div><h4>${t("shop")}</h4><a href="#/shop">${t("allCats")}</a>${openCats().slice(0,6).map(x=>`<a href="#/shop?cat=${x.id}">${esc(x.name)}</a>`).join("")}</div>
 <div><h4>${t("contacts")}</h4>${c.address?`<p class="footaddr">${esc(c.address).replace(/\n/g,"<br>")}</p>`:""}${c.phone?`<a href="tel:${esc(c.phone.replace(/[^+\d]/g,""))}">${esc(c.phone)}</a>`:""}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:""}${c.telegram?`<a href="https://t.me/${esc(c.telegram.replace(/^@/,""))}" target="_blank" rel="noopener">Telegram</a>`:""}<a href="#/contacts">Contact us</a>${(()=>{const L=SOC.map(([k,n])=>[n,socialUrl(k,c[k])]).filter(x=>x[1]);return L.length?`<div class="footsoc" aria-label="Follow us">${L.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("")}</div>`:""})()}</div>
 <div><h4>Help</h4><a href="#/faq">FAQ</a><a href="#/track">Track your order</a><a href="#/delivery">${t("delivery")}</a><a href="#/returns">Returns &amp; refunds</a><a href="#/privacy">Privacy policy</a><a href="#/terms">Terms of service</a><a href="#/about">Our story</a></div></div>
 <div class="shell copy"><span>© ${new Date().getFullYear()} ${esc(c.name)}. ${t("rights")}.</span>${payIcons()}</div>`;
 hsSetup();badges();acctBadge();
}
/* desktop menu: one row; categories that don't fit go under «More» (with their subcategories). Phones show the full list. */
function navFit(){const N=$("#nav");if(!N)return;const old=N.querySelector(".navmore");if(old)old.remove();[...N.children].forEach(e=>e.classList.remove("navhid"));if(innerWidth<=860)return;
 const fits=()=>N.scrollWidth<=N.clientWidth+1;if(fits())return;
 const items=[...N.children].filter(e=>!e.classList.contains("navacct")).slice(2),more=document.createElement("div");more.className="navitem navmore";
 more.innerHTML=`<button type="button" class="navpar navmorebtn" aria-haspopup="true">More<span class="navcaret" aria-hidden="true"></span></button><div class="navsubs"></div>`;N.insertBefore(more,N.querySelector(".navacct"));
 const hid=[];while(items.length&&!fits()){const e=items.pop();e.classList.add("navhid");hid.unshift(e)}
 more.querySelector(".navsubs").innerHTML=hid.map(e=>{const a=e.matches("a")?e:e.querySelector(".navpar");return `<a href="${esc(a.getAttribute("href"))}" class="navcat">${esc(a.textContent)}</a>`+[...e.querySelectorAll(".navsubs a:not(.navall)")].map(s=>`<a href="${esc(s.getAttribute("href"))}" class="navsub2">${esc(s.textContent)}</a>`).join("")}).join("");
 navMoreOn()}
function navMoreOn(){const m=document.querySelector("#nav .navmore");if(m)m.querySelector(".navmorebtn").classList.toggle("active",!!document.querySelector("#nav .navhid.active,#nav .navhid .active"))}
let navW=0;addEventListener("resize",()=>{if(innerWidth===navW)return;navW=innerWidth;cancelAnimationFrame(navFit.t);navFit.t=requestAnimationFrame(()=>{NavDrop.hide(0);navFit()})});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>navFit());
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".navmorebtn");if(b)NavDrop.show(b.closest(".navitem"))});
function markNav(path){const full=(location.hash.slice(1)||"/"),qp=new URLSearchParams(full.split("?")[1]||""),cat=qp.get("cat"),cc=catOf(cat),ctx=cc&&(cc.also||[]).includes(qp.get("in"))?qp.get("in"):(cc||{}).parent;document.querySelectorAll("#nav a").forEach(a=>{const h=a.getAttribute("href").slice(1);const hc=h.includes("?cat=")?new URLSearchParams(h.split("?")[1]).get("cat"):"";const on=h==="/"?path==="/":hc?path==="/shop"&&(hc===cat||a.classList.contains("navpar")&&!!cat&&ctx===hc):h==="/shop"?path==="/shop"&&!cat:path.startsWith(h);a.classList.toggle("active",on)});navMoreOn();$("#nav").classList.remove("open");NavDrop.hide(0);mcatsOn(path,cat,ctx)}
function mcatsOn(path,cat,ctx){const B=$("#mcats");if(!B)return;let act=null;B.querySelectorAll("a").forEach(a=>{const hc=new URLSearchParams((a.getAttribute("href").split("?")[1])||"").get("cat");const on=path==="/shop"&&(hc?hc===cat||hc===ctx:!cat);a.classList.toggle("active",on);if(on)act=a});if(act)B.scrollTo({left:Math.max(0,act.offsetLeft-B.clientWidth/2+act.offsetWidth/2),behavior:"smooth"});const M=$("#mnav");if(M&&M.classList.contains("open"))closeLayers(true)}

/* ===== header: subcategory dropdown (desktop). The list is copied from .navsubs into one floating box ===== */
const NavDrop={el:null,t:null,cur:null,
 box(){if(this.el)return this.el;const d=this.el=document.createElement("div");d.className="navdrop";d.setAttribute("role","menu");document.body.appendChild(d);
  d.addEventListener("mouseenter",()=>clearTimeout(this.t));d.addEventListener("mouseleave",()=>this.hide(180));d.addEventListener("click",e=>{if(e.target.closest("a"))this.hide(0)});
  d.addEventListener("focusout",e=>{if(!d.contains(e.relatedTarget)&&!(this.cur&&this.cur.contains(e.relatedTarget)))this.hide(0)});return d},
 show(it){if(matchMedia("(max-width:860px)").matches||!it)return;clearTimeout(this.t);const d=this.box();
  if(this.cur!==it||!d.classList.contains("on")){d.innerHTML=it.querySelector(".navsubs").innerHTML;this.cur=it;
   const cat=new URLSearchParams((location.hash.split("?")[1])||"").get("cat");d.querySelectorAll("a").forEach(a=>a.classList.toggle("active",!a.classList.contains("navall")&&new URLSearchParams(a.getAttribute("href").split("?")[1]||"").get("cat")===cat))}
  d.classList.add("on");it.classList.add("hover");const r=it.getBoundingClientRect(),bar=it.closest(".navbar")||it,b=bar.getBoundingClientRect().bottom;
  d.style.top=Math.round(b)+"px";d.style.left=Math.round(Math.max(8,Math.min(r.left-14,innerWidth-d.offsetWidth-8)))+"px"},
 hide(ms){clearTimeout(this.t);this.t=setTimeout(()=>{if(this.el)this.el.classList.remove("on");if(this.cur)this.cur.classList.remove("hover")},ms)}};
document.addEventListener("mouseover",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it)NavDrop.show(it)});
document.addEventListener("mouseout",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it&&!it.contains(e.relatedTarget)&&!(NavDrop.el&&NavDrop.el.contains(e.relatedTarget)))NavDrop.hide(180)});
document.addEventListener("focusin",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it&&e.target.classList.contains("navpar"))NavDrop.show(it);else if(!(NavDrop.el&&NavDrop.el.contains(e.target)))NavDrop.hide(0)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&NavDrop.el&&NavDrop.el.classList.contains("on")){const it=NavDrop.cur;NavDrop.hide(0);it&&it.querySelector(".navpar").focus()}
 else if(e.key==="ArrowDown"&&e.target.classList&&e.target.classList.contains("navpar")&&NavDrop.el&&NavDrop.el.classList.contains("on")){e.preventDefault();const a=NavDrop.el.querySelector("a");a&&a.focus()}});
addEventListener("scroll",()=>{if(NavDrop.el&&NavDrop.el.classList.contains("on"))NavDrop.hide(0)},{passive:true});
addEventListener("resize",()=>NavDrop.hide(0));

/* product page: hovering a thumbnail shows that photo (like Amazon) */
document.addEventListener("mouseover",e=>{const b=e.target.closest&&e.target.closest('.pdp .thumbs [data-act="cargo"]');if(!b||!matchMedia("(hover:hover)").matches)return;const c=document.querySelector(`[data-car="${b.dataset.car}"].car`);if(c&&carIdx(c)!==+b.dataset.i)carGo(c,+b.dataset.i,true)});
/* ===== product page: Amazon-style zoom (desktop). A lens follows the mouse over the photo and a large window beside it
   shows that area magnified. Touch screens keep tap-to-open full screen. ===== */
const PZoom={Z:2.3,lens:null,pane:null,img:null,
 ok(){return matchMedia("(hover:hover) and (pointer:fine) and (min-width:900px)").matches},
 start(img){const pdp=img.closest(".pdp"),car=img.closest(".car");if(!pdp||!car)return false;this.img=img;
  if(!this.lens){this.lens=document.createElement("div");this.lens.className="zlens";this.pane=document.createElement("div");this.pane.className="zpane";this.pane.setAttribute("aria-hidden","true")}
  car.appendChild(this.lens);pdp.appendChild(this.pane);
  const ir=img.getBoundingClientRect(),pr=pdp.getBoundingClientRect(),gr=img.closest(".gallery").getBoundingClientRect(),left=gr.right-pr.left+20,/* the zoom window may cover the buy box (like Amazon) — bigger view */w=Math.min(pr.right-pr.left-left,ir.width*1.45),h=Math.min(ir.height*1.45,w*ir.height/ir.width,innerHeight-Math.max(ir.top,90)-16);
  if(w<240)return false;
  Object.assign(this.pane.style,{left:left+"px",top:(ir.top-pr.top)+"px",width:w+"px",height:h+"px",backgroundImage:`url("${String(img.currentSrc||img.src).replace(/"/g,"%22")}")`,backgroundSize:`${ir.width*this.Z}px ${ir.height*this.Z}px`});
  Object.assign(this.lens.style,{width:Math.min(ir.width,w/this.Z)+"px",height:Math.min(ir.height,h/this.Z)+"px"});
  this.lens.classList.add("on");this.pane.classList.add("on");return true},
 move(e){const img=this.img;if(!img)return;const ir=img.getBoundingClientRect(),cr=img.closest(".car").getBoundingClientRect(),lw=this.lens.offsetWidth,lh=this.lens.offsetHeight;
  const x=Math.max(0,Math.min(ir.width-lw,e.clientX-ir.left-lw/2)),y=Math.max(0,Math.min(ir.height-lh,e.clientY-ir.top-lh/2));
  this.lens.style.left=(ir.left-cr.left+x)+"px";this.lens.style.top=(ir.top-cr.top+y)+"px";this.pane.style.backgroundPosition=`-${x*this.Z}px -${y*this.Z}px`},
 stop(){this.img=null;if(this.lens)this.lens.classList.remove("on");if(this.pane)this.pane.classList.remove("on")}};
document.addEventListener("mousemove",e=>{const img=e.target.closest&&e.target.closest(".pdp .carslide img");
 if(!img){if(PZoom.img)PZoom.stop();return}if(!PZoom.ok())return;if(PZoom.img!==img&&!PZoom.start(img))return;PZoom.move(e)});
document.addEventListener("mouseleave",()=>PZoom.stop());addEventListener("scroll",()=>PZoom.img&&PZoom.stop(),{passive:true});addEventListener("hashchange",()=>PZoom.stop());
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest('[data-act="carmove"],[data-act="cargo"],[data-act="lbopen"]'))PZoom.stop()},true);

/* ===== product card: large hover preview (desktop). Rest the mouse on a card photo ~0.7 s → a big photo with the product's
   photos pops up beside the card. Moving the mouse across the card photo flips through the photos. The preview never takes
   clicks (pointer-events: none) and closes as soon as the mouse leaves the photo, so it can't cover another card's buttons. ===== */
const CardPrev={el:null,t:null,cur:null,imgs:[],
 ok(){return matchMedia("(hover:hover) and (pointer:fine) and (min-width:900px)").matches&&!document.querySelector(".modal.open,.drawer.open")},
 box(){if(this.el)return this.el;const d=this.el=document.createElement("div");d.className="cprev";d.setAttribute("aria-hidden","true");document.body.appendChild(d);return d},
 show(card){const a=card.querySelector("a.ph"),id=(a&&a.getAttribute("href")||"").split("/").pop(),p=prod(decodeURIComponent(id));if(!p||!this.ok())return;
  const imgs=this.imgs=(p.images&&p.images.length?p.images:[img0(p)]).slice(0,6),d=this.box(),r=rating(p.id);this.cur=card;
  d.innerHTML=`<div class="cpimg"><img class="cpmain" src="${esc(imgs[0])}" alt=""></div>
   ${imgs.length>1?`<div class="cpthumbs">${imgs.map((u,i)=>`<img class="cpthumb ${i?"":"on"}" src="${esc(u)}" alt="">`).join("")}</div><div class="cphint">Move across the photo to see all ${imgs.length}</div>`:""}
   <div class="cpinfo"><b>${esc(p.name)}</b><span><span class="price ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span>${p.oldPrice>p.price?` <span class="old">${money(p.oldPrice)}</span>`:""}${r?` · ★ ${r.avg.toFixed(1)} (${r.n})`:""}</span></div>`;
  d.classList.add("on");const R=card.getBoundingClientRect(),W=d.offsetWidth,H=d.offsetHeight,gap=14;
  let left=R.right+gap;if(left+W>innerWidth-8)left=R.left-gap-W;if(left<8){d.classList.remove("on");this.cur=null;return}
  const hb=Math.max(0,(document.querySelector(".header")||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom)+8,top=Math.max(hb,Math.min(innerHeight-H-8,R.top+R.height/2-H/2));
  d.style.left=Math.round(left)+"px";d.style.top=Math.round(top)+"px"},
 pick(e,ph){if(!this.el||!this.el.classList.contains("on")||this.imgs.length<2)return;const r=ph.getBoundingClientRect(),i=Math.max(0,Math.min(this.imgs.length-1,Math.floor((e.clientX-r.left)/r.width*this.imgs.length)));
  const m=this.el.querySelector(".cpmain");if(m&&m.dataset.i!==String(i)){m.src=this.imgs[i];m.dataset.i=i;this.el.querySelectorAll(".cpthumb").forEach((x,k)=>x.classList.toggle("on",k===i))}},
 hide(){clearTimeout(this.t);if(this.el)this.el.classList.remove("on");this.cur=null}};
document.addEventListener("mouseover",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(!ph)return;const card=ph.closest(".card");
 if(CardPrev.cur===card)return;CardPrev.hide();CardPrev.t=setTimeout(()=>CardPrev.show(card),700)});
document.addEventListener("mousemove",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(ph&&CardPrev.cur===ph.closest(".card"))CardPrev.pick(e,ph)});
document.addEventListener("mouseout",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(!ph||ph.contains(e.relatedTarget))return;CardPrev.hide()});
addEventListener("scroll",()=>CardPrev.hide(),{passive:true});addEventListener("hashchange",()=>CardPrev.hide());
document.addEventListener("click",()=>CardPrev.hide(),true);

/* ===== layers: mini cart, quick view, filter drawer ===== */
let lastFocus=null;
function openLayer(id){closeLayers(true);lastFocus=document.activeElement;const el=$("#"+id);el.classList.add(id==="qv"?"show":"open");$("#overlay").classList.add("show");document.body.classList.add("locked");setTimeout(()=>{const f=el.querySelector("[data-autofocus]")||el.querySelector("button,a,input");f&&f.focus({preventScroll:true})},60)}
function closeLayers(silent){["cartDrawer","filters","mnav"].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove("open")});const q=$("#qv");q&&q.classList.remove("show");$("#overlay").classList.remove("show");document.body.classList.remove("locked");if(!silent&&lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}}
function renderMini(){
 const L=cartLines(),tot=cartTotal(),n=L.reduce((s,l)=>s+l.qty,0);
 $("#cartDrawer").innerHTML=`<div class="dhead"><h3>${t("yourCart")} <span class="muted">(${n})</span></h3><button class="iconbtn" data-act="closeall" aria-label="${t("close")}" data-autofocus>${X}</button></div>
 ${L.length?`<div class="dbody">
 ${L.map(l=>`<div class="mline"><a href="#/product/${l.p.id}"><img src="${esc(lImg(l))}" alt=""></a><div class="mi"><a href="#/product/${l.p.id}" class="mn">${esc(l.p.name)}</a>${l.opt?`<span class="optline">${esc(optStr(l.opt,l.p))}</span>`:""}${l.sku?`<span class="optline">Item # ${esc(l.sku)}</span>`:""}<span class="muted small">${money(l.pr)}</span>
 <div class="mrow"><div class="qty sm"><button data-act="mq" data-d="-1" data-k="${esc(l.k)}" aria-label="−">−</button><span>${l.qty}</span><button data-act="mq" data-d="1" data-k="${esc(l.k)}" aria-label="+" ${l.qty>=lineMax(l)?"disabled":""}>+</button></div><button class="linkbtn" data-act="mrm" data-k="${esc(l.k)}">${t("remove")}</button></div></div><b class="mt">${money(l.pr*l.qty)}</b></div>`).join("")}</div>
 <div class="dfoot"><div class="row total" style="margin:0 0 4px;border:0;padding-top:0"><span>${t("subtotal")}</span><span>${money(tot)}</span></div><p class="muted small" style="margin:0 0 14px">${t("shipping")}: ${money(shipCost(tot,false,cartLines()))} · tax calculated at checkout</p>
 <a class="btn primary block" href="#/checkout">${t("checkout")} →</a><a class="btn block" style="margin-top:8px" href="#/cart">${t("viewCart")}</a></div>`
 :`<div class="dbody"><div class="empty" style="border:0;padding:50px 10px"><b>${t("cartEmpty")}</b>${t("cartEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`}`}
function openCart(){renderMini();openLayer("cartDrawer")}
function quickView(id){
 const p=prod(id);if(!p)return;Trk.product(id);const c=catOf(p.cat),st=stockState(p),imgs=p.images&&p.images.length?p.images:[img0(p)];
 setTimeout(()=>optSync("qv"),0);$("#qv").innerHTML=`<div class="box"><button class="iconbtn qvx" data-act="closeall" aria-label="${t("close")}">${X}</button>
 <div class="qvg">${carouselHtml(imgs,p.name,"qv",{thumbs:true})}</div>
 <div class="qvi"><span class="catname">${esc(c?c.name:"")}</span><h2>${esc(p.name)}</h2>${p.sku?`<span class="skuline">Item # ${esc(p.sku)}</span>`:""}${leadOf(p)&&st!=="out"?`<span class="mto"><b>Made to order</b> · ships in ${leadTxt(leadOf(p))}</span>`:`<span class="stock ${st}">${st==="out"?t("out"):st==="low"?t("low"):t("inStock")}</span>`}
 ${(()=>{const r=rating(p.id);return r?`<div class="crate">${stars(r.avg)}<span>${r.avg.toFixed(1)} (${r.n})</span></div>`:""})()}<div class="pricebox"><span class="price">${money(p.price)}</span></div>${p.short?`<p class="lead">${esc(p.short)}</p>`:""}
 ${optsHtml(p,"qv")}<div class="buyrow"><div class="qty"><button data-act="qvq" data-d="-1" aria-label="−">−</button><input id="qvq" type="number" min="1" max="${Math.max(1,Math.min(p.stock,qtyLimit()))}" value="1" aria-label="${t("qty")}"><button data-act="qvq" data-d="1" aria-label="+">+</button></div>
 <button class="btn primary" style="flex:1" data-act="qvadd" data-id="${p.id}" ${st==="out"?"disabled":""} data-autofocus>${st==="out"?t("notAvail"):t("addToCart")}</button>
 <button class="btn ${favs.includes(p.id)?"fav-inline on":"fav-inline"}" data-act="fav" data-id="${p.id}" aria-label="${t("favorites")}" style="padding:11px 13px">${ICON.heart.replace("<svg",'<svg width="20" height="20"')}</button></div>
 <button class="btn buynow block" data-act="buynow" data-id="${p.id}" data-scope="qv" ${st==="out"?"hidden":""}>Buy now</button>
 <a class="textlink" href="#/product/${p.id}">${t("viewDetails")} →</a></div></div>`;
 openLayer("qv")}

/* ===== Handmade & Custom Art landing: collections, what makes it special, the artists, about, call to action ===== */
const HM_IC={hand:'<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
 print:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>',
 camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'};
/* banner picture of a category: its own banner / image; for a category of custom art (Handmade) — a work from the portfolio
   (empty while the portfolio is still loading, so no stand-in picture flashes); otherwise the usual category picture */
function catBanImg(c){if(c.banner||c.image)return c.banner||c.image;const ks=[artOfCat(c.id),...subCats(c.id).map(x=>artOfCat(x.id))].filter(Boolean);if(!ks.length||typeof Paint==="undefined")return catImg(c);
 if(!Paint.all)return "";const w=Paint.all.find(w=>ks.includes(w.kind)&&/^https:/.test(w.image||""));return w?w.image:catImg(c)}
function hmLanding(c,arts){const sv=d=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 if(typeof Paint!=="undefined"&&!Paint.all&&!Paint._hm){Paint._hm=1;Paint.load().then(()=>{if(location.hash.includes("cat="+c.id))render()})}
 const W=(typeof Paint!=="undefined"&&Paint.all)||[],K=x=>artOfCat(x.id),img=x=>x.banner||x.image||((W.find(w=>w.kind===K(x)&&/^https:/.test(w.image||""))||{}).image)||(typeof Paint!=="undefined"&&!Paint.all?"":catImg(x));
 const role={paint:"Painting artist",weave:"Weaving artist"},A=arts.map(x=>({x,k:K(x),cfg:artCfg(K(x))})),artists=A.filter(a=>a.cfg.artist||a.cfg.artistBio||/^https:/.test(a.cfg.artistImg||a.cfg.storyImg||"")),pic=cfg=>[cfg.artistImg,...(Array.isArray(cfg.artistPhotos)?cfg.artistPhotos.map(x=>x&&x.url):[]),cfg.storyImg].find(u=>/^https:/.test(u||""))||"",cut=s=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length>190?s.slice(0,s.lastIndexOf(" ",185))+"…":s};
 return `<section class="shell hmsec"><h2>Explore our collections</h2><div class="hmcols">${A.map(({x,k,cfg})=>`<a class="hmcol" href="#/${ART_K[k].path}">${(u=>`<div class="ph${u?"":" ld"}">${u?`<img src="${esc(u)}" alt="${esc(x.name)}" loading="lazy">`:""}</div>`)(img(x))}<div class="tx"><h3>${esc(x.name)} <span aria-hidden="true">→</span></h3><p>${esc(x.desc||cfg.lead)}</p><span class="textlink">Explore collection</span></div></a>`).join("")}</div>
 <div class="hmperks">${[["hand","Made by hand"],["print","Unique artwork"],["palette","Custom orders"],["camera","Creation updates"]].map(([i,tx])=>`<div>${sv(HM_IC[i])}<b>${tx}</b></div>`).join("")}</div></section>
 ${artists.length?`<section class="shell hmsec"><h2>Meet the artists</h2><p class="hmlead">Every piece has a story. Discover the people behind the art.</p><div class="hmartists${artists.length===1?" one":""}">${artists.map(({k,cfg})=>{const p=pic(cfg),fn=String(cfg.artist||"").trim().split(/\s+/)[0];return `<a class="hmartist" href="#/${ART_K[k].path}" data-goto="${cfg.artistBio?"ptartist":""}"><span class="av">${p?`<img src="${esc(p)}" alt="${esc(cfg.artist||"")}" loading="lazy">`:sv('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.6 3.7-5.5 7-5.5s6.1 1.9 7 5.5"/>')}</span><span class="tx"><small class="kick">${esc(k==="weave"?"Handwoven decor":"Custom paintings")}</small><b>${esc(cfg.artist||"Our artist")}</b><small>${esc(cfg.artistRole||role[k]||"Artist")}</small>${cfg.artistQuote?`<q>${esc(String(cfg.artistQuote).replace(/^[“"]|[”"]$/g,""))}</q>`:cfg.artistBio?`<span class="ex">${esc(cut(cfg.artistBio))}</span>`:""}<u>${fn&&cfg.artistBio?`Read ${esc(fn)}’s story`:"Discover the story"} →</u></span></a>`}).join("")}</div></section>`:""}
 ${c.desc?`<section class="shell hmsec hmabout"><h2>About ${esc(c.name)}</h2><p>${esc(c.desc)}</p></section>`:""}
 <section class="shell hmsec"><div class="hmcta"><div><h2>Have something special in mind?</h2><p>Tell us your idea — a photo, a room, a feeling. We’ll send a price and create a piece that’s truly yours.</p></div><div class="hmbtns">${A.map(({x,k})=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Request a woven piece":"Request a painting"}</a>`).join("")}</div></div></section>`}
/* links that open a page and scroll to a block on it (e.g. «Discover the story» → the artist section) */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-goto]");if(!a||!a.dataset.goto)return;const id=a.dataset.goto;let n=0;const go=()=>{const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});else if(n++<20)setTimeout(go,150)};setTimeout(go,200)});
/* ===== photo carousel (product page, quick view, fullscreen) ===== */
function carouselHtml(imgs,alt,id,o={}){const n=imgs.length;
 return `<div class="car${n>1?" multi":""}" data-car="${id}" data-alt="${esc(alt)}"><div class="cartrack" tabindex="${n>1?0:-1}" aria-roledescription="carousel" aria-label="${esc(alt)} — photos">${imgs.map((s,i)=>`<div class="carslide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${n}"><img src="${esc(s)}" alt="${esc(alt)}${n>1?` — photo ${i+1}`:""}" ${i?'loading="lazy"':""} draggable="false"${o.zoom?` data-act="lbopen" data-i="${i}"`:""}></div>`).join("")}</div>
 ${o.zoom?`<button class="carzoom" data-act="lbopen" data-i="0" aria-label="View photos full screen"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button>`:""}
 ${n>1?`<button class="carbtn prev" data-act="carmove" data-d="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button><button class="carbtn next" data-act="carmove" data-d="1" aria-label="Next photo"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
 <div class="carcount" aria-live="polite"><span>1</span> / ${n}</div><div class="cardots" aria-hidden="true">${imgs.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>`:""}</div>
 ${o.thumbs&&n>1?`<div class="thumbs" data-for="${id}">${imgs.map((s,i)=>`<button class="${i?"":"on"}" data-act="cargo" data-car="${id}" data-i="${i}" aria-label="Show photo ${i+1}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join("")}</div>`:""}`}
const carIdx=c=>{const t=c&&c.querySelector(".cartrack");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0};
function carGo(c,i,instant){if(!c)return;const t=c.querySelector(".cartrack"),n=t.children.length;i=(i+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:instant?"auto":"smooth"});carSync(c,i)}
function carMove(c,d){carGo(c,carIdx(c)+d)}
function carSync(c,i){if(!c)return;if(i===undefined)i=carIdx(c);const n=c.querySelector(".cartrack").children.length;
 const cnt=c.querySelector(".carcount span");if(cnt)cnt.textContent=i+1;c.querySelectorAll(".cardots i").forEach((d,k)=>d.classList.toggle("on",k===i));
 const z=c.querySelector(".carzoom");if(z)z.dataset.i=i;
 document.querySelectorAll(`.thumbs[data-for="${c.dataset.car}"] button`).forEach((b,k)=>{b.classList.toggle("on",k===i);if(k===i&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.scrollIntoView({block:"nearest",inline:"nearest"})})}
let carT;document.addEventListener("scroll",e=>{const t=e.target;if(!t.classList||!t.classList.contains("cartrack"))return;clearTimeout(carT);carT=setTimeout(()=>carSync(t.closest(".car")),60)},true);
document.addEventListener("keydown",e=>{const lb=$("#lb");
 if(lb&&!lb.hidden){if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();closeLightbox()}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();carMove(lb.querySelector(".car"),e.key==="ArrowLeft"?-1:1)}return}
 const t=e.target;if(t.classList&&t.classList.contains("cartrack")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();carMove(t.closest(".car"),e.key==="ArrowLeft"?-1:1)}},true);
window.addEventListener("resize",()=>document.querySelectorAll(".car").forEach(c=>{const i=+((c.querySelector(".carcount span")||{}).textContent||1)-1;c.querySelector(".cartrack").scrollLeft=i*c.querySelector(".cartrack").clientWidth}));
let lbFocus=null;
function lightbox(imgs,i,alt){if(!imgs.length)return;lbFocus=document.activeElement;let lb=$("#lb");if(!lb){lb=document.createElement("div");lb.id="lb";lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Photo viewer");document.body.appendChild(lb);lb.addEventListener("click",e=>{if(!e.target.closest("img,button"))closeLightbox()})}
 lb.innerHTML=`<button class="lbx iconbtn" data-act="lbclose" aria-label="Close">${X}</button>${carouselHtml(imgs,alt,"lb",{thumbs:true})}`;lb.hidden=false;document.body.classList.add("lbopen");
 requestAnimationFrame(()=>{carGo(lb.querySelector(".car"),i||0,true);lb.querySelector(".lbx").focus()})}
function closeLightbox(){const lb=$("#lb");if(!lb||lb.hidden)return;lb.hidden=true;lb.innerHTML="";document.body.classList.remove("lbopen");if(lbFocus&&lbFocus.focus)try{lbFocus.focus({preventScroll:true})}catch(_){}}
/* ===== storefront views ===== */
function card(p){
 const c=catOf(p.cat),st=stockState(p);
 return `<article class="card"><div class="labels">${p.oldPrice>p.price?`<span class="label sale">−${Math.round(100-p.price/p.oldPrice*100)}%</span>`:""}${st==="out"?`<span class="label out">${t("out")}</span>`:""}${isNew(p)?`<span class="label new">${t("newL")}</span>`:""}</div>
 <button class="fav ${favs.includes(p.id)?"on":""}" data-act="fav" data-id="${p.id}" aria-label="${t("favorites")}">${ICON.heart}</button>
 <div class="phw"><a class="ph" href="#/product/${p.id}"><img src="${esc(img0(p))}" alt="${esc(p.name)}" loading="lazy">${p.images&&p.images[1]?`<img class="alt" src="${esc(p.images[1])}" alt="" loading="lazy" aria-hidden="true">`:""}${p.images&&p.images.length>1?`<span class="nphotos" aria-label="${p.images.length} photos">${p.images.length} photos</span>`:""}</a><button class="qvbtn" data-act="qv" data-id="${p.id}">${t("quickView")}</button></div>
 <div class="body"><span class="catname">${esc(c?c.name:"")}</span><h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>${(()=>{const r=rating(p.id);return r?`<div class="crate">${stars(r.avg)}<span>(${r.n})</span></div>`:""})()}
 ${leadOf(p)?`<div class="cmto">Made to order · ${leadTxt(leadOf(p))}</div>`:""}<div class="bottom"><div><span class="price ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span>${p.oldPrice>p.price?`<span class="old">${money(p.oldPrice)}</span>`:""}</div>
 <button class="addbtn ${inCart(p.id)?"in":""}" data-act="add" data-id="${p.id}" ${st==="out"?"disabled":""} aria-label="${inCart(p.id)?"In cart — add one more":t("addToCart")}" title="${inCart(p.id)?"In cart":t("addToCart")}">${ICON.bag}<svg class="addok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button></div></div></article>`}
/* «Bestsellers»: product ids ranked by orders (public.bestsellers, schema 55) — cached for an hour; shown when at least 4 are on sale */
const BEST={ids:LS.get("best",null),at:+LS.get("bestAt",0),busy:false,
 list(){const vis=visible(),by=new Map(vis.map(p=>[p.id,p]));const L=(this.ids||[]).map(id=>by.get(id)).filter(Boolean);return [...L.filter(p=>p.stock>0),...L.filter(p=>!(p.stock>0))].slice(0,4)},
 async load(){if(this.busy||(this.ids&&Date.now()-this.at<36e5))return;this.busy=true;try{const{data,error}=await sb.rpc("bestsellers");if(!error&&Array.isArray(data)){const ch=JSON.stringify(data)!==JSON.stringify(this.ids);this.ids=data;this.at=Date.now();LS.set("best",data);LS.set("bestAt",this.at);if(ch){const w=$("#homeBest");if(w){if(scrollY<300)render();else w.outerHTML=bestSec()}}}}catch(e){}this.busy=false}};
function bestSec(){if(S.settings.homeBest==="0")return `<div id="homeBest" hidden></div>`;const L=BEST.list();if(L.length<4)return `<div id="homeBest" hidden></div>`;
 return `<section class="section" id="homeBest" data-track="best"><div class="shell"><div class="section-head"><div><h2>Bestsellers</h2><p class="muted">Most loved by our customers</p></div><a class="textlink" href="#/shop">${t("viewAll")}</a></div><div class="grid home4">${L.map(card).join("")}</div></div></section>`}
/* short brand block → Our story */
function aboutSec(){const s=S.settings;if(s.homeAbout==="0")return "";const txt=String(s.homeAboutText||s.aboutIntro||"").trim();if(!txt)return "";
 const img=s.aboutImage||"";return `<section class="section" data-track="about"><div class="shell hmbrand${img?"":" noimg"}">${img?`<div class="hmbrand-img"><img src="${esc(img)}" alt="" loading="lazy"></div>`:""}<div class="hmbrand-tx"><span class="eyebrow">Our story</span><h2>${esc(s.homeAboutTitle||s.aboutTitle||"About us")}</h2>${txt.split(/\n\s*\n/).map(p=>`<p>${esc(p.trim())}</p>`).join("")}<a class="btn" href="#/about">Read our story →</a></div></div></section>`}
function viewHome(){
 const st=S.settings,vis=visible();setTimeout(()=>BEST.load(),0);
 const best=st.homeBest==="0"?[]:BEST.list(),bestIds=new Set(best.length>=4?best.map(p=>p.id):[]);
 let feat=vis.filter(p=>p.featured&&!bestIds.has(p.id));if(feat.length<4)feat=feat.concat(vis.filter(p=>!p.featured&&!bestIds.has(p.id))).slice(0,4);
 const shown=new Set([...feat.slice(0,4).map(p=>p.id),...bestIds]);let fresh=[...vis].sort((a,b)=>(b.created||0)-(a.created||0));fresh=fresh.filter(p=>!shown.has(p.id)).concat(fresh.filter(p=>shown.has(p.id))).slice(0,4);
 const heroImg=st.heroImage||PHOTO.hero;
 const heroMob=st.heroImageMobile||heroImg,pos=st.heroFocus||"center",link=st.heroBtnLink||"#/shop";
 return `<section class="hero2" data-track="hero" aria-label="${esc(st.heroTitle||st.name)}"><picture>${st.heroImageMobile?`<source media="(max-width:700px)" srcset="${esc(heroMob)}">`:""}<img src="${esc(heroImg)}" alt="" fetchpriority="high" style="object-position:${esc(pos)}"></picture>
 <div class="shell hero2-in"><div class="hero2-box">${st.heroEyebrow?`<span class="eyebrow">${esc(st.heroEyebrow)}</span>`:""}<h1>${esc(st.heroTitle)}</h1>${st.heroText?`<p>${esc(st.heroText)}</p>`:""}
 ${st.heroButtons==="1"?`<div class="hero-cta"><a class="btn hero-btn" href="${esc(link)}">${esc(st.heroBtnText||t("shopNow"))} →</a><a class="btn hero-btn2" href="#/about">Our story</a></div>`:""}</div></div>${st.heroButtons==="1"?"":`<a class="hero2-link" href="${esc(link)}" aria-label="${esc(st.heroBtnText||t("shopNow"))}"></a>`}</section>
 <div class="shell perkwrap"><div class="perks" data-track="perks">${PERKS.map(([ic,k,h])=>{const inner=`<i aria-hidden="true">${PERK_SVG[ic]}</i><b>${t(k)}</b><span>${t(k+"s").replace("{days}",shipCfg().days).replace("{prep}",rngTxt(shipTerms().prep))}</span>`;return h?`<a class="perk" href="${h}">${inner}</a>`:`<button type="button" class="perk" data-act="perkchat">${inner}</button>`}).join("")}</div></div>
 <section class="section" style="padding-top:20px" data-track="categories"><div class="shell"><div class="cathead"><h2>${lang==="en"?"Shop by category":"Оберіть категорію"}</h2><a class="textlink" href="#/shop">${t("viewAll")}</a></div>
 ${catMosaic(topCats())}</div></section>
 ${bestSec()}
 <section class="section alt" data-track="featured"><div class="shell"><div class="section-head"><div><h2>${t("featured")}</h2></div><a class="textlink" href="#/shop">${t("viewAll")}</a></div><div class="grid home4">${feat.slice(0,4).map(card).join("")}</div></div></section>
 <section class="section" data-track="new"><div class="shell"><div class="section-head"><div><h2>${t("newArrivals")}</h2></div><a class="textlink" href="#/shop?sort=new">${t("viewAll")}</a></div><div class="grid home4">${fresh.map(card).join("")}</div></div></section>
 ${aboutSec()}`}
let shopShown=12,shopKey="";
function viewShop(q){
 const cat=q.get("cat")||"",raw=(q.get("q")||"").trim(),stock=q.get("stock")==="1",sort=q.get("sort")||(raw?"rel":"pop");
 const min=q.get("min")!==null&&q.get("min")!==""?+q.get("min"):null,max=q.get("max")!==null&&q.get("max")!==""?+q.get("max"):null;
 const key=[...q.entries()].filter(([k])=>k!=="sort").join("&");if(key!==shopKey){shopKey=key;shopShown=12}
 const base=raw?searchProducts(raw,""):visible();
 const fPrice=p=>(min===null||p.price>=min)&&(max===null||p.price<=max),fStock=p=>!stock||p.stock>0,fCat=p=>inCat(p,cat);
 /* characteristics filters: ?f_<id>=Value1,Value2 — OR inside one characteristic, AND between characteristics */
 const FL=(cat?filtFor(cat):FILTERS().filter(f=>!(f.cats||[]).length)).filter(f=>f.filter!==false);
 const fsel={};FL.forEach(f=>{const r=q.get("f_"+f.id);if(r)fsel[f.id]=r.split(",").map(x=>x.trim()).filter(x=>(f.values||[]).some(o=>o.v===x))});
 const fAttr=(p,skip)=>FL.every(f=>f.id===skip||!(fsel[f.id]||[]).length||pAttr(p,f.id).some(v=>fsel[f.id].includes(v)));
 let list=base.filter(p=>fCat(p)&&fPrice(p)&&fStock(p)&&fAttr(p));
 if(raw)Trk.search(raw,base.length);
 const mpos=p=>p.position>0?p.position:1e9;const by={pop:(a,b)=>(mpos(a)-mpos(b))||((b.stock>0)-(a.stock>0))||(b.featured-a.featured)||((b.created||0)-(a.created||0)),new:(a,b)=>(b.created||0)-(a.created||0),cheap:(a,b)=>a.price-b.price,exp:(a,b)=>b.price-a.price,name:(a,b)=>a.name.localeCompare(b.name)};
 if(sort!=="rel"||!raw)list.sort(by[sort]||by.pop);
 const c=catOf(cat),inP=c&&q.get("in")&&(c.also||[]).includes(q.get("in"))?catOf(q.get("in")):null,par=inP||catParent(c),topC=par||c,subs=topC?subCats(topC.id):[],arts=c&&!raw?subs.filter(x=>artOfCat(x.id)&&c.id===topC.id):[];
 const link=o=>{const n=new URLSearchParams(q);Object.entries(o).forEach(([k,v])=>v!==""&&v!=null?n.set(k,v):n.delete(k));const s=n.toString();return"#/shop"+(s?"?"+s:"")};
 const sorts=(raw?[["rel","bestMatch"]]:[]).concat([["pop","sortPop"],["new","sortNew"],["cheap","sortCheap"],["exp","sortExp"],["name","sortName"]]);
 const title=raw?`${t("resultsFor")} “${esc(raw)}”`:esc(c?c.name:t("shop"));
 const popular=visible().filter(p=>p.featured&&p.stock>0).slice(0,4);
 // facet counts (each ignores its own filter)
 const catCount=id=>base.filter(p=>inCat(p,id)&&fPrice(p)&&fStock(p)&&fAttr(p)).length;
 const stockCount=base.filter(p=>fCat(p)&&fPrice(p)&&fAttr(p)&&p.stock>0).length;
 const prices=visible().map(p=>p.price),top=Math.max(0,...prices);
 const step=top>400?100:top>150?50:top>60?20:10;const bands=[[null,step],[step,step*2],[step*2,step*4],[step*4,null]].filter(([a,b])=>visible().some(p=>(a===null||p.price>=a)&&(b===null||p.price<=b)));
 const bandLabel=([a,b])=>a===null?`${t("under")} ${money(b)}`:b===null?`${t("over")} ${money(a)}`:`${money(a)} – ${money(b)}`;
 const bandCount=([a,b])=>base.filter(p=>fCat(p)&&fStock(p)&&fAttr(p)&&(a===null||p.price>=a)&&(b===null||p.price<=b)).length;
 const active=[];
 if(raw)active.push([`“${esc(raw)}”`,link({q:""})]);if(c)active.push([esc(catLabel(c)),link({cat:"",in:""})]);
 if(min!==null||max!==null)active.push([min!==null&&max!==null?`${money(min)} – ${money(max)}`:min!==null?`${t("over")} ${money(min)}`:`${t("under")} ${money(max)}`,link({min:"",max:""})]);
 if(stock)active.push([t("inStockOnly"),link({stock:""})]);
 FL.forEach(f=>(fsel[f.id]||[]).forEach(v=>active.push([esc(v),link({["f_"+f.id]:fsel[f.id].filter(x=>x!==v).join(",")})])));
 const pool=base.filter(fCat),attrGroups=FL.filter(f=>pool.some(p=>pAttr(p,f.id).length)).map(f=>{const cur=fsel[f.id]||[];
  return `<div class="fgroup"><h4>${esc(f.name)}</h4>${(f.values||[]).map(o=>{const n=base.filter(p=>fCat(p)&&fPrice(p)&&fStock(p)&&fAttr(p,f.id)&&pAttr(p,f.id).includes(o.v)).length,on=cur.includes(o.v);if(!n&&!on&&!pool.some(p=>pAttr(p,f.id).includes(o.v)))return"";
   const nx=on?cur.filter(x=>x!==o.v):[...cur,o.v];return `<a class="fopt fchk ${on?"on":""} ${n||on?"":"dim"}" href="${link({["f_"+f.id]:nx.join(",")})}" role="checkbox" aria-checked="${on}"><span><i class="fbox" aria-hidden="true"></i>${swatch(f,o.v)}${esc(o.v)}</span><small>${n}</small></a>`}).join("")}</div>`}).join("");
 const shown=list.slice(0,shopShown);
 /* top-level category page: banner card (text on the left, wide photo on the right); subtitle and photo come from Seller Central */
 const banOn=c&&(!par||!!c.banner)&&!raw&&!q.get("all"),banner=(sub)=>`<div class="shell"><header class="catban"><div class="tx"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${par?` / <a href="${link({cat:par.id,all:"",in:""})}">${esc(par.name)}</a>`:""} / ${esc(c.name)}</div><h1>${title}</h1><p>${esc(c.subtitle||(par&&c.desc)||sub)}</p></div><div class="im">${(u=>u?`<img src="${esc(u)}" alt="" fetchpriority="high">`:`<span class="banld" aria-hidden="true"></span>`)(catBanImg(c))}</div></header></div>`;
 const about=c&&!par&&c.desc?`<section class="shell catabout"><div><h2>About ${esc(c.name)}</h2><p>${esc(c.desc)}</p></div></section>`:"";
 /* a category of made-to-order pages only: links to the pages instead of an empty product list */
 const madeList=arts.length&&!base.some(fCat)?`<div class="shell madelist">${arts.map(x=>{const A=artCfg(artOfCat(x.id));return `<a href="#/${ART_K[artOfCat(x.id)].path}"><h2>${esc(x.name)}</h2><p>${esc(A.lead)}</p><span class="textlink">See sizes and prices</span></a>`}).join("")}</div>`:"";
 if(madeList)return `${banOn?banner("Made to order"):`<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a> / ${esc(c.name)}</div><h1>${title}</h1><p>Made to order</p></div></div>`}${hmLanding(c,arts)}`;
 /* top-level category with subcategories: picture cards of the subcategories above the products */
 const subImg=x=>x.image||(visible().some(p=>inCat(p,x.id))?catImg(x):catImg(c));
 const subCards=c&&!par&&!raw&&subs.length?`<div class="shell"><nav class="subgrid" aria-label="${esc(c.name)}: subcategories">${subs.map(x=>{const n=catCount(x.id),art=artOfCat(x.id),soon=!n&&!art&&!visible().some(p=>inCat(p,x.id));return `<a class="cat subcard ${soon?"soon":""}" href="${art?"#/"+ART_K[art].path:link({cat:x.id,in:inPar(x,c.id)})}"><div class="ph"><img src="${esc(subImg(x))}" alt="" loading="lazy">${soon?`<span class="soonl">Coming soon</span>`:""}</div><b>${esc(x.name)}</b><small>${art&&!n?"Made to order":soon?"New items on the way":nItems(n)}</small></a>`}).join("")}</nav></div>`:"";
 /* category landing: subcategory cards + a few popular items + "View all"; any filter, sort or ?all=1 opens the full list */
 const landing=subCards&&!q.get("all")&&!q.get("sort")&&active.length===1;
 if(landing){const pop=list.slice(0,8);
  return `${banner(nItems(list.length))}${subCards}
  ${pop.length?`<section class="shell section catpop"><div class="section-head"><h2>Popular in ${esc(c.name)}</h2>${list.length>pop.length?`<a class="textlink" href="${link({all:"1"})}">View all ${list.length} →</a>`:""}</div>
  <div class="grid">${pop.map(card).join("")}</div>
  <div class="more"><a class="btn" href="${link({all:"1"})}">View all ${nItems(list.length)} in ${esc(c.name)}</a></div></section>`:`<div class="shell section"><div class="empty"><b>Coming soon</b>New items for ${esc(c.name)} are on the way.</div></div>`}${about}`}
 return `${banOn?banner(nItems(list.length)):""}<div class="page-head ${banOn?"pagesub":""}"><div class="shell">${banOn?"":`<div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${par?` / <a href="${link({cat:par.id,in:""})}">${esc(par.name)}</a>`:""}${c?" / "+esc(c.name):""}</div><h1>${title}</h1>${par&&c.desc&&!raw?`<p class="catdesc">${esc(c.desc)}</p>`:""}<p>${nItems(list.length)}${raw&&c?` ${t("inCat")} ${esc(c.name)}`:""}</p>`}
 ${subs.length&&!subCards?`<nav class="subchips" aria-label="${esc(topC.name)}: subcategories"><a class="subchip ${cat===topC.id?"on":""}" href="${link({cat:topC.id,in:""})}">All</a>${subs.map(x=>{const n=catCount(x.id);const art=artOfCat(x.id);return `<a class="subchip ${cat===x.id?"on":""} ${n||art?"":"dim"}" href="${art?"#/"+ART_K[art].path:link({cat:x.id,in:inPar(x,topC.id)})}">${esc(x.name)}${art&&!n?"":` <small>${n}</small>`}</a>`}).join("")}</nav>`:""}</div></div>${subCards}
 <div class="shell shoplayout"><aside class="filters" id="filters" aria-label="${t("filters")}"><div class="fhead"><h3>${t("filters")}</h3><button class="iconbtn mob" data-act="closeall" aria-label="${t("close")}">${X}</button></div>
 <div class="fgroup"><h4>${t("category")}</h4><a class="fopt ${!cat?"on":""}" href="${link({cat:"",in:""})}"><span>${t("allCats")}</span><small>${catCount("")}</small></a>${openCats().map(x=>{const n=catCount(x.id),row=(y,sub,n)=>{const art=!n&&(artOfCat(y.id)||subCats(y.id).some(z=>artOfCat(z.id)));return `<a class="fopt ${sub?"fsub":""} ${cat===y.id?"on":""} ${n||art?"":"dim"}" href="${artOfCat(y.id)?"#/"+ART_K[artOfCat(y.id)].path:link({cat:y.id,in:sub?inPar(y,x.id):""})}"><span>${esc(y.name)}</span>${art?"":`<small>${n}</small>`}</a>`};
  return row(x,false,n)+(topC&&topC.id===x.id?openSubs(x.id).map(y=>row(y,true,catCount(y.id))).join(""):"")}).join("")}</div>
 ${attrGroups}<div class="fgroup"><h4>${t("price")}</h4>${bands.map(bd=>{const on=min===bd[0]&&max===bd[1];return `<a class="fopt ${on?"on":""}" href="${on?link({min:"",max:""}):link({min:bd[0]??"",max:bd[1]??""})}"><span>${bandLabel(bd)}</span><small>${bandCount(bd)}</small></a>`}).join("")}
 <form class="prange" data-form="price"><input class="field" name="min" type="number" min="0" inputmode="decimal" placeholder="${t("min")}" value="${min??""}" aria-label="${t("min")}"><span>–</span><input class="field" name="max" type="number" min="0" inputmode="decimal" placeholder="${t("max")}" value="${max??""}" aria-label="${t("max")}"><button class="btn sm">${t("apply")}</button></form></div>
 <div class="fgroup"><h4>${t("availability")}</h4><label class="check"><input type="checkbox" data-act="fstock" ${stock?"checked":""}>${t("inStockOnly")} <small class="muted">(${stockCount})</small></label></div>
 ${active.length?`<a class="btn block" href="${raw?"#/shop?q="+encodeURIComponent(raw):"#/shop"}">${t("clearAll")}</a>`:""}
 <button class="btn primary block mob" data-act="closeall" style="margin-top:10px">${t("showResults")} (${list.length})</button></aside>
 <div class="shopmain"><div class="toolbar"><button class="btn sm mob" data-act="filters">${t("filters")}${active.length?` <span class="badge-in">${active.length}</span>`:""}</button><span class="muted small dsk">${list.length?`${t("showing")} ${shown.length} ${t("of")} ${list.length}`:""}</span>
 <label class="sortsel"><span class="muted small">${t("sort")}:</span><select data-act="fsort" aria-label="${t("sort")}">${sorts.map(([v,k])=>`<option value="${v}" ${sort===v?"selected":""}>${t(k)}</option>`).join("")}</select></label></div>
 ${active.length?`<div class="achips">${active.map(([l,h])=>`<a class="achip" href="${h}">${l} <span aria-hidden="true">×</span></a>`).join("")}</div>`:""}
 ${list.length?`<div class="grid g3">${shown.map(card).join("")}</div>${list.length>shown.length?`<div class="more"><p class="muted small">${t("showing")} ${shown.length} ${t("of")} ${list.length}</p><button class="btn" data-act="more">${t("showMore")}</button></div>`:""}`
 :c&&!raw&&!visible().some(p=>inCat(p,c.id))?`<div class="empty"><b>Coming soon</b>New items for ${esc(c.name)} are on the way.<br><br><a class="btn" href="${par?link({cat:par.id,all:"",in:""}):"#/shop"}">${par?"Back to "+esc(par.name):t("continueShop")}</a></div>`:`<div class="empty"><b>${raw?t("noMatch")+" “"+esc(raw)+"”":t("noResults")}</b>${t("noResultsS")}<br><br><a class="btn" href="${raw?"#/shop?q="+encodeURIComponent(raw):"#/shop"}">${t("resetFilters")}</a></div>${popular.length?`<div class="section-head" style="margin-top:40px"><h2>${t("popularNow")}</h2></div><div class="grid g3">${popular.map(card).join("")}</div>`:""}`}</div></div>`}
function setParams(o){const cur=new URLSearchParams(location.hash.split("?")[1]||"");Object.entries(o).forEach(([k,v])=>v!==""&&v!=null?cur.set(k,v):cur.delete(k));const s=cur.toString();location.hash="#/shop"+(s?"?"+s:"")}
function viewProduct(id){
 const p=prod(id);if(!p||!p.active)return notFound();
 const c=catOf(p.cat),cp=catParent(c),st=stockState(p),imgs=p.images&&p.images.length?p.images:[img0(p)];
 const rel=visible().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const specs=[...(p.brand&&!(p.specs||[]).some(s=>/^brand$/i.test(String(s[0]).trim()))?[["Brand",p.brand]]:[]),...filtFor(p.cat).filter(f=>pAttr(p,f.id).length).map(f=>[f.name,pAttr(p,f.id).join(", ")]),...(p.specs||[]).filter(s=>(s[0]||s[1])&&!filtFor(p.cat).some(f=>pAttr(p,f.id).length&&f.name.toLowerCase()===String(s[0]).trim().toLowerCase()))];
 const disc=p.oldPrice>p.price,out=st==="out",lead=leadOf(p),c0=shipCfg(),r=rating(p.id),hl=hlLines(p.highlights),short=specs.slice(0,5);
 const price=`<span class="price">${money(p.price)}</span>${disc?`<span class="old">${money(p.oldPrice)}</span>`:""}`;
 const add=(cls,txt)=>`<button class="btn primary ${cls}" data-act="addq" data-id="${p.id}" ${out?"disabled":""}>${out?t("notAvail"):txt||t("addToCart")}</button>`;
 const tabs=[p.desc?["pd-about","About"]:null,specs.length||p.sku?["pd-det","Details"]:null,["reviews","Reviews"+(r?" ("+r.n+")":"")],["pd-del","Delivery & returns"]].filter(Boolean);
 const SVG=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 const ST=shipTerms(),shipTxt=lead?`Made to order, ships in ${leadTxt(lead)}, then ${rngTxt(ST.std)} business days`:`Ships in ${rngTxt(ST.prep)} business days, then ${rngTxt(ST.std)} business days`;
 setTimeout(pdSetup,0);
 return `<div class="shell"><nav class="crumbs pdcr" aria-label="Breadcrumb"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${cp?` / <a href="#/shop?cat=${cp.id}">${esc(cp.name)}</a>`:""}${c?` / <a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`:""} / <span aria-current="page">${esc(p.name)}</span></nav>
 <div class="pdp pdp4"><div class="gallery">${carouselHtml(imgs,p.imgAlt||p.name,"pdp",{thumbs:true,zoom:true})}${disc?`<span class="label sale pdoff">−${Math.round(100-p.price/p.oldPrice*100)}%</span>`:""}</div>
 <div class="pdinfo"><div class="pdhd">${p.brand?`<div class="pbrand">Brand: <a href="#/shop?q=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a></div>`:""}<h1>${esc(p.name)}</h1><div class="pdmeta">${r?`<button class="crate rlink" data-act="toreviews">${stars(r.avg,17)}<span>${r.avg.toFixed(1)} · ${r.n} ${r.n===1?"review":"reviews"}</span></button>`:`<button class="crate rlink" data-act="toreviews"><span>Write the first review</span></button>`}${p.sku?`<span>Item ${esc(p.sku)}</span>`:""}</div></div>
 <div class="pdrest">${p.short?`<p class="lead">${esc(p.short)}</p>`:""}${optsHtml(p,"pdp")}${hl.length?`<ul class="pdhl">${hl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${short.length?`<table class="specs">${short.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("")}</table>`:""}${specs.length>short.length?`<button type="button" class="linkbtn pdmore" data-act="pdgo" data-to="pd-det">All details</button>`:""}</div></div>
 <aside class="buybox" aria-label="Buy"><div class="pricebox">${price}</div>${disc?`<div class="pdsave">You save ${money(p.oldPrice-p.price)}</div>`:""}
 ${lead&&!out?`<div class="mto"><b>Made to order</b> · ships in ${leadTxt(lead)}</div>`:`<span class="stock ${st}">${out?t("out"):st==="low"?t("low"):t("inStock")}</span>`}
 <div class="pdbuy"><div class="qty"><button data-act="q-" aria-label="Less">−</button><input id="pq" type="number" min="1" max="${Math.max(1,Math.min(p.stock,qtyLimit()))}" value="1" aria-label="${t("qty")}" ${out?"disabled":""}><button data-act="q+" aria-label="More">+</button></div>${add("pdadd")}<button class="btn buynow" data-act="buynow" data-id="${p.id}" data-scope="pdp" ${out?"hidden":""}>Buy now</button></div>
 ${p.wall&&p.wall.img?`<button type="button" class="ptwallbtn pdwallbtn" data-act="wallp" data-id="${p.id}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="5" y="4" width="14" height="11" rx="1"/><path d="M5 12l4-3 3 2 3-3 4 3"/><path d="M3 20h18M8 20v-3h8v3"/></svg><span><b>See it on your wall</b><em>Try it on a photo of your room · ${esc(String(p.wall.w))}×${esc(String(p.wall.h))} in</em></span></button>`:""}<div class="pdlinks"><button type="button" class="fav-inline ${favs.includes(p.id)?"on":""}" data-act="fav" data-id="${p.id}">${ICON.heart.replace("<svg",'<svg width="18" height="18"')}<span class="a">Save</span><span class="b">Saved</span></button><button type="button" data-act="perkchat">${SVG('<path d="M4 5h16v11H10l-5 4v-4H4z"/>')}Ask a question</button></div>
 <ul class="pdship"><li>${SVG('<path d="M3 6.5h10.5v10H3zM13.5 10H18l3 3.2v3.3h-7.5"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17.2" cy="17.6" r="1.9"/>')}<div><b>${shipFeeOf(p)>0?`Delivery ${money(shipFeeOf(p))}`:"Free delivery"}</b><span>${shipTxt}${c0.expOn?`. Express +${money(Math.max(0,c0.exp-c0.std))}`:""}. More of this item ships at no extra cost</span></div></li><li>${SVG('<path d="M9 14.5 4 9.5l5-5M4 9.5h10.5a5.5 5.5 0 0 1 0 11H11"/>')}<div><b>${lead?"Made to order — no returns":c0.days+"-day returns"}</b><span><a href="#/returns">Return policy</a></span></div></li><li>${SVG('<path d="M12 3l7.5 3v5.6c0 4.4-3.2 7.8-7.5 9.4-4.3-1.6-7.5-5-7.5-9.4V6zM9 12l2.2 2.2L15.2 10"/>')}<div><b>Secure checkout</b><span>${c0.pay?"Pay by card":"Card, by a payment link"}</span></div></li></ul></aside></div></div>
 <section class="fbt shell" id="fbt" aria-labelledby="fbtH" hidden></section>
 <nav class="pdtabs" aria-label="Product sections"><div class="shell">${tabs.map(([k,l],i)=>`<button type="button" class="${i?"":"on"}" data-act="pdgo" data-to="${k}">${l}</button>`).join("")}<div class="pdmini">${price}${add("")}</div></div></nav>
 <div class="shell pdbody"><div class="pdtwo${p.desc&&(specs.length||p.sku)?"":" one"}">${p.desc?`<section id="pd-about"><h2>${t("description")}</h2><div class="desc">${esc(p.desc)}</div></section>`:""}${specs.length||p.sku?`<section id="pd-det"><h2>${t("specs")}</h2><table class="specs">${[...specs,...(p.sku?[["Item number",p.sku]]:[])].map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("")}</table></section>`:""}</div>
 ${reviewsHtml(p)}
 <section id="pd-del"><h2>Delivery & returns</h2><div class="pddl"><div><b>${shipFeeOf(p)>0?`Standard shipping, ${money(shipFeeOf(p))}`:"Free standard shipping"}</b><p>${lead?`Made to order: ships in ${leadTxt(lead)}`:`Ships within ${rngTxt(ST.prep)} business days`}, then ${rngTxt(ST.std)} business days on the way. Shipping is charged once per item, however many you order; each different item in your cart adds its own. <a class="textlink" href="#/delivery">Shipping & payment</a></p></div><div><b>${lead?"Made to order — no returns":c0.days+" days to return"}</b><p>${lead?"Made-to-order items can’t be returned. If it arrives damaged, message us within 48 hours of delivery.":"Unused and in the original packaging, counted from delivery."} <a class="textlink" href="#/returns">Return policy</a></p></div><div><b>Arrived damaged?</b><p>Send us a photo and we’ll cover the return label.</p></div></div></section>
 ${rel.length?`<section><h2>${t("related")}</h2><div class="grid">${rel.map(card).join("")}</div></section>`:""}</div>
 <div class="pdbar"><div>${price}</div>${add("")}</div>`}
/* product page: header height for the sticky parts, current section, small price + button in the section bar once the buy button is off screen */
let pdIO=null;
function pdHead(){const h=document.querySelector(".header");if(h)document.documentElement.style.setProperty("--hh",h.offsetHeight+"px")}
function pdSetup(){optSync("pdp");{const b=$(".pdp4 [data-act=\"addq\"]");if(b)fbtFill(b.dataset.id)}const b=document.querySelector(".pdadd"),n=document.querySelector(".pdtabs");if(pdIO){pdIO.disconnect();pdIO=null}if(!b||!n)return;pdHead();
 if("IntersectionObserver"in window){pdIO=new IntersectionObserver(es=>n.classList.toggle("mini",!es[0].isIntersecting),{rootMargin:"-110px 0px 0px 0px"});pdIO.observe(b)}}
addEventListener("resize",pdHead);
let pdLock=0,pdT=0;addEventListener("scroll",()=>{if(pdT||Date.now()<pdLock||!document.querySelector(".pdtabs"))return;pdT=requestAnimationFrame(()=>{pdT=0;const L=[...document.querySelectorAll(".pdtabs [data-to]")],n=document.querySelector(".pdtabs");if(!n||!L.length)return;const y=n.getBoundingClientRect().bottom+40;let k=0;L.forEach((x,i)=>{const s=document.getElementById(x.dataset.to);if(s&&s.getBoundingClientRect().top<=y)k=i});
  /* About and Details stand side by side: while scrolling, About is marked */
 const a=document.getElementById("pd-about"),d=document.getElementById("pd-det");if(L[k].dataset.to==="pd-det"&&a&&d&&Math.abs(a.getBoundingClientRect().top-d.getBoundingClientRect().top)<4)k=Math.max(0,k-1);
 L.forEach((x,i)=>x.classList.toggle("on",i===k))})},{passive:true});
function viewCart(){
 const L=cartLines();
 if(!L.length)return `<div class="page-head"><div class="shell"><h1>${t("cart")}</h1></div></div><div class="shell section"><div class="empty"><b>${t("cartEmpty")}</b>${t("cartEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`;
 return `<div class="page-head"><div class="shell"><h1>${t("cart")}</h1></div></div><div class="shell cartgrid"><div>${L.map(l=>`<div class="line"><a href="#/product/${l.p.id}"><img src="${esc(lImg(l))}" alt=""></a><div><h3><a href="#/product/${l.p.id}">${esc(l.p.name)}</a></h3>${l.opt?`<div class="optline">${esc(optStr(l.opt,l.p))}</div>`:""}${l.sku?`<div class="optline">Item # ${esc(l.sku)}</div>`:""}${leadOf(l.p)?`<div class="optline mtol">Made to order · ships in ${leadTxt(leadOf(l.p))}</div>`:""}<div class="unit">${money(l.pr)} / ${t("pcs")}</div><button class="linkbtn" data-act="rm" data-k="${esc(l.k)}">${t("remove")}</button></div>
 <div class="right"><div class="qty"><button data-act="cq" data-d="-1" data-k="${esc(l.k)}">−</button><input type="number" value="${l.qty}" min="1" max="${lineMax(l)}" data-act="cqi" data-k="${esc(l.k)}" aria-label="${t("qty")}"><button data-act="cq" data-d="1" data-k="${esc(l.k)}">+</button></div><b>${money(l.pr*l.qty)}</b></div></div>`).join("")}
 <a class="textlink" href="#/shop">← ${t("continueShop")}</a></div>${summary(true)}</div>`}
/* ===== shipping & sales tax (same rules as private.prepare_order in the database) ===== */
function shipCfg(){const s=S.settings,n=(v,d)=>{const x=parseFloat(v);return isNaN(x)?d:x},on=v=>v===true||v==="1"||v==="true";
 return{std:n(s.shipStandard,12),exp:n(s.shipExpress,25),expOn:on(s.expressOn),pay:on(s.paymentsOn),rates:s.taxRates&&typeof s.taxRates==="object"?s.taxRates:{},taxShip:on(s.taxShipping),days:n(s.returnDays,14)}}
function deliveryOpts(){const c=shipCfg(),T=shipTerms(),L=[{k:"standard",label:`Standard shipping (${rngTxt(T.std)} business days)`,price:shipCost(0,false)}];if(c.expOn)L.push({k:"express",label:`Express shipping (${rngTxt(T.exp)} business days)`,price:shipCost(0,true)});return L}
/* shipping is charged once per different product (any quantity / variant): the product's own rate or the shop's standard rate — same as private.quote_order */
function shipFeeOf(p){const c=shipCfg();return p&&p.shipFee!=null&&!isNaN(+p.shipFee)?+p.shipFee:c.std}
function shipStdOf(lines){const seen=new Set();let t=0;(lines||[]).forEach(l=>{const p=l.p||prod(l.id);if(!p||seen.has(p.id))return;seen.add(p.id);t+=shipFeeOf(p)});return seen.size?Math.round(t*100)/100:shipCfg().std}
function shipCost(sub,express,lines){const c=shipCfg(),std=shipStdOf(lines||coLines());return express&&c.expOn?Math.round((std+Math.max(0,c.exp-c.std))*100)/100:std}
function taxRate(st){const r=parseFloat(shipCfg().rates[st]);return isNaN(r)?0:Math.min(20,Math.max(0,r))}
function calcTotals(sub,express,st,lines){const c=shipCfg(),ship=shipCost(sub,express,lines),rate=st?taxRate(st):0,tax=Math.round((sub+(c.taxShip?ship:0))*rate+1e-9)/100;
 return{sub,ship,rate,tax,total:Math.round((sub+ship+tax)*100)/100,express:!!(express&&c.expOn)}}
function shipNote(){const c=shipCfg(),T=shipTerms();return `Standard (${rngTxt(T.std)} business days) — ${money(c.std)}${c.expOn?` · Express (${rngTxt(T.exp)} business days) — ${money(c.exp)}`:""}`}
function summary(withBtn,st,express){
 const sub=withBtn?cartTotal():coTotal(),T=calcTotals(sub,express,st,withBtn?cartLines():coLines());
 return `<aside class="summary ${withBtn?"":"cosum"}" id="coSum">${withBtn?`<h3>${t("yourOrder")}</h3>`:`<div class="cosumhead"><h3>Order summary</h3>${isBuyNow()?"":`<a class="textlink" href="#/cart">Edit cart</a>`}</div><div class="colines">${coLines().map(l=>`<div class="coline"><img src="${esc(lImg(l))}" alt="" loading="lazy"><div><b>${esc(l.p.name)}</b>${l.opt?`<span>${esc(optStr(l.opt,l.p))}</span>`:""}<span>Qty: ${l.qty}${l.sku?` · Item # ${esc(l.sku)}`:""}</span></div><strong>${money(l.pr*l.qty)}</strong></div>`).join("")}</div>`}
 <div class="row"><span>${t("subtotal")}</span><b>${money(sub)}</b></div><div class="row"><span>${t("shipping")}${T.express?" (Express)":""}</span><span>${money(T.ship)}</span></div>
 <div class="row"><span>Estimated sales tax${!withBtn&&st?` <span class="muted small">(${T.rate?esc(st)+" "+(+T.rate.toFixed(3))+"%":"no sales tax in "+esc(st)})</span>`:""}</span><span${withBtn||!st?' class="muted small"':""}>${withBtn?"Calculated at checkout":st?money(T.tax):"Select your state"}</span></div>
 ${(()=>{const X=withBtn?cartLines():coLines(),M=leadMaxOf(X.map(l=>leadOf(l.p)));return M?`<p class="mto small">${X.every(l=>leadOf(l.p))?"Made to order":"Includes a made-to-order item"} — ships in ${leadTxt(M)}${X.every(l=>leadOf(l.p))?"":". In-stock items may ship earlier"}.</p>`:""})()}<div class="row total"><span>${withBtn?"Estimated total":t("total")}</span><span>${money(withBtn?T.sub+T.ship:T.total)}</span></div>${withBtn?`<a class="btn primary block" style="margin-top:14px" href="#/checkout">${t("checkout")} →</a>`:`<p class="small muted cotaxnote">USD · Tax calculated based on shipping address</p><button class="btn primary block cosumbtn" form="coForm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>${shipCfg().pay?"Continue to payment":t("placeOrder")}</button>`}</aside>`}
/* "John Smith" → ["John","Smith"]; last name = everything after the first word */
const splitName=n=>{const w=String(n||"").trim().split(/\s+/).filter(Boolean);return [w[0]||"",w.slice(1).join(" ")]};
function viewCheckout(){
 if(!coLines().length){location.hash=/[?&]buy=1/.test(location.hash)?"#/":"#/cart";return""}
 const o=s=>(s||"").split("\n").map(x=>x.trim()).filter(Boolean);let d=LS.get("buyer",{});
 if(user&&!profile){loadProfile().then(()=>{if(location.hash.startsWith("#/checkout"))render()})}
 if(user&&!Addr.list){Addr.load().then(()=>{if(location.hash.startsWith("#/checkout")){const f=$('[data-form="checkout"]'),dirty=f&&f.dataset.touched;if(!dirty)render()}}).catch(()=>{Addr.list=[]})}
 const AL=user&&Addr.list||[],AD=AL.find(a=>a.is_default)||AL[0];
 if(user&&profile)d={...d,name:profile.full_name||d.name,phone:profile.phone||d.phone,email:user.email,city:profile.city||d.city,address:profile.address_line||d.address,address2:profile.address_line?(profile.address_line2||""):d.address2,state:profile.state||d.state,zip:profile.zip||d.zip};
 if(AD)d={...d,address:AD.address,address2:AD.address2||"",city:AD.city,state:AD.state,zip:AD.zip,phone:d.phone||AD.phone||""};
 const nm=splitName(AD&&AD.name||d.name);
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/cart">${t("cart")}</a> / ${t("checkout")}</div><h1>${t("checkoutT")}</h1></div></div>
 <div class="shell cartgrid"><form class="stack" id="coForm" data-form="checkout" novalidate>${isBuyNow()?`<div class="signhint buynowbar"><b>Buy now:</b> you’re checking out just this item.${cartLines().length?` Your cart (${cartLines().reduce((s,l)=>s+l.qty,0)}) is saved — <a class="textlink" href="#/cart">go to cart</a>.`:""}</div>`:""}${sb&&!user?`<div class="signhint">Have an account? <a class="textlink" href="#/account" data-act="cologin">Sign in</a> for faster checkout — or continue as a guest.</div>`:""}<div class="panel"><h2>${t("contactsT")}</h2><div class="form">
 <div><label>${t("email")} <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" value="${esc(d.email)}" required><div class="ferr" data-for="email"></div></div>
 <div><label>${t("phone")} <span class="req">*</span></label><input class="field" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(d.phone)}" placeholder="(555) 123-4567" required><div class="ferr" data-for="phone"></div></div>
 <p class="full help" style="margin:0">We’ll email your order confirmation and tracking number. Your phone is only used by the carrier for delivery.</p></div></div>
 <div class="panel"><h2>Shipping address</h2><div class="form coname"><div><label>First name <span class="req">*</span></label><input class="field" name="first" autocomplete="given-name" maxlength="60" value="${esc(nm[0])}" placeholder="John" required></div>
 <div><label>Last name <span class="req">*</span></label><input class="field" name="last" autocomplete="family-name" maxlength="60" value="${esc(nm[1])}" placeholder="Smith" required></div></div>${AL.length?`<div class="coaddrs" role="radiogroup" aria-label="Shipping address">${AL.map(a=>`<label class="coaddr"><input type="radio" name="shipto" value="${a.id}" data-act="coaddr" ${a===AD?"checked":""}><span><b>${esc(a.name)}</b>${a.is_default?' <span class="adrdef">Default</span>':""}<br>${esc(Addr.line(a))}, United States${a.phone?`<br><span class="muted small">${esc(a.phone)}</span>`:""}</span></label>`).join("")}<label class="coaddr"><input type="radio" name="shipto" value="" data-act="coaddr"><span><b>Ship to a different address</b></span></label><a class="textlink small" href="#/account/addresses">Manage my addresses</a></div>`:""}<div class="form coaddrform" style="margin-top:10px" ${AD?"hidden":""}><div class="full"><label>Street address <span class="req">*</span></label><input class="field" name="address" autocomplete="address-line1" maxlength="150" value="${esc(d.address)}" placeholder="123 Main Street" required><div class="ferr" data-for="address"></div></div>
 <div class="full"><label>Apartment, suite, etc. <span class="muted small">(optional)</span></label><input class="field" name="address2" autocomplete="address-line2" maxlength="60" placeholder="Apt 4B" value="${esc(d.address2||"")}"></div>
 <div class="full"><label>${t("city")} <span class="req">*</span></label><input class="field" name="city" autocomplete="address-level2" maxlength="100" value="${esc(d.city)}" placeholder="Miami" required></div>
 <div><label>State <span class="req">*</span></label><select class="field" name="state" autocomplete="address-level1" required><option value="">Select state</option>${US_STATES.map(([c,n])=>`<option value="${c}" ${stateCode(d.state)===c?"selected":""}>${n}</option>`).join("")}</select></div>
 <div><label>ZIP code <span class="req">*</span></label><input class="field" name="zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" value="${esc(d.zip)}" placeholder="33101" required><div class="ferr" data-for="zip"></div></div>
 <div class="full"><label>Country</label><input class="field" value="United States" disabled></div>${user?`<label class="check full" ${AD?"hidden":""}><input type="checkbox" name="saveaddr" value="1" ${AD?"":"checked"}> Save this address for future orders</label>`:""}</div></div>
 <div class="panel"><h2>${t("deliveryM")}</h2><div class="radio">${deliveryOpts().map((x,i)=>{return `<label class="shipopt"><input type="radio" name="delivery" value="${esc(x.label)}" ${i?"":"checked"}><span>${esc(x.label)}</span><b>${money(x.price)}</b></label>`}).join("")}</div></div>
 <div class="panel"><h2>${t("paymentM")}</h2>${shipCfg().pay?`<div class="paysecure"><div><b>Pay securely by card, Apple Pay or Google Pay</b><br><span class="small muted">You’ll complete payment on a secure Stripe page. Your order is placed as soon as the payment goes through.</span></div></div><input type="hidden" name="payment" value="Card (Stripe)">`:payStub(o(S.settings.paymentOptions)[0]||"Card — we’ll email you a secure payment link")}
 <div style="margin-top:14px"><label class="lbl">${t("comment")}</label><textarea class="field" name="comment"></textarea></div></div>
 ${devOn()?`<div class="note devnote"><b>Coming soon.</b> ${esc(DEV_MSG)}</div>`:""}<div id="coErr">${/[?&]canceled=1/.test(location.hash)?`<div class="note">Payment was cancelled — nothing was charged. Your cart is saved, you can try again.</div>`:""}</div><p class="small muted" style="margin:0">By placing your order, you agree to our <a class="textlink" href="#/terms" target="_blank">Terms of Service</a> and <a class="textlink" href="#/privacy" target="_blank">Privacy Policy</a>.</p><button class="btn primary block coplace" style="padding:15px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>${shipCfg().pay?"Continue to payment":t("placeOrder")}</button></form>${summary(false,stateCode(d.state),false)}</div>`}
function orderText(o){
 const L=o.lines.map(l=>`• ${l.name}${l.opt?" — "+optStr(l.opt,prod(l.id)):""}${l.sku?" ("+l.sku+")":""} × ${l.qty} = ${money(l.price*l.qty)}`).join("\n");
 return `${lang==="en"?"New order":"Нове замовлення"} ${o.no}\n\n${L}\n\n${o.sub!=null?`${t("subtotal")}: ${money(o.sub)}\n${t("shipping")}: ${o.ship?money(o.ship):t("free")}\nSales tax: ${money(o.tax||0)}\n`:""}${t("total")}: ${money(o.total)}\n\n${t("name")}: ${o.c.name}\n${t("phone")}: ${o.c.phone}${o.c.email?"\n"+t("email")+": "+o.c.email:""}\n${t("deliveryM")}: ${o.c.delivery}\n${t("city")}: ${o.c.city}${o.c.address?", "+o.c.address:""}\n${t("paymentM")}: ${o.c.payment}${o.c.comment?"\n"+t("comment")+": "+o.c.comment:""}`}
function checkoutErrors(fd){
 const e={};[...("first" in fd?["first","last"]:["name"]),"email","phone","address","city","state","zip"].forEach(k=>{if(!String(fd[k]||"").trim())e[k]="Required"});
 if(!e.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.email).trim()))e.email="Please enter a valid email, e.g. name@example.com";
 if(!e.phone&&String(fd.phone).replace(/\D/g,"").length<10)e.phone="Please enter a 10-digit phone number";
 if(!e.zip&&!/^\d{5}(-\d{4})?$/.test(String(fd.zip).trim()))e.zip="ZIP code must be 5 digits";
 if(!e.address&&!(/\d/.test(fd.address)&&/[a-z]/i.test(fd.address)))e.address="Please include the house number and street, e.g. 123 Main St";
 return e}
async function placeOrder(f){
 const fd=Object.fromEntries(new FormData(f));["first","last","email","phone","address","address2","city","zip"].forEach(k=>fd[k]=String(fd[k]||"").trim());fd.name=(fd.first+" "+fd.last).trim();
 const errs=checkoutErrors(fd),bad=Object.keys(errs);
 f.querySelectorAll(".field").forEach(i=>i.classList.toggle("bad",bad.includes(i.name)));
 f.querySelectorAll(".ferr").forEach(x=>{const m=errs[x.dataset.for];x.textContent=m&&m!=="Required"?m:""});
 if(bad.length){const ab=f.querySelector(".coaddrform");if(ab&&ab.hidden&&[...ab.querySelectorAll(".field.bad")].length){ab.hidden=false;const nw=f.querySelector('[name=shipto][value=""]');if(nw)nw.checked=true}$("#coErr").innerHTML=`<div class="note">${t("required")}</div>`;const first=f.querySelector(".field.bad");first&&first.focus();return}
 if(devOn()&&!devTester(fd.email)){$("#coErr").innerHTML=`<div class="note">${esc(DEV_MSG)}</div>`;return}
 $("#coErr").innerHTML="";Addr.saveFromCheckout({...fd});fd.address=fd.address+(fd.address2?", "+fd.address2:"");delete fd.saveaddr;delete fd.shipto;delete fd.first;delete fd.last;
 const btn=f.querySelector("button.coplace")||f.querySelector("button:last-child"),sbtn=$(".cosumbtn");btn.disabled=true;if(sbtn)sbtn.disabled=true;
 if(shipCfg().pay){const r=await startPayment(fd);if(!r.ok){btn.disabled=false;if(sbtn)sbtn.disabled=false;$("#coErr").innerHTML=`<div class="note">${r.msg}</div>`;if(r.stock)refreshCatalog()}return}
 const d=new Date(),no="CHV-"+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+"-"+Math.floor(1000+Math.random()*9000);
 const o={no,date:d.toISOString(),lines:coLines().map(l=>({id:l.p.id,name:l.p.name,sku:l.sku,price:l.pr,qty:l.qty,...(l.opt?{opt:l.opt}:{})})),c:fd,sent:false};
 const T=calcTotals(coTotal(),/express/i.test(fd.delivery||""),fd.state);Object.assign(o,{sub:T.sub,ship:T.ship,tax:T.tax,rate:T.rate,total:T.total});const bn=!!isBuyNow();
 LS.set("buyer",{name:fd.name,phone:fd.phone,email:fd.email,city:fd.city,address:fd.address.replace(", "+fd.address2,"").replace(/, $/,""),address2:fd.address2,state:fd.state,zip:fd.zip});
 let res={ok:false};try{res=await saveOrderToDb(o)}catch(e){}
 if(res.stock){$("#coErr").innerHTML=`<div class="note">${esc(res.msg)} <a class="textlink" href="#/cart">Go to cart →</a></div>`;btn.disabled=false;if(sbtn)sbtn.disabled=false;refreshCatalog();return}
 o.sent=res.ok;o.db=res.ok;o.mine=!!(res.ok&&user);if(res.ok)setTimeout(refreshCatalog,800);
 const ep=(S.settings.formEndpoint||"").trim();
 if(ep&&!o.sent){try{const r=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({order:o.no,total:o.total,message:orderText(o),email:fd.email||undefined,_subject:"New order "+o.no})});o.sent=r.ok}catch(e){o.sent=false}}
 LS.set("lastOrder",o);if(bn){buyNow=null;LS.set("buynow",null)}else setCart([]);location.hash="#/order";}
function viewOrder(q){
 if(q&&q.get("paid"))return viewPaid(q.get("paid"));
 const o=LS.get("lastOrder",null);if(!o)return notFound();const st=S.settings,txt=orderText(o);
 const tg=(st.telegram||"").replace(/^@/,""),vb=(st.viber||"").replace(/[^\d+]/g,"");
 return `<div class="shell section" style="max-width:760px"><div class="panel"><span class="eyebrow">${t("orderNo")}: ${esc(o.no)}</span><h1 style="font-size:36px;margin:8px 0 14px">${t("orderT")}</h1>
 ${o.sent?`<div class="okbox">${t("orderSent")}</div>${o.mine?`<p style="margin-top:14px"><a class="textlink" href="#/account/orders">View your orders →</a></p>`:""}`:`<p>${t("orderSend")}</p><textarea class="field" id="otext" readonly style="min-height:220px;font-size:13px">${esc(txt)}</textarea>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${tg?`<button class="btn primary" data-act="tg" data-u="${esc(tg)}">${t("sendTg")}</button>`:""}${st.email?`<a class="btn ${tg?"":"primary"}" href="mailto:${esc(st.email)}?subject=${encodeURIComponent((lang==="en"?"Order ":"Замовлення ")+o.no)}&body=${encodeURIComponent(txt)}">${t("sendEmail")}</a>`:""}${vb?`<a class="btn" href="viber://chat?number=${encodeURIComponent(vb)}" data-act="copyorder">${t("sendViber")}</a>`:""}<button class="btn" data-act="copyorder">${t("copy")}</button>${st.phone?`<a class="btn ghost" href="tel:${esc(st.phone.replace(/[^+\d]/g,""))}">${t("call")} ${esc(st.phone)}</a>`:""}</div>`}
 <p style="margin-top:16px"><a class="btn" href="#/track?no=${encodeURIComponent(o.no)}">Track your order</a></p><br><a class="textlink" href="#/">← ${t("backHome")}</a></div></div>`}
/* ===== online payment (Stripe) — module is switched on in Seller Central → Settings ===== */
const PAY_FN=SB_URL+"/functions/v1/";
async function startPayment(fd){
 const items=coLines().map(l=>({id:l.p.id,qty:l.qty,...(l.opt?{opt:l.opt}:{})}));
 const customer={name:fd.name,phone:fd.phone,email:fd.email,delivery:fd.delivery,city:fd.city,state:fd.state,zip:fd.zip,address:fd.address,address2:fd.address2||null,comment:fd.comment||null,payment:"Card (Stripe)"};
 let token=SB_KEY;try{const{data}=await sb.auth.getSession();if(data&&data.session)token=data.session.access_token}catch(e){}
 try{const r=await fetch(PAY_FN+"payments-checkout",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+token},body:JSON.stringify({customer,items,return_url:location.origin+location.pathname})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.url){LS.set("pendingPay",{id:d.id,buyNow:!!isBuyNow(),at:Date.now()});location.href=d.url;return{ok:true}}
  const m=String(d.error||"");let x=m.match(/OUT_OF_STOCK:(.+):(\d+)/);if(x)return{ok:false,stock:true,msg:esc(+x[2]>0?`Only ${x[2]} left of “${x[1]}”. Please update the quantity in your cart.`:`“${x[1]}” just sold out. Please remove it from your cart.`)};
  x=m.match(/QTY_LIMIT:(.+):(\d+)/);if(x)return{ok:false,stock:true,msg:esc(`You can order up to ${x[2]} of “${x[1]}” per order. Please lower the quantity in your cart.`)};
  x=m.match(/BAD_FIELD:(\w+)/);if(x)return{ok:false,msg:`Please check your ${esc(x[1])}.`};
  x=m.match(/UNAVAILABLE:(.+)/);if(x)return{ok:false,stock:true,msg:esc(`“${x[1]}” is no longer available. Please remove it from your cart.`)};
  if(/OPTION_REQUIRED/.test(m))return{ok:false,stock:true,msg:"The options for one of the items have changed. Please remove it from your cart and add it again."};
  return{ok:false,msg:`Online payment is temporarily unavailable. Please try again in a few minutes or <a class="textlink" href="#/contacts">contact us</a>.`}}
 catch(e){return{ok:false,msg:"Can’t reach the payment page. Check your connection and try again."}}}
function viewPaid(id){setTimeout(()=>pollPaid(id,0),0);
 return `<div class="shell section" style="max-width:760px"><div class="panel" id="paidBox"><span class="eyebrow">Payment</span><h1 style="font-size:32px;margin:8px 0 14px">Thank you! Confirming your payment…</h1><p class="muted">This usually takes a few seconds. Please don’t close this page.</p></div></div>`}
async function pollPaid(id,n){const box=$("#paidBox");if(!box)return;let d={};
 try{const r=await fetch(PAY_FN+"payments-status?id="+encodeURIComponent(id),{headers:{apikey:SB_KEY}});d=await r.json()}catch(e){}
 if(d.status==="paid"&&d.order_no){Trk.purchase(d.order_no,null);const p=LS.get("pendingPay",null);if(p&&p.id===id){if(p.buyNow){buyNow=null;LS.set("buynow",null)}else setCart([]);LS.set("pendingPay",null)}
  box.innerHTML=`<span class="eyebrow">Order ${esc(d.order_no)}</span><h1 style="font-size:34px;margin:8px 0 14px">Thank you — your order is confirmed!</h1><div class="okbox">Payment received. We’ll email you when your order ships.</div><p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn primary" href="#/track?no=${encodeURIComponent(d.order_no)}">Track your order</a>${user?`<a class="btn" href="#/account/orders">My orders & invoice</a>`:""}<a class="btn ghost" href="#/">${t("backHome")}</a></p>`;setTimeout(refreshCatalog,800);return}
 if(d.status==="failed"){box.innerHTML=`<h1 style="font-size:30px;margin:0 0 12px">We couldn’t complete your order</h1><div class="note">An item sold out while you were paying, so we refunded your payment in full. It can take 5–10 business days to appear.</div><p style="margin-top:14px"><a class="btn" href="#/cart">Back to cart</a> <a class="btn ghost" href="#/contacts">Contact us</a></p>`;return}
 if(n<40)setTimeout(()=>pollPaid(id,n+1),n<10?1500:3000);
 else box.innerHTML=`<h1 style="font-size:30px;margin:0 0 12px">Payment received — we’re finishing your order</h1><p>It’s taking a little longer than usual. You’ll get an email confirmation shortly${user?`, and the order will appear in <a class="textlink" href="#/account/orders">My orders</a>`:""}.</p><p class="small muted">Reference: ${esc(id)}</p>`}
function viewFavs(){const L=favs.map(prod).filter(p=>p&&p.active);return `<div class="page-head"><div class="shell"><h1>${t("favorites")}</h1></div></div><div class="shell section">${L.length?`<div class="grid">${L.map(card).join("")}</div>`:`<div class="empty"><b>${t("favEmpty")}</b>${t("favEmptyS")}</div>`}</div>`}
function viewText(title,text){return `<div class="page-head"><div class="shell"><h1>${esc(title)}</h1></div></div><div class="shell section"><div class="prose">${esc(text)}</div></div>`}
function viewContacts(){const c=S.settings;const r=(l,v,h)=>v?`<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line)"><span class="muted">${l}</span>${h?`<a class="textlink" href="${h}">${esc(v)}</a>`:`<b>${esc(v)}</b>`}</div>`:"";
 const nm=(user&&((profile&&profile.full_name)||(user.user_metadata&&user.user_metadata.full_name)))||LS.get("ctName",""),em=(user&&user.email)||LS.get("ctEmail","");
 return `<div class="page-head"><div class="shell"><h1>${t("contacts")}</h1><p>Questions about an order or a product? Send us a message.</p></div></div><div class="shell section contactgrid">
 <div class="panel"><h2>Contact us</h2><form class="stack" data-form="contact" data-captcha="contact" novalidate><div class="form"><div><label>Name <span class="req">*</span></label><input class="field" name="name" autocomplete="name" maxlength="120" value="${esc(nm)}" required></div><div><label>Email <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" value="${esc(em)}" required></div><div class="full"><label>Order number (optional)</label><input class="field" name="order_no" maxlength="40" placeholder="CHV-…"></div><div class="full"><label>Message <span class="req">*</span></label><textarea class="field" name="body" maxlength="5000" required style="min-height:140px"></textarea></div></div><input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"><div id="ctMsg"></div><button class="btn primary">Send message</button></form></div>
 <div class="panel"><h2>Other ways to reach us</h2>${r(t("phone"),c.phone,"tel:"+(c.phone||"").replace(/[^+\d]/g,""))}${r(t("email"),c.email,"mailto:"+c.email)}${r("Instagram",c.instagram,"https://instagram.com/"+(c.instagram||"").replace(/^@/,""))}${r(t("hours"),c.hours)}${c.address?`<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line);align-items:flex-start"><span class="muted">Address</span><span style="text-align:right">${esc(c.address).replace(/\n/g,"<br>")}</span></div>`:""}</div></div>`}

/* ===== checkout helpers ===== */
function stateCode(v){v=String(v||"").trim();if(!v)return"";const u=v.toUpperCase();const f=US_STATES.find(([c,n])=>c===u||n.toUpperCase()===u);return f?f[0]:""}

/* ===== order tracking ===== */
const fmtDay=s=>{if(!s)return"";const[y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})};
function payLine(o){const k=o.payment_status;if(!k||o.status==="cancelled")return"";return k==="unpaid"?"":k==="paid"?`<div class="otrk-pay paid">Payment received — thank you!</div>`:`<div class="otrk-pay">${k==="refunded"?"Refunded":"Partially refunded"}. Refunds can take 5–10 business days to appear.</div>`}
function orderTracker(o){
 if(o.status==="cancelled"||o.status==="returned")return payLine(o)+ `<div class="otrk-off">${o.status==="cancelled"?"This order was cancelled."+(["paid","partially_refunded"].includes(o.payment_status)?" Your payment will be refunded to the original payment method within 5 business days.":""):"This order was returned."}${o.status==="returned"?" Your refund is being processed.":""}</div>`;
 const steps=[["new","Order received"],["confirmed","Preparing"],["shipped","Shipped"],["completed","Delivered"]],paid=["paid","partially_refunded"].includes(o.payment_status);
 const P=o.shipments||[],part=o.status==="confirmed"&&P.length>0;
 const idx=o.status==="completed"?3:o.status==="shipped"||part?2:o.status==="new"?0:1;
 const tu=o.tracking_number?trackUrl(o.carrier,o.tracking_number):"";
 const pk=P.length>1||part?`<div class="otrk-pkgs">${P.map(s=>{const u=trackUrl(s.carrier,s.tracking);return `<div class="otrk-pkg"><div><b>Package ${s.n}${part?"":" of "+P.length}</b> <span class="muted small">· shipped ${fmtDate(s.shipped_at)}${s.eta&&o.status!=="completed"?` · arriving ${fmtDay(s.eta)}`:""}</span></div>
  <div class="small">${(s.items||[]).map(l=>{const it=(o.items||[])[l.i]||{};return `${esc(it.name||"Item")} × ${l.qty}`}).join(", ")}</div>
  <div class="small">${esc(enVal(s.carrier||""))}${s.tracking?` · <b>${esc(s.tracking)}</b>`:""}${u?` <a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">Track package ↗</a>`:""}</div></div>`}).join("")}
  ${part?`<p class="small muted" style="margin:4px 0 0">The remaining items will ship separately — we’ll add their tracking number here.</p>`:""}</div>`:"";
 return payLine(o)+`<ol class="otrk" aria-label="Order progress">${steps.map(([k,l],i)=>`<li class="${i<idx?"done":i===idx?"cur"+(k!=="confirmed"&&!part?" done":""):""}"${i===idx?' aria-current="step"':""}><span class="dot" aria-hidden="true">${i<idx||(i===idx&&k!=="confirmed"&&!part)?"✓":""}</span><b>${k==="shipped"&&part?"Partially shipped":l}</b>${k==="new"&&o.created_at?`<small>${fmtDate(o.created_at)}</small>`:k==="shipped"&&o.shipped_at?`<small>${fmtDate(o.shipped_at)}</small>`:k==="completed"&&o.delivered_at?`<small>${fmtDate(o.delivered_at)}</small>`:k==="completed"&&o.delivery_eta?`<small>${o.delayed_at&&o.status==="shipped"?"Now expected":"Expected"} ${fmtDay(o.delivery_eta)}</small>`:""}</li>`).join("")}</ol>
 ${o.status==="shipped"&&o.delayed_at?`<div class="otrk-eta otrk-late">Your delivery is running late${o.delay_reason?` — ${esc(o.delay_reason)}`:""}.${o.delivery_eta?` New estimated delivery: <b>${fmtDay(o.delivery_eta)}</b>.`:""} Sorry for the wait!</div>`:o.status!=="completed"&&o.delivery_eta?`<div class="otrk-eta">Estimated delivery: <b>${fmtDay(o.delivery_eta)}</b></div>`:o.status==="completed"&&o.delivered_at?`<div class="otrk-eta">✓ Delivered on <b>${fmtDate(o.delivered_at)}</b></div>`:""}
 ${pk?pk:o.tracking_number||o.carrier&&idx>=2?`<div class="otrk-num">${o.carrier?`Shipped with <b>${esc(enVal(o.carrier))}</b>`:"Tracking number"}${o.tracking_number?`${o.carrier?" · ":": "}<b>${esc(o.tracking_number)}</b>`:""}${tu?` <a class="btn sm" href="${esc(tu)}" target="_blank" rel="noopener">Track package ↗</a>`:""}</div>${!tu&&idx<3?`<p class="small muted" style="margin:6px 0 0">This delivery service doesn’t offer online tracking. We’ll update the status here once it’s delivered.</p>`:""}`:idx<2?`<p class="small muted" style="margin:8px 0 0">${orderLead(o)?`Made to order — ships in ${leadTxt(orderLead(o))}. We’ll add a tracking number here as soon as it ships.`:"We’ll add a tracking number here as soon as your order ships (usually within 1–2 business days)."}</p>`:""}`}
function viewTrack(q){
 const lo=LS.get("lastOrder",null),no=q.get("no")||"",em=(lo&&lo.no===no&&lo.c&&lo.c.email)||(user&&user.email)||"";
 if(no&&em)setTimeout(()=>{const f=$('[data-form="track"]');f&&f.requestSubmit()},0);
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / Track your order</div><h1>Track your order</h1><p>Enter your order number and the email you used at checkout.</p></div></div>
 <div class="shell section" style="max-width:760px"><form class="panel stack" data-form="track" novalidate><div class="form"><div><label>Order number <span class="req">*</span></label><input class="field" name="no" placeholder="CHV-261124-1234" value="${esc(no)}" autocomplete="off" required></div><div><label>${t("email")} <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" value="${esc(em)}" required></div></div>
 <button class="btn primary">Find my order</button>${user?`<p class="small muted" style="margin:0">Signed in? All your orders are in <a class="textlink" href="#/account/orders">My orders</a>.</p>`:""}</form><div id="trackRes"></div></div>`}
async function trackSubmit(f){
 const no=String(f.no.value||"").trim(),email=String(f.email.value||"").trim(),box=$("#trackRes");
 if(!no||!email){box.innerHTML=`<div class="note" style="margin-top:14px">Please enter your order number and email.</div>`;return}
 if(!sb){box.innerHTML=`<div class="note" style="margin-top:14px">Tracking is unavailable right now. Please contact us.</div>`;return}
 const b=f.querySelector("button.primary");b.disabled=true;const{data,error}=await sb.rpc("track_order",{p_no:no,p_email:email});b.disabled=false;
 if(error||!data){box.innerHTML=`<div class="note" style="margin-top:14px">We couldn’t find an order with that number and email. Please check both — the order number is in your confirmation and starts with CHV-.</div>`;return}
 box.innerHTML=`<div class="panel" style="margin-top:16px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><span class="eyebrow">Order ${esc(data.order_no)}</span><div class="muted small">Placed ${fmtDate(data.created_at)}${data.delivery?" · "+esc(data.delivery):""}</div></div><b>${money(data.total)}</b></div>
 ${orderTracker(data)}<div class="otrk-items">${(data.items||[]).map(i=>`<div class="row small ${liveQty(i)?"":"odcanc"}"><span>${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""} × ${liveQty(i)||+i.qty||0}${+i.cancelled_qty?` ${oCancNote(i)}`:""}${(prod(i.id)||{}).sku?` <span class="muted">· Item # ${esc(prod(i.id).sku)}</span>`:""}</span><span>${money((+i.price||0)*liveQty(i))}</span></div>`).join("")}</div>
 ${data.return&&data.return.status!=="rejected"?retStatus(data.return):""}
 ${canCancel(data)?`<div class="oacts"><button class="btn sm" data-act="cancelopen" data-no="${esc(data.order_no)}">✕ Cancel order</button></div>${cancelForm(data,email)}`:canReturn(data)&&!(data.return&&data.return.status!=="rejected")?(()=>{const g={...data,id:"g-"+data.order_no};return `<div class="oacts"><button class="btn sm" data-act="retopen" data-id="${esc(g.id)}">↩ Return items</button></div>${retForm(g,email)}`})():["new","confirmed","shipped"].includes(data.status)?`<p class="small muted" style="margin:10px 0 0">↩ Returns open once your order is delivered — within ${shipCfg().days} days of delivery.</p>`:""}
 <p class="small muted" style="margin:12px 0 0">Questions about this order? <a class="textlink" href="#/contacts">Contact us</a> and include your order number.</p></div>`}
/* ===== reviews on the product page ===== */
function reviewsHtml(p){
 const R=revsOf(p.id).slice().sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)),r=rating(p.id);
 const dist=[5,4,3,2,1].map(s=>[s,R.filter(x=>+x.rating===s).length]);
 if(!r)return `<section class="reviews none" id="reviews"><h2>Customer reviews</h2><div class="rvnone"><div><b>No reviews yet</b><p>Bought this product? Tell others what it’s like.</p></div><div class="revcta">${revFormHtml(p)}</div></div></section>`;
 /* the 5-star scale makes sense only with several reviews */
 return `<section class="reviews" id="reviews"><h2>Customer reviews</h2><div class="revgrid"><div class="revsum"><div class="revbig">${r.avg.toFixed(1)}<small> out of 5</small></div>${stars(r.avg,22)}<p class="muted small">${r.n} ${r.n===1?"review":"reviews"}</p>${r.n>=5?dist.map(([s,n])=>`<div class="distrow"><span>${s} star</span><div class="bar"><i style="width:${Math.round(n/r.n*100)}%"></i></div><span class="muted">${Math.round(n/r.n*100)}%</span></div>`).join(""):""}
 <div class="revcta">${revFormHtml(p)}</div></div>
 <div class="revlist">${R.map(x=>`<article class="rev"><div class="rtop">${stars(+x.rating,15)}${x.title?`<b class="rt">${esc(x.title)}</b>`:""}</div><div class="rmeta">${esc(x.name)}${x.verified?` · <span class="verified">✓ Verified purchase</span>`:""} · ${fmtDate(x.created_at)}</div><p>${esc(x.body)}</p></article>`).join("")}</div></div></section>`}
function revFormHtml(p){
 if(!sb)return `<p class="small muted">Reviews are unavailable right now.</p>`;
 if(!user)return `<p class="small">Share your thoughts with other customers.</p><a class="btn block" href="#/account" data-act="revlogin" data-id="${p.id}">Sign in to write a review</a>`;
 const nm=(profile&&profile.full_name)||(user.user_metadata&&user.user_metadata.full_name)||"";
 return `<p class="small">Share your thoughts with other customers.</p><button class="btn block" data-act="revopen">Write a review</button><form class="revform stack" data-form="review" data-id="${p.id}" hidden novalidate>
 <div><label class="lbl">Your rating <span class="req">*</span></label><div class="starpick" role="radiogroup" aria-label="Your rating">${[5,4,3,2,1].map(i=>`<label title="${i} star${i>1?"s":""}"><input type="radio" name="rating" value="${i}"><span aria-hidden="true">★</span><b class="sr">${i} star${i>1?"s":""}</b></label>`).join("")}</div></div>
 <div><label class="lbl">Headline</label><input class="field" name="title" maxlength="120" placeholder="What’s most important to know?"></div>
 <div><label class="lbl">Your review <span class="req">*</span></label><textarea class="field" name="body" maxlength="3000" placeholder="What did you like or dislike? How do you use it?"></textarea></div>
 <div><label class="lbl">Name shown with your review <span class="req">*</span></label><input class="field" name="name" maxlength="60" value="${esc(nm)}" autocomplete="given-name"></div>
 <div id="revMsg"></div><button class="btn primary block">Submit review</button><p class="help" style="margin:0">Reviews appear after a quick check. Please don’t share personal information.</p></form>`}
async function submitReview(f){
 const fd=Object.fromEntries(new FormData(f)),m=$("#revMsg"),rating=+fd.rating,body=String(fd.body||"").trim(),name=String(fd.name||"").trim(),title=String(fd.title||"").trim()||null;
 const err=x=>{m.innerHTML=`<div class="note">${x}</div>`};
 if(!rating)return err("Please choose a star rating.");if(body.length<10)return err("Please write a few more words (at least 10 characters).");if(!name)return err("Please enter the name to show with your review.");
 const b=f.querySelector("button.primary");b.disabled=true;
 const{error}=await sb.from("reviews").insert({product_id:f.dataset.id,rating,title,body,name});b.disabled=false;
 if(error)return err(/duplicate|unique/i.test(error.message)?"You’ve already reviewed this product — thank you!":/TOO_MANY/.test(error.message)?"You’ve posted several reviews today. Please try again tomorrow.":"Couldn’t send your review. Please try again.");
 f.outerHTML=`<div class="okbox">Thank you, ${esc(name.split(" ")[0])}! Your review was sent and will appear here after a quick check.</div>`}

/* ===== legal pages & brand story ===== */
function fillTokens(txt){const s=S.settings;return String(txt||"").replace(/\{store\}/g,s.name||"").replace(/\{email\}/g,s.email||"").replace(/\{returnDays\}/g,String(shipCfg().days)).replace(/\{address\}/g,String(s.address||"[Business address]").replace(/\s*\n\s*/g,", ")).replace(/\{site\}/g,(typeof SITE_URL!=="undefined"?SITE_URL:location.origin))}
function richText(txt){
 const blocks=fillTokens(txt).replace(/\r/g,"").split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean);
 const inline=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g,'<a class="textlink" href="mailto:$1">$1</a>').replace(/\[([^\]]+)\]\((#\/[\w\/?=&;%.-]*|https:\/\/[^\s)"]+)\)/g,(m,x,u)=>`<a class="textlink" href="${u}"${u[0]==="#"?"":' target="_blank" rel="noopener"'}>${x}</a>`);
 const one=b=>{if(!b)return"";if(b.startsWith("## ")){const i=b.indexOf("\n");return `<h2>${inline(i<0?b.slice(3):b.slice(3,i))}</h2>`+(i<0?"":one(b.slice(i+1).trim()))}const L=b.split("\n");if(L.every(l=>/^- /.test(l)))return `<ul>${L.map(l=>`<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;return `<p>${L.map(inline).join("<br>")}</p>`};
 return blocks.map(one).join("")}
function viewLegal(k){const T={privacy:["Privacy Policy","privacyText"],terms:["Terms of Service","termsText"],returns:["Returns & Refunds","returnsText"]}[k];
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / ${esc(T[0])}</div><h1>${esc(T[0])}</h1></div></div><div class="shell section"><div class="legal">${richText(S.settings[T[1]])}</div><p class="small muted" style="margin-top:30px">Other policies: ${[["returns","Returns & refunds"],["privacy","Privacy policy"],["terms","Terms of service"],["delivery","Shipping & payment"]].filter(x=>x[0]!==k).map(([h,l])=>`<a class="textlink" href="#/${h}">${l}</a>`).join(" · ")}</p></div>`}
/* Returns page: the text comes from settings (returnsText). «## Title» = section (a number at the start becomes a badge),
   lines «= value | caption» = key facts on top, a list where every item starts with **bold** = cards */
function viewReturns(){const raw=String(S.settings.returnsText||"").replace(/\r/g,""),P=raw.split(/^## /m),facts=[],intro=(P.shift()||"").split("\n").filter(l=>{const m=l.match(/^= (.+?)\s*\|\s*(.+)$/);if(m)facts.push([fillTokens(m[1]),fillTokens(m[2])]);return !m}).join("\n");
 const upd=(intro.match(/^Last updated:.*$/m)||[""])[0],lead=intro.replace(upd,"").trim();
 const secs=P.map(b=>{const i=b.indexOf("\n"),h=(i<0?b:b.slice(0,i)).trim(),m=h.match(/^(\d+)\.\s*(.+)$/);
  const html=richText(i<0?"":b.slice(i+1)).replace(/<ul>((?:<li>.*?<\/li>)+)<\/ul>/g,(x,l)=>{const it=l.split("</li>").filter(Boolean);return it.length>1&&it.every(y=>y.startsWith("<li><b>"))?`<ul class="rpcards">${l}</ul>`:x});return{n:m?m[1]:"",t:fillTokens(m?m[2]:h),html}});
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / Return policy</div><h1>Return policy</h1></div></div>
 <div class="shell section rpwrap">${lead?`<div class="rplead legal">${richText(lead)}</div>`:""}
 ${facts.length?`<div class="rpfacts">${facts.map(([v,c])=>`<div><b>${esc(v)}</b><span>${esc(c)}</span></div>`).join("")}</div>`:""}
 <div class="rpcta"><a class="btn primary" href="#/account/orders">Start a return</a><a class="btn" href="#/track">Ordered as a guest? Track your order</a></div>
 <div class="rpgrid"><nav class="rptoc" aria-label="On this page"><b>On this page</b>${secs.map((s,i)=>`<button type="button" data-rpgo="${i}">${s.n?s.n+". ":""}${esc(s.t)}</button>`).join("")}</nav>
 <div class="rpmain legal">${secs.map((s,i)=>`<section class="rpsec" id="rp-${i}" tabindex="-1"><h2>${s.n?`<span class="rpn" aria-hidden="true">${s.n}</span>`:""}${esc(s.t)}</h2>${s.html}</section>`).join("")}${upd?`<p class="small muted">${esc(upd)}</p>`:""}
 <p class="small muted" style="margin-top:8px">Other policies: ${[["privacy","Privacy policy"],["terms","Terms of service"],["delivery","Shipping & payment"]].map(([h,l])=>`<a class="textlink" href="#/${h}">${l}</a>`).join(" · ")}</p></div></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-rpgo]"),s=b&&document.getElementById("rp-"+b.dataset.rpgo);if(s){s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});s.focus({preventScroll:true})}});
/* FAQ: settings.faqText — «# Group», «## Question», then the answer; [text](#/page) is a link. Search filters questions as you type. */
function faqParse(){const G=[];let g=null,q=null;String(S.settings.faqText||"").replace(/\r/g,"").split("\n").forEach(l=>{let m;if(m=l.match(/^##\s+(.+)$/)){if(!g)G.push(g={t:"",q:[]});g.q.push(q={t:m[1].trim(),a:[]})}else if(m=l.match(/^#\s+(.+)$/)){G.push(g={t:m[1].trim(),q:[]});q=null}else if(q)q.a.push(l)});
 return G.filter(x=>x.q.length).map(x=>({t:x.t,q:x.q.map(y=>({t:fillTokens(y.t),a:y.a.join("\n").trim()}))}))}
function viewFaq(){const G=faqParse();
 return `<div class="page-head faqhead"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / FAQ</div><h1>How can we help?</h1><label class="faqsearch">${ICON.search}<input id="faqQ" type="search" placeholder="Search: returns, tracking, shipping…" autocomplete="off" aria-label="Search questions"></label></div></div>
 <div class="shell section faqgrid"><nav class="rptoc faqtoc" aria-label="FAQ topics"><b>Topics</b>${G.map((g,i)=>g.t?`<button type="button" data-faqgo="${i}">${esc(g.t)}</button>`:"").join("")}</nav>
 <div class="faqmain">${G.map((g,i)=>`<section class="faqsec" id="faq-${i}" tabindex="-1">${g.t?`<h2>${esc(g.t)}</h2>`:""}${g.q.map(q=>`<details class="faqq"><summary>${esc(q.t)}</summary><div class="legal">${richText(q.a)}</div></details>`).join("")}</section>`).join("")}
 <p class="faqnone" hidden role="status">No questions match your search. Ask us in the chat — we’ll be happy to help.</p>
 <div class="faqhelp"><div><h2>Still have a question?</h2><p>We reply ${S.settings.hours?esc(S.settings.hours):"every business day"}.</p></div><div class="faqbtns"><button type="button" class="btn primary" data-faqchat>Chat with us</button><a class="btn" href="#/contacts">Contact us</a><a class="btn" href="#/track">Track your order</a></div></div></div></div>`}
document.addEventListener("click",e=>{const c=e.target.closest;if(!c)return;const b=e.target.closest("[data-faqgo]");if(b){const s=document.getElementById("faq-"+b.dataset.faqgo);if(s){s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});s.focus({preventScroll:true})}}if(e.target.closest("[data-faqchat]")&&$("#chatBtn"))Chat.toggle(true)});
document.addEventListener("input",e=>{if(e.target.id!=="faqQ")return;const w=e.target.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;document.querySelectorAll(".faqsec").forEach(s=>{let k=0;s.querySelectorAll(".faqq").forEach(d=>{const on=w.every(x=>d.textContent.toLowerCase().includes(x));d.hidden=!on;if(on)k++;if(w.length&&on&&!d.open){d.open=true;d.dataset.auto="1"}if(!w.length&&d.dataset.auto){d.open=false;delete d.dataset.auto}});s.hidden=!k;n+=k});document.querySelector(".faqnone").hidden=!!n});
function viewAbout(){
 const s=S.settings,paras=String(s.aboutStory||s.aboutText||"").replace(/\r/g,"").split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
 const vals=String(s.aboutValues||"").split("\n").map(x=>x.split("|").map(y=>y.trim())).filter(x=>x.length>=2&&x.join("")).map(x=>x.length>=3?x:["",x[0],x[1]]).filter(x=>x[1]||x[2]);
 const img=s.aboutImage||s.heroImage||PHOTO.hero;
 return `<section class="about-hero"><div class="shell about-grid"><div><h1>${esc(s.aboutTitle||"About us")}</h1>${s.aboutIntro?`<p class="lead">${esc(s.aboutIntro)}</p>`:""}<div class="hero-cta"><a class="btn primary" href="#/shop">Shop all products</a><a class="btn" href="#/contacts">Contact us</a></div></div><div class="about-img"><img src="${esc(img)}" alt=""></div></div></section>
 ${paras.length?`<section class="section"><div class="shell about-story">${paras.map((p,i)=>i===0?`<p class="first">${esc(p)}</p>`:`<p>${esc(p)}</p>`).join("")}</div></section>`:""}
 ${vals.length?`<section class="section alt"><div class="shell"><div class="section-head"><div><h2>How we work</h2></div></div><div class="values">${vals.map(([i,ti,tx])=>`<div class="value"><b>${esc(ti||"")}</b><p>${esc(tx||"")}</p></div>`).join("")}</div></div></section>`:""}
 <section class="section"><div class="shell about-cta"><h2>${esc(s.aboutCta||"Make your home a little cozier")}</h2><p>Have a question about a product or an order? We read every message — <a class="textlink" href="#/contacts">get in touch</a>.</p><a class="btn primary" href="#/shop">Browse all products</a></div></section>`}
/* ===== SEO tags (title, description, social preview, product data for Google) ===== */
function setMetaTag(attr,key,val){let m=document.head.querySelector(`meta[${attr}="${key}"]`);if(!m){m=document.createElement("meta");m.setAttribute(attr,key);document.head.appendChild(m)}m.setAttribute("content",val||"")}
function applySeo(parts,q){const st=S.settings,base=st.name||"CozyHouseVibe",clip=(x,n)=>{x=String(x||"").replace(/\s+/g," ").trim();return x.length>n?x.slice(0,n-1).trim()+"…":x};
 let title=st.seoTitle||base+(st.tagline?" — "+st.tagline:""),desc=st.seoDescription||st.heroText||"",img=st.heroImage||"",ld=null;const pg=parts[0]||"";
 if(pg==="product"){const p=prod(parts[1]);if(p&&p.active){title=p.seoTitle||p.name+" | "+base;desc=p.seoDesc||p.short||p.desc||"";img=img0(p);const r=rating(p.id);
  ld={"@context":"https://schema.org","@type":"Product",name:p.name,sku:p.sku||undefined,description:clip(p.desc||p.short,500),image:(p.images||[]).filter(u=>/^https?:/.test(u)).slice(0,5),brand:{"@type":"Brand",name:p.brand||base},offers:{"@type":"Offer",priceCurrency:"USD",price:String(p.price),availability:"https://schema.org/"+(p.stock>0?(leadOf(p)?"MadeToOrder":"InStock"):"OutOfStock"),url:location.href},...(r?{aggregateRating:{"@type":"AggregateRating",ratingValue:r.avg.toFixed(1),reviewCount:r.n}}:{})}}}
 else if(pg==="shop"){const c=catOf(q.get("cat"));title=c&&c.seoTitle||(c?c.name:"All products")+" | "+base;desc=c?c.seoDesc||c.desc||`Shop ${c.name.toLowerCase()} at ${base}: ${clip(desc,110)}`:desc}
 else if(pg==="faq"){title="FAQ | "+base;desc="Answers about orders, shipping, returns and refunds at "+base;const plain=x=>{const d=document.createElement("div");d.innerHTML=richText(x);return d.textContent.trim()};ld={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqParse().flatMap(g=>g.q).map(q=>({"@type":"Question",name:q.t,acceptedAnswer:{"@type":"Answer",text:plain(q.a)}}))}}
 else if((pg==="paintings"||pg==="handwoven")&&!parts[1]){const A=artCfg(pg==="handwoven"?"weave":"paint"),ac=catOf(ART_K[pg==="handwoven"?"weave":"paint"].cat);title=ac&&ac.seoTitle||(pg==="handwoven"?"Handwoven decor made to order":"Custom paintings from your photo")+" | "+base;desc=ac&&ac.seoDesc||A.lead;const w=(Paint.works||[])[0];if(w)img=w.image}
 else if(pg){const T={paintings:"Your painting request",handwoven:"Your request",about:"Our story",contacts:"Contact us",delivery:"Shipping & payment",returns:"Returns & refunds",privacy:"Privacy policy",terms:"Terms of service",track:"Track your order",faq:"FAQ"};if(T[pg])title=T[pg]+" | "+base}
 document.title=clip(title,70);desc=clip(desc,160);setMetaTag("name","description",desc);setMetaTag("property","og:title",document.title);setMetaTag("property","og:description",desc);setMetaTag("property","og:type",pg==="product"?"product":"website");if(/^https?:/.test(img))setMetaTag("property","og:image",img);
 let s=document.getElementById("ldjson");if(ld){if(!s){s=document.createElement("script");s.type="application/ld+json";s.id="ldjson";document.head.appendChild(s)}s.textContent=JSON.stringify(ld).replace(/</g,"\\u003c")}else if(s)s.remove()}
function notFound(){return `<div class="shell section"><div class="empty"><b>404</b>${lang==="en"?"Page not found.":"Сторінку не знайдено."}<br><br><a class="btn" href="#/">${t("backHome")}</a></div></div>`}

/* ===== contact form ===== */
async function sendContact(f){
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary"),msg=$("#ctMsg");
 if(fd.website)return; // honeypot
 const name=String(fd.name||"").trim(),email=String(fd.email||"").trim(),body=String(fd.body||"").trim(),order_no=String(fd.order_no||"").trim()||null;
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||body.length<2){msg.innerHTML=`<div class="note">Please enter your name, a valid email and a message.</div>`;return}
 if(!sb){msg.innerHTML=`<div class="note">Can’t send right now. Please email us instead.</div>`;return}
 btn.disabled=true;const captcha=await Captcha.pass(f);const{error}=await sb.from("messages").insert({name,email,body,order_no,...(captcha?{captcha}:{})});btn.disabled=false;
 if(error){msg.innerHTML=`<div class="note">${/TOO_MANY/.test(error.message)?"You’ve sent several messages already. We’ll get back to you soon.":/CAPTCHA/.test(error.message)?"We couldn’t confirm you’re not a robot. Please wait a moment and try again.":"Couldn’t send your message. Please try again or email us."}</div>`;return}
 LS.set("ctName",name);LS.set("ctEmail",email);
 f.innerHTML=`<div class="okbox">Thanks, ${esc(name.split(" ")[0])}! Your message was sent. We usually reply within one business day.</div>`}

/* ===== router ===== */
let lastPath="";
function render(){
 if(location.hash&&!location.hash.startsWith("#/")){/* Facebook login appends #_=_ — not a route */history.replaceState(null,"",location.pathname+location.search+(LS.get("afterLogin","")||"#/"))}
 const h=location.hash.slice(1)||"/";const[path,qs]=h.split("?");const q=new URLSearchParams(qs||"");const parts=path.split("/").filter(Boolean);
 if(parts[0]==="shop"&&!q.get("q")&&!q.get("all")){const ak=Object.keys(ART_K).find(k=>ART_K[k].cat===q.get("cat"));if(ak&&Paint.on(ak)){location.replace("#/"+ART_K[ak].path);return}}
 document.body.classList.toggle("invoice-mode",path.startsWith("/account/invoice"));document.body.classList.toggle("art-mode",Object.values(ART_K).some(k=>k.path===parts[0]));/* custom art ships from abroad: no shop-wide shipping bars there */markNav(path);hsClose();hsSync(path,q);let html;
 html=({"":()=>viewHome(),shop:()=>viewShop(q),product:()=>viewProduct(parts[1]),cart:viewCart,checkout:viewCheckout,order:()=>viewOrder(q),favorites:viewFavs,account:()=>viewAccount(parts),delivery:()=>viewText(t("delivery"),S.settings.deliveryText),about:viewAbout,contacts:viewContacts,track:()=>viewTrack(q),privacy:()=>viewLegal("privacy"),terms:()=>viewLegal("terms"),returns:viewReturns,faq:viewFaq,paintings:()=>Paint.view(parts,q),handwoven:()=>Paint.view(parts,q)}[parts[0]||""]||notFound)();
 if(html!==undefined&&html!=="")app.innerHTML=html;
 if((parts[0]==="paintings"||parts[0]==="handwoven")&&!parts[1])Paint.after();
 catZoom(); if(path!==lastPath)window.scrollTo(0,0);lastPath=path;if(parts[0]==="product"&&q.get("review")==="1")setTimeout(()=>{const r=$("#reviews");r&&r.scrollIntoView({behavior:"smooth"})},120);applySeo(parts,q);Trk.page(parts);
}

/* ===== events ===== */
document.addEventListener("click",e=>{
 if(e.target.id==="qv"){closeLayers();return}
 if((!e.target.closest("#acctWrap")||e.target.closest("#acctMenu a")))closeAcct();
 const el=e.target.closest("[data-act]");if(!el)return;const a=el.dataset.act,id=el.dataset.id;
 const H={
  menu:()=>{const M=$("#mnav");M.innerHTML=`<div class="dhead"><h3>Shop by category</h3><button class="iconbtn" data-act="closeall" aria-label="${t("close")}" data-autofocus>${X}</button></div><nav class="mnavlist">${$("#nav").innerHTML.replace(/ id="navAcct"/,"")}</nav>`;M.querySelectorAll(".navhid").forEach(e=>e.classList.remove("navhid"));const mo=M.querySelector(".navmore");mo&&mo.remove();const a=M.querySelector(".navitem .active");a&&a.closest(".navitem").classList.add("open");openLayer("mnav")},
  navexp:()=>{const it=el.closest(".navitem"),on=it.classList.toggle("open");el.setAttribute("aria-expanded",on)},
  lang:()=>{lang=lang==="en"?"uk":"en";LS.set("lang",lang);document.documentElement.lang=lang==="en"?"en":"uk";chrome();render()},
  fav:()=>{e.preventDefault();toggleFav(id)},add:()=>{e.preventDefault();addToCart(id)},
  addq:()=>{const r=readOpts(prod(id),"pdp");if(r.ok)addToCart(id,Math.max(1,parseInt($("#pq").value)||1),r.opt)},
  fbtadd:()=>fbtAdd(),
  carmove:()=>{e.preventDefault();carMove(el.closest(".car"),+el.dataset.d)},
  cargo:()=>{e.preventDefault();const c=el.closest(".car")||document.querySelector(`.car[data-car="${el.dataset.car}"]`);carGo(c,+el.dataset.i)},
  lbopen:()=>{const c=el.closest(".car");lightbox([...c.querySelectorAll(".carslide img")].map(i=>i.getAttribute("src")),+el.dataset.i,c.dataset.alt||"")},
  lbclose:()=>closeLightbox(),
  wallp:()=>{const p=prod(id);if(p&&p.wall)Wall.open({img:p.wall.img,w:p.wall.w,h:p.wall.h,name:p.name})},
  buynow:()=>{const sc=el.dataset.scope,r=readOpts(prod(id),sc);if(!r.ok)return;const q=parseInt(($(sc==="qv"?"#qvq":"#pq")||{}).value)||1;startBuyNow(id,q,r.opt)},
  toreviews:()=>{const r=$("#reviews");r&&r.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},
  pdgo:()=>{const s=document.getElementById(el.dataset.to),n=document.querySelector(".pdtabs");if(!s)return;if(n){n.querySelectorAll("[data-to]").forEach(x=>x.classList.toggle("on",x===el||x.dataset.to===el.dataset.to));pdLock=Date.now()+900}s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},
  revopen:()=>{const f=$('[data-form="review"]');if(f){f.hidden=false;el.hidden=true;const s=f.querySelector("input");s&&s.focus()}},
  revlogin:()=>{LS.set("afterLogin","#/product/"+id)},
  "q-":()=>{const i=$("#pq");i.value=Math.max(1,(+i.value||1)-1)},"q+":()=>{const i=$("#pq");if((+i.value||1)>=qtyLimit())toast(limitMsg());i.value=Math.min(+i.max||99,(+i.value||1)+1)},
  rm:()=>{const k=el.dataset.k;setCart(cart.filter(l=>lkey(l)!==k));render()},
  cq:()=>{const l=lineByKey(el.dataset.k);if(!l)return;if(+el.dataset.d>0&&l.qty>=lineMax(l))toast(cart.filter(x=>x.id===l.id).reduce((s,x)=>s+x.qty,0)>=qtyLimit()?limitMsg():"No more in stock");l.qty=Math.max(1,Math.min(lineMax(l),l.qty+ +el.dataset.d));setCart(cart);render()},
  hsclear:()=>{e.preventDefault();LS.set("recent",[]);hsClose();hsIn().focus()},
  cart:()=>{e.preventDefault();openCart()},
  acctmenu:()=>{e.preventDefault();const w=$("#acctWrap"),o=!w.classList.contains("open");w.classList.toggle("open",o);el.setAttribute("aria-expanded",String(o))},
  pwopen:()=>pwToggle(),
  pw:()=>{const i=el.parentNode.querySelector("input");i.type=i.type==="password"?"text":"password";el.textContent=i.type==="password"?"Show":"Hide"},
  adradd:()=>Addr.fill("new"),
  adredit:()=>Addr.fill(id),
  adrcancel:()=>Addr.fill(),
  adrdef:()=>Addr.setDefault(id),
  adrdel:()=>Addr.remove(id),
  signout:async()=>{await sb.auth.signOut({scope:"local"});profile=null;favs=[];LS.set("favs",favs);badges();toast("Signed out");location.hash="#/account"},
  cologin:()=>{LS.set("afterLogin","#/checkout")},
  filters:()=>openLayer("filters"),
  more:()=>{shopShown+=12;render()},
  closeall:()=>{e.preventDefault();closeLayers()},
  qv:()=>{e.preventDefault();quickView(id)},
  qvq:()=>{const i=$("#qvq");if(+el.dataset.d>0&&(+i.value||1)>=qtyLimit())toast(limitMsg());i.value=Math.max(1,Math.min(+i.max||99,(+i.value||1)+ +el.dataset.d))},
  qvadd:()=>{const r=readOpts(prod(id),"qv");if(r.ok)addToCart(id,Math.max(1,parseInt($("#qvq").value)||1),r.opt)},
  mq:()=>{const l=lineByKey(el.dataset.k);if(!l)return;const mx=lineMax(l);l.qty+=+el.dataset.d;if(l.qty<1)cart=cart.filter(x=>x!==l);else l.qty=Math.min(mx,l.qty);setCart(cart);renderMini();if(/^#\/(cart|checkout)/.test(location.hash))render()},
  mrm:()=>{const k=el.dataset.k;setCart(cart.filter(l=>lkey(l)!==k));renderMini();if(/^#\/(cart|checkout)/.test(location.hash))render()},
  copyorder:()=>{copy($("#otext").value)},
  cancelopen:()=>{const f=document.querySelector(`[data-form="cancelord"][data-no="${el.dataset.no}"]`);if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("select").focus()}},
  retopen:()=>{const f=document.querySelector(`[data-form="retreq"][data-id="${id}"]`);if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()}},
  invprint:()=>window.print(),
  perkchat:()=>{if(typeof Chat!=="undefined"&&$("#chatPanel"))Chat.toggle(true);else location.hash="#/contacts"},
  buyagain:()=>buyAgain(+id,el.dataset.ix==null?null:+el.dataset.ix),
  delacct:()=>{const f=$('[data-form="delacct"]');if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()}},
  oauth:()=>oauthLogin(el.dataset.p),
  invpdf:()=>downloadInvoice(el),
  tg:()=>{copy($("#otext").value);window.open("https://t.me/"+el.dataset.u,"_blank")},
 };
 if(H[a])H[a]();
});
document.addEventListener("change",e=>{
 if(e.target.matches&&e.target.matches(".filepick input[type=file]")){const n=[...e.target.files].map(x=>x.name),s=e.target.parentNode.querySelector(".filenames");if(s)s.textContent=n.length?(n.length===1?n[0]:n.length+" files: "+n.join(", ")):"No files selected"}
 {const f=e.target.form;if(f&&f.dataset.form==="checkout"&&(e.target.name==="state"||e.target.name==="delivery")){const sm=$("#coSum");if(sm)sm.outerHTML=summary(false,f.state.value,/express/i.test((f.querySelector("[name=delivery]:checked")||{}).value||""))}}
 const el=e.target;
 if(el.dataset.act==="sortchange"){const f=el.form;go(f)}
 else if(el.dataset.act==="fsort"){const raw=new URLSearchParams(location.hash.split("?")[1]||"").get("q");setParams({sort:el.value===(raw?"rel":"pop")?"":el.value})}
 else if(el.dataset.act==="coaddr"){const f=el.closest("form"),a=(Addr.list||[]).find(x=>String(x.id)===el.value),box=f.querySelector(".coaddrform");if(box)box.hidden=!!a;if(a)Addr.toForm(f,a);else{["address","address2","city","zip"].forEach(k=>{if(f[k])f[k].value=""});f.state.value="";const sv=f.querySelector("[name=saveaddr]");if(sv){sv.closest("label").hidden=false;sv.checked=true}f.address.focus()}}
 else if(el.dataset.act==="fstock"){closeLayers(true);setParams({stock:el.checked?"1":""})}
 else if(el.dataset.act==="cqi"){const l=lineByKey(el.dataset.k);if(!l)return;l.qty=Math.max(1,Math.min(lineMax(l),parseInt(el.value)||1));setCart(cart);render()}
 else if(el.dataset.act==="optpick"){const fs=el.closest(".optset");if(fs)fs.querySelector(".optval").textContent=el.value;const b=el.closest(".opts");b&&b.classList.remove("need");if(b)optSync(b.dataset.scope);fbtTotal()}
});
document.addEventListener("submit",e=>{const f=e.target;const k=f.dataset.form;if(!k)return;e.preventDefault();
 if(k==="artreq")Paint.submit(f);else if(k==="ptaddr")Paint.saveAddr(f);else if(k==="shopsearch")go(f);else if(k==="price"){const mn=f.min.value.trim(),mx=f.max.value.trim();let lo=mn===""?"":Math.max(0,+mn),hi=mx===""?"":Math.max(0,+mx);if(lo!==""&&hi!==""&&lo>hi)[lo,hi]=[hi,lo];closeLayers(true);setParams({min:lo,max:hi})}else if(k==="checkout")placeOrder(f);else if(k==="contact")sendContact(f);else if(k==="review")submitReview(f);else if(k==="track")trackSubmit(f);else if(k==="retreq")submitReturn(f);else if(k==="cancelord")submitCancel(f);else if(k==="delacct")deleteAccount(f);else if(k.startsWith("ac"))acSubmit(k,f)});
function go(f){const cur=new URLSearchParams((location.hash.split("?")[1])||"");const n=new URLSearchParams();if(cur.get("cat"))n.set("cat",cur.get("cat"));const fd=new FormData(f);if(fd.get("q"))n.set("q",fd.get("q"));const sv=fd.get("sort"),def=fd.get("q")?"rel":"pop";if(sv&&sv!==def)n.set("sort",sv);if(fd.get("stock"))n.set("stock","1");location.hash="#/shop"+(n.toString()?"?"+n:"")}
document.addEventListener("input",e=>{const f=e.target.form;if(f&&f.dataset.form==="checkout")f.dataset.touched="1"});
window.addEventListener("hashchange",()=>{closeLayers(true);closeAcct();closeLightbox();render()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAcct();if(e.key==="Escape"&&$("#overlay").classList.contains("show"))closeLayers()});

(async()=>{sbInit();await load();document.documentElement.lang="en";chrome();render()})();

