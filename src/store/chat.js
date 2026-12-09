/* ===== live chat widget (storefront) =====
   The visitor gets a secret random key (kept in this browser). Messages go through the database
   functions chat_send / chat_fetch, so nobody can read another visitor's conversation. */
const Chat={key:null,msgs:[],last:0,seen:0,isOpen:false,timer:null,busy:false,pend:[],urls:{},
 icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4.5"/></svg>',
 init(){
  if(!sb||$("#chatBtn"))return;
  this.key=LS.get("chatKey",null);this.msgs=LS.get("chatMsgs",[]);this.last=this.msgs.reduce((m,x)=>Math.max(m,x.id||0),0);this.seen=LS.get("chatSeen",0);
  const b=document.createElement("button");b.id="chatBtn";b.className="chatbtn";b.type="button";b.setAttribute("aria-label","Chat with us");b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","chatPanel");
  b.innerHTML=this.icon+'<span class="chatlbl">Chat</span><span class="chatdot" id="chatDot" hidden></span>';b.addEventListener("click",()=>this.toggle());document.body.appendChild(b);
  const p=document.createElement("section");p.id="chatPanel";p.className="chatpanel";p.setAttribute("role","dialog");p.setAttribute("aria-label","Chat");p.hidden=true;document.body.appendChild(p);this.applyBig();
  {const fit=()=>this.fitVV();const V=window.visualViewport;if(V){V.addEventListener("resize",fit);V.addEventListener("scroll",fit)}addEventListener("resize",fit)}
  p.addEventListener("submit",e=>{e.preventDefault();e.stopPropagation();this.send(e.target)});
  p.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.name==="body"&&!e.isComposing){e.preventDefault();e.target.form.requestSubmit()}if(e.key==="Escape")this.toggle(false)});
  p.addEventListener("click",e=>{if(e.target.closest("[data-chatclose]"))this.toggle(false);if(e.target.closest("[data-chatbig]")){LS.set("chatBig",!this.big());this.applyBig();this.render&&0;const b=e.target.closest("[data-chatbig]");const on=this.big();b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Make chat smaller":"Make chat bigger");b.title=on?"Make smaller":"Make bigger";b.innerHTML=on?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';const L=$("#chatList");if(L)L.scrollTop=L.scrollHeight}const sn=e.target.closest("[data-chatsnd]");if(sn){LS.set("sndOn",!Beep.on());sn.outerHTML=this.soundBtn();const b=p.querySelector("[data-chatsnd]");b&&b.focus();if(Beep.on())Beep.play("msg");return}const rm=e.target.closest("[data-chatrm]");if(rm){const x=this.pend.splice(+rm.dataset.chatrm,1)[0];if(x&&x.thumb)URL.revokeObjectURL(x.thumb);this.drawPend()}});
  p.addEventListener("click",e=>{const bar=$("#chatEndBar");if(e.target.closest("[data-chatend]")&&bar){bar.hidden=false;const b=bar.querySelector("[data-chatendok]");b&&b.focus()}
   if(e.target.closest("[data-chatendno]")&&bar)bar.hidden=true;if(e.target.closest("[data-chatendok]"))this.end()});
  p.addEventListener("change",e=>{if(e.target.matches("[data-chatfile]"))this.pick(e.target)});
  p.addEventListener("paste",e=>{const fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(fs.length){e.preventDefault();this.pick({files:fs,set value(v){}})}});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&this.key)this.poll()});
  this.badge();if(this.key)this.poll()},
 toggle(v){this.isOpen=v===undefined?!this.isOpen:v;const p=$("#chatPanel"),b=$("#chatBtn");p.hidden=!this.isOpen;b.classList.toggle("on",this.isOpen);b.setAttribute("aria-expanded",String(this.isOpen));this.fitVV();
  if(this.isOpen){this.render();this.markSeen();if(this.key)this.poll();setTimeout(()=>{const t=p.querySelector("textarea, input");t&&t.focus({preventScroll:true})},50)}else{b.focus({preventScroll:true});this.schedule()}},
 signed:()=>typeof user!=="undefined"&&!!user,
 /* sound of the shop's replies: signed-in customers — every message; guests — only while the chat is closed or the tab is hidden */
 ring(n){const k=n.filter(m=>m.sender==="seller").length;if(!k)return;if(this.signed()||!this.isOpen||document.hidden){const id=Math.max(...n.map(m=>m.id||0));if(id>LS.get("chatRang",0)){LS.set("chatRang",id);Beep.play("msg")}}if(document.hidden)TabCount.add(k)},
 soundBtn(){const on=Beep.on();return `<button type="button" class="iconbtn" data-chatsnd aria-pressed="${on}" title="${on?"Sound on":"Sound off"}" aria-label="${on?"Turn sound off":"Turn sound on"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${on?'<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="m17 9.5 5 5M22 9.5l-5 5"/>'}</svg></button>`},
 schedule(){clearTimeout(this.timer);if(!this.key)return;this.timer=setTimeout(()=>this.poll(),document.hidden?(this.signed()?45000:120000):this.isOpen?4000:this.signed()?20000:40000)},
 async poll(){clearTimeout(this.timer);if(!this.key||!sb)return;
  try{const{data,error}=await sb.rpc("chat_fetch",{p_key:this.key,p_after:this.last});
   if(!error&&data){const n=(data.messages||[]).filter(m=>!this.msgs.some(x=>x.id===m.id));
    if(data.status==="none"&&!n.length&&this.msgs.length){/* conversation was deleted by the shop */this.key=null;this.msgs=[];this.last=0;LS.set("chatKey",null);LS.set("chatMsgs",[]);if(this.isOpen)this.render();this.badge();return}
    if(n.length){this.msgs=this.msgs.concat(n).slice(-150);this.last=this.msgs.reduce((m,x)=>Math.max(m,x.id||0),0);LS.set("chatMsgs",this.msgs);if(this.isOpen){this.drawList();this.markSeen()}this.badge();this.ring(n)}}}catch(e){}
  this.schedule()},
 /* «End chat»: the shop keeps the conversation (closed); this device forgets it, the next message opens a new one */
 async end(){const k=this.key,b=$("[data-chatendok]");if(b)b.disabled=true;
  if(k&&sb){try{await sb.rpc("chat_end",{p_key:k})}catch(e){}}
  clearTimeout(this.timer);this.key=null;this.msgs=[];this.last=0;this.seen=0;this.pend=[];this.urls={};this.ended=true;
  ["chatKey","chatMsgs","chatSeen","chatRang"].forEach(x=>LS.set(x,x==="chatMsgs"?[]:null));
  this.badge();this.render();toast("Chat ended")},
 markSeen(){const s=this.msgs.filter(m=>m.sender==="seller").reduce((m,x)=>Math.max(m,x.id),0);if(s>this.seen){this.seen=s;LS.set("chatSeen",s)}this.badge()},
 badge(){const n=this.msgs.filter(m=>m.sender==="seller"&&m.id>this.seen).length,d=$("#chatDot");if(d){d.hidden=!n||this.isOpen;d.textContent=n||""}},
 time(at){const d=new Date(at);return isNaN(d)?"":d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})},
 bubbles(){return this.msgs.map(m=>`<div class="cmsg ${m.sender==="seller"?"them":"me"}">${String(m.body||"").trim()?`<div class="cb">${esc(m.body)}</div>`:""}${chatFilesHtml(m.files,this.urls)}<small>${m.sender==="seller"?esc(S.settings.name)+" · ":""}${this.time(m.at)}</small></div>`).join("")},
 drawList(){const L=$("#chatList");if(!L)return;L.innerHTML=(this.ended&&!this.msgs.length?`<p class="cnote">Chat ended — thanks for reaching out! Send a message anytime to start a new chat.</p>`:"")+this.welcome()+this.bubbles()+(this.msgs.length&&!this.msgs.some(m=>m.sender==="seller")?`<p class="cnote">Thanks! We’ll reply right here${this.email()?" — and by email if you’ve left the site":""}.</p>`:"");L.scrollTop=L.scrollHeight;this.loadUrls()},
 async loadUrls(){const need=[...new Set(this.msgs.flatMap(m=>(m.files||[]).map(f=>f.path)))].filter(p=>!this.urls[p]);if(!need.length||!this.key)return;
  try{const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"read",key:this.key,paths:need})});const d=await r.json();
   if(d&&d.urls&&Object.keys(d.urls).length){Object.assign(this.urls,d.urls);const L=$("#chatList");if(L){const at=L.scrollHeight-L.scrollTop-L.clientHeight<40;L.innerHTML=this.welcome()+this.bubbles()+(this.msgs.length&&!this.msgs.some(m=>m.sender==="seller")?`<p class="cnote">Thanks! We’ll reply right here${this.email()?" — and by email if you’ve left the site":""}.</p>`:"");if(at)L.scrollTop=L.scrollHeight;L.querySelectorAll("img").forEach(i=>i.addEventListener("load",()=>{if(at)L.scrollTop=L.scrollHeight},{once:true}))}}}catch(e){}},
 pendHtml(){return this.pend.length?this.pend.map((x,i)=>`<span class="cpend">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:"📄"}<span>${esc(x.file.name)}</span><button type="button" data-chatrm="${i}" aria-label="Remove ${esc(x.file.name)}">×</button></span>`).join(""):""},
 drawPend(){const b=$("#chatPend");if(b){b.innerHTML=this.pendHtml();b.hidden=!this.pend.length}},
 pick(input){const err=$("#chatErr"),c=chatPickCheck(input.files,this.pend.length);input.value="";
  c.ok.forEach(f=>this.pend.push({file:f,thumb:/^image\/(jpeg|png|webp|gif)$/.test(f.type)?URL.createObjectURL(f):""}));
  err.textContent=c.bad.length?"Can’t attach: "+c.bad.join("; "):c.over?"Up to "+CHAT_FILES+" files per message.":"";this.drawPend()},
 async upload(x){const{blob,type}=await shrinkImage(x.file);if(blob.size>CHAT_MAX)throw new Error("TOO_BIG");
  const r=await fetch(SB_URL+"/functions/v1/chat-files",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({action:"upload",key:this.key,type,size:blob.size})});const d=await r.json();
  if(!r.ok||!d.path)throw new Error(d.error||"UPLOAD");const{error}=await sb.storage.from("chat-media").uploadToSignedUrl(d.path,d.token,blob,{contentType:type});if(error)throw error;
  return{path:d.path,name:x.file.name.replace(/\.(heic|heif)$/i,type==="image/jpeg"?".jpg":"$&").slice(0,120),type,size:blob.size}},
 /* bigger chat window (remembered on this device) */
 /* phones: keep the panel exactly inside the visible area above the keyboard (iOS Safari doesn't shrink 100dvh) */
 fitVV(){const p=$("#chatPanel");if(!p)return;const mob=innerWidth<=600&&this.isOpen,V=window.visualViewport;document.documentElement.classList.toggle("chatlock",mob);
  if(mob&&V){p.style.height=Math.round(V.height)+"px";p.style.top=Math.round(V.offsetTop)+"px";p.style.bottom="auto";}else{p.style.height=p.style.top=p.style.bottom=""}},
 big(){return !!LS.get("chatBig",false)},applyBig(){const p=$("#chatPanel");if(p)p.classList.toggle("big",this.big())},
 email(){const me=this.me();return me?me.email:LS.get("chatEmail","")},
 /* signed-in customer: name and email come from the account — no need to type them */
 me(){if(typeof user==="undefined"||!user||!user.email)return null;const m=user.user_metadata||{};return{email:user.email,name:String((typeof profile!=="undefined"&&profile&&profile.full_name)||m.full_name||m.name||"").trim().slice(0,80)}},
 welcome(){return `<div class="cmsg them"><div class="cb">Hi there! Questions about a product, shipping or your order? Send us a message and we’ll get back to you.</div></div>`},
 render(){const p=$("#chatPanel");if(!p)return;const st=S.settings,first=!this.msgs.length,logo=($(".brand img")||{}).src||"";
  const nm=LS.get("chatName","")||(typeof profile!=="undefined"&&profile&&profile.full_name)||"",em=this.email()||(typeof user!=="undefined"&&user&&user.email)||"";
  p.innerHTML=`<header class="chead">${logo?`<img src="${esc(logo)}" alt="">`:""}<div><b>${esc(st.name)}</b><small>${st.hours?"We reply "+esc(st.hours):"We usually reply within a few hours"}</small></div>${this.key&&this.msgs.length?`<button type="button" class="cend" data-chatend title="End this conversation">End chat</button>`:""}${this.soundBtn()}<button type="button" class="iconbtn cbig" data-chatbig aria-pressed="${this.big()}" aria-label="${this.big()?"Make chat smaller":"Make chat bigger"}" title="${this.big()?"Make smaller":"Make bigger"}">${this.big()?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'}</button><button type="button" class="iconbtn" data-chatclose aria-label="Close chat">${X}</button></header><div class="cendbar" id="chatEndBar" role="alertdialog" aria-label="End chat" hidden><p><b>End this chat?</b> The conversation will be cleared from this device${this.me()?" (you can still find it in My account → Messages)":""}. Your next message starts a new chat.</p><div><button type="button" class="btn primary sm" data-chatendok>End chat</button><button type="button" class="btn sm" data-chatendno>Cancel</button></div></div>
  <div class="clist" id="chatList" aria-live="polite"></div>
  <form class="cform" novalidate>${first&&!this.me()?`<div class="cfields"><input class="field" name="name" maxlength="80" placeholder="Your name" autocomplete="name" value="${esc(nm)}"><input class="field" name="email" type="email" maxlength="200" placeholder="Email (so we can reply if you leave)" autocomplete="email" value="${esc(em)}"></div>`:""}
  <div class="cpends" id="chatPend" ${this.pend.length?"":"hidden"}>${this.pendHtml()}</div><div class="crow"><label class="cattach" title="Attach photos or PDF"><input type="file" accept="image/*,application/pdf" multiple hidden data-chatfile><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/></svg><span class="sr-only">Attach photos</span></label><textarea class="field" name="body" rows="1" maxlength="2000" placeholder="Type your message…" aria-label="Message"></textarea><button class="btn primary" aria-label="Send">Send</button></div><div class="cerr" id="chatErr"></div></form>`;
  this.drawList()},
 async send(f){if(this.busy)return;const fd=Object.fromEntries(new FormData(f)),body=String(fd.body||"").trim(),err=$("#chatErr");err.textContent="";
  if(!body&&!this.pend.length)return;const me=this.me(),email=me?me.email:String(fd.email||"").trim(),name=me?me.name:String(fd.name||"").trim();
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent="Please check your email address.";return}
  this.ended=false;
  if(!this.key){this.key=(crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)));LS.set("chatKey",this.key)}
  this.busy=true;const btn=f.querySelector("button.primary");btn.disabled=true;let files=[];
  if(this.pend.length){btn.textContent="Uploading…";try{for(const x of this.pend)files.push(await this.upload(x))}catch(e){this.busy=false;btn.disabled=false;btn.textContent="Send";err.textContent=/TOO_MANY/.test(e.message)?"Too many files — please wait a few minutes.":/TOO_BIG/.test(e.message)?"A file is too large (max 10 MB).":/BAD_TYPE/.test(e.message)?"Only photos or PDF can be attached.":"Couldn’t upload the file. Please try again.";return}btn.textContent="Send"}
  const{error}=await sb.rpc("chat_send",{p_key:this.key,p_body:body,p_name:name||null,p_email:email||null,p_page:location.hash.slice(0,300)||"#/",p_files:files.length?files:null});
  this.busy=false;btn.disabled=false;
  if(error){err.textContent=/TOO_MANY/.test(error.message)?"You’re sending messages too fast. Please wait a few minutes.":/BAD_EMAIL/.test(error.message)?"Please check your email address.":"Couldn’t send. Please try again or email "+(S.settings.email||"us")+".";return}
  this.pend.forEach(x=>x.thumb&&URL.revokeObjectURL(x.thumb));this.pend=[];this.drawPend();
  if(name)LS.set("chatName",name);if(email)LS.set("chatEmail",email);
  const wasFirst=!this.msgs.length;await this.poll();if(wasFirst)this.render();else{f.body.value="";f.body.style.height=""}
  const t=$("#chatPanel textarea");t&&t.focus({preventScroll:true})}
};
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#chatPanel")&&e.target.tagName==="TEXTAREA"){const t=e.target;t.style.height="auto";t.style.height=Math.min(120,t.scrollHeight)+"px"}});
setTimeout(()=>Chat.init(),0);
