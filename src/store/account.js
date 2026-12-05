/* ===== My account (signed-in customer): account router and Profile =====
   Sign-in / registration screens are in auth.js; orders, invoices, returns and cancellation in orders.js. */
function viewAccount(parts){
 const sub=parts[1]||"";
 const a=viewAuth(sub);if(a)return a;
 if(sub==="invoice"){setTimeout(()=>fillInvoice(parts[2]),0);return `<div class="shell section invpage"><div id="invBox"><p class="muted">Loading invoice…</p></div></div>`}
 const el=`<div class="shell section"><div class="acct"><div class="acctside"><div class="authicon">${ICON.user}</div><b id="acName">${esc((user.user_metadata&&user.user_metadata.full_name)||"")}</b><span class="muted small">${esc(user.email)}</span>
  <nav><a href="#/account" class="${sub===""?"on":""}">Profile</a><a href="#/account/orders" class="${sub==="orders"?"on":""}">My orders</a><a href="#/account/addresses" class="${sub==="addresses"?"on":""}">Shipping addresses</a><a href="#/account/art" class="${sub==="art"?"on":""}">Custom art<span class="acdot" data-artun hidden></span></a><a href="#/favorites">Wishlist</a></nav><button class="btn block" data-act="signout">Sign out</button></div>
  <div id="acMain"><p class="muted">Loading…</p></div></div></div>`;
 setTimeout(()=>{sub==="orders"?fillOrders():sub==="art"?fillMyArt():sub==="addresses"?Addr.fill():fillProfile();ArtUnread.check(true)},0);
 return el}
