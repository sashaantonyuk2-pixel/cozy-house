/* ===== Seller Central · Картини й ткацтво: список заявок як замовлення (етапи, оплата, відправлення) =====
   Stage = status + payment marks: Запит → Ціну надіслано → Чекає передоплату → (Передоплату отримано) → У роботі →
   Фото надіслано → Чекає оплату → Оплачено · відправити → Відправлено → Доставлено. The database refuses «У роботі»
   without the deposit and «Відправлено» without full payment and a carrier (private.art_stage_guard). */
Object.assign(Admin,{
STG:{req:["Запит","g1"],quoted:["Ціну надіслано","g2"],dep:["Чекає передоплату","g3"],ready:["Передоплату отримано","g3b"],work:["У роботі","g4"],photo:["Фото надіслано","g5"],pay:["Чекає оплату","g3"],toship:["Оплачено · відправити","g6"],shipped:["Відправлено","g7"],done:["Доставлено","g8"],declined:["Відмова","g9"],closed:["Закрито","g9"]},
artStage(r){const s=r.status;if(s==="new")return"req";if(s==="quoted")return"quoted";if(s==="accepted")return r.deposit_paid_at||r.paid_at?"ready":"dep";if(s==="painting")return"work";
 if(s==="finished")return !r.approved_at?"photo":!r.paid_at?"pay":"toship";if(s==="shipped")return"shipped";if(s==="delivered")return"done";return s},
ART_CH:[["open","Активні",["req","quoted","dep","ready","work","photo","pay","toship"]],["req","Запити",["req"]],["quoted","Ціну надіслано",["quoted"]],["dep","Передоплата",["dep","ready"]],["work","У роботі",["work"]],["photo","Фото й оплата",["photo","pay"]],["toship","Відправити",["toship"]],["shipped","Відправлені",["shipped","done"]],["closed","Відмови й закриті",["declined","closed"]],["all","Усі",null]],
artBadgeHtml(r){const[l,c]=this.STG[this.artStage(r)]||[r.status,"g9"];return `<span class="astg ${c}">${l}</span>`},
artErr(m){m=String(m||"");return /DEPOSIT_FIRST/.test(m)?"Спершу позначте передоплату отриманою — без неї роботу не починаємо":/PAY_FIRST/.test(m)?"Спершу позначте оплату отриманою — відправляємо лише після повної оплати":/CARRIER_REQUIRED/.test(m)?"Вкажіть службу доставки":m},
artRefresh(){if($("#artTable"))this.artListFill(this.artLSt);else if($("#artBoard"))this.artBoardFill();else if($("#artList"))this.artReqFill(this.artSt)},
artListPage(st){this.artLSt=st;setTimeout(()=>this.artListFill(st),0);return `<div class="chips" id="artChips"></div><div id="artTable"><p class="muted">Завантаження…</p></div>`},
async artListFill(st){const box=$("#artTable");if(!box)return;this.artLSt=st;
 const{data,error}=await sb.from("art_requests").select("id,no,key,kind,status,name,email,user_id,item,size_w,size_h,faces,quote_price,quote_ready,needed_by,deposit,deposit_paid_at,approved_at,paid_at,carrier,tracking,shipped_at,delivered_at,created_at").eq("kind",this.artK).order("created_at",{ascending:false}).limit(400);
 if(!$("#artTable"))return;if(error){box.innerHTML=`<div class="note">Не вдалося завантажити: ${esc(error.message)}</div>`;return}
 const L=this.artData=data||[],ch=this.ART_CH.find(c=>c[0]===st)||this.ART_CH[0],cnt=c=>c[2]?L.filter(r=>c[2].includes(this.artStage(r))).length:L.length;this.artBadge();
 $("#artChips").innerHTML=this.ART_CH.map(c=>{const n=cnt(c);return `<a class="chip ${c===ch?"on":""}" href="#/admin/${this.artR()}${c[0]==="open"?"":"?status="+c[0]}">${c[1]}${n&&c[0]!=="all"?` <b>${n}</b>`:""}</a>`}).join("");
 const V=ch[2]?L.filter(r=>ch[2].includes(this.artStage(r))):L,t=this.nyToday(),dd=d=>d?new Date(String(d).slice(0,10)+"T12:00:00").toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"}):"";
 if(!V.length){box.innerHTML=`<div class="empty"><b>Тут порожньо</b>${L.length?"Заявок на цьому етапі немає.":"Заявок ще немає."}</div>`;return}
 box.innerHTML=`<div class="tablewrap"><table class="t artt"><thead><tr><th>Статус</th><th>№</th><th>Покупець · що</th><th>Сума</th><th>Оплата</th><th>Готова до</th><th></th></tr></thead><tbody>${V.map(r=>{const due=r.quote_ready||r.needed_by,late=due&&due<t&&["accepted","painting"].includes(r.status);
  return `<tr data-artrow="${r.id}" tabindex="0"><td>${this.artBadgeHtml(r)}</td><td><a class="textlink" href="#/admin/${this.artR()}?id=${r.id}"><b>${esc(r.no)}</b></a><div class="muted small">${dd(r.created_at)}</div></td>
  <td><b>${esc(r.name||"—")}</b>${r.user_id?' <span class="oacc">акаунт</span>':""}<div class="muted small">${r.status==="shipped"||r.status==="delivered"?`${esc(r.carrier||"")}${r.tracking?" · "+esc(r.tracking):""}`:`${r.item?esc(r.item)+" · ":""}${r.size_w&&r.size_h?artSz(r.size_w,r.size_h,r.kind==="weave"):"розмір не вказано"}`}</div></td>
  <td>${r.quote_price!=null?"<b>$"+(+r.quote_price).toFixed(0)+"</b>":'<span class="muted">—</span>'}</td><td class="small">${this.artPayCell(r)}</td>
  <td class="small ${late?"artlate":""}">${due?dd(due)+(late?" · прострочено":""):'<span class="muted">—</span>'}</td><td class="artnext">${this.artNext(r)}</td></tr>`}).join("")}</tbody></table></div>`},
artPayCell(r){const P=+r.quote_price,D=r.deposit!=null?+r.deposit:null;if(r.quote_price==null)return'<span class="muted">—</span>';if(r.paid_at)return'<span class="apok">оплачено ✓</span>';
 if(D==null)return'<span class="muted">не вказано</span>';if(D>=P)return r.deposit_paid_at?'<span class="apok">оплачено ✓</span>':`$${P.toFixed(0)} ${r.status==="new"||r.status==="quoted"?"наперед":'<span class="apwait">очікуємо</span>'}`;
 return r.deposit_paid_at?`<span class="apok">$${D.toFixed(0)} ✓</span>${["finished"].includes(r.status)?` · $${(P-D).toFixed(0)} <span class="apwait">${r.approved_at?"очікуємо":"після погодження"}</span>`:""}`:`$${D.toFixed(0)} ${r.status==="accepted"?'<span class="apwait">очікуємо</span>':"передоплата"}`},
artNext(r){const s=this.artStage(r),b=(a,l,p)=>`<button type="button" class="btn sm ${p?"primary":""}" data-artdo="${a}" data-id="${r.id}">${l}</button>`;
 return {req:b("price","Надіслати ціну",1),quoted:'<span class="muted small">чекаємо відповіді</span>',dep:b("dep","Передоплату отримано",1),ready:b("start","Почати роботу",1),work:b("finish","Готово — надіслати фото",1),
  photo:b("approve","Покупець погодив")+'<div class="muted small">або чекаємо погодження на сайті</div>',pay:b("pay","Оплату отримано",1),toship:b("ship","Відправити",1),shipped:b("deliv","Доставлено")}[s]||""},
/* one action from the list / board (each asks first) */
async artDo(id,a){const r=(this.artData||this.artBData||[]).find(x=>x.id===+id)||(this.artBData||[]).find(x=>x.id===+id);if(!r)return;const go=q=>{location.hash=`#/admin/${this.artR()}?id=${r.id}${q||""}`};
 if(a==="price")return go("&do=price");if(a==="finish")return go("&do=finish");
 if(a==="dep")return this.artPaid(r.id,r.deposit!=null&&+r.deposit>=+r.quote_price?"paidfull":"deppaid");if(a==="pay")return this.artPaid(r.id,"balpaid");
 const upd=async(row,msg)=>{const{error}=await sb.from("art_requests").update(row).eq("id",r.id);if(error)return toast("⚠︎ "+this.artErr(error.message));toast(msg);this.artRefresh()};
 if(a==="start"){if(!(await this.ask({title:`Почати роботу над ${r.no}?`,html:`<p><b>${esc(r.name||"")}</b>${r.item?" · "+esc(r.item):""}</p><p>Покупець побачить «${this.artW()?"Weaving":"Painting"}». Термін «готова до» рахується від сьогодні.</p>`,ok:"Так, почати"})))return;return upd({status:"painting"},`${r.no} → «У роботі»`)}
 if(a==="approve"){if(!(await this.ask({title:`Позначити, що покупець погодив ${r.no}?`,html:"<p>Наприклад, якщо погодив листом або в чаті. Далі — оплата решти й відправлення.</p>",ok:"Так, погодив"})))return;return upd({approved_at:new Date().toISOString()},"Погодження збережено ✓")}
 if(a==="deliv"){if(!(await this.ask({title:`Позначити ${r.no} доставленим?`,html:"<p>Покупець побачить «Delivered».</p>",ok:"Так, доставлено"})))return;return upd({status:"delivered"},`${r.no} доставлено ✓`)}
 if(a==="ship"){const C=this.CARRIERS||["USPS","UPS","FedEx","DHL","Other"];
  const y=await this.ask({title:`Відправити ${r.no}`,html:`<p><b>${esc(r.name||"")}</b> · оплачено ✓</p><div class="form" style="margin-top:10px"><div><label>Служба доставки</label><select class="field" id="arShipC">${C.map(c=>`<option>${c}</option>`).join("")}</select></div><div><label>Трек-номер</label><input class="field" id="arShipT" maxlength="80" placeholder="Номер відправлення"></div><div class="full"><input class="field" id="arShipO" maxlength="60" placeholder="Назва служби (для Other)" hidden></div></div><p class="muted small">Покупець побачить службу й трек із посиланням на сторінці заявки й у кабінеті.</p>`,ok:"Відправлено"});
  const d=$("#askDlg"),c=d.querySelector("#arShipC").value,o=d.querySelector("#arShipO").value.trim(),tr=d.querySelector("#arShipT").value.trim();if(!y)return;
  const carrier=c==="Other"?o||"Local delivery":c;if(c!=="Other"&&!tr)return toast("Вкажіть трек-номер");
  return upd({status:"shipped",carrier,tracking:tr||null},`${r.no} відправлено ✓`)}}
});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-artdo]");if(b){e.preventDefault();Admin.artDo(b.dataset.id,b.dataset.artdo);return}
 const tr=e.target.closest&&e.target.closest("tr[data-artrow]");if(tr&&!e.target.closest("a,button,input,select"))location.hash=`#/admin/${Admin.artR()}?id=${tr.dataset.artrow}`});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("tr[data-artrow]"))location.hash=`#/admin/${Admin.artR()}?id=${e.target.dataset.artrow}`});
document.addEventListener("change",e=>{if(e.target.id==="arShipC"){const o=$("#arShipO");if(o)o.hidden=e.target.value!=="Other"}});
