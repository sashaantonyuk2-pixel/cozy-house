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
MAIL_PROV:[["smtp","Пошта хостингу (SMTP)","Скриньку на кшталт orders@вашдомен.com створюють у панелі хостингу (cPanel → Email Accounts). Дані для SMTP — там же: «Connect Devices» / «Налаштування поштового клієнта»."],["resend","Resend","resend.com → API Keys → Create API key (Sending access). Безкоштовно — 3 000 листів на місяць."],["brevo","Brevo","brevo.com → SMTP & API → API Keys → Generate a new API key."],["postmark","Postmark","postmarkapp.com → Servers → ваш сервер → API Tokens → Server API token."],["sendgrid","SendGrid","sendgrid.com → Settings → API Keys → Create API Key (Mail Send)."]],
async mailSvcLoad(){const st=$("#mailSvcState"),sm=$("#mailSvcSum"),f=$("#mailKeyForm");if(!st||!f)return;
 const help=()=>{const v=f.provider.value,p=this.MAIL_PROV.find(x=>x[0]===v);$("#mailProvHelp").textContent=p?p[2]:"";f.querySelectorAll(".mkey").forEach(e=>e.hidden=v==="smtp");f.querySelectorAll(".msmtp").forEach(e=>e.hidden=v!=="smtp")};f.provider.onchange=help;
 const{data,error}=await sb.rpc("seller_mail_status");if(!$("#mailSvcState"))return;
 if(error){st.innerHTML=`<div class="note">${esc(error.message)}</div>`;help();return}
 const P=Object.fromEntries(this.MAIL_PROV.map(x=>[x[0],x[1]])),from=String(S.settings.mailFrom||"").trim();
 if(data&&data.set&&data.provider==="smtp"){f.provider.value="smtp";f.host.value=data.host||"";f.port.value=String(data.port||465);f.user.value=data.user||"";f.pass.placeholder="збережено — щоб змінити, введіть новий";
  st.innerHTML=`<span class="okbox" style="display:inline-block">● Підключено: <b>пошта хостингу</b> · ${esc(data.host||"")}:${esc(String(data.port||""))} · ${esc(data.user||"")}${data.updated_at?` · ${new Date(data.updated_at).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"})}`:""}</span>${from?"":` <span class="muted">— заповніть «Адреса відправника» вгорі (та сама скринька) і збережіть.</span>`}`;
  sm.textContent="пошта хостингу · "+(data.host||"");$("#mailTestBtn").disabled=false;$("#mailDelBtn").hidden=false}
 else if(data&&data.set){f.provider.value=data.provider;st.innerHTML=`<span class="okbox" style="display:inline-block">● Ключ збережено: <b>${esc(P[data.provider]||data.provider)}</b> ••••${esc(data.last4||"")}${data.updated_at?` · ${new Date(data.updated_at).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"})}`:""}</span>${from?"":` <span class="muted">— заповніть «Адреса відправника» вгорі й збережіть, тоді можна надіслати тестовий лист.</span>`}`;
  sm.textContent="ключ збережено · "+(P[data.provider]||data.provider);$("#mailTestBtn").disabled=false;$("#mailDelBtn").hidden=false;f.key.placeholder="••••"+(data.last4||"")+" — щоб замінити, вставте новий"}
 else{st.textContent="○ Не підключено: виберіть пошту хостингу або сервіс розсилки й заповніть дані.";sm.textContent="не підключено";$("#mailTestBtn").disabled=true;$("#mailDelBtn").hidden=true}
 help()},
async mailKeySave(){const f=$("#mailKeyForm");if(!f)return;
 if(f.provider.value==="smtp"){const{error}=await sb.rpc("seller_set_mail_smtp",{p_host:f.host.value.trim(),p_port:+f.port.value,p_user:f.user.value.trim(),p_pass:f.pass.value});
  if(error)return toast("⚠︎ "+({BAD_HOST:"Перевірте адресу сервера (напр. mail.вашдомен.com)",BAD_PORT:"Порти 25 і 587 не підтримуються — виберіть 465",BAD_USER:"Вкажіть логін (зазвичай повна адреса скриньки)",NO_PASSWORD:"Вкажіть пароль скриньки",BAD_PASSWORD:"Пароль задовгий",NOT_ALLOWED:"Лише власник магазину може змінювати пошту"}[(error.message.match(/[A-Z_]{6,}/)||[])[0]]||error.message));
  f.pass.value="";if(!String(S.settings.mailFrom||"").trim()&&/@/.test(f.user.value))toast("Збережено ✓ — вкажіть «Адреса відправника» вгорі: зазвичай та сама скринька "+f.user.value.trim());else toast("Пошту хостингу збережено ✓");this.mailSvcLoad();return}
 const k=f.key.value.trim();if(!k){f.key.focus();return toast("Вставте API-ключ")}
 const{error}=await sb.rpc("seller_set_mail_key",{p_provider:f.provider.value,p_key:k});
 if(error)return toast("⚠︎ "+(/BAD_KEY/.test(error.message)?"Не схоже на API-ключ (без пробілів, 10–300 символів)":/NOT_ALLOWED/.test(error.message)?"Лише власник магазину може змінювати ключ":error.message));
 f.key.value="";toast("Ключ збережено ✓");this.mailSvcLoad()},
async mailKeyDel(){if(!await this.ask({title:"Відключити пошту?",html:"<p>Автоматичні листи перестануть надсилатися, доки ви не додасте ключ знову.</p>",ok:"Видалити",danger:true}))return;
 const{error}=await sb.rpc("seller_clear_mail_key");if(error)return toast("⚠︎ "+error.message);toast("Ключ видалено");this.mailSvcLoad()},
async mailTest(btn){btn.disabled=true;try{const{data:ss}=await sb.auth.getSession();const r=await fetch(SB_URL+"/functions/v1/mail-test",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+(ss&&ss.session?ss.session.access_token:"")},body:"{}"});
 const d=await r.json().catch(()=>({}));
 if(r.ok&&d.ok)toast("Тестовий лист надіслано на "+d.to+" ✓ — перевірте пошту (і папку «Спам»)");
 else toast("⚠︎ Лист не надіслано: "+(d.error==="NO_FROM"?"заповніть і збережіть «Адреса відправника»":d.error==="NO_KEY"?"немає ключа чи пароля":d.error==="NO_SMTP"?"не вказано сервер чи логін":d.error==="NOT_ALLOWED"?"лише для власника (увійдіть з 2FA)":(d.error||"помилка "+r.status)))}
 catch(e){toast("⚠︎ "+(e.message||e))}finally{btn.disabled=false}},
