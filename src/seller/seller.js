/* ===== Seller Central: sign-in with 2FA + database sync ===== */
const IDLE_MIN=60;
const Seller={state:"loading",email:"",factorId:null,enroll:null,synced:null,syncing:false,again:false,dirty:false,lastAct:Date.now(),
boot(){
 {const m=location.hash.match(/^#\/join\?code=([0-9a-f]{20,64})/i);if(m){sessionStorage.setItem("teamCode",m[1]);history.replaceState(null,"",location.pathname+location.search+"#/admin")}}
 ["mousemove","keydown","click","touchstart","scroll"].forEach(ev=>document.addEventListener(ev,()=>{this.lastAct=Date.now()},{passive:true}));
 setInterval(()=>{if(this.state!=="login"&&this.state!=="loading"&&Date.now()-this.lastAct>IDLE_MIN*60000){this.signOut(`Ви вийшли автоматично після ${IDLE_MIN} хвилин бездіяльності.`)}},30000);
 window.addEventListener("beforeunload",e=>{if(this.dirty||this.syncing){e.preventDefault();e.returnValue=""}});
 this.check()},
onAuth(ev){if(ev==="SIGNED_OUT"){this.state="login";Admin.ntStop();this.render0()}},
async check(msg){
 if(!sb){this.state="nosb";return this.render0()}
 const{data}=await sb.auth.getSession();const s=data.session;
 if(!s){this.state="login";this.msg=msg||"";return this.render0()}
 this.email=s.user.email;
 let{data:adm,error}=await sb.from("admins").select("user_id,role").eq("user_id",s.user.id).maybeSingle();
 const code=sessionStorage.getItem("teamCode");
 if(!error&&!adm&&code){const j=await sb.rpc("team_join",{p_code:code});sessionStorage.removeItem("teamCode");
  if(j.error){this.state="noaccess";this.msg=/WRONG_EMAIL/.test(j.error.message)?"Запрошення створене для іншого email. Увійдіть тим email, на який вас запросили.":/EMAIL_NOT_CONFIRMED/.test(j.error.message)?"Спершу підтвердьте email (лист від магазину), потім знову відкрийте посилання із запрошення.":"Посилання-запрошення недійсне або застаріло (діє 7 днів і лише один раз). Попросіть нове.";return this.render0()}
  ({data:adm,error}=await sb.from("admins").select("user_id,role").eq("user_id",s.user.id).maybeSingle())}
 if(error||!adm){this.state="noaccess";this.msg="";return this.render0()}
 sessionStorage.removeItem("teamCode");this.role=adm.role||"owner";
 const{data:aal}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
 if(aal&&aal.currentLevel==="aal2"){
  try{S=await this.loadSup(await fetchCatalog());this.snapshot();await Admin.tplLoad();this.state="ready";LS.set("noTrack",true);this.logIn();this.chrome();Admin.ntStart();if(!/^#\/admin/.test(location.hash))location.hash="#/admin";else render()}
  catch(e){this.state="error";this.msg=e.message;this.render0()}
  return}
 const{data:f}=await sb.auth.mfa.listFactors();
 const verified=(f&&f.totp||[]).filter(x=>x.status==="verified");
 if(verified.length){this.factorId=verified[0].id;this.state="challenge"}else{this.state="enroll";this.enroll=null}
 this.render0()},
chrome(){
 const r=$("#sellerRight");if(!r)return;{const g=$("#gsWrap");if(g){if(this.state!=="ready")g.innerHTML="";else if(!g.firstChild)g.innerHTML=Admin.gsHtml()}}
 r.innerHTML=this.state==="ready"?`${Admin.ntBell()}<span class="syncpill" id="syncPill">✓ Усі зміни збережено</span><span class="muted small hide-sm">${esc(this.email)}</span><button class="btn sm" data-act="a:signout" title="${esc(this.email)}">Вийти</button>`:"";
 document.title="Seller Central — CozyHouseVibe"},
render(parts,q){
 if(this.state!=="ready")return this.render0();
 if(parts[0]!=="admin"){location.hash="#/admin";return}
 const html=Admin.view(parts,q);if(html)app.innerHTML=html;Admin.after(parts);window.scrollTo(0,0);if(!parts[1]||parts[1]==="products")this.refresh();Admin.msgBadge()},
box(title,sub,body){return `<div class="shell section"><div class="authbox"><div class="authhead"><h1>${title}</h1>${sub?`<p class="muted">${sub}</p>`:""}</div>${body}</div></div>`},
render0(){this.chrome();let h="";
 if(this.state==="loading")h=this.box("Seller Central","",`<p class="muted" style="text-align:center">Перевірка…</p>`);
 else if(this.state==="nosb")h=this.box("Seller Central","",`<div class="note">Не вдалося підключитися до сервера. Перевірте інтернет і оновіть сторінку.</div>`);
 else if(this.state==="error")h=this.box("Помилка","",`<div class="note">${esc(this.msg||"")}</div><button class="btn block" style="margin-top:12px" onclick="location.reload()">Оновити</button>`);
 else if(this.state==="login")h=this.box("Seller Central",sessionStorage.getItem("teamCode")?"Вас запросили в команду магазину. Увійдіть з email, на який прийшло запрошення.":"Вхід для команди магазину",`${this.msg?`<div class="okbox" style="margin-bottom:12px">${esc(this.msg)}</div>`:""}<form class="stack" data-form="s:login" data-captcha="seller" novalidate>
  <div><label class="lbl">Email</label><input class="field" name="email" type="email" autocomplete="username" required></div>
  <div><label class="lbl">Пароль</label><div class="pw"><input class="field" name="password" type="password" autocomplete="current-password" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>
  <div id="sMsg"></div><button class="btn primary block">Далі</button></form>${sessionStorage.getItem("teamCode")?`<p class="small muted" style="margin:12px 0 0">Немає акаунта? <a class="textlink" href="${esc(SITE_URL)}#/account" target="_blank" rel="noopener">Створіть його на сайті</a> цим email, підтвердьте email, а потім знову відкрийте посилання із запрошення.</p>`:""}`);
 else if(this.state==="noaccess")h=this.box("Немає доступу","",`<div class="note">${this.msg?esc(this.msg):`Акаунт <b>${esc(this.email)}</b> не має доступу до кабінету продавця. Якщо вас запросили в команду — відкрийте посилання із запрошення.`}</div><button class="btn block" style="margin-top:12px" data-act="a:signout">Вийти</button>`);
 else if(this.state==="challenge")h=this.box("Код підтвердження","Відкрийте застосунок-автентифікатор і введіть 6-значний код для CozyHouseVibe.",`<form class="stack" data-form="s:verify" novalidate>
  <input class="field otp" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="000000" required autofocus>
  <div id="sMsg"></div><button class="btn primary block">Підтвердити</button><button type="button" class="btn ghost block" data-act="a:signout">Скасувати</button></form>`);
 else if(this.state==="enroll"){
  if(!this.enroll){setTimeout(()=>this.startEnroll(),0);h=this.box("Налаштування 2FA","",`<p class="muted" style="text-align:center">Готуємо QR-код…</p>`)}
  else h=this.box("Увімкніть двофакторний вхід","Це потрібно зробити один раз. Далі при кожному вході після пароля ви вводитимете код із телефону.",`<ol class="steps" style="font-size:14px">
   <li>Встановіть на телефон <b>Google Authenticator</b>, <b>Microsoft Authenticator</b> або <b>Authy</b>.</li>
   <li>У застосунку натисніть «+» → «Сканувати QR-код» і наведіть камеру:</li></ol>
   <div class="qr"><img src="${esc(this.enroll.qr)}" alt="QR-код для автентифікатора"></div>
   <details class="small" style="margin:6px 0 14px"><summary>Не виходить сканувати? Введіть ключ вручну</summary><code class="secret">${esc(this.enroll.secret)}</code></details>
   <form class="stack" data-form="s:enroll" novalidate><label class="lbl">3. Введіть 6-значний код із застосунку</label><input class="field otp" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" required>
   <div id="sMsg"></div><button class="btn primary block">Увімкнути й увійти</button></form>`)}
 app.innerHTML=h;const i=app.querySelector(".otp");if(i)i.focus()},
async startEnroll(){
 try{const{data:f}=await sb.auth.mfa.listFactors();for(const x of (f&&f.all||[]).filter(x=>x.status==="unverified"))await sb.auth.mfa.unenroll({factorId:x.id});
  const{data,error}=await sb.auth.mfa.enroll({factorType:"totp",friendlyName:"CozyHouseVibe "+new Date().toISOString().slice(0,10),issuer:"CozyHouseVibe Seller"});
  if(error)throw error;this.factorId=data.id;let qr=String(data.totp.qr_code||""),raw=qr;while(raw.startsWith("data:"))raw=raw.slice(raw.indexOf(",")+1);if(raw.trim().startsWith("<"))qr="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(raw.trim());this.enroll={qr,secret:data.totp.secret};this.render0()}
 catch(e){this.state="error";this.msg="Не вдалося налаштувати 2FA: "+e.message;this.render0()}},
sMsg(t){const m=$("#sMsg");if(m)m.innerHTML=`<div class="note">${t}</div>`},
async submit(k,f){const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");btn.disabled=true;
 try{
 if(k==="login"){const email=String(fd.email||"").trim().toLowerCase();if(!email||!fd.password){btn.disabled=false;return this.sMsg("Введіть email і пароль.")}
  const tk=await Captcha.token(f);const{error}=await sb.auth.signInWithPassword({email,password:fd.password,...(tk?{options:{captchaToken:tk}}:{})});Captcha.reset(f);btn.disabled=false;
  if(error)return this.sMsg(/Invalid login/i.test(error.message)?"Невірний email або пароль.":esc(authErr(error)));
  return this.check()}
 if(k==="verify"||k==="enroll"){const code=String(fd.code||"").replace(/\D/g,"");if(code.length!==6){btn.disabled=false;return this.sMsg("Введіть 6 цифр.")}
  const{error}=await sb.auth.mfa.challengeAndVerify({factorId:this.factorId,code});btn.disabled=false;
  if(error)return this.sMsg(/invalid|expired/i.test(error.message)?"Невірний або застарілий код. Спробуйте наступний код із застосунку.":esc(error.message));
  this.enroll=null;return this.check()}
 }catch(e){btn.disabled=false;this.sMsg(esc(e.message))}},
/* Журнал дій: one «login» row per session (the server skips repeats), «logout» on Вийти / auto sign-out */
devLabel(){const u=navigator.userAgent,b=/Edg\//.test(u)?"Edge":/OPR\//.test(u)?"Opera":/Firefox\//.test(u)?"Firefox":/Chrome\//.test(u)?"Chrome":/Safari\//.test(u)?"Safari":"Browser",o=/iPhone|iPad/.test(u)?"iOS":/Android/.test(u)?"Android":/Mac OS X/.test(u)?"macOS":/Windows/.test(u)?"Windows":/Linux/.test(u)?"Linux":"";return o?b+" · "+o:b},
logIn(){try{sb.rpc("seller_signed_in",{p_device:this.devLabel()}).then(()=>{},()=>{})}catch(e){}},
async signOut(msg){
 if(this.dirty||this.syncing){try{await this.flush()}catch(e){}}
 if(this.state!=="login"&&this.state!=="loading"){try{await Promise.race([sb.rpc("seller_signed_out",{p_reason:msg?"idle":null}),new Promise(r=>setTimeout(r,2500))])}catch(e){}}
 try{await sb.auth.signOut({scope:"local"})}catch(e){}S=normalize(demoState());this.state="login";Admin.ntStop();Admin.gsCust=null;Admin.custData=[];this.msg=typeof msg==="string"?msg:"";this.synced=null;location.hash="#/";this.render0()},
/* ---- sync S → database ---- */
snapshot(){this.synced=this.snapOf()},
snapOf(){return{sp:Object.fromEntries(S.products.map(p=>[p.id,JSON.stringify(supRow(p))])),p:Object.fromEntries(S.products.map(p=>[p.id,JSON.stringify(toRow(p))])),c:Object.fromEntries(S.categories.map((c,i)=>[c.id,JSON.stringify({id:c.id,name:c.name,image:c.image||null,position:i,parent_id:c.parent||null,also_parents:c.parent?(c.also||[]):[],banner:c.banner||null,subtitle:c.subtitle||null,description:c.desc||null,seo_title:c.seoTitle||null,seo_desc:c.seoDesc||null})])),s:JSON.stringify(S.settings)}},
pill(t,cls){const p=$("#syncPill");if(p){p.textContent=t;p.className="syncpill "+(cls||"")}},
/* supplier data lives in its own admin-only table (product_suppliers) and is merged into S.products here */
async loadSup(st){let m={};st.suppliers=[];try{const[a,b]=await Promise.all([sb.from("product_suppliers").select("product_id,supplier_id,supplier_sku,cost_price,supplier_url,links,brand"),sb.from("suppliers").select("*").order("name")]);if(a.error)throw a.error;if(b.error)throw b.error;(a.data||[]).forEach(r=>m[r.product_id]=r);st.suppliers=b.data||[]}catch(e){console.warn("suppliers load failed",e&&e.message)}
 st.products.forEach(p=>{const r=m[p.id]||{};p.supplierId=r.supplier_id||"";p.supplierSku=r.supplier_sku||"";p.cost=r.cost_price==null?null:+r.cost_price;p.supplierUrl=r.supplier_url||"";p.supplierLinks=Array.isArray(r.links)?r.links:[];/* hidden brand: only in product_suppliers, never in the public products row */p.brandShow=!!p.brand||!r.brand;p.brand=p.brand||r.brand||""});return st},
queueSync(){if(this.state!=="ready")return;this.dirty=true;this.pill("Збереження…","busy");clearTimeout(this.tm);this.tm=setTimeout(()=>this.flush(),500)},
async upload(dataUrl,prefix){
 const blob=await (await fetch(dataUrl)).blob();const ext=blob.type==="image/png"?"png":blob.type==="image/webp"?"webp":"jpg";
 const path=`${prefix}/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`;
 const{error}=await sb.storage.from("product-images").upload(path,blob,{contentType:blob.type||"image/jpeg",cacheControl:"31536000",upsert:false});
 if(error)throw error;
 /* product photos are WebP; Instagram/Facebook (Meta) catalogs take only JPEG/PNG → a JPEG twin next to it (feed.xml uses it) */
 if(ext==="webp"&&/^products\//.test(prefix))try{const j=await jpegOf(blob);if(j)await sb.storage.from("product-images").upload(path.replace(/\.webp$/,".jpg"),j,{contentType:"image/jpeg",cacheControl:"31536000",upsert:true})}catch(e){}
 return sb.storage.from("product-images").getPublicUrl(path).data.publicUrl},
setName(k){const e=document.querySelector(`form[data-form="settings"] [name="${CSS.escape(k)}"]`),l=e&&e.closest("div")&&e.closest("div").querySelector("label");return l?l.textContent.trim():{filters:"характеристики товарів",heroImage:"фото банера",heroImageMobile:"фото банера для телефону",seoTitle:"SEO-заголовок головної",seoDescription:"SEO-опис головної"}[k]||k},
/* only the changed keys go to the server; a key changed elsewhere meanwhile comes back in «conflicts» and the person decides */
async saveSettings(now,was,snap){const ch={};new Set([...Object.keys(now),...Object.keys(was)]).forEach(k=>{if(JSON.stringify(now[k])!==JSON.stringify(was[k]))ch[k]=now[k]===undefined?null:now[k]});
 const call=async(set,force)=>{const{data,error}=await sb.rpc("seller_save_settings",{p_set:set,p_was:Object.fromEntries(Object.keys(set).map(k=>[k,was[k]===undefined?null:was[k]])),p_force:force||[]});if(error)throw error;return data};
 let d=await call(ch),c=d.conflicts||[];
 if(c.length&&confirm("Це вже змінили в іншій вкладці або інший користувач: "+c.map(k=>this.setName(k)).join(", ")+".\n\nOK — записати ваш варіант. «Скасувати» — лишити той, що вже на сайті.")){d=await call(Object.fromEntries(c.map(k=>[k,ch[k]])),c);c=[]}
 /* other keys saved elsewhere are taken from the answer; keys edited here during the request stay for the next flush */
 const fresh=normalize({settings:d.data||{}}).settings,mine=S.settings;
 for(const k of Object.keys(fresh))if(JSON.stringify(mine[k])===JSON.stringify(now[k]))mine[k]=fresh[k];
 for(const k of Object.keys(mine))if(!(k in fresh)&&JSON.stringify(mine[k])===JSON.stringify(now[k]))delete mine[k];
 snap.s=JSON.stringify(Object.fromEntries([...Object.keys(mine),...Object.keys(fresh).filter(k=>!(k in mine))].filter(k=>k in fresh).map(k=>[k,fresh[k]])));
 toast(c.length?"Лишили новіший варіант: "+c.map(k=>this.setName(k)).join(", "):"Налаштування збережено ✓");if(c.length&&/^#\/admin\/settings\/?$/.test(location.hash))render()},
async flush(){
 if(this.syncing){this.again=true;return}
 this.syncing=true;this.dirty=false;
 try{
  for(const p of S.products)for(let i=0;i<(p.images||[]).length;i++)if(String(p.images[i]).startsWith("data:"))p.images[i]=await this.upload(p.images[i],"products/"+p.id);
  for(const c of S.categories)if(String(c.image||"").startsWith("data:"))c.image=await this.upload(c.image,"categories");
  for(const c of S.categories)if(String(c.banner||"").startsWith("data:"))c.banner=await this.upload(c.banner,"categories");
  if(String(S.settings.heroImage||"").startsWith("data:"))S.settings.heroImage=await this.upload(S.settings.heroImage,"site");
  if(String(S.settings.heroImageMobile||"").startsWith("data:"))S.settings.heroImageMobile=await this.upload(S.settings.heroImageMobile,"site");
  /* everything is taken before the first request: edits made while saving are sent by the next flush */
  const snap=this.snapOf(),was=this.synced,cats=S.categories.map((c,i)=>({id:c.id,name:c.name,image:c.image||null,position:i,parent_id:c.parent||null,also_parents:c.parent?(c.also||[]):[],banner:c.banner||null,subtitle:c.subtitle||null,description:c.desc||null,seo_title:c.seoTitle||null,seo_desc:c.seoDesc||null})),rows=S.products.map(toRow),sups=S.products.map(supRow),sets=JSON.parse(snap.s);
  /* only changed fields are sent, so an old tab does not bring back the other ones */
  const diff=(r,prev)=>{const w=JSON.parse(prev),ch={};for(const k in r)if(JSON.stringify(r[k])!==JSON.stringify(w[k]))ch[k]=r[k];return ch};
  const cNew=cats.filter(c=>!was.c[c.id]);
  if(cNew.length){const{error}=await sb.from("categories").upsert(cNew);if(error)throw error}
  for(const c of cats){const prev=was.c[c.id];if(!prev||prev===JSON.stringify(c))continue;const{error}=await sb.from("categories").update(diff(c,prev)).eq("id",c.id);if(error)throw error}
  const pNew=rows.filter(r=>!was.p[r.id]);
  if(pNew.length){const{error}=await sb.from("products").insert(pNew);if(error)throw error}
  for(const r of rows){const prev=was.p[r.id];if(!prev||prev===JSON.stringify(r))continue;const ch=diff(r,prev);
   if(Object.keys(ch).length){const{error}=await sb.from("products").update(ch).eq("id",r.id);if(error)throw error}}
  const sg={};sups.forEach(r=>{const prev=was.sp[r.product_id];if(prev===JSON.stringify(r)||!(hasSup(r)||(prev&&hasSup(JSON.parse(prev)))))return;const row=prev&&hasSup(JSON.parse(prev))?{product_id:r.product_id,...diff(r,prev)}:r;(sg[Object.keys(row).join()]=sg[Object.keys(row).join()]||[]).push(row)});
  for(const g of Object.values(sg)){const{error}=await sb.from("product_suppliers").upsert(g);if(error)throw error}
  const pDel=Object.keys(was.p).filter(id=>!rows.some(p=>p.id===id));
  if(pDel.length){const{error}=await sb.from("products").delete().in("id",pDel);if(error)throw error}
  const cDel=Object.keys(was.c).filter(id=>!cats.some(c=>c.id===id));
  if(cDel.length){const{error}=await sb.from("categories").delete().in("id",cDel);if(error)throw error}
  if(snap.s!==was.s)await this.saveSettings(sets,JSON.parse(was.s),snap);
  this.synced=snap;this.pill("✓ Усі зміни збережено","ok");
 }catch(e){this.dirty=true;this.pill("⚠︎ Не збережено — повтор…","err");toast("⚠︎ Не вдалося зберегти: "+(e.message||e));
  if(/JWT|aal|row-level|permission/i.test(e.message||"")){this.syncing=false;return this.check()}
  clearTimeout(this.tm);this.tm=setTimeout(()=>this.flush(),5000)}
 finally{this.syncing=false;if(this.again){this.again=false;this.flush()}}}
};
Seller.refresh=async function(){
 if(this.state!=="ready"||this.dirty||this.syncing||(window.Admin&&Admin.pendIds&&Admin.pendIds().length))return;
 try{const st=await this.loadSup(await fetchCatalog());if(this.dirty||this.syncing)return;const changed=JSON.stringify(st)!==JSON.stringify(S);S=st;this.snapshot();
  if(changed&&/^#\/admin(\/products|\/categories)?\/?(\?.*)?$/.test(location.hash)&&!document.activeElement.matches("input,textarea,select"))render()}catch(e){}};
const supRow=p=>({product_id:p.id,supplier_id:p.supplierId||null,supplier_sku:String(p.supplierSku||"").trim()||null,cost_price:p.cost==null||p.cost===""||isNaN(+p.cost)?null:Math.round(+p.cost*100)/100,supplier_url:String(p.supplierUrl||"").trim()||null,links:lnkOf(p.supplierUrl,p.supplierLinks),brand:String(p.brand||"").trim()||null});
/* purchase links [{url,name}]: the first one is the main link (product_suppliers.supplier_url, also used by Excel) */
function lnkOf(main,list){main=String(main||"").trim();const L=(Array.isArray(list)?list:[]).filter(x=>x&&x.url).map(x=>({url:String(x.url),name:String(x.name||"")}));return main&&(!L.length||L[0].url!==main)?[{url:main,name:""},...L.filter(x=>x.url!==main)].slice(0,10):L}
const hasSup=r=>!!(r.supplier_id||r.supplier_sku||r.cost_price!=null||r.supplier_url||r.brand||(r.links||[]).length);
window.Seller=Seller;
addEventListener("beforeunload",e=>{if(window.Admin&&((Admin.pendIds&&Admin.pendIds().length)||(Admin.edDirty&&document.querySelector('[data-form="product"]')))){e.preventDefault();e.returnValue=""}});
function refreshAdminCatalog(){setTimeout(()=>Seller.refresh(),400)}
setInterval(()=>{if(document.visibilityState==="visible")Seller.refresh()},60000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")Seller.refresh()});

/* a newer version of Seller Central was published while this tab stayed open → offer to reload (nothing is reloaded by itself) */
(function(){let tag="";const look=async()=>{if(document.visibilityState!=="visible"||document.getElementById("newVer"))return;
 try{const r=await fetch(location.pathname,{method:"HEAD",cache:"no-store"}),t=r.ok&&(r.headers.get("etag")||r.headers.get("last-modified"))||"";if(!t)return;if(!tag){tag=t;return}
  if(t!==tag){const d=document.createElement("div");d.id="newVer";d.setAttribute("role","status");d.innerHTML='Кабінет оновлено. Збережіть зміни й оновіть сторінку. <button type="button" class="btn sm">Оновити</button>';d.querySelector("button").onclick=()=>location.reload();document.body.appendChild(d)}}catch(e){}};
 look();setInterval(look,300000);document.addEventListener("visibilitychange",look)})();
