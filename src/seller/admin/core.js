/* ===== Seller Central · Seller Central core: menu, router, stock helpers, event handlers =====
   Each section lives in its own file in this folder and adds its methods to Admin. */
/* line icons of the menu (24×24, stroke) */
const AICON={send:'<path d="M21 3 3 10.5l7 2.5 2.5 7zM10 13l11-10"/>',card:'<path d="M3 6h18v12H3zM3 10h18M7 15h3"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',mega:'<path d="M4 10v4h3l7 4V6L7 10H4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5M7 14l1.5 5h2.5L9.5 14"/>',dash:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z"/>',orders:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',returns:'<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',art:'<path d="M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 8.5h.01"/>',weave:'<path d="M5 4v16M12 4v16M19 4v16M3 8h18M3 16h18"/>',chat:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>',mail:'<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',star:'<path d="m12 4 2.5 5.2 5.5.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.5-.8z"/>',box:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',folder:'<path d="M3 6h6l2 2h10v11H3z"/>',factory:'<path d="M3 20V9l6 4V9l6 4V4h6v16zM8 17h.01M13 17h.01M18 17h.01"/>',chart:'<path d="M4 4v16h16M8 15l4-5 3 3 5-6"/>',users:'<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2.1.7 3.5 2.6 3.5 5.2"/>',search:'<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 9.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM8 19.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 7.7-8 9-4.6-1.3-8-4.500-8-9V6zM9 12l2 2 4-4"/>',disk:'<path d="M12 4v11M8 11l4 4 4-4M4 19h16"/>',home:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',exit:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',bell:'<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20.5h4"/>',belloff:'<path d="M6 10a6 6 0 0 1 9.5-4.9M18 10c0 5 2 6 2 7H8M10 20.5h4M4 4l16 16"/>',play:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',camera:'<path d="M4 7h4l1.500-2h5L16 7h4v12H4zM12 16a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z"/>',clip:'<path d="m20 11-8.500 8.500a5 5 0 0 1-7-7L13 4a3.300 3.300 0 0 1 4.700 4.700l-8.300 8.300a1.700 1.700 0 0 1-2.400-2.400L14.500 7"/>'};
const aIcon=k=>`<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AICON[k]||""}</svg>`;
const Admin={draft:null,sel:new Set(),
nav(cur){/* menu groups: daily work on top, analysis and system at the bottom; ["#","Name"] = group label (hidden on phones) */
 const L=[["","dash","Дашборд"],["#","Продажі"],["orders","orders","Замовлення"],["returns","returns","Повернення"],["art","art","Авторські роботи"],["#","Спілкування"],["chat","chat","Чат"],["messages","mail","Повідомлення"],["reviews","star","Відгуки"],["#","Каталог"],["products","box","Товари"],["categories","folder","Категорії"],["suppliers","factory","Постачальники"],["#","Business Management"],["customers","users","CRM"],["analytics","chart","Аналітика"],["marketing","mega","Маркетинг та SEO"],["#","Система"],["settings","gear","Налаштування"],["monitor","shield","Моніторинг системи"],["settings/log","shield","Журнал дій"]];
 const V=L.filter(([k])=>k==="#"||this.canPage(k)&&(k!==""||this.role()!=="warehouse")&&(k!=="monitor"||this.isOwner())&&(k!=="settings/log"||!this.isOwner()&&this.role()!=="warehouse")).filter((x,i,a)=>x[0]!=="#"||(a[i+1]&&a[i+1][0]!=="#"));
 return `<nav class="aside" id="adminNav"><button type="button" class="navhide" data-act="a:navToggle" title="Згорнути / розгорнути меню" aria-label="Згорнути або розгорнути меню"><b class="nhg">«</b><span> Згорнути меню</span></button>${V.map(([k,i,n])=>k==="#"?`<div class="navgrp">${i}</div>`:`<a href="#/admin${k?"/"+k:""}" class="${cur===k||k==="art"&&cur==="weave"||k==="marketing"&&cur==="seo"?"on":""}" title="${({customers:"CRM — управління клієнтами та взаємодія з ними",analytics:"Аналітика — оцінка ефективності бізнесу та фінансових результатів",marketing:"Маркетинг та SEO — залучення й утримання покупців"})[k]||n}">${aIcon(i)}<span>${n}</span>${k==="orders"?`<span class="navbadge warn" id="ordBadge"></span>`:k==="messages"?`<span class="navbadge warn" id="msgBadge"></span>`:k==="reviews"?`<span class="navbadge warn" id="revBadge"></span>`:k==="returns"?`<span class="navbadge warn" id="retBadge"></span>`:k==="art"?`<span class="navbadge warn" id="artBadge"></span>`:k==="chat"?`<span class="navbadge warn" id="chatBadge"></span>`:k==="products"?(()=>{const n=Admin.lowList().length;return n?`<span class="navbadge warn" title="Закінчуються або немає">${n}</span>`:""})():""}</a>`).join("")}<hr><a href="${SITE_URL}" target="_blank" rel="noopener">${aIcon("home")}<span>Відкрити магазин</span></a><a href="#" data-act="a:signout">${aIcon("exit")}<span>Вийти</span></a></nav>`},
wrap(cur,html){return `<div class="shell admin ${LS.get("navOff",false)?"navoff":""}">${this.nav(cur)}<div class="navrail"><button type="button" data-act="a:navToggle" title="Показати меню" aria-label="Показати меню" aria-controls="adminNav">${ICON.menu.replace("<svg",'<svg width="18"')}</button></div><div>${html}</div></div>`},
view(parts,q){const k=parts[1]||"";
 if(this.role()==="warehouse"&&(!k||k==="log")){location.hash="#/admin/orders";return""}
 if(k==="log"||k==="backup"){location.hash="#/admin/settings/"+k;return""}
 if(k==="settings"&&parts[2]==="log"&&this.isOwner()){location.replace(location.hash.replace("#/admin/settings/log","#/admin/monitor/log"));return ""}
 if(k==="settings"&&parts[2]==="log"&&this.role()!=="warehouse")return this.wrap("settings/log",this.log());
 if(k==="monitor")return this.wrap("monitor",this.isOwner()?this.monitor(parts[2]||""):this.noAccess());
 if(k==="settings"&&parts[2]==="mail")return this.wrap("settings",this.isOwner()?this.setTabs("mail")+this.mailSettings():this.noAccess());
 if(k==="settings"&&parts[2]==="templates")return this.wrap("settings",this.canTpl()?this.setTabs("tpl")+this.templates():this.noAccess());
 if(k&&!this.canPage(k))return this.wrap("",this.noAccess());
 if(k==="team"){location.hash="#/admin/settings/users";return""}
 if(k==="settings"&&parts[2]==="users")return this.wrap("settings",this.setTabs("users")+this.team());
 if(k!=="products"&&this.pendIds&&this.pendIds().length){const n=this.pendIds().length;if(confirm(`У таблиці товарів є незбережені зміни (${n}). Зберегти їх?\n\nOK — зберегти, «Скасувати» — відкинути зміни.`))this.pendSave();else{this.pendDiscard();toast("Незбережені зміни відкинуто")}}
 if(k==="products")return this.wrap("products",this.prodTabs("list")+this.products(q));
 if(k==="product")return this.wrap("products",this.editor(parts[2]));
 if(k==="categories")return this.wrap("categories",this.categories());
 if(k==="attrs")return this.wrap("products",this.prodTabs("attrs")+this.attrs());
 if(k==="settings"){const t=parts[2]||"";
  if(t==="integrations")return this.wrap("settings",this.setTabs("int")+(parts[3]?this.intDetail(parts[3]):this.integrations()));
  if(t==="backup")return this.wrap("settings",this.setTabs("backup")+this.backup());
  if(t==="notifications")return this.wrap("settings",this.setTabs("notify")+this.notifyPage());
  return this.wrap("settings",this.setTabs("content")+this.settings("content"))}
 if(k==="orders")return this.wrap("orders",this.orders(q));
 if(k==="order")return this.wrap("orders",this.orderPage(parts[2]));
 if(k==="updates")return this.wrap("updates",this.updatesPage(q));
 if(k==="messages")return this.wrap("messages",this.messages(q));
 if(k==="customers")return this.wrap("customers",this.customers());
 if(k==="customer")return this.wrap("customers",this.custPage(q));
 if(k==="reviews")return this.wrap("reviews",this.reviews(q));
 if(k==="seo")return this.wrap("seo",this.mktTabs("seo")+this.seo(q));
 if(k==="marketing"&&parts[2]==="utm")return this.wrap("marketing",this.canPage("marketing")&&this.canBuy()?this.mktTabs("utm")+this.utmPage():this.noAccess());
 if(k==="marketing")return this.wrap("marketing",this.mktTabs("mkt")+this.marketing());
 if(k==="chat")return this.wrap("chat",this.chat(q));
 if(k==="returns")return this.wrap("returns",this.returns(q));
 if(k==="analytics"&&(parts[2]==="profit"||parts[2]==="expenses"))return this.wrap("analytics",!this.isOwner()?this.noAccess():parts[2]==="profit"?this.profit():this.expensesPage(parts[3]==="orders"));
 if(k==="analytics"&&parts[2]==="products")return this.wrap("analytics",this.canBuy()?this.prodAn():this.noAccess());
 if(k==="analytics")return this.wrap("analytics",this.analytics());
 if(k==="art"||k==="weave")return this.wrap(k,this.artView(parts,q));
 if(k==="suppliers")return this.wrap("suppliers",this.suppliers(q));
 if(k==="supplier")return this.wrap("suppliers",this.supplierEdit(parts[2]));
 return this.wrap("",this.dash())},
after(parts){
 {const pf=document.querySelector('[data-form="product"]');this.edDirty=false;if(pf){pf.addEventListener("input",()=>this.edDirty=true);pf.addEventListener("change",()=>this.edDirty=true);const u=()=>this.marginInfo();pf.cost&&pf.cost.addEventListener("input",u);pf.price&&pf.price.addEventListener("input",u);u()}}
 const dz=$("#drop");if(dz){const fi=$("#imgFile");dz.addEventListener("dragover",e=>{e.preventDefault();dz.classList.add("over")});dz.addEventListener("dragleave",()=>dz.classList.remove("over"));dz.addEventListener("drop",e=>{e.preventDefault();dz.classList.remove("over");this.addFiles(e.dataTransfer.files)});fi.addEventListener("change",()=>{this.addFiles(fi.files);fi.value=""})}
 document.querySelectorAll("input[type=file][data-up]").forEach(inp=>inp.addEventListener("change",async()=>{const f=inp.files[0];if(!f)return;const up=inp.dataset.up,url=await toDataURL(f,up==="hero"?2400:up==="heroMobile"?1200:up==="about"?1600:up.startsWith("ban:")?1800:900);if(up==="hero")S.settings.heroImage=url;else if(up==="about")S.settings.aboutImage=url;else if(up==="heroMobile")S.settings.heroImageMobile=url;else if(up.startsWith("ban:")){const c=catOf(up.slice(4));if(c)c.banner=url}else{const c=catOf(inp.dataset.up);if(c)c.image=url}save();render();toast("Фото оновлено")}));
 {const sf=document.querySelector('form[data-form="settings"]');if(sf)sf._was=Object.fromEntries(Object.entries(S.settings).map(([k,v])=>[k,JSON.stringify(v)]))}
 const imp=$("#importFile");if(imp)imp.addEventListener("change",()=>this.importFile(imp.files[0]));
},
/* ---- stock alerts ---- */
lowN(){const v=parseInt(S.settings.lowStock);return isNaN(v)?3:Math.max(0,v)},
stockCls(p){return p.stock<=0?"st-out":p.stock<=this.lowN()?"st-low":""},
lowList(){const t=this.lowN();return S.products.filter(p=>p.active&&p.stock<=t)},
/* ---- handlers ---- */
change(el){const k=el.dataset.ach,id=el.dataset.id,p=id&&prod(id);
 if(k==="sku"&&p){const v=el.value.trim().slice(0,60);if(v&&S.products.some(x=>x!==p&&(x.sku||"").toLowerCase()===v.toLowerCase())){el.value=p.sku||"";return toast("⚠︎ Код "+v+" уже є в іншого товару")}this.pendTouch(p);p.sku=v;this.pendRefresh()}
 else if(["price","oldPrice","stock"].includes(k)&&p){let v=el.value===""?null:Number(el.value);if(k==="price"&&(v==null||v<0)){el.value=p.price;return toast("Ціна не може бути порожньою")}if(k==="stock"){v=Math.max(0,Math.round(v||0));el.value=v}this.pendTouch(p);p[k]=v;this.pendRefresh()}
 else if((k==="active"||k==="featured")&&p){if(k==="active"&&el.checked){const I=this.pIssues(p);if(I.length&&!confirm(`Показати «${p.name}» на сайті?\n\nЩо ще не заповнено:\n${I.map(x=>"• "+x).join("\n")}\n\nOK — показати як є, «Скасувати» — залишити прихованим.`)){el.checked=false;return}}this.pendTouch(p);p[k]=el.checked;this.pendRefresh()}
 else if(k==="sel"){el.checked?this.sel.add(id):this.sel.delete(id);$("#selN").textContent="Вибрано: "+this.sel.size}
 else if(k==="selall"){document.querySelectorAll('[data-ach="sel"]').forEach(c=>{c.checked=el.checked;el.checked?this.sel.add(c.dataset.id):this.sel.delete(c.dataset.id)});$("#selN").textContent="Вибрано: "+this.sel.size}
 else if(k==="filtercat"){const f=el.form;const n=new URLSearchParams();const fd=new FormData(f);fd.get("q")&&n.set("q",fd.get("q"));fd.get("cat")&&n.set("cat",fd.get("cat"));fd.get("sup")&&n.set("sup",fd.get("sup"));const cs=new URLSearchParams(location.hash.split("?")[1]||"").get("stock");cs&&n.set("stock",cs);const so=fd.get("sort");so&&so!==(cs?"stock":"new")&&n.set("sort",so);location.hash="#/admin/products"+(n.toString()?"?"+n:"")}
 else if(k==="ostatus"){const v=el.value;el.disabled=true;sb.from("orders").update({status:v}).eq("id",+id).then(({error})=>{el.disabled=false;toast(error?"⚠︎ "+error.message:"Статус: "+Admin.ST[v]+(v==="cancelled"?" · товари повернено на склад":""));if(!error){const o=Admin.ordersData.find(x=>x.id===+id);if(o)o.status=v;refreshAdminCatalog();if($("#ordPage"))Admin.fillOrder(+id)}})}
 else if(k==="ordcnt")this.ordSetPer(+el.value);
 /* refund: «Часткове / Інша сума» → the amount field becomes editable */
 else if(k==="refmode"||k==="retrefmode"){const a=el.form&&el.form.amount;if(a){a.disabled=el.value!=="part";if(!a.disabled){a.focus();a.select()}}}
 else if(k==="ordper"){const c=el.form.querySelector(".ordcustom");if(el.value==="custom"){c.hidden=false;el.form.from.focus();return}c.hidden=true;location.hash=this.ordHref({period:el.value==="all"?"":el.value,from:"",to:"",page:""})}
 else if(k==="oact"){const act=el.value;el.value="";if(!act)return;if(act==="open"){location.hash="#/admin/order/"+id;return}
  this.click(act,{dataset:{id},closest:()=>null,parentNode:el.parentNode},{preventDefault(){},stopPropagation(){}})}
 else if(k==="carrierpick"){const o=el.form.carrier_other,t=el.form.tracking,oth=el.value==="Other";o.hidden=!oth;t.placeholder=oth?"Номер відправлення (необов’язково)":"Трек-номер "+el.value+" (обов’язково)";t.required=!oth;t.classList.remove("invalid");if(el.form.dataset.form==="ship")this.trkAuto(el.form);if(oth){if(!o.value.trim())o.value="Local delivery";o.focus();o.select()}}
 else if(k==="delayreason"){const o=el.form.reason_other;o.hidden=el.value!=="__other";if(!o.hidden)o.focus()}
 else if(k==="oeta"){const v=el.value||null;el.disabled=true;sb.from("orders").update({delivery_eta:v}).eq("id",+id).then(({error})=>{el.disabled=false;if(error)return toast("⚠︎ "+error.message);const o=Admin.ordersData.find(x=>x.id===+id);if(o)o.delivery_eta=v;toast(v?"Очікувана доставка: "+Admin.day(v):"Дату доставки прибрано")})}
 else if(k==="optchg"||k==="vtog")this.vRender(el.form);
 else if(k==="vsum")this.vSum(el.form);
 else if(k==="catname"){const c=catOf(id);if(c&&el.value.trim()){c.name=el.value.trim();save();chrome();toast("Збережено ✓")}}},
/* confirmation window for order actions: «Ні» is focused, so Enter or a double click never confirms by accident */
/* deleting products: two steps — what will happen (with «hide instead» advice), then type ВИДАЛИТИ */
async prodDelAsk(L){if(!L.length)return false;const one=L.length===1,pl=n=>n%10===1&&n%100!==11?"товар":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"товари":"товарів",nm=x=>"«"+esc(x.name)+"»";
 const list=one?"":`<p class="muted small" style="margin:0 0 8px">${L.slice(0,8).map(nm).join(", ")}${L.length>8?` і ще ${L.length-8}`:""}</p>`;
 const lines=[`${one?"Товар зникне":"Товари зникнуть"} з магазину, пошуку, кошиків покупців, каталогу для Instagram/Facebook/TikTok і зі сторінок Google (…/p/…) протягом години.`,
  `Фото, опис, варіанти, характеристики й SEO-тексти буде втрачено. Уже оформлені замовлення не зміняться.`,
  `<b>Якщо ${one?"товар лише тимчасово не продається":"товари лише тимчасово не продаються"} — краще не видаляти, а зняти галочку «Активний»:</b> ${one?"він сховається":"вони сховаються"} з сайту, а все збережеться.`,
  "Скасувати видалення не можна."];
 if(!await this.ask({title:one?`Видалити товар «${L[0].name}»?`:`Видалити ${L.length} ${pl(L.length)}?`,html:list+`<ul class="askdel">${lines.map(x=>`<li>${x}</li>`).join("")}</ul>`,ok:"Далі",danger:true}))return false;
 return await this.ask({title:"Остаточне підтвердження",html:`<p>${one?`Товар ${nm(L[0])} буде видалено назавжди.`:`<b>${L.length}</b> ${pl(L.length)} буде видалено назавжди.`}</p>`,ok:"Видалити назавжди",danger:true,type:"ВИДАЛИТИ"})},
/* type: the user must type this text (e.g. a name) before the confirm button works — second step of a dangerous action */
ask({title,html,ok,danger,type}){return new Promise(res=>{let d=document.getElementById("askDlg");if(!d){d=document.createElement("dialog");d.id="askDlg";document.body.appendChild(d);d.addEventListener("click",e=>{if(e.target===d)d.close("no")})}
 d.innerHTML=`<form method="dialog"><h2>${esc(title)}</h2><div class="askbody">${html||""}</div>${type?`<label class="asktype">Щоб підтвердити, введіть <b>${esc(type)}</b><input class="field" autocomplete="off" spellcheck="false" aria-label="Введіть ${esc(type)}"></label>`:""}<div class="askbtns"><button class="btn" value="no">Ні, назад</button><button class="btn ${danger?"askdanger":"primary"}" value="yes" disabled>${esc(ok)}</button></div></form>`;
 d.returnValue="";d.addEventListener("close",()=>res(d.returnValue==="yes"),{once:true});d.showModal();const inp=d.querySelector(".asktype input"),y=d.querySelector("[value=yes]"),okTyped=()=>!inp||inp.value.trim().toLowerCase()===String(type).trim().toLowerCase();
 if(inp){inp.addEventListener("input",()=>{y.disabled=!okTyped()});inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();if(okTyped())d.close("yes")}});inp.focus()}else d.querySelector("[value=no]").focus();
 setTimeout(()=>{if(y)y.disabled=!okTyped()},500)})},
