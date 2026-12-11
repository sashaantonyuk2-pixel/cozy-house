/* ===== Seller Central · Замовлення постачальникам (дропшип) =====
   На сторінці замовлення товари групуються за постачальником (як у «Товари і закупівля»).
   Для кожного постачальника — заявка англійською (текст / лист / CSV), статус, № у постачальника, трек, фактична закупка.
   public.order_supplier_orders (order_id, supplier_id); налаштування — suppliers.order_method / order_email / account_no / blind_ship / po_note.
   API конкретного постачальника підключається пізніше в цей самий блок (suppliers.integration). */
Object.assign(Admin,{
supo:{id:0,rows:{}},
SUPO_ST:[["draft","Не надіслано","w"],["sent","Надіслано","i"],["confirmed","Підтверджено","i"],["shipped","Відправлено постачальником","ok"],["problem","Проблема","bad"],["cancelled","Скасовано",""]],
supoSt(k){return this.SUPO_ST.find(x=>x[0]===k)||this.SUPO_ST[0]},
async loadSupOrd(id){if(!this.canBuy())return this.supo={id,rows:{}};const{data,error}=await sb.from("order_supplier_orders").select("*").eq("order_id",id);
 this.supo={id,rows:Object.fromEntries((data||[]).map(r=>[r.supplier_id,r])),err:error?error.message:""}},
/* items of the order grouped by supplier: [{sup, lines:[{i,x,qty,p}]}]; items without a supplier go to sup=null */
supoGroups(o){const G=new Map();(o.items||[]).forEach((x,i)=>{const qty=this.liveQ(x);if(!qty)return;const u=this.purOf(x,i),k=u.sup||"";if(!G.has(k))G.set(k,{sup:u.sup?this.supById(u.sup):null,id:u.sup||"",lines:[]});G.get(k).lines.push({i,x,qty,p:prod(x.id)})});
 return [...G.values()].sort((a,b)=>(a.id?0:1)-(b.id?0:1))},
supoPanel(o){if(!this.canBuy()||["cancelled"].includes(o.status))return "";const G=this.supoGroups(o);if(!G.length)return "";
 const open=G.filter(g=>g.id&&!["shipped","cancelled"].includes((this.supo.rows[g.id]||{}).status)).length;
 const n=G.filter(g=>g.id).length,isOpen=LS.get("supoOpen",false);
 return `<details class="panel supobox" id="supoBox" ${isOpen?"open":""} ontoggle="LS.set('supoOpen',this.open)"><summary><h2>Замовлення постачальникам <span class="muted small" style="font-weight:400">${n?`${n} постач.`:"без постачальника"}</span> ${open?`<span class="ptag w">${open} не завершено</span>`:n?`<span class="ptag ok">усе відправлено</span>`:""}</h2></summary>
 ${this.supo.err?`<div class="note">Не вдалося завантажити: ${esc(this.supo.err)}</div>`:""}
 <p class="muted small" style="margin:-4px 0 12px">Товари згруповані за постачальником з блоку «Товари і закупівля». Надішліть заявку, впишіть номер замовлення в постачальника, а коли він відправить — трек-номер і передайте посилку покупцю.</p>
 ${G.map(g=>g.id?this.supoCard(o,g):`<div class="supo none"><b>Без постачальника</b><div class="small">${g.lines.map(l=>`${l.qty} × ${this.lineName(l.x)}`).join("<br>")}</div><div class="small muted" style="margin-top:6px">Виберіть постачальника в «Товари і закупівля» вище — тоді тут з’явиться заявка.</div></div>`).join("")}</details>`},
supoCard(o,g){const s=g.sup||{name:"Постачальник"},r=this.supo.rows[g.id]||{},[st,stL,stC]=this.supoSt(r.status||"draft"),M=Object.fromEntries(this.SUP_METHODS||[]),C=this.CARRIERS,own=r.carrier&&!C.includes(r.carrier);
 const shipped=g.lines.every(l=>this.remQ(o,l.i)===0),canPass=r.tracking&&!shipped&&["new","confirmed"].includes(o.status),dt=x=>x?new Date(x).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"}):"";
 return `<form class="supo" data-form="supo" data-id="${o.id}" data-sup="${esc(g.id)}" novalidate>
 <div class="supohead"><div><b><a class="textlink" href="#/admin/supplier/${esc(g.id)}">${esc(s.name)}</a></b> <span class="small muted">· ${esc(M[s.order_method||"manual"]||"")}</span></div><span class="ptag ${stC}">${stL}${r.sent_at&&st!=="draft"?` · ${dt(r.sent_at)}`:""}</span></div>
 <ul class="supolines">${g.lines.map(l=>`<li><b>${l.qty} ×</b> ${this.lineName(l.x)}${l.p&&l.p.supplierSku?` <span class="muted small">· SKU постачальника ${esc(l.p.supplierSku)}</span>`:` <span class="ptag w small">немає SKU постачальника</span>`}${l.p&&l.p.cost!=null?` <span class="muted small">· закупка ${money(l.p.cost)}</span>`:""}</li>`).join("")}</ul>
 <div class="acts" style="margin:8px 0 12px"><button type="button" class="btn sm ${st==="draft"?"primary":""}" data-supo="po">📄 Заявка постачальнику</button>${canPass?`<button type="button" class="btn sm primary" data-supo="pass">🚚 Передати трек покупцю</button>`:""}${shipped&&r.tracking?`<span class="small muted" style="align-self:center">✓ посилку передано покупцю</span>`:""}</div>
 <div class="form supoform">
  <div><label>Статус</label><select class="field" name="status">${this.SUPO_ST.map(([k,l])=>`<option value="${k}" ${k===st?"selected":""}>${l}</option>`).join("")}</select></div>
  <div><label>№ замовлення в постачальника</label><input class="field" name="sup_order_no" maxlength="80" value="${esc(r.sup_order_no||"")}" placeholder="Напр.: SO-104233"></div>
  <div><label>Перевізник</label><select class="field" name="carrier">${C.map(x=>`<option value="${x}" ${r.carrier===x||(x==="Other"&&own)?"selected":""}>${x==="Other"?"Інший":x}</option>`).join("")}</select><input class="field" name="carrier_other" maxlength="40" placeholder="Назва англійською" value="${esc(own?r.carrier:"")}" style="margin-top:6px" ${own?"":"hidden"}></div>
  <div><label>Трек-номер</label><input class="field" name="tracking" maxlength="80" value="${esc(r.tracking||"")}" placeholder="Від постачальника" autocomplete="off"></div>
  <div><label>Фактична закупка: товари, $</label><input class="field" name="cost_items" type="number" min="0" step="0.01" value="${r.cost_items??""}" placeholder="${(()=>{const c=g.lines.reduce((t,l)=>l.p&&l.p.cost!=null?t+l.p.cost*l.qty:NaN,0);return isNaN(c)?"":c.toFixed(2)})()}"></div>
  <div><label>Доставка постачальника, $</label><input class="field" name="cost_ship" type="number" min="0" step="0.01" value="${r.cost_ship??""}"></div>
  <div class="full"><label>Нотатка</label><input class="field" name="note" maxlength="1000" value="${esc(r.note||"")}" placeholder="Напр.: постачальник замінив колір, чекаємо відповіді…"></div>
 </div><div class="acts" style="margin-top:10px"><button class="btn sm primary">Зберегти</button></div></form>`},
/* the PO text in English — what the supplier receives */
supoText(o,g){const s=g.sup||{},c=o.customer||{},r=this.supo.rows[g.id]||{},brand=S.settings.name||"CozyHouseVibe";
 const L=g.lines.map(l=>`- ${l.qty} x ${l.x.name}${l.x.opt?` (${optStr(l.x.opt,l.p)})`:""}${l.p&&l.p.supplierSku?` | your SKU: ${l.p.supplierSku}`:""}${l.x.sku?` | our SKU: ${l.x.sku}`:""}`).join("\n");
 const addr=[c.name,c.address,c.address2,[c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "),"United States",c.phone?"Phone: "+c.phone:""].filter(Boolean).join("\n");
 const subj=`Dropship order ${o.order_no} — ${brand}`;
 const body=`Hello${s.contact_name?" "+s.contact_name.split(" ")[0]:""},

Please ship the following order directly to our customer.${s.blind_ship===false?"":"\nBlind shipping, please: no invoice, prices or promotional materials in the package."}

Our PO: ${o.order_no}${s.account_no?`\nOur account: ${s.account_no}`:""}

Items:
${L}

Ship to:
${addr}
${s.po_note?"\n"+s.po_note.trim()+"\n":""}
Please reply with your order number and the tracking number once it ships.

Thank you,
${brand}`;return{subj,body,to:s.order_email||s.email||""}},
supoCsv(o,g){const c=o.customer||{},q=v=>`"${String(v??"").replace(/"/g,'""')}"`,H=["PO","Supplier SKU","Our SKU","Product","Options","Qty","Ship to name","Address 1","Address 2","City","State","ZIP","Country","Phone"];
 return [H.map(q).join(","),...g.lines.map(l=>[o.order_no,l.p&&l.p.supplierSku||"",l.x.sku||"",l.x.name,l.x.opt?optStr(l.x.opt,l.p):"",l.qty,c.name,c.address,c.address2||"",c.city,c.state,c.zip,"US",c.phone||""].map(q).join(","))].join("\r\n")},
supoDlg(o,g){const t=this.supoText(o,g),s=g.sup||{},r=this.supo.rows[g.id]||{},noSku=g.lines.filter(l=>!(l.p&&l.p.supplierSku)).length;
 let d=$("#supoDlg");if(!d){d=document.createElement("dialog");d.id="supoDlg";d.className="dlg";document.body.appendChild(d)}
 d.innerHTML=`<form method="dialog" class="stack" style="min-width:min(640px,90vw)"><h2 style="margin:0">Заявка: ${esc(s.name||"")}</h2>
 ${noSku?`<div class="note">У ${noSku} товар(ів) не вказано SKU постачальника — постачальник може не зрозуміти, що саме відправити. Додайте SKU в картці товару.</div>`:""}
 <div class="small muted">Тема: <b>${esc(t.subj)}</b>${t.to?` · кому: <b>${esc(t.to)}</b>`:` · <span style="color:#a15c00">email для замовлень не вказано в картці постачальника</span>`}</div>
 <textarea class="field" id="supoTxt" style="min-height:300px;font-family:var(--mono,monospace);font-size:13px">${esc(t.body)}</textarea>
 <div class="acts"><button type="button" class="btn sm" data-supo="copy">Копіювати текст</button><button type="button" class="btn sm" data-supo="mail" ${t.to?"":"disabled title='Вкажіть email у картці постачальника'"}>✉ Відкрити в пошті</button><button type="button" class="btn sm" data-supo="csv">⬇ CSV</button>
 <button type="button" class="btn sm primary" data-supo="sent" style="margin-left:auto">${r.status&&r.status!=="draft"?"Позначено як надіслану ✓":"Позначити: заявку надіслано"}</button><button class="btn sm ghost" value="close">Закрити</button></div>
 <p class="small muted" style="margin:0">Адресу й телефон покупця постачальник отримує лише для доставки. Текст можна змінити перед копіюванням — у системі він не зберігається.</p></form>`;
 d.dataset.id=o.id;d.dataset.sup=g.id;d.showModal()},
supoFind(id,sup){const o=this.ordersData.find(x=>x.id===+id);if(!o)return[];const g=this.supoGroups(o).find(x=>x.id===sup);return[o,g]},
async supoUpsert(o,g,patch){const prev=this.supo.rows[g.id]||{},row={order_id:o.id,supplier_id:g.id,status:prev.status||"draft",...patch,updated_at:new Date().toISOString()};
 const{data,error}=await sb.from("order_supplier_orders").upsert(row,{onConflict:"order_id,supplier_id"}).select().single();if(error){toast("⚠︎ "+error.message);return null}
 if(this.supo.id===o.id)this.supo.rows[g.id]=data;return data},
/* "sent" also marks the items as bought in «Товари і закупівля» */
async supoMarkBought(o,g){const now=new Date().toISOString(),R=g.lines.filter(l=>!(this.purch.rows[l.i]||{}).bought_at).map(l=>{const u=this.purOf(l.x,l.i);return{order_id:o.id,idx:l.i,supplier_id:g.id,url:u.links.length?u.links[0].url:null,links:u.links,bought_at:now,updated_at:now}});
 if(!R.length)return;const{error}=await sb.from("order_purchases").upsert(R,{onConflict:"order_id,idx"});if(error)return toast("⚠︎ Закупку не позначено: "+error.message);R.forEach(x=>{if(this.purch.id===o.id)this.purch.rows[x.idx]=x;this.purDraw(o,x.idx)})},
supoRedraw(o){const b=$("#supoBox");if(b)b.outerHTML=this.supoPanel(o);const st=$("#ordSteps");if(st)st.innerHTML=this.orderSteps(o)},
async supoSave(f){const[o,g]=this.supoFind(f.dataset.id,f.dataset.sup);if(!o||!g)return;const prev=this.supo.rows[g.id]||{},num=k=>{const v=String(f[k].value).trim();return v===""?null:Math.round(+v*100)/100};
 const carrier=f.carrier.value==="Other"?f.carrier_other.value.trim():f.carrier.value,tracking=f.tracking.value.trim();let status=f.status.value;
 for(const k of["cost_items","cost_ship"]){const v=num(k);if(v!=null&&!(v>=0&&v<1e7)){f[k].focus();return toast("Перевірте суму")}}
 if(tracking&&["draft","sent","confirmed"].includes(status))status="shipped";
 const now=new Date().toISOString(),patch={status,sup_order_no:f.sup_order_no.value.trim()||null,carrier:tracking||f.carrier.value==="Other"?carrier||null:prev.carrier||null,tracking:tracking||null,cost_items:num("cost_items"),cost_ship:num("cost_ship"),note:f.note.value.trim()||null,
  sent_at:prev.sent_at||(status!=="draft"?now:null),confirmed_at:prev.confirmed_at||(["confirmed","shipped"].includes(status)?now:null),shipped_at:status==="shipped"?prev.shipped_at||now:null};
 if(!tracking)patch.carrier=null;
 const b=f.querySelector("button.primary:not([data-supo])");if(b)b.disabled=true;const r=await this.supoUpsert(o,g,patch);if(b)b.disabled=false;if(!r)return;
 if(status!=="draft"&&!prev.sent_at)await this.supoMarkBought(o,g);
 toast(status==="shipped"&&!prev.tracking&&tracking?"Збережено ✓ Тепер передайте трек покупцю":"Збережено ✓");this.supoRedraw(o)},
/* open the order's ship form with these items and the supplier's tracking */
supoPass(o,g){const r=this.supo.rows[g.id]||{},w=$("#ship-"+o.id);if(!w)return toast("Форма відправлення недоступна для цього замовлення");w.hidden=false;const f=w.querySelector("form[data-form=ship]");if(!f)return;
 const pick=f.querySelector("[name=smode][value=pick]");if(pick&&(g.lines.length<this.remLines(o).length||g.lines.some(l=>this.remQ(o,l.i)>l.qty))){pick.checked=true;pick.dispatchEvent(new Event("change",{bubbles:true}));pick.click();
  f.querySelectorAll("[name=si]").forEach(c=>{const l=g.lines.find(x=>x.i===+c.value);c.checked=!!l;if(l){const q=f.querySelector(`[name="sq_${l.i}"]`);if(q)q.value=Math.min(l.qty,this.remQ(o,l.i))}})}
 const C=this.CARRIERS,known=C.includes(r.carrier)&&r.carrier!=="Other";f.carrier.value=known?r.carrier:"Other";f.carrier.dispatchEvent(new Event("change",{bubbles:true}));if(!known&&f.carrier_other){f.carrier_other.hidden=false;f.carrier_other.value=r.carrier||""}
 f.tracking.value=r.tracking||"";f.tracking.dispatchEvent(new Event("input",{bubbles:true}));w.scrollIntoView({block:"center",behavior:"smooth"});const e=f.querySelector("[name=eta]");if(e&&!e.value)e.focus({preventScroll:true});
 toast("Перевірте дату доставки й натисніть «Відправити» — покупець отримає трек")},
async supoClick(b){const a=b.dataset.supo,d=b.closest("#supoDlg"),f=b.closest("form[data-form=supo]"),[o,g]=d?this.supoFind(d.dataset.id,d.dataset.sup):f?this.supoFind(f.dataset.id,f.dataset.sup):[];if(!o||!g)return;
 if(a==="po")return this.supoDlg(o,g);if(a==="pass")return this.supoPass(o,g);
 const txt=($("#supoTxt")||{}).value||this.supoText(o,g).body,t=this.supoText(o,g);
 if(a==="copy"){try{await navigator.clipboard.writeText(txt);toast("Скопійовано ✓")}catch(e){$("#supoTxt").select();toast("Натисніть Ctrl+C / ⌘C")}return}
 if(a==="mail"){location.href=`mailto:${encodeURIComponent(t.to)}?subject=${encodeURIComponent(t.subj)}&body=${encodeURIComponent(txt)}`;return}
 if(a==="csv"){const u=URL.createObjectURL(new Blob(["﻿"+this.supoCsv(o,g)],{type:"text/csv;charset=utf-8"})),l=document.createElement("a");l.href=u;l.download=`${o.order_no}-${(g.sup&&g.sup.name||"supplier").replace(/[^\w-]+/g,"_")}.csv`;l.click();setTimeout(()=>URL.revokeObjectURL(u),2000);return}
 if(a==="sent"){const prev=this.supo.rows[g.id]||{};if(prev.status&&prev.status!=="draft")return d.close();const now=new Date().toISOString(),r=await this.supoUpsert(o,g,{status:"sent",sent_at:now});if(!r)return;await this.supoMarkBought(o,g);d.close();toast("Заявку позначено надісланою ✓");this.supoRedraw(o)}},
});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-supo]");if(b){e.preventDefault();Admin.supoClick(b)}});
document.addEventListener("change",e=>{const f=e.target.closest&&e.target.closest("form[data-form=supo]");if(f&&e.target.name==="carrier"){f.carrier_other.hidden=e.target.value!=="Other";if(e.target.value==="Other")f.carrier_other.focus()}});
