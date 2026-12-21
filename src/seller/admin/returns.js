/* ===== Seller Central · Повернення (заявки покупців з фото / відео) =====
   requested → approved / rejected → received (stock goes back) → refunded */
Object.assign(Admin,{
RR:{better_price:"Краща ціна",poor_condition:"Товар у поганому стані",defective:"Бракований товар",wrong_item:"Надіслано не той товар",not_as_expected:"Товарний вигляд (не як на фото)",changed_mind:"Передумав(-ла)"},
RST:{requested:"Нова заявка",approved:"Схвалено",rejected:"Відхилено",received:"Товар отримано",refunded:"Кошти повернено"},
retData:[],
async retBadge(){const{count}=await sb.from("return_requests").select("id",{count:"exact",head:true}).eq("status","requested");const b=$("#retBadge");if(b){b.textContent=count||"";b.title=count?`Нових заявок на повернення: ${count}`:""}},
returns(q){const st=q.get("status")||"all",page=Math.max(1,parseInt(q.get("page"))||1);setTimeout(()=>this.fillReturns(st,page),0);
 const chips=[["all","Усі"],["requested","Нові"],["approved","✓ Схвалені"],["received","Отримані"],["refunded","Кошти повернено"],["rejected","Відхилені"]];
 return `<div class="ahead"><h1>Повернення</h1><button class="btn sm" data-act="a:reloadReturns">↻ Оновити</button></div>
 <div class="chips">${chips.map(([k,v])=>`<a class="chip ${st===k?"on":""}" href="#/admin/returns${k==="all"?"":"?status="+k}">${v}</a>`).join("")}</div>
 <div class="note" style="margin-bottom:14px">Брак або товар у поганому стані — повернення безкоштовне (ви надсилаєте покупцю оплачену етикетку). Краща ціна або «не як на фото» — доставку повернення оплачує покупець. Строк — ${parseInt(S.settings.returnDays)||14} днів від доставки.</div>
 <div id="retList"><p class="muted">Завантаження…</p></div>`},
async fillReturns(st,page){const box=$("#retList");if(!box)return;st=st||"all";page=page||1;const PG=10;
 let qq=sb.from("return_requests").select("*,orders(id,order_no,customer,items,subtotal,shipping,tax,total,status,payment_status,payment_ref,paid_amount,refund_amount)",{count:"exact"}).order("created_at",{ascending:false}).range((page-1)*PG,page*PG-1);
 if(st!=="all")qq=qq.eq("status",st);
 const{data,error,count}=await qq;this.retPg={st,page,pages:Math.max(1,Math.ceil((count||0)/PG)),count:count||0,PG};if(!$("#retList"))return;if(error){box.innerHTML=`<div class="note">Не вдалося завантажити: ${esc(error.message)}</div>`;return}
 this.retData=data||[];this.retBadge();
 if(!this.retData.length){box.innerHTML=`<div class="empty"><b>Тут порожньо</b>${st==="requested"?"Нових заявок на повернення немає.":"Немає заявок з цим статусом."}</div>`;return}
 const paths=[...new Set(this.retData.flatMap(r=>[...(r.media||[]),...(r.return_label?[r.return_label]:[])]))],U={};
 if(paths.length){const{data:sg}=await sb.storage.from("return-media").createSignedUrls(paths,3600);(sg||[]).forEach(x=>{if(x.signedUrl)U[x.path]=x.signedUrl})}
 const P=this.retPg,rl=n=>"#/admin/returns?"+new URLSearchParams({...(st!=="all"?{status:st}:{}),...(n>1?{page:n}:{})}).toString();
 box.innerHTML=this.retData.map(r=>this.retCard(r,U)).join("")+(P.pages>1?`<div class="updpager"><a class="btn sm" ${P.page>1?`href="${rl(P.page-1)}"`:'aria-disabled="true"'}>← Новіші</a><span class="muted small">Сторінка ${P.page} з ${P.pages} · ${P.count} заявок</span><a class="btn sm" ${P.page<P.pages?`href="${rl(P.page+1)}"`:'aria-disabled="true"'}>Старіші →</a></div>`:"")},
retRefund(r){const o=r.orders||{},items=r.items||[],its=items.reduce((s,i)=>s+(+i.price||0)*(+i.qty||0),0),sub=+o.subtotal||its||1;
 const full=this.retFull(r),tax=Math.round((+o.tax||0)*Math.min(1,its/sub)*100)/100,ship=r.free_return&&full?+o.shipping||0:0;
 return{its,tax,ship,total:Math.round((its+tax+ship)*100)/100}},
retFull(r){const o=r.orders||{},oi=o.items||[];return oi.some(x=>this.liveQ(x)>0)&&oi.every((x,k)=>{const q=this.liveQ(x);if(!q)return true;const it=(r.items||[]).find(i=>+i.i===k);return it&&+it.qty>=q})},
/* what the customer reported after sending the return: carrier, tracking (with a tracking link), label photo */
retShipInfo(r,U){if(!r.return_shipped_at)return r.user_id?`<div class="retshipinfo wait">⏳ Покупець ще не вказав трек-номер чи фото етикетки. Без цього повернення не можна позначити отриманим — покупець бачить форму у своєму кабінеті.</div>`:`<div class="retshipinfo wait">Гостьове повернення (без акаунта): трек-номер покупець надсилає листом.</div>`;
 const tr=r.return_tracking,lk=typeof trackUrl==="function"&&tr?trackUrl(r.return_carrier,tr):"",lb=r.return_label&&U[r.return_label];
 return `<div class="retshipinfo">📦 <b>Покупець надіслав повернення</b> ${new Date(r.return_shipped_at).toLocaleDateString("uk-UA",{day:"numeric",month:"short"})}${tr?` · ${esc(r.return_carrier||"")} ${lk?`<a class="textlink" href="${esc(lk)}" target="_blank" rel="noopener">${esc(tr)}</a>`:`<b>${esc(tr)}</b>`}`:""}${lb?` · <a class="textlink" href="${esc(lb)}" target="_blank" rel="noopener">фото етикетки</a>`:r.return_label?" · фото етикетки (недоступне)":""}</div>`},
retCard(r,U){const o=r.orders||{},c=o.customer||{},R=this.retRefund(r),dt=x=>new Date(x).toLocaleString("uk-UA",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
 const media=(r.media||[]).map(p=>{const u=U[p];if(!u)return `<span class="muted small">файл недоступний</span>`;return /\.(mp4|mov|webm|m4v)$/i.test(p)?`<video src="${esc(u)}" controls preload="metadata"></video>`:`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="Фото від покупця" loading="lazy"></a>`}).join("");
 const act=r.status==="requested"?`<textarea class="field" id="rnote-${r.id}" placeholder="Коментар для покупця (необов’язково) — буде видно в його кабінеті" maxlength="2000">${esc(r.seller_note||"")}</textarea>
  <div class="retacts"><button class="btn primary sm" data-act="a:retSet" data-id="${r.id}" data-v="approved">✓ Схвалити</button><button class="btn sm" data-act="a:retSet" data-id="${r.id}" data-v="approved" data-noret="1" title="Покупець не надсилає товар назад (напр. не отримав його). Товар не повертається на склад.">Кошти без повернення товару</button><button class="btn sm" data-act="a:retSet" data-id="${r.id}" data-v="rejected">✕ Відхилити</button></div>`
  :r.status==="approved"&&r.no_return?`<div class="retshipinfo">↩︎ <b>Кошти без повернення товару</b> — покупець нічого не надсилає назад. Товар <b>не повертається на склад</b>: посилку вже відправлено й доставку оплачено.</div>${this.retRefundBox(r)}`
  :r.status==="approved"?`${this.retShipInfo(r,U)}<div class="retacts"><button class="btn primary sm" data-act="a:retSet" data-id="${r.id}" data-v="received" ${r.user_id&&!r.return_shipped_at?'disabled title="Спершу покупець має вказати трек-номер або фото етикетки"':""}>Товар отримано</button>${!r.return_shipped_at?`<button class="btn sm" data-act="a:retNoRet" data-id="${r.id}" title="Посилку втрачено / покупець не отримав товар">Кошти без повернення товару</button>`:""}<span class="help">${this.retFull(r)?"Замовлення отримає статус «Повернене», залишок товару повернеться на склад.":"Часткове повернення: залишок повернених товарів додасться на склад."}</span></div>`
  :r.status==="received"?`${r.return_shipped_at?this.retShipInfo(r,U):""}${this.retRefundBox(r)}`:"";
 const n=(r.items||[]).reduce((t,i)=>t+(+i.qty||0),0),todo=["requested","approved","received"].includes(r.status),open=this.retOpen.has(r.id)?true:this.retShut.has(r.id)?false:todo;
 return `<details class="panel retcard" data-rid="${r.id}" data-todo="${todo?1:""}" ${open?"open":""} ontoggle="Admin.retToggle(this)"><summary class="retsum"><span class="retno"><a href="#/admin/order/${o.id}" onclick="event.stopPropagation()"><b>${esc(o.order_no||"")}</b></a><small>${dt(r.created_at)}</small></span>
  <span class="retwho">${esc(c.name||"")}<small>${esc(this.RR[r.reason]||r.reason)}</small></span>
  <span class="retwhat">${(r.items||[]).slice(0,2).map(i=>esc(i.name)).join(", ")}${(r.items||[]).length>2?` <small>+${r.items.length-2}</small>`:""}<small>${n} шт.${(r.media||[]).length?` · 📷 ${r.media.length}`:""}</small></span>
  <span class="retsumamt">${money(R.total)}</span>
  <span class="ostat s-${r.status==="rejected"?"cancelled":r.status==="requested"?"new":"completed"}">${this.RST[r.status]||r.status}</span></summary>
 <div class="retbody"><div class="small muted" style="margin-bottom:10px">${esc(c.email||"")}${c.phone?" · "+esc(c.phone):""}</div>
 <div class="retgrid"><div><div class="small"><b>Причина:</b> ${esc(this.RR[r.reason]||r.reason)} <span class="paypill ${r.free_return?"p-paid":"p-unpaid"}">${r.free_return?"доставка повернення — за наш рахунок":"доставку оплачує покупець"}</span></div>
  ${r.details?`<p class="small" style="margin:8px 0;white-space:pre-wrap">${esc(r.details)}</p>`:""}
  <div class="small" style="margin-top:8px"><b>Товари:</b>${(r.items||[]).map(i=>`<div class="row"><span>${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt))})</span>`:""}${i.sku?` <span class="muted">· ${esc(i.sku)}</span>`:""} × ${i.qty}</span><span>${money((+i.price||0)*(+i.qty||0))}</span></div>`).join("")}</div>
  <div class="small muted" style="margin-top:6px">Орієнтовна сума повернення: <b>${money(R.total)}</b> (товари ${money(R.its)} + податок ${money(R.tax)}${R.ship?" + доставка "+money(R.ship):""})</div>
  ${r.seller_note&&r.status!=="requested"?`<p class="small" style="margin:8px 0 0"><b>Ваш коментар:</b> ${esc(r.seller_note)}</p>`:""}</div>
  <div class="retmedia">${media||'<span class="muted small">Без фото</span>'}</div></div>
 ${act}${c.email?`<div class="retmail">Лист покупцю: ${r.status==="requested"?"":""}<a class="textlink" href="${esc(this.retMail(r,"approved"))}">схвалено</a> · <a class="textlink" href="${esc(this.retMail(r,"rejected"))}">відмова</a> · <a class="textlink" href="${esc(this.retMail(r,"refunded"))}">кошти повернено</a></div>`:""}</div></details>`},
retOpen:new Set(),retShut:new Set(),
retToggle(d){const id=+d.dataset.rid,def=!!d.dataset.todo;this.retOpen.delete(id);this.retShut.delete(id);if(d.open!==def)(d.open?this.retOpen:this.retShut).add(id)},
retMail(r,kind){const o=r.orders||{},c=o.customer||{},st=S.settings,first=String(c.name||"").split(" ")[0]||"there",R=this.retRefund(r),note=r.seller_note||(($("#rnote-"+r.id)||{}).value||"");
 const items=(r.items||[]).map(i=>`- ${i.name} × ${i.qty}`).join("\n"),addr=String(st.address||"").trim();
 const T={approved:[`Your return for order ${o.order_no} is approved`,`Hi ${first},\n\nGood news — your return for order ${o.order_no} is approved:\n${items}\n\n`+(r.free_return?`Since ${r.reason==="wrong_item"?"we sent the wrong item":r.reason==="defective"?"the item was defective":"the item was not in good condition"}, the return is free. We'll send you a prepaid return label in a separate email shortly.`:`Please ship the item(s) to:\n${addr||"[return address]"}\n\nReturn shipping is paid by you. Please keep your tracking number.`)+`\n\nPlease pack the items in their original packaging with all tags and parts. Once we receive and check them, we'll refund ${money(R.total)} to your original payment method within 2 business days.${note?"\n\n"+note:""}\n\nThank you,\n${st.name}`],
  rejected:[`About your return request for order ${o.order_no}`,`Hi ${first},\n\nThank you for your request. Unfortunately we can't accept the return for order ${o.order_no}${note?":\n\n"+note:"."}\n\nIf you have any questions, just reply to this email.\n\nThank you,\n${st.name}`],
  refunded:[`Your refund for order ${o.order_no}`,`Hi ${first},\n\nWe've received your return and issued a refund of ${money(R.total)} to your original payment method. It can take 5–10 business days to appear on your statement.\n\nThank you,\n${st.name}`]}[kind];
 return `mailto:${c.email}?subject=${encodeURIComponent(T[0])}&body=${encodeURIComponent(T[1])}`},
