/* ===== My account (signed-in customer): account router and Profile =====
   Sign-in / registration screens are in auth.js; orders, invoices, returns and cancellation in orders.js. */
function viewAccount(parts){
 const sub=parts[1]||"";
 const a=viewAuth(sub);if(a)return a;
 if(sub==="invoice"){setTimeout(()=>fillInvoice(parts[2]),0);return `<div class="shell section invpage"><div id="invBox"><p class="muted">Loading invoice…</p></div></div>`}
 const el=`<div class="shell section"><div class="acct"><div class="acctside"><div class="authicon">${ICON.user}</div><b id="acName">${esc((user.user_metadata&&user.user_metadata.full_name)||"")}</b><span class="muted small">${esc(user.email)}</span>
  <h2 class="acnavh">My account</h2><nav class="acnav">${AC_NAV.map(([k,l,ic])=>`<a href="#/account${k?"/"+k:""}" class="${(sub||"orders")===k?"on":""}" ${(sub||"orders")===k?'aria-current="page"':""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg><span>${l}</span>${k==="art"?`<span class="acbadge" data-artneed hidden></span>`:k==="orders"?`<span class="acbadge" data-ordun hidden></span>`:k==="returns"?`<span class="acbadge" data-retun hidden></span>`:k==="notifications"?`<span class="acbadge" data-notun hidden></span>`:""}</a>`).join("")}</nav><button class="btn block" data-act="signout">Sign out</button></div>
  <div id="acMain"><p class="muted">Loading…</p></div></div></div>`;
 setTimeout(()=>{({"":fillOrders,profile:fillProfile,orders:fillOrders,art:fillMyArt,addresses:()=>Addr.fill(),returns:fillReturns,wishlist:fillWish,messages:fillMsgs,notifications:fillNotif}[sub]||fillProfile)();ArtUnread.check(true)},0);
 return el}
/* signed in with email + password (not only Google / Facebook) */
function hasPw(){const u=user||{};return (u.identities||[]).some(i=>i.provider==="email")||((u.app_metadata||{}).providers||[]).includes("email")}
const pwf=(k,l,ac,full)=>`<div class="${full?"full":""}"><label>${l}</label><div class="pw"><input class="field" name="${k}" type="password" autocomplete="${ac}" maxlength="72" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>`;
async function fillProfile(){const box=$("#acMain");if(!box)return;const p=await loadProfile()||{};
 const f=(k,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label><input class="field" name="${k}" value="${esc(p[k]||"")}" autocomplete="${o.ac||"off"}" maxlength="${o.max||100}" ${o.type?`type="${o.type}"`:""}${o.ph?` placeholder="${o.ph}"`:""}></div>`;
 const[n1,n2]=splitName(p.full_name||(user.user_metadata&&user.user_metadata.full_name)||""),ver=!!(user.email_confirmed_at||user.confirmed_at),pw=hasPw(),prov=((user.app_metadata||{}).provider||"").replace(/^./,c=>c.toUpperCase());
 box.innerHTML=`<h1 style="margin-top:0">Profile</h1><form class="panel" data-form="acProfile"><h2>Personal information</h2><div class="form">
  <div><label>First name</label><input class="field" name="first" value="${esc(n1)}" autocomplete="given-name" maxlength="60" placeholder="John"></div><div><label>Last name</label><input class="field" name="last" value="${esc(n2)}" autocomplete="family-name" maxlength="60" placeholder="Smith"></div>
  <div class="full"><label>Phone number <span class="muted small">(optional)</span></label><input class="field" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${esc(fmtUsPhone(p.phone||""))}" placeholder="+1 (555) 123-4567" data-usphone></div>
  <div class="full acemail"><div><label>Email address</label><div class="acemv">${esc(user.email)}</div>${ver?`<span class="acver"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>Verified</span>`:`<span class="acver no">Not verified yet</span>`}</div>${pw?`<button type="button" class="linkbtn textlink" data-acemail aria-expanded="false">Change email</button>`:""}</div></div>
  <p class="help">Where should we deliver? Add and manage your addresses in <a class="textlink" href="#/account/addresses">Shipping addresses</a> — we’ll fill them in for you at checkout.</p><div id="acMsg"></div><button class="btn primary" style="margin-top:8px">Save changes</button></form>
  <form class="panel acemailform" data-form="acEmail" hidden novalidate><h2>Change email</h2><div class="form"><div class="full"><label>New email address</label><input class="field" name="email" type="email" autocomplete="email" maxlength="200" placeholder="name@example.com" required></div></div><p class="help">We’ll send a confirmation link to the new address. Your email changes after you open that link.</p><div class="emmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">Send confirmation link</button><button type="button" class="btn" data-acemail>Cancel</button></div></form>
  <div class="panel acsec"><h2>Login &amp; security</h2>
  ${pw?`<div class="pwpanel"><div class="pwhead acsrow"><div><b>Password</b><span class="muted pwdots" aria-hidden="true">••••••••••••</span></div><button type="button" class="btn sm" data-act="pwopen" aria-expanded="false" aria-controls="pwForm">Change password</button></div>
  <form data-form="acPassword" id="pwForm" data-captcha="reauth" novalidate hidden><div class="form">
  ${pwf("current","Current password","current-password",true)}${pwf("password","New password","new-password")}${pwf("password2","Repeat new password","new-password")}</div>
  <p class="help">At least 8 characters. <a class="textlink" href="#/account/forgot">Forgot your current password?</a></p><div class="pwmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">Update password</button><button type="button" class="btn" data-act="pwopen">Cancel</button></div></form></div>`:`<div class="acsrow"><div><b>Sign-in</b><span class="muted">You sign in with ${esc(prov||"your social account")} — no password needed.</span></div></div>`}
  <div class="acsrow"><div><b>Active sessions</b><span class="muted">Sign out from other devices and browsers.</span></div><button type="button" class="linkbtn textlink" data-acothers>Sign out others</button></div></div>
  <div class="panel dangerzone"><h2>Delete account</h2><p class="small" style="margin:0 0 10px">Permanently delete your account, saved details and wishlist. Past orders stay in our records for tax and accounting, but will no longer be linked to you. This can’t be undone.</p>
  <button class="btn danger sm" data-act="delacct">Delete my account</button>
  <form class="stack" data-form="delacct" hidden style="margin-top:12px"><label class="lbl">Type <b>DELETE</b> to confirm</label><input class="field" name="confirm" autocomplete="off" placeholder="DELETE" style="max-width:220px"><div class="delmsg"></div><div><button class="btn danger">Permanently delete account</button></div></form></div>`}
/* show / hide the change-password form */
function pwToggle(open){const f=$("#pwForm"),b=document.querySelector('.pwhead [data-act="pwopen"]');if(!f)return;const on=open===undefined?f.hidden:open;
 f.hidden=!on;if(b){b.hidden=on;b.setAttribute("aria-expanded",on)}if(on){f.querySelector(".pwmsg").innerHTML="";f.current.focus()}else{f.reset();b&&b.focus()}}
/* ===== change password (email accounts): check the current password first, then set the new one ===== */
async function changePassword(f){const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button:not(.pwtoggle)"),box=f.querySelector(".pwmsg");
 const say=(t,ok)=>{box.innerHTML=`<div class="${ok?"okbox":"note"}" style="margin-bottom:4px">${t}</div>`};
 if(!fd.current)return say("Enter your current password.");
 if(String(fd.password).length<8)return say("New password must be at least 8 characters.");
 if(fd.password!==fd.password2)return say("New passwords don’t match.");
 if(fd.password===fd.current)return say("New password must be different from the current one.");
 btn.disabled=true;try{
  const tk=await Captcha.token(f);const chk=await sb.auth.signInWithPassword({email:user.email,password:fd.current,...(tk?{options:{captchaToken:tk}}:{})});Captcha.reset(f);
  if(chk.error){btn.disabled=false;return say(/invalid/i.test(chk.error.message)?"Current password is incorrect.":esc(authErr(chk.error)))}
  const{error}=await sb.auth.updateUser({password:fd.password});btn.disabled=false;
  if(error)return say(esc(authErr(error)));
  f.reset();toast("Password updated ✓");pwToggle(false)}
 catch(e){btn.disabled=false;say(esc(authErr(e)))}}
/* ===== wishlist saved in the account (same list on every device) ===== */
async function syncFavs(){if(!sb||!user)return;try{
 const{data,error}=await sb.from("wishlists").select("product_id");if(error)throw error;
 const remote=data.map(r=>r.product_id),local=favs.filter(id=>!remote.includes(id)&&prod(id));
 if(local.length)await sb.from("wishlists").insert(local.map(product_id=>({product_id})));
 favs=[...new Set([...remote,...local])];LS.set("favs",favs);badges();
 document.querySelectorAll('[data-act="fav"]').forEach(b=>b.classList.toggle("on",favs.includes(b.dataset.id)));if(location.hash.startsWith("#/favorites"))render()}catch(e){console.warn("wishlist sync failed",e&&e.message)}}
function favRemote(id,on){if(!sb||!user)return;(on?sb.from("wishlists").insert({product_id:id}):sb.from("wishlists").delete().eq("product_id",id)).then(({error})=>{if(error&&!/duplicate/i.test(error.message))console.warn("wishlist save failed",error.message)})}
/* ===== delete my account ===== */
async function deleteAccount(f){const msg=f.querySelector(".delmsg"),btn=f.querySelector("button");msg.innerHTML="";
 if(f.confirm.value.trim()!=="DELETE"){msg.innerHTML=`<div class="note">Please type DELETE to confirm.</div>`;return}
 btn.disabled=true;const{error}=await sb.rpc("delete_my_account",{p_confirm:"DELETE"});btn.disabled=false;
 if(error){const m=error.message||"",n=(m.match(/:(\d+)/)||[])[1];
  msg.innerHTML=`<div class="note">${/OPEN_ORDERS/.test(m)?`You have ${n} order${n==="1"?"":"s"} in progress. You can delete your account once ${n==="1"?"it’s":"they’re"} delivered or cancelled.`:/OPEN_RETURNS/.test(m)?"You have a return in progress. You can delete your account once it’s completed.":/ADMIN_ACCOUNT/.test(m)?"This account manages the shop and can’t be deleted here.":"Couldn’t delete the account. Please try again or contact us."}</div>`;return}
 try{await sb.auth.signOut({scope:"local"})}catch(e){}
 user=null;profile=null;favs=[];LS.set("favs",favs);LS.set("buyer",{});badges();acctBadge();toast("Your account has been deleted");location.hash="#/"}
async function acSubmit(k,f){
 if(k==="acNotif")return saveNotif(f);
 if(k==="acRetShip")return retShip(f);
 if(k==="acEmail")return changeEmail(f);
 if(k==="acOrdSearch"){location.hash=ordLink({s:f.s.value.trim().slice(0,80),page:""});return}
 if(k==="acPeriod"){const per=f.period.value;if(per==="custom"){if(!f.from.value&&!f.to.value){f.from.focus();return}if(f.from.value&&f.to.value&&f.from.value>f.to.value){const x=f.from.value;f.from.value=f.to.value;f.to.value=x}location.hash=ordLink({period:"custom",from:f.from.value,to:f.to.value,page:""});return}location.hash=ordLink({period:per,page:"",from:"",to:""});return}
 if(k==="acPassword")return changePassword(f);
 if(k==="acAddr")return Addr.save(f);
 if(k!=="acProfile")return authSubmit(k,f);
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");const busy=b=>{btn.disabled=b};
 try{
 if(k==="acProfile"){busy(true);const row={id:user.id};fd.full_name=(String(fd.first||"").trim()+" "+String(fd.last||"").trim()).trim();["full_name","phone"].forEach(x=>row[x]=String(fd[x]||"").trim()||null);
  const{data,error}=await sb.from("profiles").upsert(row).select().maybeSingle();busy(false);if(error)return acMsg(esc(authErr(error)));profile=data;
  if(row.full_name)sb.auth.updateUser({data:{full_name:row.full_name}}).catch(()=>{});const n=$("#acName");if(n)n.textContent=row.full_name||"";acMsg("Saved ✓",true);return}
 }catch(e){busy(false);acMsg(esc(authErr(e)))}}
/* My orders: choosing a period applies at once (custom dates — after «Show») */
document.addEventListener("change",e=>{const t=e.target;if(!t.matches||!t.matches('[data-form="acPeriod"] [name=period]'))return;const c=t.form.querySelector(".ocustom");
 if(t.value==="custom"){c.hidden=false;t.form.from.focus();return}c.hidden=true;t.form.requestSubmit()});

/* ===== Custom art requests in the account (paintings, weaving): status, price, new messages from the shop ===== */
const MA_ST={new:"Request",quoted:"Quote ready",accepted:"Deposit due",painting:"In progress",finished:"Photos ready",shipped:"Shipped",delivered:"Delivered",declined:"Declined",closed:"Closed",cancelled:"Cancelled"};
async function fillMyArt(){const box=$("#acMain");if(!box)return;if(NotifUnread.art){NotifUnread.n-=NotifUnread.art;NotifUnread.art=0;NotifUnread.show();sb.rpc("notif_mark_read_by",{p_kind:"art"}).then(()=>{})}
 const{data,error}=await sb.rpc("my_art_requests");if(!$("#acMain"))return;if(error){box.innerHTML=`<div class="note">Couldn’t load your requests. Please refresh the page.</div>`;return}
 const L=Array.isArray(data)?data:[],on=["paint","weave"].filter(k=>artCfg(k).on===true);
 const ic='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.5"/></svg>';
 box.innerHTML=`<h1 style="margin-top:0">Custom art</h1><p class="muted" style="margin-top:-6px">Your requests for paintings and handwoven pieces. Open one to see the quote, progress photos and messages.</p>
 ${L.length?`<div class="panel myart">${L.map(r=>{const V=r.kind==="weave",st=r.status==="accepted"&&r.deposit_paid?"In progress":MA_ST[r.status]||r.status;return `<a class="marow" href="#/${V?"handwoven":"paintings"}/request/${esc(r.key)}"><span class="maic">${ic}</span><span><span class="maname">${esc(r.no)}${r.item?" · "+esc(r.item):V?"":" · Painting"}</span><span class="mast ${esc(r.status)}">${esc(st)}</span>${artNeedsMe(r)&&artNeedTxt(r)?`<span class="manew">${artNeedTxt(r)}</span>`:""}${+r.unread?`<span class="manew">${+r.unread} new ${+r.unread===1?"message":"messages"}</span>`:""}${r.has_address===false&&["quoted","accepted","painting","finished"].includes(r.status)?`<span class="manew">Add a delivery address</span>`:""}<div class="mameta">${r.w&&r.h?artSz(r.w,r.h,V)+" · ":""}${r.price!=null?money(+r.price)+" · ":""}${(()=>{const P=+r.price,D=r.deposit!=null?+r.deposit:null;if(r.price==null||D==null||["declined","closed"].includes(r.status))return"";if(r.paid)return"paid in full · ";if(r.deposit_paid)return D>=P?"paid · ":r.approved?`balance ${money(P-D)} due · `:"deposit paid · ";return r.status==="new"||r.status==="quoted"?`deposit ${money(D)} · `:`deposit ${money(D)} due · `})()}${r.carrier?esc(r.carrier)+(r.tracking?" "+esc(r.tracking):""):r.ready?"ready by "+fmtDay(r.ready):"requested "+fmtDate(r.created_at)}${+r.updates?` · ${+r.updates} progress ${+r.updates===1?"update":"updates"}`:""}</div></span><span class="btn sm">Open</span></a>`}).join("")}</div>`
 :`<div class="empty"><b>No custom requests yet</b>${on.length?`Want something one of a kind?<br><br>${on.map(k=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Handwoven pieces":"Custom paintings"}</a>`).join(" ")}`:""}</div>`}`}
/* a dot on the account button when the shop has written about a custom request */
const ArtUnread={at:0,n:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.show(0);return}if(!force&&Date.now()-this.at<120000)return this.show(this.n);this.at=Date.now();
  try{const{data}=await sb.rpc("my_art_requests");const L=Array.isArray(data)?data:[];this.n=L.reduce((a,r)=>a+(+r.unread||0),0);this.need=L.filter(artNeedsMe).length;this.list=L}catch(e){}this.show(this.n)},
 show(n){document.querySelectorAll("[data-artun]").forEach(x=>{x.hidden=!n;x.textContent=n||""});{const t=n+(this.need||0);document.querySelectorAll("[data-artneed]").forEach(x=>{x.hidden=!t;x.textContent=t;x.title=[this.need?`${this.need} waiting for you`:"",n?`${n} new ${n===1?"message":"messages"}`:""].filter(Boolean).join(" · ")})}const art=n;n=n+(typeof NotifUnread!=="undefined"?NotifUnread.n:0);acctAlert(art,n-art,this.need||0)}};
/* header account button: count of what's new — beige for updates, red when the customer has to do something; the account menu says what */
function acctAlert(msgs,upd,need){const b=$("#acctBtn");if(!b)return;const N=typeof NotifUnread!=="undefined"?NotifUnread:{ord:0,ret:0,art:0},oUp=(N.ord||0)+(N.ret||0),aUp=N.art||0,tot=msgs+upd+need;let d=b.querySelector(".acnew");
 if(tot&&!d){d=document.createElement("span");d.className="acnew";d.setAttribute("aria-hidden","true");b.appendChild(d)}if(!tot&&d)d.remove();
 if(d){d.textContent=tot>9?"9+":tot;d.classList.toggle("act",!!need)}b.classList.toggle("hasnew",!!tot);
 const parts=[need?`${need} ${need===1?"request needs":"requests need"} your action`:"",msgs?`${msgs} new ${msgs===1?"message":"messages"}`:"",upd?`${upd} new ${upd===1?"update":"updates"}`:""].filter(Boolean);b.title=parts.join(" · ");
 const a=$("#amAlerts");if(a)a.innerHTML=(need?`<a class="amcta" href="#/account/art" role="menuitem"><b>${need===1?"Your custom art request needs you":`${need} custom art requests need you`}</b><span>${artNeedLine()} →</span></a>`:"")+(msgs?`<a class="aminfo" href="#/account/art" role="menuitem">${msgs} new ${msgs===1?"message":"messages"} about your custom art →</a>`:"")+(aUp?`<a class="aminfo" href="#/account/art" role="menuitem">${aUp} new ${aUp===1?"update":"updates"} on your custom art →</a>`:"")+(oUp?`<a class="aminfo" href="#/account/${N.ord?"orders":"returns"}" role="menuitem">${oUp} new ${oUp===1?"update":"updates"} on your orders →</a>`:"")}
function artNeedLine(){const L=ArtUnread.list||[];const t=L.filter(artNeedsMe).map(artNeedTxt).filter(Boolean);return t.length?[...new Set(t)].join(", "):"Open your requests"}
/* the account menu / button also shows new messages about custom requests */
{const f=acctBadge;acctBadge=function(){f();ArtUnread.check()}}

/* ===== Shipping addresses (My account → Shipping addresses): up to 10, one default; the seller sees them in the customer card ===== */
const Addr={list:null,
 async load(force){if(!sb||!user)return[];if(this.list&&!force)return this.list;const{data,error}=await sb.from("customer_addresses").select("*").order("is_default",{ascending:false}).order("created_at",{ascending:false});if(error)throw error;this.list=data||[];return this.list},
 line(a){return [a.address,a.address2,a.city,[a.state,a.zip].join(" ")].filter(Boolean).join(", ")},
 card(a){return `<div class="adrcard${a.is_default?" def":""}"><div><b>${esc(a.name)}</b>${a.is_default?' <span class="adrdef">Default</span>':""}<div>${esc(a.address)}${a.address2?", "+esc(a.address2):""}</div><div>${esc(a.city)}, ${esc(a.state)} ${esc(a.zip)}</div><div class="muted small">United States${a.phone?" · "+esc(a.phone):""}</div></div>
  <div class="adracts"><button type="button" class="btn sm" data-act="adredit" data-id="${a.id}">Edit</button>${a.is_default?"":`<button type="button" class="btn sm" data-act="adrdef" data-id="${a.id}">Set as default</button>`}<button type="button" class="linkbtn" data-act="adrdel" data-id="${a.id}">Remove</button></div></div>`},
 form(a){a=a||{};const p=profile||{},v=k=>esc(a[k]??(a.id?"":({name:p.full_name||(user.user_metadata&&user.user_metadata.full_name)||"",phone:p.phone||""})[k]||""));
  return `<form class="panel" data-form="acAddr" novalidate>${a.id?`<input type="hidden" name="id" value="${a.id}">`:""}<h2>${a.id?"Edit address":"Add a shipping address"}</h2><div class="form">
  ${(()=>{const[n1,n2]=splitName(a.name??(a.id?"":p.full_name||(user.user_metadata&&user.user_metadata.full_name)||""));return `<div><label>First name <span class="req">*</span></label><input class="field" name="first" autocomplete="given-name" maxlength="60" value="${esc(n1)}" placeholder="John" required></div><div><label>Last name <span class="req">*</span></label><input class="field" name="last" autocomplete="family-name" maxlength="60" value="${esc(n2)}" placeholder="Smith" required></div>`})()}
  <div class="full"><label>Street address (house number and street) <span class="req">*</span></label><input class="field" name="address" autocomplete="address-line1" maxlength="150" value="${v("address")}" placeholder="123 Main St" required><div class="ferr" data-for="address"></div></div>
  <div class="full"><label>Apartment, suite, unit, floor <span class="muted small">(optional)</span></label><input class="field" name="address2" autocomplete="address-line2" maxlength="60" value="${v("address2")}" placeholder="Apt 4B"></div>
  <div><label>City <span class="req">*</span></label><input class="field" name="city" autocomplete="address-level2" maxlength="100" value="${v("city")}" required></div>
  <div><label>State <span class="req">*</span></label><select class="field" name="state" autocomplete="address-level1" required><option value="">Select state</option>${US_STATES.map(([c,n])=>`<option value="${c}" ${a.state===c?"selected":""}>${n}</option>`).join("")}</select></div>
  <div><label>ZIP code <span class="req">*</span></label><input class="field" name="zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" value="${v("zip")}" placeholder="12345" required><div class="ferr" data-for="zip"></div></div>
  <div><label>Phone <span class="muted small">(for the carrier)</span></label><input class="field" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${v("phone")}" placeholder="(555) 123-4567"></div>
  <div><label>Country</label><input class="field" value="United States" disabled></div>
  ${a.is_default?"":`<label class="check full"><input type="checkbox" name="is_default" value="1" ${!a.id&&!(this.list||[]).length?"checked disabled":""}> Use as my default shipping address</label>`}</div>
  <div id="acMsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">${a.id?"Save address":"Add address"}</button><button type="button" class="btn" data-act="adrcancel">Cancel</button></div></form>`},
 async fill(edit){const box=$("#acMain");if(!box)return;let L;try{L=await this.load(true)}catch(e){box.innerHTML=`<div class="note">Couldn’t load your addresses. Please refresh the page.</div>`;return}if(!$("#acMain"))return;
  const ed=edit==="new"?{}:edit?L.find(a=>String(a.id)===String(edit)):null;
  box.innerHTML=`<h1 style="margin-top:0">Shipping addresses</h1><p class="muted" style="margin-top:-6px">Where we deliver your orders. Your default address is filled in at checkout — you can pick another one there.</p>
  ${ed?this.form(ed):`${L.length?`<div class="adrlist">${L.map(a=>this.card(a)).join("")}</div>`:`<div class="empty"><b>No saved addresses yet</b>Add one and we’ll fill it in for you at checkout.</div>`}${L.length<10?`<button type="button" class="btn primary" data-act="adradd" style="margin-top:14px">+ Add address</button>`:`<p class="help">You can save up to 10 addresses.</p>`}`}`;
  if(ed){const i=box.querySelector("input[name=name]");i&&(ed.id?null:i.value?box.querySelector("input[name=address]").focus():i.focus())}},
 async save(f){const fd=Object.fromEntries(new FormData(f));["first","last","address","address2","city","zip","phone"].forEach(k=>fd[k]=String(fd[k]||"").trim());fd.name=(fd.first+" "+fd.last).trim();
  const errs={};if(!fd.first)errs.first=1;if(!fd.last)errs.last=1;if(!/\d/.test(fd.address)||!/[A-Za-z]/.test(fd.address))errs.address="Enter the house number and street";if(!fd.city)errs.city=1;if(!/^[A-Z]{2}$/.test(fd.state||""))errs.state=1;if(!/^\d{5}(-\d{4})?$/.test(fd.zip))errs.zip="Enter a 5-digit ZIP code";
  const bad=Object.keys(errs);f.querySelectorAll(".field").forEach(i=>i.classList.toggle("bad",bad.includes(i.name)));f.querySelectorAll(".ferr").forEach(x=>{const m=errs[x.dataset.for];x.textContent=typeof m==="string"?m:""});
  if(bad.length){acMsg("Please fill in the highlighted fields.");const b=f.querySelector(".field.bad");b&&b.focus();return}
  const row={name:fd.name,address:fd.address,address2:fd.address2||null,city:fd.city,state:fd.state,zip:fd.zip,phone:fd.phone||null};if(fd.is_default||(!fd.id&&!(this.list||[]).length))row.is_default=true;
  const btn=f.querySelector("button.primary");btn.disabled=true;
  const{error}=fd.id?await sb.from("customer_addresses").update(row).eq("id",fd.id):await sb.from("customer_addresses").insert(row);btn.disabled=false;
  if(error)return acMsg(/TOO_MANY/.test(error.message)?"You can save up to 10 addresses.":"Couldn’t save the address. Please check it and try again.");
  toast(fd.id?"Address saved ✓":"Address added ✓");this.fill()},
 async setDefault(id){const{error}=await sb.from("customer_addresses").update({is_default:true}).eq("id",id);if(error)return toast("Couldn’t update the address");toast("Default address updated ✓");this.fill()},
 async remove(id){const a=(this.list||[]).find(x=>String(x.id)===String(id));if(!a||!confirm(`Remove this address?\n\n${this.line(a)}`))return;
  const{error}=await sb.from("customer_addresses").delete().eq("id",id);if(error)return toast("Couldn’t remove the address");toast("Address removed");this.fill()},
 /* checkout: the address fields filled from a saved address */
 toForm(f,a){if(!f||!a)return;const set=(k,v)=>{if(f[k])f[k].value=v||""};if(a.name&&f.first&&typeof splitName==="function"){const[n1,n2]=splitName(a.name);set("first",n1);set("last",n2)}set("address",a.address);set("address2",a.address2);set("city",a.city);set("state",a.state);set("zip",a.zip);if(a.phone&&f.phone&&!f.phone.value)f.phone.value=a.phone;
  f.state.dispatchEvent(new Event("change",{bubbles:true}));const sv=f.querySelector("[name=saveaddr]");if(sv){sv.checked=false;sv.closest("label").hidden=true}},
 same(a,fd){const n=s=>String(s||"").trim().toLowerCase();return n(a.address)===n(fd.address)&&n(a.address2)===n(fd.address2)&&n(a.city)===n(fd.city)&&a.state===fd.state&&n(a.zip)===n(fd.zip)},
 /* after checkout: save a new address to the account if the customer ticked the box */
 async saveFromCheckout(fd){if(!sb||!user||!fd.saveaddr)return;try{const L=await this.load(true);if(L.some(a=>this.same(a,fd))||L.length>=10)return;
  await sb.from("customer_addresses").insert({name:fd.name,address:fd.address,address2:fd.address2||null,city:fd.city,state:fd.state,zip:fd.zip,phone:fd.phone||null,...(L.length?{}:{is_default:true})});this.list=null}catch(e){}}};

/* ===== My account: menu and the sections Returns & refunds, Wishlist, Messages, Notifications ===== */
const AC_NAV=[ ["orders","My orders",'<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>'],
 ["returns","Returns & refunds",'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'],
 ["addresses","Shipping addresses",'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'],
 ["art","Custom art",'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>'],
 ["wishlist","Wishlist",'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>'],
 ["messages","Messages",'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 20 12z"/>'],
 ["notifications","Notifications",'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'],
 ["profile","Profile",'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.6 3.7-5.5 7-5.5s6.1 1.9 7 5.5"/>']];
const acHead=(h,sub)=>`<h1 style="margin-top:0">${h}</h1>${sub?`<p class="muted" style="margin-top:-6px">${sub}</p>`:""}`;
/* Returns & refunds: the customer's return requests (with status) and orders that were refunded */
async function fillReturns(){const box=$("#acMain");if(!box)return;if(NotifUnread.ret){NotifUnread.n-=NotifUnread.ret;NotifUnread.ret=0;NotifUnread.show();sb.rpc("notif_mark_read_by",{p_kind:"return"}).then(()=>{})}
 const[R,F]=await Promise.all([sb.from("return_requests").select("id,order_id,user_id,status,reason,free_return,created_at,seller_note,items,return_carrier,return_tracking,return_label,return_shipped_at,no_return").order("created_at",{ascending:false}).limit(100),
  sb.from("orders").select("id,order_no,created_at,total,payment_status,status").in("payment_status",["refunded","partially_refunded"]).order("created_at",{ascending:false}).limit(100)]);
 if(!$("#acMain"))return;if(R.error||F.error){box.innerHTML=`<div class="note">Couldn’t load your returns. Please refresh the page.</div>`;return}
 const L=R.data||[],ids=[...new Set(L.map(r=>r.order_id))],ON={};
 if(ids.length){const{data}=await sb.from("orders").select("id,order_no").in("id",ids);(data||[]).forEach(o=>ON[o.id]=o.order_no)}if(!$("#acMain"))return;
 const days=+((S.settings||{}).returnDays)||14,RF=F.data||[];
 box.innerHTML=acHead("Returns &amp; refunds",`You can return items within ${days} days of delivery. To start a return, open the order in <a class="textlink" href="#/account/orders?st=delivered">My orders</a> and choose “Return items”.`)+
 `<div class="panel"><h2>Return requests</h2>${L.length?L.map(r=>{const no=ON[r.order_id],n=(r.items||[]).reduce((s,i)=>s+(+i.qty||1),0);return `<div class="acrow acret"><div class="acrethd"><b class="acretno">${no?`Order # <a class="acordno" href="#/account/orders/${encodeURIComponent(no)}">${esc(no)}</a>`:"Order"}</b><span class="muted small acretmeta">Requested ${fmtDate(r.created_at)}${n?` · ${n} item${n===1?"":"s"}`:""}${r.reason?` · ${esc((typeof RET_REASONS!=="undefined"&&RET_REASONS[r.reason]||[r.reason])[0])}`:""}</span>${no?`<a class="btn sm" href="#/account/orders/${encodeURIComponent(no)}">View order</a>`:"<span></span>"}</div>${retStatus(r)}</div>`}).join(""):`<p class="muted" style="margin:0">You haven’t requested any returns.</p>`}</div>
 <div class="panel"><h2>Refunds</h2>${RF.length?RF.map(o=>`<div class="acrow acret"><div class="acrethd"><b class="acretno">Order # <a class="acordno" href="#/account/orders/${encodeURIComponent(o.order_no)}">${esc(o.order_no)}</a></b><span class="muted small acretmeta">Placed ${fmtDate(o.created_at)} · order total ${money(o.total)}</span><a class="btn sm" href="#/account/orders/${encodeURIComponent(o.order_no)}">View order</a></div><div class="small" style="margin-top:6px">${o.payment_status==="refunded"?"Refunded in full":"Partially refunded"} to your original payment method. Refunds can take 5–10 business days to appear.</div></div>`).join(""):`<p class="muted" style="margin:0">No refunds yet.</p>`}</div>`}
/* Wishlist inside the account */
function fillWish(){const box=$("#acMain");if(!box)return;const L=favs.map(prod).filter(p=>p&&p.active);
 box.innerHTML=acHead("Wishlist",L.length?`${L.length} saved item${L.length===1?"":"s"}. Tap the heart on any product to add or remove it.`:"")+(L.length?`<div class="grid acwish">${L.map(card).join("")}</div>`:`<div class="panel"><div class="empty" style="border:0;padding:30px 0"><b>${t("favEmpty")}</b>${t("favEmptyS")}<br><br><a class="btn primary" href="#/shop">${t("shopNow")} →</a></div></div>`)}
/* Messages: the customer's chat conversations; «Open» continues one in the chat window */
async function fillMsgs(){const box=$("#acMain");if(!box)return;
 const{data,error}=await sb.rpc("my_chats");if(!$("#acMain"))return;
 if(error){box.innerHTML=`<div class="note">Couldn’t load your messages. Please refresh the page.</div>`;return}
 const L=Array.isArray(data)?data:[];
 box.innerHTML=acHead("Messages","Your conversations with our team. We usually reply within one business day.")+
 `<div class="panel">${L.length?L.map(c=>`<div class="acrow"><div><b>${esc(c.topic||(c.order_no?"About order # "+c.order_no:"Conversation"))}</b>${c.replied?' <span class="acnewtag">New reply</span>':""}<span class="muted small"> · ${fmtDate(c.last_at||c.created_at)}${c.status==="closed"?" · closed":""}</span>${c.preview?`<div class="small acprev">${esc(c.preview)}</div>`:""}</div><button class="btn sm" data-acchat="${esc(c.key)}">Open</button></div>`).join(""):`<p class="muted" style="margin:0 0 4px">No messages yet.</p>`}
 <div style="margin-top:14px"><button class="btn primary" data-acchat="new">Start a new conversation</button> <a class="btn" href="#/contacts">Contact form</a></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-acchat]");if(!b||typeof Chat==="undefined")return;const k=b.dataset.acchat;
 if(k==="new"||k!==Chat.key){Chat.key=k==="new"?null:k;Chat.msgs=[];Chat.last=0;LS.set("chatKey",Chat.key);LS.set("chatMsgs",[]);Chat.badge&&Chat.badge()}
 if(!$("#chatBtn")&&Chat.init)Chat.init();if($("#chatPanel"))Chat.toggle(true)});
/* Notifications: order emails are always sent; offers by email (saved to the profile); chat sound on this device */
async function fillNotif(){const box=$("#acMain");if(!box)return;if(typeof ArtUnread!=="undefined"&&!ArtUnread.list){ArtUnread.at=0;await ArtUnread.check(true)}
 const{data}=await sb.from("profiles").select("marketing_opt_in").eq("id",user.id).maybeSingle();if(!$("#acMain"))return;
 const on=!!(data&&data.marketing_opt_in),snd=typeof Beep!=="undefined"&&Beep.on();
 /* 10 per page, newest first: #/account/notifications?page=N */
 const PG=10,qs=new URLSearchParams(location.hash.split("?")[1]||""),[N,U]=await Promise.all([sb.from("customer_notifications").select("id,kind,title,body,link,created_at,read_at",{count:"exact"}).order("created_at",{ascending:false}).range(0,0),sb.from("customer_notifications").select("id",{count:"exact",head:true}).is("read_at",null)]);if(!$("#acMain"))return;
 const total=N.count||0,pages=Math.max(1,Math.ceil(total/PG)),page=Math.min(pages,Math.max(1,parseInt(qs.get("page"))||1));
 const P=await sb.from("customer_notifications").select("id,kind,title,body,link,created_at,read_at").order("created_at",{ascending:false}).range((page-1)*PG,page*PG-1);if(!$("#acMain"))return;
 const L=P.data||[],un=U.count||0,nl=n=>"#/account/notifications"+(n>1?"?page="+n:"");
 const pager=pages>1?`<nav class="opager" aria-label="Notification pages">${page>1?`<a class="btn sm" href="${nl(page-1)}">← Previous</a>`:`<span class="btn sm" aria-disabled="true">← Previous</span>`}<span class="opnums">${Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=7||n===1||n===pages||Math.abs(n-page)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="muted">…</span>':"")+(n===page?`<b aria-current="page">${n}</b>`:`<a href="${nl(n)}">${n}</a>`)).join("")}</span>${page<pages?`<a class="btn sm" href="${nl(page+1)}">Next →</a>`:`<span class="btn sm" aria-disabled="true">Next →</span>`}</nav>`:"";
 const WA=(typeof ArtUnread!=="undefined"&&ArtUnread.list||[]).filter(artNeedsMe),{data:RA}=await sb.from("return_requests").select("id,order_id,created_at").eq("status","approved").is("return_shipped_at",null).eq("no_return",false).limit(20);if(!$("#acMain"))return;
 const RON={};if(RA&&RA.length){const{data:o}=await sb.from("orders").select("id,order_no").in("id",RA.map(r=>r.order_id));(o||[]).forEach(x=>RON[x.id]=x.order_no)}
 const wait=[...WA.map(r=>({t:(artNeedTxt(r)||"Open your request")+" — request "+r.no,s:r.kind==="weave"?"Handwoven piece":"Custom painting",h:"#/"+(r.kind==="weave"?"handwoven":"paintings")+"/request/"+encodeURIComponent(r.key)})),...(RA||[]).map(r=>({t:"Send your return — order "+(RON[r.order_id]||""),s:"Your return was approved. Ship the items, then add the tracking number or a photo of the label.",h:"#/account/returns"}))];
 box.innerHTML=acHead("Notifications","Updates about your orders, returns and custom art.")+(wait.length?`<div class="panel acwait"><h2>Waiting for you <span class="acbadge act">${wait.length}</span></h2>${wait.map(w=>`<a class="acnote unread act" href="${esc(w.h)}"><span class="acnic k-act" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg></span><span class="acntx"><b>${esc(w.t)}</b><span>${esc(w.s)}</span></span><span class="acgo">Open →</span></a>`).join("")}</div>`:"")+`<div class="panel acfeed"><div class="acfeedhead"><h2>Updates${un?` <span class="acbadge">${un}</span>`:""}</h2>${un?`<button type="button" class="linkbtn textlink" data-notall>Mark all as read</button>`:""}</div>
 ${L.length?L.map(x=>`<a class="acnote ${x.read_at?"":"unread"}" href="${esc(x.link||"#/account")}" data-notid="${x.id}"><span class="acnic k-${esc(x.kind)}" aria-hidden="true">${NOTIF_IC[x.kind]||NOTIF_IC.order}</span><span class="acntx"><b>${esc(x.title)}</b>${x.body?`<span>${esc(x.body)}</span>`:""}<small>${notifAgo(x.created_at)}</small></span>${x.read_at?"":`<i class="acndot" aria-label="Unread"></i>`}</a>`).join("")+pager+(total>PG?`<p class="muted small" style="margin:10px 0 0;text-align:center">${(page-1)*PG+1}–${Math.min(total,page*PG)} of ${total}</p>`:""):`<p class="muted" style="margin:0">No updates yet. We’ll let you know here when your order status changes or there’s news about your custom art.</p>`}</div>
 <form class="panel acnotif" data-form="acNotif"><h2 style="margin:0">Email preferences</h2>
 <label class="acsw"><input type="checkbox" checked disabled><span><b>Order and delivery updates</b><small>Order confirmation, shipping and tracking details by email to ${esc(user.email)}. These are always on so you never miss your order.</small></span></label>
 <label class="acsw"><input type="checkbox" name="promo" ${on?"checked":""}><span><b>Offers and new arrivals</b><small>Occasional emails about new collections and special offers. Unsubscribe any time.</small></span></label>
 <label class="acsw"><input type="checkbox" name="snd" ${snd?"checked":""}><span><b>Sound for chat replies</b><small>Play a soft sound when we reply in the chat (on this device).</small></span></label>
 <div><button class="btn primary">Save preferences</button></div></form>`;
 /* everything listed here is now seen: counters go away (the highlight stays on this visit) */
 if(un){NotifUnread.n=0;NotifUnread.ord=0;NotifUnread.ret=0;NotifUnread.art=0;NotifUnread.show();sb.rpc("notif_mark_read",{p_id:null}).then(()=>{})}}
async function saveNotif(f){const b=f.querySelector("button.primary");b.disabled=true;LS.set("sndOn",!!f.snd.checked);
 const on=!!f.promo.checked,{error}=await sb.from("profiles").upsert({id:user.id,marketing_opt_in:on,marketing_opt_at:on?new Date().toISOString():null});b.disabled=false;
 toast(error?"Couldn’t save. Please try again.":"Preferences saved ✓")}

/* Profile: US phone shown as +1 (555) 123-4567 while typing */
function fmtUsPhone(v){let d=String(v||"").replace(/\D/g,"");if(!d)return"";if(d.length===11&&d[0]==="1")d=d.slice(1);if(d.length>10)return String(v);
 return "+1 "+(d.length>3?`(${d.slice(0,3)}) `:"("+d)+(d.length>6?`${d.slice(3,6)}-${d.slice(6)}`:d.slice(3))}
document.addEventListener("input",e=>{const i=e.target;if(!i.matches||!i.matches("[data-usphone]"))return;const end=i.selectionStart===i.value.length;let d=i.value.replace(/^\s*\+1\s*/,"").replace(/\D/g,"");if(d.length===11&&d[0]==="1")d=d.slice(1);
 if(e.inputType&&e.inputType.startsWith("delete")&&!/\d$/.test(i.value))return;if(end)i.value=d.length?fmtUsPhone(d.slice(0,10)):""});
/* Profile: change email (Supabase sends a confirmation link to the new address); sign out on other devices */
document.addEventListener("click",async e=>{const t=e.target.closest&&e.target.closest("[data-acemail],[data-acothers]");if(!t)return;
 if(t.hasAttribute("data-acemail")){const f=$('[data-form="acEmail"]'),b=$("button[data-acemail][aria-expanded]");if(!f)return;f.hidden=!f.hidden;if(b)b.setAttribute("aria-expanded",String(!f.hidden));if(!f.hidden){f.querySelector(".emmsg").innerHTML="";f.email.focus()}else f.reset();return}
 if(!confirm("Sign out of your account on all other devices and browsers? You’ll stay signed in here."))return;t.disabled=true;
 const{error}=await sb.auth.signOut({scope:"others"});t.disabled=false;toast(error?"Couldn’t sign out other devices. Please try again.":"Signed out on other devices ✓")});
async function changeEmail(f){const em=String(f.email.value||"").trim().toLowerCase(),box=f.querySelector(".emmsg"),btn=f.querySelector("button.primary");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){box.innerHTML=`<div class="note">Please enter a valid email, e.g. name@example.com</div>`;f.email.focus();return}
 if(em===String(user.email||"").toLowerCase()){box.innerHTML=`<div class="note">That’s already your email.</div>`;return}
 btn.disabled=true;const{error}=await sb.auth.updateUser({email:em},{emailRedirectTo:SITE_URL+"#/account/profile"});btn.disabled=false;
 box.innerHTML=error?`<div class="note">${esc(authErr(error))}</div>`:`<div class="note ok">Check ${esc(em)} — we’ve sent a link to confirm your new email. Until then, keep using ${esc(user.email)}.</div>`}

/* ===== in-site notifications for customers: order status, returns, custom art (written by database triggers) ===== */
const NOTIF_IC={order:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
 refund:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
 return:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
 art:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.5"/></svg>'};
function notifAgo(t){const m=Math.round((Date.now()-Date.parse(t))/60000);if(m<1)return"Just now";if(m<60)return m+" min ago";const h=Math.round(m/60);if(h<24)return h+" h ago";const d=Math.round(h/24);return d<7?d+(d===1?" day ago":" days ago"):fmtDate(t)}
const NotifUnread={n:0,ord:0,ret:0,art:0,at:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.n=0;this.show();return}if(!force&&Date.now()-this.at<60000)return this.show();this.at=Date.now();
  try{const[{data,error},RW]=await Promise.all([sb.from("customer_notifications").select("kind").is("read_at",null).limit(300),sb.from("return_requests").select("id",{count:"exact",head:true}).eq("status","approved").is("return_shipped_at",null).eq("no_return",false)]);this.retWait=(RW&&RW.count)||0;if(!error){const L=data||[];this.n=L.length;this.ord=L.filter(x=>x.kind==="order"||x.kind==="refund").length;this.ret=L.filter(x=>x.kind==="return").length;this.art=L.filter(x=>x.kind==="art").length}}catch(e){}this.show()},
 show(){const put=(a,v)=>document.querySelectorAll(a).forEach(x=>{x.hidden=!v;x.textContent=v>99?"99+":v||""});{const need=(typeof ArtUnread!=="undefined"&&ArtUnread.need)||0,rw=this.retWait||0,t=this.n+need+rw;put("[data-notun]",t);document.querySelectorAll("[data-notun]").forEach(x=>x.classList.toggle("act",!!(need+rw)))}put("[data-ordun]",this.ord||0);put("[data-retun]",(this.ret||0)+(this.retWait||0));document.querySelectorAll("[data-retun]").forEach(x=>x.classList.toggle("act",!!this.retWait));if(typeof ArtUnread!=="undefined")ArtUnread.show(ArtUnread.n)}};
{const f=acctBadge;acctBadge=function(){f();NotifUnread.check()}}
setInterval(()=>{if(!document.hidden)NotifUnread.check()},90000);
document.addEventListener("click",async e=>{const a=e.target.closest&&e.target.closest("[data-notid],[data-notall]");if(!a||!sb)return;
 if(a.hasAttribute("data-notall")){a.disabled=true;await sb.rpc("notif_mark_read",{p_id:null});NotifUnread.n=0;NotifUnread.show();if(location.hash.startsWith("#/account/notifications"))fillNotif();return}
 if(a.classList.contains("unread")){a.classList.remove("unread");const d=a.querySelector(".acndot");d&&d.remove();NotifUnread.n=Math.max(0,NotifUnread.n-1);NotifUnread.show();sb.rpc("notif_mark_read",{p_id:+a.dataset.notid}).then(()=>{})}});

/* custom art requests where the customer has something to do: accept the price, pay the deposit, approve the photos, pay the balance, add an address */
function artNeedsMe(r){const P=+r.price||0,D=r.deposit!=null?+r.deposit:0;return r.status==="quoted"||(r.status==="accepted"&&!r.deposit_paid&&D>0)||(r.status==="finished"&&!r.approved)||(r.status==="finished"&&r.approved&&!r.paid&&P>D)||(r.has_address===false&&["quoted","accepted","painting","finished"].includes(r.status))}
function artNeedTxt(r){const P=+r.price||0,D=r.deposit!=null?+r.deposit:0;return r.status==="quoted"?"Review the quote":r.status==="accepted"&&!r.deposit_paid&&D>0?"Pay the deposit":r.status==="finished"&&!r.approved?"Approve the photos":r.status==="finished"&&r.approved&&!r.paid&&P>D?"Pay the balance":""}
{const f=acctBadge;acctBadge=function(){f();if(typeof ArtUnread!=="undefined")ArtUnread.show(ArtUnread.n)}}
