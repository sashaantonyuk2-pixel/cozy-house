/* ===== Seller Central · Налаштування → Пошта =====
   Sender, signature, which automatic emails to send, the sending service and the sign-in emails (Supabase Auth).
   Works now: signature ({signature} in Шаблони) and the shop's copy address. Automatic sending starts once an email
   service is connected (needs the shop's own domain) — the switches here are saved now and used then. */
Object.assign(Admin,{
MAIL_EVENTS:[
 ["order","Підтвердження замовлення","одразу після оплати: товари, сума, адреса, посилання на статус","mail.confirm"],
 ["ship","Замовлення відправлено","перевізник і трек-номер для кожної посилки","mail.ship"],
 ["delay","Затримка доставки","нова дата й причина, коли ви вказуєте затримку","mail.delay"],
 ["cancel","Скасовані товари","які товари прибрано із замовлення і скільки повернено","mail.cancel"],
 ["refund","Кошти повернено","сума й коли гроші надійдуть на картку",""],
 ["return","Повернення: схвалено / відхилено","з інструкцією, куди надіслати товар, або з причиною відмови",""],
 ["art","Авторські роботи","нова ціна, фото на погодження, роботу відправлено",""],
 ["review","Попросити відгук","через кілька днів після доставки","mail.review"],
 ["cart","Покинутий кошик","нагадування зареєстрованому покупцю, який не завершив покупку",""]],
mailOn(k){const v=S.settings["mailAuto_"+k];return v===undefined?!["cart"].includes(k):v==="1"||v===true},
mailSettings(){const s=S.settings,f=(key,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label>${o.area?`<textarea class="field" name="${key}" rows="${o.rows||4}" placeholder="${esc(o.ph||"")}">${esc(s[key]||"")}</textarea>`:`<input class="field" name="${key}" ${o.type?`type="${o.type}"`:""} value="${esc(s[key]??"")}" placeholder="${esc(o.ph||"")}" autocomplete="off">`}${o.help?`<div class="help">${o.help}</div>`:""}</div>`;
 const sig=s.mailSignature||`Warm regards,\n${s.name||"CozyHouseVibe"}\n${SITE_URL}`;
 return `<div class="ahead"><h1>Пошта</h1><span class="ints">Автоматичні листи — не підключено</span></div>
 <p class="muted" style="margin-top:0">Зараз листи покупцям відкриваються у вашій поштовій програмі за <a class="textlink" href="#/admin/settings/templates">шаблонами</a> (кнопки «Лист покупцю» в замовленнях і поверненнях). Коли підключите сервіс розсилки (нижче), сайт надсилатиме увімкнені листи сам.</p>
 <form data-form="settings" class="stack">
 <details class="panel setsec" open><summary><span class="setttl">Відправник і підпис</span><span class="setsum">${esc(s.mailFromName||s.name||"—")}${s.mailFrom?" · "+esc(s.mailFrom):""}</span></summary><div class="form">
  ${f("mailFromName","Ім’я відправника",{ph:s.name||"CozyHouseVibe",help:"Так покупець бачить, від кого лист."})}
  ${f("mailFrom","Адреса відправника",{type:"email",ph:"orders@cozyhousevibe.com",help:"Адреса на вашому домені. Без власного домену автоматичні листи потраплятимуть у спам."})}
  ${f("mailReplyTo","Адреса для відповідей (Reply-To)",{type:"email",ph:s.email||"hello@cozyhousevibe.com",help:"Куди прийде відповідь покупця. Порожньо — email з «Контактів»."})}
  ${f("mailCopy","Копія листів магазину",{type:"email",ph:"",help:"Необов’язково: прихована копія кожного автоматичного листа — щоб бачити, що отримали покупці."})}
  ${f("mailSignature","Підпис у листах",{full:true,area:true,rows:4,ph:sig,help:"Вставляється замість <code>{signature}</code> у всіх <a class=\"textlink\" href=\"#/admin/settings/templates\">шаблонах</a>. <b>Працює вже зараз.</b> Порожньо — «Warm regards, назва магазину, адреса сайту»."})}
 </div></details>
 <details class="panel setsec" open><summary><span class="setttl">Автоматичні листи покупцям</span><span class="setsum">увімкнено ${this.MAIL_EVENTS.filter(e=>this.mailOn(e[0])).length} з ${this.MAIL_EVENTS.length}</span></summary>
  <p class="help" style="margin-top:0">Які листи сайт надсилатиме сам після підключення сервісу. Вибір зберігається вже зараз. Тексти — у <a class="textlink" href="#/admin/settings/templates">Шаблонах</a>.</p>
  <div class="mailev">${this.MAIL_EVENTS.map(([k,n,d,t])=>`<label class="check"><input type="hidden" name="mailAuto_${k}" value=""><input type="checkbox" name="mailAuto_${k}" value="1" ${this.mailOn(k)?"checked":""}> <span><b>${n}</b><br><span class="muted small">${d}${t?` · <a class="textlink" href="#/admin/settings/templates">шаблон</a>`:""}</span></span></label>`).join("")}</div>
  <div class="form" style="margin-top:10px">${f("mailReviewDays","Через скільки днів після доставки просити відгук",{type:"number",ph:"7"})}</div>
 </details>
 <div><button class="btn primary">Зберегти налаштування пошти</button></div></form>
 <details class="panel setsec"><summary><span class="setttl">Сервіс розсилки</span><span class="setsum">не підключено</span></summary>
  <p style="margin-top:0">Щоб сайт сам надсилав листи, потрібні <b>власний домен</b> і сервіс розсилки. Підходять <b>Resend</b>, <b>Brevo</b>, <b>Postmark</b> або <b>SendGrid</b> — у всіх є безкоштовний обсяг для старту.</p>
  <ol class="socsteps"><li>Підключіть домен до сайту (напр. <code>cozyhousevibe.com</code>).</li>
  <li>У сервісі розсилки додайте домен і внесіть у DNS домену записи, які він покаже (<b>SPF</b>, <b>DKIM</b>, бажано <b>DMARC</b>) — без них листи йтимуть у спам.</li>
  <li>Створіть API-ключ сервісу й додайте його в Supabase → Edge Functions → Secrets (назву підкажу при підключенні). Ключ нікуди більше не вводьте.</li>
  <li>Напишіть розробнику — він увімкне надсилання, і тут з’являться статус «Підключено» та кнопка «Надіслати тестовий лист».</li></ol></details>
 <details class="panel setsec"><summary><span class="setttl">Листи входу (підтвердження email, новий пароль)</span><span class="setsum">стандартна пошта Supabase</span></summary>
  <p style="margin-top:0">Ці листи надсилає Supabase. Зараз — зі стандартної адреси Supabase, яка має суворий ліміт листів на годину і підходить лише для тестів.</p>
  <p>Після підключення сервісу розсилки: Supabase → <b>Authentication → Emails → SMTP Settings</b> → увімкнути <b>Custom SMTP</b> і вставити дані SMTP із сервісу розсилки (хост, порт, логін, пароль), відправник — та сама адреса на вашому домені. Тексти листів входу — там же, у <b>Email Templates</b>.</p></details>`},
});
