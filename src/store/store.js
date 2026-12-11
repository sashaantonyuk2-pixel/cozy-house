/* ===== storefront (index.html) ===== */
const EMBED=JSON.parse(document.getElementById("store-data").textContent||"null");

/* ===== data: embedded snapshot + live database ===== */
function save(){} /* storefront keeps cart/favs in the browser; Seller Central syncs to the database */
async function load(){
 const cached=LS.get("catalog",null);
 S=normalize(cached&&cached.products?cached:(EMBED?JSON.parse(JSON.stringify(EMBED)):demoState()));
 S.products.forEach(p=>{p.images=(p.images||[]).map(u=>String(u).startsWith("photo:")?PHOTO[u.slice(6)]||"":u)});
 refreshCatalog();
}
async function refreshCatalog(){
 if(!sb)return;
 try{const st=await fetchCatalog();const changed=JSON.stringify(st)!==JSON.stringify(S);S=st;LS.set("catalog",st);
  if(changed){chrome();if(!/^#\/(checkout|account|order)/.test(location.hash))render()}}
 catch(e){console.warn("catalog load failed",e&&e.message)}}

/* ===== visitor state ===== */
let cart=LS.get("cart",[]),favs=LS.get("favs",[]);
/* options (variants): p.options=[{name:"Color",values:["Sage","Oat"]}], cart line {id,qty,opt:{Color:"Sage"}} */
function cartLines(){return cart.map(l=>({...l,k:lkey(l),p:prod(l.id)})).filter(l=>l.p&&l.p.active&&optOk(l,l.p)&&(!hasVar(l.p)||varOf(l.p,l.opt))).map(l=>({...l,pr:vPrice(l.p,l.opt),sku:vSku(l.p,l.opt)}))}
/* «max N of one item per order» (Seller Central → Налаштування → Замовлення; default 5, 0 = no limit) — all variants of a product together */
function qtyLimit(){const v=String((S.settings||{}).maxQtyPerItem??"").trim(),n=/^\d+$/.test(v)?+v:5;return n>0?n:Infinity}
function lineMax(l){const p=prod(l.id);if(!p)return 0;const k=lkey(l),others=cart.filter(x=>x.id===l.id&&lkey(x)!==k).reduce((s,x)=>s+x.qty,0),byLimit=Math.max(0,qtyLimit()-others);
 if(hasVar(p))return Math.min(vStock(p,l.opt),byLimit);return Math.min(Math.max(0,p.stock-others),byLimit)}
const limitMsg=()=>`Limit ${qtyLimit()} per order for this item`;
/* a cart saved before the limit (or before the shop lowered it) is trimmed to the limit, once settings are known */
function clampCart(){const lim=qtyLimit();if(lim===Infinity||!cart.length)return;const tot={};let cut=false;
 cart.forEach(l=>{const used=tot[l.id]||0,ok=Math.max(0,Math.min(l.qty,lim-used));if(ok<l.qty){l.qty=ok;cut=true}tot[l.id]=used+l.qty});
 if(cut){cart=cart.filter(l=>l.qty>0);setCart(cart);toast(`Some quantities were lowered — limit ${lim} per order for each item`)}}
const lineByKey=k=>cart.find(x=>lkey(x)===k);
/* "Buy now": checkout of a single item without touching the cart */
let buyNow=LS.get("buynow",null);
const isBuyNow=()=>/[?&]buy=1/.test(location.hash)&&!!buyNow&&!!prod(buyNow.id);
function coLines(){return isBuyNow()?[{...buyNow,k:lkey(buyNow),p:prod(buyNow.id)}].filter(l=>l.p&&l.p.active&&optOk(l,l.p)&&(!hasVar(l.p)||varOf(l.p,l.opt))).map(l=>({...l,pr:vPrice(l.p,l.opt),sku:vSku(l.p,l.opt)})):cartLines()}
const coTotal=()=>coLines().reduce((s,l)=>s+l.pr*l.qty,0);
function startBuyNow(id,q,opt){const p=prod(id),sk=vStock(p,opt);if(!p||sk<=0)return toast("No more in stock");Trk.cart(id,q);if((q||1)>qtyLimit())toast(limitMsg());buyNow={id,qty:Math.max(1,Math.min(sk,qtyLimit(),q||1)),...(opt?{opt}:{})};LS.set("buynow",buyNow);closeLayers(true);location.hash="#/checkout?buy=1"}
const lImg=l=>{const i=vImg(l.p,l.opt);return i!=null?l.p.images[i]:img0(l.p)};
function cartTotal(){return cartLines().reduce((s,l)=>s+l.pr*l.qty,0)}
function setCart(c){cart=c;LS.set("cart",cart);badges();addSync()}
/* card cart buttons: white = normal, beige = hover, green with a check = this product is in the cart */
const inCart=id=>cart.some(l=>l.id===id&&l.qty>0);
function addSync(){document.querySelectorAll(".addbtn[data-id]").forEach(b=>{const on=inCart(b.dataset.id);if(on&&!b.classList.contains("in")){b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),400)}b.classList.toggle("in",on);b.setAttribute("aria-label",on?"In cart — add one more":t("addToCart"));b.title=on?"In cart":t("addToCart")})}
function addToCart(id,q=1,opt=null){const p=prod(id);if(!p||p.stock<=0)return;
 if(optList(p).length&&!opt){closeLayers(true);location.hash="#/product/"+id;toast("Please choose "+optList(p).map(o=>o.name.toLowerCase()).join(" and "));return}
 Trk.cart(id,q);
 const nl={id,qty:0,...(opt?{opt}:{})},k=lkey(nl);let l=lineByKey(k);if(!l){l=nl;cart.push(l)}
 const max=lineMax(l),lim=qtyLimit(),inCart=cart.filter(x=>x.id===id).reduce((s,x)=>s+x.qty,0);if(max<=l.qty){if(!l.qty)cart=cart.filter(x=>x!==l);toast(inCart>=lim?"You already have "+lim+" in your cart — "+limitMsg().toLowerCase():max?"You already have all "+max+" in your cart":"No more in stock");return}
 if(l.qty+q>max&&inCart-l.qty+max>=lim)toast(limitMsg());
 l.qty=Math.min(max,l.qty+q);setCart(cart);openCart()}
function optsHtml(p,scope){const L=optList(p);if(!L.length)return"";
 return `<div class="opts" data-scope="${scope}" data-pid="${esc(p.id)}">${L.map((o,i)=>`<fieldset class="optset"><legend>${esc(o.name)}: <b class="optval"></b></legend><div class="optchips">${o.values.map(v=>`<label class="optchip"><input type="radio" name="${scope}-o${i}" value="${esc(v)}" data-oname="${esc(o.name)}" data-act="optpick"><span>${esc(v)}</span></label>`).join("")}</div></fieldset>`).join("")}</div>`}
function readOpts(p,scope){const L=optList(p);if(!L.length)return{ok:true,opt:null};const box=document.querySelector(`.opts[data-scope="${scope}"]`),opt={};
 for(const o of L){const c=box&&[...box.querySelectorAll("input:checked")].find(i=>i.dataset.oname===o.name);if(!c){if(box){box.classList.add("need");const fs=[...box.querySelectorAll(".optset")].find(f=>f.querySelector(`[data-oname="${CSS.escape(o.name)}"]`));fs&&fs.scrollIntoView({block:"center",behavior:"smooth"})}toast("Please choose "+o.name.toLowerCase());return{ok:false}}opt[o.name]=c.value}
 return{ok:true,opt}}

/* variants: chips without stock are struck through; a full choice switches price, stock, SKU and photo */
function optSync(scope){const box=document.querySelector(`.opts[data-scope="${scope}"]`);if(!box)return;const p=prod(box.dataset.pid);if(!p)return;
 const L=optList(p),pick={};box.querySelectorAll("input:checked").forEach(i=>pick[i.dataset.oname]=i.value);
 if(hasVar(p))box.querySelectorAll("input[data-oname]").forEach(i=>{const w={...pick,[i.dataset.oname]:i.value},ok=p.variants.some(v=>Object.keys(w).every(k=>v.o[k]===w[k])&&(+v.stock||0)>0),ch=i.closest(".optchip");ch.classList.toggle("oos",!ok);ch.title=ok?"":t("out")});
 if(!hasVar(p)||!L.every(o=>pick[o.name]!=null))return;
 const pr=vPrice(p,pick),sk=vStock(p,pick),sku=vSku(p,pick),im=vImg(p,pick),disc=p.oldPrice>pr,st=sk<=0?"out":sk<=3?"low":"in"; 
 const root=scope==="qv"?$("#qv"):document;if(!root)return;
 const ph=`<span class="price">${money(pr)}</span>${disc?`<span class="old">${money(p.oldPrice)}</span>`:""}`;
 root.querySelectorAll(scope==="qv"?".pricebox":".buybox .pricebox,.pdmini").forEach(b=>{const btn=b.querySelector(".btn");b.innerHTML=ph;if(btn)b.appendChild(btn)});
 if(scope==="pdp"){const sv=root.querySelector(".pdsave");if(sv)sv.textContent=disc?"You save "+money(p.oldPrice-pr):"";const m=root.querySelector(".pdmeta");if(m){let e=m.querySelector(".pdsku");if(!e){e=[...m.children].find(x=>/^Item /.test(x.textContent))||document.createElement("span");m.appendChild(e)}e.className="pdsku";e.textContent=sku?"Item "+sku:""}}
 else{const e=root.querySelector(".skuline");if(e)e.textContent=sku?"Item # "+sku:""}
 const sEl=root.querySelector(scope==="qv"?".qvi .stock":".buybox .stock");if(sEl){sEl.className="stock "+st;sEl.textContent=st==="out"?t("out"):st==="low"?t("low"):t("inStock")}
 const q=root.querySelector(scope==="qv"?"#qvq":"#pq");if(q){const mx=Math.min(sk,qtyLimit());q.max=Math.max(1,mx);if(+q.value>mx&&mx>0)q.value=mx;q.disabled=sk<=0}
 root.querySelectorAll(scope==="qv"?'[data-act="qvadd"]':'[data-act="addq"]').forEach(b=>{b.disabled=sk<=0;if(!b.dataset.lbl)b.dataset.lbl=b.textContent;b.textContent=sk<=0?t("notAvail"):b.dataset.lbl});
 const bn=root.querySelector('[data-act="buynow"]');if(bn)bn.hidden=sk<=0;
 if(im!=null){const c=root.querySelector(`.car[data-car="${scope}"]`);if(c)carGo(c,im)}
}
/* reviews */
const revsOf=id=>(S.reviews||[]).filter(r=>r.product_id===id);
function rating(id){const R=revsOf(id);return R.length?{avg:R.reduce((s,r)=>s+(+r.rating||0),0)/R.length,n:R.length}:null}
function stars(v,size){const pct=Math.max(0,Math.min(100,v/5*100));return `<span class="stars" role="img" aria-label="${(+v).toFixed(1)} out of 5 stars"${size?` style="font-size:${size}px"`:""}><span class="s-bg" aria-hidden="true">★★★★★</span><span class="s-fg" aria-hidden="true" style="width:${pct}%">★★★★★</span></span>`}
function toggleFav(id){const on=!favs.includes(id);favs=on?[...favs,id]:favs.filter(x=>x!==id);LS.set("favs",favs);badges();favRemote(id,on);document.querySelectorAll(`[data-act="fav"][data-id="${id}"]`).forEach(b=>b.classList.toggle("on",favs.includes(id)))}
function badges(){$("#cartCount").textContent=cart.reduce((s,l)=>s+(prod(l.id)?l.qty:0),0)||"";$("#favCount").textContent=favs.filter(prod).length||""}

/* ===== search (Amazon-style) ===== */
const norm=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const tokens=q=>norm(q).split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean);
const stem=w=>w.length>4&&/(ches|shes|xes|sses)$/.test(w)?w.slice(0,-2):w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w;
function near(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function scoreOf(p,toks){
 const c=catOf(p.cat),name=norm(p.name),cat=norm(c?catLabel(c):""),rest=norm([p.brand,p.short,p.desc,p.sku,...(p.specs||[]).flat()].join(" "));
 const nw=name.split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean),aw=(cat+" "+rest).split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean);
 let s=0;
 for(const t of toks){let b=0;
  const st=stem(t);
  if(nw.some(w=>w.startsWith(t)||stem(w)===st))b=10;else if(name.includes(t))b=7;else if(cat.includes(t))b=6;else if(aw.some(w=>w.startsWith(t)))b=4;
  else if(aw.some(w=>stem(w)===st))b=4;
  else if(t.length>=4&&nw.concat(cat.split(/[^a-z0-9\u0400-\u04ff]+/)).some(w=>w.length>=4&&((st.length>=4&&near(st,stem(w)))||near(t,w)||near(t,w.slice(0,t.length)))))b=2;
  if(!b)return 0;s+=b}
 if(name.startsWith(toks.join(" ")))s+=5;if(p.stock>0)s+=1;if(p.featured)s+=.5;return s}
