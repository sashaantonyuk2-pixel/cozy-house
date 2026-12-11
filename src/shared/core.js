/* ===== shared core (storefront + Seller Central): state, helpers, catalog mapping ===== */
const $=s=>document.querySelector(s);
const app=$("#app");
let S=null; // store state
const LS={get(k,d){try{const v=localStorage.getItem("chv_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("chv_"+k,JSON.stringify(v))}catch(e){}}};
let lang="en";
const t=k=>(I18N[lang]||I18N.uk)[k]??I18N.uk[k]??k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const money=n=>{n=Number(n)||0;const v=n.toLocaleString(lang==="en"?"en-US":"uk-UA",{minimumFractionDigits:Math.round(n*100)%100?2:0,maximumFractionDigits:2});const c=S.settings.currency||"";return S.settings.currencyPos==="before"?c+v:v+" "+c};
const ICON={
bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-9.2C1.7 7.4 4 4 7.4 4c2 0 3.6 1.2 4.6 2.8C13 5.2 14.6 4 16.6 4 20 4 22.3 7.4 21 10.8 19 15.6 12 20 12 20z"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};

function normalize(st){const d=demoState().settings;st.settings={...d,...(st.settings||{}),lang:"en"};return st}
/* «Переваги» of a product: up to 5 short lines */
const hlLines=v=>String(v||"").split("\n").map(x=>x.replace(/^[\s•✓–-]+/,"").trim().slice(0,100)).filter(Boolean).slice(0,5);
const fromRow=r=>({attrs:r.attrs&&typeof r.attrs==="object"&&!Array.isArray(r.attrs)?r.attrs:{},id:r.id,name:r.name,sku:r.sku||"",cat:r.category_id||"",price:+r.price,oldPrice:r.old_price==null?null:+r.old_price,stock:r.stock,active:r.active,featured:r.featured,short:r.short_description||"",highlights:r.highlights||"",desc:r.description||"",specs:Array.isArray(r.specs)?r.specs:[],images:Array.isArray(r.images)?r.images:[],options:Array.isArray(r.options)?r.options:[],variants:Array.isArray(r.variants)?r.variants:[],position:+r.position||0,seoTitle:r.seo_title||"",seoDesc:r.seo_description||"",imgAlt:r.image_alt||"",brand:r.brand||"",leadMin:r.lead_min||null,shipFee:r.ship_fee==null?null:+r.ship_fee,leadMax:r.lead_max||null,wall:r.wall&&r.wall.img&&+r.wall.w>0&&+r.wall.h>0?{w:+r.wall.w,h:+r.wall.h,img:r.wall.img}:null,created:Date.parse(r.created_at)||Date.now()});
const toRow=p=>({attrs:p.attrs&&typeof p.attrs==="object"?p.attrs:{},id:p.id,name:p.name,sku:p.sku||null,category_id:p.cat||null,price:+p.price||0,old_price:p.oldPrice==null||p.oldPrice===""?null:+p.oldPrice,stock:hasVar(p)?p.variants.reduce((a,v)=>a+Math.max(0,parseInt(v.stock)||0),0):Math.max(0,parseInt(p.stock)||0),active:!!p.active,featured:!!p.featured,short_description:p.short||null,highlights:hlLines(p.highlights).join("\n")||null,description:p.desc||null,specs:p.specs||[],images:p.images||[],options:p.options||[],variants:vClean(p),position:Math.max(0,parseInt(p.position)||0),seo_title:(p.seoTitle||"").trim()||null,seo_description:(p.seoDesc||"").trim()||null,image_alt:(p.imgAlt||"").trim()||null,brand:p.brandShow!==false&&String(p.brand||"").trim()||null,lead_min:p.leadMax?p.leadMin||p.leadMax:null,ship_fee:p.shipFee==null||p.shipFee===""?null:+p.shipFee,lead_max:p.leadMax||null,wall:p.wall&&/^https:\/\//.test(p.wall.img||"")&&+p.wall.w>=1&&+p.wall.w<=400&&+p.wall.h>=1&&+p.wall.h<=400?{w:+p.wall.w,h:+p.wall.h,img:p.wall.img}:null});
async function fetchCatalog(){
 const[c,p,s,rv]=await Promise.all([sb.from("categories").select("*").order("position"),sb.from("products").select("*").order("created_at",{ascending:false}),sb.from("store_settings").select("data").eq("id",1).maybeSingle(),sb.from("reviews").select("id,product_id,name,rating,title,body,verified,created_at").eq("status","approved").order("created_at",{ascending:false}).limit(1000)]);
 const err=c.error||p.error||s.error;if(err)throw err;
 return normalize({version:3,settings:(s.data&&s.data.data)||{},categories:c.data.map(x=>({id:x.id,name:x.name,image:x.image||"",parent:x.parent_id||"",also:Array.isArray(x.also_parents)?x.also_parents:[],banner:x.banner||"",subtitle:x.subtitle||"",desc:x.description||"",seoTitle:x.seo_title||"",seoDesc:x.seo_desc||""})),products:p.data.map(fromRow),reviews:rv&&!rv.error&&Array.isArray(rv.data)?rv.data:[]})}

const prod=id=>S.products.find(p=>p.id===id);
const catOf=id=>S.categories.find(c=>c.id===id);
/* «Сайт у розробці» (Seller Central → Налаштування): banner + no orders / art requests, except test e-mails (devTesters) */
const devOn=()=>{const v=S.settings&&S.settings.devMode;return v===true||v==="1"||v==="true"};
const devTester=e=>!!e&&String((S.settings||{}).devTesters||"").toLowerCase().split(/[\s,;]+/).filter(Boolean).includes(String(e).trim().toLowerCase());
/* social profiles (Seller Central → Інтеграції): a handle (@shop) or a full link → a safe https link, or "" */
const SOC=[["instagram","Instagram"],["threads","Threads"],["facebook","Facebook"],["tiktok","TikTok"]];
const SOC_HOST={instagram:/(^|\.)instagram\.com$/,threads:/(^|\.)threads\.(net|com)$/,facebook:/(^|\.)(facebook|fb)\.com$/,tiktok:/(^|\.)tiktok\.com$/};
function socialUrl(k,v){v=String(v||"").trim();if(!v)return "";
 if(/^https?:\/\//i.test(v)){try{const u=new URL(v);return u.protocol==="https:"&&SOC_HOST[k]&&SOC_HOST[k].test(u.hostname)?u.href:""}catch(e){return ""}}
 const h=v.replace(/^@/,"").replace(/^(www\.)?[a-z.]+\.(com|net)\//i,"").replace(/^@/,"").split(/[/?#\s]/)[0];if(!/^[\w.\-]{1,60}$/.test(h))return "";
 return {instagram:"https://www.instagram.com/"+h+"/",threads:"https://www.threads.net/@"+h,facebook:"https://www.facebook.com/"+h,tiktok:"https://www.tiktok.com/@"+h}[k]||""}
const pixelId=k=>{const v=String((S.settings||{})[k]||"").trim();return k==="metaPixel"?(/^\d{8,20}$/.test(v)?v:""):(/^[A-Z0-9]{8,30}$/i.test(v)?v.toUpperCase():"")};
const DEV_MSG="We’re still setting up our store, so orders aren’t open yet. Feel free to look around — we’ll be launching soon!";
/* subcategories: two levels only. A category's "parent" is "" for top-level ones */
const catParent=c=>c&&c.parent&&catOf(c.parent)?catOf(c.parent):null;
const topCats=()=>S.categories.filter(c=>!catParent(c));
/* a subcategory has one main parent (parent) and can also be shown under other top-level categories (also) */
const ownSubs=id=>S.categories.filter(c=>c.parent===id&&id);
const subCats=id=>S.categories.filter(c=>id&&(c.parent===id||(c.also||[]).includes(id)&&catParent(c)));
/* link to a subcategory as seen from a top category: cross-listed ones carry &in=<top>, so breadcrumbs and the sidebar follow that top */
const inPar=(x,top)=>top&&x.parent!==top&&(x.also||[]).includes(top)?top:"";
const inCat=(p,id)=>{if(!id||p.cat===id)return true;const c=catOf(p.cat);return !!c&&(c.parent===id||(c.also||[]).includes(id))};
/* product characteristics (S.settings.filters): {id,name,values:[{v,c?}],cats:[category ids, empty = all],filter:false to hide from the shop filters}
   product.attrs = {filterId:[values]} */
const FILTERS=()=>Array.isArray(S.settings.filters)?S.settings.filters:[];
/* characteristics (filters) of a category: assigned to all categories, to it or to its parent — minus the ones switched off for it (f.off) */
const filtFor=catId=>{const c=catOf(catId),ids=c?[c.id,c.parent,...(c.also||[])].filter(Boolean):[];return FILTERS().filter(f=>(!f.cats||!f.cats.length||f.cats.some(x=>ids.includes(x)))&&!(f.off||[]).includes(catId))};
const pAttr=(p,fid)=>p&&p.attrs&&Array.isArray(p.attrs[fid])?p.attrs[fid]:[];
const swColor=c=>/^#[0-9a-f]{3,8}$/i.test(c||"")||/^conic-gradient\([#0-9a-f,\s]+\)$/i.test(c||"")?c:"";
const swatch=(f,v)=>{const x=(f.values||[]).find(o=>o.v===v),c=x&&swColor(x.c);return c?`<span class="swatch" style="background:${c}"></span>`:""};
const catLabel=c=>c?(catParent(c)?catParent(c).name+" › ":"")+c.name:"";
const visible=()=>S.products.filter(p=>p.active);

const optList=p=>(p&&Array.isArray(p.options)?p.options:[]).filter(o=>o&&o.name&&Array.isArray(o.values)&&o.values.length);
const lkey=l=>l.id+"|"+(l.opt?Object.keys(l.opt).sort().map(k=>k+"="+l.opt[k]).join("&"):"");
const optStr=(opt,p)=>{if(!opt||typeof opt!=="object")return"";const ks=p?optList(p).map(o=>o.name).filter(k=>k in opt):Object.keys(opt);return(ks.length?ks:Object.keys(opt)).map(k=>k+": "+opt[k]).join(" · ")};
const optOk=(l,p)=>optList(p).every(o=>l.opt&&o.values.includes(l.opt[o.name]));
const US_STATES=[["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],["PR","Puerto Rico"]];
/* ===== marketing (S.settings.mkt): holiday shipping banner, «Frequently bought together» ===== */
const MKT_DEF={holiday:{on:false,name:"Christmas",date:"",lead:45,msg:"Order by {date} for {holiday} delivery",last:"Last chance: choose Express by {date} for {holiday} delivery",after:"",afterOn:false},fbt:{on:true,max:2}};
const mktCfg=()=>{const m=S.settings.mkt||{};return{holiday:{...MKT_DEF.holiday,...(m.holiday||{})},fbt:{...MKT_DEF.fbt,...(m.fbt||{})}}};
const nyDay=()=>new Date().toLocaleDateString("en-CA",{timeZone:"America/New_York"});
/* shop shipping terms (Settings → Доставка): ship within prep business days, then business days on the way (standard / express); "1–2" style strings */
const rngParse=(v,d)=>{const m=String(v??"").match(/(\d+)\s*[–-]\s*(\d+)/)||String(v??"").match(/(\d+)/);if(!m)return d;const a=+m[1],b=+(m[2]||m[1]);return b>=a&&a>=0?[a,b]:d};
const rngTxt=a=>a[0]===a[1]?String(a[0]):a[0]+"–"+a[1];
const shipTerms=()=>{const s=S.settings;return{prep:rngParse(s.shipPrep,[1,2]),std:rngParse(s.shipStdDays,[3,5]),exp:rngParse(s.shipExpDays,[1,2])}};
/* n business days back (Mon–Fri) from an ISO day */
function bizBack(iso,n){const d=new Date(iso+"T12:00:00");let k=0;while(k<n){d.setDate(d.getDate()-1);if(d.getDay()%6)k++}return d.toISOString().slice(0,10)}
function bizFwd(iso,n){const d=new Date(iso+"T12:00:00");let k=0;while(k<n){d.setDate(d.getDate()+1);if(d.getDay()%6)k++}return d.toISOString().slice(0,10)}
/* custom pieces (paintings, weaving) ship internationally — the only items shipped from abroad: after the buyer approves the piece and pays the balance we ship in shipPrep business days,
   then shipDays calendar days on the way (per request ship_min/ship_max, otherwise the page settings) */
function artShip(kind,r){const A=artCfg(kind),P=Array.isArray(A.shipPrep)?A.shipPrep:[1,2],T=Array.isArray(A.shipDays)?A.shipDays:[7,14];return{prep:P,transit:r&&r.ship_min?[+r.ship_min,+(r.ship_max||r.ship_min)]:T}}
const calFwd=(iso,n)=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
/* estimate: from the ready date (prep + transit) or, once shipped, from the ship date (transit only) */
function artEta(ready,kind,r){const S=artShip(kind,r);if(r&&r.shipped_at){const d=String(r.shipped_at).slice(0,10);return[calFwd(d,S.transit[0]),calFwd(d,S.transit[1])]}if(!/^\d{4}-\d{2}-\d{2}$/.test(ready||""))return null;return[calFwd(bizFwd(ready,S.prep[0]),S.transit[0]),calFwd(bizFwd(ready,S.prep[1]),S.transit[1])]}
/* last order days that still arrive the day before the holiday: ships within the longest prep (business days), then the longest time on the way (days) */
function holidayCut(h,expOn){if(!h||!/^\d{4}-\d{2}-\d{2}$/.test(h.date||""))return null;const eve=new Date(h.date+"T12:00:00");eve.setDate(eve.getDate()-1);const by=eve.toISOString().slice(0,10),T=shipTerms();
 return{std:bizBack(by,T.std[1]+T.prep[1]),exp:expOn?bizBack(by,T.exp[1]+T.prep[1]):null}}
/* what the banner says today (null = nothing to show) */
function holidayMsg(h,expOn,today){if(!h||!h.on)return null;const c=holidayCut(h,expOn);if(!c)return null;today=today||nyDay();
 const start=new Date(h.date+"T12:00:00");start.setDate(start.getDate()-(+h.lead||45));if(today<start.toISOString().slice(0,10)||today>h.date)return null;
 const fd=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),fill=(t,d)=>String(t||"").replace(/\{date\}/g,d?fd(d):"").replace(/\{holiday\}/g,h.name||"holiday");
 if(today<=c.std)return{kind:"std",text:fill(h.msg,c.std)};
 if(c.exp&&today<=c.exp)return{kind:"exp",text:fill(h.last,c.exp)};
 return h.afterOn&&String(h.after||"").trim()?{kind:"after",text:fill(h.after)}:null}
/* variants: p.variants=[{o:{Color:"Sage"},sku,stock,price?,img?}] — own SKU/stock/price/photo per option combination; p.stock = sum */
const vKey=o=>Object.keys(o||{}).sort().map(k=>k+"="+o[k]).join("&");
const hasVar=p=>!!(p&&Array.isArray(p.variants)&&p.variants.length);
const varOf=(p,opt)=>{if(!hasVar(p)||!opt)return null;const k=vKey(opt);return p.variants.find(v=>vKey(v.o)===k)||null};
const vPrice=(p,opt)=>{const v=varOf(p,opt);return v&&v.price!=null&&v.price!==""&&!isNaN(+v.price)?+v.price:+p.price};
const vStock=(p,opt)=>hasVar(p)?(v=>v?Math.max(0,+v.stock||0):0)(varOf(p,opt)):Math.max(0,+p.stock||0);
const vSku=(p,opt)=>{const v=varOf(p,opt);return v&&v.sku||p.sku||""};
const vImg=(p,opt)=>{const v=varOf(p,opt);return v&&Number.isInteger(+v.img)&&v.img!==""&&v.img!=null&&p.images&&p.images[+v.img]?+v.img:null};
const vClean=p=>hasVar(p)?p.variants.filter(v=>v&&v.o&&Object.keys(v.o).length).map(v=>{const r={o:v.o,stock:Math.max(0,parseInt(v.stock)||0)};if(String(v.sku||"").trim())r.sku=String(v.sku).trim().slice(0,60);if(v.price!=null&&v.price!==""&&!isNaN(+v.price)&&+v.price>=0)r.price=Math.round(+v.price*100)/100;if(v.img!=null&&v.img!==""&&Number.isInteger(+v.img))r.img=+v.img;return r}):[];
/* every option combination (cartesian), in the order of p.options */
const vCombos=opts=>(opts||[]).filter(o=>o&&o.name&&(o.values||[]).length).reduce((acc,o)=>acc.flatMap(a=>o.values.map(v=>({...a,[o.name]:v}))),[{}]).filter(o=>Object.keys(o).length);
/* stock change for one order line (variant-aware) */
function stockAdd(p,opt,q){if(!p)return;if(hasVar(p)){const v=varOf(p,opt);if(v)v.stock=Math.max(0,(+v.stock||0)+q);p.stock=p.variants.reduce((a,v)=>a+(+v.stock||0),0)}else p.stock=Math.max(0,(+p.stock||0)+q)}

const fmtDate=d=>new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
let toastT;function toast(msg,extra=""){const el=$("#toast");const bad=/^⚠/.test(msg);el.classList.toggle("bad",bad);el.innerHTML="<span>"+esc(bad?String(msg).replace(/^⚠[\ufe0e\ufe0f]?\s*/,""):msg)+"</span>"+extra;el.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("show"),2800)}
const img0=p=>p.images&&p.images[0]||art("vase","#efece4","#e4ddd0");
function stockState(p){return p.stock<=0?"out":p.stock<=3?"low":"in"}
const nItems=n=>{if(lang==="en")return n+" "+(n===1?"item":"items");const m=n%10,h=n%100;return n+" "+(m===1&&h!==11?"товар":m>=2&&m<=4&&(h<12||h>14)?"товари":"товарів")};
const isNew=p=>Date.now()-(p.created||0)<14*86400000&&!p.oldPrice;

const X='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

function catImg(c){if(c.image)return c.image;const p=visible().find(p=>inCat(p,c.id)&&p.images&&p.images[0]);return p?p.images[0]:art("basket","#efece4","#e4ddd0")}

function copy(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast(t("copied"))).catch(()=>{const tmp=document.createElement("textarea");tmp.value=s;document.body.appendChild(tmp);tmp.select();try{document.execCommand("copy");toast(t("copied"))}catch(_){}tmp.remove()})}
/* values saved by the seller that customers see (old orders may have Ukrainian ones) */
const EN_VAL={"Інший":"Other","Інше":"Other","Банківський переказ":"Bank transfer","Готівка":"Cash","Payoneer (посилання на оплату)":"Payoneer (payment link)"};
const enVal=v=>{v=String(v??"");return EN_VAL[v]||(/[А-Яа-яІіЇїЄєҐґ]/.test(v)?"Other":v)};
/* carrier tracking links (used by customer orders and the seller order page) */
function trackUrl(c,n){n=encodeURIComponent(String(n||"").trim());if(!n)return"";c=String(c||"").toLowerCase();
 if(c.includes("usps"))return"https://tools.usps.com/go/TrackConfirmAction?tLabels="+n;if(c.includes("ups"))return"https://www.ups.com/track?tracknum="+n;
 if(c.includes("fedex"))return"https://www.fedex.com/fedextrack/?trknbr="+n;if(c.includes("dhl"))return"https://www.dhl.com/us-en/home/tracking/tracking-express.html?submit=1&tracking-id="+n;
 if(/ukrposhta|укрпошт|nova|нова пошт|meest|міст|epost|17track/.test(c))return"https://t.17track.net/en#nums="+n;return""}

/* ===== chat attachments (storefront + Seller Central) ===== */
const CHAT_TYPES=["image/jpeg","image/png","image/webp","image/gif","image/heic","image/heif","application/pdf"],CHAT_MAX=10*1024*1024,CHAT_FILES=5;
/* big photos → JPEG up to 1600 px (smaller, faster); GIF, PDF and anything the browser can't draw are sent as is */
async function shrinkImage(file,max=1600){if(!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type))return{blob:file,type:file.type};
 try{const bm=await createImageBitmap(file),k=Math.min(1,max/Math.max(bm.width,bm.height));if(k===1&&file.size<1.5e6&&file.type!=="image/heic"&&file.type!=="image/heif")return{blob:file,type:file.type};
  const c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
  const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));return b?{blob:b,type:"image/jpeg"}:{blob:file,type:file.type}}catch(e){return{blob:file,type:file.type}}}
function chatFilesHtml(files,urls){if(!files||!files.length)return"";
 return `<div class="cfiles">${files.map(f=>{const u=urls&&urls[f.path];return /^image\//.test(f.type)&&!/hei[cf]/.test(f.type)
  ?(u?`<a href="${esc(u)}" target="_blank" rel="noopener" class="cfimg"><img src="${esc(u)}" alt="${esc(f.name||"Photo")}" loading="lazy"></a>`:`<span class="cfimg cfwait" data-path="${esc(f.path)}">…</span>`)
  :`<a class="cfdoc" ${u?`href="${esc(u)}" target="_blank" rel="noopener"`:""} data-path="${esc(f.path)}">${esc(f.name||"File")}</a>`}).join("")}</div>`}
function chatPickCheck(list,have){const ok=[],bad=[];[...list].forEach(f=>{if(!CHAT_TYPES.includes(f.type)&&!/\.(heic|heif)$/i.test(f.name))bad.push(f.name+" — only photos or PDF");else if(f.size>CHAT_MAX*3)bad.push(f.name+" — too large");else ok.push(f)});
 return{ok:ok.slice(0,Math.max(0,CHAT_FILES-have)),bad,over:ok.length>CHAT_FILES-have}}

/* ===== make time (made-to-order products): [min, max] business days; 5 business days = 1 week. Nothing = ships within 1–2 business days.
   Products: leadMin / leadMax; order items remember it as item.lead. */
const leadOf=p=>p&&p.leadMax?[p.leadMin||p.leadMax,p.leadMax]:null;
function leadTxt(L,ua){if(!L)return"";const w=L[0]%5===0&&L[1]%5===0,a=w?L[0]/5:L[0],b=w?L[1]/5:L[1],r=a===b?String(a):a+"–"+b;
 return ua?r+" "+(w?"тиж.":"роб. дн."):r+" "+(w?(b===1?"week":"weeks"):b===1?"business day":"business days")}
const leadMaxOf=list=>list.filter(Boolean).reduce((m,x)=>!m||x[1]>m[1]?x:m,null);
/* the longest make time among the items of an order that still have to ship (all items once everything has shipped) */
function orderLead(o){const it=(o.items||[]).map((x,i)=>({x,q:(+x.qty||0)-(+x.cancelled_qty||0),s:(o.shipments||[]).reduce((a,p)=>a+(p.items||[]).filter(l=>+l.i===i).reduce((b,l)=>b+(+l.qty||0),0),0)})).filter(z=>z.q>0),left=it.filter(z=>z.q>z.s);
 return leadMaxOf((left.length?left:it).map(z=>Array.isArray(z.x.lead)&&z.x.lead.length===2?z.x.lead.map(Number):null))}
const shipsIn=o=>{const L=orderLead(o),T=shipTerms();return L?"includes made-to-order items and ships in "+leadTxt(L):`ships within ${rngTxt(T.prep)} business days`};

/* ===== made-for-you pages: paintings (#/paintings, S.settings.art) and weaving (#/handwoven, S.settings.weave) ===== */
/* painting techniques: the buyer picks one on #/paintings; it goes to the request as «item»; pct = price change in % */
const ART_MEDIA=[{id:"acrylic",name:"Acrylic painting",base:"Canvas",desc:"Rich color and visible brushstrokes. Bright, textured and made to last.",img:"images/art/medium-acrylic.webp",pct:0},
 {id:"watercolor",name:"Watercolor",base:"Canvas",desc:"Soft, airy color with gentle washes. Light and delicate, lovely for portraits and nature.",img:"images/art/medium-watercolor.webp",pct:0},
 {id:"drawing",name:"Pencil drawing",base:"Paper",desc:"Graphite pencils in black and white. Classic, detailed and quietly expressive.",img:"images/art/medium-drawing.webp",pct:0}];
/* painting styles: the buyer picks one together with the technique */
const ART_STYLES=[{id:"realistic",name:"Realistic",desc:"True to your photo, with fine detail and natural color."},
 {id:"painterly",name:"Painterly",desc:"Looser, expressive strokes. Less detail, more mood."},
 {id:"minimal",name:"Minimalist",desc:"Simple shapes and a calm, limited palette."}];
const artStyles=A=>(Array.isArray(A.styles)?A.styles:[]).filter(m=>m&&String(m.name||"").trim());
/* «images/…» = a file in this repo (works from the store and from Seller Central), https://… = uploaded */
const artImg=u=>/^https:\/\//.test(u||"")?u:/^images\/[\w\/.-]+$/.test(u||"")?(typeof location!=="undefined"&&/\/seller\//.test(location.pathname)?"../":"")+u:"";
const artMedia=A=>(Array.isArray(A.media)?A.media:[]).filter(m=>m&&String(m.name||"").trim());
const ART_DEF={on:false,mediaTitle:"Choose a technique",mediaText:"The same photo can turn into very different pictures. Pick the look that fits your room. Not sure? Leave a note in your request and we’ll help you choose.",mediaPhoto:"images/art/medium-photo.webp",media:ART_MEDIA,styles:ART_STYLES,styleTitle:"Choose a style",sizeNote:"The finished size can vary by 2–9 inches depending on the composition. Need an exact size, for example to fit a frame? Mention it in your request.",frameNote:"All paintings and drawings ship without a frame, so you can choose one that suits your room.",title:"Your photo, painted by hand",lead:"Send us a photo or any picture you love. We paint it in the size you choose, and you can follow the work as it happens.",
 fromTitle:"Made from a photo or a picture",fromText:"A family portrait, your pet, the house you grew up in, a place from a trip. A phone photo is enough.",fromList:"Any photo, screenshot or picture as a reference\nAny size\nPhotos and videos of the work on request",
 galNote:"",storyTitle:"The story behind the canvas",story:"",artist:"",storyImg:"",storyImg2:"",artistTitle:"Meet the artist",artistRole:"",artistBio:"",artistImg:"",
 sizes:[[8,10],[11,14],[12,16],[16,20],[18,24],[24,30],[24,36]].map(([w,h])=>({w,h,price:null,time:""})),max:864,face:0,
 repTitle:"Watch it being painted",repText:"If you’d like, we send photos and short videos while we work.",
 faq:"## What photo do I need?\nA clear photo that isn’t too dark. If it isn’t good enough, we’ll ask for another one before we start.\n\n## How long does it take?\nIt depends on the size. The exact date comes with your quote.\n\n## How is it shipped?\nCustom pieces ship internationally — they are the only items in our shop sent from abroad, so delivery takes a little longer than for our in-stock items: usually 1–2 weeks once it ships. We send your piece within 1–2 business days after the balance is paid, and you’ll see the delivery date and tracking number on your request page once it ships.\n\n## Do I pay now?\nNo. First we look at your photo and send the final price.",shipPrep:[1,2],shipDays:[7,14],depPct:50,depFull:150,payTerms:"We start once the deposit is paid. The ready-by date counts from that day.\nThe deposit is fully refundable until we start; after that it covers our time and materials.\nOne or two small changes are included. Bigger changes after we start are quoted separately.\nWhen it’s finished, we send you photos. The balance is due once you approve them, and we ship after it’s paid.\nCustom pieces can’t be returned unless they arrive damaged or have a defect."};
const WV_T=["Wall hanging","Table runner","Pillow cover","Throw","Rug"];
const WV_DEF={on:false,title:"Woven by hand for your home",lead:"Choose a piece, a size and the colors, or send us a photo of your room. We weave it by hand, and you can follow the work as it happens.",
 fromTitle:"Your colors, your pattern",fromText:"Try the colors and the pattern here. The picture shows the idea; we confirm the yarn colors with you before we start.",fromList:"Pick the colors or match them to a photo of your room\nAny size\nPhotos and videos of the work on request",
 galNote:"",storyTitle:"The story behind the loom",story:"",artist:"",storyImg:"",storyImg2:"",artistTitle:"Meet the artist",artistRole:"",artistBio:"",artistImg:"",
 colors:"Natural #efe6d4\nSand #d8bf98\nTerracotta #b5654a\nMustard #d1a13f\nSage #8c9f82\nForest #3c5743\nDusty blue #7d97a8\nIndigo #34466b\nRose #c99490\nCharcoal #3a3a3a",
 sizes:[["Wall hanging",12,24],["Wall hanging",18,30],["Wall hanging",24,36],["Table runner",14,48],["Table runner",14,72],["Pillow cover",18,18],["Pillow cover",20,20],["Throw",50,60],["Rug",24,36],["Rug",36,60]].map(([type,w,h])=>({type,w,h,price:null,time:""})),max:0,face:0,
 repTitle:"Watch it being woven",repText:"If you’d like, we send photos and short videos while we work.",
 faq:"## Can you match the colors of my room?\nSend us a photo of the room. We choose the yarn colors with you before we start.\n\n## How long does it take?\nIt depends on the piece and the size. The exact date comes with your quote.\n\n## How is it shipped?\nCustom pieces ship internationally — they are the only items in our shop sent from abroad, so delivery takes a little longer than for our in-stock items: usually 1–2 weeks once it ships. We send your piece within 1–2 business days after the balance is paid, and you’ll see the delivery date and tracking number on your request page once it ships.\n\n## Do I pay now?\nNo. First we look at your request and send the final price.",shipPrep:[1,2],shipDays:[7,14],depPct:50,depFull:150,payTerms:"We start once the deposit is paid. The ready-by date counts from that day.\nThe deposit is fully refundable until we start; after that it covers our time and materials.\nOne or two small changes are included. Bigger changes after we start are quoted separately.\nWhen it’s finished, we send you photos. The balance is due once you approve them, and we ship after it’s paid.\nCustom pieces can’t be returned unless they arrive damaged or have a defect."};
const ART_K={paint:{set:"art",cat:"custom-paintings",path:"paintings",def:ART_DEF},weave:{set:"weave",cat:"handwoven-decor",path:"handwoven",def:WV_DEF}};
/* deposit for a custom piece: the whole price up to depFull, otherwise depPct % of it */
const artDeposit=(price,A)=>{price=+price;if(!(price>0))return null;const full=+A.depFull||0,pct=Math.max(10,Math.min(100,+A.depPct||50));return price<=full||pct>=100?Math.round(price*100)/100:Math.round(price*pct)/100};
const artCfg=k=>{const K=ART_K[k]||ART_K.paint,a=S.settings[K.set]||{};return{...K.def,...a,sizes:Array.isArray(a.sizes)?a.sizes:K.def.sizes}};
const wvColors=A=>String(A.colors||"").split("\n").map(l=>l.trim().match(/^(.{1,30}?)\s+(#[0-9a-f]{6})$/i)).filter(Boolean).map(m=>({n:m[1],c:m[2]})).slice(0,16);
const artSz=(w,h,ft)=>`${+w}×${+h} in`+(ft&&w>=24&&h>=36&&w%12===0&&h%12===0?` (${w/12}×${h/12} ft)`:"");
/* price and time for a size: listed size → its price; a custom size between two listed ones → in proportion to the area;
   larger than the limit (or no price) → null = individual quote. Weaving: sizes of one product type; the limit is its largest listed size */
function artPrice(w,h,faces,A,type){A=A||artCfg();if(type!=null&&A.sizes.some(s=>s.type)){const L=A.sizes.filter(s=>s.type===type);A={...A,sizes:L,max:Math.max(0,...L.map(s=>s.w*s.h))}}
 const a=w*h,k=1+(+A.face||0)/100*Math.max(0,faces||0),pz=s=>A.medium&&s.prices&&+s.prices[A.medium]>0?+s.prices[A.medium]:+s.price>0?(A.mult>0&&A.mult!==1?Math.round(+s.price*A.mult/5)*5:+s.price):null,P=A.sizes.filter(s=>pz(s)>0).map(s=>({a:s.w*s.h,p:pz(s)})).sort((x,y)=>x.a-y.a),ex=A.sizes.find(s=>s.w===w&&s.h===h||s.w===h&&s.h===w),T=[...A.sizes].sort((x,y)=>x.w*x.h-y.w*y.h).find(s=>s.w*s.h>=a&&s.time);
 const big=!(a>0)||a>(+A.max||0);let p=null;if(!big){if(ex)p=pz(ex);else if(P.length){if(a<=P[0].a)p=P[0].p;else for(let i=1;i<P.length;i++)if(a<=P[i].a){p=P[i-1].p+(P[i].p-P[i-1].p)*(a-P[i-1].a)/(P[i].a-P[i-1].a);break}}}
 return{big,price:p==null?null:ex&&k===1?p:Math.round(p*k/5)*5,time:big?"":ex?ex.time||"":T?T.time:""}}

/* ===== photos in chats, returns, requests open in a pop-up over the page (shared). Any link that wraps an image and has target=_blank.
   Cmd/Ctrl-click still opens the file in a new tab; PDFs and other files open as before. */
const ImgPop={L:[],i:0,d:null,
 t(en,uk){return document.documentElement.lang==="uk"?uk:en},
 el(){if(this.d)return this.d;const d=this.d=document.createElement("dialog");d.id="imgPop";d.setAttribute("aria-label",this.t("Photo","Фото"));
  d.innerHTML=`<button type="button" class="ipx" data-ip="x" aria-label="${this.t("Close","Закрити")}">×</button><button type="button" class="ipn ipprev" data-ip="-1" aria-label="${this.t("Previous photo","Попереднє фото")}">‹</button><figure><img alt=""><p class="iperr" hidden></p></figure><button type="button" class="ipn ipnext" data-ip="1" aria-label="${this.t("Next photo","Наступне фото")}">›</button><div class="ipc" aria-live="polite"></div>`;
  document.body.appendChild(d);
  d.addEventListener("click",e=>{const b=e.target.closest("[data-ip]");if(b){if(b.dataset.ip==="x")d.close();else this.go(+b.dataset.ip);return}if(e.target.tagName!=="IMG")d.close()});
  d.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="ArrowLeft")this.go(-1);else if(e.key==="ArrowRight")this.go(1);else if(e.key==="Escape"){e.preventDefault();d.close()}});
  d.addEventListener("close",()=>{d.querySelector("img").removeAttribute("src");document.documentElement.classList.remove("ipopen")});
  const im=d.querySelector("img");im.addEventListener("error",()=>{if(!im.getAttribute("src"))return;im.hidden=true;const p=d.querySelector(".iperr");p.hidden=false;p.textContent=this.t("This photo could not be loaded. Please refresh the page.","Не вдалося завантажити фото. Оновіть сторінку.")});
  im.addEventListener("load",()=>{im.hidden=false;d.querySelector(".iperr").hidden=true});
  let x0=null;d.addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});d.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)this.go(dx<0?1:-1)},{passive:true});
  return d},
 show(){const d=this.el(),x=this.L[this.i],im=d.querySelector("img"),n=this.L.length;im.hidden=false;d.querySelector(".iperr").hidden=true;im.src=x.src;im.alt=x.alt||this.t("Photo","Фото");
  d.querySelectorAll(".ipn").forEach(b=>b.hidden=n<2);d.querySelector(".ipc").textContent=n>1?`${this.i+1} / ${n}`:""},
 go(k){if(this.L.length<2)return;this.i=(this.i+k+this.L.length)%this.L.length;this.show()},
 open(a){const box=a.closest("[data-imgs],.cfiles,.ptmd,.artmd,.retmedia")||a.parentNode,as=[...box.querySelectorAll('a[target="_blank"]')].filter(x=>x.querySelector("img"));
  this.L=as.map(x=>({src:x.href,alt:x.querySelector("img").alt}));this.i=Math.max(0,as.indexOf(a));this.el();this.show();document.documentElement.classList.add("ipopen");if(!this.d.open)this.d.showModal();this.d.querySelector(".ipx").focus()}};
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[target="_blank"][href]');if(!a||!a.querySelector("img")||a.closest("footer"))return;e.preventDefault();ImgPop.open(a)});
window.addEventListener("hashchange",()=>{if(ImgPop.d&&ImgPop.d.open)ImgPop.d.close()});

