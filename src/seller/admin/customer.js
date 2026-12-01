/* ===== Seller Central · Картка покупця (#/admin/customer?k=<ключ> або ?u=<id акаунта>) =====
   Key = the one seller_customers() gives: account or order email, or tel:<digits> for guests without email. */
Object.assign(Admin,{
custHref(k){return "#/admin/customer?k="+encodeURIComponent(k||"")},
/* link to the card from an order: account orders by account id, guests by email or phone */
custLinkOf(o){const c=o.customer||{},em=String(c.email||"").trim().toLowerCase(),tel=String(c.phone||"").replace(/\D/g,"");return o.user_id?"#/admin/customer?u="+encodeURIComponent(o.user_id):em?this.custHref(em):tel?this.custHref("tel:"+tel):""},
custPage(q){const k=String(q.get("k")||"").trim().toLowerCase(),u=q.get("u")||"";setTimeout(()=>this.fillCustPage(k,u),0);
 return `<div class="crumbs" style="margin-bottom:8px"><a href="#/admin/customers">← Покупці</a></div><div id="custPage"><p class="muted">Завантаження…</p></div>`},
async fillCustPage(k,u){const seq=this.cpSeq=(this.cpSeq||0)+1,ok=()=>seq===this.cpSeq&&$("#custPage"),rows=p=>Promise.resolve(p).then(r=>r&&!r.error&&Array.isArray(r.data)?r.data:[],()=>[]),like=s=>s.replace(/[\\%_*]/g,"\\$&");
 let uid=u||"",tel=k.startsWith("tel:")?k.slice(4):"";
 if(u||k&&!tel){const{data}=await sb.rpc("seller_customer_ids",u?{p_user:u}:{p_key:k}).then(x=>x,()=>({}));if(data&&data.user_id){uid=data.user_id;k=data.key||k}}
 const[cust,byUid,byMail,byTel]=await Promise.all([rows(sb.rpc("seller_customers")),
  uid?rows(sb.from("orders").select("*").eq("user_id",uid).order("created_at",{ascending:false}).limit(300)):[],
  k&&!tel?rows(sb.from("orders").select("*").is("user_id",null).ilike("customer->>email",like(k)).order("created_at",{ascending:false}).limit(300)):[],
  tel?rows(sb.from("orders").select("*").is("user_id",null).ilike("customer->>phone","%"+tel.split("").join("%")+"%").order("created_at",{ascending:false}).limit(300)):[]]);
 if(!ok())return;
 const C=cust.find(c=>String(c.ckey||"").toLowerCase()===k)||{};
 const telO=byTel.filter(o=>{const c=o.customer||{};return String(c.phone||"").replace(/\D/g,"")===tel&&!String(c.email||"").trim()});
 const seen=new Set(),O=[...byUid,...byMail,...telO].filter(o=>!seen.has(o.id)&&seen.add(o.id)).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at));
 const last=(O[0]||{}).customer||{},mails=[...new Set([C.email,k&&!tel?k:"",...O.map(o=>(o.customer||{}).email)].map(x=>String(x||"").trim().toLowerCase()).filter(Boolean))],ids=O.map(o=>o.id);
 /* the same person: account id, or the key email (other emails from orders are only shown) */
 const own=k&&!tel?k:"",both=async(t,cols,ord)=>{const[a,b]=await Promise.all([uid?rows(sb.from(t).select(cols).eq("user_id",uid).order(ord,{ascending:false}).limit(50)):[],own?rows(sb.from(t).select(cols).ilike("email",like(own)).order(ord,{ascending:false}).limit(50)):[]]);const s=new Set();return[...a,...b].filter(x=>!s.has(x.id)&&s.add(x.id)).sort((x,y)=>Date.parse(y[ord])-Date.parse(x[ord]))};
 const[chats,msgs,art,ret,rev]=await Promise.all([this.canPage("chat")?both("chat_threads","id,name,email,last_preview,last_at,last_customer_at,admin_seen_at,status","last_at"):[],this.canPage("messages")?both("messages","id,name,body,status,created_at","created_at"):[],this.canPage("art")?both("art_requests","id,no,kind,status,quote_price,created_at","created_at"):[],
  ids.length?rows(sb.from("return_requests").select("id,order_id,reason,status,created_at").in("order_id",ids).order("created_at",{ascending:false}).limit(50)):[],uid?rows(sb.from("reviews").select("id,product_id,rating,body,status,created_at").eq("user_id",uid).order("created_at",{ascending:false}).limit(50)):[]]);
 if(!ok())return;const box=$("#custPage");
 if(!O.length&&!C.ckey&&!chats.length&&!msgs.length&&!art.length){box.innerHTML=`<div class="empty"><b>Покупця не знайдено</b>Можливо, його замовлення видалено або змінився email.</div>`;return}
 const live=O.filter(o=>!["cancelled","returned"].includes(o.status)),sum=live.reduce((s,o)=>s+(+o.total||0),0),day=x=>x?new Date(x).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"—";
 const name=C.name||last.name||(chats[0]||msgs[0]||{}).name||mails[0]||"Покупець",phones=[...new Set([C.phone,...O.map(o=>(o.customer||{}).phone)].map(x=>String(x||"").trim()).filter(Boolean))];
 const adr=c=>[c.address,c.city,[c.state,c.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "),addrs=[...new Set([...O.map(o=>adr(o.customer||{})),adr(C)].filter(Boolean))];
 const items={};live.forEach(o=>(o.items||[]).forEach(i=>{const n=this.liveQ(i);if(n){const x=items[i.id||i.name]=items[i.id||i.name]||{n:0,name:i.name};x.n+=n}}));const top=Object.entries(items).sort((a,b)=>b[1].n-a[1].n).slice(0,8);
 const RS={requested:"нова",approved:"схвалено",received:"товар отримано",refunded:"кошти повернено",rejected:"відхилено"},VS={pending:"на модерації",approved:"опубліковано",rejected:"відхилено"},AS={new:"нова",quoted:"ціну надіслано",accepted:"погоджено",painting:"у роботі",finished:"готово",declined:"відмова",closed:"закрито"},MS={new:"нове",read:"прочитане",replied:"відповіли",archived:"архів"};
 const list=(t,L,f)=>L.length?`<section class="panel"><h2>${t} <span class="muted">${L.length}</span></h2><div class="cplist">${L.slice(0,10).map(f).join("")}</div>${L.length>10?`<p class="help">Показано останні 10.</p>`:""}</section>`:"";
 const row=(h,a,b,s)=>`<a class="cprow" href="${esc(h)}"><span><b>${esc(a)}</b>${b?`<small>${esc(b)}</small>`:""}</span><em>${esc(s)}</em></a>`;
 const ono=id=>(O.find(o=>o.id===id)||{}).order_no||"";
 box.innerHTML=`<div class="ahead"><div><h1>${esc(name)}</h1><p class="muted" style="margin:2px 0 0">${uid||C.has_account?"Акаунт"+(C.joined?" з "+day(C.joined):""):"Гість, без акаунта"}${live.length>1?" · постійний покупець":""}</p></div><div class="acts">${mails[0]?`<a class="btn" href="mailto:${esc(mails[0])}">Написати лист</a>`:""}${chats[0]?`<a class="btn" href="#/admin/chat?t=${esc(chats[0].id)}">Відкрити чат</a>`:""}</div></div>
 <div class="stats cpstats"><div class="stat"><b>${live.length}</b><span>замовлень${O.length>live.length?` · ще ${O.length-live.length} скасов./поверн.`:""}</span></div><div class="stat"><b>${money(sum)}</b><span>усього</span></div><div class="stat"><b>${money(live.length?sum/live.length:0)}</b><span>середній чек</span></div><div class="stat"><b>${O[0]?day(O[0].created_at):"—"}</b><span>останнє замовлення</span></div></div>
 <div class="cpgrid"><div>${O.length?`<section class="panel"><h2>Замовлення <span class="muted">${O.length}</span></h2><div class="cplist">${O.slice(0,30).map(o=>`<a class="cprow" href="#/admin/order/${o.id}"><span><b>${esc(o.order_no)}</b><small>${day(o.created_at)} · ${esc((o.items||[]).map(i=>i.name+" × "+(this.liveQ(i)||+i.qty||0)).join(", ").slice(0,90))}</small></span><em>${this.statusBadge(o)} <b>${money(o.total)}</b></em></a>`).join("")}</div>${O.length>30?`<p class="help">Показано останні 30.</p>`:""}</section>`:`<section class="panel"><h2>Замовлення</h2><p class="muted" style="margin:0">Замовлень ще немає.</p></section>`}
 ${list("Повернення",ret,r=>row("#/admin/returns?status=all",ono(r.order_id)||"Повернення",this.RR[r.reason]||r.reason||"",(RS[r.status]||r.status)+" · "+day(r.created_at)))}
 ${list("Заявки на картини й ткацтво",art,r=>row(`#/admin/${r.kind==="weave"?"weave":"art"}?status=all`,r.no||"Заявка",r.quote_price?money(r.quote_price):"",(AS[r.status]||r.status)+" · "+day(r.created_at)))}
 ${list("Відгуки",rev,r=>row("#/admin/reviews?status="+r.status,"★".repeat(+r.rating||0)+" "+((prod(r.product_id)||{}).name||""),String(r.body||"").slice(0,90),(VS[r.status]||r.status)+" · "+day(r.created_at)))}</div>
 <div><section class="panel"><h2>Контакти</h2><dl class="cpdl">${mails.map((m,i)=>`<dt>${i?"Інший email":"Email"}</dt><dd>${esc(m)} <button type="button" class="linkbtn" data-act="a:ocopy" data-text="${esc(m)}">копіювати</button></dd>`).join("")}${phones.map(p=>`<dt>Телефон</dt><dd><a href="tel:${esc(p.replace(/[^+\d]/g,""))}">${esc(p)}</a></dd>`).join("")}${addrs.slice(0,4).map((a,i)=>`<dt>${i?"Інша адреса":"Адреса"}</dt><dd>${esc(a)}</dd>`).join("")}</dl>${!mails.length&&!phones.length&&!addrs.length?`<p class="muted" style="margin:0">Контактів немає.</p>`:""}</section>
 ${top.length?`<section class="panel"><h2>Що купує</h2><div class="cplist">${top.map(([id,x])=>{const p=prod(id);return `${p?`<a class="cprow" href="#/admin/product/${esc(p.id)}">`:`<div class="cprow">`}<span>${esc(x.name)}</span><em>${x.n} шт.</em>${p?"</a>":"</div>"}`}).join("")}</div></section>`:""}
 ${list("Чати",chats,t=>row("#/admin/chat?t="+t.id,t.last_preview||"Розмова","",(this.chatUnread(t)?"без відповіді · ":"")+day(t.last_at)))}
 ${list("Повідомлення з форми",msgs,m=>row("#/admin/messages?t="+m.id,String(m.body||"").slice(0,80),"",(MS[m.status]||m.status)+" · "+day(m.created_at)))}</div></div>`}
});
