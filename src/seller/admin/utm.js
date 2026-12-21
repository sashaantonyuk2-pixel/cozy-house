/* ===== Seller Central · Маркетинг → UTM-посилання =====
   Конструктор посилань з UTM-мітками: куди веде (головна, товар, категорія, картини, ткацтво, своя сторінка),
   джерело / канал / кампанія / вміст / ключове слово. Збережені посилання — public.utm_links (власник і менеджер),
   статистика — public.utm_link_stats(from, to): відвідування, замовлення й виручка за (source, medium, campaign)
   з тієї самої анонімної аналітики, що й «Аналітика → Відвідування».
   Товар і категорія ведуть на їхні окремі сторінки (p/…, c/… — з SEO-бота, seo-map.json), тоді й прев’ю в соцмережах
   показує саме цей товар; якщо сторінки ще немає — на …?utm…#/product/<id>. */
Object.assign(Admin,{
UTM_SRC:["instagram","facebook","tiktok","pinterest","google","youtube","threads","telegram","email","newsletter","influencer","reddit","etsy","x"],
UTM_MED:[["social","Пост / сторіз / профіль (безкоштовно)"],["paid_social","Реклама в соцмережах"],["cpc","Пошукова реклама (Google Ads)"],["email","Розсилка / лист"],["influencer","Блогер / інфлюенсер"],["referral","Посилання з іншого сайту"],["qr","QR-код (листівка, вкладка в посилку)"],["sms","SMS / месенджер"],["affiliate","Партнерська програма"],["display","Банерна реклама"]],
utm:{list:null,stats:{},days:30,q:"",page:1,map:null},
utmSlug(v,plus){return String(v||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"").replace(plus?/[^a-z0-9._+-]+/g:/[^a-z0-9._-]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"").slice(0,80)},
async utmMap(){if(this.utm.map)return this.utm.map;try{const r=await fetch("../seo-map.json",{cache:"no-store"});this.utm.map=r.ok?await r.json():{}}catch(e){this.utm.map={}}return this.utm.map},
/* target: "home" | "p:<id>" | "c:<id>" | "paintings" | "handwoven" | "shop" | "path:<#/… or page/>" → [page url without query, hash] */
utmBase(t){const M=this.utm.map||{},P=M.p||{},C=M.c||{};
 if(t==="home"||!t)return[SITE_URL,""];if(t==="shop")return[SITE_URL,"#/shop"];if(t==="paintings"||t==="handwoven")return[SITE_URL+t+"/",""];
 if(t.startsWith("p:")){const id=t.slice(2);return P[id]?[SITE_URL+"p/"+P[id]+"/",""]:[SITE_URL,"#/product/"+id]}
 if(t.startsWith("c:")){const id=t.slice(2);return C[id]?[SITE_URL+"c/"+C[id]+"/",""]:[SITE_URL,"#/shop?cat="+id]}
 if(t.startsWith("path:")){const v=t.slice(5).trim();if(v.startsWith("#/"))return[SITE_URL,v];const p=v.replace(/^\/+/,"").replace(/[?#].*$/,"");return[SITE_URL+(/^[a-z0-9\/._-]*$/i.test(p)?p:""),""]}
 return[SITE_URL,""]},
utmUrl(o){const[b,h]=this.utmBase(o.target),q=[["utm_source",o.source],["utm_medium",o.medium],["utm_campaign",o.campaign],["utm_content",o.content],["utm_term",o.term]].filter(x=>x[1]).map(([k,v])=>k+"="+encodeURIComponent(v)).join("&");return b+(q?"?"+q:"")+h},
utmTargetName(t){if(t==="home"||!t)return"Головна";if(t==="shop")return"Каталог";if(t==="paintings")return"Картини на замовлення";if(t==="handwoven")return"Ткацтво на замовлення";
 if(t.startsWith("p:")){const p=prod(t.slice(2));return"Товар: "+(p?p.name:t.slice(2))}if(t.startsWith("c:")){const c=catOf(t.slice(2));return"Категорія: "+(c?c.name:t.slice(2))}return"Сторінка: "+t.slice(5)},
utmPage(){setTimeout(()=>this.utmLoad(),0);const P=S.products.filter(p=>p.active!==false).sort((a,b)=>a.name.localeCompare(b.name)),C=S.categories;
 return `<div class="ahead"><h1>UTM-посилання</h1></div><p class="muted" style="margin-top:-8px">Посилання з мітками для реклами, постів, блогерів і розсилок. Відвідування й замовлення з кожного видно нижче і в «Аналітика → Відвідування → Рекламні кампанії».</p>
 <form class="panel utmform" data-form="utm" novalidate><h2>Нове посилання</h2><div class="form">
  <div class="full"><label>Назва (для себе)</label><input class="field" name="name" maxlength="120" placeholder="Напр.: Instagram сторіз — різдвяний розпродаж" required></div>
  <div><label>Куди веде</label><select class="field" name="tkind"><option value="home">Головна</option><option value="p">Товар…</option><option value="c">Категорія…</option><option value="shop">Каталог (усі товари)</option><option value="paintings">Картини на замовлення</option><option value="handwoven">Ткацтво на замовлення</option><option value="path">Інша сторінка…</option></select></div>
  <div class="utmpick" data-k="p" hidden><label>Товар</label><input class="field" name="tp" list="utmProds" placeholder="Почніть вводити назву або SKU" autocomplete="off"><datalist id="utmProds">${P.map(p=>`<option value="${esc(p.name)}${p.sku?" · "+esc(p.sku):""}"></option>`).join("")}</datalist></div>
  <div class="utmpick" data-k="c" hidden><label>Категорія</label><select class="field" name="tc">${C.map(c=>`<option value="${esc(c.id)}">${c.parent&&catOf(c.parent)?"— ":""}${esc(c.name)}</option>`).join("")}</select></div>
  <div class="utmpick" data-k="path" hidden><label>Сторінка</label><input class="field" name="tpath" maxlength="200" placeholder="#/faq або delivery/"><div class="help">Адреса після назви сайту: <code>#/…</code> або папка сторінки, напр. <code>about/</code>.</div></div>
  <div><label>Джерело <small class="muted">utm_source</small></label><input class="field" name="source" list="utmSrc" maxlength="60" placeholder="instagram" required autocomplete="off"><datalist id="utmSrc">${this.UTM_SRC.map(x=>`<option value="${x}"></option>`).join("")}</datalist><div class="help">Де розміщено посилання: соцмережа, сайт, блогер.</div></div>
  <div><label>Канал <small class="muted">utm_medium</small></label><select class="field" name="medium">${this.UTM_MED.map(([v,l])=>`<option value="${v}">${v} — ${l}</option>`).join("")}<option value="_">Свій…</option></select><input class="field" name="medium2" maxlength="60" placeholder="свій канал латиницею" hidden style="margin-top:6px"></div>
  <div><label>Кампанія <small class="muted">utm_campaign</small></label><input class="field" name="campaign" maxlength="80" placeholder="christmas-2026" required><div class="help">Одна назва для всіх посилань однієї акції — так їх видно разом.</div></div>
  <div><label>Вміст <small class="muted">utm_content, необов’язково</small></label><input class="field" name="content" maxlength="80" placeholder="story-1, banner-red, bio"><div class="help">Щоб розрізнити варіанти в одній кампанії.</div></div>
  <div><label>Ключове слово <small class="muted">utm_term, необов’язково</small></label><input class="field" name="term" maxlength="80" placeholder="ceramic+vase"><div class="help">Для пошукової реклами.</div></div>
  <div class="full"><label>Готове посилання</label><div class="utmout"><code id="utmOut">${esc(SITE_URL)}</code><button type="button" class="btn sm" data-utm="copyout">Копіювати</button></div><div class="help" id="utmNote">Мітки пишуться малими латинськими літерами, пробіли стають «-» — так дані не розпадаються на «Instagram» і «instagram».</div></div>
  <div class="full acts"><button class="btn primary">Зберегти посилання</button><button type="button" class="btn ghost" data-utm="reset">Очистити</button></div>
 </div></form>
 <section class="dbcard" id="utmList"><p class="muted small" style="padding:16px">Завантаження…</p></section>`},
utmRead(f){const k=f.tkind.value;let target=k;
 if(k==="p"){const v=f.tp.value.trim(),p=S.products.find(x=>(x.name+(x.sku?" · "+x.sku:""))===v)||S.products.find(x=>x.name===v||x.sku===v);target=p?"p:"+p.id:""}
 else if(k==="c")target="c:"+f.tc.value;else if(k==="path")target=f.tpath.value.trim()?"path:"+f.tpath.value.trim():"";
 const med=f.medium.value==="_"?this.utmSlug(f.medium2.value):f.medium.value;
 return{name:f.name.value.trim(),target,source:this.utmSlug(f.source.value),medium:med,campaign:this.utmSlug(f.campaign.value),content:this.utmSlug(f.content.value)||null,term:this.utmSlug(f.term.value,true)||null}},
utmPreview(){const f=$("form[data-form=utm]");if(!f)return;const k=f.tkind.value;f.querySelectorAll(".utmpick").forEach(x=>x.hidden=x.dataset.k!==k);f.medium2.hidden=f.medium.value!=="_";
 const o=this.utmRead(f),out=$("#utmOut");out.textContent=this.utmUrl({...o,target:o.target||"home"});
 const n=$("#utmNote");if(n)n.innerHTML=k==="p"&&!o.target&&f.tp.value.trim()?`<span style="color:#a15c00">Товар не знайдено — виберіть зі списку підказок.</span>`:"Мітки пишуться малими латинськими літерами, пробіли стають «-» — так дані не розпадаються на «Instagram» і «instagram»."},
async utmLoad(){const box=$("#utmList");if(!box)return;await this.utmMap();this.utmPreview();
 const to=new Date(),from=new Date(Date.now()-this.utm.days*864e5);
 const[a,b]=await Promise.all([sb.from("utm_links").select("*").order("created_at",{ascending:false}).limit(2000),sb.rpc("utm_link_stats",{p_from:from.toISOString(),p_to:to.toISOString()})]);
 if(!$("#utmList"))return;if(a.error)return box.innerHTML=`<div class="note" style="margin:16px">Не вдалося завантажити: ${esc(a.error.message)}</div>`;
 this.utm.list=a.data||[];this.utm.stats={};(b.data||[]).forEach(x=>{this.utm.stats[[x.source,x.medium,x.campaign].join("|")]=x});this.utm.statErr=b.error?b.error.message:"";this.utmDraw()},
utmDraw(){const box=$("#utmList");if(!box||!this.utm.list)return;const U=this.utm,ql=U.q.trim().toLowerCase(),st=l=>U.stats[[l.source,l.medium,l.campaign].join("|")]||{visits:0,orders:0,revenue:0};
 const L=U.list.filter(l=>!ql||[l.name,l.source,l.medium,l.campaign,l.content||""].join(" ").toLowerCase().includes(ql)),per=25,pages=Math.max(1,Math.ceil(L.length/per)),pg=Math.min(Math.max(1,U.page),pages);U.page=pg;
 const shown=L.slice((pg-1)*per,pg*per),seen={};U.list.forEach(l=>{const k=[l.source,l.medium,l.campaign].join("|");seen[k]=(seen[k]||0)+1});
 const nums=Array.from({length:pages},(_,i)=>i+1).filter(x=>pages<=7||x===1||x===pages||Math.abs(x-pg)<=1).map((x,i,a)=>(i&&x-a[i-1]>1?'<span class="muted">…</span>':"")+(x===pg?`<b aria-current="page">${x}</b>`:`<a href="#" data-utmpg="${x}">${x}</a>`)).join("");
 box.innerHTML=`<h2>Збережені посилання <span class="dbn">${U.list.length}</span></h2>
 <div class="pafilt"><input class="field" id="utmQ" placeholder="Пошук: назва, джерело, кампанія" value="${esc(U.q)}"><select class="field" id="utmDays">${[[7,"7 днів"],[30,"30 днів"],[90,"90 днів"],[365,"Рік"]].map(([v,l])=>`<option value="${v}" ${U.days===v?"selected":""}>Статистика: ${l}</option>`).join("")}</select></div>
 ${U.statErr?`<div class="note" style="margin:0 16px 10px">Статистика недоступна: ${esc(U.statErr)}</div>`:""}
 ${L.length?`<div class="tablewrap"><table class="t utmtbl"><thead><tr><th>Посилання</th><th>Мітки</th><th title="Відвідування з цими source + medium + campaign">Відвідування</th><th>Замовлення</th><th>Виручка</th><th></th></tr></thead><tbody>${shown.map(l=>{const s=st(l),k=[l.source,l.medium,l.campaign].join("|");return `<tr>
  <td class="nm"><b>${esc(l.name)}</b><small>${esc(this.utmTargetName(l.target))} · ${new Date(l.created_at).toLocaleDateString("uk-UA")}</small><code class="utmurl" title="${esc(l.url)}">${esc(l.url)}</code></td>
  <td><span class="ptag">${esc(l.source)}</span> <span class="ptag">${esc(l.medium)}</span><div class="small" style="margin-top:4px"><b>${esc(l.campaign)}</b>${l.content?` · ${esc(l.content)}`:""}${l.term?` · ${esc(l.term)}`:""}</div>${seen[k]>1?`<div class="small muted">спільна статистика з ${seen[k]-1} інш. посиланням (ті самі мітки)</div>`:""}</td>
  <td>${s.visits}</td><td>${s.orders}${s.visits?` <small class="muted">${Math.round(s.orders/s.visits*1000)/10}%</small>`:""}</td><td>${money(+s.revenue||0)}</td>
  <td class="utmacts"><button type="button" class="btn sm" data-utm="copy" data-id="${l.id}">Копіювати</button><button type="button" class="btn sm ghost" data-utm="dup" data-id="${l.id}" title="Нове посилання з цими мітками">Дублювати</button><button type="button" class="btn sm ghost" data-utm="del" data-id="${l.id}" aria-label="Видалити">✕</button></td></tr>`}).join("")}</tbody></table></div>
 ${pages>1?`<nav class="opager anpager"><div class="opmid">${pg>1?`<button type="button" class="btn sm" data-utmpg="${pg-1}">← Назад</button>`:`<span class="btn sm" aria-disabled="true">← Назад</span>`}<span class="opnums">${nums}</span>${pg<pages?`<button type="button" class="btn sm" data-utmpg="${pg+1}">Далі →</button>`:`<span class="btn sm" aria-disabled="true">Далі →</span>`}</div><span class="opcnt">${(pg-1)*per+1}–${Math.min(pg*per,L.length)} з ${L.length}</span></nav>`:""}`
 :`<p class="muted small" style="padding:4px 16px 16px">${U.list.length?"Нічого не знайдено":"Ще немає збережених посилань — створіть перше вище."}</p>`}
 <p class="help" style="padding:0 16px 14px">Відвідування рахуються за першим джерелом візиту; замовлення — оформлені за цей візит (скасовані не враховуються в виручці). Посилання з однаковими source + medium + campaign мають спільну статистику — розрізняйте їх кампанією.</p>`},
async utmSave(f){const o=this.utmRead(f),miss=[];if(!o.name)miss.push(["name","назву"]);if(!o.target)miss.push([f.tkind.value==="p"?"tp":f.tkind.value==="path"?"tpath":"tkind","куди веде посилання"]);if(!o.source)miss.push(["source","джерело"]);if(!o.medium)miss.push([f.medium.value==="_"?"medium2":"medium","канал"]);if(!o.campaign)miss.push(["campaign","кампанію"]);
 if(miss.length){f[miss[0][0]].focus();return toast("Вкажіть "+miss.map(x=>x[1]).join(", "))}
 const row={...o,url:this.utmUrl(o)},b=f.querySelector("button.primary");b.disabled=true;const{data,error}=await sb.from("utm_links").insert(row).select().single();b.disabled=false;
 if(error)return toast("⚠︎ "+error.message);(this.utm.list=this.utm.list||[]).unshift(data);this.utm.page=1;this.utmDraw();
 try{await navigator.clipboard.writeText(data.url);toast("Збережено й скопійовано ✓")}catch(e){toast("Збережено ✓")}
 f.name.value="";f.content.value="";f.term.value="";this.utmPreview()},
async utmClick(b){const a=b.dataset.utm,l=(this.utm.list||[]).find(x=>x.id===b.dataset.id),f=$("form[data-form=utm]");
 if(a==="copyout"||a==="copy"){const t=a==="copy"?l&&l.url:$("#utmOut").textContent;try{await navigator.clipboard.writeText(t);toast("Скопійовано ✓")}catch(e){toast("Не вдалося скопіювати — виділіть і скопіюйте вручну")}return}
 if(a==="reset"){f.reset();this.utmPreview();return}
 if(a==="dup"&&l&&f){const t=l.target||"home",k=t.includes(":")?t.split(":")[0]:t;f.tkind.value=["p","c","path"].includes(k)?k:t;if(k==="p"){const p=prod(t.slice(2));f.tp.value=p?p.name+(p.sku?" · "+p.sku:""):""}if(k==="c")f.tc.value=t.slice(2);if(k==="path")f.tpath.value=t.slice(5);
  f.source.value=l.source;const known=this.UTM_MED.some(([v])=>v===l.medium);f.medium.value=known?l.medium:"_";f.medium2.value=known?"":l.medium;f.campaign.value=l.campaign;f.content.value=l.content||"";f.term.value=l.term||"";f.name.value=l.name+" (копія)";this.utmPreview();f.scrollIntoView({behavior:"smooth",block:"start"});f.name.focus({preventScroll:true});f.name.select();return}
 if(a==="del"&&l){if(!(await this.ask({title:"Видалити посилання?",html:`<p><b>${esc(l.name)}</b></p><p>Саме посилання продовжить працювати там, де його вже опублікували, і відвідування з нього так само видно в «Аналітиці». Зникне лише з цього списку.</p>`,ok:"Видалити"})))return;
  const{error}=await sb.from("utm_links").delete().eq("id",l.id);if(error)return toast("⚠︎ "+error.message);this.utm.list=this.utm.list.filter(x=>x.id!==l.id);this.utmDraw();toast("Видалено")}},
});
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("form[data-form=utm]"))Admin.utmPreview();if(e.target.id==="utmQ"){clearTimeout(Admin._utmT);Admin._utmT=setTimeout(()=>{Admin.utm.q=e.target.value;Admin.utm.page=1;Admin.utmDraw();const q=$("#utmQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},250)}});
document.addEventListener("change",e=>{if(e.target.closest&&e.target.closest("form[data-form=utm]"))Admin.utmPreview();if(e.target.id==="utmDays"){Admin.utm.days=+e.target.value;Admin.utmLoad()}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-utm],[data-utmpg]");if(!b)return;e.preventDefault();if(b.dataset.utmpg){Admin.utm.page=+b.dataset.utmpg;Admin.utmDraw();const l=$("#utmList");if(l)l.scrollIntoView({block:"start"});return}Admin.utmClick(b)});