mailOn(k){const v=S.settings["mailAuto_"+k];return v===undefined?!["cart"].includes(k):v==="1"||v===true},
mailSettings(){setTimeout(()=>this.mailSvcLoad(),0);const s=S.settings,f=(key,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label>${o.area?`<textarea class="field" name="${key}" rows="${o.rows||4}" placeholder="${esc(o.ph||"")}">${esc(s[key]||"")}</textarea>`:`<input class="field" name="${key}" ${o.type?`type="${o.type}"`:""} value="${esc(s[key]??"")}" placeholder="${esc(o.ph||"")}" autocomplete="off">`}${o.help?`<div class="help">${o.help}</div>`:""}</div>`;
 const sig=s.mailSignature||`Warm regards,\n${s.name||"CozyHouseVibe"}\n${SITE_URL}`;
 return `<div class="ahead"><h1>Пошта</h1></div>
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
 <details class="panel setsec" id="mailSvc" open><summary><span class="setttl">Сервіс розсилки</span><span class="setsum" id="mailSvcSum">перевірка…</span></summary>
  <div id="mailSvcState" class="small muted">Перевіряю…</div>
  <form class="form" id="mailKeyForm" style="margin-top:12px" autocomplete="off" onsubmit="return false">
   <div><label>Сервіс</label><select class="field" name="provider">${this.MAIL_PROV.map(([k,n])=>`<option value="${k}">${n}</option>`).join("")}</select><div class="help" id="mailProvHelp"></div></div>
   <div class="mkey"><label>API-ключ</label><input class="field" name="key" type="password" placeholder="вставте ключ" autocomplete="new-password" spellcheck="false"><div class="help">Зберігається в зашифрованому сховищі Supabase (Vault). Після збереження його не видно нікому — лише останні 4 символи.</div></div>
   <div class="msmtp"><label>Сервер вихідної пошти (SMTP)</label><input class="field" name="host" placeholder="mail.cozyhousevibe.com" autocomplete="off" spellcheck="false"><div class="help">Зазвичай <code>mail.вашдомен.com</code> або адреса, яку дає хостинг.</div></div>
   <div class="msmtp"><label>Порт</label><select class="field" name="port"><option value="465">465 — SSL (рекомендовано)</option><option value="2525">2525</option></select><div class="help">Порти 25 і 587 сервери Supabase не пропускають — у налаштуваннях хостингу виберіть <b>465 (SSL/TLS)</b>.</div></div>
   <div class="msmtp"><label>Логін</label><input class="field" name="user" placeholder="orders@cozyhousevibe.com" autocomplete="off" spellcheck="false"><div class="help">Зазвичай повна адреса скриньки.</div></div>
   <div class="msmtp"><label>Пароль скриньки</label><input class="field" name="pass" type="password" placeholder="пароль від цієї скриньки" autocomplete="new-password"><div class="help">Зберігається в Vault, ніде не показується. Щоб змінити лише сервер чи логін — залиште порожнім.</div></div>
   <div class="full" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-act="a:mailkey" id="mailSaveBtn">Зберегти</button><button type="button" class="btn sm" data-act="a:mailtest" id="mailTestBtn" disabled>Надіслати тестовий лист собі</button><button type="button" class="btn sm" data-act="a:mailkeydel" id="mailDelBtn" hidden>Відключити</button></div>
  </form>
  <details class="small" style="margin-top:12px"><summary>Що потрібно, щоб листи доходили</summary><ol class="socsteps" style="margin-top:8px"><li><b>Власний домен</b> (напр. <code>cozyhousevibe.com</code>) — з адреси на gmail.com сервіси розсилки надсилати не дозволяють.</li>
  <li>У сервісі розсилки додайте домен і внесіть у DNS домену записи, які він покаже (<b>SPF</b>, <b>DKIM</b>, бажано <b>DMARC</b>). Без них листи йтимуть у спам або не підуть зовсім.</li>
  <li>Створіть у сервісі API-ключ з правом надсилання листів і вставте його вище.</li>
  <li>Заповніть «Адреса відправника» вгорі (на тому самому домені), збережіть і натисніть «Надіслати тестовий лист собі».</li></ol></details></details>
 <details class="panel setsec"><summary><span class="setttl">Листи входу (підтвердження email, новий пароль)</span><span class="setsum">стандартна пошта Supabase</span></summary>
  <p style="margin-top:0">Ці листи надсилає Supabase. Зараз — зі стандартної адреси Supabase, яка має суворий ліміт листів на годину і підходить лише для тестів.</p>
  <p>Після появи домену: Supabase → <b>Authentication → Emails → SMTP Settings</b> → увімкнути <b>Custom SMTP</b> і вставити <b>ті самі дані, що й вище</b>: сервер (напр. <code>mail.вашдомен.com</code>), порт (тут можна і 465, і 587), логін і пароль скриньки; відправник — та сама адреса. Тексти листів входу — там же, у <b>Email Templates</b>.</p>
  <p class="muted small" style="margin-bottom:0">Це налаштування самого Supabase, тому його вводять у панелі Supabase, а не тут.</p></details>`},
});