/* ===== sounds of new events (shared): made by the browser, no files. Browsers allow sound only after the first click or key on the page. */
const Beep={ctx:null,
 on:()=>LS.get("sndOn",true)!==false,vol:()=>Math.min(1,Math.max(.05,+LS.get("sndVol",.6)||.6)),
 unlock(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!this.ctx)this.ctx=new A();if(this.ctx.state!=="running")this.ctx.resume().catch(()=>{})}catch(e){}},
 play(kind,test){if(!this.on()&&!test)return false;this.unlock();const c=this.ctx;if(!c)return false;
  /* [frequency, start s, length s, loudness] */
  const N=kind==="order"?[[659,0,.22,.5],[880,.16,.22,.5],[1109,.32,.5,.5]]:[[784,0,.16,.32],[988,.11,.32,.32]];
  const go=()=>{const t0=c.currentTime+.02,v=this.vol();N.forEach(([f,s,d,g])=>{const o=c.createOscillator(),a=c.createGain();o.type="sine";o.frequency.value=f;a.gain.setValueAtTime(0,t0+s);a.gain.linearRampToValueAtTime(g*v,t0+s+.015);a.gain.exponentialRampToValueAtTime(.0008,t0+s+d);o.connect(a);a.connect(c.destination);o.start(t0+s);o.stop(t0+s+d+.03)})};
  if(c.state==="running"){go();return true}
  if(test)c.resume().then(go).catch(()=>{});return false}};
["pointerdown","keydown"].forEach(k=>document.addEventListener(k,()=>Beep.unlock(),{capture:true,passive:true}));
/* number of new events in the tab title: «(2) …»; gone once the tab is opened */
const TabCount={n:0,
 strip:s=>s.replace(/^\(\d+\) /,""),
 draw(){const b=this.strip(document.title),w=this.n?`(${this.n}) ${b}`:b;if(document.title!==w)document.title=w},
 set(n){this.n=n;this.draw()},add(k){this.set(this.n+k)}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)TabCount.set(0)});
{const tt=document.querySelector("title");if(tt&&window.MutationObserver)new MutationObserver(()=>TabCount.draw()).observe(tt,{childList:true,characterData:true,subtree:true})}