/* refund right on the return card: by the request (items + tax [+ shipping]), all that is left, or another amount */
retRefundBox(r){const o=r.orders||{},R=this.retRefund(r),mark=`<button class="btn sm" data-act="a:retSet" data-id="${r.id}" data-v="refunded">Позначити: кошти повернено</button>`;
 if(!this.isPaidO(o))return `<div class="retacts"><span class="help">${o.payment_status==="refunded"?"Кошти за замовлення вже повернено повністю.":"Замовлення не оплачене онлайн — повертати через сайт нічого."}</span>${mark}</div>`;
 const left=this.payLeft(o);if(left<=0.004)return `<div class="retacts"><span class="help">Кошти вже повернено повністю.</span>${mark}</div>`;
 const byReq=Math.min(R.total,left),stripe=String(o.payment_ref||"").startsWith("pi_"),n="rr"+r.id;
 return `<form class="refundform stack" data-form="retref" data-id="${r.id}"><fieldset class="refchoice"><legend class="small"><b>Повернення коштів</b> <span class="muted">· оплачено ${money(+(o.paid_amount??o.total))}${+o.refund_amount?`, вже повернено ${money(o.refund_amount)}`:""} · можна повернути до ${money(left)}</span></legend>
  <label class="check small"><input type="radio" name="rmode" value="req" data-ach="retrefmode" checked> За заявкою — <b>${money(byReq)}</b> <span class="muted">(товари ${money(R.its)}${R.tax?` + податок ${money(R.tax)}`:""}${R.ship?` + доставка ${money(R.ship)}`:""})</span></label>
  ${left-byReq>0.004?`<label class="check small"><input type="radio" name="rmode" value="full" data-ach="retrefmode"> Усю оплачену суму — <b>${money(left)}</b></label>`:""}
  <label class="check small"><input type="radio" name="rmode" value="part" data-ach="retrefmode"> Інша сума — <input class="field" name="amount" type="number" min="0.01" step="0.01" max="${left}" value="${byReq}" data-left="${left}" disabled aria-label="Сума повернення"> $</label></fieldset>
  <div class="retacts"><button class="btn sm danger">↩ Повернути кошти</button>${mark}<span class="help">${stripe?"Кошти повернуться на картку покупця через Stripe (зазвичай 5–10 робочих днів), заявка отримає статус «Кошти повернено».":"Оплата не через Stripe — сума лише запишеться в замовлення; самі кошти поверніть тим способом, яким покупець платив."}</span></div></form>`},
