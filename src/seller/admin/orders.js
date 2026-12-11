/* ===== Seller Central · Замовлення: список, сторінка замовлення, оплата, доставка, повернення ===== */
Object.assign(Admin,{
/* ---- single order page ---- */
PAY:{unpaid:"Не оплачено",paid:"Оплачено",partially_refunded:"Частково повернено",refunded:"Кошти повернено"},
PMETHODS:["Payoneer (payment link)","Western Bid","PayPal","Bank transfer","Cash","Other"],/* saved in English — the customer sees it on the invoice */
PMLABEL:{"Payoneer (payment link)":"Payoneer (посилання на оплату)","Bank transfer":"Банківський переказ","Cash":"Готівка","Other":"Інше"},
payPill(o){const k=o.payment_status||"unpaid";if(k==="unpaid")return"";return `<span class="paypill p-${k}">${this.PAY[k]}</span>`},
afterOrderChange(id){if($("#ordPage"))this.fillOrder(id);else this.fillOrders();this.ordBadge()},
orderPage(id){setTimeout(()=>this.fillOrder(id),0);return `<div class="crumbs" style="margin-bottom:8px"><a href="#/admin/orders">← Замовлення</a></div><div id="ordPage"><p class="muted">Завантаження…</p></div>`},
addrText(c){return [c.name,c.address,c.address2,[c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "),"United States"].filter(Boolean).join("\n")},
async fillOrder(id){
 const{data:o,error}=await sb.from("orders").select("*,order_notes(admin_note,return_note,refund_note)").eq("id",+id).maybeSingle();const box=$("#ordPage");if(!box)return;
 if(error||!o){box.innerHTML=`<div class="empty"><b>Замовлення не знайдено</b>${error?esc(error.message):""}</div>`;return}
 const i=this.ordersData.findIndex(x=>x.id===o.id);if(i>=0)this.ordersData[i]=o;else this.ordersData.push(o);
 if(this.itemsCancel!==o.id)this.itemsCancel=0;this.purDirty=false;
 const[{data:hist}]=await Promise.all([sb.from("audit_log").select("at,actor_email,details").eq("table_name","orders").eq("row_id",String(o.id)).order("at",{ascending:true}).limit(200),this.loadPurch(o.id),this.loadSupOrd(o.id)]);if(!box.isConnected||this.purch.id!==o.id)return;
 const c=o.customer||{},items=o.items||[],addr=this.addrText(c),tu=trackUrl(o.carrier,o.tracking_number);
 const dt=d=>new Date(d).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
 const today=new Date().toISOString().slice(0,10),ps=o.payment_status||"unpaid",canShip=o.status==="confirmed",canRet=o.status==="shipped"||o.status==="completed";
 const ev=[{at:o.created_at,t:"Замовлення оформлено на сайті"+(o.user_id?" (покупець з акаунтом)":" (гість)")}];
 (hist||[]).forEach(h=>{const d=h.details||{},who=h.actor_email?` · ${esc(h.actor_email)}`:"";
  if(d.old_status&&d.status!==d.old_status)ev.push({at:h.at,to:d.status,t:`Статус: ${this.ST[d.old_status]||d.old_status} → <b>${this.ST[d.status]||d.status}</b>${d.tracking?` · трек ${esc(d.tracking)}`:""}${who}`});
  else if(d.tracking&&!d.payment&&!d.customer_changed)ev.push({at:h.at,t:`Трек-номер: ${esc(d.tracking)}${who}`});
  if(d.payment)ev.push({at:h.at,t:`Оплата: ${this.PAY[d.old_payment]||d.old_payment||"—"} → <b>${this.PAY[d.payment]||d.payment}</b>${d.paid_amount!=null&&d.payment==="paid"?` · ${money(d.paid_amount)}`:""}${d.refund_amount?` · повернено ${money(d.refund_amount)}`:""}${d.method?` · ${esc(d.method)}`:""}${who}`});
  if(d.customer_changed)ev.push({at:h.at,t:`Змінено контакти / адресу${who}`})});
 if(o.shipped_at&&!ev.some(e=>/Відправлене/.test(e.t)))ev.push({at:o.shipped_at,t:"Відправлено"});
 ev.sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
 setTimeout(()=>{this.fillCosts(o);this.runOrdAct(o);this.obStats(o)},0);
 this.ordEv=ev;
 box.innerHTML=`${this.orderTop(o,ev)}
 ${this.contactPanel(o)}
 <div class="ordgrid"><div class="stack">
 ${this.itemsPanel(o)}
 ${this.supoPanel(o)}
 <div class="panel"><h2>Доставка</h2><div class="small" style="line-height:1.8">${esc(c.delivery||"—")}
  ${(o.shipments||[]).length?this.pkgList(o):o.carrier||o.tracking_number?`<br>${esc(o.carrier||"")}${o.tracking_number?` · ${tu?`<a class="textlink" href="${esc(tu)}" target="_blank" rel="noopener">${esc(o.tracking_number)} ↗</a>`:esc(o.tracking_number)+' <span class="muted">(не відстежується)</span>'}`:""}`:""}
  ${o.delivered_at?`<br>✓ Доставлено ${this.day(o.delivered_at)}`:["new","confirmed","shipped"].includes(o.status)?(e=>e.d?`<br>Очікувана доставка: <b>${this.day(e.d)}</b>`:`<br>Очікувана доставка: <span class="muted">${o.status==="shipped"?"не вказано":"вкажете при відправці"}</span>`)(this.estDelivery(o)):""}</div>
  ${o.status==="returned"?`<p class="small" style="color:#9a3d2a;margin:8px 0 0">↩ ${esc(o.return_reason||"Причину не вказано")}${this.noteOf(o).return_note?`: ${esc(this.noteOf(o).return_note)}`:""}</p>`:""}
  ${this.delivNote(o)}
  ${canShip?`<button type="button" class="btn sm primary" style="margin-top:10px" data-act="a:shipForm" data-id="${o.id}">${this.isPartial(o)?"Відправити решту":"Відправити"}</button>`:""}
  <p class="small" style="margin:10px 0 0"><button type="button" class="linkbtn textlink" data-act="a:slip" data-id="${o.id}">Пакувальний лист</button> <span class="muted">— якщо постачальнику потрібен аркуш у посилку</span></p>
  <div id="ship-${o.id}" hidden>${this.shipFormHtml(o,false)}</div>
  <div id="ret-${o.id}" hidden><form class="shipform stack" data-form="ret" data-id="${o.id}" style="margin-top:12px"><select class="field" name="reason">${this.RREASONS.map(x=>`<option>${x}</option>`).join("")}</select>${this.refundChoice(o,true)}<input class="field" name="note" placeholder="Коментар (необов’язково)" maxlength="200"><button class="btn primary sm">Оформити повернення</button><span class="help">Товари повернуться на склад. Гроші — окремо, у блоці «Оплата».</span></form></div></div>
 ${this.costBox(o)}
 <details class="panel odet2"><summary>Історія <span class="muted small">· ${ev.length} ${ev.length%10===1&&ev.length%100!==11?"подія":ev.length%10>1&&ev.length%10<5&&(ev.length%100<10||ev.length%100>20)?"події":"подій"}</span></summary>${this.noteOf(o).admin_note?`<div class="onote"><span class="muted small">Внутрішня примітка, покупець не бачить</span><br>${esc(this.noteOf(o).admin_note)}</div>`:""}<ol class="ohist">${ev.map(e=>`<li><span class="muted small">${dt(e.at)}</span><div>${e.t}</div></li>`).join("")}</ol></details></div>
 <div class="stack">
 <div class="panel obuyer"><h2>Покупець</h2>
  <div class="obhead"><span class="obav" aria-hidden="true">${esc(this.initials(c.name))}</span><div><b>${esc(c.name||"—")}</b><div class="muted small" id="obStats">${o.user_id?"акаунт":"гість"}</div></div></div>
  ${c.email?`<div class="obrow">${this.svg("mail")}<a class="textlink" href="mailto:${esc(c.email)}">${esc(c.email)}</a><button type="button" class="obic" data-act="a:ocopy" data-text="${esc(c.email)}" title="Копіювати email" aria-label="Копіювати email">${this.svg("copy")}</button></div>`:""}
  ${c.phone?`<div class="obrow">${this.svg("phone")}<a class="textlink" href="tel:${esc(String(c.phone).replace(/[^+\d]/g,""))}">${esc(c.phone)}</a><button type="button" class="obic" data-act="a:ocopy" data-text="${esc(c.phone)}" title="Копіювати телефон" aria-label="Копіювати телефон">${this.svg("copy")}</button></div>`:""}
  <div class="obsubh"><span>Адреса доставки</span><span class="obacts"><button type="button" class="btn sm obcopy" data-act="a:ocopy" data-text="${esc(addr)}" title="Скопіювати всю адресу одним текстом">${this.svg("copy")} Уся адреса</button><button type="button" class="obic" data-act="a:oaddrEdit" title="Виправити адресу" aria-label="Виправити адресу">${this.svg("pencil")}</button></span></div>
  <div class="obaddr2">${this.addrRows(c)}</div>
  <form class="form" data-form="oaddr" data-id="${o.id}" hidden style="margin-top:12px"><div class="full"><label>Ім'я</label><input class="field" name="name" value="${esc(c.name||"")}" maxlength="120"></div><div><label>Email</label><input class="field" name="email" type="email" value="${esc(c.email||"")}" maxlength="200"></div><div><label>Телефон</label><input class="field" name="phone" value="${esc(c.phone||"")}" maxlength="40"></div><div class="full"><label>Адреса</label><input class="field" name="address" value="${esc(c.address||"")}" maxlength="200"></div><div><label>Місто</label><input class="field" name="city" value="${esc(c.city||"")}" maxlength="100"></div><div><label>Штат</label><input class="field" name="state" value="${esc(c.state||"")}" maxlength="2" placeholder="TX"></div><div><label>ZIP</label><input class="field" name="zip" value="${esc(c.zip||"")}" maxlength="10"></div><div class="full"><button class="btn sm primary">Зберегти адресу</button></div></form>
  ${c.comment?`<div class="obsub">Коментар покупця</div><div class="small">${esc(c.comment)}</div>`:""}
  ${this.canPage("customers")&&this.custLinkOf(o)?`<a class="textlink obcard" href="${this.custLinkOf(o)}">Відкрити картку покупця →</a>`:""}</div>
 ${this.sumPanel(o)}
 ${this.payPanel(o)}
 </div></div>`},
mailFor(o,t){const[sj,b]=this.mailText(o,t),c=o.customer||{};return `mailto:${encodeURIComponent(c.email||"")}?subject=${encodeURIComponent(sj)}&body=${encodeURIComponent(b)}`},
async orderUpdate(id,patch,msg){const{error}=await sb.from("orders").update(patch).eq("id",id);if(error){toast("⚠︎ "+error.message);return false}toast(msg||"Збережено ✓");this.afterOrderChange(id);return true},
orderSubmit(k,f){const id=+f.dataset.id,o=this.ordersData.find(x=>x.id===id);if(!o)return;
 if(k==="odelay"){const eta=f.eta.value,other=f.reason.value==="__other",reason=(other?f.reason_other.value.trim():f.reason.value).slice(0,200);
  if(!eta)return toast("Вкажіть нову дату доставки");if(eta<=this.nyToday())return toast("Нова дата має бути пізніше сьогоднішньої");if(!reason){f.reason_other.focus();return toast("Вкажіть причину затримки")}
  const mail=f.mail&&f.mail.checked;return this.orderUpdate(id,{delivery_eta:eta,delay_reason:reason,delayed_at:new Date().toISOString()},"Затримку збережено ✓").then(ok=>{if(ok&&mail){const o2={...o,delivery_eta:eta,delay_reason:reason,delayed_at:1};location.href=this.mailFor(o2,"delay")}})}
 if(k==="opay"){const st=f.status.value,amt=f.amount.value===""?null:Math.round(+f.amount.value*100)/100;const patch={payment_status:st,payment_method:f.method.value||null,payment_ref:f.ref.value.trim()||null};
  if(st==="unpaid"){patch.paid_amount=null;patch.paid_at=null;patch.refund_amount=null;patch.refunded_at=null}else{patch.paid_amount=amt??+o.total;patch.paid_at=f.date.value?new Date(f.date.value+"T12:00:00").toISOString():new Date().toISOString()}
  if(st==="paid"&&o.status==="new")patch.status="confirmed";
  if(st==="paid"&&amt!=null&&amt<+o.total&&!confirm(`Отримано ${money(amt)} — менше за суму замовлення ${money(o.total)}. Все одно позначити оплаченим?`))return;
  return this.orderUpdate(id,patch,"Оплату збережено ✓")}
 if(k==="ocomp"){const amt=this.refundAmt(f,o);if(!amt)return;const reason=f.creason.value,note=((f.rnote&&f.rnote.value.trim())||""),txt=(reason+(note?" — "+note:"")).slice(0,110),stripe=String(o.payment_ref||"").startsWith("pi_"),left=this.payLeft(o);
  return this.ask({title:`Повернути ${money(amt)} покупцю?`,html:`<p><b>${esc(o.order_no)}</b> · ${esc(reason)}${note?`<br><span class="muted small">${esc(note)}</span>`:""}</p><p>${stripe?"Кошти повернуться на картку покупця через Stripe. <b>Скасувати повернення буде неможливо.</b>":"Буде лише позначка в замовленні — самі гроші поверніть у своїй платіжній системі."}</p><p class="muted small">Після цього можна буде повернути ще ${money(Math.max(0,Math.round((left-amt)*100)/100))}. Статус замовлення і склад не змінюються.</p>`,ok:"Так, повернути "+money(amt),danger:true}).then(async ok=>{if(!ok)return;
   if(!stripe)return this.orderUpdate(id,this.refundPatch(o,amt,txt),"Повернення коштів позначено");
   const b=f.querySelector("button.danger");if(b)b.disabled=true;const res=await this.stripeRefundCall(id,amt);if(b)b.disabled=false;
   if(!res.ok)return toast("⚠︎ Stripe: "+res.msg);
   await sb.from("orders").update({payment_ref:(o.payment_ref+" · Refund: "+txt).slice(0,200)}).eq("id",id);
   toast("Кошти повернено через Stripe ✓ ("+money(amt)+")");this.afterOrderChange(id)})}
 if(k==="orefund"){const amt=this.refundAmt(f,o);if(!amt)return;const note=(f.rnote&&f.rnote.value.trim())||"";
  if(String(o.payment_ref||"").startsWith("pi_")){if(!confirm(`Повернути ${money(amt)} покупцю на картку через Stripe?`))return;return this.stripeRefund(id,amt,f)}
  if(!confirm(`Позначити повернення ${money(amt)} покупцю?`))return;
  return this.orderUpdate(id,this.refundPatch(o,amt,note),"Повернення коштів позначено")}
 if(k==="oaddr"){const fd=Object.fromEntries(new FormData(f));const st=String(fd.state||"").trim().toUpperCase(),zip=String(fd.zip||"").trim();
  if(st&&!/^[A-Z]{2}$/.test(st))return toast("Штат — 2 літери, напр. TX");if(zip&&!/^\d{5}(-\d{4})?$/.test(zip))return toast("ZIP — 5 цифр");
  const c={...(o.customer||{}),name:String(fd.name).trim(),email:String(fd.email).trim().toLowerCase(),phone:String(fd.phone).trim(),address:String(fd.address).trim(),city:String(fd.city).trim(),state:st,zip};
  return this.orderUpdate(id,{customer:c},"Адресу оновлено ✓")}},
/* ---- orders list: server pages of 20, period, status filter with counts, search, always newest first; rows coloured by status ---- */
/* orders on one page: chosen in the list, remembered on this device */
ORD_PERS:[10,20,50,100],
ordSetPer(n){const first=((Math.max(1,parseInt(this.ordQ().get("page"))||1)-1)*this.ORD_PER);LS.set("ordPer",n);const p=Math.floor(first/this.ORD_PER)+1,h=this.ordHref({page:p>1?p:""});if(location.hash===h)this.fillOrders();else location.hash=h},
ordQ(){return new URLSearchParams((location.hash.split("?")[1])||"")},
ordHref(o){const q=this.ordQ();Object.entries(o).forEach(([k,v])=>v===""||v==null?q.delete(k):q.set(k,v));const s=q.toString();return "#/admin/orders"+(s?"?"+s:"")},
ordRange(q){const per=q.get("period")||"all",now=new Date(),ago=d=>new Date(now.getTime()-d*864e5).toISOString();
 if(per==="today"){const d=new Date();d.setHours(0,0,0,0);return[d.toISOString(),null]}
 if(per==="7d")return[ago(7),null];if(per==="30d")return[ago(30),null];if(per==="3m")return[ago(91),null];if(per==="6m")return[ago(182),null];
 if(/^\d{4}$/.test(per))return[new Date(+per,0,1).toISOString(),new Date(+per+1,0,1).toISOString()];
 if(per==="custom"){const ok=x=>/^\d{4}-\d{2}-\d{2}$/.test(x||""),f=q.get("from"),t=q.get("to");return[ok(f)?new Date(f+"T00:00:00").toISOString():null,ok(t)?new Date(new Date(t+"T00:00:00").getTime()+864e5).toISOString():null]}
 return[null,null]},
/* applies period + search (+ optional status filter) to a query */
ordFilter(qq,q,st){const[from,to]=this.ordRange(q);if(from)qq=qq.gte("created_at",from);if(to)qq=qq.lt("created_at",to);
 const term=String(this.ordTerm||"").trim().replace(/[%,()*"]/g," ").trim();
 if(term){const t=`*${term}*`,dig=term.replace(/\D/g,"");qq=qq.or([`order_no.ilike.${t}`,`customer->>name.ilike.${t}`,`customer->>email.ilike.${t}`,`customer->>phone.ilike.${t}`,...(dig.length>=4?[`customer->>phone.ilike.*${dig.split("").join("*")}*`]:[])].join(","))}
 if(st==="unpaid")qq=qq.eq("payment_status","unpaid").not("status","in","(cancelled,returned)");else if(st==="ship")qq=qq.in("status",["new","confirmed"]);else if(st==="check")qq=qq.eq("status","shipped").or(`delivery_eta.is.null,delivery_eta.lte.${this.nyToday()}`);else if(st&&st!=="all")qq=qq.eq("status",st);
 return qq},
OSTAT:[["all","Усі",""],["new","Нові / не підтверджені","s-new"],["confirmed","Підтверджені","s-confirmed"],["shipped","Відправлені","s-shipped"],["completed","Доставлені","s-completed"],["returned","Повернення","s-returned"],["cancelled","Скасовані","s-cancelled"]],
orders(q){const st=q.get("status")||"all",per=q.get("period")||"all";
 if(this.ordTerm==null)this.ordTerm="";const pq=sessionStorage.getItem("ordQ");if(pq){sessionStorage.removeItem("ordQ");this.ordTerm=pq}
 setTimeout(()=>this.fillOrders(),0);
 const y0=new Date().getFullYear(),years=[y0,y0-1,y0-2].map(String);
 const pers=[["all","Увесь час"],["today","Сьогодні"],["7d","Останні 7 днів"],["30d","Останні 30 днів"],["3m","Останні 3 місяці"],["6m","Останні 6 місяців"],...years.map(y=>[y,y+" рік"]),["custom","Свої дати…"]];
 return `<div class="ahead"><h1>Замовлення</h1><button class="btn sm" data-act="a:reloadOrders">↻ Оновити</button></div>
 <div class="ostchips" id="ostChips">${this.OSTAT.map(([k,l,c])=>`<a class="ostchip ${c} ${st===k?"on":""}" href="${this.ordHref({status:k==="all"?"":k,page:""})}">${l} <b data-cnt="${k}">·</b></a>`).join("")}
  <span class="ostsep"></span><a class="ostchip ${st==="ship"?"on":""}" href="${this.ordHref({status:"ship",page:""})}">Потребують відправлення <b data-cnt="ship">·</b></a><a class="ostchip ${st==="check"?"on":""}" href="${this.ordHref({status:"check",page:""})}" title="Відправлені, у яких дата доставки сьогодні, минула або не вказана">Перевірити сьогодні <b data-cnt="check">·</b></a></div>
 <form class="shopbar ordbar" data-form="ordbar"><label class="search">${ICON.search}<input id="ordSearch" value="${esc(this.ordTerm)}" placeholder="Пошук: номер, ім’я, телефон або email" autocomplete="off"></label>
  <label class="ordsel"><span>Період</span><select class="field" name="period" data-ach="ordper">${pers.map(([v,l])=>`<option value="${v}" ${per===v?"selected":""}>${l}</option>`).join("")}</select></label>
  <span class="ordcustom" ${per==="custom"?"":"hidden"}><input class="field" type="date" name="from" value="${esc(q.get("from")||"")}" aria-label="Від"><span>–</span><input class="field" type="date" name="to" value="${esc(q.get("to")||"")}" aria-label="До"><button class="btn sm primary">Показати</button></span></form>
 <div id="ordList"><p class="muted">Завантаження…</p></div><div id="ordPager"></div>`},
ST:{new:"Нове",confirmed:"Підтверджене",shipped:"Відправлене",completed:"Доставлене",cancelled:"Скасоване",returned:"Повернення"},
/* status list for the select: «Доставлене» is not picked by hand (button «✓ Доставлено» or automatically the morning after the delivery date) */
statusOpts(o){return Object.entries(this.ST).filter(([k])=>!["returned","completed"].includes(k)||o.status===k).map(([k,v])=>`<option value="${k}" ${o.status===k?"selected":""}>${v}</option>`).join("")},
DREASONS:["Carrier delay","Weather conditions","High holiday volume","Address issue","Item restocking"],
nyToday(){return new Date().toLocaleDateString("en-CA",{timeZone:"America/New_York"})},
addDays(s,n){const[y,m,d]=String(s).slice(0,10).split("-").map(Number),x=new Date(Date.UTC(y,m-1,d+n));return x.toISOString().slice(0,10)},
/* delay info + warnings for orders on the way */
delivNote(o,ic){if(o.status!=="shipped")return"";const t=this.nyToday();let h="";
 if(o.delayed_at)h+=ic?`<span class="onoteb odelay" title="Затримка${o.delivery_eta?" → "+this.day(o.delivery_eta):""}${o.delay_reason?" · "+esc(o.delay_reason):""}">Затримка</span>`:`<div class="small odelay" title="${esc(o.delay_reason||"")}">Затримка${o.delivery_eta?` → <b>${this.day(o.delivery_eta)}</b>`:""}</div>`;
 if(!o.delivery_eta)h+=`<div class="small owarn" title="Без дати замовлення не стане «Доставлене» автоматично. Вкажіть очікувану дату доставки.">⚠︎ Немає дати доставки</div>`;
 else if(o.delivery_eta<t)h+=`<div class="small owarn" title="Найближчого ранку замовлення стане «Доставлене». Якщо посилка запізнюється — натисніть «Затримка».">⚠︎ Дата доставки минула</div>`;
 else if(o.delivery_eta===t)h+=`<div class="small owarn" title="Перевірте трекінг. Якщо посилка запізнюється — натисніть «Затримка».">Доставка сьогодні</div>`;
 return ic?h.replace(/<div class="small (owarn)" title="([^"]*)">(?:⚠\ufe0e )?([^<]*)<\/div>/g,(m,c,ti,tx)=>`<span class="onoteb ${c}" title="${tx}. ${ti}">${{"Немає дати доставки":"Немає дати","Дата доставки минула":"Минула","Доставка сьогодні":"Сьогодні"}[tx]||tx}</span>`):h},
/* order page: «Зв’язатися з покупцем» — email with a ready template, call / SMS, site chat and earlier messages */
contactPanel(o){const c=o.customer||{},ph=String(c.phone||"").replace(/[^+\d]/g,""),tpl=["blank","confirm","ship",...(o.delayed_at?["delay"]:[]),...(this.hasCancelled(o)?["cancel"]:[]),"review",...this.tplOwn("mail").map(x=>x.id.slice(5))].map(k=>[k,this.tplGet("mail."+k).label]);
 return `<div class="panel ocontact" id="ocontact" hidden><div class="occh">
  ${c.email?`<a class="btn sm" href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:`<span class="muted small">Email не вказано</span>`}
  <span id="ocChat" class="muted small">Чат на сайті: перевіряю…</span><span id="ocMsgs"></span></div>
  <form class="ocform" data-form="ocmail" data-id="${o.id}">
  <div class="ocvia" role="radiogroup" aria-label="Як написати"><label class="chip2 ocv-chat" title="Перевіряю, чи є чат…"><input type="radio" name="via" value="chat" disabled> Чат на сайті</label><label class="chip2 ${c.email?"on":""}"><input type="radio" name="via" value="email" ${c.email?"checked":"disabled"}> Email</label><span class="muted small ocvianote"></span></div>
  <div class="octpl"><span class="muted small">Шаблон:</span>${tpl.map(([k,l],i)=>`<button type="button" class="chip2 ${i?"":"on"}" data-act="a:octpl" data-t="${k}" data-id="${o.id}">${esc(l)}</button>`).join("")}${this.tplLink()}</div>
  <input class="field" name="subject" maxlength="200" value="${esc(this.mailText(o,"blank")[0])}" aria-label="Тема листа">
  <textarea class="field" name="body" rows="8" aria-label="Текст листа">${esc(this.mailText(o,"blank")[1])}</textarea>
  <div class="acts"><button class="btn primary sm ocsend">Відкрити лист у пошті</button><span class="help ochelp" style="margin:0">Пишіть англійською — покупець з США. Лист відкриється у вашій пошті з адресою покупця, номером замовлення й підписом магазину.</span></div></form></div>`},
ocVia(f){const v=(f.querySelector("[name=via]:checked")||{}).value||"email";f.querySelectorAll(".ocvia .chip2").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));
 f.subject.hidden=v==="chat";f.querySelector(".ocsend").textContent=v==="chat"?"Надіслати в чат":"Відкрити лист у пошті";
 f.querySelector(".ochelp").textContent=v==="chat"?"Повідомлення одразу з’явиться в чаті покупця на сайті (з номером замовлення) і в розділі «Чат». Пишіть англійською.":"Пишіть англійською — покупець з США. Лист відкриється у вашій пошті з адресою покупця, номером замовлення й підписом магазину."},
async contactExtras(o){const c=o.customer||{},em=String(c.email||"").trim().toLowerCase(),box=$("#ocChat"),mb=$("#ocMsgs");if(!box)return;
 const ors=[];if(em)ors.push(`email.ilike.${em.replace(/[,()*]/g,"")}`);if(o.user_id)ors.push(`user_id.eq.${o.user_id}`);
 const[th,ms]=await Promise.all([ors.length?sb.from("chat_threads").select("id,last_at").or(ors.join(",")).order("last_at",{ascending:false}).limit(1):Promise.resolve({data:[]}),
  sb.from("messages").select("id",{count:"exact",head:true}).or([...(em?[`email.ilike.${em.replace(/[,()*]/g,"")}`]:[]),`order_no.eq.${o.order_no}`].join(","))]);
 const t=(th.data||[])[0],f=document.querySelector('[data-form="ocmail"]');
 if(f){const r=f.querySelector('[name=via][value=chat]'),lab=r.closest("label"),note=f.querySelector(".ocvianote");
  if(t){r.disabled=false;f.dataset.thread=t.id;lab.title="Написати в чат покупця на сайті";if(!c.email){r.checked=true}note.textContent=""}
  else{lab.title="Покупець ще не писав у чат на сайті";note.textContent=c.email?"Чат недоступний — покупець ще не писав у «Chat with us». Можна написати поштою.":"Немає ні чату, ні email покупця."}
  this.ocVia(f)}
 if(box)box.innerHTML=t?`<a class="btn sm" href="#/admin/chat?t=${esc(String(t.id))}">Відкрити чат з покупцем</a>`:`<span class="muted small" title="Чат з’явиться, коли покупець напише в «Chat with us» на сайті">Чату на сайті ще немає</span>`;
 if(mb)mb.innerHTML=ms&&ms.count?`<a class="btn sm" href="#/admin/messages">Повідомлення з форми: ${ms.count}</a>`:""},
/* deadlines: confirm by = 1 business day after the order (US Eastern); delivery = ETA, or an estimate from the shipping method */
bizAdd(iso,n){const d=new Date(new Date(iso).toLocaleString("en-US",{timeZone:"America/New_York"}));let k=0;while(k<n){d.setDate(d.getDate()+1);if(d.getDay()%6)k++}const z=x=>String(x).padStart(2,"0");return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`},
confirmBy(o){return this.shipBy(o)},
/* ship-by: 2 business days after the purchase (US Eastern), as promised on the site; made-to-order items — their longest make time */
shipDays(o){const L=orderLead(o);return L?L[1]:shipTerms().prep[1]},
shipBy(o){return this.bizAdd(o.created_at,this.shipDays(o))},
/* orders list «Відправити до»: 2 business days after the purchase — bold red until the order ships; then a quiet «✓ shipped date» */
cbCell(o){const s=o.status;if(s==="shipped"||s==="completed")return `<span class="muted small" title="Відправлено">✓ ${o.shipped_at?this.day(o.shipped_at):""}</span>`;if(s!=="new"&&s!=="confirmed")return `<span class="muted small">—</span>`;
 const t=this.nyToday(),d=this.shipBy(o),late=d<t;return `<span class="shipby" title="Відправте до кінця цього дня: ${orderLead(o)?"виготовлення "+leadTxt(orderLead(o),true):shipTerms().prep[1]+" робочі дні після покупки"} (час США, схід)">${this.day(d)}${late?" · прострочено":d===t?" · сьогодні":""}</span>`},
/* the delivery date is set by hand when shipping (no automatic estimate) */
estDelivery(o){return{d:o.delivery_eta||null,est:false}},
datesCell(o,noCb){const t=this.nyToday(),L=[];
 if((o.status==="new"||o.status==="confirmed")&&!noCb){const cb=this.shipBy(o),late=cb<t;L.push(`<span class="shipby" title="${orderLead(o)?"Виготовлення "+leadTxt(orderLead(o),true):"2 робочі дні після покупки"}">Відправити до ${this.day(cb)}${late?" · прострочено":""}</span>`)}
 if(o.status==="completed"&&o.delivered_at)L.push(`<span class="odl ok" title="Фактична дата доставки">${this.day(o.delivered_at)}</span>`);
 else if(["new","confirmed","shipped"].includes(o.status)){const e=this.estDelivery(o);L.push(e.d?`<span class="odl" title="Очікувана дата доставки">${this.day(e.d)}</span>`:`<span class="odl muted" title="Дату доставки вкажете при відправці">—</span>`)}
 return L.join("")||`<span class="muted small">—</span>`},
/* address split into the fields of the checkout form — each copied on its own (for filling a supplier's form) */
addrRows(c){const stn=(US_STATES.find(x=>x[0]===c.state)||[])[1],tel=String(c.phone||"").replace(/[^+\d]/g,"");
 const R=[["Ім'я",c.name],["Адреса",c.address],["Кв./офіс",c.address2],["Місто",c.city],["Штат",c.state,stn],["ZIP",c.zip],["Країна","United States"],["Телефон",c.phone,null,tel]].filter(r=>String(r[1]||"").trim());
 return R.map(([k,v,extra,cp])=>`<button type="button" class="obar" data-act="a:ocopy" data-text="${esc(cp||v)}" title="Натисніть, щоб скопіювати: ${esc(cp||v)}" aria-label="${k}: ${esc(v)}. Натисніть, щоб скопіювати"><span class="obk">${k}</span><span class="obv">${esc(v)}${extra?` <span class="muted">· ${esc(extra)}</span>`:""}</span><span class="obok" aria-hidden="true">Скопійовано</span></button>`).join("")},
/* buyer block: initials, inline icons, «N замовлень · $X» from seller_customers */
SVG:{mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'},
svg(k){return `<svg class="osvg" viewBox="0 0 24 24" aria-hidden="true">${this.SVG[k]}</svg>`},
initials(n){const w=String(n||"").trim().split(/\s+/).filter(Boolean);return ((w[0]||"?")[0]+(w.length>1?w[w.length-1][0]:"")).toUpperCase()},
async obStats(o){if(!this.canPage("customers"))return;const c=o.customer||{},em=String(c.email||"").trim().toLowerCase(),tel=String(c.phone||"").replace(/\D/g,"");
 let L;try{const{data,error}=await sb.rpc("seller_customers");if(error)return;L=data||[]}catch(e){return}
 const C=L.find(x=>em&&(String(x.ckey||"").toLowerCase()===em||String(x.email||"").trim().toLowerCase()===em))||L.find(x=>!em&&tel&&String(x.ckey||"")==="tel:"+tel),el=$("#obStats");
 if(!C||!el||$("#ordPage")&&!document.querySelector(`[data-form="oaddr"][data-id="${o.id}"]`))return;const n=+C.orders_count||0,f=n%10===1&&n%100!==11?"замовлення":n%10>1&&n%10<5&&(n%100<10||n%100>20)?"замовлення":"замовлень";
 el.textContent=(o.user_id?"акаунт":"гість")+(n<=1?" · перше замовлення":` · ${n} ${f} · ${money(+C.spent||0)}`)},
/* action labels (order page menu) */
OACTS:{oconfirm:"✓ Підтвердити замовлення",shipForm:"Відправити",odeliver:"✓ Позначити доставленим",delayForm:"Перенести дату доставки (затримка)",etaMove:"Перенести дату доставки",retForm:"↩ Оформити повернення",ocancel:"✕ Скасувати замовлення",slip:"Пакувальний лист",open:"Відкрити замовлення →"},
/* order page header: «Дії ▾» menu grouped (next step / other / cancel) with a hint under each action; every action asks «точно?» first */
OHINT:{oconfirm:"Покупець побачить статус «Preparing»",shipForm:"Перевізник і трек-номер",odeliver:"У покупця відкриється повернення",delayForm:"Нова дата й причина для покупця",etaMove:"Нова дата для покупця",retForm:"Повне або часткове",ocancel:"Товари повернуться на склад",slip:"Аркуш для друку в посилку"},
OICON:{oconfirm:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',shipForm:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',odeliver:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',etaMove:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',delayForm:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',retForm:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',slip:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',ocancel:'<path d="M6 6l12 12M18 6 6 18"/>'},
OASK:{shipForm:["Відправити замовлення","Відкриється форма: перевізник і трек-номер. Статус зміниться, коли збережете форму.","Так, відправити"],etaMove:["Перенести дату доставки","Відкриється форма з новою датою. Покупець побачить її, коли збережете.","Так, перенести"],delayForm:["Позначити затримку доставки","Відкриється форма: нова дата й причина для покупця.","Так, далі"],retForm:["Оформити повернення","Відкриється форма повернення — повне або часткове.","Так, оформити"],slip:["Відкрити пакувальний лист","Відкриється аркуш для друку в посилку.","Так, відкрити"]},
oLab(o,k){const s=o.status;return k==="shipForm"&&this.isPartial(o)?"Відправити решту":k==="etaMove"&&s==="shipped"?"Уточнити дату доставки":k==="delayForm"?"Затримка доставки":this.OACTS[k].replace(/^[✓✕↩] /,"")},
ordActs(o){const s=o.status,part=this.isPartial(o),main=s==="new"?"oconfirm":s==="confirmed"?"shipForm":s==="shipped"?"odeliver":null,M=[];
 if(s==="new"||s==="confirmed")M.push("etaMove");if(s==="shipped")M.push("etaMove","delayForm");if(s==="shipped"||s==="completed")M.push("retForm");M.push("slip");
 const D=(s==="new"||s==="confirmed")&&!part?["ocancel"]:[],own=["oconfirm","ocancel","odeliver"];
 const it=k=>`<button type="button" role="menuitem" data-act="a:${own.includes(k)?k:"oask"}" data-k="${k}" data-id="${o.id}"${k==="ocancel"?' class="danger"':""}><svg class="aic" viewBox="0 0 24 24" aria-hidden="true">${this.OICON[k]}</svg><span class="ait"><span>${this.oLab(o,k)}</span><small>${this.OHINT[k]}</small></span></button>`;
 return `<details class="actmenu omore"><summary class="btn sm primary" aria-label="Дії із замовленням">Дії ▾</summary><div class="actlist" role="menu">${main?`<div class="actgrp">Наступний крок</div>${it(main)}`:""}<div class="actgrp">Інше</div>${M.map(it).join("")}${D.length?'<hr class="actsep">'+D.map(it).join(""):""}</div></details>`},
/* orders list: one main button + «Дії ▾» menu with every action allowed for this status */
mainAct(o){return o.status==="new"?`<button class="btn sm primary" data-act="a:oconfirm" data-id="${o.id}">✓ Підтвердити</button>`:o.status==="confirmed"?`<button class="btn sm primary" data-act="a:shipForm" data-id="${o.id}">Відправити</button>`:o.status==="shipped"?`<button class="btn sm" data-act="a:odeliver" data-id="${o.id}">✓ Доставлено</button>`:""},
actMenu(o){const it=[],s=o.status,a=(act,l,cls)=>it.push(`<button type="button" class="${cls||""}" data-act="a:${act}" data-id="${o.id}">${l}</button>`);
 if(s==="new")a("oconfirm","✓ Підтвердити замовлення");
 if(s==="confirmed")a("shipForm","Відправити");
 if(s==="shipped"){a("odeliver","✓ Позначити доставленим");a("delayForm","Затримка доставки")}
 if(s==="shipped"||s==="completed")a("retForm","↩ Оформити повернення");
 if(s==="new"||s==="confirmed")a("ocancel","✕ Скасувати замовлення","danger");
 a("slip","Пакувальний лист");it.push(`<a href="#/admin/order/${o.id}">Відкрити замовлення →</a>`);
 return `<details class="actmenu"><summary class="btn sm">Дії ▾</summary><div class="actlist" role="menu">${it.join("")}</div></details>`},
/* status is never picked by hand: it changes only through actions (confirm, ship, deliver, return, cancel) */
/* internal notes live in public.order_notes (team only) — never in orders, which customers can read */
noteOf(o){const n=o.order_notes;return (Array.isArray(n)?n[0]:n)||{}},
statusBadge(o){if(this.isPartial(o))return `<span class="ostbadge s-partial" title="Частину товарів відправлено, решту ще треба відправити">Частково відправлене</span>`;return `<span class="ostbadge s-${esc(o.status)}">${esc(this.ST[o.status]||o.status)}</span>`},
flowBtns(o,ic){const b=[];
 if(o.status==="new")b.push(`<button class="btn sm primary" data-act="a:oconfirm" data-id="${o.id}" title="Підтвердити замовлення">✓ Підтвердити</button>`);
 if(o.status==="new"||o.status==="confirmed")b.push(ic?`<button class="btn sm ib" data-act="a:ocancel" data-id="${o.id}" title="Скасувати замовлення">✕</button>`:`<button class="btn sm" data-act="a:ocancel" data-id="${o.id}">✕ Скасувати</button>`);
 return b.join("")},
delivBtns(o,ic){return o.status==="shipped"?(ic?`<button class="btn sm ib" data-act="a:odeliver" data-id="${o.id}" title="Позначити доставленим">✓</button><button class="btn sm ib" data-act="a:delayForm" data-id="${o.id}" title="Затримка доставки">Затримка</button>`:`<button class="btn sm" data-act="a:odeliver" data-id="${o.id}">✓ Доставлено</button><button class="btn sm" data-act="a:delayForm" data-id="${o.id}">Затримка</button>`):""},
checkBtns(o){const P=(o.shipments||[]).length?o.shipments:[{carrier:o.carrier,tracking:o.tracking_number}],L=P.map((p,i)=>[trackUrl(p.carrier,p.tracking),P.length>1?` ${p.n||i+1}`:"",p.carrier]).filter(x=>x[0]);
 return `<div class="ochk">${L.map(([u,n,c])=>`<a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">${esc(c)}${n}</a>`).join("")}<button type="button" class="btn sm" data-act="a:odeliver" data-id="${o.id}">✓ Доставлено</button><button type="button" class="btn sm" data-etago="${o.id}">Нова дата</button></div>`},
delayForm(o){const t=this.nyToday(),base=o.delivery_eta&&o.delivery_eta>t?o.delivery_eta:t,def=this.addDays(base,3),known=this.DREASONS.includes(o.delay_reason||"");
 return `<form class="shipform" data-form="odelay" data-id="${o.id}"><b>Затримка доставки ${esc(o.order_no)}</b>
 <label class="small etarow">Нова очікувана дата<input class="field" type="date" name="eta" value="${esc(def)}" min="${esc(this.addDays(t,1))}" required></label>
 <select class="field" name="reason" data-ach="delayreason">${this.DREASONS.map(x=>`<option ${o.delay_reason===x?"selected":""}>${x}</option>`).join("")}<option value="__other" ${o.delay_reason&&!known?"selected":""}>Інша причина…</option></select>
 <input class="field" name="reason_other" placeholder="Причина англійською (її бачить покупець)" maxlength="200" value="${esc(o.delay_reason&&!known?o.delay_reason:"")}" ${o.delay_reason&&!known?"":"hidden"}>
 <label class="check small"><input type="checkbox" name="mail" value="1" ${(o.customer||{}).email?"checked":"disabled"}> Відкрити лист покупцю з новою датою</label>
 <button class="btn primary sm">Зберегти затримку</button><button type="button" class="btn sm ghost" data-act="a:delayForm" data-id="${o.id}">Скасувати</button>
 <span class="help">Покупець побачить «Delayed», нову дату й причину в «My orders» і на «Track your order». Замовлення стане «Доставлене» вже після нової дати.</span></form>`},
RREASONS:["Краща ціна","Товар у поганому стані","Бракований товар","Надіслано не той товар","Товарний вигляд (не як на фото)","Передумав(-ла)","Інше"],
CARRIERS:["USPS","UPS","FedEx","DHL","Other"],/* saved in English — the customer sees it */
/* delivery date without a tracking service: ship day + business days (no weekends, no US holidays); days come from the shipping
   method, or from the service written in the tracking number (UPS 1Z…, USPS Priority / Express) */
etaDefault(o,car,trk){const exp=/express/i.test((o.customer||{}).delivery||""),T=shipTerms();return bizFwd(this.nyToday(),(exp?T.exp:T.std)[1])},
usHol(y,usps){const z=(m,d)=>{const x=new Date(Date.UTC(y,m-1,d)),w=x.getUTCDay();if(w===0)x.setUTCDate(d+1);else if(w===6)x.setUTCDate(d-1);return x.toISOString().slice(0,10)},nth=(m,w,n)=>{const x=new Date(Date.UTC(y,m-1,1));x.setUTCDate(1+(w-x.getUTCDay()+7)%7+(n-1)*7);return x.toISOString().slice(0,10)},last=(m,w)=>{const x=new Date(Date.UTC(y,m,0));x.setUTCDate(x.getUTCDate()-(x.getUTCDay()-w+7)%7);return x.toISOString().slice(0,10)};
 return[z(1,1),last(5,1),z(7,4),nth(9,1,1),nth(11,4,4),z(12,25),...(usps?[nth(1,1,3),nth(2,1,3),z(6,19),nth(10,1,2),z(11,11)]:[])]},
bizAddH(iso,n,car){let d=new Date(iso).toLocaleDateString("en-CA",{timeZone:"America/New_York"}),k=0;const hol={};while(k<n){d=this.addDays(d,1);const y=+d.slice(0,4);hol[y]=hol[y]||this.usHol(y,!car||car==="USPS");if(new Date(d+"T12:00:00Z").getUTCDay()%6&&!hol[y].includes(d))k++}return d},
trkClean(n){return String(n||"").replace(/[\s-]/g,"").toUpperCase()},
carOf(n){n=this.trkClean(n);return /^1Z[0-9A-Z]{16}$/.test(n)?"UPS":/^(420\d{5}(\d{4})?)?9[1-5]\d{18,20}$/.test(n)||/^[A-Z]{2}\d{9}US$/.test(n)||/^82\d{8}$/.test(n)?"USPS":/^(\d{12}|\d{15}|96\d{20})$/.test(n)?"FedEx":/^(\d{10}|JD\d{16,18}|JJD\d{16,20})$/.test(n)?"DHL":""},
carSvc(car,n){n=this.trkClean(n).replace(/^420\d{5}(\d{4})?(?=9[1-5]\d{18,20}$)/,"");if(car==="UPS"&&/^1Z/.test(n))return{"01":1,"13":1,"02":2,"12":3}[n.slice(8,10)]||0;if(car==="USPS")return/^92701|^94701|^E[A-Z]\d{9}US$/.test(n)?2:/^9205|^9405/.test(n)?3:0;return 0},
/* ship form: typing a tracking number picks the carrier, fills the date (until it is changed by hand) and shows the carrier link */
trkAuto(f,typed){const o=this.ordersData.find(x=>x.id===+f.dataset.id);if(!o)return;const n=f.tracking.value,c=this.carOf(n);
 if(typed&&c&&f.carrier.value!==c&&!(f.carrier.value==="Other"&&f.carrier_other.value.trim()&&f.carrier_other.value!=="Local delivery")){f.carrier.value=c;f.carrier_other.hidden=true;f.tracking.placeholder=`Трек-номер ${c} (обов’язково)`}
 const car=f.carrier.value;if(f.eta.dataset.auto==="1")f.eta.value=this.etaDefault(o,car,n);
 const u=n.trim()?trackUrl(car,n.replace(/\s/g,"")):"",h=f.querySelector(".trkhint");if(h)h.innerHTML=n.trim()?`${c&&c===car?`✓ ${c} за номером`:c?`⚠︎ Номер схожий на ${c}`:car!=="Other"?"Перевізника за номером не визначено — виберіть самі":""}${f.eta.dataset.auto==="1"?` · дата орієнтовна`:""}${u?` · <a class="textlink" href="${esc(u)}" target="_blank" rel="noopener">Подивитися дату в перевізника ↗</a>`:""}`:""},
etaChips(base){const t=this.nyToday();return `<span class="etachips">${[[t,"сьогодні"],[this.addDays(t,1),"завтра"],[this.addDays(t,2),"+2 дні"],[this.addDays(t,3),"+3 дні"]].map(([d,l])=>`<button type="button" class="chip2" data-etaset="${d}">${l}</button>`).join("")}</span>`},
day(s){if(!s)return"";const[y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("uk-UA",{weekday:"short",day:"2-digit",month:"2-digit"})},
ordersData:[],
async fillOrders(){const box=$("#ordList");if(!box)return;const q=this.ordQ(),st=q.get("status")||"all",page=Math.max(1,parseInt(q.get("page"))||1),seq=(this.ordSeq=(this.ordSeq||0)+1);
 const list=this.ordFilter(sb.from("orders").select("*,order_notes(return_note)",{count:"exact"}),q,st).order("created_at",{ascending:false}).order("id",{ascending:false}).range((page-1)*this.ORD_PER,page*this.ORD_PER-1);
 const keys=[...this.OSTAT.map(x=>x[0]),"ship","check"],counts=keys.map(k=>this.ordFilter(sb.from("orders").select("id",{count:"exact",head:true}),q,k));
 const[res,...cs]=await Promise.all([list,...counts]);if(seq!==this.ordSeq||!$("#ordList"))return;
 cs.forEach((r,i)=>{const b=document.querySelector(`#ostChips [data-cnt="${keys[i]}"]`);if(b)b.textContent=r&&r.count!=null?r.count:"·"});
 /* the page no longer exists (other filter, fewer orders) → first page */
 if(page>1&&(res.error&&res.error.code==="PGRST103"||!res.error&&!(res.data||[]).length)){location.replace(this.ordHref({page:""}));return}
 if(res.error){box.innerHTML=`<div class="note">Не вдалося завантажити: ${esc(res.error.message)}</div>`;$("#ordPager").innerHTML="";return}
 this.ordersData=res.data||[];this.ordTotal=res.count||0;this.renderOrders();
 const pages=Math.max(1,Math.ceil(this.ordTotal/this.ORD_PER)),pg=$("#ordPager");
 if(pg)pg.innerHTML=this.ordTotal?`<nav class="opager" aria-label="Сторінки замовлень"><label class="opper">Показувати <select class="field" data-ach="ordcnt" aria-label="Замовлень на сторінці">${this.ORD_PERS.map(n=>`<option value="${n}" ${n===this.ORD_PER?"selected":""}>${n}</option>`).join("")}</select></label>
  ${pages>1?`<div class="opmid">${page>1?`<a class="btn sm" href="${this.ordHref({page:page-1>1?page-1:""})}" rel="prev">← Назад</a>`:`<span class="btn sm" aria-disabled="true">← Назад</span>`}<span class="opnums">${Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=7||n===1||n===pages||Math.abs(n-page)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="muted">…</span>':"")+(n===page?`<b aria-current="page">${n}</b>`:`<a href="${this.ordHref({page:n>1?n:""})}" aria-label="Сторінка ${n}">${n}</a>`)).join("")}</span>${page<pages?`<a class="btn sm" href="${this.ordHref({page:page+1})}" rel="next">Далі →</a>`:`<span class="btn sm" aria-disabled="true">Далі →</span>`}</div>`:""}
  <span class="opcnt">${(page-1)*this.ORD_PER+1}–${Math.min(page*this.ORD_PER,this.ordTotal)} з ${this.ordTotal}</span></nav>`:"";
 const inp=$("#ordSearch");if(inp&&!inp.dataset.ready){inp.dataset.ready=1;inp.addEventListener("input",()=>{clearTimeout(this.ordT);this.ordT=setTimeout(()=>{this.ordTerm=inp.value;if((parseInt(this.ordQ().get("page"))||1)>1){location.hash=this.ordHref({page:""})}else this.fillOrders()},350)})}},
renderOrders(){const box=$("#ordList");if(!box)return;
 const term=String(this.ordTerm||"").trim(),data=this.ordersData||[];
 if(!data.length){box.innerHTML=`<div class="empty"><b>${term?"Нічого не знайдено":"Тут порожньо"}</b>${term?"Спробуйте інший запит.":"Немає замовлень із таким статусом за цей період."}</div>`;return}
 box.innerHTML=`<div class="tablewrap"><table class="t"><thead><tr><th class="oexpth" aria-label="Розгорнути"></th><th>Статус</th><th>Номер</th><th>Дата</th><th>Відправити до</th><th>Покупець</th><th>Товари</th><th>Сума</th><th>Дата доставки</th></tr></thead><tbody>${data.map(o=>{const c=o.customer||{};const canShip=o.status==="confirmed",canRet=o.status==="shipped"||o.status==="completed";return `<tr class="ordrow s-${esc(o.status)}">
 <td class="oexpcell"><button type="button" class="oexp" data-act="a:orowexp" data-id="${o.id}" aria-expanded="false" aria-controls="od-${o.id}" title="Розгорнути деталі">▸</button></td>
 <td class="ostcell">${Admin.statusBadge(o)}</td>
 <td class="onocell"><a class="textlink" href="#/admin/order/${o.id}" title="${o.user_id?"Покупець з акаунтом":"Гість (без акаунта)"}"><b>${esc(o.order_no)}</b></a>${o.user_id?' <span class="oacc" title="Покупець з акаунтом">акаунт</span>':""}<div class="opay">${Admin.payPill(o)}</div></td>
 <td class="small">${new Date(o.created_at).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</td>
 <td class="odates">${Admin.cbCell(o)}</td>
 <td><b>${esc(c.name||"—")}</b></td>
 <td class="small oitemscell" title="${esc((o.items||[]).map(i=>`${i.name} × ${+i.qty||0}`).join("\n"))}">${(o.items||[]).map(i=>{const lv=Admin.liveQ(i);return `${lv?"":"<s>"}${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""} × ${lv||+i.qty||0}${lv?"":"</s>"}${+i.cancelled_qty&&lv?` <span class="ocnote">(−${+i.cancelled_qty})</span>`:""}`}).join(", ")}</td>
 <td><b>${money(o.total)}</b></td>
 <td class="odates">${Admin.datesCell(o,true)}${Admin.delivNote(o,true)}${this.ordQ().get("status")==="check"?this.checkBtns(o):""}</td></tr>
 <tr class="odetrow s-${esc(o.status)}" id="od-${o.id}" hidden><td colspan="9"><div class="odet"><div><h4>Покупець</h4><div class="small">${c.phone?`<a href="tel:${esc(String(c.phone).replace(/[^+\d]/g,""))}">${esc(c.phone)}</a><br>`:""}${c.email?`${esc(c.email)}<br>`:""}${esc(c.delivery||"")}<br>${esc([c.address,c.city,c.state,c.zip].filter(Boolean).join(", "))}<br>${esc(c.payment||"")}${(o.shipments||[]).length<2&&!Admin.isPartial(o)&&(o.tracking_number||o.carrier)?`<br>${esc(o.carrier||"")}${o.tracking_number?` · ${trackUrl(o.carrier,o.tracking_number)?`<a class="textlink" href="${esc(trackUrl(o.carrier,o.tracking_number))}" target="_blank" rel="noopener">${esc(o.tracking_number)}</a>`:esc(o.tracking_number)+' <span class="muted">(не відстежується)</span>'}`:""}`:""}${c.comment?`<br>${esc(c.comment)}`:""}</div></div>
  <div><h4>Товари</h4><div class="small">${(o.items||[]).map(i=>{const lv=Admin.liveQ(i);return `${lv?"":"<s>"}${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""}${i.sku?` <span class="muted">· ${esc(i.sku)}</span>`:""} × ${lv||+i.qty||0} — ${money((+i.price||0)*lv)}${lv?"":"</s>"}${+i.cancelled_qty?` <span class="ocnote">✕ скасовано ${+i.cancelled_qty}</span>`:""}`}).join("<br>")}${(o.shipments||[]).length>1||Admin.isPartial(o)?Admin.pkgList(o,true):""}</div></div>
  ${o.status==="returned"?`<div><h4>Повернення</h4><div class="small" style="color:#9a3d2a">↩ ${esc(o.return_reason||"Причину не вказано")}${this.noteOf(o).return_note?`: ${esc(this.noteOf(o).return_note)}`:""}${o.returned_at?`<br><span class="muted">${Admin.day(o.returned_at)}</span>`:""}</div></div>`:""}<div class="odetlink"><a class="btn sm" href="#/admin/order/${o.id}">Відкрити замовлення →</a></div></div></td></tr>`}).join("")}</tbody></table></div><p class="help">▸ — розгорнути деталі. Дії із замовленням (підтвердити, відправити, перенести дату, скасувати) — на сторінці замовлення: натисніть на його номер.</p>`},
slip(id){const o=this.ordersData.find(x=>x.id===+id);if(!o)return;const c=o.customer||{},st=S.settings;
 let el=$("#printArea");if(!el){el=document.createElement("div");el.id="printArea";document.body.appendChild(el)}
 el.innerHTML=`<div class="slipwrap"><div class="slipbar noprint"><b>Пакувальний лист</b><span><button class="btn primary sm" data-act="a:print">Друкувати</button> <button class="btn sm" data-act="a:slipClose">Закрити</button></span></div>
 <div class="slip"><div class="sliphead"><div><div class="sliplogo">${esc(st.name)}</div><div class="muted small">${esc(st.tagline||"")}</div></div><div style="text-align:right"><b>Packing slip</b><br>Order ${esc(o.order_no)}<br><span class="small">${new Date(o.created_at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</span></div></div>
 <div class="slipcols"><div><div class="small muted">SHIP TO</div><b>${esc(c.name||"")}</b><br>${esc(c.address||"")}<br>${esc([c.city,c.state,c.zip].filter(Boolean).join(", "))}<br>${esc(c.phone||"")}</div><div><div class="small muted">SHIPPING</div>${esc(c.delivery||"")}${o.tracking_number?`<br>${esc(o.carrier||"")} ${esc(o.tracking_number)}`:""}</div></div>
 <table class="sliptable"><thead><tr><th>Item</th><th>SKU</th><th style="text-align:right">Qty</th><th style="text-align:center">✓</th></tr></thead><tbody>${(o.items||[]).map((i,k)=>({i,q:o.status==="confirmed"?this.remQ(o,k):this.liveQ(i)})).filter(r=>r.q>0).map(({i,q})=>`<tr><td>${esc(i.name)}${i.opt?`<br><small>${esc(optStr(i.opt,prod(i.id)))}</small>`:""}</td><td>${esc(i.sku||"")}</td><td style="text-align:right"><b>${q}</b></td><td style="text-align:center">☐</td></tr>`).join("")}</tbody></table>
 <p class="small">Items: ${(o.items||[]).reduce((s,i,k)=>s+(o.status==="confirmed"?this.remQ(o,k):this.liveQ(i)),0)}${c.comment?` · Note: ${esc(c.comment)}`:""}</p>
 <p class="slipthanks">Thank you for shopping with ${esc(st.name)}!${st.email?` Questions? ${esc(st.email)}`:""}</p></div></div>`;
 document.body.classList.add("printing")},
/* refund through Stripe (Edge Function payments-refund; owner with 2FA) → {ok, msg} */
async stripeRefundCall(id,amt){try{const{data:ss}=await sb.auth.getSession();const r=await fetch(SB_URL+"/functions/v1/payments-refund",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+(ss&&ss.session?ss.session.access_token:"")},body:JSON.stringify({order_id:id,amount:amt})});
  const d=await r.json().catch(()=>({}));if(r.ok)return{ok:true};return{ok:false,msg:d.error==="BAD_AMOUNT"?"Можна повернути щонайбільше "+money(d.left):d.error==="NOT_ALLOWED"?"Немає доступу (увійдіть знову з 2FA)":d.error==="NO_STRIPE_PAYMENT"?"Платіж Stripe для цього замовлення не знайдено":d.message||d.error||("помилка "+r.status)}}catch(e){return{ok:false,msg:e.message||String(e)}}},
async stripeRefund(id,amt,f){const b=f&&f.querySelector("button.primary,button");if(b)b.disabled=true;
 try{const res=await this.stripeRefundCall(id,amt);if(!res.ok)throw new Error(res.msg);
  toast("Кошти повернено через Stripe ✓ ("+money(amt)+")");this.afterOrderChange(id)}
 catch(e){toast("⚠︎ Stripe: "+(e.message||e))}finally{if(b)b.disabled=false}},
});
Object.defineProperty(Admin,"ORD_PER",{get(){const n=+LS.get("ordPer",20);return this.ORD_PERS.includes(n)?n:20}});
