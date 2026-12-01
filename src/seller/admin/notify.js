/* ===== Seller Central · Сповіщення: звук, лічильник у назві вкладки, спливаючі повідомлення браузера =====
   Every 30 s (also while the tab is in the background) the newest rows are compared with what was already seen.
   The first check after sign-in only remembers the state, so old events never ring. */
Object.assign(Admin,{
nt:null,ntT:null,ntBusy:false,
ntStart(){if(this.ntT)return;this.nt=null;this.ntT=setInterval(()=>this.ntCheck(),30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)this.ntCheck()});this.ntCheck()},
ntStop(){this.nt=null;this.gsCust=null;this.custData=[];TabCount.set(0)},
/* sources: page it needs, query, how to read rows, sound */
ntSrc(){const t=a=>Date.parse(a)||0;return[
 {k:"orders",page:"orders",q:()=>sb.from("orders").select("id,order_no,total,customer").order("id",{ascending:false}).limit(10),v:r=>+r.id,snd:"order",tx:r=>`Нове замовлення ${r.order_no} · ${money(r.total)}`,h:r=>"#/admin/order/"+r.id},
 {k:"chat",page:"chat",q:()=>sb.from("chat_threads").select("id,name,email,last_preview,last_customer_at").not("last_customer_at","is",null).order("last_customer_at",{ascending:false}).limit(15),v:r=>t(r.last_customer_at),tx:r=>`Чат · ${r.name||r.email||"Відвідувач"}: ${String(r.last_preview||"повідомлення").slice(0,80)}`,h:r=>"#/admin/chat?t="+r.id},
 {k:"messages",page:"messages",q:()=>sb.from("messages").select("id,name,body").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>`Повідомлення · ${r.name||""}: ${String(r.body||"").slice(0,80)}`,h:r=>"#/admin/messages?t="+r.id},
 {k:"returns",page:"returns",q:()=>sb.from("return_requests").select("id").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:()=>"Нова заявка на повернення",h:()=>"#/admin/returns"},
 {k:"reviews",page:"reviews",q:()=>sb.from("reviews").select("id,name,rating").eq("status","pending").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>`Новий відгук · ${r.name||""} · ${r.rating} з 5`,h:()=>"#/admin/reviews"},
 {k:"art",page:"art",q:()=>sb.from("art_requests").select("id,no,kind,name").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>`Нова заявка ${r.no||""} · ${r.name||""}`,h:r=>r.kind==="weave"?"#/admin/weave":"#/admin/art"},
 {k:"artok",page:"art",q:()=>sb.from("art_requests").select("id,no,kind,status,answered_at").eq("status","accepted").not("answered_at","is",null).order("answered_at",{ascending:false}).limit(10),v:r=>t(r.answered_at),tx:r=>`Покупець погодився з ціною · ${r.no||""}`,h:r=>r.kind==="weave"?"#/admin/weave":"#/admin/art"}
].filter(s=>this.canPage(s.page))},
async ntCheck(){if(this.ntBusy||!sb||Seller.state!=="ready")return;this.ntBusy=true;
 try{const L=this.ntSrc(),R=await Promise.all(L.map(s=>s.q().then(x=>x,()=>({error:1}))));if(Seller.state!=="ready")return;
  const first=!this.nt,base=this.nt||(this.nt={}),ev=[];
  L.forEach((s,i)=>{const r=R[i];if(!r||r.error||!Array.isArray(r.data))return;const mx=r.data.reduce((m,x)=>Math.max(m,s.v(x)),0);
   if(first||base[s.k]===undefined){base[s.k]=mx;return}
   r.data.filter(x=>s.v(x)>base[s.k]).reverse().forEach(x=>ev.push({s,x,key:s.k+":"+x.id+":"+s.v(x)}));base[s.k]=Math.max(base[s.k],mx)});
  if(ev.length)this.ntShow(ev)}
 finally{this.ntBusy=false}},
