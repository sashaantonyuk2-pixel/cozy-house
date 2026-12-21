/* ===== Seller Central · Маркетинг: святкова смуга на сайті, «Frequently bought together» =====
   Settings live in S.settings.mkt (store_settings), shared helpers mktCfg / holidayCut / holidayMsg are in shared/core.js.
   New marketing tools are added here as more panels. */
Object.assign(Admin,{
/* «Маркетинг та SEO»: one menu item, two tabs */
mktTabs(cur){const c=k=>this.canPage(k);if(!c("marketing"))return "";return `<nav class="subtabs" aria-label="Маркетинг та SEO"><a href="#/admin/marketing" class="${cur==="mkt"?"on":""}">Маркетинг</a><a href="#/admin/marketing/utm" class="${cur==="utm"?"on":""}">UTM-посилання</a>${c("seo")?`<a href="#/admin/seo" class="${cur==="seo"?"on":""}">SEO</a>`:""}</nav>`},
mktExp(){return [true,"true","1"].includes(S.settings.expressOn)},
/* next date of a holiday (YYYY-MM-DD), from today in New York */
mktNext(k){const t=nyDay(),y=+t.slice(0,4),z=n=>String(n).padStart(2,"0"),nth=(yr,m,dow,n)=>{const d=new Date(yr,m-1,1);let c=0;while(true){if(d.getDay()===dow&&++c===n)break;d.setDate(d.getDate()+1)}return `${yr}-${z(m)}-${z(d.getDate())}`},
 f={xmas:yr=>`${yr}-12-25`,val:yr=>`${yr}-02-14`,mom:yr=>nth(yr,5,0,2),dad:yr=>nth(yr,6,0,3)}[k];let d=f(y);if(d<t)d=f(y+1);return d},
MKT_PRESETS:[["xmas","Christmas","Різдво"],["val","Valentine’s Day","День закоханих"],["mom","Mother’s Day","День матері"],["dad","Father’s Day","День батька"]],
marketing(){const M=mktCfg(),h=M.holiday,f=M.fbt,date=h.date||this.mktNext("xmas");setTimeout(()=>this.mktPreview(),0);
 return `<div class="ahead"><div><h1>Маркетинг</h1><p class="muted" style="margin:4px 0 0">Інструменти, що допомагають продавати: вмикайте й вимикайте, коли потрібно.</p></div></div>
 <form data-form="mkt" class="mktform" novalidate>
 <section class="panel mktp"><div class="mkth"><div><h2>Святкова смуга</h2><p class="help">Тонка смуга над шапкою сайту: до якої дати замовити, щоб посилка встигла до свята. Дата рахується сама з ваших термінів доставки (Налаштування → Доставка): найдовша відправка + найдовша доставка (робочі дні), щоб посилка встигла до дня перед святом.</p></div><label class="switch" title="Показувати на сайті"><input type="checkbox" name="hOn" ${h.on?"checked":""}><span></span></label></div>
  <div class="mktpre"><span class="muted small">Швидко вибрати свято:</span>${this.MKT_PRESETS.map(([k,en,uk])=>`<button type="button" class="btn sm" data-mktpre="${k}" data-en="${esc(en)}">${uk}</button>`).join("")}</div>
  <div class="form mktgrid"><div><label>Свято (англійською, як побачать покупці)</label><input class="field" name="hName" maxlength="40" value="${esc(h.name)}" placeholder="Christmas"></div>
  <div><label>Дата свята</label><input class="field" type="date" name="hDate" value="${esc(date)}"></div>
  <div><label>Показувати за, днів до свята</label><input class="field" type="number" name="hLead" min="3" max="90" value="${esc(h.lead)}"></div>
  <div class="full"><label>Текст, поки встигає стандартна доставка</label><input class="field" name="hMsg" maxlength="140" value="${esc(h.msg)}"><div class="help">{date} — останній день замовлення, {holiday} — назва свята.</div></div>
  <div class="full" ${this.mktExp()?"":"hidden"}><label>Текст, коли встигає лише експрес</label><input class="field" name="hLast" maxlength="140" value="${esc(h.last)}"></div>
  <div class="full"><label class="check"><input type="checkbox" name="hAfterOn" ${h.afterOn?"checked":""}> Після останнього дня показувати інший текст (інакше смуга зникне)</label><input class="field" name="hAfter" maxlength="140" value="${esc(h.after)}" placeholder="Orders placed now will arrive after {holiday}."></div></div>
  <div class="mktcalc" id="mktCalc"></div>
  <div class="mktprev"><span class="muted small">Так виглядатиме на сайті сьогодні:</span><div id="mktPrev"></div></div>
 </section>
 <section class="panel mktp"><div class="mkth"><div><h2>Frequently bought together</h2><p class="help">Блок «Часто купують разом» на сторінці товару: спершу товари, які справді купували в одному замовленні, а якщо таких мало — схожі з тієї ж категорії. Лише товари в наявності; вироби на замовлення не пропонуються. Показується каруселлю карток товарів — кожен покупець додає в кошик окремо, без загальної суми.</p></div><label class="switch" title="Показувати на сайті"><input type="checkbox" name="fOn" ${f.on?"checked":""}><span></span></label></div>
  <div class="form mktgrid"><div><label>Скільки товарів у каруселі</label><select class="field" name="fMax">${[4,8,12].map(n=>`<option value="${n}" ${(+f.max>=4?+f.max:12)===n?"selected":""}>до ${n}</option>`).join("")}</select></div></div>
 </section>
 <div class="acts"><button class="btn primary">Зберегти</button><span class="help" style="margin:0">Зміни з'являються на сайті одразу після збереження.</span></div>
 </form>`},
mktRead(f){return{holiday:{on:f.hOn.checked,name:f.hName.value.trim().slice(0,40),date:f.hDate.value,lead:Math.max(3,Math.min(90,parseInt(f.hLead.value)||45)),msg:f.hMsg.value.trim().slice(0,140),last:f.hLast.value.trim().slice(0,140),after:f.hAfter.value.trim().slice(0,140),afterOn:f.hAfterOn.checked},fbt:{on:f.fOn.checked,max:+f.fMax.value||2}}},
mktPreview(){const f=document.querySelector('form[data-form="mkt"]');if(!f)return;const M=this.mktRead(f),h=M.holiday,c=holidayCut(h,this.mktExp()),fd=d=>new Date(d+"T12:00:00").toLocaleDateString("uk-UA",{weekday:"short",day:"numeric",month:"long"});
 $("#mktCalc").innerHTML=c?`<b>Останній день замовлення, щоб встигло до ${fd(h.date)}:</b> стандартна доставка — <b>${fd(c.std)}</b>${c.exp?` · експрес — <b>${fd(c.exp)}</b>`:""}. Смуга з'явиться ${fd((d=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()-h.lead);return x.toISOString().slice(0,10)})(h.date))}.<br><span class="muted small">Вироби на замовлення (картини, ткацтво) мають свій термін — на них ця дата не поширюється.</span>`:`<span class="muted">Вкажіть дату свята.</span>`;
 const m=holidayMsg({...h,on:true},this.mktExp());$("#mktPrev").innerHTML=m?`<div class="mktbar ${m.kind}">${esc(m.text)}</div>`:`<div class="muted small">Сьогодні смуги не видно${c?" — ще рано або свято вже минуло":""}.</div>`},
mktSave(f){const M=this.mktRead(f),h=M.holiday,cy=/[А-Яа-яІіЇїЄєҐґ]/;
 if(h.on&&!/^\d{4}-\d{2}-\d{2}$/.test(h.date)){f.hDate.focus();return toast("Вкажіть дату свята")}
 for(const k of ["hName","hMsg","hLast","hAfter"])if(cy.test(f[k].value)){f[k].focus();return toast("Тексти для покупців напишіть англійською")}
 if(h.on&&!h.msg){f.hMsg.focus();return toast("Вкажіть текст смуги")}
 S.settings.mkt=M;save();toast("Збережено ✓"+(h.on?" · смуга на сайті ввімкнена":""))}
});
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest('form[data-form="mkt"]'))Admin.mktPreview()});
document.addEventListener("change",e=>{if(e.target.closest&&e.target.closest('form[data-form="mkt"]'))Admin.mktPreview()});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-mktpre]");if(!b)return;const f=b.form;f.hName.value=b.dataset.en;f.hDate.value=Admin.mktNext(b.dataset.mktpre);Admin.mktPreview()});