function searchProducts(q,cat){const toks=tokens(q);if(!toks.length)return[];return visible().filter(p=>inCat(p,cat)).map(p=>[p,scoreOf(p,toks)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function hl(text,toks){let h=esc(text);toks.filter(t=>t.length>1).forEach(t=>{h=h.replace(new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig"),"\u0001$1\u0002")});return h.replace(/\u0001/g,"<mark>").replace(/\u0002/g,"</mark>")}
const shopLink=(q,cat)=>{const n=new URLSearchParams();if(q)n.set("q",q);if(cat)n.set("cat",cat);return"#/shop"+(n.toString()?"?"+n:"")};
const HS={i:-1,items:[]};
const hsIn=()=>$("#hsInput"),hsCat=()=>$("#hsCat"),hsList=()=>$("#hsList");
function hsOpen(html){const l=hsList();l.innerHTML=html;l.hidden=false;hsIn().setAttribute("aria-expanded","true")}
function hsClose(){const l=hsList();if(!l)return;l.hidden=true;l.innerHTML="";HS.i=-1;HS.items=[];hsIn().setAttribute("aria-expanded","false")}
function hsRender(){
 const q=hsIn().value.trim(),cat=hsCat().value;HS.i=-1;HS.items=[];
 const ic='<span class="ic">'+ICON.search+'</span>';
 if(!q){const rec=LS.get("recent",[]);if(!rec.length)return hsClose();
  HS.items=rec.map(r=>shopLink(r,""));
  return hsOpen(`<div class="hs-label"><span>${t("recent")}</span><button type="button" data-act="hsclear">${t("clear")}</button></div>`+rec.map((r,i)=>`<div class="hs-item q" role="option" data-i="${i}">${ic}<span class="tx">${esc(r)}</span><span></span></div>`).join(""))}
 const toks=tokens(q),res=searchProducts(q,cat),top=res.slice(0,6);
 const catIds=[...new Set(res.map(p=>p.cat).filter(Boolean))].filter(id=>id!==cat).slice(0,2);
 let html=`<div class="hs-item q" role="option" data-i="0">${ic}<span class="tx">${t("searchFor")} “<em>${esc(q)}</em>”${cat&&catOf(cat)?` ${t("inCat")} ${esc(catOf(cat).name)}`:""}</span><span></span></div>`;HS.items.push(shopLink(q,cat));
 catIds.forEach(id=>{HS.items.push(shopLink(q,id));html+=`<div class="hs-item q" role="option" data-i="${HS.items.length-1}">${ic}<span class="tx">${esc(q)} <small style="display:inline">${t("inCat")}</small> <em>${esc(catOf(id).name)}</em></span><span></span></div>`});
 if(top.length){html+=`<div class="hs-sep"></div><div class="hs-label"><span>${t("products")}</span></div>`;top.forEach(p=>{HS.items.push("#/product/"+p.id);const c=catOf(p.cat);html+=`<div class="hs-item" role="option" data-i="${HS.items.length-1}"><img src="${esc(img0(p))}" alt=""><span class="tx">${hl(p.name,toks)}<small>${esc(c?c.name:"")}${p.stock<=0?" · "+t("out"):""}</small></span><span class="pr ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span></div>`})}
 else html+=`<div class="hs-empty">${t("noMatch")} “${esc(q)}”</div>`;
 hsOpen(html)}
function hsMove(d){const els=[...hsList().querySelectorAll(".hs-item")];if(!els.length)return;HS.i=(HS.i+d+els.length)%els.length;els.forEach((e,i)=>e.classList.toggle("on",i===HS.i));els[HS.i].scrollIntoView({block:"nearest"})}
function hsGo(href,q){if(q){const r=[q,...LS.get("recent",[]).filter(x=>norm(x)!==norm(q))].slice(0,6);LS.set("recent",r)}hsClose();hsIn().blur();if(location.hash===href)render();else location.hash=href}
function hsSetup(){
 const inp=hsIn(),f=$("#hsearch");
 hsCat().innerHTML=`<option value="">${t("allShort")}</option>`+topCats().map(c=>`<option value="${c.id}">${esc(c.name)}</option>`+subCats(c.id).map(x=>`<option value="${x.id}">\u00a0\u00a0${esc(x.name)}</option>`).join("")).join("");
 hcBuild();
 inp.placeholder=t("searchPh");
 if(f.dataset.ready)return;f.dataset.ready=1;
 inp.addEventListener("input",hsRender);inp.addEventListener("focus",hsRender);
 hsCat().addEventListener("change",()=>{if(inp.value.trim())hsRender()});
 inp.addEventListener("keydown",e=>{if(hsList().hidden&&e.key!=="Enter"){if(e.key==="ArrowDown")hsRender();return}
  if(e.key==="ArrowDown"){e.preventDefault();hsMove(1)}else if(e.key==="ArrowUp"){e.preventDefault();hsMove(-1)}else if(e.key==="Escape"){hsClose()}
  else if(e.key==="Enter"&&HS.i>=0){e.preventDefault();const href=HS.items[HS.i];hsGo(href,href.startsWith("#/shop")?new URLSearchParams(href.split("?")[1]).get("q"):"")}});
 f.addEventListener("submit",e=>{e.preventDefault();const q=inp.value.trim();if(!q&&!hsCat().value)return;hsGo(shopLink(q,hsCat().value),q)});
 hsList().addEventListener("mousedown",e=>{const it=e.target.closest(".hs-item");if(!it)return;e.preventDefault();const href=HS.items[+it.dataset.i];hsGo(href,href.startsWith("#/shop")?new URLSearchParams(href.split("?")[1]).get("q"):"")});
 document.addEventListener("mousedown",e=>{if(!e.target.closest("#hsearch"))hsClose()});
}
/* category list of the search: own menu, because the system one can't show categories and subcategories differently */
function hcBuild(){const m=$("#hcMenu");if(!m)return;const o=(id,n,c)=>`<button type="button" role="option" class="hc-o ${c}" data-hc="${esc(id)}" tabindex="-1">${esc(n)}</button>`;
 m.innerHTML=o("",t("allShort"),"hc-all")+topCats().map(c=>{const L=subCats(c.id);return `<div class="hc-g" role="group" aria-label="${esc(c.name)}">${o(c.id,c.name,"hc-top")}${L.map(x=>o(x.id,x.name,"hc-sub")).join("")}</div>`}).join("");hcLabel()}
function hcLabel(){const b=$("#hcBtn"),c=catOf(hsCat().value),n=c?c.name:t("allShort");if(!b)return;b.firstElementChild.textContent=n;b.setAttribute("aria-label","Search in category: "+n);
 document.querySelectorAll("#hcMenu .hc-o").forEach(x=>x.setAttribute("aria-selected",x.dataset.hc===(c?c.id:"")))}
function hcClose(focus){const m=$("#hcMenu");if(!m||m.hidden)return;m.hidden=true;$("#hcBtn").setAttribute("aria-expanded","false");if(focus)$("#hcBtn").focus()}
function hcOpen(){const m=$("#hcMenu");hsClose();hcLabel();m.hidden=false;m.scrollTop=0;$("#hcBtn").setAttribute("aria-expanded","true");const x=m.querySelector('[aria-selected="true"]')||m.firstElementChild;x.focus({preventScroll:true});x.scrollIntoView({block:"nearest"})}
function hcPick(id){hsCat().value=id;hcLabel();hcClose();hsIn().focus();hsCat().dispatchEvent(new Event("change"))}
document.addEventListener("click",e=>{if(e.target.closest("#hcBtn")){if($("#hcMenu").hidden)hcOpen();else hcClose(true);return}const o=e.target.closest(".hc-o");if(o)return hcPick(o.dataset.hc);if(!e.target.closest("#hcMenu"))hcClose()});
document.addEventListener("keydown",e=>{const m=$("#hcMenu");if(e.target.id==="hcBtn"&&m.hidden&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();return hcOpen()}
 if(!m||m.hidden)return;if(e.key==="Escape"){e.preventDefault();return hcClose(true)}if(e.key==="Tab")return hcClose();
 const L=[...m.querySelectorAll(".hc-o")],i=L.indexOf(document.activeElement);let n=-1;
 if(e.key==="ArrowDown")n=Math.min(L.length-1,i+1);else if(e.key==="ArrowUp")n=Math.max(0,i-1);else if(e.key==="Home")n=0;else if(e.key==="End")n=L.length-1;
 else if(e.key.length===1&&/\S/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&i>=0){const k=e.key.toLowerCase();n=L.findIndex((x,j)=>j>i&&x.textContent.toLowerCase().startsWith(k));if(n<0)n=L.findIndex(x=>x.textContent.toLowerCase().startsWith(k))}
 if(n>=0){e.preventDefault();L[n].focus()}});
function hsSync(path,q){if(path==="/shop"){hsIn().value=q.get("q")||"";hsCat().value=q.get("cat")||""}else if(path==="/"){hsIn().value="";hsCat().value=""};hcLabel();hcClose()}

/* ===== home: «Shop by category» mosaic. Lays out any number of categories without a lonely tile:
   5, 7, 9–11 → a big first tile + 4 or 6 small ones (+ one stretched row); otherwise rows (≤4 → one row, 6 → 3+3, else rows of 4);
   an incomplete last row stretches to full width. Phone: big tile full width, then 2 per row, odd last tile full width. ===== */
/* filters and footer show only categories with something inside (the menu, the search list and the home tiles show all): active products or an open made-to-order page (paintings, weaving) */
const artOfCat=id=>Object.keys(ART_K).find(k=>ART_K[k].cat===id&&Paint.on(k));
const catOpen=c=>visible().some(p=>inCat(p,c.id))||!!artOfCat(c.id)||subCats(c.id).some(x=>artOfCat(x.id));
const openCats=()=>{const L=topCats().filter(catOpen);return L.length?L:topCats()};
const openSubs=id=>subCats(id).filter(catOpen);
function catMosaic(L){const n=L.length;if(!n)return"";
 const tile=(c,cls)=>`<a class="ctile ${cls||""}" href="#/shop?cat=${c.id}"><img src="${esc(catImg(c))}" alt="" loading="lazy"><span class="ctname">${esc(c.name)}</span></a>`;
 const big=[5,7,9,10,11].includes(n),k=n===5?4:6;let html="",rest=L,idx=0;
 const oddLast=i=>{const small=big?n-1:n;return small%2===1&&i===n-1?"wide-m":""};
 if(big){html+=`<div class="cm-top cm-k${k}">${tile(L[0],"big")}<div class="cm-small">${L.slice(1,1+k).map((c,j)=>tile(c,oddLast(1+j))).join("")}</div></div>`;rest=L.slice(1+k);idx=1+k}
 /* balanced rows of up to 4: 6 → 3+3, 13 → 4+3+3+3 — never a row with a single tile */
 const m=rest.length,r=Math.ceil(m/4),sizes=Array.from({length:r},(_,i)=>Math.floor(m/r)+(i<m%r?1:0));let i=0;
 sizes.forEach(sz=>{html+=`<div class="cm-row">${rest.slice(i,i+sz).map((c,j)=>tile(c,oddLast(idx+i+j))).join("")}</div>`;i+=sz});
 return `<div class="catmosaic">${html}</div>`}
/* ===== category photos: gentle zoom — on hover (mouse) and once when the card scrolls into view (touch screens) ===== */
let catIO=null;
function catZoom(){const L=document.querySelectorAll(".cat:not(.zin),.ctile:not(.zin)");if(!L.length)return;
 if(!("IntersectionObserver" in window)||!matchMedia("(hover:none)").matches)return;
 catIO=catIO||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("zin");catIO.unobserve(e.target)}}),{threshold:.55});
 L.forEach(c=>catIO.observe(c))}
/* ===== home: perks row under the banner — compact link cards with line icons (support opens the chat) ===== */
const PERK_SVG=Object.fromEntries(Object.entries({
 truck:'<path d="M3 6.5h10.5v10H3z"/><path d="M13.5 10H18l3 3.2v3.3h-7.5"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17.2" cy="17.6" r="1.9"/>',
 shield:'<path d="M12 3l7.5 3v5.6c0 4.4-3.2 7.8-7.5 9.4-4.3-1.6-7.5-5-7.5-9.4V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
 box:'<path d="M20 11.5V7.8L12 3.2 4 7.8v8.8l8 4.6 1.5-.9"/><path d="m4 7.8 8 4.6 8-4.6M12 12.4v8.8M8 5.5l8 4.6"/><path d="m16 18 2 2 3.5-3.5"/>',
 care:'<path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><path d="M4 14.5h2a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 6 20.5a2 2 0 0 1-2-2zM20 14.5h-2a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5 2 2 0 0 0 2-2z"/>'
}).map(([k,d])=>[k,`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`]));
const PERKS=[["truck","perk1","#/delivery"],["shield","perk2","#/delivery"],["box","perk3","#/returns"],["care","perk4",""]];
/* ===== checkout: payment method placeholders (Apple Pay, Google Pay, card) — inactive until online payments are switched on.
   The card fields are disabled and have no name: nothing is collected or sent. The order is placed with the payment-link method. ===== */
function payStub(method){const soon='<span class="paysoon">Coming soon</span>';
 return `<input type="hidden" name="payment" value="${esc(method)}">
 <div class="paystub" aria-disabled="true">
  <div class="paywallets"><button type="button" class="paywallet apple" disabled aria-label="Apple Pay (coming soon)">${PAY_SVG.applepay}${soon}</button><button type="button" class="paywallet google" disabled aria-label="Google Pay (coming soon)">${PAY_SVG.googlepay}${soon}</button></div>
  <div class="payor"><span>or pay with card</span></div>
  <div class="paycardwrap">${soon}<fieldset class="paycard" disabled><legend class="sr-only">Card details (coming soon)</legend>
   <div class="paycardrow"><input class="field" placeholder="1234 1234 1234 1234" autocomplete="off" aria-label="Card number" inputmode="none"><span class="paycardbrands">${PAY_SVG.visa}${PAY_SVG.mastercard}</span></div>
   <div class="paycardrow2"><input class="field" placeholder="MM / YY" autocomplete="off" aria-label="Expiry date" inputmode="none"><input class="field" placeholder="CVC" autocomplete="off" aria-label="CVC" inputmode="none"></div>
  </fieldset></div>
 </div>
 <div class="paynow"><div><b>For now: we’ll email you a secure payment link</b><br><span class="small muted">Place your order and we’ll send a link to pay by card within a few hours. Apple Pay, Google Pay and card checkout here are coming soon.</span></div></div>`}
/* ===== footer: payment method badges (drawn in code, no external images): Mastercard, Visa, PayPal, Apple Pay, Google Pay ===== */
const PAY_SVG={
 visa:`<svg viewBox="0 0 38 24" role="img" aria-label="Visa"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="16.2" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="900" font-style="italic" fill="#1a1f71" letter-spacing=".3">VISA</text></svg>`,
 mastercard:`<svg viewBox="0 0 38 24" role="img" aria-label="Mastercard"><rect width="38" height="24" rx="4" fill="#fff"/><circle cx="15.5" cy="12" r="6.6" fill="#eb001b"/><circle cx="22.5" cy="12" r="6.6" fill="#f79e1b"/><path d="M19 6.4a6.6 6.6 0 0 1 0 11.2 6.6 6.6 0 0 1 0-11.2z" fill="#ff5f00"/></svg>`,
 amex:`<svg viewBox="0 0 38 24" role="img" aria-label="American Express"><rect width="38" height="24" rx="4" fill="#1f72cd"/><text x="19" y="15.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8.6" font-weight="900" fill="#fff" letter-spacing=".4">AMEX</text></svg>`,
 discover:`<svg viewBox="0 0 38 24" role="img" aria-label="Discover"><rect width="38" height="24" rx="4" fill="#fff"/><text x="4" y="14.6" font-family="Arial,Helvetica,sans-serif" font-size="6.4" font-weight="800" fill="#231f20">DISC</text><circle cx="24.3" cy="12.4" r="3.3" fill="#f48120"/><text x="28" y="14.6" font-family="Arial,Helvetica,sans-serif" font-size="6.4" font-weight="800" fill="#231f20">VER</text></svg>`,
 applepay:`<svg viewBox="0 0 38 24" role="img" aria-label="Apple Pay"><rect width="38" height="24" rx="4" fill="#000"/><path fill="#fff" d="M11.1 8.4c.4-.5.7-1.2.6-1.9-.6 0-1.3.4-1.8.9-.4.4-.7 1.1-.6 1.8.7.1 1.4-.3 1.8-.8zm.6 1c-1 0-1.8.6-2.3.6s-1.2-.5-2-.5c-1 0-2 .6-2.5 1.5-1.1 1.9-.3 4.6.8 6.1.5.7 1.1 1.5 1.9 1.5.8 0 1-.5 2-.5s1.2.5 2 .5 1.3-.7 1.8-1.5c.6-.8.8-1.6.8-1.7 0 0-1.6-.6-1.6-2.4 0-1.5 1.2-2.2 1.3-2.3-.7-1-1.8-1.1-2.2-1.1z"/><text x="16" y="16.3" font-family="-apple-system,Helvetica,Arial,sans-serif" font-size="9.6" font-weight="600" fill="#fff">Pay</text></svg>`,
 googlepay:`<svg viewBox="0 0 38 24" role="img" aria-label="Google Pay"><rect width="38" height="24" rx="4" fill="#fff"/><path d="M13.6 12.2c0-.4 0-.8-.1-1.1H9v2.1h2.6c-.1.6-.5 1.1-1 1.5v1.2h1.6c.9-.9 1.4-2.2 1.4-3.7z" fill="#4285f4"/><path d="M9 16.8c1.3 0 2.4-.4 3.2-1.2l-1.6-1.2c-.4.3-1 .5-1.6.5-1.3 0-2.3-.8-2.7-2H4.7v1.3c.8 1.6 2.4 2.6 4.3 2.6z" fill="#34a853"/><path d="M6.3 12.9c-.2-.6-.2-1.2 0-1.8V9.8H4.7a4.8 4.8 0 0 0 0 4.4l1.6-1.3z" fill="#fbbc04"/><path d="M9 9.1c.7 0 1.3.2 1.8.7l1.4-1.4A4.8 4.8 0 0 0 4.7 9.8l1.6 1.3c.4-1.2 1.4-2 2.7-2z" fill="#ea4335"/><text x="16" y="15.8" font-family="Arial,Helvetica,sans-serif" font-size="8.8" font-weight="600" fill="#5f6368">Pay</text></svg>`,
 paypal:`<svg viewBox="0 0 38 24" role="img" aria-label="PayPal"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="15.4" text-anchor="middle" font-family="Verdana,Arial,Helvetica,sans-serif" font-size="8.4" font-weight="700" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text></svg>`,
 bank:`<svg viewBox="0 0 38 24" role="img" aria-label="Bank transfer"><rect width="38" height="24" rx="4" fill="#fff"/><path d="M19 4.6 11.2 8.4v1.3h15.6V8.4z M12.6 10.8h1.8v5.6h-1.8z m3.5 0h1.8v5.6h-1.8z m3.9 0h1.8v5.6H20z m3.5 0h1.8v5.6h-1.8z M11.2 17.4h15.6v1.8H11.2z" fill="#385a46"/></svg>`};
function payIcons(){return `<span class="payicons" aria-label="Accepted payment methods">${["mastercard","visa","paypal","applepay","googlepay"].map(k=>`<span class="payic">${PAY_SVG[k]}</span>`).join("")}</span>`}
/* «Frequently bought together» (Seller Central → Маркетинг): products bought in the same orders, then similar ones from the category */
const FBT={data:null,async load(){if(this.data)return this.data;try{const{data,error}=await sb.rpc("fbt_pairs");this.data=!error&&data&&typeof data==="object"?data:{}}catch(e){this.data={}}return this.data}};
async function fbtFill(id){const box=$("#fbt"),cfg=mktCfg().fbt,p=prod(id);if(!box||!cfg.on||!p||p.stock<=0)return;
 const ok=x=>x&&x.active&&x.id!==p.id&&x.stock>0&&!leadOf(x),co=(((sb?await FBT.load():{})||{})[id]||[]).map(prod).filter(ok),c=catOf(p.cat),par=c&&catParent(c),rk=x=>(x.featured?2:0)+((rating(x.id)||{}).avg||0)/5;
 const sim=visible().filter(x=>ok(x)&&x.cat===p.cat).sort((a,b)=>rk(b)-rk(a)).concat(visible().filter(x=>ok(x)&&par&&catParent(catOf(x.cat))===par&&x.cat!==p.cat).sort((a,b)=>rk(b)-rk(a)));
 /* carousel of products that go with this one: each card has its own add-to-cart, nothing is summed */
 const L=[...new Set([...co,...sim])].slice(0,+cfg.max>=4?Math.min(12,+cfg.max):12);if(!L.length||!$("#fbt"))return;
 box.innerHTML=`<div class="fbthead"><h2 id="fbtH">Frequently bought together</h2>${L.length>2?`<div class="fbtnav"><button type="button" class="iconbtn" data-fbtgo="-1" aria-label="Previous products">‹</button><button type="button" class="iconbtn" data-fbtgo="1" aria-label="Next products">›</button></div>`:""}</div>
 <div class="fbtrail" id="fbtRail" tabindex="0" aria-label="Products that go well with ${esc(p.name)}">${L.map(card).join("")}</div>`;
 box.hidden=false;fbtNav()}
function fbtNav(){const r=$("#fbtRail");if(!r)return;const a=r.scrollLeft<=4,b=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;document.querySelectorAll("[data-fbtgo]").forEach(x=>{x.disabled=x.dataset.fbtgo==="-1"?a:b});if(a&&b)document.querySelectorAll(".fbtnav").forEach(n=>n.hidden=true)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-fbtgo]");if(!b)return;const r=$("#fbtRail");if(r)r.scrollBy({left:(+b.dataset.fbtgo)*r.clientWidth*.9,behavior:"smooth"})});
document.addEventListener("scroll",e=>{if(e.target&&e.target.id==="fbtRail")fbtNav()},true);
function fbtTotal(){const box=$("#fbt");if(!box)return;const ids=[...box.querySelectorAll("[data-fbt]:checked")].map(i=>i.dataset.fbt),tot=ids.reduce((s,id,i)=>{const x=prod(id);if(!x)return s;if(i===0&&hasVar(x)){const r=document.querySelector('.opts[data-scope="pdp"]'),pk={};r&&r.querySelectorAll("input:checked").forEach(c=>pk[c.dataset.oname]=c.value);return s+vPrice(x,pk)}return s+(+x.price||0)},0);
 box.querySelectorAll("[data-fimg]").forEach(i=>i.classList.toggle("off",!ids.includes(i.dataset.fimg)));$("#fbtTot").textContent=money(tot);const b=$("#fbtBtn");b.textContent=ids.length===1?"Add to cart":ids.length===box.querySelectorAll("[data-fbt]").length?`Add all ${ids.length} to cart`:`Add ${ids.length} items to cart`}
function fbtAdd(){const box=$("#fbt");if(!box)return;const ids=[...box.querySelectorAll("[data-fbt]:checked")].map(i=>i.dataset.fbt),main=prod(ids[0]);if(!main)return;
 const r=readOpts(main,"pdp");if(!r.ok)return;addToCart(main.id,1,r.opt);ids.slice(1).forEach(id=>addToCart(id,1,null))}
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.fbt!=null)fbtTotal()});
/* holiday shipping banner (Seller Central → Маркетинг) */
function holBar(){const b=$("#holbar");if(!b)return;const m=holidayMsg(mktCfg().holiday,shipCfg().expOn);b.hidden=!m;if(!m)return;b.className="holbar "+m.kind;
 b.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zm0 0c1.5-3 5-3.5 5-1.5S14 8 12 8z"/></svg><span>${esc(m.text)}</span>${m.kind!=="after"?`<a href="#/delivery">Shipping details</a>`:""}`}
/* ===== chrome ===== */
function chrome(){
 try{clampCart()}catch(e){}
 const st=S.settings;document.title=st.name+(st.tagline?" — "+st.tagline:"");
 $("#promo").textContent=st.promo||"";holBar();try{Px.late()}catch(e){}{const db=$("#devbar");if(db){db.hidden=!devOn();db.innerHTML=devOn()?`<span aria-hidden="true">🚧</span> <b>Coming soon.</b> ${esc(DEV_MSG)}`:""}}$("#brandName").textContent=st.name;$("#brandTag").textContent=st.tagline||"";
 $("#nav").innerHTML=[["#/",t("home")],["#/shop","All products"]].map(([h,l])=>`<a href="${h}"${h==="#/"?' class="navhome"':""}>${esc(l)}</a>`).join("")+topCats().map(c=>{const subs=subCats(c.id);if(!subs.length)return `<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`;
  return `<div class="navitem"><a href="#/shop?cat=${c.id}" class="navpar" aria-haspopup="true">${esc(c.name)}<span class="navcaret" aria-hidden="true"></span></a><button type="button" class="navexp" data-act="navexp" aria-expanded="false" aria-label="${esc(c.name)}: subcategories"></button>
  <div class="navsubs"><a href="#/shop?cat=${c.id}" class="navall">All ${esc(c.name)}</a>${subs.map(x=>`<a href="#/shop?cat=${x.id}${inPar(x,c.id)?"&in="+c.id:""}">${esc(x.name)}</a>`).join("")}</div></div>`}).join("")+`<a href="#/account" class="navacct" id="navAcct">${user?"My account":"Sign in / Register"}</a>`;navFit();
 $("#mcats").innerHTML=`<a href="#/shop" class="mcall">All</a>`+topCats().map(c=>`<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`).join("");
 const c=S.settings;
 const logo=($(".brand .logo")||{}).outerHTML||"";
 $("#footer").innerHTML=`<div class="shell foot"><div><a class="footlogo" href="#/">${logo}<span>${esc(c.name)}</span></a><p class="foottag">${esc(c.tagline)}</p>${c.hours?`<p class="foothours"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${esc(c.hours)}</p>`:""}</div>
 <div><h4>${t("shop")}</h4><a href="#/shop">${t("allCats")}</a>${openCats().slice(0,6).map(x=>`<a href="#/shop?cat=${x.id}">${esc(x.name)}</a>`).join("")}</div>
 <div><h4>${t("contacts")}</h4>${c.address?`<p class="footaddr">${esc(c.address).replace(/\n/g,"<br>")}</p>`:""}${c.phone?`<a href="tel:${esc(c.phone.replace(/[^+\d]/g,""))}">${esc(c.phone)}</a>`:""}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:""}${c.telegram?`<a href="https://t.me/${esc(c.telegram.replace(/^@/,""))}" target="_blank" rel="noopener">Telegram</a>`:""}<a href="#/contacts">Contact us</a>${(()=>{const L=SOC.map(([k,n])=>[n,socialUrl(k,c[k])]).filter(x=>x[1]);return L.length?`<div class="footsoc" aria-label="Follow us">${L.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("")}</div>`:""})()}</div>
 <div><h4>Help</h4><a href="#/faq">FAQ</a><a href="#/track">Track your order</a><a href="#/delivery">${t("delivery")}</a><a href="#/returns">Returns &amp; refunds</a><a href="#/privacy">Privacy policy</a><a href="#/terms">Terms of service</a><a href="#/about">Our story</a></div></div>
 <div class="shell copy"><span>© ${new Date().getFullYear()} ${esc(c.name)}. ${t("rights")}.</span>${payIcons()}</div>`;
 hsSetup();badges();acctBadge();
}
/* desktop menu: one row; categories that don't fit go under «More» (with their subcategories). Phones show the full list. */
function navFit(){const N=$("#nav");if(!N)return;const old=N.querySelector(".navmore");if(old)old.remove();[...N.children].forEach(e=>e.classList.remove("navhid"));if(innerWidth<=860)return;
 const fits=()=>N.scrollWidth<=N.clientWidth+1;if(fits())return;
 const items=[...N.children].filter(e=>!e.classList.contains("navacct")).slice(2),more=document.createElement("div");more.className="navitem navmore";
 more.innerHTML=`<button type="button" class="navpar navmorebtn" aria-haspopup="true">More<span class="navcaret" aria-hidden="true"></span></button><div class="navsubs"></div>`;N.insertBefore(more,N.querySelector(".navacct"));
 const hid=[];while(items.length&&!fits()){const e=items.pop();e.classList.add("navhid");hid.unshift(e)}
 more.querySelector(".navsubs").innerHTML=hid.map(e=>{const a=e.matches("a")?e:e.querySelector(".navpar");return `<a href="${esc(a.getAttribute("href"))}" class="navcat">${esc(a.textContent)}</a>`+[...e.querySelectorAll(".navsubs a:not(.navall)")].map(s=>`<a href="${esc(s.getAttribute("href"))}" class="navsub2">${esc(s.textContent)}</a>`).join("")}).join("");
 navMoreOn()}
function navMoreOn(){const m=document.querySelector("#nav .navmore");if(m)m.querySelector(".navmorebtn").classList.toggle("active",!!document.querySelector("#nav .navhid.active,#nav .navhid .active"))}
let navW=0;addEventListener("resize",()=>{if(innerWidth===navW)return;navW=innerWidth;cancelAnimationFrame(navFit.t);navFit.t=requestAnimationFrame(()=>{NavDrop.hide(0);navFit()})});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>navFit());
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".navmorebtn");if(b)NavDrop.show(b.closest(".navitem"))});
function markNav(path){const full=(location.hash.slice(1)||"/"),qp=new URLSearchParams(full.split("?")[1]||""),cat=qp.get("cat"),cc=catOf(cat),ctx=cc&&(cc.also||[]).includes(qp.get("in"))?qp.get("in"):(cc||{}).parent;document.querySelectorAll("#nav a").forEach(a=>{const h=a.getAttribute("href").slice(1);const hc=h.includes("?cat=")?new URLSearchParams(h.split("?")[1]).get("cat"):"";const on=h==="/"?path==="/":hc?path==="/shop"&&(hc===cat||a.classList.contains("navpar")&&!!cat&&ctx===hc):h==="/shop"?path==="/shop"&&!cat:path.startsWith(h);a.classList.toggle("active",on)});navMoreOn();$("#nav").classList.remove("open");NavDrop.hide(0);mcatsOn(path,cat,ctx)}
function mcatsOn(path,cat,ctx){const B=$("#mcats");if(!B)return;let act=null;B.querySelectorAll("a").forEach(a=>{const hc=new URLSearchParams((a.getAttribute("href").split("?")[1])||"").get("cat");const on=path==="/shop"&&(hc?hc===cat||hc===ctx:!cat);a.classList.toggle("active",on);if(on)act=a});if(act)B.scrollTo({left:Math.max(0,act.offsetLeft-B.clientWidth/2+act.offsetWidth/2),behavior:"smooth"});const M=$("#mnav");if(M&&M.classList.contains("open"))closeLayers(true)}