async retRefundSubmit(f){const r=this.retData.find(x=>x.id===+f.dataset.id);if(!r)return;const o=r.orders||{},left=this.payLeft(o),m=(f.querySelector("[name=rmode]:checked")||{}).value;
 const amt=m==="full"?left:m==="part"?Math.round(+f.amount.value*100)/100:Math.min(this.retRefund(r).total,left);
 if(!(amt>0)){f.amount.focus();return toast("Вкажіть суму повернення")}if(amt>left+0.004){f.amount.focus();return toast("Сума більша за можливу ("+money(left)+")")}
 const stripe=String(o.payment_ref||"").startsWith("pi_");
 if(!await this.ask({title:`Повернути ${money(amt)}?`,html:`<p>Замовлення <b>${esc(o.order_no||"")}</b> · ${esc((o.customer||{}).name||"")}</p><p>${stripe?"Кошти буде повернено на картку покупця через Stripe. Скасувати повернення не можна.":"Сума запишеться в замовлення як повернена. Самі кошти поверніть покупцю тим способом, яким він платив."}</p>`,ok:`Повернути ${money(amt)}`,danger:true}))return;
 const b=f.querySelector("button.danger");if(b)b.disabled=true;
 try{if(stripe){const res=await this.stripeRefundCall(o.id,amt);if(!res.ok)throw new Error(res.msg)}
  else{const{error}=await sb.from("orders").update(this.refundPatch(o,amt,"")).eq("id",o.id);if(error)throw new Error(error.message)}
  const{error:e2}=await sb.from("return_requests").update({status:"refunded"}).eq("id",r.id);
  toast((stripe?"Кошти повернено через Stripe ✓ (":"Повернення записано ✓ (")+money(amt)+")"+(e2?" · статус заявки не змінено: "+e2.message:""));
  this.fillReturns(...(q=>[q.get("status")||"all",Math.max(1,parseInt(q.get("page"))||1)])(new URLSearchParams(location.hash.split("?")[1]||"")));this.retBadge&&this.retBadge()}
 catch(e){toast("⚠︎ "+(stripe?"Stripe: ":"")+(e.message||e));if(b)b.disabled=false}},