/* signed in with email + password (not only Google / Facebook) */
function hasPw(){const u=user||{};return (u.identities||[]).some(i=>i.provider==="email")||((u.app_metadata||{}).providers||[]).includes("email")}
const pwf=(k,l,ac,full)=>`<div class="${full?"full":""}"><label>${l}</label><div class="pw"><input class="field" name="${k}" type="password" autocomplete="${ac}" maxlength="72" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>`;
async function fillProfile(){const box=$("#acMain");if(!box)return;const p=await loadProfile()||{};
 const f=(k,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label><input class="field" name="${k}" value="${esc(p[k]||"")}" autocomplete="${o.ac||"off"}" maxlength="${o.max||100}" ${o.type?`type="${o.type}"`:""}${o.ph?` placeholder="${o.ph}"`:""}></div>`;
 box.innerHTML=`<form class="panel" data-form="acProfile"><h2>Profile</h2><div class="form">${f("full_name","Full name",{full:true,ac:"name",max:120})}${f("phone","Phone",{ac:"tel",type:"tel",max:40})}<div><label>Email</label><input class="field" value="${esc(user.email)}" disabled></div>
</div>
  <p class="help">Where should we deliver? Add and manage your addresses in <a class="textlink" href="#/account/addresses">Shipping addresses</a> — we’ll fill them in for you at checkout.</p><div id="acMsg"></div><button class="btn primary" style="margin-top:8px">Save changes</button></form>${hasPw()?`<div class="panel pwpanel"><div class="pwhead"><div><h2>Password</h2><span class="muted pwdots" aria-hidden="true">••••••••</span></div><button type="button" class="btn sm" data-act="pwopen" aria-expanded="false" aria-controls="pwForm">Change password</button></div>
  <form data-form="acPassword" id="pwForm" novalidate hidden><div class="form">
  ${pwf("current","Current password","current-password",true)}${pwf("password","New password","new-password")}${pwf("password2","Repeat new password","new-password")}</div>
  <p class="help">At least 8 characters. <a class="textlink" href="#/account/forgot">Forgot your current password?</a></p><div class="pwmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary">Update password</button><button type="button" class="btn" data-act="pwopen">Cancel</button></div></form></div>`:""}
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
  const chk=await sb.auth.signInWithPassword({email:user.email,password:fd.current});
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
 if(k==="acOrdSearch"){location.hash=ordLink({s:f.s.value.trim().slice(0,80),page:""});return}
 if(k==="acPeriod"){const per=f.period.value;if(per==="custom"){if(!f.from.value&&!f.to.value){f.from.focus();return}if(f.from.value&&f.to.value&&f.from.value>f.to.value){const x=f.from.value;f.from.value=f.to.value;f.to.value=x}location.hash=ordLink({period:"custom",from:f.from.value,to:f.to.value,page:""});return}location.hash=ordLink({period:per,page:"",from:"",to:""});return}
 if(k==="acPassword")return changePassword(f);
 if(k==="acAddr")return Addr.save(f);
 if(k!=="acProfile")return authSubmit(k,f);
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");const busy=b=>{btn.disabled=b};
 try{
 if(k==="acProfile"){busy(true);const row={id:user.id};["full_name","phone"].forEach(x=>row[x]=String(fd[x]||"").trim()||null);
  const{data,error}=await sb.from("profiles").upsert(row).select().maybeSingle();busy(false);if(error)return acMsg(esc(authErr(error)));profile=data;
  if(row.full_name)sb.auth.updateUser({data:{full_name:row.full_name}}).catch(()=>{});const n=$("#acName");if(n)n.textContent=row.full_name||"";acMsg("Saved ✓",true);return}
 }catch(e){busy(false);acMsg(esc(authErr(e)))}}
/* My orders: choosing a period applies at once (custom dates — after «Show») */
document.addEventListener("change",e=>{const t=e.target;if(!t.matches||!t.matches('[data-form="acPeriod"] [name=period]'))return;const c=t.form.querySelector(".ocustom");
 if(t.value==="custom"){c.hidden=false;t.form.from.focus();return}c.hidden=true;t.form.requestSubmit()});

/* ===== Custom art requests in the account (paintings, weaving): status, price, new messages from the shop ===== */
const MA_ST={new:"Request",quoted:"Quote ready",accepted:"Deposit due",painting:"In progress",finished:"Photos ready",shipped:"Shipped",delivered:"Delivered",declined:"Declined",closed:"Closed",cancelled:"Cancelled"};
async function fillMyArt(){const box=$("#acMain");if(!box)return;
 const{data,error}=await sb.rpc("my_art_requests");if(!$("#acMain"))return;if(error){box.innerHTML=`<div class="note">Couldn’t load your requests. Please refresh the page.</div>`;return}
 const L=Array.isArray(data)?data:[],on=["paint","weave"].filter(k=>artCfg(k).on===true);
 const ic='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.5"/></svg>';
 box.innerHTML=`<h1 style="margin-top:0">Custom art</h1><p class="muted" style="margin-top:-6px">Your requests for paintings and handwoven pieces. Open one to see the quote, progress photos and messages.</p>
 ${L.length?`<div class="panel myart">${L.map(r=>{const V=r.kind==="weave",st=r.status==="accepted"&&r.deposit_paid?"In progress":MA_ST[r.status]||r.status;return `<a class="marow" href="#/${V?"handwoven":"paintings"}/request/${esc(r.key)}"><span class="maic">${ic}</span><span><span class="maname">${esc(r.no)}${r.item?" · "+esc(r.item):V?"":" · Painting"}</span><span class="mast ${esc(r.status)}">${esc(st)}</span>${+r.unread?`<span class="manew">${+r.unread} new ${+r.unread===1?"message":"messages"}</span>`:""}${r.has_address===false&&["quoted","accepted","painting","finished"].includes(r.status)?`<span class="manew">Add a delivery address</span>`:""}<div class="mameta">${r.w&&r.h?artSz(r.w,r.h,V)+" · ":""}${r.price!=null?money(+r.price)+" · ":""}${(()=>{const P=+r.price,D=r.deposit!=null?+r.deposit:null;if(r.price==null||D==null||["declined","closed"].includes(r.status))return"";if(r.paid)return"paid in full · ";if(r.deposit_paid)return D>=P?"paid · ":r.approved?`balance ${money(P-D)} due · `:"deposit paid · ";return r.status==="new"||r.status==="quoted"?`deposit ${money(D)} · `:`deposit ${money(D)} due · `})()}${r.carrier?esc(r.carrier)+(r.tracking?" "+esc(r.tracking):""):r.ready?"ready by "+fmtDay(r.ready):"requested "+fmtDate(r.created_at)}${+r.updates?` · ${+r.updates} progress ${+r.updates===1?"update":"updates"}`:""}</div></span><span class="btn sm">Open</span></a>`}).join("")}</div>`
 :`<div class="empty"><b>No custom requests yet</b>${on.length?`Want something one of a kind?<br><br>${on.map(k=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Handwoven pieces":"Custom paintings"}</a>`).join(" ")}`:""}</div>`}`}
/* a dot on the account button when the shop has written about a custom request */
const ArtUnread={at:0,n:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.show(0);return}if(!force&&Date.now()-this.at<120000)return this.show(this.n);this.at=Date.now();
  try{const{data}=await sb.rpc("my_art_requests");this.n=(Array.isArray(data)?data:[]).reduce((a,r)=>a+(+r.unread||0),0)}catch(e){}this.show(this.n)},
 show(n){document.querySelectorAll("[data-artun]").forEach(x=>{x.hidden=!n;x.textContent=n||""});const b=$("#acctBtn");if(b){let d=b.querySelector(".acnew");if(n&&!d){d=document.createElement("span");d.className="acnew";d.setAttribute("aria-hidden","true");b.appendChild(d)}if(!n&&d)d.remove();b.title=n?`${n} new ${n===1?"message":"messages"} about your custom art`:""}}};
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
  <div class="full"><label>Full name <span class="req">*</span></label><input class="field" name="name" autocomplete="name" maxlength="120" value="${v("name")}" required></div>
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
 async save(f){const fd=Object.fromEntries(new FormData(f));["name","address","address2","city","zip","phone"].forEach(k=>fd[k]=String(fd[k]||"").trim());
  const errs={};if(!fd.name)errs.name=1;if(!/\d/.test(fd.address)||!/[A-Za-z]/.test(fd.address))errs.address="Enter the house number and street";if(!fd.city)errs.city=1;if(!/^[A-Z]{2}$/.test(fd.state||""))errs.state=1;if(!/^\d{5}(-\d{4})?$/.test(fd.zip))errs.zip="Enter a 5-digit ZIP code";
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
