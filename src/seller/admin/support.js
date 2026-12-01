/* ===== Seller Central · Підтримка: повідомлення з форми й чат ===== */
Object.assign(Admin,{
messages(q){const st=q.get("status")||"inbox";setTimeout(()=>this.fillMsgs(st),0);
 return `<div class="ahead"><h1>Повідомлення від покупців</h1><button class="btn sm" data-act="a:reloadMsgs">↻ Оновити</button></div>
 <div class="chips">${[["inbox","Вхідні"],["new","Нові"],["replied","Відповіли"],["archived","Архів"]].map(([k,v])=>`<a class="chip ${st===k?"on":""}" href="#/admin/messages${k==="inbox"?"":"?status="+k}">${v}</a>`).join("")}</div>
 <div id="msgList"><p class="muted">Завантаження…</p></div><p class="help">Повідомлення надходять із форми «Contact us» на сайті. Відповідайте зі своєї пошти — кнопка «Відповісти» відкриє лист.</p>`},
msgData:[],
async fillMsgs(st){let qq=sb.from("messages").select("*").order("created_at",{ascending:false}).limit(300);
 if(st==="inbox")qq=qq.in("status",["new","read"]);else qq=qq.eq("status",st);
 const{data,error}=await qq;const box=$("#msgList");if(!box)return;if(error){box.innerHTML=`<div class="note">${esc(error.message)}</div>`;return}
 this.msgData=data;this.renderMsgs();this.msgBadge()},
renderMsgs(){const box=$("#msgList");if(!box)return;const d=this.msgData;
 if(!d.length){box.innerHTML=`<div class="empty"><b>Тут порожньо</b>Нові повідомлення з’являться тут.</div>`;return}
 const SL={new:"Нове",read:"Прочитане",replied:"Відповіли",archived:"Архів"};
 box.innerHTML=d.map(m=>`<details class="msg ${m.status==="new"?"unread":""}" ${m.status==="new"?"":""}><summary><span class="mfrom"><b>${esc(m.name)}</b> <span class="muted small">${esc(m.email)}</span></span><span class="mprev">${esc(m.body.slice(0,90))}${m.body.length>90?"…":""}</span><span class="mmeta"><span class="ostat s-${m.status==="new"?"new":"completed"}">${SL[m.status]}</span><span class="small muted">${new Date(m.created_at).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</span></span></summary>
 <div class="mbody">${m.order_no?`<p class="small">Замовлення: <b>${esc(m.order_no)}</b></p>`:""}<p style="white-space:pre-line">${esc(m.body)}</p>
 <div class="acts" style="justify-content:flex-start"><a class="btn sm primary" href="mailto:${esc(m.email)}?subject=${encodeURIComponent("Re: your message to "+S.settings.name)}" data-act="a:msgStatus" data-id="${m.id}" data-v="replied">Відповісти</a>${m.status==="new"?`<button class="btn sm" data-act="a:msgStatus" data-id="${m.id}" data-v="read">Прочитано</button>`:""}${m.status!=="archived"?`<button class="btn sm" data-act="a:msgStatus" data-id="${m.id}" data-v="archived">В архів</button>`:`<button class="btn sm" data-act="a:msgStatus" data-id="${m.id}" data-v="read">Повернути</button>`}<span class="small muted">${esc(m.email)}</span></div></div></details>`).join("")},
/* menu counters refresh every minute while the tab is open (new orders, chats, messages, returns, reviews) */
badgeTick(){if(this.badgeT)return;this.badgeT=setInterval(()=>{if(!document.hidden&&$("#adminNav"))this.msgBadge()},60000);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&$("#adminNav"))this.msgBadge()})},
async msgBadge(){this.badgeTick();const{count}=await sb.from("messages").select("id",{count:"exact",head:true}).eq("status","new");const b=$("#msgBadge");if(b){b.textContent=count||"";b.title=count?`Нових повідомлень: ${count}`:""}this.revBadge();this.chatBadge();this.retBadge();this.ordBadge();this.artBadge()},
chatUnread:t=>!!t.last_customer_at&&(!t.admin_seen_at||Date.parse(t.last_customer_at)>Date.parse(t.admin_seen_at)),
async chatBadge(){const{data}=await sb.from("chat_threads").select("id,last_customer_at,admin_seen_at").order("last_at",{ascending:false}).limit(300);const b=$("#chatBadge");if(b&&data){const n=data.filter(this.chatUnread).length;b.textContent=n||"";b.title=n?`Непрочитаних чатів: ${n}`:""}},
/* ---- live chat: messages and files (the inbox page itself is in inbox.js) ---- */
chatUrls:{},chatPend:{},
chatMsgsHtml(ms){const tm=d=>new Date(d).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
 return ms.map(m=>`<div class="cmsg ${m.sender==="seller"?"them":"me"}">${String(m.body||"").trim()?`<div class="cb">${esc(m.body)}</div>`:""}${chatFilesHtml(m.files,this.chatUrls)}<small>${m.sender==="seller"?"Ви · ":""}${tm(m.created_at)}</small></div>`).join("")},