askOrder(o){const c=o.customer||{},L=(o.items||[]).filter(i=>this.liveQ(i));return `<div class="askord"><div><span class="muted">Покупець</span><b>${esc(c.name||"—")}</b></div><div><span class="muted">Сума</span><b>${money(o.total)}</b>${o.payment_status&&o.payment_status!=="unpaid"?" "+this.payPill(o):""}</div><ul>${L.map(i=>`<li>${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""} <b>× ${this.liveQ(i)}</b></li>`).join("")}</ul></div>`},
click(a,el,e){const id=el.dataset.id;const need=()=>{if(!this.sel.size){toast("Спочатку виберіть товари галочками");return false}return true};
 const H={
 pendSave:()=>this.pendSave(),
 attrNew:()=>{const b=$("#attrNewBox");if(b){b.hidden=!b.hidden;if(!b.hidden)b.querySelector("[name=name]").focus()}},
 attrEdit:()=>{const r=$("#attr-"+id);if(!r)return;const e=r.querySelector(".attredit"),open=e.hidden;if(!open){const f=e.querySelector("form");f.outerHTML=this.attrForm(FILTERS().find(x=>x.id===id),false)}e.hidden=!open;r.querySelector(".attrsum").hidden=open;if(open)e.querySelector("[name=name]").focus()},
 attrDel:()=>this.attrDelete(id),
 pendUndo:()=>{this.pendDiscard();render();toast("Зміни скасовано")},
 del:()=>{if(this.pendBlock())return;const p=prod(id);if(!p)return;
  this.prodDelAsk([p]).then(ok=>{if(!ok||!prod(id))return;S.products=S.products.filter(x=>x.id!==id);save();toast("Товар видалено");location.hash="#/admin/products";render()})},
 dup:()=>{if(this.pendBlock())return;const p=prod(id);const c=JSON.parse(JSON.stringify(p));c.id=uid();c.name=p.name+" (копія)";c.active=false;c.created=Date.now();S.products.push(c);save();toast("Створено копію (прихована)");render()},
 pct:()=>{if(this.pendBlock()||!need())return;const pc=Number($("#pct").value)||0,s=+el.dataset.s;if(!pc)return;if(!confirm(`${s>0?"Підняти":"Знизити"} ціну на ${pc}% для ${this.sel.size} товарів?`))return;this.sel.forEach(i=>{const p=prod(i);p.price=Math.max(0,Math.round(p.price*(1+s*pc/100)))});save();toast("Ціни оновлено");render()},
 vis:()=>{if(this.pendBlock()||!need())return;const nI=el.dataset.v==="1"?[...this.sel].filter(i=>prod(i)&&!prod(i).active&&this.pIssues(prod(i)).length).length:0;if(!confirm(`${el.dataset.v==="1"?"Показати на сайті":"Приховати з сайту"} ${this.sel.size} товарів?${nI?`\n\nУ ${nI} з них є незаповнені поля (видно в списку як «зауваження»).`:""}`))return;this.sel.forEach(i=>prod(i).active=el.dataset.v==="1");save();render();toast("Готово")},
 bulkdel:()=>{if(this.pendBlock()||!need())return;const L=S.products.filter(p=>this.sel.has(p.id));
  this.prodDelAsk(L).then(ok=>{if(!ok)return;const ids=new Set(L.map(p=>p.id));S.products=S.products.filter(p=>!ids.has(p.id));this.sel.clear();save();render();toast(`Видалено товарів: ${ids.size}`)})},
 imgmv:()=>{this.edDirty=true;const I=this.draft.images,i=+el.dataset.i,j=i+ +el.dataset.d;if(j<0||j>=I.length)return;[I[i],I[j]]=[I[j],I[i]];$("#imgs").innerHTML=this.imgsHtml()},
 imgdel:()=>{this.edDirty=true;this.draft.images.splice(+el.dataset.i,1);$("#imgs").innerHTML=this.imgsHtml()},
 imgurl:()=>{this.edDirty=true;const u=$("#imgUrl").value.trim();if(!/^https?:\/\//.test(u))return toast("Вставте посилання, що починається з https://");this.draft.images.push(u);$("#imgUrl").value="";$("#imgs").innerHTML=this.imgsHtml()},
 posmv:()=>{const L=S.products.slice().sort(this.PSORT.manual);const i=L.findIndex(x=>x.id===id),j=i+ +el.dataset.d;if(j<0||j>=L.length)return;L.forEach(x=>this.pendTouch(x));L.forEach((x,k)=>x.position=k+1);[L[i].position,L[j].position]=[L[j].position,L[i].position];render()},
 seoopen:()=>{const r=$("#seo-"+id);if(r){r.hidden=!r.hidden;if(!r.hidden)r.querySelector("input").focus()}},
 xlsExport:()=>this.xlsExport(),
 xlsTemplate:()=>this.xlsTemplate(),
 xlsImportOpen:()=>{let i=$("#xlsFile");if(!i){i=document.createElement("input");i.type="file";i.id="xlsFile";i.accept=".xlsx,.xls,.csv,.ods,.tsv";i.hidden=true;document.body.appendChild(i);i.addEventListener("change",()=>{const f=i.files[0];i.value="";if(f)this.xlsImport(f)})}this.impHelp();i.click()},
 impApply:()=>this.impApply(),
 impCancel:()=>{this.impPlan=null;$("#impBox").innerHTML=""},
 specadd:()=>$("#specs").insertAdjacentHTML("beforeend",this.specRow(["",""])),
 optadd:()=>{if(document.querySelectorAll("#opts .specrow").length>=5)return toast("Максимум 5 параметрів");$("#opts").insertAdjacentHTML("beforeend",this.optRow({name:"",values:[]}))},
 optdel:()=>{const f=el.closest("form");el.closest(".specrow").remove();this.vRender(f)},
 vauto:()=>this.vAuto(el.closest("form")),
 chatstatus:()=>{const v=el.dataset.v;sb.from("chat_threads").update({status:v}).eq("id",id).then(({error})=>{if(error)return toast("⚠︎ "+error.message);toast(v==="closed"?"Розмову закрито":"Розмову відкрито");this.chatSig="";this.fillChat(id)})},
 chatdel:()=>{if(!confirm("Видалити розмову разом з усіма повідомленнями? Це не можна скасувати."))return;sb.from("chat_threads").delete().eq("id",id).then(({error})=>{if(error)return toast("⚠︎ "+error.message);toast("Розмову видалено");location.hash=this.chHref({t:""})})},
 opaid:()=>{const o=this.ordersData.find(x=>x.id===+id);if(!o)return;this.orderUpdate(+id,{...(o.status==="new"?{status:"confirmed"}:{}),payment_status:"paid",paid_amount:+o.total,paid_at:new Date().toISOString(),payment_method:o.payment_method||null},"Позначено оплаченим ✓")},
 oaddrEdit:()=>{const f=$('[data-form="oaddr"]');if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()}},
 feedjpg:()=>this.feedJpg(el),
 mailkey:()=>this.mailKeySave(),mailkeydel:()=>this.mailKeyDel(),mailtest:()=>this.mailTest(el),
 ocopy:()=>{copy(el.dataset.text||"");if(el.classList&&el.classList.contains("obar")){el.classList.add("copied");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("copied"),1200)}},
 ocontact:()=>{const p=$("#ocontact");if(!p)return;p.hidden=!p.hidden;el.setAttribute("aria-expanded",!p.hidden);if(!p.hidden){const o=this.ordersData.find(x=>x.id===+id);if(o)this.contactExtras(o);p.scrollIntoView({block:"nearest",behavior:"smooth"})}},
 octpl:()=>{const o=this.ordersData.find(x=>x.id===+id),f=el.closest("form");if(!o||!f)return;const[sj,b]=this.mailText(o,el.dataset.t);f.subject.value=sj;f.body.value=b;f.querySelectorAll(".octpl .chip2").forEach(x=>x.classList.toggle("on",x===el))},
 omail:()=>{const o=this.ordersData.find(x=>x.id===+id);if(o)location.href=this.mailFor(o,el.dataset.t)},
 revset:()=>{const v=el.dataset.v;el.disabled=true;sb.from("reviews").update({status:v}).eq("id",+id).then(({error})=>{if(error){el.disabled=false;return toast("⚠︎ "+error.message)}toast(v==="approved"?"Відгук опубліковано ✓":v==="rejected"?"Відгук відхилено":"Відгук знято з публікації");const st=new URLSearchParams(location.hash.split("?")[1]||"").get("status")||"pending";this.fillRevs(st);this.revBadge()})},
 revdel:()=>{if(!confirm("Видалити відгук назавжди? Це не можна скасувати."))return;sb.from("reviews").delete().eq("id",+id).then(({error})=>{if(error)return toast("⚠︎ "+error.message);toast("Відгук видалено");const st=new URLSearchParams(location.hash.split("?")[1]||"").get("status")||"pending";this.fillRevs(st);this.revBadge()})},
 specdel:()=>{const r=el.closest(".specrow");if($("#specs").children.length>1)r.remove();else r.querySelectorAll("input").forEach(i=>i.value="")},
 catdel:()=>{const c=catOf(id);if(!c)return;const subs=ownSubs(id),par=catParent(c),n=S.products.filter(p=>p.cat===id).length;
  if(subs.length)return alert(`У категорії «${c.name}» є підкатегорії (${subs.length}). Спершу видаліть їх, тоді можна буде видалити саму категорію.`);
  /* two steps: 1) what will happen, 2) type the name */
  const kind=par?"підкатегорію":"категорію",cross=S.categories.filter(x=>(x.also||[]).includes(id)),inAlso=(c.also||[]).map(catOf).filter(Boolean),
   L=[n?(par?`<b>${n}</b> ${n===1?"товар перейде":"товарів перейдуть"} у категорію «${esc(par.name)}».`:`<b>${n}</b> ${n===1?"товар залишиться":"товарів залишаться"} без категорії — їх не буде видно в каталозі за категоріями.`):"Товарів у ній немає.",
    cross.length?`Підкатегорії ${cross.map(x=>"«"+esc(x.name)+"»").join(", ")} більше не показуватимуться в ній.`:"",
    inAlso.length?`Вона зникне також із ${inAlso.map(x=>"«"+esc(x.name)+"»").join(", ")}.`:"",
    "Її сторінка на сайті й у Google (…/c/…) зникне протягом години; банер, опис і налаштування фільтрів буде втрачено.","Скасувати видалення не можна."].filter(Boolean);
  (async()=>{if(!await this.ask({title:`Видалити ${kind} «${c.name}»?`,html:`<ul class="askdel">${L.map(x=>`<li>${x}</li>`).join("")}</ul>`,ok:"Далі",danger:true}))return;
   if(!await this.ask({title:"Остаточне підтвердження",html:`<p>${kind[0].toUpperCase()+kind.slice(1)} «${esc(c.name)}» буде видалено назавжди.</p>`,ok:"Видалити назавжди",danger:true,type:c.name}))return;
   if(!catOf(id))return;
  S.categories=S.categories.filter(x=>x.id!==id);S.categories.forEach(x=>{if((x.also||[]).includes(id))x.also=x.also.filter(y=>y!==id)});S.products.forEach(p=>{if(p.cat===id)p.cat=par?par.id:""});save();chrome();render();toast(`${kind[0].toUpperCase()+kind.slice(1)} «${c.name}» видалено`)})()},
 catmv:()=>{const C=S.categories,c=catOf(id);if(!c)return;const sib=catParent(c)?ownSubs(c.parent):topCats(),k=sib.indexOf(c),o=sib[k+ +el.dataset.d];if(!o)return;
  const a=C.indexOf(c),b=C.indexOf(o);[C[a],C[b]]=[C[b],C[a]];save();chrome();render()},
 catsub:()=>{const r=$(`tr.catnew[data-p="${id}"]`);if(!r)return;r.hidden=!r.hidden;if(!r.hidden)r.querySelector("input[name=name]").focus()},
 catimgdel:()=>{catOf(id).image="";save();render()},
 catmeta:()=>{const r=$(`tr.catmeta[data-id="${id}"]`);if(!r)return;r.hidden=!r.hidden;this.catMetaOpen[r.hidden?"delete":"add"](id);el.setAttribute("aria-expanded",!r.hidden);if(!r.hidden){const i=r.querySelector("input[name=subtitle],textarea");i&&i.focus()}},
 catbandel:()=>{const c=catOf(id);if(!c)return;c.banner="";save();render()},
 catsave:()=>{const c=catOf(id),i=el.parentNode.querySelector(".catnm"),v=(i&&i.value||"").trim().slice(0,80);if(!c||!v)return;c.name=v;i.dataset.orig=v;el.disabled=true;el.classList.remove("primary");save();chrome();toast("Назву збережено ✓")},
 updall:async()=>{await sb.rpc("seller_notif_read",{p_id:null});this.updBadge();this.fillUpdates(new URLSearchParams((location.hash.split("?")[1])||""))},
 herodel:()=>{S.settings.heroImage="";save();render()},
 heromdel:()=>{S.settings.heroImageMobile="";save();render()},
 aboutimgdel:()=>{S.settings.aboutImage="";save();render()},
 export:()=>{download(`cozyhousevibe-backup-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(S),"application/json");toast("Копію збережено");sb&&sb.rpc("seller_backup_done").then(()=>{if(location.hash.startsWith("#/admin/monitor"))render()})},
 monResolve:async()=>{el.disabled=true;const{error}=await sb.rpc("seller_error_resolve",{p_id:+id});if(error){el.disabled=false;toast(error.message);return}render()},
 monResolveAll:async()=>{if(!confirm("Позначити всі відкриті помилки вирішеними?"))return;const{error}=await sb.rpc("seller_error_resolve",{p_id:null});if(error){toast(error.message);return}render()},
 monErrOpen:()=>{e.preventDefault();Admin.monErrAll=false;render()},
 monErrAllShow:()=>{e.preventDefault();Admin.monErrAll=true;render()},
 signout:()=>{e.preventDefault();Seller.signOut()},
 bkfull:()=>this.bkFull(el),
 tgLink:async()=>{el.disabled=true;const{data,error}=await sb.rpc("seller_link_telegram");el.disabled=false;
  if(error)return toast(/NO_MESSAGE/.test(error.message)?"⚠︎ Бот ще не отримав повідомлення. Надішліть йому /start і спробуйте знову.":/NO_TOKEN/.test(error.message)?"⚠︎ Спочатку збережіть токен (крок 2).":/TELEGRAM_ERROR:401/.test(error.message)?"⚠︎ Telegram не прийняв токен. Перевірте його в @BotFather.":"⚠︎ "+error.message);
  toast("Підключено! Перевірте Telegram — там тестове повідомлення.");this.tgStatus()},
 tgOff:async()=>{await sb.rpc("seller_disable_telegram");toast("Сповіщення вимкнено");this.tgStatus()},
 custOrders:()=>{sessionStorage.setItem("ordQ",el.dataset.q);location.hash="#/admin/orders?status=all"},
 retForm:()=>{const r=$("#ret-"+id);if(r){r.hidden=!r.hidden;if(!r.hidden)r.scrollIntoView({block:"center",behavior:"smooth"})}},
 retCancel:()=>{const r=$("#ret-"+id);if(r)r.hidden=true},
 navToggle:()=>{const w=el.closest(".admin");if(!w)return;const off=!w.classList.contains("navoff");w.classList.toggle("navoff",off);LS.set("navOff",off);const f=w.querySelector(off&&matchMedia("(max-width:860px)").matches?".navrail button":".navhide");f&&f.focus({preventScroll:true})},
 moveStorage:()=>Admin.moveToStorage(el),
 supNewInline:()=>{e.preventDefault();Admin.supNewInline()},
 supDel:()=>Admin.supplierDelete(id),
 retNoRet:async()=>{if(!confirm("Повернути кошти без повернення товару?\n\nНапр., посилку втрачено, покупець не отримав товар або товар не варто відправляти назад. Покупцю не потрібно буде вказувати трек-номер.\n\nТовар НЕ повернеться на склад — навіть якщо згодом змінити статус замовлення на «Повернене» чи «Скасоване»."))return;el.disabled=true;const{error}=await sb.from("return_requests").update({no_return:true}).eq("id",+id);if(error){el.disabled=false;return toast("⚠︎ "+error.message)}toast("Готово ✓ — можна повертати кошти без повернення товару");Admin.retRefresh?Admin.retRefresh():render()},
 retSet:()=>Admin.retSet(id,el.dataset.v,el),
 reloadReturns:()=>Admin.fillReturns(...(q=>[q.get("status")||"all",Math.max(1,parseInt(q.get("page"))||1)])(new URLSearchParams(location.hash.split("?")[1]||""))),
 custExport:()=>Admin.custExport(),
 paCsv:()=>Admin.paCsv(),
 dashP:()=>{const p=el.dataset.p;sessionStorage.setItem("dashP",p);if(p==="custom"&&!sessionStorage.getItem("dashFrom")){const d=new Date();sessionStorage.setItem("dashTo",Admin.dISO(d));d.setDate(d.getDate()-29);sessionStorage.setItem("dashFrom",Admin.dISO(d))}render()},
 msgStatus:()=>{const v=el.dataset.v;Admin.msSet(id,v).then(ok=>ok&&toast(v==="archived"?"Перенесено в архів":v==="replied"?"Позначено: відповіли":"Повернено в «Потрібна відповідь»"))},
 orowexp:()=>{const r=$("#od-"+id);if(!r)return;r.hidden=!r.hidden;el.setAttribute("aria-expanded",!r.hidden);el.classList.toggle("open",!r.hidden);el.closest("tr").classList.toggle("expanded",!r.hidden)},
 oask:()=>{const o=this.ordersData.find(x=>x.id===+id),k=el.dataset.k,q=this.OASK[k];if(!o||!q)return;this.ask({title:q[0]+" "+o.order_no+"?",html:`<p>${q[1]}</p>`,ok:q[2]}).then(y=>y&&this.click(k,{dataset:{id},closest:()=>null,parentNode:null},{preventDefault(){},stopPropagation(){}}))},
 oconfirm:()=>{const o=this.ordersData.find(x=>x.id===+id);if(!o)return;this.ask({title:"Підтвердити замовлення "+o.order_no+"?",html:this.askOrder(o)+`<p>Покупець побачить статус <b>Preparing</b>. Відправити треба до <b>${this.day(this.shipBy(o))}</b>.</p>`,ok:"Так, підтвердити"}).then(y=>y&&this.orderUpdate(+id,{status:"confirmed"},"Замовлення підтверджено ✓"))},
 ocancel:()=>{const o=this.ordersData.find(x=>x.id===+id);if(!o)return;const paid=["paid","partially_refunded"].includes(o.payment_status);this.ask({title:"Скасувати замовлення "+o.order_no+"?",html:this.askOrder(o)+`<p>Товари повернуться на склад. Скасування не можна відмінити.</p>${paid?'<p class="askwarn">Замовлення оплачене — не забудьте повернути кошти покупцю (блок «Оплата»).</p>':""}`,ok:"Так, скасувати",danger:true}).then(y=>y&&this.orderUpdate(+id,{status:"cancelled"},"Замовлення скасовано"))},
 odeliver:()=>{const o=this.ordersData.find(x=>x.id===+id);if(!o)return;this.ask({title:"Позначити "+o.order_no+" доставленим?",html:`<p>Дата доставки — сьогодні. У покупця відкриється повернення на ${parseFloat(S.settings.returnDays)||14} днів.</p>`,ok:"Так, доставлено"}).then(y=>y&&this.orderUpdate(+id,{status:"completed"},"Позначено доставленим ✓"))},
 delayForm:()=>{const r=$("#delay-"+id);if(r){r.hidden=!r.hidden;if(!r.hidden){r.scrollIntoView({block:"nearest",behavior:"smooth"});r.querySelector("[name=eta]").focus()}}},
 etaMove:()=>{const r=$("#etamove-"+id);if(r){r.hidden=!r.hidden;if(!r.hidden)r.querySelector("[name=eta]").focus()}},
 shipForm:()=>{const r=$("#ship-"+id);if(r){r.hidden=!r.hidden;if(!r.hidden){r.scrollIntoView({block:"center",behavior:"smooth"});r.querySelector("[name=tracking]").focus({preventScroll:true})}}},
 shipCancel:()=>{const r=$("#ship-"+id);if(r)r.hidden=true},
 slip:()=>this.slip(id),
 print:()=>window.print(),
 slipClose:()=>{document.body.classList.remove("printing");const p=$("#printArea");if(p)p.innerHTML=""},
 reloadOrders:()=>{this.afterOrderChange(id)},
 };H[a]&&H[a]()},
submit(k,f){
 if(k==="seoprod"){const p=prod(f.dataset.id);if(!p)return;p.seoTitle=f.t.value.trim();p.seoDesc=f.d.value.trim();p.imgAlt=f.a.value.trim();save();toast("SEO збережено ✓");render();return}
 if(k==="seocat"){const c=catOf(f.dataset.id);if(!c)return;c.seoTitle=f.t.value.trim();c.seoDesc=f.d.value.trim();save();toast("SEO категорії збережено ✓");render();return}
 if(k==="seoverify"){if(!this.isOwner())return;const bad=[],T={};for(const n of["verifyGoogle","verifyBing","verifyPinterest"]){const raw=f[n].value.trim(),t=this.seoVToken(raw);if(raw&&!t){bad.push(n);f[n].focus()}T[n]=t}
  const L=f.seoSameAs.value.split(/\n+/).map(x=>x.trim()).filter(Boolean),badU=L.filter(u=>!/^https:\/\/[^\s"<>]+$/.test(u));if(badU.length)return toast("Посилання мають починатися з https:// — перевірте: "+badU[0]);if(bad.length)return toast("Не схоже на код підтвердження — скопіюйте тег ще раз");Object.assign(S.settings,T);S.settings.seoSameAs=L.join("\n");save();toast("Збережено ✓ На сайті з’явиться протягом години");render();return}
 if(k==="seosite"){S.settings.seoTitle=f.t.value.trim();S.settings.seoDescription=f.d.value.trim();save();toast("SEO головної збережено ✓");render();return}
 if(k==="mkt")return this.mktSave(f);
 if(k==="dashrange")return this.dashRange(f);
 if(k==="supadd")return this.supAdd(f);
 if(k==="supplier")return this.supplierSave(f);
 if(k==="supo")return this.supoSave(f);
 if(k==="utm")return this.utmSave(f);
 if(k==="ocmail"&&(f.querySelector("[name=via]:checked")||{}).value==="chat"){const o=this.ordersData.find(x=>x.id===+f.dataset.id),body=f.body.value.trim(),tid=f.dataset.thread;if(!tid)return toast("Чат недоступний");if(!body)return toast("Напишіть повідомлення");
  const text=(o&&!body.includes(o.order_no)?`[Order ${o.order_no}] `:"")+body;if(!confirm("Надіслати повідомлення в чат покупця?"))return;const b=f.querySelector(".ocsend");b.disabled=true;
  sb.from("chat_messages").insert({thread_id:tid,sender:"seller",body:text.slice(0,2000)}).then(({error})=>{b.disabled=false;if(error)return toast("⚠︎ "+error.message);toast("Надіслано в чат ✓");f.body.value=""});return}
 if(k==="ocmail"){const o=this.ordersData.find(x=>x.id===+f.dataset.id),c=(o||{}).customer||{};if(!c.email)return toast("У замовленні немає email");if(!f.body.value.trim())return toast("Напишіть текст листа");location.href=`mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent(f.subject.value.trim())}&body=${encodeURIComponent(f.body.value)}`;return}
 if(k==="opay"||k==="orefund"||k==="ocomp"||k==="oaddr"||k==="odelay")return this.orderSubmit(k,f);
 if(k==="retref")return this.retRefundSubmit(f);
 if(k==="chatreply"){const body=f.body.value.trim(),id=f.dataset.id,P=this.chatPend[id]||[];if(!body&&!P.length)return;const b=f.querySelector("button.primary");b.disabled=true;
  (async()=>{let files=[];try{if(P.length){b.textContent="Завантаження…";files=await this.chatAdmUpload(id)}}catch(e){b.disabled=false;b.textContent="Надіслати";return toast("⚠︎ "+(e.message||e))}b.textContent="Надіслати";
   const{error}=await sb.from("chat_messages").insert({thread_id:id,sender:"seller",body,...(files.length?{files}:{})});b.disabled=false;if(error)return toast("⚠︎ "+error.message);
   P.forEach(x=>x.thumb&&URL.revokeObjectURL(x.thumb));this.chatPend[id]=[];f.body.value="";this.chatSig="";this.fillChat(id)})();return}
 if(k==="ret"){const id=+f.dataset.id,o=this.ordersData.find(x=>x.id===id);if(!o)return;const reason=f.reason.value+(f.note.value.trim()?": "+f.note.value.trim():"");
  const amt=f.rmode?this.refundAmt(f,o):0;if(amt===null)return;const stripe=amt&&String(o.payment_ref||"").startsWith("pi_"),note=(f.rnote&&f.rnote.value.trim())||"";
  if(!confirm(`Оформити повернення ${o.order_no}?\nПричина: ${reason}\nТовари повернуться на склад.${amt?`\n\nПовернути покупцю ${money(amt)}${amt<this.payLeft(o)?" (часткове)":" (повне)"}${stripe?" на картку через Stripe":""}.`:this.isPaidO(o)?"\n\nКошти зараз не повертаються.":""}`))return;
  const b=f.querySelector("button.primary");b.disabled=true;
  sb.from("orders").update({status:"returned",return_reason:reason,...(amt&&!stripe?this.refundPatch(o,amt,note):{})}).eq("id",id).then(async({error})=>{b.disabled=false;if(error)return toast("⚠︎ "+error.message);
   toast("Повернення оформлено · товари повернено на склад"+(amt&&!stripe?" · кошти "+money(amt):""));refreshAdminCatalog();if(stripe)await this.stripeRefund(id,amt);else this.afterOrderChange(id)});return}
 if(k==="ship")return this.shipSubmit(f);
 if(k==="ocitems")return this.ocitemsSubmit(f);
 if(k==="expadd")return this.expAdd(f);
 if(k==="finrates")return this.finRates(f);
 if(k==="fincats")return this.finCats(f);
 if(k==="ocosts")return this.costSave(f);
 if(k==="tpl")return this.tplSave(f);
 if(k==="artup")return this.artUpdate(f);
 if(k==="artw")return this.artWSave(f);
 if(k==="artset")return this.artSet(f);
 if(k==="chlink")return this.chLink(f);
 if(k==="opur")return this.purSave(f);
 if(k==="oetamove")return this.etaMoveSubmit(f);
 if(k==="tgToken"){const tok=f.token.value.trim();const b=f.querySelector("button");b.disabled=true;sb.rpc("seller_set_telegram_token",{token:tok}).then(({data,error})=>{b.disabled=false;if(!error&&data==="same"){f.reset();toast("Цей токен уже збережено — підключення не змінилось");Admin.tgStatus();return}if(error)return toast(/BAD_TOKEN/.test(error.message)?"⚠︎ Це не схоже на токен бота. Скопіюйте його з @BotFather повністю.":"⚠︎ "+error.message);f.reset();toast("Токен збережено. Тепер крок 3.");Admin.tgStatus()});return}
 if(k==="aprodfilter"){const fd=new FormData(f),n=new URLSearchParams();fd.get("q")&&n.set("q",fd.get("q"));fd.get("cat")&&n.set("cat",fd.get("cat"));fd.get("sup")&&n.set("sup",fd.get("sup"));const cs=new URLSearchParams(location.hash.split("?")[1]||"").get("stock");cs&&n.set("stock",cs);const so=fd.get("sort");so&&so!==(cs?"stock":"new")&&n.set("sort",so);location.hash="#/admin/products"+(n.toString()?"?"+n:"");return}
 if(k==="msreply")return this.msReply(f);
 if(k==="ordbar"){const fr=f.from.value,to=f.to.value;if(!fr&&!to)return toast("Вкажіть дати");location.hash=this.ordHref({period:"custom",from:fr&&to&&fr>to?to:fr,to:fr&&to&&fr>to?fr:to,page:""});return}
 if(k==="attrsave")return this.attrSubmit(f);
 if(k==="teaminv")return this.teamInvite(f);
 if(k==="catmeta"){const c=catOf(f.id.value);if(!c)return;if(f.subtitle)c.subtitle=f.subtitle.value.trim().slice(0,160);c.desc=f.desc.value.trim().slice(0,700);if(c.parent&&f.querySelector("[name=also]"))c.also=[...f.querySelectorAll("[name=also]:checked")].map(x=>x.value).filter(x=>x!==c.parent&&catOf(x)&&!catParent(catOf(x)));if(FILTERS().length)this.catFiltSave(c,[...f.querySelectorAll("[name=flt]:checked")].map(x=>x.value));this.catMetaOpen.delete(c.id);save();render();toast("Збережено ✓");return}
 if(k==="catadd"){const n=f.name.value.trim().slice(0,80);if(!n)return;const par=f.parent&&catOf(f.parent.value)&&!catParent(catOf(f.parent.value))?f.parent.value:"";let id=translit(n)||uid();if(catOf(id))id+="-"+uid().slice(0,3);S.categories.push({id,name:n,image:"",parent:par});save();chrome();render();toast(par?"Підкатегорію додано":"Категорію додано");return}
 if(k==="settings"){const fd=new FormData(f),NUM={shipStandard:15,shipExpress:25,returnDays:14},R={};let bad="";
  String(fd.get("taxRatesText")||"").split(/[\n;]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>{const m=x.toUpperCase().match(/^([A-Z]{2})\s*[=:\s]\s*(\d+(?:[.,]\d+)?)\s*%?$/);const r=m&&+m[2].replace(",",".");if(!m||r>20)bad=bad||x;else R[m[1]]=r});
  for(const[key,re,msg]of[["metaPixel",/^\d{8,20}$/,"Meta Pixel ID — це лише цифри (15–16 знаків)"],["tiktokPixel",/^[A-Z0-9]{8,30}$/i,"TikTok Pixel ID — латинські літери й цифри"]]){const v=String(fd.get(key)??"").trim();if(fd.has(key)&&v&&!re.test(v)){const i=f.querySelector(`[name=${key}]`);i&&i.focus();return toast("⚠︎ "+msg+". Нічого не збережено.")}}
  for(const[key]of SOC){const v=String(fd.get(key)??"").trim();if(fd.has(key)&&v&&!socialUrl(key,v)){const i=f.querySelector(`[name=${key}]`);i&&i.focus();return toast("⚠︎ Не схоже на посилання "+key+": «"+v+"». Вкажіть @нік або повне посилання https://… Нічого не збережено.")}}
  if(bad){const t=f.querySelector("[name=taxRatesText]");t&&t.focus();return toast("⚠︎ Не зрозумів рядок податку «"+bad+"». Формат: FL=7 (до 20%). Нічого не збережено.")}
  /* only the fields changed in this form: the rest may have been changed elsewhere since the page was opened */
  /* a checkbox goes with a hidden «0» of the same name, the last sent value wins */
  const el=n=>f.elements[n],of=n=>[...f.elements].filter(x=>x.name===n),last=a=>a.length?a[a.length-1]:"",base=n=>last(of(n).map(x=>x.tagName==="SELECT"?([...x.options].find(o=>o.defaultSelected)||x.options[0]||{}).value:x.type==="checkbox"?(x.defaultChecked?x.value:null):x.defaultValue).filter(x=>x!=null)),nl=x=>String(x).replace(/\r\n/g,"\n"),ch=n=>nl(last(fd.getAll(n)))!==nl(base(n));
  const was=f._was||{},gone=[];for(const key of new Set(fd.keys()))if(key!=="taxRatesText"&&ch(key)&&key in was&&JSON.stringify(S.settings[key])!==was[key])gone.push(key);
  if(gone.length&&!confirm("Поки ви редагували, це вже змінили в іншій вкладці або інший користувач: "+gone.map(x=>Seller.setName(x)).join(", ")+".\n\nOK — записати ваш варіант. «Скасувати» — нічого не зберігати (сторінку можна оновити й побачити новий текст)."))return;
  for(const[key,v]of fd.entries()){if(key==="taxRatesText"||!ch(key))continue;if(key in NUM){const n=Number(String(v).replace(",","."));S.settings[key]=v===""||isNaN(n)||n<0?NUM[key]:n}else if(key==="expressOn"||key==="taxShipping"||key==="paymentsOn"||key==="devMode")S.settings[key]=v==="1";else S.settings[key]=String(v)}
  if(el("taxRatesText")&&ch("taxRatesText"))S.settings.taxRates=R;
  [...f.elements].forEach(x=>{if(!x.name)return;if(x.tagName==="SELECT")[...x.options].forEach(o=>o.defaultSelected=o.selected);else if(x.type==="checkbox"||x.type==="radio")x.defaultChecked=x.checked;else if(x.type!=="file"&&x.type!=="hidden")x.defaultValue=x.value});f._was=Object.fromEntries(Object.entries(S.settings).map(([k,v])=>[k,JSON.stringify(v)]));
  save();chrome();toast("Зберігаю налаштування…");return}
 if(k==="product"){const fd=new FormData(f);const name=String(fd.get("name")).trim(),price=fd.get("price");
  f.name.style.borderColor=name?"":"#c0563a";f.price.style.borderColor=price!==""?"":"#c0563a";
  if(!name||price===""){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Вкажіть назву й ціну</div>';return}
  const sk=fd.getAll("sk"),sv=fd.getAll("sv"),on=fd.getAll("on"),ov=fd.getAll("ov");
  const options=on.map((n,i)=>({name:n.trim().slice(0,40),values:[...new Set(String(ov[i]||"").split(",").map(x=>x.trim().slice(0,40)).filter(Boolean))].slice(0,20)})).filter(o=>o.name&&o.values.length).slice(0,5);
  if(new Set(options.map(o=>o.name.toLowerCase())).size!==options.length){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Назви параметрів варіантів мають бути різними</div>';return}
  const data={name,brand:String(fd.get("brand")||"").trim().slice(0,60),brandShow:!!fd.get("brandShow"),short:String(fd.get("short")).trim(),highlights:hlLines(fd.get("highlights")).join("\n"),desc:String(fd.get("desc")).trim(),price:Number(price),oldPrice:fd.get("oldPrice")?Number(fd.get("oldPrice")):null,stock:Math.max(0,parseInt(fd.get("stock"))||0),sku:String(fd.get("sku")).trim(),cat:fd.get("cat"),active:!!fd.get("active"),featured:!!fd.get("featured"),supplierId:String(fd.get("supplierId")||""),supplierSku:String(fd.get("supplierSku")||"").trim().slice(0,80),cost:fd.get("cost")===""||fd.get("cost")==null?null:Math.max(0,Math.round(Number(fd.get("cost"))*100)/100),supplierUrl:"",supplierLinks:[],attrs:this.attrCollect(f),images:[...this.draft.images],specs:sk.map((x,i)=>[x.trim(),(sv[i]||"").trim()]).filter(s=>s[0]||s[1]),options,variants:this.vCollect(f)};
  if(f.vOn&&f.vOn.checked){if(!data.variants.length){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Увімкнено окремі варіанти, але немає жодного параметра зі значеннями</div>';return}const ds=data.variants.map(v=>(v.sku||"").toLowerCase()).filter(Boolean);if(new Set(ds).size!==ds.length){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">SKU варіантів мають бути різними</div>';return}data.stock=data.variants.reduce((a,v)=>a+v.stock,0)}
  {const sf=String(fd.get("shipFee")??"").trim();if(sf!==""&&!(+sf>=0&&+sf<=1000)){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Доставка: від 0 до 1000</div>';return}data.shipFee=sf===""?null:Math.round(+sf*100)/100}
  {const on=!!fd.get("mto"),k=+fd.get("leadu")||1,a=parseInt(fd.get("lead1")),b=parseInt(fd.get("lead2")),mx=120/k;data.leadMin=null;data.leadMax=null;if(on){if(!(a>=1&&b>=a&&b<=mx)){$("#pErr").innerHTML=`<div class="note" style="margin-bottom:10px">Термін виготовлення: від 1 до ${mx}, друге число не менше першого</div>`;f.lead1.focus();return}data.leadMin=a*k;data.leadMax=b*k}}
  {const l=this.lnkRead(f);if(l.bad){l.bad.focus();$("#pErr").innerHTML=`<div class="note" style="margin-bottom:10px">${esc(l.msg)}</div>`;return}data.supplierLinks=l.list;data.supplierUrl=l.list.length?l.list[0].url:""}
  if(data.supplierSku){const dup=S.products.find(x=>x.id!==this.draft._for&&(x.supplierSku||"").toLowerCase()===data.supplierSku.toLowerCase()&&(x.supplierId||"")===data.supplierId);if(dup&&!confirm(`SKU постачальника «${data.supplierSku}» уже є в товарі «${dup.name}». Все одно зберегти?`))return}
  {const ww=parseFloat(fd.get("wallW")),wh=parseFloat(fd.get("wallH")),img=(this.draft.wall&&"img" in this.draft.wall)?this.draft.wall.img:((S.products.find(x=>x.id===this.draft._for)||{}).wall||{}).img||"";
   if((ww||wh)&&!(ww>=1&&ww<=400&&wh>=1&&wh<=400)){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Примірка на стіні: ширина й висота — від 1 до 400 дюймів</div>';f.wallW.focus();return}
   if(ww&&wh&&!img){$("#pErr").innerHTML='<div class="note" style="margin-bottom:10px">Примірка на стіні: завантажте фото товару без фону або очистіть розміри</div>';return}
   data.wall=ww&&wh&&img?{w:ww,h:wh,img}:null}
  const id=this.draft._for;
  if(data.active&&!(id!=="new"&&prod(id).active)){const I=this.pIssues(data);if(I.length&&!confirm(`Опублікувати товар на сайті?\n\nЩо ще не заповнено:\n${I.map(x=>"• "+x).join("\n")}\n\nOK — опублікувати як є, «Скасувати» — повернутися й доповнити.`))return}
  if(id!=="new"){const p0=prod(id),ch=this.prodDiff(p0,data);if(!ch.length){toast("Змін немає — нічого не збережено");return}
   if(!confirm(`Зберегти зміни в товарі «${p0.name}»?\n\n${ch.map(x=>"• "+x).join("\n")}`))return}
  if(id==="new"){S.products.push({id:uid(),created:Date.now(),...data})}else Object.assign(prod(id),data);this.edDirty=false;
  this.draft=null;save();toast(id==="new"?"Товар створено ✓":"Зміни збережено ✓");location.hash="#/admin/products"}},
};
/* re-encode an image blob as JPEG (white background) — for catalogs that do not take WebP */
async function jpegOf(blob){const bm=await createImageBitmap(blob),c=document.createElement("canvas");c.width=bm.width;c.height=bm.height;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);bm.close&&bm.close();return await new Promise(r=>c.toBlob(r,"image/jpeg",.88))}
/* like toDataURL, but keeps transparency (no white background): WebP with alpha, PNG where WebP can't be encoded */
function toDataURLAlpha(file,max){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);const wp=c.toDataURL("image/webp",.9);res(wp.startsWith("data:image/webp")?wp:c.toDataURL("image/png"))};im.src=r.result};r.readAsDataURL(file)})}
function toDataURL(file,max){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);/* WebP where the browser can encode it (Chrome, Edge, Firefox) — ~30% lighter than JPEG; otherwise JPEG */const wp=c.toDataURL("image/webp",.82);res(wp.startsWith("data:image/webp")?wp:c.toDataURL("image/jpeg",.84))};im.src=r.result};r.readAsDataURL(file)})}
function download(name,text,type){const b=new Blob([text],{type});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function translit(s){const m={а:"a",б:"b",в:"v",г:"h",ґ:"g",д:"d",е:"e",є:"ie",ж:"zh",з:"z",и:"y",і:"i",ї:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ь:"",ю:"iu",я:"ia","'":"","’":""};return s.toLowerCase().split("").map(c=>m[c]??c).join("").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,30)}

document.addEventListener("keydown",e=>{const f=e.target.closest&&e.target.closest('[data-form="chatreply"]');if(f&&e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();f.requestSubmit()}});
/* close an open «Дії ▾» menu when clicking elsewhere or after picking an item */
document.addEventListener("click",e=>{document.querySelectorAll(".actmenu[open]").forEach(d=>{if(!d.contains(e.target)||e.target.closest(".actlist"))d.removeAttribute("open")})});
/* contact panel: switching between chat and email */
document.addEventListener("change",e=>{const t=e.target;if(t.matches&&t.matches('[data-form="ocmail"] [name=via]'))Admin.ocVia(t.form)});