async retSet(id,v,el){const r=this.retData.find(x=>x.id===+id);if(!r)return;const note=($("#rnote-"+id)||{}).value;
 if(v==="rejected"&&!String(note||"").trim()&&!confirm("Відхилити без коментаря? Покупець побачить лише «заявку відхилено»."))return;
 el.disabled=true;const patch={status:v};if(el.dataset.noret==="1")patch.no_return=true;if(note!==undefined)patch.seller_note=String(note).trim()||null;
 const{error}=await sb.from("return_requests").update(patch).eq("id",+id);
 if(error){el.disabled=false;return toast(/RETURN_NOT_SHIPPED/.test(error.message)?"⚠︎ Покупець ще не вказав трек-номер чи фото етикетки — повернення не можна позначити отриманим":"⚠︎ "+error.message)}
 if(v==="received"){const o=r.orders||{};
  if(this.retFull(r)){const{error:e2}=await sb.from("orders").update({status:"returned",return_reason:(this.RR[r.reason]||"Інше")+(r.details?": "+r.details.slice(0,200):"")}).eq("id",o.id);toast(e2?"⚠︎ Статус замовлення не змінено: "+e2.message:"Отримано ✓ · замовлення «Повернене», товар повернувся на склад");if(!e2&&Seller.refresh)Seller.refresh()}
  else{(r.items||[]).forEach(i=>{const p=prod(i.id),oi=(o.items||[])[+i.i]||(o.items||[]).find(x=>x.id===i.id&&(!i.name||x.name===i.name))||{};if(p)stockAdd(p,i.opt||oi.opt,+i.qty||0)});save();toast("Отримано ✓ · повернені товари додано на склад")}}
 else toast(v==="approved"?"Схвалено ✓ — надішліть покупцю лист з інструкцією":v==="rejected"?"Заявку відхилено":"Збережено ✓");
 this.fillReturns(...(q=>[q.get("status")||"all",Math.max(1,parseInt(q.get("page"))||1)])(new URLSearchParams(location.hash.split("?")[1]||"")))},
});
