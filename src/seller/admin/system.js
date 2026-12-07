/* ===== Seller Central · Журнал дій і резервні копії ===== */
Object.assign(Admin,{
/* ---- publish & backup ---- */
backup(){return `<div class="ahead"><h1>Резервні копії</h1></div>
 <div class="panel" style="margin-bottom:20px"><h2>Зберегти копію</h2><p>Усі товари, категорії й налаштування в одному файлі (.json). Корисно мати копію перед великими змінами.</p><button class="btn" data-act="a:export">↓ Завантажити копію (.json)</button></div>
 <div class="panel"><h2>↑ Відновити з копії</h2><p class="muted">Замінить поточні товари, категорії й налаштування даними з файлу. Замовлення не зачіпаються.</p><label class="btn">Вибрати файл…<input type="file" id="importFile" accept=".json,application/json" hidden></label></div>`},
LOG_PERS:[25,50,100],
logQ(){return new URLSearchParams(location.hash.split("?")[1]||"")},
logHref(page){return "#/admin/settings/log"+(page>1?"?page="+page:"")},
log(){setTimeout(()=>this.fillLog(),0);return `<div class="ahead"><h1>Журнал дій</h1></div><p class="muted">Кожна зміна товарів, категорій, налаштувань і статусів замовлень: хто, коли й що змінив. Журнал не можна змінити чи видалити.</p><div id="logList"><p class="muted">Завантаження…</p></div><div id="logPager"></div>`},
/* newest first, page by page (?page=N); rows per page remembered on this device */
async fillLog(){const box=$("#logList");if(!box)return;const per=this.LOG_PERS.includes(+LS.get("logPer",50))?+LS.get("logPer",50):50,page=Math.max(1,parseInt(this.logQ().get("page"))||1);
 const{data,error,count}=await sb.from("audit_log").select("*",{count:"exact"}).order("at",{ascending:false}).range((page-1)*per,page*per-1);
 if(!$("#logList"))return;
 if(error){box.innerHTML=`<div class="note">${esc(error.message)}</div>`;$("#logPager").innerHTML="";return}
 const total=count||0,pages=Math.max(1,Math.ceil(total/per));if(page>pages&&total){location.hash=this.logHref(pages);return}
 const T={products:"Товар",categories:"Категорія",store_settings:"Налаштування",orders:"Замовлення"},A={insert:"додано",update:"змінено",delete:"видалено"};
 box.innerHTML=data.length?`<div class="tablewrap"><table class="t" style="min-width:640px"><thead><tr><th>Коли</th><th>Хто</th><th>Що</th><th>Деталі</th></tr></thead><tbody>${data.map(l=>{const d=l.details||{};const det=l.table_name==="orders"?`${esc(d.order_no||"")}: ${esc(Admin.ST[d.old_status]||d.old_status||"")} → ${esc(Admin.ST[d.status]||d.status||"")}`:l.table_name==="products"&&d.price!=null?`${esc(d.name||"")} · ${money(d.price)}${d.old_price_value!=null&&+d.old_price_value!==+d.price?` (було ${money(d.old_price_value)})`:""} · залишок ${d.stock}`:esc(d.name||"");return `<tr><td class="small">${new Date(l.at).toLocaleString("uk-UA")}</td><td class="small">${esc(l.actor_email||"система")}</td><td>${T[l.table_name]||esc(l.table_name)} ${A[l.action]||esc(l.action)}</td><td class="small">${det}</td></tr>`}).join("")}</tbody></table></div>`:`<div class="empty"><b>Поки порожньо</b></div>`;
 const pg=$("#logPager");if(!pg)return;
 pg.innerHTML=total?`<nav class="opager" aria-label="Сторінки журналу"><label class="opper">Показувати <select class="field" id="logPer" aria-label="Записів на сторінці">${this.LOG_PERS.map(n=>`<option value="${n}" ${n===per?"selected":""}>${n}</option>`).join("")}</select></label>
  ${pages>1?`<div class="opmid">${page>1?`<a class="btn sm" href="${this.logHref(page-1)}" rel="prev">← Назад</a>`:`<span class="btn sm" aria-disabled="true">← Назад</span>`}<span class="opnums">${Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=7||n===1||n===pages||Math.abs(n-page)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="muted">…</span>':"")+(n===page?`<b aria-current="page">${n}</b>`:`<a href="${this.logHref(n)}" aria-label="Сторінка ${n}">${n}</a>`)).join("")}</span>${page<pages?`<a class="btn sm" href="${this.logHref(page+1)}" rel="next">Далі →</a>`:`<span class="btn sm" aria-disabled="true">Далі →</span>`}</div>`:""}
  <span class="opcnt">${(page-1)*per+1}–${Math.min(page*per,total)} з ${total}</span></nav>`:"";
 const sel=$("#logPer");if(sel)sel.addEventListener("change",()=>{LS.set("logPer",+sel.value);if(page>1)location.hash=this.logHref(1);else this.fillLog()});
 if(page>1)box.scrollIntoView({block:"start",behavior:"instant"})},
importFile(file){if(!file)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!Array.isArray(d.products)||!Array.isArray(d.categories))throw 0;if(!confirm(`Відновити копію: ${d.products.length} товарів, ${d.categories.length} категорій?\nПоточні дані буде замінено.`))return;S=normalize({version:3,settings:d.settings||{},categories:d.categories,products:d.products});save();chrome();render();toast("Відновлюю… зачекайте на «Збережено ✓»")}catch(e){toast("Це не схоже на файл копії магазину")}};r.readAsText(file)},
});
