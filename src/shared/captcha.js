/* ===== Cloudflare Turnstile (bot protection) =====
   Forms with data-captcha get an invisible-unless-needed widget (appearance «interaction-only»).
   Captcha.token(form) → Turnstile token for Supabase Auth (captchaToken) — sign-in, sign-up, password reset.
   Captcha.pass(form)  → one-time pass from the captcha-pass Edge Function for the contact form and art requests
                          (the database checks it while store_settings.captchaOn = true).
   The site key is public; the secret lives only in Supabase (Edge Function secret + Auth → Attack Protection). */
const TURNSTILE_KEY="0x4AAAAAAGmeKP6n3cwbVVL8";
const Captcha={W:new Map(),busy:null,
 key(){return (typeof S!=="undefined"&&S.settings&&S.settings.turnstileKey)||TURNSTILE_KEY},
 load(){if(window.turnstile)return Promise.resolve(window.turnstile);if(this.busy)return this.busy;
  this.busy=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;s.onload=()=>res(window.turnstile);s.onerror=()=>{this.busy=null;rej(new Error("captcha script"))};document.head.appendChild(s)});return this.busy},
 /* put a widget into every form[data-captcha] on the page (called by a MutationObserver) */
 scan(){if(!this.key())return;document.querySelectorAll("form[data-captcha]").forEach(f=>{if(f.querySelector(".cfts"))return;const box=document.createElement("div");box.className="cfts";
  const btn=f.querySelector("button.primary:not([type=button]),button[type=submit]")||f.lastElementChild;f.insertBefore(box,(btn&&btn.parentNode===f?btn:null)||null);
  this.load().then(t=>{if(!box.isConnected)return;const id=t.render(box,{sitekey:this.key(),appearance:"interaction-only",theme:"light",size:"flexible",action:f.dataset.captcha||"form","refresh-expired":"auto",callback:()=>{box.dataset.ok=1},"error-callback":()=>{box.dataset.err=1}});this.W.set(box,id)}).catch(()=>{box.dataset.err=1})})},
 widget(f){const b=f&&f.querySelector(".cfts");return b&&this.W.has(b)?[b,this.W.get(b)]:[b,null]},
 /* wait for the token (usually instant; up to 15 s if Cloudflare asks the visitor to click) */
 async token(f){const[b,id]=this.widget(f);if(!b||id==null){if(b&&!b.dataset.err)await new Promise(r=>setTimeout(r,1200));const[b2,id2]=this.widget(f);if(!b2||id2==null)return ""}
  const[,wid]=this.widget(f);for(let i=0;i<60;i++){const t=window.turnstile&&window.turnstile.getResponse(wid);if(t)return t;await new Promise(r=>setTimeout(r,250))}return ""},
 reset(f){const[,id]=this.widget(f);if(id!=null&&window.turnstile)try{window.turnstile.reset(id)}catch(e){}},
 async pass(f){const t=await this.token(f);if(!t)return "";try{const r=await fetch(SB_URL+"/functions/v1/captcha-pass",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({token:t})});const d=await r.json().catch(()=>({}));return d.pass||""}catch(e){return ""}finally{this.reset(f)}}};
if(typeof document!=="undefined"&&typeof MutationObserver!=="undefined"){const go=()=>Captcha.scan();new MutationObserver(()=>{clearTimeout(Captcha._t);Captcha._t=setTimeout(go,60)}).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",go)}
