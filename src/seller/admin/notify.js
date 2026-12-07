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
 {k:"returns",page:"returns",q:()=>sb.from("return_requests").select("id").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:()=>"Нова заявка на повернення",h:()=>"#/admin/returns?status=requested"},
 {k:"reviews",page:"reviews",q:()=>sb.from("reviews").select("id,name,rating").eq("status","pending").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>`Новий відгук · ${r.name||""} · ${r.rating} з 5`,h:()=>"#/admin/reviews"},
 {k:"art",page:"art",q:()=>sb.from("art_requests").select("id,no,kind,name").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>`Нова заявка ${r.no||""} · ${r.name||""}`,h:r=>r.kind==="weave"?"#/admin/weave":"#/admin/art"},
 {k:"feed",page:"updates",q:()=>sb.from("seller_notifications").select("id,kind,title,link").in("kind",["art","action"]).not("title","ilike","%Нова заявка%").order("id",{ascending:false}).limit(10),v:r=>+r.id,tx:r=>r.title,h:r=>r.link||"#/admin/updates"}
].filter(s=>this.canPage(s.page))},
async ntCheck(){if(this.ntBusy||!sb||Seller.state!=="ready")return;this.ntBusy=true;this.updBadge();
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
ntBell(){const on=Beep.on();return `<div class="ntw"><button type="button" class="btn sm ntb" data-nt="menu" aria-haspopup="true" aria-expanded="false" title="Сповіщення" aria-label="Сповіщення: звук ${on?"увімкнено":"вимкнено"}">${aIcon(on?"bell":"belloff")}<span class="ntcount" data-updn hidden></span></button><div class="ntm" id="ntMenu" hidden></div></div>`},
ntMenu(){setTimeout(()=>this.ntListFill(),0);return `<div class="ntlist" id="ntList"><p class="muted small">Завантаження…</p></div><div class="ntfoot"><a class="ntall" href="#/admin/updates">Усі сповіщення${this.updN?` <b>${this.updN} нових</b>`:""} →</a><a class="ntset" href="#/admin/settings/notifications" title="Звук і спливаючі повідомлення">Налаштування</a></div>`},
/* sound & pop-ups for this browser — on Налаштування → Сповіщення */
ntPrefs(){const p="Notification"in window?Notification.permission:"none";return `<label class="ntr"><input type="checkbox" data-nt="on" ${Beep.on()?"checked":""}> Звук нових подій</label>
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
  let p="denied";try{p=await Notification.requestPermission()}catch(x){}LS.set("ntPush",p==="granted");if(p!=="granted"){const w=$(".ntpage");if(w)w.innerHTML=Admin.ntPrefs()}}});

/* ===== Seller Central · Сповіщення: saved feed (seller_notifications), written by the database ===== */
Object.assign(Admin,{updN:0,
UPD_IC:{order:"orders",action:"returns",art:"art",return:"returns",message:"mail",review:"star"},
async updBadge(){if(!sb||!this.canPage("updates"))return;try{const[{count,error},A]=await Promise.all([sb.from("seller_notifications").select("id",{count:"exact",head:true}).is("read_at",null),this.canPage("art")&&this.artNeed?this.artNeed():Promise.resolve([])]);if(error)return;this.updN=count||0;this.actN=(A||[]).length}catch(e){return}
 document.querySelectorAll("#adminNav [data-updn]").forEach(x=>{x.hidden=!this.updN;x.textContent=this.updN>99?"99+":this.updN});
 const t=this.updN+this.actN;document.querySelectorAll(".ntb [data-updn]").forEach(x=>{x.hidden=!t;x.textContent=t>99?"99+":t;x.classList.toggle("act",!!this.actN)});
 const b=document.querySelector(".ntb");if(b)b.title=[this.actN?`Потрібна ваша дія: ${this.actN}`:"",this.updN?`Непрочитаних сповіщень: ${this.updN}`:""].filter(Boolean).join(" · ")||"Сповіщення"},
/* bell menu: what's waiting for you (custom art actions) + unread notifications */
async ntListFill(){const box=$("#ntList");if(!box)return;this.updBadge();const[A,N]=await Promise.all([this.canPage("art")&&this.artNeed?this.artNeed():Promise.resolve([]),sb.from("seller_notifications").select("id,kind,title,body,link,created_at").is("read_at",null).order("id",{ascending:false}).limit(8)]);if(!$("#ntList"))return;
 const act=(A||[]).map(r=>`<a class="ntit act" href="#/admin/art?id=${r.id}"><b>${esc(r.no)}</b><span>${esc(this.ART_NEED[r.stg])}</span></a>`).join(""),L=(N&&N.data)||[];
 box.innerHTML=(act?`<div class="ntsec">Потрібна ваша дія</div>${act}`:"")+(L.length?`<div class="ntsec">Непрочитані сповіщення</div>${L.map(x=>`<a class="ntit" href="${esc(x.link||"#/admin/updates")}" data-updid="${x.id}"><b>${esc(x.title)}</b>${x.body?`<span>${esc(x.body)}</span>`:""}<em>${this.ago(x.created_at)}</em></a>`).join("")}`:"")||`<p class="muted small" style="margin:2px 4px 6px">✓ Нічого не чекає вашої уваги</p>`;
 box.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{this.ntToggle(false);if(a.dataset.updid)sb.rpc("seller_notif_read",{p_id:+a.dataset.updid}).then(()=>this.updBadge())}))},
updatesPage(q){setTimeout(()=>this.fillUpdates(q),0);return `<div class="ahead"><h1>Сповіщення</h1><div class="updacts"><a class="btn sm ${q.get("f")?"":"primary"}" href="#/admin/updates">Усі</a><a class="btn sm ${q.get("f")==="new"?"primary":""}" href="#/admin/updates?f=new">Непрочитані</a><button type="button" class="btn sm" data-act="a:updall">Позначити всі прочитаними</button></div></div>
 <p class="help" style="margin-top:-6px">Дії покупців і нові події магазину: замовлення, скасування, повернення, повідомлення, відгуки, авторські роботи (погодження ціни, погодження готової роботи, адреса доставки). Працює навіть без Telegram.</p><div id="updBox" class="panel"><p class="muted">Завантаження…</p></div>`},
async fillUpdates(q){const box=$("#updBox");if(!box)return;q=q||new URLSearchParams();const PG=30,nw=q.get("f")==="new";let page=Math.max(1,parseInt(q.get("page"))||1);
 let qq=sb.from("seller_notifications").select("id,kind,title,body,link,created_at,read_at",{count:"exact"}).order("id",{ascending:false}).range((page-1)*PG,page*PG-1);if(nw)qq=qq.is("read_at",null);
 const{data,error,count}=await qq;if(!$("#updBox"))return;if(error){box.innerHTML=`<div class="note">⚠︎ ${esc(error.message)}</div>`;return}
 const pages=Math.max(1,Math.ceil((count||0)/PG)),ul=n=>"#/admin/updates?"+new URLSearchParams({...(nw?{f:"new"}:{}),...(n>1?{page:n}:{})}).toString();
 const pager=pages>1?`<div class="updpager"><a class="btn sm" ${page>1?`href="${ul(page-1)}"`:'aria-disabled="true"'}>← Новіші</a><span class="muted small">Сторінка ${page} з ${pages} · ${count} сповіщень</span><a class="btn sm" ${page<pages?`href="${ul(page+1)}"`:'aria-disabled="true"'}>Старіші →</a></div>`:"";
 const L=data||[],day=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),tm=t=>new Date(t).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"});let last="";
 box.innerHTML=L.length?L.map(x=>{const d=day(x.created_at),h=d!==last?`<div class="upday">${d===day(Date.now())?"Сьогодні":d}</div>`:"";last=d;
  return h+`<a class="upd ${x.read_at?"":"new"}" href="${esc(x.link||"#/admin/updates")}" data-updid="${x.id}"><span class="updic k-${esc(x.kind)}">${aIcon(this.UPD_IC[x.kind]||"bell")}</span><span class="updtx"><b>${esc(x.title)}</b>${x.body?`<span>${esc(x.body)}</span>`:""}</span><small>${tm(x.created_at)}</small></a>`}).join("")+pager:`<div class="empty" style="border:0">Поки що нічого. Тут з'являтимуться нові замовлення, повідомлення та дії покупців.</div>`}});
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-updid]");if(!a||!a.classList.contains("new"))return;a.classList.remove("new");sb.rpc("seller_notif_read",{p_id:+a.dataset.updid}).then(()=>Admin.updBadge())});
window.addEventListener("hashchange",()=>{clearTimeout(Admin.ubT);Admin.ubT=setTimeout(()=>{if(sb&&Seller.state==="ready")Admin.updBadge()},1200)});
