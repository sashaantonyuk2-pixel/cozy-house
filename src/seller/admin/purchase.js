/* ===== Seller Central · Сторінка замовлення: шапка зі шляхом замовлення і «Товари і закупівля» =====
   Постачальник, посилання на закупівлю й «Закуплено» для кожного товару — public.order_purchases (order_id, idx); бачать власник і менеджер.
   Порожній постачальник / посилання = з картки товару (product_suppliers). «Запам’ятати» записує їх і в картку товару. */
Object.assign(Admin,{
purch:{id:0,rows:{}},itemsCancel:0,purDirty:false,
canBuy(){return this.role()!=="warehouse"},
async loadPurch(id){if(!this.canBuy())return this.purch={id,rows:{}};const{data,error}=await sb.from("order_purchases").select("*").eq("order_id",id);
 this.purch={id,rows:Object.fromEntries((data||[]).map(r=>[r.idx,r])),err:error?error.message:""}},
purOf(x,i){const r=this.purch.rows[i]||{},p=prod(x.id)||{};return{sup:r.supplier_id||p.supplierId||"",links:r.links||r.url?lnkOf(r.url,r.links):lnkOf(p.supplierUrl,p.supplierLinks),bought:r.bought_at||null,own:!!(r.supplier_id||r.url)}},
purCount(o){const L=(o.items||[]).map((x,i)=>[x,i]).filter(([x])=>this.liveQ(x)>0);return[L.filter(([,i])=>(this.purch.rows[i]||{}).bought_at).length,L.length]},
/* ---- list of purchase links (product editor and order page) ---- */
LNK_MAX:10,
lnkRow(l={}){const ok=/^https?:\/\//i.test(l.url||"");return `<div class="lnkrow"><input class="field" name="ln" maxlength="60" value="${esc(l.name||"")}" placeholder="Назва: Amazon" aria-label="Назва посилання"><input class="field" name="lu" type="url" maxlength="500" value="${esc(l.url||"")}" placeholder="https://…" aria-label="Посилання на закупівлю"><a class="btn sm" data-buy ${ok?`href="${esc(l.url)}"`:"hidden"} target="_blank" rel="noopener noreferrer" title="Відкрити в новій вкладці">Купити ↗</a><button type="button" class="btn sm ghost" data-lnk="del" aria-label="Прибрати посилання">✕</button></div>`},
lnkBox(L){return `<div class="lnkbox"><div class="lnkrows">${(L.length?L:[{}]).map(x=>this.lnkRow(x)).join("")}</div><button type="button" class="linkbtn textlink small" data-lnk="add" ${L.length>=this.LNK_MAX?"hidden":""}>＋ Ще посилання</button></div>`},
/* {list:[{url,name}]} — empty rows are skipped; bad = the field to fix */
lnkRead(f){const list=[],seen=new Set();for(const r of f.querySelectorAll(".lnkrow")){const n=r.querySelector("[name=ln]"),u=r.querySelector("[name=lu]"),url=u.value.trim(),name=n.value.trim();if(!url&&!name)continue;
  if(!url)return{bad:u,msg:`Вкажіть посилання для «${name}»`,list};if(!/^https?:\/\/[^\s]+\.[^\s]+$/i.test(url))return{bad:u,msg:"Посилання має починатися з https://",list};if(seen.has(url))return{bad:u,msg:"Це посилання вже є у списку",list};seen.add(url);list.push({url,name})}return{list}},
lnkClick(b){const box=b.closest(".lnkbox"),rows=box.querySelector(".lnkrows"),add=box.querySelector("[data-lnk=add]"),f=b.closest("form");
 if(b.dataset.lnk==="add"){rows.insertAdjacentHTML("beforeend",this.lnkRow());rows.lastElementChild.querySelector("[name=lu]").focus()}else{b.closest(".lnkrow").remove();if(!rows.children.length)rows.innerHTML=this.lnkRow();}
 add.hidden=rows.children.length>=this.LNK_MAX;if(f.classList.contains("opur"))this.purInput(f)},
/* ---- header: number, badges, deadline, actions, progress ---- */
orderTop(o,ev){const c=o.customer||{},dt=d=>new Date(d).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}),n=(o.items||[]).reduce((s,x)=>s+this.liveQ(x),0),bar=this.ordTopBar(o);
 return `<div class="panel otop"><div class="otophead"><div><h1>${esc(o.order_no)}</h1><div class="muted small">${dt(o.created_at)} · ${n} шт. · <b>${money(o.total)}</b></div></div><div class="otopbd">${this.statusBadge(o)}${this.payPill(o)}</div>
 <div class="acts otopact"><button class="btn sm" data-act="a:ocontact" data-id="${o.id}" aria-expanded="false" aria-controls="ocontact">Написати</button>${this.ordActs(o)}</div></div>${bar}<div id="ordSteps">${this.orderSteps(o,ev)}</div></div>`},
orderSteps(o,ev){if(["cancelled","returned"].includes(o.status))return "";const s=o.status,at=k=>{const h=(ev||this.ordEv||[]).find(e=>e.to===k);return h?h.at:null},d=x=>x?new Date(x).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"}):"";
 const past=["confirmed","shipped","completed"].includes(s),sh=["shipped","completed"].includes(s),[b,m]=this.purCount(o),L=[["Нове",d(o.created_at),true],["Підтверджене",d(at("confirmed")),past],...(this.canBuy()?[["Закупівля",`${b} з ${m}`,m>0&&b===m]]:[]),[this.isPartial(o)?"Частково відправлене":"Відправлене",sh?d(o.shipped_at):"",sh],["Доставлене",d(o.delivered_at),s==="completed"]];
 return `<ol class="osteps">${L.map(([l,x,on])=>`<li class="${on?"on":""}"><i aria-hidden="true"></i><span>${l}${x?` <small>${x}</small>`:""}</span></li>`).join("")}</ol>`},
/* ---- items ---- */
itemsPanel(o){const can=["new","confirmed"].includes(o.status)&&this.multi(o),cm=can&&this.itemsCancel===o.id,items=o.items||[];
 const rows=items.map((x,i)=>{const p=prod(x.id),live=this.liveQ(x),cq=+x.cancelled_qty||0,sq=this.shipQ(o,i),rem=this.remQ(o,i),pk=(o.shipments||[]).filter(s=>(s.items||[]).some(l=>+l.i===i)).map(s=>s.n);
  return `<div class="oit"><div class="oline ${cm?"osel":""} ${live===0?"ocanc":""}">${cm?`<span class="ocheck">${rem?`<input type="checkbox" name="ci" value="${i}" data-ach="ocisel" aria-label="Вибрати «${esc(x.name)}»">`:""}</span>`:""}
  <img src="${esc(p?img0(p):"")}" alt=""><div><b>${p?`<a class="textlink" href="#/admin/product/${p.id}">${esc(x.name)}</a>`:esc(x.name)}</b>${x.opt?`<div class="small">${esc(optStr(x.opt,p))}</div>`:""}
  ${Array.isArray(x.lead)?`<div class="small"><span class="ptag w">на замовлення: ${leadTxt(x.lead.map(Number),true)}</span></div>`:""}<div class="small muted">${x.sku?"SKU "+esc(x.sku)+" · ":""}на складі: ${p?vStock(p,x.opt):"—"}</div>
  ${cq?`<div class="small ocnote">✕ Скасовано ${cq} шт. · ${esc(this.creasonUa(x.cancel_reason))}</div>`:""}
  ${pk.length?`<div class="small opkg">${pk.map(n=>"посилка "+n).join(", ")}${sq<live?` · відправлено ${sq} з ${live}`:""}</div>`:""}
  ${cm&&rem>1?`<label class="small ociq">Скасувати шт.: <input type="number" class="field" name="cq_${i}" min="1" max="${rem}" value="${rem}"></label>`:""}</div>
  <div class="small">${live?`${live} × ${money(x.price)}${cq?` <s class="muted" title="Було замовлено">${+x.qty}</s>`:""}`:`<s class="muted">${+x.qty} × ${money(x.price)}</s>`}</div><b>${money((+x.price||0)*live)}</b></div>
  ${!cm&&live&&this.canBuy()&&o.status!=="cancelled"?`<div class="opurw" id="pur-${i}">${this.purForm(o,x,i)}</div>`:""}</div>`}).join("");
 const err=this.purch.err?`<div class="note">Не вдалося завантажити закупівлю: ${esc(this.purch.err)}</div>`:"";
 return `<div class="panel" id="itemsBox"><h2>${this.canBuy()?"Товари і закупівля":"Товари"}</h2>${err}${cm?`<form data-form="ocitems" data-id="${o.id}" novalidate>${rows}<div class="ocibar"><span class="small muted">Позначте товар, якого немає — сума перерахується.</span><select class="field" name="reason" aria-label="Причина (бачить покупець)">${this.CREASONS.map(([v,l])=>`<option value="${v}">${l}</option>`).join("")}</select><button type="button" class="btn sm" data-pur="cancelmode" data-id="${o.id}">Назад</button><button class="btn sm danger" disabled>✕ Скасувати вибрані</button></div></form>`
 :rows+(can?`<button type="button" class="btn sm ghost ocbtn" data-pur="cancelmode" data-id="${o.id}">✕ Скасувати товар, якого немає</button>`:"")}</div>`},
sumPanel(o){const c=o.customer||{},sub=(o.items||[]).reduce((s,x)=>s+(+x.price||0)*this.liveQ(x),0);return `<div class="panel osum"><h2>Сума</h2><div class="row"><span>Товари</span><span>${money(sub)}</span></div><div class="row"><span>Доставка</span><span>${+o.shipping?money(o.shipping):"безкоштовно"}</span></div><div class="row"><span>Податок${+o.tax_rate?` <span class="muted small">${esc(c.state||"")} ${+o.tax_rate}%</span>`:""}</span><span>${money(o.tax||0)}</span></div><div class="row total"><span>Разом</span><span>${money(o.total)}</span></div></div>`},
purTag(u){return u.bought?`<span class="ptag ok" title="${esc(new Date(u.bought).toLocaleString("uk-UA"))}">✓ Закуплено ${new Date(u.bought).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"})}</span>`:u.sup?`<span class="ptag">Не закуплено</span>`:`<span class="ptag w">Немає постачальника</span>`},
purForm(o,x,i){const u=this.purOf(x,i),S1=(S.suppliers||[]).filter(s=>s.status!=="archived"||s.id===u.sup);
 return `<form class="opur" data-form="opur" data-id="${o.id}" data-i="${i}" novalidate>${this.purTag(u)}<select class="field" name="sup" aria-label="Постачальник: ${esc(x.name)}"><option value="">— вибрати постачальника —</option>${S1.map(s=>`<option value="${esc(s.id)}" ${s.id===u.sup?"selected":""}>${esc(s.name)}</option>`).join("")}<option value="__new">＋ Новий постачальник…</option></select>
 <input class="field" name="nsup" maxlength="80" placeholder="Назва нового постачальника" aria-label="Назва нового постачальника" hidden>
 <button type="button" class="btn sm" data-pur="buy">${u.bought?"↩ Не закуплено":"✓ Закуплено"}</button>
 ${this.lnkBox(u.links)}
 <div class="opursave" hidden><label class="check small"><input type="checkbox" name="keep" checked> Запам’ятати в картці товару</label><button class="btn sm primary">Зберегти</button><button type="button" class="btn sm ghost" data-pur="undo">Скасувати</button></div></form>`},
purOrder(f){return this.ordersData.find(x=>x.id===+f.dataset.id)},
purChanged(f){const o=this.purOrder(f),u=this.purOf(o.items[+f.dataset.i],+f.dataset.i);const L=[...f.querySelectorAll(".lnkrow")].map(r=>({url:r.querySelector("[name=lu]").value.trim(),name:r.querySelector("[name=ln]").value.trim()})).filter(l=>l.url||l.name);return f.sup.value!==u.sup||JSON.stringify(L)!==JSON.stringify(u.links)},
purInput(f){f.nsup.hidden=f.sup.value!=="__new";const ch=this.purChanged(f);f.querySelector(".opursave").hidden=!ch;f.classList.toggle("dirty",ch);this.purDirty=!!document.querySelector(".opur.dirty")},
purDraw(o,i){const w=$("#pur-"+i);if(w)w.innerHTML=this.purForm(o,o.items[i],i);clearTimeout(this._supoT);this._supoT=setTimeout(()=>{if($("#supoBox"))this.supoRedraw(o)},0);this.purDirty=!!document.querySelector(".opur.dirty");const st=$("#ordSteps");if(st)st.innerHTML=this.orderSteps(o)},
async purSave(f,bought){const o=this.purOrder(f),i=+f.dataset.i,x=o.items[i],u=this.purOf(x,i),ch=this.purChanged(f);let sup=f.sup.value;const l=this.lnkRead(f);
 if(sup==="__new"){const nm=f.nsup.value.trim();if(!nm){f.nsup.hidden=false;f.nsup.focus();return toast("Вкажіть назву постачальника")}}
 if(bought!==undefined&&bought&&!sup){f.sup.focus();return toast("Спершу виберіть постачальника")}
 if(l.bad){l.bad.focus();return toast(l.msg)}const links=l.list,url=links.length?links[0].url:"";
 const keep=ch&&f.keep.checked,B=[...f.querySelectorAll("button")];B.forEach(b=>b.disabled=true);const fail=e=>{B.forEach(b=>b.disabled=false);toast("⚠︎ "+e.message)};
 if(sup==="__new"){const nm=f.nsup.value.trim(),ex=(S.suppliers||[]).find(s=>s.name.trim().toLowerCase()===nm.toLowerCase());
  if(ex)sup=ex.id;else{const{data,error}=await sb.from("suppliers").insert({name:nm}).select().single();if(error)return fail(error);(S.suppliers=S.suppliers||[]).push(data);S.suppliers.sort((a,b)=>a.name.localeCompare(b.name));sup=data.id}}
 const p=prod(x.id),row={order_id:o.id,idx:i,supplier_id:sup||null,url:url||null,links,bought_at:bought===undefined?u.bought:bought?new Date().toISOString():null,updated_at:new Date().toISOString()};
 const{error}=await sb.from("order_purchases").upsert(row,{onConflict:"order_id,idx"});if(error)return fail(error);
 if(this.purch.id===o.id)this.purch.rows[i]=row;let warn="";
 if(keep&&p){const{error:e2}=await sb.from("product_suppliers").upsert({product_id:p.id,supplier_id:sup||null,supplier_url:url||null,links},{onConflict:"product_id"});
  if(e2)warn=" · картку товару не оновлено: "+e2.message;else{p.supplierId=sup;p.supplierUrl=url;p.supplierLinks=links.map(x=>({...x}));if(Seller.synced&&Seller.synced.sp){const pr=Seller.synced.sp[p.id]?JSON.parse(Seller.synced.sp[p.id]):supRow(p);Seller.synced.sp[p.id]=JSON.stringify({...pr,supplier_id:sup||null,supplier_url:url||null,links})}}}
 toast((bought===undefined?"Збережено ✓":bought?"Позначено закупленим ✓":"Позначку знято")+warn);
 /* the same product may be in the order twice */
 (o.items||[]).forEach((y,k)=>{if(k===i||y.id===x.id&&keep&&!document.querySelector(`#pur-${k} .opur.dirty`))this.purDraw(o,k)})},
purClick(b){const a=b.dataset.pur,f=b.closest("form");
 if(a==="buy"){const o=this.purOrder(f),u=this.purOf(o.items[+f.dataset.i],+f.dataset.i);return this.purSave(f,!u.bought)}
 if(a==="undo")return this.purDraw(this.purOrder(f),+f.dataset.i);
 if(a==="cancelmode"){if(this.purDirty&&!confirm("Є незбережені зміни в закупівлі. Продовжити без збереження?"))return;const id=+b.dataset.id,o=this.ordersData.find(x=>x.id===id),box=$("#itemsBox");this.itemsCancel=this.itemsCancel===id?0:id;this.purDirty=false;if(o&&box)box.outerHTML=this.itemsPanel(o)}},
});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pur]");if(b)Admin.purClick(b);const l=e.target.closest&&e.target.closest("[data-lnk]");if(l){if(l.closest('[data-form="product"]'))Admin.edDirty=true;Admin.lnkClick(l)}});
/* «Купити» follows what is typed in the row */
document.addEventListener("input",e=>{if(e.target.name!=="lu")return;const a=e.target.closest(".lnkrow").querySelector("[data-buy]"),u=e.target.value.trim();if(/^https?:\/\/[^\s]+\.[^\s]+$/i.test(u)){a.href=u;a.hidden=false}else{a.removeAttribute("href");a.hidden=true}});
["input","change"].forEach(v=>document.addEventListener(v,e=>{const f=e.target.closest&&e.target.closest(".opur");if(f&&e.target.name!=="keep")Admin.purInput(f);if(v==="change"&&e.target.name==="sup"&&f&&e.target.value==="__new")f.nsup.focus()}));
document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.id==="costDet")LS.set("costOpen",d.open)},true);