/* ===== header: subcategory dropdown (desktop). The list is copied from .navsubs into one floating box ===== */
const NavDrop={el:null,t:null,cur:null,
 box(){if(this.el)return this.el;const d=this.el=document.createElement("div");d.className="navdrop";d.setAttribute("role","menu");document.body.appendChild(d);
  d.addEventListener("mouseenter",()=>clearTimeout(this.t));d.addEventListener("mouseleave",()=>this.hide(180));d.addEventListener("click",e=>{if(e.target.closest("a"))this.hide(0)});
  d.addEventListener("focusout",e=>{if(!d.contains(e.relatedTarget)&&!(this.cur&&this.cur.contains(e.relatedTarget)))this.hide(0)});return d},
 show(it){if(matchMedia("(max-width:860px)").matches||!it)return;clearTimeout(this.t);const d=this.box();
  if(this.cur!==it||!d.classList.contains("on")){d.innerHTML=it.querySelector(".navsubs").innerHTML;this.cur=it;
   const cat=new URLSearchParams((location.hash.split("?")[1])||"").get("cat");d.querySelectorAll("a").forEach(a=>a.classList.toggle("active",!a.classList.contains("navall")&&new URLSearchParams(a.getAttribute("href").split("?")[1]||"").get("cat")===cat))}
  d.classList.add("on");it.classList.add("hover");const r=it.getBoundingClientRect(),bar=it.closest(".navbar")||it,b=bar.getBoundingClientRect().bottom;
  d.style.top=Math.round(b)+"px";d.style.left=Math.round(Math.max(8,Math.min(r.left-14,innerWidth-d.offsetWidth-8)))+"px"},
 hide(ms){clearTimeout(this.t);this.t=setTimeout(()=>{if(this.el)this.el.classList.remove("on");if(this.cur)this.cur.classList.remove("hover")},ms)}};
document.addEventListener("mouseover",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it)NavDrop.show(it)});
document.addEventListener("mouseout",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it&&!it.contains(e.relatedTarget)&&!(NavDrop.el&&NavDrop.el.contains(e.relatedTarget)))NavDrop.hide(180)});
document.addEventListener("focusin",e=>{const it=e.target.closest&&e.target.closest("#nav .navitem");if(it&&e.target.classList.contains("navpar"))NavDrop.show(it);else if(!(NavDrop.el&&NavDrop.el.contains(e.target)))NavDrop.hide(0)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&NavDrop.el&&NavDrop.el.classList.contains("on")){const it=NavDrop.cur;NavDrop.hide(0);it&&it.querySelector(".navpar").focus()}
 else if(e.key==="ArrowDown"&&e.target.classList&&e.target.classList.contains("navpar")&&NavDrop.el&&NavDrop.el.classList.contains("on")){e.preventDefault();const a=NavDrop.el.querySelector("a");a&&a.focus()}});
addEventListener("scroll",()=>{if(NavDrop.el&&NavDrop.el.classList.contains("on"))NavDrop.hide(0)},{passive:true});
addEventListener("resize",()=>NavDrop.hide(0));

/* product page: hovering a thumbnail shows that photo (like Amazon) */
document.addEventListener("mouseover",e=>{const b=e.target.closest&&e.target.closest('.pdp .thumbs [data-act="cargo"]');if(!b||!matchMedia("(hover:hover)").matches)return;const c=document.querySelector(`[data-car="${b.dataset.car}"].car`);if(c&&carIdx(c)!==+b.dataset.i)carGo(c,+b.dataset.i,true)});
/* ===== product page: Amazon-style zoom (desktop). A lens follows the mouse over the photo and a large window beside it
   shows that area magnified. Touch screens keep tap-to-open full screen. ===== */
const PZoom={Z:2.3,lens:null,pane:null,img:null,
 ok(){return matchMedia("(hover:hover) and (pointer:fine) and (min-width:900px)").matches},
 start(img){const pdp=img.closest(".pdp"),car=img.closest(".car");if(!pdp||!car)return false;this.img=img;
  if(!this.lens){this.lens=document.createElement("div");this.lens.className="zlens";this.pane=document.createElement("div");this.pane.className="zpane";this.pane.setAttribute("aria-hidden","true")}
  car.appendChild(this.lens);pdp.appendChild(this.pane);
  const ir=img.getBoundingClientRect(),pr=pdp.getBoundingClientRect(),gr=img.closest(".gallery").getBoundingClientRect(),left=gr.right-pr.left+20,/* the zoom window may cover the buy box (like Amazon) — bigger view */w=Math.min(pr.right-pr.left-left,ir.width*1.45),h=Math.min(ir.height*1.45,w*ir.height/ir.width,innerHeight-Math.max(ir.top,90)-16);
  if(w<240)return false;
  Object.assign(this.pane.style,{left:left+"px",top:(ir.top-pr.top)+"px",width:w+"px",height:h+"px",backgroundImage:`url("${String(img.currentSrc||img.src).replace(/"/g,"%22")}")`,backgroundSize:`${ir.width*this.Z}px ${ir.height*this.Z}px`});
  Object.assign(this.lens.style,{width:Math.min(ir.width,w/this.Z)+"px",height:Math.min(ir.height,h/this.Z)+"px"});
  this.lens.classList.add("on");this.pane.classList.add("on");return true},
 move(e){const img=this.img;if(!img)return;const ir=img.getBoundingClientRect(),cr=img.closest(".car").getBoundingClientRect(),lw=this.lens.offsetWidth,lh=this.lens.offsetHeight;
  const x=Math.max(0,Math.min(ir.width-lw,e.clientX-ir.left-lw/2)),y=Math.max(0,Math.min(ir.height-lh,e.clientY-ir.top-lh/2));
  this.lens.style.left=(ir.left-cr.left+x)+"px";this.lens.style.top=(ir.top-cr.top+y)+"px";this.pane.style.backgroundPosition=`-${x*this.Z}px -${y*this.Z}px`},
 stop(){this.img=null;if(this.lens)this.lens.classList.remove("on");if(this.pane)this.pane.classList.remove("on")}};
document.addEventListener("mousemove",e=>{const img=e.target.closest&&e.target.closest(".pdp .carslide img");
 if(!img){if(PZoom.img)PZoom.stop();return}if(!PZoom.ok())return;if(PZoom.img!==img&&!PZoom.start(img))return;PZoom.move(e)});
document.addEventListener("mouseleave",()=>PZoom.stop());addEventListener("scroll",()=>PZoom.img&&PZoom.stop(),{passive:true});addEventListener("hashchange",()=>PZoom.stop());
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest('[data-act="carmove"],[data-act="cargo"],[data-act="lbopen"]'))PZoom.stop()},true);

/* ===== product card: large hover preview (desktop). Rest the mouse on a card photo ~0.7 s → a big photo with the product's
   photos pops up beside the card. Moving the mouse across the card photo flips through the photos. The preview never takes
   clicks (pointer-events: none) and closes as soon as the mouse leaves the photo, so it can't cover another card's buttons. ===== */
const CardPrev={el:null,t:null,cur:null,imgs:[],
 ok(){return matchMedia("(hover:hover) and (pointer:fine) and (min-width:900px)").matches&&!document.querySelector(".modal.open,.drawer.open")},
 box(){if(this.el)return this.el;const d=this.el=document.createElement("div");d.className="cprev";d.setAttribute("aria-hidden","true");document.body.appendChild(d);return d},
 show(card){const a=card.querySelector("a.ph"),id=(a&&a.getAttribute("href")||"").split("/").pop(),p=prod(decodeURIComponent(id));if(!p||!this.ok())return;
  const imgs=this.imgs=(p.images&&p.images.length?p.images:[img0(p)]).slice(0,6),d=this.box(),r=rating(p.id);this.cur=card;
  d.innerHTML=`<div class="cpimg"><img class="cpmain" src="${esc(imgs[0])}" alt=""></div>
   ${imgs.length>1?`<div class="cpthumbs">${imgs.map((u,i)=>`<img class="cpthumb ${i?"":"on"}" src="${esc(u)}" alt="">`).join("")}</div><div class="cphint">Move across the photo to see all ${imgs.length}</div>`:""}
   <div class="cpinfo"><b>${esc(p.name)}</b><span><span class="price ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span>${p.oldPrice>p.price?` <span class="old">${money(p.oldPrice)}</span>`:""}${r?` · ★ ${r.avg.toFixed(1)} (${r.n})`:""}</span></div>`;
  d.classList.add("on");const R=card.getBoundingClientRect(),W=d.offsetWidth,H=d.offsetHeight,gap=14;
  let left=R.right+gap;if(left+W>innerWidth-8)left=R.left-gap-W;if(left<8){d.classList.remove("on");this.cur=null;return}
  const hb=Math.max(0,(document.querySelector(".header")||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom)+8,top=Math.max(hb,Math.min(innerHeight-H-8,R.top+R.height/2-H/2));
  d.style.left=Math.round(left)+"px";d.style.top=Math.round(top)+"px"},
 pick(e,ph){if(!this.el||!this.el.classList.contains("on")||this.imgs.length<2)return;const r=ph.getBoundingClientRect(),i=Math.max(0,Math.min(this.imgs.length-1,Math.floor((e.clientX-r.left)/r.width*this.imgs.length)));
  const m=this.el.querySelector(".cpmain");if(m&&m.dataset.i!==String(i)){m.src=this.imgs[i];m.dataset.i=i;this.el.querySelectorAll(".cpthumb").forEach((x,k)=>x.classList.toggle("on",k===i))}},
 hide(){clearTimeout(this.t);if(this.el)this.el.classList.remove("on");this.cur=null}};
document.addEventListener("mouseover",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(!ph)return;const card=ph.closest(".card");
 if(CardPrev.cur===card)return;CardPrev.hide();CardPrev.t=setTimeout(()=>CardPrev.show(card),700)});
document.addEventListener("mousemove",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(ph&&CardPrev.cur===ph.closest(".card"))CardPrev.pick(e,ph)});
document.addEventListener("mouseout",e=>{const ph=e.target.closest&&e.target.closest(".card .ph");if(!ph||ph.contains(e.relatedTarget))return;CardPrev.hide()});
addEventListener("scroll",()=>CardPrev.hide(),{passive:true});addEventListener("hashchange",()=>CardPrev.hide());
document.addEventListener("click",()=>CardPrev.hide(),true);

