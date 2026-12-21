/* ===== Seller Central · Аналітика → Товари =====
   Що продається краще і що дозамовити. Дані — public.product_sales_report(from, to) за обраний період і попередній такий самий.
   ABC: A — товари, що дають перші 80% виручки, B — наступні 15%, C — решта.
   Прогноз залишку: середні продажі за день у періоді → на скільки днів вистачить поточного залишку (з урахуванням терміну постачання).
   Маржа й прибуток — лише власнику (закупівельна ціна з картки товару). */
Object.assign(Admin,{
pa:{sort:"revenue",cat:"",q:"",page:1},PA_PERS:[25,50,100,250],
paPer(){const v=+LS.get("paPer",25);return this.PA_PERS.includes(v)?v:25},
async fillProdAn(){const R=this.dRange(),box=$("#paBox");if(!box)return;
 const rep=(a,b)=>sb.rpc("product_sales_report",{p_from:a.toISOString(),p_to:b.toISOString()});
 const[a,b]=await Promise.all([rep(R.from,R.to),rep(R.prevFrom,new Date(+R.from-1))]);
 if(!$("#paBox"))return;if(a.error)return box.innerHTML=`<div class="note">Не вдалося завантажити: ${esc(a.error.message)}</div>`;
 this.paData={R,cur:(a.data||{}).items||[],prev:b.error?null:((b.data||{}).items||[])};this.paDraw()},
prodAn(){setTimeout(()=>this.fillProdAn(),0);const R=this.dRange();
 return this.anHead(R,"products","Аналітика")+`<p class="help" style="margin:-4px 0 14px">Що продається найкраще, що росте чи падає і що пора дозамовити. Скасовані замовлення не враховуються; повернення показані окремо. Порівняння — з попереднім таким самим періодом.</p>
 <div id="paBox"><div class="dbcard"><p class="muted small" style="padding:16px">Завантаження…</p></div></div>`},
/* rows for every product with sales or views in the period + every active product (to show what doesn't sell) */
paRows(){const{R,cur,prev}=this.paData,P=new Map((prev||[]).map(x=>[x.id,x])),own=this.isOwner(),days=R.days;
 const ids=new Set([...cur.map(x=>x.id),...S.products.filter(p=>p.active).map(p=>p.id)]),C=new Map(cur.map(x=>[x.id,x]));
 const rows=[...ids].map(id=>{const x=C.get(id)||{id,units:0,revenue:0,orders:0,returned:0,views:0,carts:0},p=prod(id),pv=P.get(id),u=+x.units||0,rev=+x.revenue||0;
  const rate=u/days,stock=p?Math.max(0,+p.stock||0):null,daysLeft=rate>0&&stock!=null?Math.floor(stock/rate):null,lead=p&&(+p.leadMax||0)||0;
  const cost=p&&p.cost!=null&&p.cost!==""?+p.cost:null,profit=own&&cost!=null&&u?Math.round((rev-cost*u)*100)/100:null;
  const pu=pv?+pv.units||0:prev?0:null,growth=pu==null?null:pu===0?(u>0?Infinity:0):(u-pu)/pu;
  return{id,p,name:p?p.name:x.name||id,cat:p?p.cat:"",active:p?p.active!==false:false,units:u,revenue:rev,orders:+x.orders||0,returned:+x.returned||0,views:+x.views||0,carts:+x.carts||0,
   prevUnits:pu,growth,rate,stock,daysLeft,lead,cost,profit,margin:own&&cost!=null&&p&&p.price?(p.price-cost)/p.price:null,last:x.last_at}});
 const tot=rows.reduce((t,r)=>t+r.revenue,0);let acc=0;
 rows.sort((a,b)=>b.revenue-a.revenue).forEach(r=>{r.share=tot?r.revenue/tot:0;acc+=r.revenue;r.abc=r.revenue<=0?"":acc-r.revenue<tot*0.8?"A":acc-r.revenue<tot*0.95?"B":"C"});
 rows.forEach(r=>r.tip=this.paTip(r));return{rows,tot}},
/* the one-line advice for planning */
paTip(r){const L=r.lead+7;
 if(r.p&&!r.active)return["","Вимкнений товар"];
 if(r.units>0&&r.stock===0)return["bad","Немає в наявності — дозамовити"];
 if(r.daysLeft!=null&&r.daysLeft<=L)return["w",`Закінчиться за ~${r.daysLeft} дн. — дозамовити`];
 if(r.returned>=2&&r.units&&r.returned/r.units>=0.2)return["bad","Багато повернень — перевірте якість/опис"];
 if(r.growth!=null&&r.units>=3&&r.growth>=0.3)return["ok",r.growth===Infinity?"Новий хіт ↑":"Росте ↑"];
 if(r.growth!=null&&r.prevUnits>=3&&r.growth<=-0.3)return["w","Падає ↓"];
 if(r.views>=15&&r.units===0)return["w","Дивляться, але не купують — ціна/фото?"];
 if(r.units===0&&r.views===0)return["","Не продається"];
 if(r.abc==="A")return["ok","Основний товар"];
 return["",""]},
paFiltered(){const{rows}=this.paRows(),{sort,cat,q}=this.pa,ql=q.trim().toLowerCase();
 let R=rows.filter(r=>(!cat||r.cat===cat||(catOf(r.cat)||{}).parent===cat)&&(!ql||r.name.toLowerCase().includes(ql)||(r.p&&(r.p.sku||"").toLowerCase().includes(ql))));
 const k={revenue:r=>r.revenue,units:r=>r.units,growth:r=>r.growth==null?-1e9:r.growth===Infinity?1e9:r.growth,conv:r=>r.views&&r.views>=r.orders?r.orders/r.views:-1,days:r=>r.daysLeft==null?1e9:r.daysLeft,profit:r=>r.profit==null?-1e9:r.profit,returns:r=>r.units?r.returned/r.units:-1,fall:r=>r.growth==null||r.prevUnits==null?1e9:r.growth===Infinity?1e9:r.growth,units_asc:r=>r.active?r.units*1e6-r.views:1e12}[sort]||(r=>r.revenue);
 R.sort((a,b)=>sort==="days"||sort==="fall"||sort==="units_asc"?k(a)-k(b):k(b)-k(a));return R},
paDraw(){const box=$("#paBox");if(!box||!this.paData)return;const{rows,tot}=this.paRows(),{R,prev}=this.paData,own=this.isOwner(),cur=this.pa;
 const U=rows.reduce((t,r)=>t+r.units,0),RET=rows.reduce((t,r)=>t+r.returned,0),sold=rows.filter(r=>r.units>0).length,act=S.products.filter(p=>p.active).length;
 const pU=prev?prev.reduce((t,x)=>t+(+x.units||0),0):null,pRev=prev?prev.reduce((t,x)=>t+(+x.revenue||0),0):null,PR=rows.reduce((t,r)=>t+(r.profit||0),0),hasCost=rows.some(r=>r.profit!=null);
 const dl=(a,b)=>b==null||!b?"":`<small class="${a>=b?"up":"down"}">${a>=b?"▲":"▼"} ${Math.abs(Math.round((a-b)/b*100))}%</small>`;
 const reorder=rows.filter(r=>r.tip[1].includes("дозамовити")),grow=rows.filter(r=>r.tip[1].startsWith("Росте")||r.tip[1].startsWith("Новий")),fall=rows.filter(r=>r.tip[1]==="Падає ↓"),dead=rows.filter(r=>r.active&&r.units===0);
 const L=this.paFiltered(),per=this.paPer(),n=L.length,pages=Math.max(1,Math.ceil(n/per)),pg=Math.min(Math.max(1,cur.page||1),pages);cur.page=pg;const shown=L.slice((pg-1)*per,pg*per);
 const pbtn=(to,l,dis)=>dis?`<span class="btn sm" aria-disabled="true">${l}</span>`:`<button type="button" class="btn sm" data-papg="${to}">${l}</button>`,
  nums=Array.from({length:pages},(_,i)=>i+1).filter(x=>pages<=7||x===1||x===pages||Math.abs(x-pg)<=1).map((x,i,a)=>(i&&x-a[i-1]>1?'<span class="muted">…</span>':"")+(x===pg?`<b aria-current="page">${x}</b>`:`<a href="#" data-papg="${x}" aria-label="Сторінка ${x}">${x}</a>`)).join(""),
  pager=n>this.PA_PERS[0]?`<nav class="opager anpager" aria-label="Сторінки таблиці товарів"><label class="opper">Показувати <select class="field" data-paper aria-label="Рядків на сторінці">${this.PA_PERS.map(x=>`<option value="${x}" ${x===per?"selected":""}>${x}</option>`).join("")}</select></label>${pages>1?`<div class="opmid">${pbtn(pg-1,"← Назад",pg<=1)}<span class="opnums">${nums}</span>${pbtn(pg+1,"Далі →",pg>=pages)}</div>`:""}<span class="opcnt">${(pg-1)*per+1}–${Math.min(pg*per,n)} з ${n}</span></nav>`:"";
 const cats=S.categories.filter(c=>!c.parent||!catOf(c.parent));
 const byCat=cats.map(c=>({c,v:rows.filter(r=>r.cat===c.id||(catOf(r.cat)||{}).parent===c.id).reduce((t,r)=>t+r.revenue,0)})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v),mx=byCat.length?byCat[0].v:1;
 const card=(t,v,s)=>`<div class="patile"><span>${t}</span><b>${v}</b>${s||""}</div>`,list=(A,f,srt)=>A.length?A.slice(0,5).map(f).join("")+(A.length>5?`<a href="#" class="textlink small" data-pasort="${srt}">і ще ${A.length-5} → у таблиці</a>`:""):`<p class="muted small">Немає</p>`,nm=r=>`<a class="textlink" href="#/admin/product/${esc(r.id)}">${esc(r.name)}</a>`;
 box.innerHTML=`<div class="patiles">${card("Продано, шт.",U,dl(U,pU))}${card("Виручка товарів",money(tot),dl(tot,pRev))}${card("Товарів з продажами",`${sold} <small class="muted">з ${act} активних</small>`)}${card("Повернення",U?Math.round(RET/U*1000)/10+"%":"—",`<small class="muted">${RET} шт.</small>`)}${own&&hasCost?card("Прибуток з товарів",money(PR),`<small class="muted">виручка − закупка</small>`):""}</div>
 <div class="pagrid">
  <section class="dbcard"><h2>Пора дозамовити <span class="dbn">${reorder.length}</span></h2><div class="palist">${list(reorder,r=>`<div>${nm(r)}<span class="ptag ${r.tip[0]}">${esc(r.tip[1])}</span><small class="muted">залишок ${r.stock} · ~${(Math.round(r.rate*7*10)/10)} шт./тиждень</small></div>`,"days")}</div></section>
  <section class="dbcard"><h2>Ростуть <span class="dbn">${grow.length}</span></h2><div class="palist">${list(grow,r=>`<div>${nm(r)}<span class="ptag ok">${r.growth===Infinity?"нове":"+"+Math.round(r.growth*100)+"%"}</span><small class="muted">${r.units} шт. (було ${r.prevUnits})</small></div>`,"growth")}</div></section>
  <section class="dbcard"><h2>Падають <span class="dbn">${fall.length}</span></h2><div class="palist">${list(fall,r=>`<div>${nm(r)}<span class="ptag w">${Math.round(r.growth*100)}%</span><small class="muted">${r.units} шт. (було ${r.prevUnits})</small></div>`,"fall")}</div></section>
  <section class="dbcard"><h2>Без продажів <span class="dbn">${dead.length}</span></h2><div class="palist">${list(dead,r=>`<div>${nm(r)}<small class="muted">${r.views?r.views+" переглядів":"немає переглядів"}${r.stock!=null?` · залишок ${r.stock}`:""}</small></div>`,"units_asc")}</div></section>
 </div>
 ${byCat.length?`<section class="dbcard"><h2>Виручка за категоріями</h2><div class="pabars">${byCat.map(x=>`<div><span>${esc(x.c.name)}</span><i><b style="width:${Math.max(2,x.v/mx*100)}%"></b></i><em>${money(x.v)} · ${Math.round(x.v/tot*100)}%</em></div>`).join("")}</div></section>`:""}
 <section class="dbcard" id="paAll"><h2>Усі товари <small>· ${esc(R.label)}</small></h2>
 <form class="pafilt" data-form="pafilt" onsubmit="return false"><input class="field" name="q" placeholder="Пошук: назва або SKU" value="${esc(cur.q)}"><select class="field" name="cat"><option value="">Усі категорії</option>${cats.map(c=>`<option value="${esc(c.id)}" ${cur.cat===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select>
  <select class="field" name="sort">${[["revenue","За виручкою"],["units","За кількістю"],["growth","За зростанням"],["fall","Найбільше падіння"],["units_asc","Найменше продажів"],["conv","За конверсією"],["days","Скоро закінчиться"],["returns","За поверненнями"],...(own&&hasCost?[["profit","За прибутком"]]:[])].map(([k,l])=>`<option value="${k}" ${cur.sort===k?"selected":""}>${l}</option>`).join("")}</select>
  <button type="button" class="btn sm" data-act="a:paCsv">⬇ CSV</button></form>
 <div class="tablewrap"><table class="t patbl"><thead><tr><th>Товар</th><th title="A — 80% виручки, B — наступні 15%, C — решта">ABC</th><th>Продано</th><th>Виручка</th><th>Частка</th><th title="Замовлення / перегляди сторінки товару">Конверсія</th><th>Повернення</th><th title="Поточний залишок і на скільки днів вистачить при теперішніх продажах">Залишок</th>${own&&hasCost?"<th>Маржа</th><th>Прибуток</th>":""}<th>Порада</th></tr></thead>
 <tbody>${shown.map(r=>`<tr><td class="nm"><div class="pacell">${r.p&&img0(r.p)?`<img src="${esc(img0(r.p))}" alt="" loading="lazy">`:""}<div>${nm(r)}<small>${esc((catOf(r.cat)||{}).name||"")}${r.p&&r.p.sku?" · "+esc(r.p.sku):""}</small></div></div></td>
  <td>${r.abc?`<span class="abc ${r.abc}">${r.abc}</span>`:"—"}</td>
  <td><b>${r.units}</b> ${r.growth==null||r.prevUnits==null?"":r.growth===Infinity?`<small class="up">нове</small>`:r.prevUnits||r.units?`<small class="${r.units>=r.prevUnits?"up":"down"}">${r.units>=r.prevUnits?"▲":"▼"}${r.prevUnits?Math.abs(Math.round(r.growth*100))+"%":""}</small>`:""}<small class="muted" style="display:block">${r.orders} замовл.</small></td>
  <td>${money(r.revenue)}</td><td>${r.share?Math.round(r.share*1000)/10+"%":"—"}</td>
  <td>${r.views&&r.views>=r.orders?`${Math.round(r.orders/r.views*1000)/10}%`:"—"}${r.views?`<small class="muted" style="display:block">${r.views} перегл.</small>`:""}</td>
  <td>${r.returned?`${r.returned} шт.<small class="muted" style="display:block">${r.units?Math.round(r.returned/r.units*100)+"%":""}</small>`:"—"}</td>
  <td>${r.stock==null?"—":`${r.stock}${r.daysLeft!=null?`<small class="${r.daysLeft<=r.lead+7?"down":"muted"}" style="display:block">≈ ${r.daysLeft>365?"365+":r.daysLeft} дн.</small>`:""}`}</td>
  ${own&&hasCost?`<td>${r.margin==null?"—":Math.round(r.margin*100)+"%"}</td><td>${r.profit==null?"—":money(r.profit)}</td>`:""}
  <td>${r.tip[1]?`<span class="ptag ${r.tip[0]}">${esc(r.tip[1])}</span>`:""}</td></tr>`).join("")||`<tr><td colspan="11" class="muted">Нічого не знайдено</td></tr>`}</tbody></table></div>
 ${pager}</section>
 <p class="help">Прогноз «≈ N дн.» = залишок ÷ середні продажі за день у цьому періоді. «Дозамовити» з’являється, коли залишку вистачить менше ніж на термін постачання товару + 7 днів. ${own?"Маржа й прибуток — з закупівельної ціни в картці товару (без доставки й комісій; повна картина — у вкладці «Прибуток»).":""}</p>`;
 const f=box.querySelector("form[data-form=pafilt]");f.addEventListener("input",e=>{if(e.target.name==="q"){clearTimeout(this._paT);this._paT=setTimeout(()=>{this.pa.q=f.q.value;this.pa.page=1;this.paDraw();const q=$("#paBox [name=q]");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},250)}});
 f.addEventListener("change",e=>{if(e.target.name==="cat"||e.target.name==="sort"){this.pa[e.target.name]=e.target.value;this.pa.page=1;this.paDraw()}});
 if(!box._paBound){box._paBound=1;
  box.addEventListener("click",e=>{const a=e.target.closest("[data-papg],[data-pasort]");if(!a)return;e.preventDefault();
   if(a.dataset.pasort){this.pa.sort=a.dataset.pasort;this.pa.cat="";this.pa.q="";this.pa.page=1}else this.pa.page=+a.dataset.papg;this.paDraw();const t=$("#paAll");if(t)t.scrollIntoView({block:"start",behavior:"smooth"})});
  box.addEventListener("change",e=>{if(!e.target.matches("[data-paper]"))return;LS.set("paPer",+e.target.value);this.pa.page=1;this.paDraw();const t=$("#paAll");if(t)t.scrollIntoView({block:"start"})})}},
paCsv(){if(!this.paData)return;const own=this.isOwner(),q=v=>`"${String(v??"").replace(/"/g,'""')}"`,L=this.paFiltered(),H=["Product","SKU","Category","ABC","Units","Units prev","Orders","Revenue","Share %","Views","Conversion %","Returned","Stock","Days of stock","Advice",...(own?["Margin %","Profit"]:[])];
 const rows=L.map(r=>[r.name,r.p&&r.p.sku||"",(catOf(r.cat)||{}).name||"",r.abc,r.units,r.prevUnits??"",r.orders,r.revenue.toFixed(2),(r.share*100).toFixed(1),r.views,r.views&&r.views>=r.orders?(r.orders/r.views*100).toFixed(1):"",r.returned,r.stock??"",r.daysLeft??"",r.tip[1],...(own?[r.margin==null?"":Math.round(r.margin*100),r.profit??""]:[])].map(q).join(","));
 const u=URL.createObjectURL(new Blob(["\ufeff"+[H.map(q).join(","),...rows].join("\r\n")],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=`product-sales-${this.dISO(this.paData.R.from)}_${this.dISO(this.paData.R.to)}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)},
});
