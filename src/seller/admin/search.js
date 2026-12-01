/* ===== Seller Central · Пошук по всій панелі (рядок у шапці; «/» або Cmd/Ctrl+K) =====
   Orders, requests, chats and messages are searched in the database; products, suppliers, customers and menu — in what is already loaded.
   Only sections the role can open are searched. */
Object.assign(Admin,{
gsSeq:0,gsT:null,gsCust:null,
gsHtml(){return `<div class="gs" id="gs" role="search"><label class="gsf">${aIcon("search")}<input id="gsIn" type="search" placeholder="Пошук: замовлення, покупець, трек, товар…" aria-label="Пошук по всій панелі" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="gsList" aria-autocomplete="list"><kbd>/</kbd></label><div class="gsl" id="gsList" role="listbox" aria-label="Результати" hidden></div></div>`},
gsClose(){const l=$("#gsList");if(l){l.hidden=true;l.innerHTML=""}const i=$("#gsIn");if(i)i.setAttribute("aria-expanded","false");this.gsSeq++},
gsTerm(){return String(($("#gsIn")||{}).value||"").trim().slice(0,80)},
/* [section, page needed, promise of rows → {t: title, s: subtitle, h: link}] */
gsSources(term){const q=term.replace(/[%,()*"\\]/g," ").replace(/\s+/g," ").trim(),w=`*${q}*`,dig=q.replace(/\D/g,""),L=q.toLowerCase(),has=(...a)=>a.some(x=>String(x||"").toLowerCase().includes(L)),d=x=>x?this.dFmt(x):"",rows=p=>p.then(r=>r.error?[]:r.data||[],()=>[]);
 const G=[];if(!q)return G;
 G.push(["Замовлення","orders",async()=>{const cols="id,order_no,status,total,created_at,customer,shipments",ph=dig.length>=4&&dig.length>=q.length-6?[`customer->>phone.ilike.*${dig.split("").join("*")}*`]:[];
  const[a,b]=await Promise.all([rows(sb.from("orders").select(cols).or([`order_no.ilike.${w}`,`customer->>name.ilike.${w}`,`customer->>email.ilike.${w}`,`tracking_number.ilike.${w}`,...ph].join(",")).order("created_at",{ascending:false}).limit(6)),
   /^[A-Za-z0-9-]{6,}$/.test(q)?rows(sb.from("orders").select(cols).contains("shipments",JSON.stringify([{tracking:q}])).limit(3)):[]]);
  return[...a,...b.filter(x=>!a.some(y=>y.id===x.id))].slice(0,7).map(o=>({t:o.order_no,s:[(o.customer||{}).name,this.ST[o.status]||o.status,money(o.total),d(o.created_at)].filter(Boolean).join(" · "),h:"#/admin/order/"+o.id}))}]);
 G.push(["Покупці","customers",async()=>{if(!this.gsCust||Date.now()-this.gsCust.at>120000){const r=await rows(sb.rpc("seller_customers"));this.gsCust={at:Date.now(),d:r}}
  return this.gsCust.d.filter(c=>has(c.name,c.email,c.city,c.address)||dig.length>=4&&dig.length>=q.length-6&&String(c.phone||"").replace(/\D/g,"").includes(dig)).slice(0,5).map(c=>({t:c.name||c.email||c.phone||"—",s:[c.email,c.phone,+c.orders_count?c.orders_count+" замовл. · "+money(c.spent):""].filter(Boolean).join(" · "),h:this.custHref(c.ckey)}))}]);
 G.push(["Товари","products",async()=>(S.products||[]).filter(p=>has(p.name,p.sku,p.brand,p.supplierSku)).slice(0,6).map(p=>({t:p.name,s:[p.sku,money(p.price),p.active?"залишок "+p.stock:"приховано"].filter(Boolean).join(" · "),h:"#/admin/product/"+p.id}))]);
 G.push(["Заявки на картини й ткацтво","art",async()=>(await rows(sb.from("art_requests").select("id,no,kind,name,email,status,created_at").or([`no.ilike.${w}`,`name.ilike.${w}`,`email.ilike.${w}`].join(",")).order("id",{ascending:false}).limit(5))).map(r=>({t:r.no||"Заявка",s:[r.name,r.kind==="weave"?"ткацтво":"картина",d(r.created_at)].filter(Boolean).join(" · "),h:`#/admin/${r.kind==="weave"?"weave":"art"}?status=all`}))]);
 G.push(["Чати","chat",async()=>(await rows(sb.from("chat_threads").select("id,name,email,last_preview,last_at").or([`name.ilike.${w}`,`email.ilike.${w}`,`last_preview.ilike.${w}`].join(",")).order("last_at",{ascending:false}).limit(4))).map(r=>({t:r.name||r.email||"Відвідувач",s:[String(r.last_preview||"").slice(0,60),d(r.last_at)].filter(Boolean).join(" · "),h:"#/admin/chat?t="+r.id}))]);
 G.push(["Повідомлення","messages",async()=>(await rows(sb.from("messages").select("id,name,email,body,created_at").or([`name.ilike.${w}`,`email.ilike.${w}`,`body.ilike.${w}`,`order_no.ilike.${w}`].join(",")).order("id",{ascending:false}).limit(4))).map(r=>({t:r.name||r.email||"—",s:[String(r.body||"").slice(0,60),d(r.created_at)].filter(Boolean).join(" · "),h:"#/admin/messages?t="+r.id}))]);
 G.push(["Постачальники","suppliers",async()=>(S.suppliers||[]).filter(s=>has(s.name,s.email,s.contact_name)).slice(0,4).map(s=>({t:s.name,s:[s.contact_name,s.email].filter(Boolean).join(" · "),h:"#/admin/supplier/"+s.id}))]);
 G.push(["Розділи","",async()=>[...document.querySelectorAll("#adminNav a[href^='#/admin']")].filter(a=>has((a.querySelector("span")||a).textContent)).slice(0,4).map(a=>({t:(a.querySelector("span")||a).textContent,s:"",h:a.getAttribute("href")}))]);
 return G.filter(([,p])=>!p||this.canPage(p))},
async gsRun(){const term=this.gsTerm(),l=$("#gsList");if(!l)return;if(term.length<2)return this.gsClose();const seq=++this.gsSeq;
 l.hidden=false;$("#gsIn").setAttribute("aria-expanded","true");if(!l.innerHTML)l.innerHTML=`<p class="gse">Шукаю…</p>`;
 const G=this.gsSources(term),R=await Promise.all(G.map(g=>g[2]().catch(()=>[])));if(seq!==this.gsSeq||!$("#gsList"))return;
 const out=G.map((g,i)=>[g[0],R[i]]).filter(x=>x[1].length);
 l.innerHTML=out.length?out.map(([n,L])=>`<div class="gsg" role="group" aria-label="${esc(n)}"><div class="gsh">${esc(n)}</div>${L.map(x=>`<a class="gso" role="option" href="${esc(x.h)}" tabindex="-1"><b>${esc(x.t)}</b>${x.s?`<span>${esc(x.s)}</span>`:""}</a>`).join("")}</div>`).join(""):`<p class="gse">Нічого не знайдено за «${esc(term)}»</p>`;
 const f=l.querySelector(".gso");if(f)f.classList.add("on")},
gsMove(k){const L=[...document.querySelectorAll("#gsList .gso")];if(!L.length)return;let i=L.findIndex(x=>x.classList.contains("on"));if(i>=0)L[i].classList.remove("on");i=(i+k+L.length)%L.length;L[i].classList.add("on");L[i].scrollIntoView({block:"nearest"})}
});
document.addEventListener("input",e=>{if(e.target.id!=="gsIn")return;clearTimeout(Admin.gsT);Admin.gsT=setTimeout(()=>Admin.gsRun(),250)});
document.addEventListener("focusin",e=>{if(e.target.id==="gsIn"&&Admin.gsTerm().length>1&&$("#gsList").hidden)Admin.gsRun()});
document.addEventListener("click",e=>{const o=e.target.closest(".gso");if(o){const i=$("#gsIn");if(i){i.value="";i.blur()}setTimeout(()=>Admin.gsClose(),0);return}if(!e.target.closest("#gs"))Admin.gsClose()});
document.addEventListener("keydown",e=>{const t=e.target;
 if((e.key==="k"||e.key==="K")&&(e.metaKey||e.ctrlKey)||e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!t.matches("input,textarea,select,[contenteditable]")){const i=$("#gsIn");if(!i||document.querySelector("dialog[open]"))return;e.preventDefault();i.focus();i.select();return}
 if(t.id!=="gsIn")return;
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();Admin.gsMove(e.key==="ArrowDown"?1:-1)}
 else if(e.key==="Enter"){e.preventDefault();const o=document.querySelector("#gsList .gso.on");if(o)o.click();else{clearTimeout(Admin.gsT);Admin.gsRun()}}
 else if(e.key==="Escape"){if($("#gsList").hidden)t.blur();Admin.gsClose()}
 else if(e.key==="Tab")Admin.gsClose()});
window.addEventListener("hashchange",()=>Admin.gsClose());