async chatLoadUrls(ms){const need=[...new Set(ms.flatMap(m=>(m.files||[]).map(f=>f.path)))].filter(p=>!this.chatUrls[p]);if(!need.length)return;
 const{data}=await sb.storage.from("chat-media").createSignedUrls(need,3600);(data||[]).forEach(x=>{if(x.signedUrl)this.chatUrls[x.path]=x.signedUrl});
 const M=$("#chatMsgs");if(M&&this.chatMs===ms){const at=M.scrollHeight-M.scrollTop-M.clientHeight<40;M.innerHTML=this.chatMsgsHtml(ms);if(at){M.scrollTop=M.scrollHeight;M.querySelectorAll("img").forEach(i=>i.addEventListener("load",()=>{M.scrollTop=M.scrollHeight},{once:true}))}}},
chatAdmDrawPend(tid){const b=$("#chatAdmPend"),P=this.chatPend[tid]||[];if(!b)return;b.hidden=!P.length;
 b.innerHTML=P.map((x,i)=>`<span class="cpend">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:"PDF"}<span>${esc(x.file.name)}</span><button type="button" data-chatadmrm="${i}" aria-label="Прибрати">×</button></span>`).join("")},
chatAdmPick(input){const f=input.closest("form"),tid=f.dataset.id,P=this.chatPend[tid]=this.chatPend[tid]||[],c=chatPickCheck(input.files,P.length);input.value="";
 c.ok.forEach(x=>P.push({file:x,thumb:/^image\/(jpeg|png|webp|gif)$/.test(x.type)?URL.createObjectURL(x):""}));
 if(c.bad.length)toast("Не додано: "+c.bad.join("; "));else if(c.over)toast("Не більше "+CHAT_FILES+" файлів в одному повідомленні");this.chatAdmDrawPend(tid)},
async chatAdmUpload(tid){const out=[];for(const x of this.chatPend[tid]||[]){const{blob,type}=await shrinkImage(x.file);if(blob.size>CHAT_MAX)throw new Error("Файл завеликий (до 10 МБ): "+x.file.name);
  const ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif","image/heic":"heic","image/heif":"heif","application/pdf":"pdf"}[type];if(!ext)throw new Error("Лише фото або PDF: "+x.file.name);
  const path=`s/${tid}/${crypto.randomUUID()}.${ext}`;const{error}=await sb.storage.from("chat-media").upload(path,blob,{contentType:type,upsert:false});if(error)throw error;
  out.push({path,name:x.file.name.slice(0,120),type,size:blob.size})}return out},
});
document.addEventListener("change",e=>{if(e.target.matches&&e.target.matches("[data-chatadmfile]"))Admin.chatAdmPick(e.target)});
document.addEventListener("click",e=>{const rm=e.target.closest&&e.target.closest("[data-chatadmrm]");if(!rm)return;const tid=rm.closest("form").dataset.id,P=Admin.chatPend[tid]||[],x=P.splice(+rm.dataset.chatadmrm,1)[0];if(x&&x.thumb)URL.revokeObjectURL(x.thumb);Admin.chatAdmDrawPend(tid)});
document.addEventListener("paste",e=>{const f=e.target.closest&&e.target.closest('[data-form="chatreply"]'),fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(f&&fs.length){e.preventDefault();Admin.chatAdmPick({files:fs,closest:()=>f,set value(v){}})}});