/* ===== layers: mini cart, quick view, filter drawer ===== */
let lastFocus=null;
function openLayer(id){closeLayers(true);lastFocus=document.activeElement;const el=$("#"+id);el.classList.add(id==="qv"?"show":"open");$("#overlay").classList.add("show");document.body.classList.add("locked");setTimeout(()=>{const f=el.querySelector("[data-autofocus]")||el.querySelector("button,a,input");f&&f.focus({preventScroll:true})},60)}
function closeLayers(silent){["cartDrawer","filters","mnav"].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove("open")});const q=$("#qv");q&&q.classList.remove("show");$("#overlay").classList.remove("show");document.body.classList.remove("locked");if(!silent&&lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}}
function renderMini(){
 const L=cartLines(),tot=cartTotal(),n=L.reduce((s,l)=>s+l.qty,0);
 $("#cartDrawer").innerHTML=`<div class="dhead"><h3>${t("yourCart")} <span class="muted">(${n})</span></h3><button class="iconbtn" data-act="closeall" aria-label="${t("close")}" data-autofocus>${X}</button></div>
 ${L.length?`<div class="dbody">
 ${L.map(l=>`<div class="mline"><a href="#/product/${l.p.id}"><img src="${esc(lImg(l))}" alt=""></a><div class="mi"><a href="#/product/${l.p.id}" class="mn">${esc(l.p.name)}</a>${l.opt?`<span class="optline">${esc(optStr(l.opt,l.p))}</span>`:""}${l.sku?`<span class="optline">Item # ${esc(l.sku)}</span>`:""}<span class="muted small">${money(l.pr)}</span>
 <div class="mrow"><div class="qty sm"><button data-act="mq" data-d="-1" data-k="${esc(l.k)}" aria-label="−">−</button><span>${l.qty}</span><button data-act="mq" data-d="1" data-k="${esc(l.k)}" aria-label="+" ${l.qty>=lineMax(l)?"disabled":""}>+</button></div><button class="linkbtn" data-act="mrm" data-k="${esc(l.k)}">${t("remove")}</button></div></div><b class="mt">${money(l.pr*l.qty)}</b></div>`).join("")}</div>
 <div class="dfoot"><div class="row total" style="margin:0 0 4px;border:0;padding-top:0"><span>${t("subtotal")}</span><span>${money(tot)}</span></div><p class="muted small" style="margin:0 0 14px">${t("shipping")}: ${money(shipCost(tot,false,cartLines()))} · tax calculated at checkout</p>
 <a class="btn primary block" href="#/checkout">${t("checkout")} →</a><a class="btn block" style="margin-top:8px" href="#/cart">${t("viewCart")}</a></div>`
 :`<div class="dbody"><div class="empty" style="border:0;padding:50px 10px"><b>${t("cartEmpty")}</b>${t("cartEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`}`}
function openCart(){renderMini();openLayer("cartDrawer")}
function quickView(id){
 const p=prod(id);if(!p)return;Trk.product(id);const c=catOf(p.cat),st=stockState(p),imgs=p.images&&p.images.length?p.images:[img0(p)];
 setTimeout(()=>optSync("qv"),0);$("#qv").innerHTML=`<div class="box"><button class="iconbtn qvx" data-act="closeall" aria-label="${t("close")}">${X}</button>
 <div class="qvg">${carouselHtml(imgs,p.name,"qv",{thumbs:true})}</div>
 <div class="qvi"><span class="catname">${esc(c?c.name:"")}</span><h2>${esc(p.name)}</h2>${p.sku?`<span class="skuline">Item # ${esc(p.sku)}</span>`:""}${leadOf(p)&&st!=="out"?`<span class="mto"><b>Made to order</b> · ships in ${leadTxt(leadOf(p))}</span>`:`<span class="stock ${st}">${st==="out"?t("out"):st==="low"?t("low"):t("inStock")}</span>`}
 ${(()=>{const r=rating(p.id);return r?`<div class="crate">${stars(r.avg)}<span>${r.avg.toFixed(1)} (${r.n})</span></div>`:""})()}<div class="pricebox"><span class="price">${money(p.price)}</span></div>${p.short?`<p class="lead">${esc(p.short)}</p>`:""}
 ${optsHtml(p,"qv")}<div class="buyrow"><div class="qty"><button data-act="qvq" data-d="-1" aria-label="−">−</button><input id="qvq" type="number" min="1" max="${Math.max(1,Math.min(p.stock,qtyLimit()))}" value="1" aria-label="${t("qty")}"><button data-act="qvq" data-d="1" aria-label="+">+</button></div>
 <button class="btn primary" style="flex:1" data-act="qvadd" data-id="${p.id}" ${st==="out"?"disabled":""} data-autofocus>${st==="out"?t("notAvail"):t("addToCart")}</button>
 <button class="btn ${favs.includes(p.id)?"fav-inline on":"fav-inline"}" data-act="fav" data-id="${p.id}" aria-label="${t("favorites")}" style="padding:11px 13px">${ICON.heart.replace("<svg",'<svg width="20" height="20"')}</button></div>
 <button class="btn buynow block" data-act="buynow" data-id="${p.id}" data-scope="qv" ${st==="out"?"hidden":""}>Buy now</button>
 <a class="textlink" href="#/product/${p.id}">${t("viewDetails")} →</a></div></div>`;
 openLayer("qv")}

/* ===== Handmade & Custom Art landing: collections, what makes it special, the artists, about, call to action ===== */
const HM_IC={hand:'<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
 print:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>',
 camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'};
/* banner picture of a category: its own banner / image; for a category of custom art (Handmade) — a work from the portfolio
   (empty while the portfolio is still loading, so no stand-in picture flashes); otherwise the usual category picture */
function catBanImg(c){if(c.banner||c.image)return c.banner||c.image;const ks=[artOfCat(c.id),...subCats(c.id).map(x=>artOfCat(x.id))].filter(Boolean);if(!ks.length||typeof Paint==="undefined")return catImg(c);
 if(!Paint.all)return "";const w=Paint.all.find(w=>ks.includes(w.kind)&&/^https:/.test(w.image||""));return w?w.image:catImg(c)}
function hmLanding(c,arts){const sv=d=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 if(typeof Paint!=="undefined"&&!Paint.all&&!Paint._hm){Paint._hm=1;Paint.load().then(()=>{if(location.hash.includes("cat="+c.id))render()})}
 const W=(typeof Paint!=="undefined"&&Paint.all)||[],K=x=>artOfCat(x.id),img=x=>x.banner||x.image||((W.find(w=>w.kind===K(x)&&/^https:/.test(w.image||""))||{}).image)||(typeof Paint!=="undefined"&&!Paint.all?"":catImg(x));
 const role={paint:"Painting artist",weave:"Weaving artist"},A=arts.map(x=>({x,k:K(x),cfg:artCfg(K(x))})),artists=A.filter(a=>a.cfg.artist||a.cfg.artistBio||/^https:/.test(a.cfg.artistImg||a.cfg.storyImg||"")),pic=cfg=>[cfg.artistImg,...(Array.isArray(cfg.artistPhotos)?cfg.artistPhotos.map(x=>x&&x.url):[]),cfg.storyImg].find(u=>/^https:/.test(u||""))||"",cut=s=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length>190?s.slice(0,s.lastIndexOf(" ",185))+"…":s};
 return `<section class="shell hmsec"><h2>Explore our collections</h2><div class="hmcols">${A.map(({x,k,cfg})=>`<a class="hmcol" href="#/${ART_K[k].path}">${(u=>`<div class="ph${u?"":" ld"}">${u?`<img src="${esc(u)}" alt="${esc(x.name)}" loading="lazy">`:""}</div>`)(img(x))}<div class="tx"><h3>${esc(x.name)} <span aria-hidden="true">→</span></h3><p>${esc(x.desc||cfg.lead)}</p><span class="textlink">Explore collection</span></div></a>`).join("")}</div>
 <div class="hmperks">${[["hand","Made by hand"],["print","Unique artwork"],["palette","Custom orders"],["camera","Creation updates"]].map(([i,tx])=>`<div>${sv(HM_IC[i])}<b>${tx}</b></div>`).join("")}</div></section>
 ${artists.length?`<section class="shell hmsec"><h2>Meet the artists</h2><p class="hmlead">Every piece has a story. Discover the people behind the art.</p><div class="hmartists${artists.length===1?" one":""}">${artists.map(({k,cfg})=>{const p=pic(cfg),fn=String(cfg.artist||"").trim().split(/\s+/)[0];return `<a class="hmartist" href="#/${ART_K[k].path}" data-goto="${cfg.artistBio?"ptartist":""}"><span class="av">${p?`<img src="${esc(p)}" alt="${esc(cfg.artist||"")}" loading="lazy">`:sv('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.6 3.7-5.5 7-5.5s6.1 1.9 7 5.5"/>')}</span><span class="tx"><small class="kick">${esc(k==="weave"?"Handwoven decor":"Custom paintings")}</small><b>${esc(cfg.artist||"Our artist")}</b><small>${esc(cfg.artistRole||role[k]||"Artist")}</small>${cfg.artistQuote?`<q>${esc(String(cfg.artistQuote).replace(/^[“"]|[”"]$/g,""))}</q>`:cfg.artistBio?`<span class="ex">${esc(cut(cfg.artistBio))}</span>`:""}<u>${fn&&cfg.artistBio?`Read ${esc(fn)}’s story`:"Discover the story"} →</u></span></a>`}).join("")}</div></section>`:""}
 ${c.desc?`<section class="shell hmsec hmabout"><h2>About ${esc(c.name)}</h2><p>${esc(c.desc)}</p></section>`:""}
 <section class="shell hmsec"><div class="hmcta"><div><h2>Have something special in mind?</h2><p>Tell us your idea — a photo, a room, a feeling. We’ll send a price and create a piece that’s truly yours.</p></div><div class="hmbtns">${A.map(({x,k})=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Request a woven piece":"Request a painting"}</a>`).join("")}</div></div></section>`}
/* links that open a page and scroll to a block on it (e.g. «Discover the story» → the artist section) */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-goto]");if(!a||!a.dataset.goto)return;const id=a.dataset.goto;let n=0;const go=()=>{const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});else if(n++<20)setTimeout(go,150)};setTimeout(go,200)});
/* ===== photo carousel (product page, quick view, fullscreen) ===== */
function carouselHtml(imgs,alt,id,o={}){const n=imgs.length;
 return `<div class="car${n>1?" multi":""}" data-car="${id}" data-alt="${esc(alt)}"><div class="cartrack" tabindex="${n>1?0:-1}" aria-roledescription="carousel" aria-label="${esc(alt)} — photos">${imgs.map((s,i)=>`<div class="carslide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${n}"><img src="${esc(s)}" alt="${esc(alt)}${n>1?` — photo ${i+1}`:""}" ${i?'loading="lazy"':""} draggable="false"${o.zoom?` data-act="lbopen" data-i="${i}"`:""}></div>`).join("")}</div>
 ${o.zoom?`<button class="carzoom" data-act="lbopen" data-i="0" aria-label="View photos full screen"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button>`:""}
 ${n>1?`<button class="carbtn prev" data-act="carmove" data-d="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button><button class="carbtn next" data-act="carmove" data-d="1" aria-label="Next photo"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
 <div class="carcount" aria-live="polite"><span>1</span> / ${n}</div><div class="cardots" aria-hidden="true">${imgs.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>`:""}</div>
 ${o.thumbs&&n>1?`<div class="thumbs" data-for="${id}">${imgs.map((s,i)=>`<button class="${i?"":"on"}" data-act="cargo" data-car="${id}" data-i="${i}" aria-label="Show photo ${i+1}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join("")}</div>`:""}`}
const carIdx=c=>{const t=c&&c.querySelector(".cartrack");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0};
function carGo(c,i,instant){if(!c)return;const t=c.querySelector(".cartrack"),n=t.children.length;i=(i+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:instant?"auto":"smooth"});carSync(c,i)}
function carMove(c,d){carGo(c,carIdx(c)+d)}
function carSync(c,i){if(!c)return;if(i===undefined)i=carIdx(c);const n=c.querySelector(".cartrack").children.length;
 const cnt=c.querySelector(".carcount span");if(cnt)cnt.textContent=i+1;c.querySelectorAll(".cardots i").forEach((d,k)=>d.classList.toggle("on",k===i));
 const z=c.querySelector(".carzoom");if(z)z.dataset.i=i;
 document.querySelectorAll(`.thumbs[data-for="${c.dataset.car}"] button`).forEach((b,k)=>{b.classList.toggle("on",k===i);if(k===i&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.scrollIntoView({block:"nearest",inline:"nearest"})})}
let carT;document.addEventListener("scroll",e=>{const t=e.target;if(!t.classList||!t.classList.contains("cartrack"))return;clearTimeout(carT);carT=setTimeout(()=>carSync(t.closest(".car")),60)},true);
document.addEventListener("keydown",e=>{const lb=$("#lb");
 if(lb&&!lb.hidden){if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();closeLightbox()}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();carMove(lb.querySelector(".car"),e.key==="ArrowLeft"?-1:1)}return}
 const t=e.target;if(t.classList&&t.classList.contains("cartrack")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();carMove(t.closest(".car"),e.key==="ArrowLeft"?-1:1)}},true);
window.addEventListener("resize",()=>document.querySelectorAll(".car").forEach(c=>{const i=+((c.querySelector(".carcount span")||{}).textContent||1)-1;c.querySelector(".cartrack").scrollLeft=i*c.querySelector(".cartrack").clientWidth}));
let lbFocus=null;
function lightbox(imgs,i,alt){if(!imgs.length)return;lbFocus=document.activeElement;let lb=$("#lb");if(!lb){lb=document.createElement("div");lb.id="lb";lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Photo viewer");document.body.appendChild(lb);lb.addEventListener("click",e=>{if(!e.target.closest("img,button"))closeLightbox()})}
 lb.innerHTML=`<button class="lbx iconbtn" data-act="lbclose" aria-label="Close">${X}</button>${carouselHtml(imgs,alt,"lb",{thumbs:true})}`;lb.hidden=false;document.body.classList.add("lbopen");
 requestAnimationFrame(()=>{carGo(lb.querySelector(".car"),i||0,true);lb.querySelector(".lbx").focus()})}
function closeLightbox(){const lb=$("#lb");if(!lb||lb.hidden)return;lb.hidden=true;lb.innerHTML="";document.body.classList.remove("lbopen");if(lbFocus&&lbFocus.focus)try{lbFocus.focus({preventScroll:true})}catch(_){}}
/* ===== storefront views ===== */
function card(p){
 const c=catOf(p.cat),st=stockState(p);
 return `<article class="card"><div class="labels">${p.oldPrice>p.price?`<span class="label sale">−${Math.round(100-p.price/p.oldPrice*100)}%</span>`:""}${st==="out"?`<span class="label out">${t("out")}</span>`:""}${isNew(p)?`<span class="label new">${t("newL")}</span>`:""}</div>
 <button class="fav ${favs.includes(p.id)?"on":""}" data-act="fav" data-id="${p.id}" aria-label="${t("favorites")}">${ICON.heart}</button>
 <div class="phw"><a class="ph" href="#/product/${p.id}"><img src="${esc(img0(p))}" alt="${esc(p.name)}" loading="lazy">${p.images&&p.images[1]?`<img class="alt" src="${esc(p.images[1])}" alt="" loading="lazy" aria-hidden="true">`:""}${p.images&&p.images.length>1?`<span class="nphotos" aria-label="${p.images.length} photos">${p.images.length} photos</span>`:""}</a><button class="qvbtn" data-act="qv" data-id="${p.id}">${t("quickView")}</button></div>
 <div class="body"><span class="catname">${esc(c?c.name:"")}</span><h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>${(()=>{const r=rating(p.id);return r?`<div class="crate">${stars(r.avg)}<span>(${r.n})</span></div>`:""})()}
 ${leadOf(p)?`<div class="cmto">Made to order · ${leadTxt(leadOf(p))}</div>`:""}<div class="bottom"><div><span class="price ${p.oldPrice>p.price?"sale":""}">${money(p.price)}</span>${p.oldPrice>p.price?`<span class="old">${money(p.oldPrice)}</span>`:""}</div>
 <button class="addbtn ${inCart(p.id)?"in":""}" data-act="add" data-id="${p.id}" ${st==="out"?"disabled":""} aria-label="${inCart(p.id)?"In cart — add one more":t("addToCart")}" title="${inCart(p.id)?"In cart":t("addToCart")}">${ICON.bag}<svg class="addok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button></div></div></article>`}
/* «Bestsellers»: product ids ranked by orders (public.bestsellers, schema 55) — cached for an hour; shown when at least 4 are on sale */
const BEST={ids:LS.get("best",null),at:+LS.get("bestAt",0),busy:false,
 list(){const vis=visible(),by=new Map(vis.map(p=>[p.id,p]));const L=(this.ids||[]).map(id=>by.get(id)).filter(Boolean);return [...L.filter(p=>p.stock>0),...L.filter(p=>!(p.stock>0))].slice(0,4)},
 async load(){if(this.busy||(this.ids&&Date.now()-this.at<36e5))return;this.busy=true;try{const{data,error}=await sb.rpc("bestsellers");if(!error&&Array.isArray(data)){const ch=JSON.stringify(data)!==JSON.stringify(this.ids);this.ids=data;this.at=Date.now();LS.set("best",data);LS.set("bestAt",this.at);if(ch){const w=$("#homeBest");if(w){if(scrollY<300)render();else w.outerHTML=bestSec()}}}}catch(e){}this.busy=false}};
function bestSec(){if(S.settings.homeBest==="0")return `<div id="homeBest" hidden></div>`;const L=BEST.list();if(L.length<4)return `<div id="homeBest" hidden></div>`;
 return `<section class="section" id="homeBest" data-track="best"><div class="shell"><div class="section-head"><div><h2>Bestsellers</h2><p class="muted">Most loved by our customers</p></div><a class="textlink" href="#/shop">${t("viewAll")}</a></div><div class="grid home4">${L.map(card).join("")}</div></div></section>`}
/* short brand block → Our story */
function aboutSec(){const s=S.settings;if(s.homeAbout==="0")return "";const txt=String(s.homeAboutText||s.aboutIntro||"").trim();if(!txt)return "";
 const img=s.aboutImage||"";return `<section class="section" data-track="about"><div class="shell hmbrand${img?"":" noimg"}">${img?`<div class="hmbrand-img"><img src="${esc(img)}" alt="" loading="lazy"></div>`:""}<div class="hmbrand-tx"><span class="eyebrow">Our story</span><h2>${esc(s.homeAboutTitle||s.aboutTitle||"About us")}</h2>${txt.split(/\n\s*\n/).map(p=>`<p>${esc(p.trim())}</p>`).join("")}<a class="btn" href="#/about">Read our story →</a></div></div></section>`}
function viewHome(){
 const st=S.settings,vis=visible();setTimeout(()=>BEST.load(),0);
 const best=st.homeBest==="0"?[]:BEST.list(),bestIds=new Set(best.length>=4?best.map(p=>p.id):[]);
 let feat=vis.filter(p=>p.featured&&!bestIds.has(p.id));if(feat.length<4)feat=feat.concat(vis.filter(p=>!p.featured&&!bestIds.has(p.id))).slice(0,4);
 const shown=new Set([...feat.slice(0,4).map(p=>p.id),...bestIds]);let fresh=[...vis].sort((a,b)=>(b.created||0)-(a.created||0));fresh=fresh.filter(p=>!shown.has(p.id)).concat(fresh.filter(p=>shown.has(p.id))).slice(0,4);
 const heroImg=st.heroImage||PHOTO.hero;
 const heroMob=st.heroImageMobile||heroImg,pos=st.heroFocus||"center",link=st.heroBtnLink||"#/shop";
 return `<section class="hero2" data-track="hero" aria-label="${esc(st.heroTitle||st.name)}"><picture>${st.heroImageMobile?`<source media="(max-width:700px)" srcset="${esc(heroMob)}">`:""}<img src="${esc(heroImg)}" alt="" fetchpriority="high" style="object-position:${esc(pos)}"></picture>
 <div class="shell hero2-in"><div class="hero2-box">${st.heroEyebrow?`<span class="eyebrow">${esc(st.heroEyebrow)}</span>`:""}<h1>${esc(st.heroTitle)}</h1>${st.heroText?`<p>${esc(st.heroText)}</p>`:""}
 ${st.heroButtons==="1"?`<div class="hero-cta"><a class="btn hero-btn" href="${esc(link)}">${esc(st.heroBtnText||t("shopNow"))} →</a><a class="btn hero-btn2" href="#/about">Our story</a></div>`:""}</div></div>${st.heroButtons==="1"?"":`<a class="hero2-link" href="${esc(link)}" aria-label="${esc(st.heroBtnText||t("shopNow"))}"></a>`}</section>
 <div class="shell perkwrap"><div class="perks" data-track="perks">${PERKS.map(([ic,k,h])=>{const inner=`<i aria-hidden="true">${PERK_SVG[ic]}</i><b>${t(k)}</b><span>${t(k+"s").replace("{days}",shipCfg().days).replace("{prep}",rngTxt(shipTerms().prep))}</span>`;return h?`<a class="perk" href="${h}">${inner}</a>`:`<button type="button" class="perk" data-act="perkchat">${inner}</button>`}).join("")}</div></div>
 <section class="section" style="padding-top:20px" data-track="categories"><div class="shell"><div class="cathead"><h2>${lang==="en"?"Shop by category":"Оберіть категорію"}</h2><a class="textlink" href="#/shop">${t("viewAll")}</a></div>
 ${catMosaic(topCats())}</div></section>
 ${bestSec()}
 <section class="section alt" data-track="featured"><div class="shell"><div class="section-head"><div><h2>${t("featured")}</h2></div><a class="textlink" href="#/shop">${t("viewAll")}</a></div><div class="grid home4">${feat.slice(0,4).map(card).join("")}</div></div></section>
 <section class="section" data-track="new"><div class="shell"><div class="section-head"><div><h2>${t("newArrivals")}</h2></div><a class="textlink" href="#/shop?sort=new">${t("viewAll")}</a></div><div class="grid home4">${fresh.map(card).join("")}</div></div></section>
 ${aboutSec()}`}
let shopShown=12,shopKey="";
function viewShop(q){
 const cat=q.get("cat")||"",raw=(q.get("q")||"").trim(),stock=q.get("stock")==="1",sort=q.get("sort")||(raw?"rel":"pop");
 const min=q.get("min")!==null&&q.get("min")!==""?+q.get("min"):null,max=q.get("max")!==null&&q.get("max")!==""?+q.get("max"):null;
 const key=[...q.entries()].filter(([k])=>k!=="sort").join("&");if(key!==shopKey){shopKey=key;shopShown=12}
 const base=raw?searchProducts(raw,""):visible();
 const fPrice=p=>(min===null||p.price>=min)&&(max===null||p.price<=max),fStock=p=>!stock||p.stock>0,fCat=p=>inCat(p,cat);
 /* characteristics filters: ?f_<id>=Value1,Value2 — OR inside one characteristic, AND between characteristics */
 const FL=(cat?filtFor(cat):FILTERS().filter(f=>!(f.cats||[]).length)).filter(f=>f.filter!==false);
 const fsel={};FL.forEach(f=>{const r=q.get("f_"+f.id);if(r)fsel[f.id]=r.split(",").map(x=>x.trim()).filter(x=>(f.values||[]).some(o=>o.v===x))});
 const fAttr=(p,skip)=>FL.every(f=>f.id===skip||!(fsel[f.id]||[]).length||pAttr(p,f.id).some(v=>fsel[f.id].includes(v)));
 let list=base.filter(p=>fCat(p)&&fPrice(p)&&fStock(p)&&fAttr(p));
 if(raw)Trk.search(raw,base.length);
 const mpos=p=>p.position>0?p.position:1e9;const by={pop:(a,b)=>(mpos(a)-mpos(b))||((b.stock>0)-(a.stock>0))||(b.featured-a.featured)||((b.created||0)-(a.created||0)),new:(a,b)=>(b.created||0)-(a.created||0),cheap:(a,b)=>a.price-b.price,exp:(a,b)=>b.price-a.price,name:(a,b)=>a.name.localeCompare(b.name)};
 if(sort!=="rel"||!raw)list.sort(by[sort]||by.pop);
 const c=catOf(cat),inP=c&&q.get("in")&&(c.also||[]).includes(q.get("in"))?catOf(q.get("in")):null,par=inP||catParent(c),topC=par||c,subs=topC?subCats(topC.id):[],arts=c&&!raw?subs.filter(x=>artOfCat(x.id)&&c.id===topC.id):[];
 const link=o=>{const n=new URLSearchParams(q);Object.entries(o).forEach(([k,v])=>v!==""&&v!=null?n.set(k,v):n.delete(k));const s=n.toString();return"#/shop"+(s?"?"+s:"")};
 const sorts=(raw?[["rel","bestMatch"]]:[]).concat([["pop","sortPop"],["new","sortNew"],["cheap","sortCheap"],["exp","sortExp"],["name","sortName"]]);
 const title=raw?`${t("resultsFor")} “${esc(raw)}”`:esc(c?c.name:t("shop"));
 const popular=visible().filter(p=>p.featured&&p.stock>0).slice(0,4);
 // facet counts (each ignores its own filter)
 const catCount=id=>base.filter(p=>inCat(p,id)&&fPrice(p)&&fStock(p)&&fAttr(p)).length;
 const stockCount=base.filter(p=>fCat(p)&&fPrice(p)&&fAttr(p)&&p.stock>0).length;
 const prices=visible().map(p=>p.price),top=Math.max(0,...prices);
 const step=top>400?100:top>150?50:top>60?20:10;const bands=[[null,step],[step,step*2],[step*2,step*4],[step*4,null]].filter(([a,b])=>visible().some(p=>(a===null||p.price>=a)&&(b===null||p.price<=b)));
 const bandLabel=([a,b])=>a===null?`${t("under")} ${money(b)}`:b===null?`${t("over")} ${money(a)}`:`${money(a)} – ${money(b)}`;
 const bandCount=([a,b])=>base.filter(p=>fCat(p)&&fStock(p)&&fAttr(p)&&(a===null||p.price>=a)&&(b===null||p.price<=b)).length;
 const active=[];
 if(raw)active.push([`“${esc(raw)}”`,link({q:""})]);if(c)active.push([esc(catLabel(c)),link({cat:"",in:""})]);
 if(min!==null||max!==null)active.push([min!==null&&max!==null?`${money(min)} – ${money(max)}`:min!==null?`${t("over")} ${money(min)}`:`${t("under")} ${money(max)}`,link({min:"",max:""})]);
 if(stock)active.push([t("inStockOnly"),link({stock:""})]);
 FL.forEach(f=>(fsel[f.id]||[]).forEach(v=>active.push([esc(v),link({["f_"+f.id]:fsel[f.id].filter(x=>x!==v).join(",")})])));
 const pool=base.filter(fCat),attrGroups=FL.filter(f=>pool.some(p=>pAttr(p,f.id).length)).map(f=>{const cur=fsel[f.id]||[];
  return `<div class="fgroup"><h4>${esc(f.name)}</h4>${(f.values||[]).map(o=>{const n=base.filter(p=>fCat(p)&&fPrice(p)&&fStock(p)&&fAttr(p,f.id)&&pAttr(p,f.id).includes(o.v)).length,on=cur.includes(o.v);if(!n&&!on&&!pool.some(p=>pAttr(p,f.id).includes(o.v)))return"";
   const nx=on?cur.filter(x=>x!==o.v):[...cur,o.v];return `<a class="fopt fchk ${on?"on":""} ${n||on?"":"dim"}" href="${link({["f_"+f.id]:nx.join(",")})}" role="checkbox" aria-checked="${on}"><span><i class="fbox" aria-hidden="true"></i>${swatch(f,o.v)}${esc(o.v)}</span><small>${n}</small></a>`}).join("")}</div>`}).join("");
 const shown=list.slice(0,shopShown);
 /* top-level category page: banner card (text on the left, wide photo on the right); subtitle and photo come from Seller Central */
 const banOn=c&&(!par||!!c.banner)&&!raw&&!q.get("all"),banner=(sub)=>`<div class="shell"><header class="catban"><div class="tx"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${par?` / <a href="${link({cat:par.id,all:"",in:""})}">${esc(par.name)}</a>`:""} / ${esc(c.name)}</div><h1>${title}</h1><p>${esc(c.subtitle||(par&&c.desc)||sub)}</p></div><div class="im">${(u=>u?`<img src="${esc(u)}" alt="" fetchpriority="high">`:`<span class="banld" aria-hidden="true"></span>`)(catBanImg(c))}</div></header></div>`;
 const about=c&&!par&&c.desc?`<section class="shell catabout"><div><h2>About ${esc(c.name)}</h2><p>${esc(c.desc)}</p></div></section>`:"";
 /* a category of made-to-order pages only: links to the pages instead of an empty product list */
 const madeList=arts.length&&!base.some(fCat)?`<div class="shell madelist">${arts.map(x=>{const A=artCfg(artOfCat(x.id));return `<a href="#/${ART_K[artOfCat(x.id)].path}"><h2>${esc(x.name)}</h2><p>${esc(A.lead)}</p><span class="textlink">See sizes and prices</span></a>`}).join("")}</div>`:"";
 if(madeList)return `${banOn?banner("Made to order"):`<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a> / ${esc(c.name)}</div><h1>${title}</h1><p>Made to order</p></div></div>`}${hmLanding(c,arts)}`;
 /* top-level category with subcategories: picture cards of the subcategories above the products */
 const subImg=x=>x.image||(visible().some(p=>inCat(p,x.id))?catImg(x):catImg(c));
 const subCards=c&&!par&&!raw&&subs.length?`<div class="shell"><nav class="subgrid" aria-label="${esc(c.name)}: subcategories">${subs.map(x=>{const n=catCount(x.id),art=artOfCat(x.id),soon=!n&&!art&&!visible().some(p=>inCat(p,x.id));return `<a class="cat subcard ${soon?"soon":""}" href="${art?"#/"+ART_K[art].path:link({cat:x.id,in:inPar(x,c.id)})}"><div class="ph"><img src="${esc(subImg(x))}" alt="" loading="lazy">${soon?`<span class="soonl">Coming soon</span>`:""}</div><b>${esc(x.name)}</b><small>${art&&!n?"Made to order":soon?"New items on the way":nItems(n)}</small></a>`}).join("")}</nav></div>`:"";
 /* category landing: subcategory cards + a few popular items + "View all"; any filter, sort or ?all=1 opens the full list */
 const landing=subCards&&!q.get("all")&&!q.get("sort")&&active.length===1;
 if(landing){const pop=list.slice(0,8);
  return `${banner(nItems(list.length))}${subCards}
  ${pop.length?`<section class="shell section catpop"><div class="section-head"><h2>Popular in ${esc(c.name)}</h2>${list.length>pop.length?`<a class="textlink" href="${link({all:"1"})}">View all ${list.length} →</a>`:""}</div>
  <div class="grid">${pop.map(card).join("")}</div>
  <div class="more"><a class="btn" href="${link({all:"1"})}">View all ${nItems(list.length)} in ${esc(c.name)}</a></div></section>`:`<div class="shell section"><div class="empty"><b>Coming soon</b>New items for ${esc(c.name)} are on the way.</div></div>`}${about}`}
 return `${banOn?banner(nItems(list.length)):""}<div class="page-head ${banOn?"pagesub":""}"><div class="shell">${banOn?"":`<div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${par?` / <a href="${link({cat:par.id,in:""})}">${esc(par.name)}</a>`:""}${c?" / "+esc(c.name):""}</div><h1>${title}</h1>${par&&c.desc&&!raw?`<p class="catdesc">${esc(c.desc)}</p>`:""}<p>${nItems(list.length)}${raw&&c?` ${t("inCat")} ${esc(c.name)}`:""}</p>`}
 ${subs.length&&!subCards?`<nav class="subchips" aria-label="${esc(topC.name)}: subcategories"><a class="subchip ${cat===topC.id?"on":""}" href="${link({cat:topC.id,in:""})}">All</a>${subs.map(x=>{const n=catCount(x.id);const art=artOfCat(x.id);return `<a class="subchip ${cat===x.id?"on":""} ${n||art?"":"dim"}" href="${art?"#/"+ART_K[art].path:link({cat:x.id,in:inPar(x,topC.id)})}">${esc(x.name)}${art&&!n?"":` <small>${n}</small>`}</a>`}).join("")}</nav>`:""}</div></div>${subCards}
 <div class="shell shoplayout"><aside class="filters" id="filters" aria-label="${t("filters")}"><div class="fhead"><h3>${t("filters")}</h3><button class="iconbtn mob" data-act="closeall" aria-label="${t("close")}">${X}</button></div>
 <div class="fgroup"><h4>${t("category")}</h4><a class="fopt ${!cat?"on":""}" href="${link({cat:"",in:""})}"><span>${t("allCats")}</span><small>${catCount("")}</small></a>${openCats().map(x=>{const n=catCount(x.id),row=(y,sub,n)=>{const art=!n&&(artOfCat(y.id)||subCats(y.id).some(z=>artOfCat(z.id)));return `<a class="fopt ${sub?"fsub":""} ${cat===y.id?"on":""} ${n||art?"":"dim"}" href="${artOfCat(y.id)?"#/"+ART_K[artOfCat(y.id)].path:link({cat:y.id,in:sub?inPar(y,x.id):""})}"><span>${esc(y.name)}</span>${art?"":`<small>${n}</small>`}</a>`};
  return row(x,false,n)+(topC&&topC.id===x.id?openSubs(x.id).map(y=>row(y,true,catCount(y.id))).join(""):"")}).join("")}</div>
 ${attrGroups}<div class="fgroup"><h4>${t("price")}</h4>${bands.map(bd=>{const on=min===bd[0]&&max===bd[1];return `<a class="fopt ${on?"on":""}" href="${on?link({min:"",max:""}):link({min:bd[0]??"",max:bd[1]??""})}"><span>${bandLabel(bd)}</span><small>${bandCount(bd)}</small></a>`}).join("")}
 <form class="prange" data-form="price"><input class="field" name="min" type="number" min="0" inputmode="decimal" placeholder="${t("min")}" value="${min??""}" aria-label="${t("min")}"><span>–</span><input class="field" name="max" type="number" min="0" inputmode="decimal" placeholder="${t("max")}" value="${max??""}" aria-label="${t("max")}"><button class="btn sm">${t("apply")}</button></form></div>
 <div class="fgroup"><h4>${t("availability")}</h4><label class="check"><input type="checkbox" data-act="fstock" ${stock?"checked":""}>${t("inStockOnly")} <small class="muted">(${stockCount})</small></label></div>
 ${active.length?`<a class="btn block" href="${raw?"#/shop?q="+encodeURIComponent(raw):"#/shop"}">${t("clearAll")}</a>`:""}
 <button class="btn primary block mob" data-act="closeall" style="margin-top:10px">${t("showResults")} (${list.length})</button></aside>
 <div class="shopmain"><div class="toolbar"><button class="btn sm mob" data-act="filters">${t("filters")}${active.length?` <span class="badge-in">${active.length}</span>`:""}</button><span class="muted small dsk">${list.length?`${t("showing")} ${shown.length} ${t("of")} ${list.length}`:""}</span>
 <label class="sortsel"><span class="muted small">${t("sort")}:</span><select data-act="fsort" aria-label="${t("sort")}">${sorts.map(([v,k])=>`<option value="${v}" ${sort===v?"selected":""}>${t(k)}</option>`).join("")}</select></label></div>
 ${active.length?`<div class="achips">${active.map(([l,h])=>`<a class="achip" href="${h}">${l} <span aria-hidden="true">×</span></a>`).join("")}</div>`:""}
 ${list.length?`<div class="grid g3">${shown.map(card).join("")}</div>${list.length>shown.length?`<div class="more"><p class="muted small">${t("showing")} ${shown.length} ${t("of")} ${list.length}</p><button class="btn" data-act="more">${t("showMore")}</button></div>`:""}`
 :c&&!raw&&!visible().some(p=>inCat(p,c.id))?`<div class="empty"><b>Coming soon</b>New items for ${esc(c.name)} are on the way.<br><br><a class="btn" href="${par?link({cat:par.id,all:"",in:""}):"#/shop"}">${par?"Back to "+esc(par.name):t("continueShop")}</a></div>`:`<div class="empty"><b>${raw?t("noMatch")+" “"+esc(raw)+"”":t("noResults")}</b>${t("noResultsS")}<br><br><a class="btn" href="${raw?"#/shop?q="+encodeURIComponent(raw):"#/shop"}">${t("resetFilters")}</a></div>${popular.length?`<div class="section-head" style="margin-top:40px"><h2>${t("popularNow")}</h2></div><div class="grid g3">${popular.map(card).join("")}</div>`:""}`}</div></div>`}
function setParams(o){const cur=new URLSearchParams(location.hash.split("?")[1]||"");Object.entries(o).forEach(([k,v])=>v!==""&&v!=null?cur.set(k,v):cur.delete(k));const s=cur.toString();location.hash="#/shop"+(s?"?"+s:"")}
function viewProduct(id){
 const p=prod(id);if(!p||!p.active)return notFound();
 const c=catOf(p.cat),cp=catParent(c),st=stockState(p),imgs=p.images&&p.images.length?p.images:[img0(p)];
 const rel=visible().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const specs=[...(p.brand&&!(p.specs||[]).some(s=>/^brand$/i.test(String(s[0]).trim()))?[["Brand",p.brand]]:[]),...filtFor(p.cat).filter(f=>pAttr(p,f.id).length).map(f=>[f.name,pAttr(p,f.id).join(", ")]),...(p.specs||[]).filter(s=>(s[0]||s[1])&&!filtFor(p.cat).some(f=>pAttr(p,f.id).length&&f.name.toLowerCase()===String(s[0]).trim().toLowerCase()))];
 const disc=p.oldPrice>p.price,out=st==="out",lead=leadOf(p),c0=shipCfg(),r=rating(p.id),hl=hlLines(p.highlights),short=specs.slice(0,5);
 const price=`<span class="price">${money(p.price)}</span>${disc?`<span class="old">${money(p.oldPrice)}</span>`:""}`;
 const add=(cls,txt)=>`<button class="btn primary ${cls}" data-act="addq" data-id="${p.id}" ${out?"disabled":""}>${out?t("notAvail"):txt||t("addToCart")}</button>`;
 const tabs=[p.desc?["pd-about","About"]:null,specs.length||p.sku?["pd-det","Details"]:null,["reviews","Reviews"+(r?" ("+r.n+")":"")],["pd-del","Delivery & returns"]].filter(Boolean);
 const SVG=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 const ST=shipTerms(),shipTxt=lead?`Made to order, ships in ${leadTxt(lead)}, then ${rngTxt(ST.std)} business days`:`Ships in ${rngTxt(ST.prep)} business days, then ${rngTxt(ST.std)} business days`;
 setTimeout(pdSetup,0);
 return `<div class="shell"><nav class="crumbs pdcr" aria-label="Breadcrumb"><a href="#/">${t("home")}</a> / <a href="#/shop">${t("shop")}</a>${cp?` / <a href="#/shop?cat=${cp.id}">${esc(cp.name)}</a>`:""}${c?` / <a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`:""} / <span aria-current="page">${esc(p.name)}</span></nav>
 <div class="pdp pdp4"><div class="gallery">${carouselHtml(imgs,p.imgAlt||p.name,"pdp",{thumbs:true,zoom:true})}${disc?`<span class="label sale pdoff">−${Math.round(100-p.price/p.oldPrice*100)}%</span>`:""}</div>
 <div class="pdinfo"><div class="pdhd">${p.brand?`<div class="pbrand">Brand: <a href="#/shop?q=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a></div>`:""}<h1>${esc(p.name)}</h1><div class="pdmeta">${r?`<button class="crate rlink" data-act="toreviews">${stars(r.avg,17)}<span>${r.avg.toFixed(1)} · ${r.n} ${r.n===1?"review":"reviews"}</span></button>`:`<button class="crate rlink" data-act="toreviews"><span>Write the first review</span></button>`}${p.sku?`<span>Item ${esc(p.sku)}</span>`:""}</div></div>
 <div class="pdrest">${p.short?`<p class="lead">${esc(p.short)}</p>`:""}${optsHtml(p,"pdp")}${hl.length?`<ul class="pdhl">${hl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${short.length?`<table class="specs">${short.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("")}</table>`:""}${specs.length>short.length?`<button type="button" class="linkbtn pdmore" data-act="pdgo" data-to="pd-det">All details</button>`:""}</div></div>
 <aside class="buybox" aria-label="Buy"><div class="pricebox">${price}</div>${disc?`<div class="pdsave">You save ${money(p.oldPrice-p.price)}</div>`:""}
 ${lead&&!out?`<div class="mto"><b>Made to order</b> · ships in ${leadTxt(lead)}</div>`:`<span class="stock ${st}">${out?t("out"):st==="low"?t("low"):t("inStock")}</span>`}
 <div class="pdbuy"><div class="qty"><button data-act="q-" aria-label="Less">−</button><input id="pq" type="number" min="1" max="${Math.max(1,Math.min(p.stock,qtyLimit()))}" value="1" aria-label="${t("qty")}" ${out?"disabled":""}><button data-act="q+" aria-label="More">+</button></div>${add("pdadd")}<button class="btn buynow" data-act="buynow" data-id="${p.id}" data-scope="pdp" ${out?"hidden":""}>Buy now</button></div>
 ${p.wall&&p.wall.img?`<button type="button" class="ptwallbtn pdwallbtn" data-act="wallp" data-id="${p.id}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="5" y="4" width="14" height="11" rx="1"/><path d="M5 12l4-3 3 2 3-3 4 3"/><path d="M3 20h18M8 20v-3h8v3"/></svg><span><b>See it on your wall</b><em>Try it on a photo of your room · ${esc(String(p.wall.w))}×${esc(String(p.wall.h))} in</em></span></button>`:""}<div class="pdlinks"><button type="button" class="fav-inline ${favs.includes(p.id)?"on":""}" data-act="fav" data-id="${p.id}">${ICON.heart.replace("<svg",'<svg width="18" height="18"')}<span class="a">Save</span><span class="b">Saved</span></button><button type="button" data-act="perkchat">${SVG('<path d="M4 5h16v11H10l-5 4v-4H4z"/>')}Ask a question</button></div>
 <ul class="pdship"><li>${SVG('<path d="M3 6.5h10.5v10H3zM13.5 10H18l3 3.2v3.3h-7.5"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17.2" cy="17.6" r="1.9"/>')}<div><b>${shipFeeOf(p)>0?`Delivery ${money(shipFeeOf(p))}`:"Free delivery"}</b><span>${shipTxt}${c0.expOn?`. Express +${money(Math.max(0,c0.exp-c0.std))}`:""}. More of this item ships at no extra cost</span></div></li><li>${SVG('<path d="M9 14.5 4 9.5l5-5M4 9.5h10.5a5.5 5.5 0 0 1 0 11H11"/>')}<div><b>${lead?"Made to order — no returns":c0.days+"-day returns"}</b><span><a href="#/returns">Return policy</a></span></div></li><li>${SVG('<path d="M12 3l7.5 3v5.6c0 4.4-3.2 7.8-7.5 9.4-4.3-1.6-7.5-5-7.5-9.4V6zM9 12l2.2 2.2L15.2 10"/>')}<div><b>Secure checkout</b><span>${c0.pay?"Pay by card":"Card, by a payment link"}</span></div></li></ul></aside></div></div>
 <section class="fbt shell" id="fbt" aria-labelledby="fbtH" hidden></section>
 <nav class="pdtabs" aria-label="Product sections"><div class="shell">${tabs.map(([k,l],i)=>`<button type="button" class="${i?"":"on"}" data-act="pdgo" data-to="${k}">${l}</button>`).join("")}<div class="pdmini">${price}${add("")}</div></div></nav>
 <div class="shell pdbody"><div class="pdtwo${p.desc&&(specs.length||p.sku)?"":" one"}">${p.desc?`<section id="pd-about"><h2>${t("description")}</h2><div class="desc">${esc(p.desc)}</div></section>`:""}${specs.length||p.sku?`<section id="pd-det"><h2>${t("specs")}</h2><table class="specs">${[...specs,...(p.sku?[["Item number",p.sku]]:[])].map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("")}</table></section>`:""}</div>
 ${reviewsHtml(p)}
 <section id="pd-del"><h2>Delivery & returns</h2><div class="pddl"><div><b>${shipFeeOf(p)>0?`Standard shipping, ${money(shipFeeOf(p))}`:"Free standard shipping"}</b><p>${lead?`Made to order: ships in ${leadTxt(lead)}`:`Ships within ${rngTxt(ST.prep)} business days`}, then ${rngTxt(ST.std)} business days on the way. Shipping is charged once per item, however many you order; each different item in your cart adds its own. <a class="textlink" href="#/delivery">Shipping & payment</a></p></div><div><b>${lead?"Made to order — no returns":c0.days+" days to return"}</b><p>${lead?"Made-to-order items can’t be returned. If it arrives damaged, message us within 48 hours of delivery.":"Unused and in the original packaging, counted from delivery."} <a class="textlink" href="#/returns">Return policy</a></p></div><div><b>Arrived damaged?</b><p>Send us a photo and we’ll cover the return label.</p></div></div></section>
 ${rel.length?`<section><h2>${t("related")}</h2><div class="grid">${rel.map(card).join("")}</div></section>`:""}</div>
 <div class="pdbar"><div>${price}</div>${add("")}</div>`}
/* product page: header height for the sticky parts, current section, small price + button in the section bar once the buy button is off screen */
let pdIO=null;
function pdHead(){const h=document.querySelector(".header");if(h)document.documentElement.style.setProperty("--hh",h.offsetHeight+"px")}
function pdSetup(){optSync("pdp");{const b=$(".pdp4 [data-act=\"addq\"]");if(b)fbtFill(b.dataset.id)}const b=document.querySelector(".pdadd"),n=document.querySelector(".pdtabs");if(pdIO){pdIO.disconnect();pdIO=null}if(!b||!n)return;pdHead();
 if("IntersectionObserver"in window){pdIO=new IntersectionObserver(es=>n.classList.toggle("mini",!es[0].isIntersecting),{rootMargin:"-110px 0px 0px 0px"});pdIO.observe(b)}}
addEventListener("resize",pdHead);
let pdLock=0,pdT=0;addEventListener("scroll",()=>{if(pdT||Date.now()<pdLock||!document.querySelector(".pdtabs"))return;pdT=requestAnimationFrame(()=>{pdT=0;const L=[...document.querySelectorAll(".pdtabs [data-to]")],n=document.querySelector(".pdtabs");if(!n||!L.length)return;const y=n.getBoundingClientRect().bottom+40;let k=0;L.forEach((x,i)=>{const s=document.getElementById(x.dataset.to);if(s&&s.getBoundingClientRect().top<=y)k=i});
  /* About and Details stand side by side: while scrolling, About is marked */
 const a=document.getElementById("pd-about"),d=document.getElementById("pd-det");if(L[k].dataset.to==="pd-det"&&a&&d&&Math.abs(a.getBoundingClientRect().top-d.getBoundingClientRect().top)<4)k=Math.max(0,k-1);
 L.forEach((x,i)=>x.classList.toggle("on",i===k))})},{passive:true});
function viewCart(){
 const L=cartLines();
 if(!L.length)return `<div class="page-head"><div class="shell"><h1>${t("cart")}</h1></div></div><div class="shell section"><div class="empty"><b>${t("cartEmpty")}</b>${t("cartEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`;
 return `<div class="page-head"><div class="shell"><h1>${t("cart")}</h1></div></div><div class="shell cartgrid"><div>${L.map(l=>`<div class="line"><a href="#/product/${l.p.id}"><img src="${esc(lImg(l))}" alt=""></a><div><h3><a href="#/product/${l.p.id}">${esc(l.p.name)}</a></h3>${l.opt?`<div class="optline">${esc(optStr(l.opt,l.p))}</div>`:""}${l.sku?`<div class="optline">Item # ${esc(l.sku)}</div>`:""}${leadOf(l.p)?`<div class="optline mtol">Made to order · ships in ${leadTxt(leadOf(l.p))}</div>`:""}<div class="unit">${money(l.pr)} / ${t("pcs")}</div><button class="linkbtn" data-act="rm" data-k="${esc(l.k)}">${t("remove")}</button></div>
 <div class="right"><div class="qty"><button data-act="cq" data-d="-1" data-k="${esc(l.k)}">−</button><input type="number" value="${l.qty}" min="1" max="${lineMax(l)}" data-act="cqi" data-k="${esc(l.k)}" aria-label="${t("qty")}"><button data-act="cq" data-d="1" data-k="${esc(l.k)}">+</button></div><b>${money(l.pr*l.qty)}</b></div></div>`).join("")}
 <a class="textlink" href="#/shop">← ${t("continueShop")}</a></div>${summary(true)}</div>`}
/* ===== shipping & sales tax (same rules as private.prepare_order in the database) ===== */
function shipCfg(){const s=S.settings,n=(v,d)=>{const x=parseFloat(v);return isNaN(x)?d:x},on=v=>v===true||v==="1"||v==="true";
 return{std:n(s.shipStandard,12),exp:n(s.shipExpress,25),expOn:on(s.expressOn),pay:on(s.paymentsOn),rates:s.taxRates&&typeof s.taxRates==="object"?s.taxRates:{},taxShip:on(s.taxShipping),days:n(s.returnDays,14)}}
function deliveryOpts(){const c=shipCfg(),T=shipTerms(),L=[{k:"standard",label:`Standard shipping (${rngTxt(T.std)} business days)`,price:shipCost(0,false)}];if(c.expOn)L.push({k:"express",label:`Express shipping (${rngTxt(T.exp)} business days)`,price:shipCost(0,true)});return L}
/* shipping is charged once per different product (any quantity / variant): the product's own rate or the shop's standard rate — same as private.quote_order */
function shipFeeOf(p){const c=shipCfg();return p&&p.shipFee!=null&&!isNaN(+p.shipFee)?+p.shipFee:c.std}
function shipStdOf(lines){const seen=new Set();let t=0;(lines||[]).forEach(l=>{const p=l.p||prod(l.id);if(!p||seen.has(p.id))return;seen.add(p.id);t+=shipFeeOf(p)});return seen.size?Math.round(t*100)/100:shipCfg().std}
function shipCost(sub,express,lines){const c=shipCfg(),std=shipStdOf(lines||coLines());return express&&c.expOn?Math.round((std+Math.max(0,c.exp-c.std))*100)/100:std}
function taxRate(st){const r=parseFloat(shipCfg().rates[st]);return isNaN(r)?0:Math.min(20,Math.max(0,r))}
function calcTotals(sub,express,st,lines){const c=shipCfg(),ship=shipCost(sub,express,lines),rate=st?taxRate(st):0,tax=Math.round((sub+(c.taxShip?ship:0))*rate+1e-9)/100;
 return{sub,ship,rate,tax,total:Math.round((sub+ship+tax)*100)/100,express:!!(express&&c.expOn)}}
function shipNote(){const c=shipCfg(),T=shipTerms();return `Standard (${rngTxt(T.std)} business days) — ${money(c.std)}${c.expOn?` · Express (${rngTxt(T.exp)} business days) — ${money(c.exp)}`:""}`}
function summary(withBtn,st,express){
 const sub=withBtn?cartTotal():coTotal(),T=calcTotals(sub,express,st,withBtn?cartLines():coLines());
 return `<aside class="summary ${withBtn?"":"cosum"}" id="coSum">${withBtn?`<h3>${t("yourOrder")}</h3>`:`<div class="cosumhead"><h3>Order summary</h3>${isBuyNow()?"":`<a class="textlink" href="#/cart">Edit cart</a>`}</div><div class="colines">${coLines().map(l=>`<div class="coline"><img src="${esc(lImg(l))}" alt="" loading="lazy"><div><b>${esc(l.p.name)}</b>${l.opt?`<span>${esc(optStr(l.opt,l.p))}</span>`:""}<span>Qty: ${l.qty}${l.sku?` · Item # ${esc(l.sku)}`:""}</span></div><strong>${money(l.pr*l.qty)}</strong></div>`).join("")}</div>`}
 <div class="row"><span>${t("subtotal")}</span><b>${money(sub)}</b></div><div class="row"><span>${t("shipping")}${T.express?" (Express)":""}</span><span>${money(T.ship)}</span></div>
 <div class="row"><span>Estimated sales tax${!withBtn&&st?` <span class="muted small">(${T.rate?esc(st)+" "+(+T.rate.toFixed(3))+"%":"no sales tax in "+esc(st)})</span>`:""}</span><span${withBtn||!st?' class="muted small"':""}>${withBtn?"Calculated at checkout":st?money(T.tax):"Select your state"}</span></div>
 ${(()=>{const X=withBtn?cartLines():coLines(),M=leadMaxOf(X.map(l=>leadOf(l.p)));return M?`<p class="mto small">${X.every(l=>leadOf(l.p))?"Made to order":"Includes a made-to-order item"} — ships in ${leadTxt(M)}${X.every(l=>leadOf(l.p))?"":". In-stock items may ship earlier"}.</p>`:""})()}<div class="row total"><span>${withBtn?"Estimated total":t("total")}</span><span>${money(withBtn?T.sub+T.ship:T.total)}</span></div>${withBtn?`<a class="btn primary block" style="margin-top:14px" href="#/checkout">${t("checkout")} →</a>`:`<p class="small muted cotaxnote">USD · Tax calculated based on shipping address</p><button class="btn primary block cosumbtn" form="coForm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>${shipCfg().pay?"Continue to payment":t("placeOrder")}</button>`}</aside>`}
/* "John Smith" → ["John","Smith"]; last name = everything after the first word */
const splitName=n=>{const w=String(n||"").trim().split(/\s+/).filter(Boolean);return [w[0]||"",w.slice(1).join(" ")]};
function viewCheckout(){
 if(!coLines().length){location.hash=/[?&]buy=1/.test(location.hash)?"#/":"#/cart";return""}
 const o=s=>(s||"").split("\n").map(x=>x.trim()).filter(Boolean);let d=LS.get("buyer",{});
 if(user&&!profile){loadProfile().then(()=>{if(location.hash.startsWith("#/checkout"))render()})}
 if(user&&!Addr.list){Addr.load().then(()=>{if(location.hash.startsWith("#/checkout")){const f=$('[data-form="checkout"]'),dirty=f&&f.dataset.touched;if(!dirty)render()}}).catch(()=>{Addr.list=[]})}
 const AL=user&&Addr.list||[],AD=AL.find(a=>a.is_default)||AL[0];
 if(user&&profile)d={...d,name:profile.full_name||d.name,phone:profile.phone||d.phone,email:user.email,city:profile.city||d.city,address:profile.address_line||d.address,address2:profile.address_line?(profile.address_line2||""):d.address2,state:profile.state||d.state,zip:profile.zip||d.zip};
 if(AD)d={...d,address:AD.address,address2:AD.address2||"",city:AD.city,state:AD.state,zip:AD.zip,phone:d.phone||AD.phone||""};
 const nm=splitName(AD&&AD.name||d.name);
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/cart">${t("cart")}</a> / ${t("checkout")}</div><h1>${t("checkoutT")}</h1></div></div>
 <div class="shell cartgrid"><form class="stack" id="coForm" data-form="checkout" novalidate>${isBuyNow()?`<div class="signhint buynowbar"><b>Buy now:</b> you’re checking out just this item.${cartLines().length?` Your cart (${cartLines().reduce((s,l)=>s+l.qty,0)}) is saved — <a class="textlink" href="#/cart">go to cart</a>.`:""}</div>`:""}${sb&&!user?`<div class="signhint">Have an account? <a class="textlink" href="#/account" data-act="cologin">Sign in</a> for faster checkout — or continue as a guest.</div>`:""}<div class="panel"><h2>${t("contactsT")}</h2><div class="form">
 <div><label>${t("email")} <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" value="${esc(d.email)}" required><div class="ferr" data-for="email"></div></div>
 <div><label>${t("phone")} <span class="req">*</span></label><input class="field" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(d.phone)}" placeholder="(555) 123-4567" required><div class="ferr" data-for="phone"></div></div>
 <p class="full help" style="margin:0">We’ll email your order confirmation and tracking number. Your phone is only used by the carrier for delivery.</p></div></div>
 <div class="panel"><h2>Shipping address</h2><div class="form coname"><div><label>First name <span class="req">*</span></label><input class="field" name="first" autocomplete="given-name" maxlength="60" value="${esc(nm[0])}" placeholder="John" required></div>
 <div><label>Last name <span class="req">*</span></label><input class="field" name="last" autocomplete="family-name" maxlength="60" value="${esc(nm[1])}" placeholder="Smith" required></div></div>${AL.length?`<div class="coaddrs" role="radiogroup" aria-label="Shipping address">${AL.map(a=>`<label class="coaddr"><input type="radio" name="shipto" value="${a.id}" data-act="coaddr" ${a===AD?"checked":""}><span><b>${esc(a.name)}</b>${a.is_default?' <span class="adrdef">Default</span>':""}<br>${esc(Addr.line(a))}, United States${a.phone?`<br><span class="muted small">${esc(a.phone)}</span>`:""}</span></label>`).join("")}<label class="coaddr"><input type="radio" name="shipto" value="" data-act="coaddr"><span><b>Ship to a different address</b></span></label><a class="textlink small" href="#/account/addresses">Manage my addresses</a></div>`:""}<div class="form coaddrform" style="margin-top:10px" ${AD?"hidden":""}><div class="full"><label>Street address <span class="req">*</span></label><input class="field" name="address" autocomplete="address-line1" maxlength="150" value="${esc(d.address)}" placeholder="123 Main Street" required><div class="ferr" data-for="address"></div></div>
 <div class="full"><label>Apartment, suite, etc. <span class="muted small">(optional)</span></label><input class="field" name="address2" autocomplete="address-line2" maxlength="60" placeholder="Apt 4B" value="${esc(d.address2||"")}"></div>
 <div class="full"><label>${t("city")} <span class="req">*</span></label><input class="field" name="city" autocomplete="address-level2" maxlength="100" value="${esc(d.city)}" placeholder="Miami" required></div>
 <div><label>State <span class="req">*</span></label><select class="field" name="state" autocomplete="address-level1" required><option value="">Select state</option>${US_STATES.map(([c,n])=>`<option value="${c}" ${stateCode(d.state)===c?"selected":""}>${n}</option>`).join("")}</select></div>
 <div><label>ZIP code <span class="req">*</span></label><input class="field" name="zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" value="${esc(d.zip)}" placeholder="33101" required><div class="ferr" data-for="zip"></div></div>
 <div class="full"><label>Country</label><input class="field" value="United States" disabled></div>${user?`<label class="check full" ${AD?"hidden":""}><input type="checkbox" name="saveaddr" value="1" ${AD?"":"checked"}> Save this address for future orders</label>`:""}</div></div>
 <div class="panel"><h2>${t("deliveryM")}</h2><div class="radio">${deliveryOpts().map((x,i)=>{return `<label class="shipopt"><input type="radio" name="delivery" value="${esc(x.label)}" ${i?"":"checked"}><span>${esc(x.label)}</span><b>${money(x.price)}</b></label>`}).join("")}</div></div>
 <div class="panel"><h2>${t("paymentM")}</h2>${shipCfg().pay?`<div class="paysecure"><div><b>Pay securely by card, Apple Pay or Google Pay</b><br><span class="small muted">You’ll complete payment on a secure Stripe page. Your order is placed as soon as the payment goes through.</span></div></div><input type="hidden" name="payment" value="Card (Stripe)">`:payStub(o(S.settings.paymentOptions)[0]||"Card — we’ll email you a secure payment link")}
 <div style="margin-top:14px"><label class="lbl">${t("comment")}</label><textarea class="field" name="comment"></textarea></div></div>
 ${devOn()?`<div class="note devnote"><b>Coming soon.</b> ${esc(DEV_MSG)}</div>`:""}<div id="coErr">${/[?&]canceled=1/.test(location.hash)?`<div class="note">Payment was cancelled — nothing was charged. Your cart is saved, you can try again.</div>`:""}</div><p class="small muted" style="margin:0">By placing your order, you agree to our <a class="textlink" href="#/terms" target="_blank">Terms of Service</a> and <a class="textlink" href="#/privacy" target="_blank">Privacy Policy</a>.</p><button class="btn primary block coplace" style="padding:15px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>${shipCfg().pay?"Continue to payment":t("placeOrder")}</button></form>${summary(false,stateCode(d.state),false)}</div>`}
function orderText(o){
 const L=o.lines.map(l=>`• ${l.name}${l.opt?" — "+optStr(l.opt,prod(l.id)):""}${l.sku?" ("+l.sku+")":""} × ${l.qty} = ${money(l.price*l.qty)}`).join("\n");
 return `${lang==="en"?"New order":"Нове замовлення"} ${o.no}\n\n${L}\n\n${o.sub!=null?`${t("subtotal")}: ${money(o.sub)}\n${t("shipping")}: ${o.ship?money(o.ship):t("free")}\nSales tax: ${money(o.tax||0)}\n`:""}${t("total")}: ${money(o.total)}\n\n${t("name")}: ${o.c.name}\n${t("phone")}: ${o.c.phone}${o.c.email?"\n"+t("email")+": "+o.c.email:""}\n${t("deliveryM")}: ${o.c.delivery}\n${t("city")}: ${o.c.city}${o.c.address?", "+o.c.address:""}\n${t("paymentM")}: ${o.c.payment}${o.c.comment?"\n"+t("comment")+": "+o.c.comment:""}`}
function checkoutErrors(fd){
 const e={};[...("first" in fd?["first","last"]:["name"]),"email","phone","address","city","state","zip"].forEach(k=>{if(!String(fd[k]||"").trim())e[k]="Required"});
 if(!e.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.email).trim()))e.email="Please enter a valid email, e.g. name@example.com";
 if(!e.phone&&String(fd.phone).replace(/\D/g,"").length<10)e.phone="Please enter a 10-digit phone number";
 if(!e.zip&&!/^\d{5}(-\d{4})?$/.test(String(fd.zip).trim()))e.zip="ZIP code must be 5 digits";
 if(!e.address&&!(/\d/.test(fd.address)&&/[a-z]/i.test(fd.address)))e.address="Please include the house number and street, e.g. 123 Main St";
 return e}
async function placeOrder(f){
 const fd=Object.fromEntries(new FormData(f));["first","last","email","phone","address","address2","city","zip"].forEach(k=>fd[k]=String(fd[k]||"").trim());fd.name=(fd.first+" "+fd.last).trim();
 const errs=checkoutErrors(fd),bad=Object.keys(errs);
 f.querySelectorAll(".field").forEach(i=>i.classList.toggle("bad",bad.includes(i.name)));
 f.querySelectorAll(".ferr").forEach(x=>{const m=errs[x.dataset.for];x.textContent=m&&m!=="Required"?m:""});
 if(bad.length){const ab=f.querySelector(".coaddrform");if(ab&&ab.hidden&&[...ab.querySelectorAll(".field.bad")].length){ab.hidden=false;const nw=f.querySelector('[name=shipto][value=""]');if(nw)nw.checked=true}$("#coErr").innerHTML=`<div class="note">${t("required")}</div>`;const first=f.querySelector(".field.bad");first&&first.focus();return}
 if(devOn()&&!devTester(fd.email)){$("#coErr").innerHTML=`<div class="note">${esc(DEV_MSG)}</div>`;return}
 $("#coErr").innerHTML="";Addr.saveFromCheckout({...fd});fd.address=fd.address+(fd.address2?", "+fd.address2:"");delete fd.saveaddr;delete fd.shipto;delete fd.first;delete fd.last;
 const btn=f.querySelector("button.coplace")||f.querySelector("button:last-child"),sbtn=$(".cosumbtn");btn.disabled=true;if(sbtn)sbtn.disabled=true;
 if(shipCfg().pay){const r=await startPayment(fd);if(!r.ok){btn.disabled=false;if(sbtn)sbtn.disabled=false;$("#coErr").innerHTML=`<div class="note">${r.msg}</div>`;if(r.stock)refreshCatalog()}return}
 const d=new Date(),no="CHV-"+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+"-"+Math.floor(1000+Math.random()*9000);
 const o={no,date:d.toISOString(),lines:coLines().map(l=>({id:l.p.id,name:l.p.name,sku:l.sku,price:l.pr,qty:l.qty,...(l.opt?{opt:l.opt}:{})})),c:fd,sent:false};
 const T=calcTotals(coTotal(),/express/i.test(fd.delivery||""),fd.state);Object.assign(o,{sub:T.sub,ship:T.ship,tax:T.tax,rate:T.rate,total:T.total});const bn=!!isBuyNow();
 LS.set("buyer",{name:fd.name,phone:fd.phone,email:fd.email,city:fd.city,address:fd.address.replace(", "+fd.address2,"").replace(/, $/,""),address2:fd.address2,state:fd.state,zip:fd.zip});
 let res={ok:false};try{res=await saveOrderToDb(o)}catch(e){}
 if(res.stock){$("#coErr").innerHTML=`<div class="note">${esc(res.msg)} <a class="textlink" href="#/cart">Go to cart →</a></div>`;btn.disabled=false;if(sbtn)sbtn.disabled=false;refreshCatalog();return}
 o.sent=res.ok;o.db=res.ok;o.mine=!!(res.ok&&user);if(res.ok)setTimeout(refreshCatalog,800);
 const ep=(S.settings.formEndpoint||"").trim();
 if(ep&&!o.sent){try{const r=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({order:o.no,total:o.total,message:orderText(o),email:fd.email||undefined,_subject:"New order "+o.no})});o.sent=r.ok}catch(e){o.sent=false}}
 LS.set("lastOrder",o);if(bn){buyNow=null;LS.set("buynow",null)}else setCart([]);location.hash="#/order";}
function viewOrder(q){
 if(q&&q.get("paid"))return viewPaid(q.get("paid"));
 const o=LS.get("lastOrder",null);if(!o)return notFound();const st=S.settings,txt=orderText(o);
 const tg=(st.telegram||"").replace(/^@/,""),vb=(st.viber||"").replace(/[^\d+]/g,"");
 return `<div class="shell section" style="max-width:760px"><div class="panel"><span class="eyebrow">${t("orderNo")}: ${esc(o.no)}</span><h1 style="font-size:36px;margin:8px 0 14px">${t("orderT")}</h1>
 ${o.sent?`<div class="okbox">${t("orderSent")}</div>${o.mine?`<p style="margin-top:14px"><a class="textlink" href="#/account/orders">View your orders →</a></p>`:""}`:`<p>${t("orderSend")}</p><textarea class="field" id="otext" readonly style="min-height:220px;font-size:13px">${esc(txt)}</textarea>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${tg?`<button class="btn primary" data-act="tg" data-u="${esc(tg)}">${t("sendTg")}</button>`:""}${st.email?`<a class="btn ${tg?"":"primary"}" href="mailto:${esc(st.email)}?subject=${encodeURIComponent((lang==="en"?"Order ":"Замовлення ")+o.no)}&body=${encodeURIComponent(txt)}">${t("sendEmail")}</a>`:""}${vb?`<a class="btn" href="viber://chat?number=${encodeURIComponent(vb)}" data-act="copyorder">${t("sendViber")}</a>`:""}<button class="btn" data-act="copyorder">${t("copy")}</button>${st.phone?`<a class="btn ghost" href="tel:${esc(st.phone.replace(/[^+\d]/g,""))}">${t("call")} ${esc(st.phone)}</a>`:""}</div>`}
 <p style="margin-top:16px"><a class="btn" href="#/track?no=${encodeURIComponent(o.no)}">Track your order</a></p><br><a class="textlink" href="#/">← ${t("backHome")}</a></div></div>`}
/* ===== online payment (Stripe) — module is switched on in Seller Central → Settings ===== */
const PAY_FN=SB_URL+"/functions/v1/";
async function startPayment(fd){
 const items=coLines().map(l=>({id:l.p.id,qty:l.qty,...(l.opt?{opt:l.opt}:{})}));
 const customer={name:fd.name,phone:fd.phone,email:fd.email,delivery:fd.delivery,city:fd.city,state:fd.state,zip:fd.zip,address:fd.address,address2:fd.address2||null,comment:fd.comment||null,payment:"Card (Stripe)"};
 let token=SB_KEY;try{const{data}=await sb.auth.getSession();if(data&&data.session)token=data.session.access_token}catch(e){}
 try{const r=await fetch(PAY_FN+"payments-checkout",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+token},body:JSON.stringify({customer,items,return_url:location.origin+location.pathname})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.url){LS.set("pendingPay",{id:d.id,buyNow:!!isBuyNow(),at:Date.now()});location.href=d.url;return{ok:true}}
  const m=String(d.error||"");let x=m.match(/OUT_OF_STOCK:(.+):(\d+)/);if(x)return{ok:false,stock:true,msg:esc(+x[2]>0?`Only ${x[2]} left of “${x[1]}”. Please update the quantity in your cart.`:`“${x[1]}” just sold out. Please remove it from your cart.`)};
  x=m.match(/QTY_LIMIT:(.+):(\d+)/);if(x)return{ok:false,stock:true,msg:esc(`You can order up to ${x[2]} of “${x[1]}” per order. Please lower the quantity in your cart.`)};
  x=m.match(/BAD_FIELD:(\w+)/);if(x)return{ok:false,msg:`Please check your ${esc(x[1])}.`};
  x=m.match(/UNAVAILABLE:(.+)/);if(x)return{ok:false,stock:true,msg:esc(`“${x[1]}” is no longer available. Please remove it from your cart.`)};
  if(/OPTION_REQUIRED/.test(m))return{ok:false,stock:true,msg:"The options for one of the items have changed. Please remove it from your cart and add it again."};
  return{ok:false,msg:`Online payment is temporarily unavailable. Please try again in a few minutes or <a class="textlink" href="#/contacts">contact us</a>.`}}
 catch(e){return{ok:false,msg:"Can’t reach the payment page. Check your connection and try again."}}}
function viewPaid(id){setTimeout(()=>pollPaid(id,0),0);
 return `<div class="shell section" style="max-width:760px"><div class="panel" id="paidBox"><span class="eyebrow">Payment</span><h1 style="font-size:32px;margin:8px 0 14px">Thank you! Confirming your payment…</h1><p class="muted">This usually takes a few seconds. Please don’t close this page.</p></div></div>`}
async function pollPaid(id,n){const box=$("#paidBox");if(!box)return;let d={};
 try{const r=await fetch(PAY_FN+"payments-status?id="+encodeURIComponent(id),{headers:{apikey:SB_KEY}});d=await r.json()}catch(e){}
 if(d.status==="paid"&&d.order_no){Trk.purchase(d.order_no,null);const p=LS.get("pendingPay",null);if(p&&p.id===id){if(p.buyNow){buyNow=null;LS.set("buynow",null)}else setCart([]);LS.set("pendingPay",null)}
  box.innerHTML=`<span class="eyebrow">Order ${esc(d.order_no)}</span><h1 style="font-size:34px;margin:8px 0 14px">Thank you — your order is confirmed!</h1><div class="okbox">Payment received. We’ll email you when your order ships.</div><p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn primary" href="#/track?no=${encodeURIComponent(d.order_no)}">Track your order</a>${user?`<a class="btn" href="#/account/orders">My orders & invoice</a>`:""}<a class="btn ghost" href="#/">${t("backHome")}</a></p>`;setTimeout(refreshCatalog,800);return}
 if(d.status==="failed"){box.innerHTML=`<h1 style="font-size:30px;margin:0 0 12px">We couldn’t complete your order</h1><div class="note">An item sold out while you were paying, so we refunded your payment in full. It can take 5–10 business days to appear.</div><p style="margin-top:14px"><a class="btn" href="#/cart">Back to cart</a> <a class="btn ghost" href="#/contacts">Contact us</a></p>`;return}
 if(n<40)setTimeout(()=>pollPaid(id,n+1),n<10?1500:3000);
 else box.innerHTML=`<h1 style="font-size:30px;margin:0 0 12px">Payment received — we’re finishing your order</h1><p>It’s taking a little longer than usual. You’ll get an email confirmation shortly${user?`, and the order will appear in <a class="textlink" href="#/account/orders">My orders</a>`:""}.</p><p class="small muted">Reference: ${esc(id)}</p>`}
function viewFavs(){const L=favs.map(prod).filter(p=>p&&p.active);return `<div class="page-head"><div class="shell"><h1>${t("favorites")}</h1></div></div><div class="shell section">${L.length?`<div class="grid">${L.map(card).join("")}</div>`:`<div class="empty"><b>${t("favEmpty")}</b>${t("favEmptyS")}</div>`}</div>`}
function viewText(title,text){return `<div class="page-head"><div class="shell"><h1>${esc(title)}</h1></div></div><div class="shell section"><div class="prose">${esc(text)}</div></div>`}
function viewContacts(){const c=S.settings;const r=(l,v,h)=>v?`<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line)"><span class="muted">${l}</span>${h?`<a class="textlink" href="${h}">${esc(v)}</a>`:`<b>${esc(v)}</b>`}</div>`:"";
 const nm=(user&&((profile&&profile.full_name)||(user.user_metadata&&user.user_metadata.full_name)))||LS.get("ctName",""),em=(user&&user.email)||LS.get("ctEmail","");
 return `<div class="page-head"><div class="shell"><h1>${t("contacts")}</h1><p>Questions about an order or a product? Send us a message.</p></div></div><div class="shell section contactgrid">
 <div class="panel"><h2>Contact us</h2><form class="stack" data-form="contact" data-captcha="contact" novalidate><div class="form"><div><label>Name <span class="req">*</span></label><input class="field" name="name" autocomplete="name" maxlength="120" value="${esc(nm)}" required></div><div><label>Email <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" value="${esc(em)}" required></div><div class="full"><label>Order number (optional)</label><input class="field" name="order_no" maxlength="40" placeholder="CHV-…"></div><div class="full"><label>Message <span class="req">*</span></label><textarea class="field" name="body" maxlength="5000" required style="min-height:140px"></textarea></div></div><input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"><div id="ctMsg"></div><button class="btn primary">Send message</button></form></div>
 <div class="panel"><h2>Other ways to reach us</h2>${r(t("phone"),c.phone,"tel:"+(c.phone||"").replace(/[^+\d]/g,""))}${r(t("email"),c.email,"mailto:"+c.email)}${r("Instagram",c.instagram,"https://instagram.com/"+(c.instagram||"").replace(/^@/,""))}${r(t("hours"),c.hours)}${c.address?`<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line);align-items:flex-start"><span class="muted">Address</span><span style="text-align:right">${esc(c.address).replace(/\n/g,"<br>")}</span></div>`:""}</div></div>`}

/* ===== checkout helpers ===== */
function stateCode(v){v=String(v||"").trim();if(!v)return"";const u=v.toUpperCase();const f=US_STATES.find(([c,n])=>c===u||n.toUpperCase()===u);return f?f[0]:""}

/* ===== order tracking ===== */
const fmtDay=s=>{if(!s)return"";const[y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})};
function payLine(o){const k=o.payment_status;if(!k||o.status==="cancelled")return"";return k==="unpaid"?"":k==="paid"?`<div class="otrk-pay paid">Payment received — thank you!</div>`:`<div class="otrk-pay">${k==="refunded"?"Refunded":"Partially refunded"}. Refunds can take 5–10 business days to appear.</div>`}
function orderTracker(o){
 if(o.status==="cancelled"||o.status==="returned")return payLine(o)+ `<div class="otrk-off">${o.status==="cancelled"?"This order was cancelled."+(["paid","partially_refunded"].includes(o.payment_status)?" Your payment will be refunded to the original payment method within 5 business days.":""):"This order was returned."}${o.status==="returned"?" Your refund is being processed.":""}</div>`;
 const steps=[["new","Order received"],["confirmed","Preparing"],["shipped","Shipped"],["completed","Delivered"]],paid=["paid","partially_refunded"].includes(o.payment_status);
 const P=o.shipments||[],part=o.status==="confirmed"&&P.length>0;
 const idx=o.status==="completed"?3:o.status==="shipped"||part?2:o.status==="new"?0:1;
 const tu=o.tracking_number?trackUrl(o.carrier,o.tracking_number):"";
 const pk=P.length>1||part?`<div class="otrk-pkgs">${P.map(s=>{const u=trackUrl(s.carrier,s.tracking);return `<div class="otrk-pkg"><div><b>Package ${s.n}${part?"":" of "+P.length}</b> <span class="muted small">· shipped ${fmtDate(s.shipped_at)}${s.eta&&o.status!=="completed"?` · arriving ${fmtDay(s.eta)}`:""}</span></div>
  <div class="small">${(s.items||[]).map(l=>{const it=(o.items||[])[l.i]||{};return `${esc(it.name||"Item")} × ${l.qty}`}).join(", ")}</div>
  <div class="small">${esc(enVal(s.carrier||""))}${s.tracking?` · <b>${esc(s.tracking)}</b>`:""}${u?` <a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">Track package ↗</a>`:""}</div></div>`}).join("")}
  ${part?`<p class="small muted" style="margin:4px 0 0">The remaining items will ship separately — we’ll add their tracking number here.</p>`:""}</div>`:"";
 return payLine(o)+`<ol class="otrk" aria-label="Order progress">${steps.map(([k,l],i)=>`<li class="${i<idx?"done":i===idx?"cur"+(k!=="confirmed"&&!part?" done":""):""}"${i===idx?' aria-current="step"':""}><span class="dot" aria-hidden="true">${i<idx||(i===idx&&k!=="confirmed"&&!part)?"✓":""}</span><b>${k==="shipped"&&part?"Partially shipped":l}</b>${k==="new"&&o.created_at?`<small>${fmtDate(o.created_at)}</small>`:k==="shipped"&&o.shipped_at?`<small>${fmtDate(o.shipped_at)}</small>`:k==="completed"&&o.delivered_at?`<small>${fmtDate(o.delivered_at)}</small>`:k==="completed"&&o.delivery_eta?`<small>${o.delayed_at&&o.status==="shipped"?"Now expected":"Expected"} ${fmtDay(o.delivery_eta)}</small>`:""}</li>`).join("")}</ol>
 ${o.status==="shipped"&&o.delayed_at?`<div class="otrk-eta otrk-late">Your delivery is running late${o.delay_reason?` — ${esc(o.delay_reason)}`:""}.${o.delivery_eta?` New estimated delivery: <b>${fmtDay(o.delivery_eta)}</b>.`:""} Sorry for the wait!</div>`:o.status!=="completed"&&o.delivery_eta?`<div class="otrk-eta">Estimated delivery: <b>${fmtDay(o.delivery_eta)}</b></div>`:o.status==="completed"&&o.delivered_at?`<div class="otrk-eta">✓ Delivered on <b>${fmtDate(o.delivered_at)}</b></div>`:""}
 ${pk?pk:o.tracking_number||o.carrier&&idx>=2?`<div class="otrk-num">${o.carrier?`Shipped with <b>${esc(enVal(o.carrier))}</b>`:"Tracking number"}${o.tracking_number?`${o.carrier?" · ":": "}<b>${esc(o.tracking_number)}</b>`:""}${tu?` <a class="btn sm" href="${esc(tu)}" target="_blank" rel="noopener">Track package ↗</a>`:""}</div>${!tu&&idx<3?`<p class="small muted" style="margin:6px 0 0">This delivery service doesn’t offer online tracking. We’ll update the status here once it’s delivered.</p>`:""}`:idx<2?`<p class="small muted" style="margin:8px 0 0">${orderLead(o)?`Made to order — ships in ${leadTxt(orderLead(o))}. We’ll add a tracking number here as soon as it ships.`:"We’ll add a tracking number here as soon as your order ships (usually within 1–2 business days)."}</p>`:""}`}
function viewTrack(q){
 const lo=LS.get("lastOrder",null),no=q.get("no")||"",em=(lo&&lo.no===no&&lo.c&&lo.c.email)||(user&&user.email)||"";
 if(no&&em)setTimeout(()=>{const f=$('[data-form="track"]');f&&f.requestSubmit()},0);
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / Track your order</div><h1>Track your order</h1><p>Enter your order number and the email you used at checkout.</p></div></div>
 <div class="shell section" style="max-width:760px"><form class="panel stack" data-form="track" novalidate><div class="form"><div><label>Order number <span class="req">*</span></label><input class="field" name="no" placeholder="CHV-261124-1234" value="${esc(no)}" autocomplete="off" required></div><div><label>${t("email")} <span class="req">*</span></label><input class="field" name="email" type="email" autocomplete="email" value="${esc(em)}" required></div></div>
 <button class="btn primary">Find my order</button>${user?`<p class="small muted" style="margin:0">Signed in? All your orders are in <a class="textlink" href="#/account/orders">My orders</a>.</p>`:""}</form><div id="trackRes"></div></div>`}
async function trackSubmit(f){
 const no=String(f.no.value||"").trim(),email=String(f.email.value||"").trim(),box=$("#trackRes");
 if(!no||!email){box.innerHTML=`<div class="note" style="margin-top:14px">Please enter your order number and email.</div>`;return}
 if(!sb){box.innerHTML=`<div class="note" style="margin-top:14px">Tracking is unavailable right now. Please contact us.</div>`;return}
 const b=f.querySelector("button.primary");b.disabled=true;const{data,error}=await sb.rpc("track_order",{p_no:no,p_email:email});b.disabled=false;
 if(error||!data){box.innerHTML=`<div class="note" style="margin-top:14px">We couldn’t find an order with that number and email. Please check both — the order number is in your confirmation and starts with CHV-.</div>`;return}
 box.innerHTML=`<div class="panel" style="margin-top:16px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><span class="eyebrow">Order ${esc(data.order_no)}</span><div class="muted small">Placed ${fmtDate(data.created_at)}${data.delivery?" · "+esc(data.delivery):""}</div></div><b>${money(data.total)}</b></div>
 ${orderTracker(data)}<div class="otrk-items">${(data.items||[]).map(i=>`<div class="row small ${liveQty(i)?"":"odcanc"}"><span>${esc(i.name)}${i.opt?` <span class="muted">(${esc(optStr(i.opt,prod(i.id)))})</span>`:""} × ${liveQty(i)||+i.qty||0}${+i.cancelled_qty?` ${oCancNote(i)}`:""}${(prod(i.id)||{}).sku?` <span class="muted">· Item # ${esc(prod(i.id).sku)}</span>`:""}</span><span>${money((+i.price||0)*liveQty(i))}</span></div>`).join("")}</div>
 ${data.return&&data.return.status!=="rejected"?retStatus(data.return):""}
 ${canCancel(data)?`<div class="oacts"><button class="btn sm" data-act="cancelopen" data-no="${esc(data.order_no)}">✕ Cancel order</button></div>${cancelForm(data,email)}`:canReturn(data)&&!(data.return&&data.return.status!=="rejected")?(()=>{const g={...data,id:"g-"+data.order_no};return `<div class="oacts"><button class="btn sm" data-act="retopen" data-id="${esc(g.id)}">↩ Return items</button></div>${retForm(g,email)}`})():["new","confirmed","shipped"].includes(data.status)?`<p class="small muted" style="margin:10px 0 0">↩ Returns open once your order is delivered — within ${shipCfg().days} days of delivery.</p>`:""}
 <p class="small muted" style="margin:12px 0 0">Questions about this order? <a class="textlink" href="#/contacts">Contact us</a> and include your order number.</p></div>`}
/* ===== reviews on the product page ===== */
function reviewsHtml(p){
 const R=revsOf(p.id).slice().sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)),r=rating(p.id);
 const dist=[5,4,3,2,1].map(s=>[s,R.filter(x=>+x.rating===s).length]);
 if(!r)return `<section class="reviews none" id="reviews"><h2>Customer reviews</h2><div class="rvnone"><div><b>No reviews yet</b><p>Bought this product? Tell others what it’s like.</p></div><div class="revcta">${revFormHtml(p)}</div></div></section>`;
 /* the 5-star scale makes sense only with several reviews */
 return `<section class="reviews" id="reviews"><h2>Customer reviews</h2><div class="revgrid"><div class="revsum"><div class="revbig">${r.avg.toFixed(1)}<small> out of 5</small></div>${stars(r.avg,22)}<p class="muted small">${r.n} ${r.n===1?"review":"reviews"}</p>${r.n>=5?dist.map(([s,n])=>`<div class="distrow"><span>${s} star</span><div class="bar"><i style="width:${Math.round(n/r.n*100)}%"></i></div><span class="muted">${Math.round(n/r.n*100)}%</span></div>`).join(""):""}
 <div class="revcta">${revFormHtml(p)}</div></div>
 <div class="revlist">${R.map(x=>`<article class="rev"><div class="rtop">${stars(+x.rating,15)}${x.title?`<b class="rt">${esc(x.title)}</b>`:""}</div><div class="rmeta">${esc(x.name)}${x.verified?` · <span class="verified">✓ Verified purchase</span>`:""} · ${fmtDate(x.created_at)}</div><p>${esc(x.body)}</p></article>`).join("")}</div></div></section>`}
function revFormHtml(p){
 if(!sb)return `<p class="small muted">Reviews are unavailable right now.</p>`;
 if(!user)return `<p class="small">Share your thoughts with other customers.</p><a class="btn block" href="#/account" data-act="revlogin" data-id="${p.id}">Sign in to write a review</a>`;
 const nm=(profile&&profile.full_name)||(user.user_metadata&&user.user_metadata.full_name)||"";
 return `<p class="small">Share your thoughts with other customers.</p><button class="btn block" data-act="revopen">Write a review</button><form class="revform stack" data-form="review" data-id="${p.id}" hidden novalidate>
 <div><label class="lbl">Your rating <span class="req">*</span></label><div class="starpick" role="radiogroup" aria-label="Your rating">${[5,4,3,2,1].map(i=>`<label title="${i} star${i>1?"s":""}"><input type="radio" name="rating" value="${i}"><span aria-hidden="true">★</span><b class="sr">${i} star${i>1?"s":""}</b></label>`).join("")}</div></div>
 <div><label class="lbl">Headline</label><input class="field" name="title" maxlength="120" placeholder="What’s most important to know?"></div>
 <div><label class="lbl">Your review <span class="req">*</span></label><textarea class="field" name="body" maxlength="3000" placeholder="What did you like or dislike? How do you use it?"></textarea></div>
 <div><label class="lbl">Name shown with your review <span class="req">*</span></label><input class="field" name="name" maxlength="60" value="${esc(nm)}" autocomplete="given-name"></div>
 <div id="revMsg"></div><button class="btn primary block">Submit review</button><p class="help" style="margin:0">Reviews appear after a quick check. Please don’t share personal information.</p></form>`}
async function submitReview(f){
 const fd=Object.fromEntries(new FormData(f)),m=$("#revMsg"),rating=+fd.rating,body=String(fd.body||"").trim(),name=String(fd.name||"").trim(),title=String(fd.title||"").trim()||null;
 const err=x=>{m.innerHTML=`<div class="note">${x}</div>`};
 if(!rating)return err("Please choose a star rating.");if(body.length<10)return err("Please write a few more words (at least 10 characters).");if(!name)return err("Please enter the name to show with your review.");
 const b=f.querySelector("button.primary");b.disabled=true;
 const{error}=await sb.from("reviews").insert({product_id:f.dataset.id,rating,title,body,name});b.disabled=false;
 if(error)return err(/duplicate|unique/i.test(error.message)?"You’ve already reviewed this product — thank you!":/TOO_MANY/.test(error.message)?"You’ve posted several reviews today. Please try again tomorrow.":"Couldn’t send your review. Please try again.");
 f.outerHTML=`<div class="okbox">Thank you, ${esc(name.split(" ")[0])}! Your review was sent and will appear here after a quick check.</div>`}

/* ===== legal pages & brand story ===== */
function fillTokens(txt){const s=S.settings;return String(txt||"").replace(/\{store\}/g,s.name||"").replace(/\{email\}/g,s.email||"").replace(/\{returnDays\}/g,String(shipCfg().days)).replace(/\{address\}/g,String(s.address||"[Business address]").replace(/\s*\n\s*/g,", ")).replace(/\{site\}/g,(typeof SITE_URL!=="undefined"?SITE_URL:location.origin))}
function richText(txt){
 const blocks=fillTokens(txt).replace(/\r/g,"").split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean);
 const inline=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g,'<a class="textlink" href="mailto:$1">$1</a>').replace(/\[([^\]]+)\]\((#\/[\w\/?=&;%.-]*|https:\/\/[^\s)"]+)\)/g,(m,x,u)=>`<a class="textlink" href="${u}"${u[0]==="#"?"":' target="_blank" rel="noopener"'}>${x}</a>`);
 const one=b=>{if(!b)return"";if(b.startsWith("## ")){const i=b.indexOf("\n");return `<h2>${inline(i<0?b.slice(3):b.slice(3,i))}</h2>`+(i<0?"":one(b.slice(i+1).trim()))}const L=b.split("\n");if(L.every(l=>/^- /.test(l)))return `<ul>${L.map(l=>`<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;return `<p>${L.map(inline).join("<br>")}</p>`};
 return blocks.map(one).join("")}
function viewLegal(k){const T={privacy:["Privacy Policy","privacyText"],terms:["Terms of Service","termsText"],returns:["Returns & Refunds","returnsText"]}[k];
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / ${esc(T[0])}</div><h1>${esc(T[0])}</h1></div></div><div class="shell section"><div class="legal">${richText(S.settings[T[1]])}</div><p class="small muted" style="margin-top:30px">Other policies: ${[["returns","Returns & refunds"],["privacy","Privacy policy"],["terms","Terms of service"],["delivery","Shipping & payment"]].filter(x=>x[0]!==k).map(([h,l])=>`<a class="textlink" href="#/${h}">${l}</a>`).join(" · ")}</p></div>`}
/* Returns page: the text comes from settings (returnsText). «## Title» = section (a number at the start becomes a badge),
   lines «= value | caption» = key facts on top, a list where every item starts with **bold** = cards */
function viewReturns(){const raw=String(S.settings.returnsText||"").replace(/\r/g,""),P=raw.split(/^## /m),facts=[],intro=(P.shift()||"").split("\n").filter(l=>{const m=l.match(/^= (.+?)\s*\|\s*(.+)$/);if(m)facts.push([fillTokens(m[1]),fillTokens(m[2])]);return !m}).join("\n");
 const upd=(intro.match(/^Last updated:.*$/m)||[""])[0],lead=intro.replace(upd,"").trim();
 const secs=P.map(b=>{const i=b.indexOf("\n"),h=(i<0?b:b.slice(0,i)).trim(),m=h.match(/^(\d+)\.\s*(.+)$/);
  const html=richText(i<0?"":b.slice(i+1)).replace(/<ul>((?:<li>.*?<\/li>)+)<\/ul>/g,(x,l)=>{const it=l.split("</li>").filter(Boolean);return it.length>1&&it.every(y=>y.startsWith("<li><b>"))?`<ul class="rpcards">${l}</ul>`:x});return{n:m?m[1]:"",t:fillTokens(m?m[2]:h),html}});
 return `<div class="page-head"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / Return policy</div><h1>Return policy</h1></div></div>
 <div class="shell section rpwrap">${lead?`<div class="rplead legal">${richText(lead)}</div>`:""}
 ${facts.length?`<div class="rpfacts">${facts.map(([v,c])=>`<div><b>${esc(v)}</b><span>${esc(c)}</span></div>`).join("")}</div>`:""}
 <div class="rpcta"><a class="btn primary" href="#/account/orders">Start a return</a><a class="btn" href="#/track">Ordered as a guest? Track your order</a></div>
 <div class="rpgrid"><nav class="rptoc" aria-label="On this page"><b>On this page</b>${secs.map((s,i)=>`<button type="button" data-rpgo="${i}">${s.n?s.n+". ":""}${esc(s.t)}</button>`).join("")}</nav>
 <div class="rpmain legal">${secs.map((s,i)=>`<section class="rpsec" id="rp-${i}" tabindex="-1"><h2>${s.n?`<span class="rpn" aria-hidden="true">${s.n}</span>`:""}${esc(s.t)}</h2>${s.html}</section>`).join("")}${upd?`<p class="small muted">${esc(upd)}</p>`:""}
 <p class="small muted" style="margin-top:8px">Other policies: ${[["privacy","Privacy policy"],["terms","Terms of service"],["delivery","Shipping & payment"]].map(([h,l])=>`<a class="textlink" href="#/${h}">${l}</a>`).join(" · ")}</p></div></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-rpgo]"),s=b&&document.getElementById("rp-"+b.dataset.rpgo);if(s){s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});s.focus({preventScroll:true})}});
/* FAQ: settings.faqText — «# Group», «## Question», then the answer; [text](#/page) is a link. Search filters questions as you type. */
function faqParse(){const G=[];let g=null,q=null;String(S.settings.faqText||"").replace(/\r/g,"").split("\n").forEach(l=>{let m;if(m=l.match(/^##\s+(.+)$/)){if(!g)G.push(g={t:"",q:[]});g.q.push(q={t:m[1].trim(),a:[]})}else if(m=l.match(/^#\s+(.+)$/)){G.push(g={t:m[1].trim(),q:[]});q=null}else if(q)q.a.push(l)});
 return G.filter(x=>x.q.length).map(x=>({t:x.t,q:x.q.map(y=>({t:fillTokens(y.t),a:y.a.join("\n").trim()}))}))}
function viewFaq(){const G=faqParse();
 return `<div class="page-head faqhead"><div class="shell"><div class="crumbs"><a href="#/">${t("home")}</a> / FAQ</div><h1>How can we help?</h1><label class="faqsearch">${ICON.search}<input id="faqQ" type="search" placeholder="Search: returns, tracking, shipping…" autocomplete="off" aria-label="Search questions"></label></div></div>
 <div class="shell section faqgrid"><nav class="rptoc faqtoc" aria-label="FAQ topics"><b>Topics</b>${G.map((g,i)=>g.t?`<button type="button" data-faqgo="${i}">${esc(g.t)}</button>`:"").join("")}</nav>
 <div class="faqmain">${G.map((g,i)=>`<section class="faqsec" id="faq-${i}" tabindex="-1">${g.t?`<h2>${esc(g.t)}</h2>`:""}${g.q.map(q=>`<details class="faqq"><summary>${esc(q.t)}</summary><div class="legal">${richText(q.a)}</div></details>`).join("")}</section>`).join("")}
 <p class="faqnone" hidden role="status">No questions match your search. Ask us in the chat — we’ll be happy to help.</p>
 <div class="faqhelp"><div><h2>Still have a question?</h2><p>We reply ${S.settings.hours?esc(S.settings.hours):"every business day"}.</p></div><div class="faqbtns"><button type="button" class="btn primary" data-faqchat>Chat with us</button><a class="btn" href="#/contacts">Contact us</a><a class="btn" href="#/track">Track your order</a></div></div></div></div>`}
document.addEventListener("click",e=>{const c=e.target.closest;if(!c)return;const b=e.target.closest("[data-faqgo]");if(b){const s=document.getElementById("faq-"+b.dataset.faqgo);if(s){s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});s.focus({preventScroll:true})}}if(e.target.closest("[data-faqchat]")&&$("#chatBtn"))Chat.toggle(true)});
document.addEventListener("input",e=>{if(e.target.id!=="faqQ")return;const w=e.target.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;document.querySelectorAll(".faqsec").forEach(s=>{let k=0;s.querySelectorAll(".faqq").forEach(d=>{const on=w.every(x=>d.textContent.toLowerCase().includes(x));d.hidden=!on;if(on)k++;if(w.length&&on&&!d.open){d.open=true;d.dataset.auto="1"}if(!w.length&&d.dataset.auto){d.open=false;delete d.dataset.auto}});s.hidden=!k;n+=k});document.querySelector(".faqnone").hidden=!!n});
function viewAbout(){
 const s=S.settings,paras=String(s.aboutStory||s.aboutText||"").replace(/\r/g,"").split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
 const vals=String(s.aboutValues||"").split("\n").map(x=>x.split("|").map(y=>y.trim())).filter(x=>x.length>=2&&x.join("")).map(x=>x.length>=3?x:["",x[0],x[1]]).filter(x=>x[1]||x[2]);
 const img=s.aboutImage||s.heroImage||PHOTO.hero;
 return `<section class="about-hero"><div class="shell about-grid"><div><h1>${esc(s.aboutTitle||"About us")}</h1>${s.aboutIntro?`<p class="lead">${esc(s.aboutIntro)}</p>`:""}<div class="hero-cta"><a class="btn primary" href="#/shop">Shop all products</a><a class="btn" href="#/contacts">Contact us</a></div></div><div class="about-img"><img src="${esc(img)}" alt=""></div></div></section>
 ${paras.length?`<section class="section"><div class="shell about-story">${paras.map((p,i)=>i===0?`<p class="first">${esc(p)}</p>`:`<p>${esc(p)}</p>`).join("")}</div></section>`:""}
 ${vals.length?`<section class="section alt"><div class="shell"><div class="section-head"><div><h2>How we work</h2></div></div><div class="values">${vals.map(([i,ti,tx])=>`<div class="value"><b>${esc(ti||"")}</b><p>${esc(tx||"")}</p></div>`).join("")}</div></div></section>`:""}
 <section class="section"><div class="shell about-cta"><h2>${esc(s.aboutCta||"Make your home a little cozier")}</h2><p>Have a question about a product or an order? We read every message — <a class="textlink" href="#/contacts">get in touch</a>.</p><a class="btn primary" href="#/shop">Browse all products</a></div></section>`}
/* ===== SEO tags (title, description, social preview, product data for Google) ===== */
function setMetaTag(attr,key,val){let m=document.head.querySelector(`meta[${attr}="${key}"]`);if(!m){m=document.createElement("meta");m.setAttribute(attr,key);document.head.appendChild(m)}m.setAttribute("content",val||"")}
function applySeo(parts,q){const st=S.settings,base=st.name||"CozyHouseVibe",clip=(x,n)=>{x=String(x||"").replace(/\s+/g," ").trim();return x.length>n?x.slice(0,n-1).trim()+"…":x};
 let title=st.seoTitle||base+(st.tagline?" — "+st.tagline:""),desc=st.seoDescription||st.heroText||"",img=st.heroImage||"",ld=null;const pg=parts[0]||"";
 if(pg==="product"){const p=prod(parts[1]);if(p&&p.active){title=p.seoTitle||p.name+" | "+base;desc=p.seoDesc||p.short||p.desc||"";img=img0(p);const r=rating(p.id);
  ld={"@context":"https://schema.org","@type":"Product",name:p.name,sku:p.sku||undefined,description:clip(p.desc||p.short,500),image:(p.images||[]).filter(u=>/^https?:/.test(u)).slice(0,5),brand:{"@type":"Brand",name:p.brand||base},offers:{"@type":"Offer",priceCurrency:"USD",price:String(p.price),availability:"https://schema.org/"+(p.stock>0?(leadOf(p)?"MadeToOrder":"InStock"):"OutOfStock"),url:location.href},...(r?{aggregateRating:{"@type":"AggregateRating",ratingValue:r.avg.toFixed(1),reviewCount:r.n}}:{})}}}
 else if(pg==="shop"){const c=catOf(q.get("cat"));title=c&&c.seoTitle||(c?c.name:"All products")+" | "+base;desc=c?c.seoDesc||c.desc||`Shop ${c.name.toLowerCase()} at ${base}: ${clip(desc,110)}`:desc}
 else if(pg==="faq"){title="FAQ | "+base;desc="Answers about orders, shipping, returns and refunds at "+base;const plain=x=>{const d=document.createElement("div");d.innerHTML=richText(x);return d.textContent.trim()};ld={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqParse().flatMap(g=>g.q).map(q=>({"@type":"Question",name:q.t,acceptedAnswer:{"@type":"Answer",text:plain(q.a)}}))}}
 else if((pg==="paintings"||pg==="handwoven")&&!parts[1]){const A=artCfg(pg==="handwoven"?"weave":"paint"),ac=catOf(ART_K[pg==="handwoven"?"weave":"paint"].cat);title=ac&&ac.seoTitle||(pg==="handwoven"?"Handwoven decor made to order":"Custom paintings from your photo")+" | "+base;desc=ac&&ac.seoDesc||A.lead;const w=(Paint.works||[])[0];if(w)img=w.image}
 else if(pg){const T={paintings:"Your painting request",handwoven:"Your request",about:"Our story",contacts:"Contact us",delivery:"Shipping & payment",returns:"Returns & refunds",privacy:"Privacy policy",terms:"Terms of service",track:"Track your order",faq:"FAQ"};if(T[pg])title=T[pg]+" | "+base}
 document.title=clip(title,70);desc=clip(desc,160);setMetaTag("name","description",desc);setMetaTag("property","og:title",document.title);setMetaTag("property","og:description",desc);setMetaTag("property","og:type",pg==="product"?"product":"website");if(/^https?:/.test(img))setMetaTag("property","og:image",img);
 let s=document.getElementById("ldjson");if(ld){if(!s){s=document.createElement("script");s.type="application/ld+json";s.id="ldjson";document.head.appendChild(s)}s.textContent=JSON.stringify(ld).replace(/</g,"\\u003c")}else if(s)s.remove()}
function notFound(){return `<div class="shell section"><div class="empty"><b>404</b>${lang==="en"?"Page not found.":"Сторінку не знайдено."}<br><br><a class="btn" href="#/">${t("backHome")}</a></div></div>`}

/* ===== contact form ===== */
async function sendContact(f){
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary"),msg=$("#ctMsg");
 if(fd.website)return; // honeypot
 const name=String(fd.name||"").trim(),email=String(fd.email||"").trim(),body=String(fd.body||"").trim(),order_no=String(fd.order_no||"").trim()||null;
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||body.length<2){msg.innerHTML=`<div class="note">Please enter your name, a valid email and a message.</div>`;return}
 if(!sb){msg.innerHTML=`<div class="note">Can’t send right now. Please email us instead.</div>`;return}
 btn.disabled=true;const captcha=await Captcha.pass(f);const{error}=await sb.from("messages").insert({name,email,body,order_no,...(captcha?{captcha}:{})});btn.disabled=false;
 if(error){msg.innerHTML=`<div class="note">${/TOO_MANY/.test(error.message)?"You’ve sent several messages already. We’ll get back to you soon.":/CAPTCHA/.test(error.message)?"We couldn’t confirm you’re not a robot. Please wait a moment and try again.":"Couldn’t send your message. Please try again or email us."}</div>`;return}
 LS.set("ctName",name);LS.set("ctEmail",email);
 f.innerHTML=`<div class="okbox">Thanks, ${esc(name.split(" ")[0])}! Your message was sent. We usually reply within one business day.</div>`}

/* ===== router ===== */
let lastPath="";
function render(){
 if(location.hash&&!location.hash.startsWith("#/")){/* Facebook login appends #_=_ — not a route */history.replaceState(null,"",location.pathname+location.search+(LS.get("afterLogin","")||"#/"))}
 const h=location.hash.slice(1)||"/";const[path,qs]=h.split("?");const q=new URLSearchParams(qs||"");const parts=path.split("/").filter(Boolean);
 if(parts[0]==="shop"&&!q.get("q")&&!q.get("all")){const ak=Object.keys(ART_K).find(k=>ART_K[k].cat===q.get("cat"));if(ak&&Paint.on(ak)){location.replace("#/"+ART_K[ak].path);return}}
 document.body.classList.toggle("invoice-mode",path.startsWith("/account/invoice"));document.body.classList.toggle("art-mode",Object.values(ART_K).some(k=>k.path===parts[0]));/* custom art ships from abroad: no shop-wide shipping bars there */markNav(path);hsClose();hsSync(path,q);let html;
 html=({"":()=>viewHome(),shop:()=>viewShop(q),product:()=>viewProduct(parts[1]),cart:viewCart,checkout:viewCheckout,order:()=>viewOrder(q),favorites:viewFavs,account:()=>viewAccount(parts),delivery:()=>viewText(t("delivery"),S.settings.deliveryText),about:viewAbout,contacts:viewContacts,track:()=>viewTrack(q),privacy:()=>viewLegal("privacy"),terms:()=>viewLegal("terms"),returns:viewReturns,faq:viewFaq,paintings:()=>Paint.view(parts,q),handwoven:()=>Paint.view(parts,q)}[parts[0]||""]||notFound)();
 if(html!==undefined&&html!=="")app.innerHTML=html;
 if((parts[0]==="paintings"||parts[0]==="handwoven")&&!parts[1])Paint.after();
 catZoom(); if(path!==lastPath)window.scrollTo(0,0);lastPath=path;if(parts[0]==="product"&&q.get("review")==="1")setTimeout(()=>{const r=$("#reviews");r&&r.scrollIntoView({behavior:"smooth"})},120);applySeo(parts,q);Trk.page(parts);
}

/* ===== events ===== */
document.addEventListener("click",e=>{
 if(e.target.id==="qv"){closeLayers();return}
 if((!e.target.closest("#acctWrap")||e.target.closest("#acctMenu a")))closeAcct();
 const el=e.target.closest("[data-act]");if(!el)return;const a=el.dataset.act,id=el.dataset.id;
 const H={
  menu:()=>{const M=$("#mnav");M.innerHTML=`<div class="dhead"><h3>Shop by category</h3><button class="iconbtn" data-act="closeall" aria-label="${t("close")}" data-autofocus>${X}</button></div><nav class="mnavlist">${$("#nav").innerHTML.replace(/ id="navAcct"/,"")}</nav>`;M.querySelectorAll(".navhid").forEach(e=>e.classList.remove("navhid"));const mo=M.querySelector(".navmore");mo&&mo.remove();const a=M.querySelector(".navitem .active");a&&a.closest(".navitem").classList.add("open");openLayer("mnav")},
  navexp:()=>{const it=el.closest(".navitem"),on=it.classList.toggle("open");el.setAttribute("aria-expanded",on)},
  lang:()=>{lang=lang==="en"?"uk":"en";LS.set("lang",lang);document.documentElement.lang=lang==="en"?"en":"uk";chrome();render()},
  fav:()=>{e.preventDefault();toggleFav(id)},add:()=>{e.preventDefault();addToCart(id)},
  addq:()=>{const r=readOpts(prod(id),"pdp");if(r.ok)addToCart(id,Math.max(1,parseInt($("#pq").value)||1),r.opt)},
  fbtadd:()=>fbtAdd(),
  carmove:()=>{e.preventDefault();carMove(el.closest(".car"),+el.dataset.d)},
  cargo:()=>{e.preventDefault();const c=el.closest(".car")||document.querySelector(`.car[data-car="${el.dataset.car}"]`);carGo(c,+el.dataset.i)},
  lbopen:()=>{const c=el.closest(".car");lightbox([...c.querySelectorAll(".carslide img")].map(i=>i.getAttribute("src")),+el.dataset.i,c.dataset.alt||"")},
  lbclose:()=>closeLightbox(),
  wallp:()=>{const p=prod(id);if(p&&p.wall)Wall.open({img:p.wall.img,w:p.wall.w,h:p.wall.h,name:p.name})},
  buynow:()=>{const sc=el.dataset.scope,r=readOpts(prod(id),sc);if(!r.ok)return;const q=parseInt(($(sc==="qv"?"#qvq":"#pq")||{}).value)||1;startBuyNow(id,q,r.opt)},
  toreviews:()=>{const r=$("#reviews");r&&r.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},
  pdgo:()=>{const s=document.getElementById(el.dataset.to),n=document.querySelector(".pdtabs");if(!s)return;if(n){n.querySelectorAll("[data-to]").forEach(x=>x.classList.toggle("on",x===el||x.dataset.to===el.dataset.to));pdLock=Date.now()+900}s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},
  revopen:()=>{const f=$('[data-form="review"]');if(f){f.hidden=false;el.hidden=true;const s=f.querySelector("input");s&&s.focus()}},
  revlogin:()=>{LS.set("afterLogin","#/product/"+id)},
  "q-":()=>{const i=$("#pq");i.value=Math.max(1,(+i.value||1)-1)},"q+":()=>{const i=$("#pq");if((+i.value||1)>=qtyLimit())toast(limitMsg());i.value=Math.min(+i.max||99,(+i.value||1)+1)},
  rm:()=>{const k=el.dataset.k;setCart(cart.filter(l=>lkey(l)!==k));render()},
  cq:()=>{const l=lineByKey(el.dataset.k);if(!l)return;if(+el.dataset.d>0&&l.qty>=lineMax(l))toast(cart.filter(x=>x.id===l.id).reduce((s,x)=>s+x.qty,0)>=qtyLimit()?limitMsg():"No more in stock");l.qty=Math.max(1,Math.min(lineMax(l),l.qty+ +el.dataset.d));setCart(cart);render()},
  hsclear:()=>{e.preventDefault();LS.set("recent",[]);hsClose();hsIn().focus()},
  cart:()=>{e.preventDefault();openCart()},
  acctmenu:()=>{e.preventDefault();const w=$("#acctWrap"),o=!w.classList.contains("open");w.classList.toggle("open",o);el.setAttribute("aria-expanded",String(o))},
  pwopen:()=>pwToggle(),
  pw:()=>{const i=el.parentNode.querySelector("input");i.type=i.type==="password"?"text":"password";el.textContent=i.type==="password"?"Show":"Hide"},
  adradd:()=>Addr.fill("new"),
  adredit:()=>Addr.fill(id),
  adrcancel:()=>Addr.fill(),
  adrdef:()=>Addr.setDefault(id),
  adrdel:()=>Addr.remove(id),
  signout:async()=>{await sb.auth.signOut({scope:"local"});profile=null;favs=[];LS.set("favs",favs);badges();toast("Signed out");location.hash="#/account"},
  cologin:()=>{LS.set("afterLogin","#/checkout")},
  filters:()=>openLayer("filters"),
  more:()=>{shopShown+=12;render()},
  closeall:()=>{e.preventDefault();closeLayers()},
  qv:()=>{e.preventDefault();quickView(id)},
  qvq:()=>{const i=$("#qvq");if(+el.dataset.d>0&&(+i.value||1)>=qtyLimit())toast(limitMsg());i.value=Math.max(1,Math.min(+i.max||99,(+i.value||1)+ +el.dataset.d))},
  qvadd:()=>{const r=readOpts(prod(id),"qv");if(r.ok)addToCart(id,Math.max(1,parseInt($("#qvq").value)||1),r.opt)},
  mq:()=>{const l=lineByKey(el.dataset.k);if(!l)return;const mx=lineMax(l);l.qty+=+el.dataset.d;if(l.qty<1)cart=cart.filter(x=>x!==l);else l.qty=Math.min(mx,l.qty);setCart(cart);renderMini();if(/^#\/(cart|checkout)/.test(location.hash))render()},
  mrm:()=>{const k=el.dataset.k;setCart(cart.filter(l=>lkey(l)!==k));renderMini();if(/^#\/(cart|checkout)/.test(location.hash))render()},
  copyorder:()=>{copy($("#otext").value)},
  cancelopen:()=>{const f=document.querySelector(`[data-form="cancelord"][data-no="${el.dataset.no}"]`);if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("select").focus()}},
  retopen:()=>{const f=document.querySelector(`[data-form="retreq"][data-id="${id}"]`);if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()}},
  invprint:()=>window.print(),
  perkchat:()=>{if(typeof Chat!=="undefined"&&$("#chatPanel"))Chat.toggle(true);else location.hash="#/contacts"},
  buyagain:()=>buyAgain(+id,el.dataset.ix==null?null:+el.dataset.ix),
  delacct:()=>{const f=$('[data-form="delacct"]');if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()}},
  oauth:()=>oauthLogin(el.dataset.p),
  invpdf:()=>downloadInvoice(el),
  tg:()=>{copy($("#otext").value);window.open("https://t.me/"+el.dataset.u,"_blank")},
 };
 if(H[a])H[a]();
});
document.addEventListener("change",e=>{
 if(e.target.matches&&e.target.matches(".filepick input[type=file]")){const n=[...e.target.files].map(x=>x.name),s=e.target.parentNode.querySelector(".filenames");if(s)s.textContent=n.length?(n.length===1?n[0]:n.length+" files: "+n.join(", ")):"No files selected"}
 {const f=e.target.form;if(f&&f.dataset.form==="checkout"&&(e.target.name==="state"||e.target.name==="delivery")){const sm=$("#coSum");if(sm)sm.outerHTML=summary(false,f.state.value,/express/i.test((f.querySelector("[name=delivery]:checked")||{}).value||""))}}
 const el=e.target;
 if(el.dataset.act==="sortchange"){const f=el.form;go(f)}
 else if(el.dataset.act==="fsort"){const raw=new URLSearchParams(location.hash.split("?")[1]||"").get("q");setParams({sort:el.value===(raw?"rel":"pop")?"":el.value})}
 else if(el.dataset.act==="coaddr"){const f=el.closest("form"),a=(Addr.list||[]).find(x=>String(x.id)===el.value),box=f.querySelector(".coaddrform");if(box)box.hidden=!!a;if(a)Addr.toForm(f,a);else{["address","address2","city","zip"].forEach(k=>{if(f[k])f[k].value=""});f.state.value="";const sv=f.querySelector("[name=saveaddr]");if(sv){sv.closest("label").hidden=false;sv.checked=true}f.address.focus()}}
 else if(el.dataset.act==="fstock"){closeLayers(true);setParams({stock:el.checked?"1":""})}
 else if(el.dataset.act==="cqi"){const l=lineByKey(el.dataset.k);if(!l)return;l.qty=Math.max(1,Math.min(lineMax(l),parseInt(el.value)||1));setCart(cart);render()}
 else if(el.dataset.act==="optpick"){const fs=el.closest(".optset");if(fs)fs.querySelector(".optval").textContent=el.value;const b=el.closest(".opts");b&&b.classList.remove("need");if(b)optSync(b.dataset.scope);fbtTotal()}
});
document.addEventListener("submit",e=>{const f=e.target;const k=f.dataset.form;if(!k)return;e.preventDefault();
 if(k==="artreq")Paint.submit(f);else if(k==="ptaddr")Paint.saveAddr(f);else if(k==="shopsearch")go(f);else if(k==="price"){const mn=f.min.value.trim(),mx=f.max.value.trim();let lo=mn===""?"":Math.max(0,+mn),hi=mx===""?"":Math.max(0,+mx);if(lo!==""&&hi!==""&&lo>hi)[lo,hi]=[hi,lo];closeLayers(true);setParams({min:lo,max:hi})}else if(k==="checkout")placeOrder(f);else if(k==="contact")sendContact(f);else if(k==="review")submitReview(f);else if(k==="track")trackSubmit(f);else if(k==="retreq")submitReturn(f);else if(k==="cancelord")submitCancel(f);else if(k==="delacct")deleteAccount(f);else if(k.startsWith("ac"))acSubmit(k,f)});
function go(f){const cur=new URLSearchParams((location.hash.split("?")[1])||"");const n=new URLSearchParams();if(cur.get("cat"))n.set("cat",cur.get("cat"));const fd=new FormData(f);if(fd.get("q"))n.set("q",fd.get("q"));const sv=fd.get("sort"),def=fd.get("q")?"rel":"pop";if(sv&&sv!==def)n.set("sort",sv);if(fd.get("stock"))n.set("stock","1");location.hash="#/shop"+(n.toString()?"?"+n:"")}
document.addEventListener("input",e=>{const f=e.target.form;if(f&&f.dataset.form==="checkout")f.dataset.touched="1"});
window.addEventListener("hashchange",()=>{closeLayers(true);closeAcct();closeLightbox();render()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAcct();if(e.key==="Escape"&&$("#overlay").classList.contains("show"))closeLayers()});

(async()=>{sbInit();await load();document.documentElement.lang="en";chrome();render()})();
