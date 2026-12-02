/* ===== My account (signed-in customer): account router and Profile =====
   Sign-in / registration screens are in auth.js; orders, invoices, returns and cancellation in orders.js. */
function viewAccount(parts){
 const sub=parts[1]||"";
 const a=viewAuth(sub);if(a)return a;
 if(sub==="invoice"){setTimeout(()=>fillInvoice(parts[2]),0);return `<div class="shell section invpage"><div id="invBox"><p class="muted">Loading invoice…</p></div></div>`}
 const el=`<div class="shell section"><div class="acct"><div class="acctside"><div class="authicon">${ICON.user}</div><b id="acName">${esc((user.user_metadata&&user.user_metadata.full_name)||"")}</b><span class="muted small">${esc(user.email)}</span>
  <nav><a href="#/account" class="${sub===""?"on":""}">Profile</a><a href="#/account/orders" class="${sub==="orders"?"on":""}">My orders</a><a href="#/account/art" class="${sub==="art"?"on":""}">Custom art<span class="acdot" data-artun hidden></span></a><a href="#/favorites">Wishlist</a></nav><button class="btn block" data-act="signout">Sign out</button></div>
  <div id="acMain"><p class="muted">Loading…</p></div></div></div>`;
 setTimeout(()=>{sub==="orders"?fillOrders():sub==="art"?fillMyArt():fillProfile();ArtUnread.check(true)},0);
 return el}
/* signed in with email + password (not only Google / Facebook) */
function hasPw(){const u=user||{};return (u.identities||[]).some(i=>i.provider==="email")||((u.app_metadata||{}).providers||[]).includes("email")}
const pwf=(k,l,ac,full)=>`<div class="${full?"full":""}"><label>${l}</label><div class="pw"><input class="field" name="${k}" type="password" autocomplete="${ac}" maxlength="72" required><button type="button" class="pwtoggle" data-act="pw">Show</button></div></div>`;
async function fillProfile(){const box=$("#acMain");if(!box)return;const p=await loadProfile()||{};
 const f=(k,l,o={})=>`<div class="${o.full?"full":""}"><label>${l}</label><input class="field" name="${k}" value="${esc(p[k]||"")}" autocomplete="${o.ac||"off"}" maxlength="${o.max||100}" ${o.type?`type="${o.type}"`:""}${o.ph?` placeholder="${o.ph}"`:""}></div>`;
 box.innerHTML=`<form class="panel" data-form="acProfile"><h2>Profile</h2><div class="form">${f("full_name","Full name",{full:true,ac:"name",max:120})}${f("phone","Phone",{ac:"tel",type:"tel",max:40})}<div><label>Email</label><input class="field" value="${esc(user.email)}" disabled></div>
  ${f("address_line","Street address",{full:true,ac:"address-line1",max:200,ph:"123 Main St"})}${f("address_line2","Apartment, suite, unit, floor <span class=\"muted small\">(optional)</span>",{full:true,ac:"address-line2",max:60,ph:"Apt 4B"})}${f("city","City",{ac:"address-level2"})}${f("state","State",{ac:"address-level1",max:60})}${f("zip","ZIP code",{ac:"postal-code",max:20})}</div>
  <p class="help">We’ll fill these in for you at checkout.</p><div id="acMsg"></div><button class="btn primary" style="margin-top:8px">Save changes</button></form>${hasPw()?`<div class="panel pwpanel"><div class="pwhead"><div><h2>Password</h2><span class="muted pwdots" aria-hidden="true">••••••••</span></div><button type="button" class="btn sm" data-act="pwopen" aria-expanded="false" aria-controls="pwForm">Change password</button></div>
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
 if(k==="acPeriod"){const per=f.period.value;if(per==="custom"){if(!f.from.value&&!f.to.value){f.from.focus();return}if(f.from.value&&f.to.value&&f.from.value>f.to.value){const x=f.from.value;f.from.value=f.to.value;f.to.value=x}location.hash=ordLink({period:"custom",from:f.from.value,to:f.to.value,page:""});return}location.hash=ordLink({period:per,page:"",from:"",to:""});return}
 if(k==="acPassword")return changePassword(f);
 if(k!=="acProfile")return authSubmit(k,f);
 const fd=Object.fromEntries(new FormData(f)),btn=f.querySelector("button.primary");const busy=b=>{btn.disabled=b};
 try{
 if(k==="acProfile"){busy(true);const row={id:user.id};["full_name","phone","address_line","address_line2","city","state","zip"].forEach(x=>row[x]=String(fd[x]||"").trim()||null);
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
 ${L.length?`<div class="panel myart">${L.map(r=>{const V=r.kind==="weave",st=r.status==="accepted"&&r.deposit_paid?"In progress":MA_ST[r.status]||r.status;return `<a class="marow" href="#/${V?"handwoven":"paintings"}/request/${esc(r.key)}"><span class="maic">${ic}</span><span><span class="maname">${esc(r.no)}${r.item?" · "+esc(r.item):V?"":" · Painting"}</span><span class="mast ${esc(r.status)}">${esc(st)}</span>${+r.unread?`<span class="manew">${+r.unread} new ${+r.unread===1?"message":"messages"}</span>`:""}<div class="mameta">${r.w&&r.h?artSz(r.w,r.h,V)+" · ":""}${r.price!=null?money(+r.price)+" · ":""}${(()=>{const P=+r.price,D=r.deposit!=null?+r.deposit:null;if(r.price==null||D==null||["declined","closed"].includes(r.status))return"";if(r.paid)return"paid in full · ";if(r.deposit_paid)return D>=P?"paid · ":r.approved?`balance ${money(P-D)} due · `:"deposit paid · ";return r.status==="new"||r.status==="quoted"?`deposit ${money(D)} · `:`deposit ${money(D)} due · `})()}${r.carrier?esc(r.carrier)+(r.tracking?" "+esc(r.tracking):""):r.ready?"ready by "+fmtDay(r.ready):"requested "+fmtDate(r.created_at)}${+r.updates?` · ${+r.updates} progress ${+r.updates===1?"update":"updates"}`:""}</div></span><span class="btn sm">Open</span></a>`}).join("")}</div>`
 :`<div class="empty"><b>No custom requests yet</b>${on.length?`Want something one of a kind?<br><br>${on.map(k=>`<a class="btn" href="#/${ART_K[k].path}">${k==="weave"?"Handwoven pieces":"Custom paintings"}</a>`).join(" ")}`:""}</div>`}`}
/* a dot on the account button when the shop has written about a custom request */
const ArtUnread={at:0,n:0,async check(force){if(!sb||typeof user==="undefined"||!user){this.show(0);return}if(!force&&Date.now()-this.at<120000)return this.show(this.n);this.at=Date.now();
  try{const{data}=await sb.rpc("my_art_requests");this.n=(Array.isArray(data)?data:[]).reduce((a,r)=>a+(+r.unread||0),0)}catch(e){}this.show(this.n)},
 show(n){document.querySelectorAll("[data-artun]").forEach(x=>{x.hidden=!n;x.textContent=n||""});const b=$("#acctBtn");if(b){let d=b.querySelector(".acnew");if(n&&!d){d=document.createElement("span");d.className="acnew";d.setAttribute("aria-hidden","true");b.appendChild(d)}if(!n&&d)d.remove();b.title=n?`${n} new ${n===1?"message":"messages"} about your custom art`:""}}};
/* the account menu / button also shows new messages about custom requests */
{const f=acctBadge;acctBadge=function(){f();ArtUnread.check()}}
