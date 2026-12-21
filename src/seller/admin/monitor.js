/* ===== Seller Central · Моніторинг системи =====
   Real data only: site checks every 5 min (pg_cron → system_events), API time measured from this browser,
   database time measured inside seller_monitor(), JavaScript errors from the store and Seller Central (client_errors),
   recorded backup downloads. */
Object.assign(Admin,{
MONT:[["","Огляд"],["errors","Помилки"],["log","Журнал дій"],["int","Інтеграції"],["perf","Продуктивність"],["backup","Резервні копії"]],
monitor(tab){tab=this.MONT.some(([k])=>k===tab)?tab:"";setTimeout(()=>this.monLoad(tab),0);
 return `<div class="ahead monhead"><h1>Моніторинг системи</h1><span class="monbadge" id="monBadge">перевірка…</span></div>
 <nav class="subtabs" aria-label="Моніторинг системи">${this.MONT.map(([k,n])=>`<a href="#/admin/monitor${k?"/"+k:""}" class="${tab===k?"on":""}"${tab===k?' aria-current="page"':""}>${n}</a>`).join("")}</nav>
 <div id="monBody">${tab==="log"?this.log(true):`<p class="muted">Завантаження…</p>`}</div>`},
async monLoad(tab){const t0=performance.now(),{data:d,error}=await sb.rpc("seller_monitor"),api=Math.round(performance.now()-t0),box=$("#monBody");if(!box)return;
 if(error){box.innerHTML=`<div class="note">${esc(error.message)}</div>`;return}
 /* integrations: same checks as Settings → Інтеграції */
 const [tg,st]=await Promise.all([sb.rpc("seller_telegram_status").then(r=>r.error?null:r.data,()=>null),
  fetch(SB_URL+"/functions/v1/payments-status?ping=1",{headers:{apikey:SB_KEY}}).then(r=>r.json()).catch(()=>null)]);
 const M=this.mon={d,api,tg,st};M.C=this.monComps(M);
 const probs=M.C.filter(c=>c.s==="err"||c.s==="warn").length,b=$("#monBadge");
 if(b){b.textContent=probs?`${probs} ${monPl(probs,"проблема","проблеми","проблем")}`:"Усе працює";b.className="monbadge "+(probs?"bad":"good")}
 if(tab==="log")return;
 box.innerHTML=tab==="errors"?this.monErrorsShell():tab==="int"?this.monInt():tab==="perf"?this.monPerf():tab==="backup"?this.monBackup():this.monOverview();
 if(tab==="errors")this.monErrors()},
monComps(M){const d=M.d,last=(d.checks||[])[0],bk=(d.backups||[])[0],bkDays=bk?(Date.now()-new Date(bk.at))/864e5:null,ago=t=>this.monAgo(t);
 const C=[
  {n:"Інтернет-магазин",i:"home",v:last?`${d.up.d1!=null?monPct(d.up.d1)+" за добу · ":""}перевірено ${ago(last.at)}`:"перша перевірка — протягом 5 хвилин",s:!last?"wait":last.ok?"ok":"err",t:!last?"Очікує":last.ok?"Працює":"Не відповідає",h:"perf"},
  {n:"Backend API",i:"disk",v:`${M.api} ms з цього браузера`,s:M.api>2000?"warn":"ok",t:M.api>2000?"Повільно":"Працює",h:"perf"},
  {n:"База даних",i:"folder",v:`${d.db_ms} ms`,s:d.db_ms>500?"warn":"ok",t:d.db_ms>500?"Повільно":"Працює",h:"perf"},
  {n:"Stripe",i:"card",v:M.st?(M.st.configured?(M.st.on?"оплата карткою на сайті":"ключі додано, оплату вимкнено"):"—"):"немає відповіді",s:!M.st?"err":M.st.configured&&M.st.on?"ok":"off",t:!M.st?"Помилка":!M.st.configured?"Не підключено":M.st.on?"Працює":"Вимкнено",h:"int"},
  {n:"Telegram",i:"send",v:M.tg?(M.tg.enabled?"сповіщення надходять":M.tg.token_set?"налаштування не завершено":"—"):"немає відповіді",s:!M.tg?"err":M.tg.enabled?"ok":M.tg.token_set?"warn":"off",t:!M.tg?"Помилка":M.tg.enabled?"Працює":M.tg.token_set?"Не завершено":"Не підключено",h:"int"},
  {n:"Помилки на сайті",i:"shield",v:d.errors_open?`${d.errors_open} ${monPl(d.errors_open,"відкрита","відкриті","відкритих")} · ${d.errors_24h} за добу`:"немає відкритих",s:d.errors_open?"warn":"ok",t:d.errors_open?"Увага":"Чисто",h:"errors"},
  {n:"Резервні копії",i:"disk",v:bk?`остання ${monDt(bk.at)}`:"ще жодної",s:!bk||bkDays>7?"warn":"ok",t:!bk?"Немає":bkDays>7?"Застаріла":"Є",h:"backup"}];
 return C},
monAgo(t){const m=Math.round((Date.now()-new Date(t))/6e4);return m<1?"щойно":m<60?`${m} хв тому`:m<1440?`${Math.round(m/60)} год тому`:monDt(t)},
monIc(s){return `<span class="monic ${s}" aria-hidden="true">${s==="ok"?"✓":s==="err"||s==="warn"?"!":s==="wait"?"…":"–"}</span>`},
monOverview(){const M=this.mon,d=M.d,bk=(d.backups||[])[0],probs=M.C.filter(c=>c.s==="err"||c.s==="warn").length;
 return `<div class="stats monstats"><div class="stat"><span>Доступність сайту</span><b>${d.up.d30!=null?monPct(d.up.d30):"—"}</b><small class="muted">${d.up.d30!=null?"за 30 днів":"збираємо дані"}</small></div>
 <div class="stat"><span>Час відповіді API</span><b>${M.api} ms</b><small class="muted">з цього браузера</small></div>
 <div class="stat"><span>Активні проблеми</span><b>${probs}</b><small class="muted">${probs?"див. нижче":"усе гаразд"}</small></div>
 <div class="stat"><span>Остання резервна копія</span><b>${bk?new Date(bk.at).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"}):"—"}</b><small class="muted">${bk?monDt(bk.at):"ще жодної"}</small></div></div>
 <section class="panel"><h2 style="margin-top:0">Стан компонентів</h2><div class="monlist">${M.C.map(c=>`<a class="monrow" href="#/admin/monitor/${c.h}">${this.monIc(c.s)}<span class="monn"><b>${c.n}</b><small>${esc(c.v)}</small></span><span class="mons ${c.s}">${c.t}</span></a>`).join("")}</div></section>`},
monErrorsShell(){return `<div class="acts" style="margin:0 0 12px"><a class="btn sm ${this.monErrAll?"":"primary"}" href="#" data-act="a:monErrOpen">Відкриті</a><a class="btn sm ${this.monErrAll?"primary":""}" href="#" data-act="a:monErrAllShow">Усі за 60 днів</a><button class="btn sm" data-act="a:monResolveAll" style="margin-left:auto">Позначити всі вирішеними</button></div>
 <p class="muted small">JavaScript-помилки, які бачили покупці на сайті або команда в Seller Central. Однакові помилки збираються в один рядок із лічильником.</p><div id="monErr"><p class="muted">Завантаження…</p></div>`},
async monErrors(){const box=$("#monErr");if(!box)return;let q=sb.from("client_errors").select("*").order("last_at",{ascending:false}).limit(150);if(!this.monErrAll)q=q.is("resolved_at",null);
 const{data,error}=await q;if(error){box.innerHTML=`<div class="note">${esc(error.message)}</div>`;return}
 box.innerHTML=data.length?`<div class="tablewrap"><table class="t" style="min-width:680px"><thead><tr><th>Коли</th><th>Де</th><th>Помилка</th><th>Разів</th><th></th></tr></thead><tbody>${data.map(e=>`<tr><td class="small">${this.monAgo(e.last_at)}${e.hits>1?`<br><span class="muted">вперше ${monDt(e.at)}</span>`:""}</td><td class="small">${e.source==="seller"?"Seller Central":"Магазин"}</td><td><b class="small">${esc(e.message)}</b>${e.url?`<div class="muted small monurl">${esc(e.url)}</div>`:""}${e.stack?`<details class="small"><summary>Деталі</summary><pre class="monstack">${esc(e.stack)}</pre></details>`:""}</td><td>${e.hits}</td><td>${e.resolved_at?`<span class="muted small">вирішено</span>`:`<button class="btn sm" data-act="a:monResolve" data-id="${e.id}">Вирішено</button>`}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty"><b>${this.monErrAll?"Помилок не було":"Відкритих помилок немає"}</b>Тут з’являться помилки, якщо щось зламається на сайті чи в Seller Central.</div>`},
monInt(){const L=this.INTS.map(([k,i,n,d,plan])=>{const c=this.mon.C.find(x=>x.n===n);return `<a class="monrow" href="#/admin/settings/integrations/${k}">${this.monIc(c?c.s:"off")}<span class="monn"><b>${n}</b><small>${esc(c?c.v:d)}</small></span><span class="mons ${c?c.s:"off"}">${c?c.t:plan?"Заплановано":"—"}</span></a>`});
 return `<section class="panel"><h2 style="margin-top:0">Інтеграції</h2><div class="monlist">${L.join("")}</div><p class="muted small" style="margin-bottom:0">Підключення й налаштування — у <a href="#/admin/settings/integrations">Налаштування → Інтеграції</a>.</p></section>`},
monPerf(){const M=this.mon,d=M.d,ch=(d.checks||[]).slice().reverse(),fails=(d.checks||[]).filter(c=>!c.ok);
 return `<div class="stats monstats"><div class="stat"><span>Доступність · доба</span><b>${d.up.d1!=null?monPct(d.up.d1):"—"}</b></div><div class="stat"><span>Доступність · 7 днів</span><b>${d.up.d7!=null?monPct(d.up.d7):"—"}</b></div><div class="stat"><span>Доступність · 30 днів</span><b>${d.up.d30!=null?monPct(d.up.d30):"—"}</b></div><div class="stat"><span>Відповідь сайту · доба</span><b>${d.site_ms!=null?d.site_ms+" ms":"—"}</b><small class="muted">приблизно</small></div></div>
 <section class="panel"><h2 style="margin-top:0">Перевірки сайту за останню добу</h2><p class="muted small">Сервер відкриває головну сторінку магазину кожні 5 хвилин. Зелений — відповіла, червоний — ні.</p>
 ${ch.length?`<div class="monbars">${ch.map(c=>`<i class="${c.ok?"ok":"err"}" title="${new Date(c.at).toLocaleString("uk-UA")} · ${c.ok?`HTTP ${c.status}${c.ms!=null?` · ${c.ms} ms`:""}`:esc(c.note||("HTTP "+(c.status||"—")))}"></i>`).join("")}</div><div class="muted small monaxis"><span>${monDt(ch[0].at)}</span><span>зараз</span></div>`:`<div class="empty"><b>Перевірок ще немає</b>Перша з’явиться протягом 5 хвилин.</div>`}</section>
 <section class="panel"><h2 style="margin-top:0">Швидкість зараз</h2><div class="monlist">${M.C.filter(c=>c.h==="perf").map(c=>`<div class="monrow">${this.monIc(c.s)}<span class="monn"><b>${c.n}</b><small>${esc(c.v)}</small></span><span class="mons ${c.s}">${c.t}</span></div>`).join("")}</div></section>
 ${fails.length?`<section class="panel"><h2 style="margin-top:0">Збої за добу</h2><div class="tablewrap"><table class="t"><thead><tr><th>Коли</th><th>Що сталося</th></tr></thead><tbody>${fails.map(c=>`<tr><td class="small">${new Date(c.at).toLocaleString("uk-UA")}</td><td class="small">${esc(c.note||("HTTP "+(c.status||"—")))}</td></tr>`).join("")}</tbody></table></div></section>`:""}`},
monBackup(){const B=this.mon.d.backups||[];
 return `<section class="panel"><h2 style="margin-top:0">Резервні копії</h2><p class="muted">Копія — файл (.json) з усіма товарами, категоріями й налаштуваннями. Радимо робити її щотижня й перед великими змінами.</p><div class="acts">${this.isOwner()?`<a class="btn primary" href="#/admin/settings/backup">↓ Повна копія проєкту (.zip)</a>`:""}<button class="btn${this.isOwner()?"":" primary"}" data-act="a:export">↓ Копія товарів і налаштувань (.json)</button><a class="btn" href="#/admin/settings/backup">Відновити з копії…</a></div></section>
 <section class="panel"><h2 style="margin-top:0">Історія</h2>${B.length?`<div class="tablewrap"><table class="t"><thead><tr><th>Коли</th><th>Хто</th></tr></thead><tbody>${B.map(b=>`<tr><td>${new Date(b.at).toLocaleString("uk-UA")}</td><td class="small">${esc(b.by||"—")}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty"><b>Копій ще не було</b>Натисніть «Зробити копію зараз».</div>`}</section>`},
});
function monPct(v){return String(v).replace(".",",")+"%"}
function monPl(n,a,b,c){const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<10||h>=20)?b:c}
function monDt(t){return new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}