ntShow(ev){const order=ev.find(e=>e.s.snd==="order"),last=order||ev[ev.length-1],text=last.s.tx(last.x),href=last.s.h(last.x),more=ev.length>1?` · ще ${ev.length-1}`:"";
 /* several open tabs of the panel: only one of them rings */
 const done=LS.get("ntDone",[]),fresh=ev.filter(e=>!done.includes(e.key));LS.set("ntDone",done.concat(fresh.map(e=>e.key)).slice(-60));
 if(fresh.length){Beep.play(order?"order":"msg");
  if(document.hidden&&LS.get("ntPush",false)&&"Notification"in window&&Notification.permission==="granted")try{const n=new Notification("CozyHouseVibe",{body:text+more,tag:"chv-seller",renotify:true,silent:true});n.onclick=()=>{window.focus();location.hash=href;n.close()}}catch(e){}}
 if(document.hidden)TabCount.add(ev.length);
 toast(text+more,` <a href="${href}">Відкрити</a>`);this.msgBadge();
 if(order&&$("#ordList")&&!(document.activeElement&&document.activeElement.matches("input,textarea,select")))this.fillOrders()},
/* bell in the header */
ntBell(){const on=Beep.on();return `<div class="ntw"><button type="button" class="btn sm ntb" data-nt="menu" aria-haspopup="true" aria-expanded="false" title="Сповіщення" aria-label="Сповіщення: звук ${on?"увімкнено":"вимкнено"}">${aIcon(on?"bell":"belloff")}</button><div class="ntm" id="ntMenu" hidden></div></div>`},
ntMenu(){const p="Notification"in window?Notification.permission:"none";return `<label class="ntr"><input type="checkbox" data-nt="on" ${Beep.on()?"checked":""}> Звук нових подій</label>
 <label class="ntr ntv">Гучність <input type="range" min="10" max="100" step="5" value="${Math.round(Beep.vol()*100)}" data-nt="vol" aria-label="Гучність"></label>
 <div class="ntt"><button type="button" class="btn sm" data-nt="t1">Замовлення</button><button type="button" class="btn sm" data-nt="t2">Повідомлення</button></div>
 ${p==="none"?"":p==="denied"?`<p class="help">Спливаючі повідомлення заборонено в налаштуваннях браузера для цього сайту.</p>`:`<label class="ntr"><input type="checkbox" data-nt="push" ${LS.get("ntPush",false)&&p==="granted"?"checked":""}> Спливаючі, коли вкладка не на екрані</label>`}
 <p class="help">Звук працює, поки панель відкрита. Після ${IDLE_MIN} хв без дій панель виходить сама — тоді лишається Telegram.</p>`},
ntRedraw(){const b=document.querySelector(".ntb");if(b){b.innerHTML=aIcon(Beep.on()?"bell":"belloff");b.setAttribute("aria-label","Сповіщення: звук "+(Beep.on()?"увімкнено":"вимкнено"))}},
ntToggle(v){const m=$("#ntMenu"),b=document.querySelector(".ntb");if(!m)return;m.hidden=v===undefined?!m.hidden:!v;b.setAttribute("aria-expanded",String(!m.hidden));if(!m.hidden)m.innerHTML=this.ntMenu()}
});
document.addEventListener("click",e=>{const el=e.target.closest("[data-nt]"),k=el&&el.dataset.nt;
 if(k==="menu")return Admin.ntToggle();if(k==="t1")return Beep.play("order",true);if(k==="t2")return Beep.play("msg",true);
 if(!e.target.closest(".ntw"))Admin.ntToggle(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#ntMenu")&&!$("#ntMenu").hidden){Admin.ntToggle(false);document.querySelector(".ntb").focus()}});
document.addEventListener("change",async e=>{const k=e.target.dataset&&e.target.dataset.nt;if(!k)return;
 if(k==="on"){LS.set("sndOn",e.target.checked);Admin.ntRedraw();if(e.target.checked)Beep.play("msg",true)}
 else if(k==="vol"){LS.set("sndVol",+e.target.value/100);Beep.play("msg",true)}
 else if(k==="push"){const el=e.target;if(!el.checked){LS.set("ntPush",false);return}
  let p="denied";try{p=await Notification.requestPermission()}catch(x){}LS.set("ntPush",p==="granted");if(p!=="granted")Admin.ntToggle(true)}});
