/* ===== Seller Central · Шаблони відповідей (листи по замовленню й чат) =====
   Defaults are here; changed texts and the shop's own templates are in public.reply_templates (team only, owner and manager edit).
   {token} is filled from the order. A line whose tokens are all empty is dropped. Chat: order tokens are filled only for an order
   confirmed by the customer's own account (chOrd.how==="ok"); otherwise the «немає підтвердженого замовлення» text is used. */
Object.assign(Admin,{
TPL:{
 "mail.blank":["Свій текст","About your order {order}","Hi {name},\n\n\n\nOrder: {order}\nOrder status: {status_link}\n\n{signature}"],
 "mail.confirm":["Оплату отримано","We received your payment — order {order}","Hi {name},\n\nWe've received your payment for order {order} — thank you!\n\nWe're preparing your items now. Your order {ship_time}, and we'll email you the tracking number.\n\nYou can check your order status anytime: {status_link}\n\n{signature}"],
 "mail.ship":["Відправлено","Your order {order} has shipped","Hi {name},\n\nGood news — your order {order} {ship_state}!\n\n{packages}\n\nOrder status: {status_link}\n\n{signature}"],
 "mail.delay":["Затримка доставки","Update on your order {order} — new delivery date","Hi {name},\n\nWe're sorry — your order {order} is running a little late{reason}.\n\nNew estimated delivery: {delivery_date}\nCarrier: {carrier}\nTrack your package: {tracking_link}\n\nOrder status: {status_link}\n\nThank you for your patience — if you have any questions, just reply to this email.\n\n{signature}"],
 "mail.cancel":["Скасовані товари","Update on your order {order} — unavailable items","Hi {name},\n\nWe're sorry — the following from your order {order} is unavailable, so we've removed it from the order:\n\n{cancelled_items}\n\n{remaining}\n\n{refund}\n\nOrder status: {status_link}\n\nAgain, our apologies for the inconvenience.\n\n{signature}"],
 "mail.review":["Попросити відгук","How do you like your order from {store}?","Hi {name},\n\nWe hope you're enjoying your new things from {store}!\n\nIf you have a minute, we'd be grateful for a short review — it really helps a small shop like ours:\n{product_links}\n\n(Sign in with the email you used for your order to leave a review.)\n\n{signature}"],
 "chat.hello":["Вітання","","Hi {name},\n\nThank you for your message! "],
 "chat.track":["Де замовлення · у дорозі","","Hi {name},\n\nYour order {order} {ship_state}.\n{packages}\n\nOrder status: {status_link}"],
 "chat.track_prep":["Де замовлення · готується","","Hi {name},\n\nWe're preparing your order {order}. It {ship_time}, and you can check its status here: {status_link}"],
 "chat.track_done":["Де замовлення · доставлене","","Hi {name},\n\nYour order {order} was delivered{delivered_on}. If you can't find it, please let us know and we'll help."],
 "chat.track_cancel":["Де замовлення · скасоване","","Hi {name},\n\nYour order {order} was cancelled. Please let us know if you have any questions."],
 "chat.track_returned":["Де замовлення · повернене","","Hi {name},\n\nWe've received your return for order {order}. Please let us know if you have any questions."],
 "chat.delay":["Затримка","","Hi {name},\n\nWe're sorry — your order {order} is running a little late. Thank you for your patience!\nThe current estimated delivery is {delivery_date}.\n\nOrder status: {status_link}"],
 "chat.return":["Повернення · замовлення доставлене","","Hi {name},\n\nWe're sorry to hear that. You can request a return for order {order} in your account: My orders → Return items. Please add a photo and choose the reason, and we'll review it within 48 hours."],
 "chat.return_wait":["Повернення · ще не доставлене","","Hi {name},\n\nWe're sorry to hear that. Returns open once order {order} is delivered. Please let us know what's wrong and add a photo here — we'll help."],
 "chat.ask":["Немає підтвердженого замовлення","","Hi {name},\n\nThank you for reaching out! Could you please send us your order number (it starts with CHV-) and the email you used at checkout? We'll check it right away."],
 "chat.return_ask":["Повернення · немає підтвердженого замовлення","","Hi {name},\n\nWe're sorry to hear that. Could you please send us your order number (it starts with CHV-), tell us which item it is and add a photo here? We'll help you with the return."]},
TOK:{name:"ім’я покупця",order:"номер замовлення",status_link:"посилання на статус",ship_time:"коли відправимо («ships within…»)",ship_state:"«is on its way» або «has started shipping…»",packages:"посилки: служба, трек, посилання, дата",carrier:"служба доставки",tracking:"трек-номер",tracking_link:"посилання на трекінг",delivery_date:"очікувана дата доставки",delivered_on:"« on Monday…» — дата, коли доставлено",reason:"« (причина затримки)»",items:"товари",total:"сума замовлення",cancelled_items:"скасовані товари",remaining:"решта товарів і нова сума",refund:"сума, яку повертаємо",product_links:"товари з посиланнями",store:"назва магазину",signature:"підпис магазину"},
/* tokens that don't come from an order — always allowed, also in a chat without a confirmed order */
TOK_FREE:["name","store","signature"],
CH_TPL:[["track","Де замовлення"],["delay","Затримка"],["return","Повернення"],["hello","Вітання"]],
tplRows:{},
async tplLoad(){const{data,error}=await sb.from("reply_templates").select("id,label,subject,body,created_at").order("created_at");if(error){console.warn("templates load failed",error.message);return error}this.tplRows=Object.fromEntries((data||[]).map(r=>[r.id,r]))},
tplGet(id){const r=this.tplRows[id],d=this.TPL[id];return r||d?{id,own:!d,changed:!!(r&&d),label:r&&r.label||d&&d[0]||"Шаблон",subject:r&&r.subject||d&&d[1]||"",body:r?r.body:d[2]}:null},
/* chat buttons: «Де замовлення» and «Повернення» pick the text by the order status; their name = the part before « · » of the main template */
CH_GROUP:{track:["track","track_prep","track_done","track_cancel","track_returned"],return:["return","return_wait","return_ask"]},
chGroupOf(id){if(!id.startsWith("chat."))return null;const k=id.slice(5);return Object.keys(this.CH_GROUP).find(g=>this.CH_GROUP[g].includes(k))||null},
chBtnLabel(k){const x=this.tplGet("chat."+k);return x?String(x.label).split(" · ")[0].trim()||x.label:(this.CH_TPL.find(c=>c[0]===k)||[])[1]||k},
tplOwn(kind){return Object.keys(this.tplRows).filter(id=>id.startsWith(kind+".")&&!this.TPL[id]).map(id=>this.tplGet(id))},
tplToks(s){return[...String(s).matchAll(/\{(\w+)\}/g)].map(m=>m[1])},
tplFill(s,v){let cut=false;const L=String(s).split("\n").map(l=>{const k=this.tplToks(l).filter(x=>x in this.TOK);if(k.length&&k.every(x=>!v[x])){cut=true;return null}return l.replace(/\{(\w+)\}/g,(m,x)=>x in this.TOK?v[x]||"":m)}).filter(l=>l!==null).join("\n");
 return cut?L.replace(/\n{3,}/g,"\n\n").replace(/^\n+|\n+$/g,""):L},
tplDate(s){if(!s)return"";const[y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})},
tplVars(o,name){const st=S.settings,f=String(name||"").trim().split(/\s+/)[0],V={name:f&&!/@/.test(f)?f:"there",store:st.name||"",signature:String(st.mailSignature||"").trim()||`Warm regards,\n${st.name}\n${SITE_URL}`};if(!o)return V;
 const items=(o.items||[]).filter(x=>this.liveQ(x)>0).map(x=>`- ${x.name}${x.opt?" ("+optStr(x.opt,prod(x.id))+")":""} x ${this.liveQ(x)}`).join("\n"),P=(o.shipments||[]).length?o.shipments:o.carrier||o.tracking_number?[{carrier:o.carrier,tracking:o.tracking_number}]:[],tu=trackUrl(o.carrier,o.tracking_number),cx=(o.items||[]).filter(x=>+x.cancelled_qty>0),back=(+o.paid_amount||0)-(+o.refund_amount||0)-(+o.total),many=P.length>1,part=this.isPartial(o);
 return{...V,order:o.order_no,status_link:SITE_URL+"#/track?no="+encodeURIComponent(o.order_no),ship_time:shipsIn(o),ship_state:part?"has started shipping (more to follow)":"is on its way",
 packages:P.map((p,i)=>{const u=trackUrl(p.carrier,p.tracking),eta=many?p.eta:o.delivery_eta||p.eta;return[many?`Package ${p.n||i+1}: ${(p.items||[]).map(l=>((o.items||[])[l.i]||{}).name+" x "+l.qty).join(", ")}`:"",p.carrier?"Carrier: "+p.carrier:"",p.tracking?"Tracking number: "+p.tracking:"",u?"Track your package: "+u:"",eta?"Estimated delivery: "+this.tplDate(eta):""].filter(Boolean).join("\n")}).join("\n\n"),
 carrier:o.carrier||"",tracking:o.tracking_number||"",tracking_link:tu,delivery_date:this.tplDate(o.delivery_eta),delivered_on:o.delivered_at?" on "+this.tplDate(new Date(o.delivered_at).toLocaleDateString("en-CA",{timeZone:"America/New_York"})):"",
 reason:o.delay_reason?` (${o.delay_reason.toLowerCase()})`:"",items,total:money(o.total),cancelled_items:cx.map(x=>`- ${x.name} x ${x.cancelled_qty} (${String(x.cancel_reason||"Out of stock").toLowerCase()})`).join("\n"),
 remaining:items&&cx.length?"The rest of your order is on track:\n"+items+"\n\nNew order total: "+money(o.total):"",refund:["paid","partially_refunded"].includes(o.payment_status)&&back>0?`We're refunding the difference of ${money(back)} to your original payment method.`:"",
 product_links:(o.items||[]).filter(x=>this.liveQ(x)>0).map(x=>"- "+x.name+": "+SITE_URL+"#/product/"+x.id).join("\n")}},
mailText(o,t){const x=this.tplGet("mail."+t)||this.tplGet("mail.blank"),v=this.tplVars(o,(o.customer||{}).name);return[this.tplFill(x.subject,v),this.tplFill(x.body,v)]},
chTpl(k){const t=this.chT||{},x=this.chOrd,o=x&&x.how==="ok"?x.o:null,go=id=>this.tplFill(this.tplGet("chat."+id).body,this.tplVars(o,t.name));
 if(k==="track"&&o){const P=(o.shipments||[]).length||o.carrier||o.tracking_number;return go(o.status==="completed"?"track_done":o.status==="cancelled"?"track_cancel":o.status==="returned"?"track_returned":P?"track":"track_prep")}
 if(k==="return")return go(!o?"return_ask":o.status==="completed"?"return":"return_wait");
 const c=this.tplGet("chat."+k);if(!c)return"";
 if(!o&&(k==="track"||k==="delay"||this.tplToks(c.body).some(z=>z in this.TOK&&!this.TOK_FREE.includes(z)))){if(c.own)toast("У шаблоні є дані замовлення, а його не підтверджено — вставлено запит номера");return go("ask")}
 return go(k)},
/* ---- editor: Налаштування → Шаблони ---- */
canTpl(){return["owner","manager"].includes(this.role())},
tplLink(){return this.canTpl()?`<a class="textlink small" href="#/admin/settings/templates">Змінити шаблони</a>`:""},
templates(){setTimeout(()=>this.tplLoad().then(e=>{const b=$("#tplBox");if(b)b.className="",b.innerHTML=e?`<div class="note">${esc(e.message)}</div>`:this.tplList()}),0);
 return `<div class="ahead"><div><h1>Шаблони відповідей</h1><p class="muted" style="margin:4px 0 0">Тексти для чату й листів по замовленню. Пишіть англійською. Слова у дужках, як-от <code>{order}</code>, замінюються даними замовлення; рядок без даних (немає трек-номера чи дати) у листі не з’явиться.</p></div></div><div id="tplBox" class="muted">Завантаження…</div>`},
tplList(){const g=(kind,t,h)=>{const own=this.tplOwn(kind);return `<section class="tplsec"><h2>${t}</h2><p class="muted small">${h}</p>${Object.keys(this.TPL).filter(id=>id.startsWith(kind+".")).map(id=>this.tplCard(this.tplGet(id))).join("")}${own.map(x=>this.tplCard(x)).join("")}<div data-tplnew="${kind}"></div><button type="button" class="btn sm" data-tpl="add" data-kind="${kind}">+ Свій шаблон</button></section>`};
 return g("chat","Чат","Дані замовлення підставляються, лише якщо його підтверджено акаунтом покупця. Інакше піде текст із запитом номера замовлення.")+g("mail","Листи по замовленню","Вибираються на сторінці замовлення → «Зв’язатися з покупцем».")},
tplCard(x,open){const mail=x.id.startsWith("mail."),fresh=x.id.endsWith(".new");
 return `<details class="panel setsec tplcard" data-id="${esc(x.id)}" ${open?"open":""}><summary><span class="setttl">${esc(x.label)}</span><span class="setsum">${x.own?"свій":x.changed?"змінено":""}</span></summary>
 <form class="stack" data-form="tpl" data-id="${esc(x.id)}" novalidate>
 <div><label class="lbl">Назва</label><input class="field" name="label" maxlength="40" value="${esc(fresh?"":x.label)}" required>${(g=>g?`<div class="help">У чаті це кнопка «${esc(this.chBtnLabel(g))}» — вона сама вибирає текст за статусом замовлення. Назва кнопки — частина до « · ».</div>`:x.id.startsWith("chat.")?`<div class="help">Так називатиметься кнопка в чаті.</div>`:`<div class="help">Так шаблон називатиметься у виборі листа на сторінці замовлення.</div>`)(this.chGroupOf(x.id))}</div>
 ${mail?`<div><label class="lbl">Тема листа</label><input class="field" name="subject" maxlength="200" value="${esc(x.subject)}"></div>`:""}
 <div><label class="lbl">Текст</label><textarea class="field" name="body" rows="${Math.min(16,Math.max(6,x.body.split("\n").length+1))}" maxlength="${mail?4000:2000}">\n${esc(x.body)}</textarea></div>
 <div class="tpltoks"><span class="muted small">Вставити:</span>${Object.entries(this.TOK).filter(([k])=>mail||!["cancelled_items","remaining","refund","product_links","reason","signature"].includes(k)).map(([k,l])=>`<button type="button" class="chip2" data-tpl="tok" data-k="${k}" title="{${k}}">${esc(l)}</button>`).join("")}</div>
 <div class="tplprev" hidden></div>
 <div class="acts"><button class="btn primary sm">Зберегти</button><button type="button" class="btn sm" data-tpl="prev">Приклад</button>${x.changed?`<button type="button" class="btn sm" data-tpl="reset">Повернути стандартний</button>`:""}${x.own&&!fresh?`<button type="button" class="btn sm danger" data-tpl="del">Видалити</button>`:""}</div></form></details>`},
TPL_DEMO:{name:"Emily",order:"CHV-100123",status_link:"https://…/#/track?no=CHV-100123",ship_time:"ships within 1–2 business days",ship_state:"is on its way",packages:"Carrier: USPS\nTracking number: 9400 1000 0000 0000 0000 00\nTrack your package: https://tools.usps.com/…\nEstimated delivery: Friday, December 4",carrier:"USPS",tracking:"9400 1000 0000 0000 0000 00",tracking_link:"https://tools.usps.com/…",delivery_date:"Friday, December 4",delivered_on:" on Friday, December 4",reason:" (weather)",items:"- Warm Blanket x 1",total:"$49.00",cancelled_items:"- Table Lamp x 1 (out of stock)",remaining:"The rest of your order is on track:\n- Warm Blanket x 1\n\nNew order total: $49.00",refund:"We're refunding the difference of $20.00 to your original payment method.",product_links:"- Warm Blanket: https://…/#/product/…",store:"CozyHouseVibe",signature:"Warm regards,\nCozyHouseVibe"},
async tplSave(f){const id0=f.dataset.id,kind=id0.split(".")[0],fresh=id0.endsWith(".new"),body=f.body.value.replace(/\r/g,"").replace(/^\n+/,""),label=f.label?f.label.value.trim():null,subject=f.subject?f.subject.value.trim():null;
 if(f.label&&!label){f.label.focus();return toast("Вкажіть назву кнопки")}if(!body.trim()){f.body.focus();return toast("Текст не може бути порожнім")}
 const bad=this.tplToks(body+" "+(subject||"")).find(k=>!(k in this.TOK));if(bad)return toast(`⚠︎ Немає такої підстановки: {${bad}}. Виберіть із кнопок «Вставити».`);
 const d=this.TPL[id0];if(d&&body===d[2]&&(subject||"")===d[1]&&(!label||label===d[0]))return this.tplReset(id0);
 const id=fresh?kind+".u"+Date.now().toString(36):id0,row={id,body,subject:subject||null,label:d&&label===d[0]?null:label};
 const b=f.querySelector(".primary");b.disabled=true;const{error}=await sb.from("reply_templates").upsert(row);b.disabled=false;if(error)return toast("⚠︎ "+error.message);
 toast("Шаблон збережено ✓");await this.tplLoad();const c=f.closest(".tplcard");if(c)c.outerHTML=this.tplCard(this.tplGet(id),true)},
async tplReset(id){const{error}=await sb.from("reply_templates").delete().eq("id",id);if(error)return toast("⚠︎ "+error.message);await this.tplLoad();const c=document.querySelector(`.tplcard[data-id="${id}"]`);if(c){const x=this.tplGet(id);if(x)c.outerHTML=this.tplCard(x,true);else c.remove()}toast(this.TPL[id]?"Стандартний текст ✓":"Шаблон видалено")}
});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-tpl]");if(!b)return;const a=b.dataset.tpl,f=b.closest("form");
 if(a==="add"){const box=document.querySelector(`[data-tplnew="${b.dataset.kind}"]`);if(!box.firstElementChild)box.innerHTML=Admin.tplCard({id:b.dataset.kind+".new",own:true,label:"Новий шаблон",subject:"",body:"Hi {name},\n\n"},true);const i=box.querySelector("[name=label]");if(i)i.focus();return}
 if(a==="tok"){const t=f.body,s=`{${b.dataset.k}}`;t.setRangeText(s,t.selectionStart,t.selectionEnd,"end");t.focus();return}
 if(a==="prev"){const p=f.querySelector(".tplprev");p.hidden=!p.hidden;if(!p.hidden)p.textContent=(f.subject?Admin.tplFill(f.subject.value,Admin.TPL_DEMO)+"\n\n":"")+Admin.tplFill(f.body.value,Admin.TPL_DEMO);return}
 const id=f.dataset.id;if(a==="reset"&&confirm("Повернути стандартний текст? Ваш варіант буде видалено."))Admin.tplReset(id);
 if(a==="del"&&confirm("Видалити цей шаблон?"))Admin.tplReset(id)});
document.addEventListener("input",e=>{const f=e.target.closest&&e.target.closest('form[data-form="tpl"]');if(f){const p=f.querySelector(".tplprev");if(!p.hidden)p.hidden=true}});
