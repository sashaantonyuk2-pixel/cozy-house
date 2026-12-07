/* ===== Anonymous visit statistics → public.track() → Seller Central «Аналітика» =====
   No cookies and no personal data: a random visit id (localStorage, new after 30 min idle), the page path,
   product ids, home-page block names, search words, traffic source (utm/referrer) and device type.
   Skipped for the shop owner (set when signing in to Seller Central), with ?notrack=1, and for automated browsers. */
const Trk={q:[],timer:null,lastPath:null,once:new Set(),
 off(){try{return LS.get("noTrack",false)||/[?&]notrack=1/.test(location.search+location.hash)||navigator.webdriver===true}catch(e){return true}},
 rid(){const a=new Uint8Array(8);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")},
 source(){const u=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.split("?")[1]||""),g=k=>(u.get(k)||h.get(k)||"").trim();
  let source=g("utm_source").toLowerCase(),medium=g("utm_medium").toLowerCase(),campaign=g("utm_campaign");
  if(!source&&g("gclid")){source="google";medium=medium||"cpc"}
  if(!source&&g("ttclid")){source="tiktok";medium=medium||"cpc"}
  if(!source&&(g("igsh")||g("igshid")))source="instagram";
  if(!source&&g("fbclid"))source="facebook";
  if(!source){let host="";try{host=document.referrer?new URL(document.referrer).hostname.replace(/^(www|m|l|lm)\./,""):""}catch(e){}
   if(host&&host!==location.hostname&&!/stripe\.com$/.test(host)){
    const M=[["google","google"],["bing","bing"],["duckduckgo","duckduckgo"],["yahoo","yahoo"],["instagram","instagram"],["threads","threads"],["facebook","facebook"],["fb.","facebook"],["pinterest","pinterest"],["pin.it","pinterest"],["tiktok","tiktok"],["youtube","youtube"],["t.co","twitter"],["twitter","twitter"],["x.com","twitter"],["t.me","telegram"],["telegram","telegram"],["etsy","etsy"],["chatgpt","chatgpt"],["openai","chatgpt"]];
    const m=M.find(([k])=>host.includes(k));source=m?m[1]:host;
    medium=medium||(/^(google|bing|duckduckgo|yahoo)$/.test(source)?"organic":/^(instagram|threads|facebook|pinterest|tiktok|youtube|twitter|telegram)$/.test(source)?"social":"referral")}}
  return{source:source||"direct",medium,campaign}},
 device(){const ua=navigator.userAgent||"",w=Math.min(screen.width||innerWidth,innerWidth);
  return /iPad|Tablet/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua))?"tablet":/Mobi|Android|iPhone/i.test(ua)||w<700?"mobile":"desktop"},
 visit(path){const now=Date.now(),s=this.source();let v=LS.get("visit",null);
  const fresh=!v||!v.id||now-v.last>30*60000||(s.campaign&&s.campaign!==v.c);
  if(fresh){v={id:this.rid(),c:s.campaign||""};this.once.clear();this.q.push({visit:v.id,type:"visit",path,source:s.source,medium:s.medium||null,campaign:s.campaign||null,device:this.device()})}
  v.last=now;LS.set("visit",v);return v.id},
 path(){const p=(location.hash.slice(1)||"/").split("?")[0].split("/").filter(Boolean);
  return "/"+(p[0]==="product"||p[0]==="account"&&p[1]!=="invoice"?p.slice(0,2):p.slice(0,1)).join("/")},
 ev(type,o={}){if(this.off())return;try{const id=this.visit(this.path());this.q.push({visit:id,type,...o});clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),1500)}catch(e){}},
 one(key,type,o){if(this.once.has(key))return;this.once.add(key);this.ev(type,o)},
 flush(){clearTimeout(this.timer);while(this.q.length){const events=this.q.splice(0,30);
  try{fetch(SB_URL+"/rest/v1/rpc/track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify({events})}).catch(()=>{})}catch(e){}}},
 /* called by the router after every render */
 page(parts){const path=this.path();if(path===this.lastPath)return;this.lastPath=path;
  this.ev("page",{path});Px.page();
  if(parts[0]==="product"&&parts[1]){this.ev("product",{product_id:String(parts[1]).slice(0,80),path});Px.view(parts[1])}
  if(parts[0]==="checkout"){this.ev("checkout",{path});Px.checkout()}},
 product(id){this.ev("product",{product_id:String(id).slice(0,80),path:this.path()})},
 cart(id,qty){this.ev("cart",{product_id:String(id).slice(0,80),value:Math.max(1,+qty||1)});Px.cart(id,qty)},
 search(q,n){const s=String(q||"").trim().toLowerCase().slice(0,120);if(s)this.one("s:"+s,"search",{label:s,value:+n||0})},
 purchase(no,total){if(!no)return;if(!this.once.has("o:"+no))Px.purchase(no,total);this.one("o:"+no,"purchase",{label:String(no).slice(0,120),value:total==null?null:Math.round(+total*100)/100});this.flush()}};
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a,button");const b=a&&a.closest("[data-track]");if(b)Trk.ev("click",{label:b.dataset.track})},true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)Trk.flush()});
addEventListener("pagehide",()=>Trk.flush());

/* ===== Meta Pixel (Instagram, Facebook, Threads ads) and TikTok Pixel — only when their IDs are set in
   Seller Central → Інтеграції, never for the shop owner / ?notrack=1 / automated browsers (same rule as Trk).
   Events: PageView, ViewContent (product), AddToCart, InitiateCheckout, Purchase. content_id = product id = id in feed.xml */
const Px={on:{},
 init(){if(Trk.off())return;const m=pixelId("metaPixel"),t=pixelId("tiktokPixel");
  if(m&&!this.on.meta){this.on.meta=1;!function(f,b,e,v,n,a,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];a=b.createElement(e);a.async=!0;a.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(a,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",m)}
  if(t&&!this.on.tt){this.on.tt=1;!function(w,d,n){w.TiktokAnalyticsObject=n;const q=w[n]=w[n]||[];q.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];q.setAndDefer=function(o,m){o[m]=function(){o.push([m].concat([].slice.call(arguments,0)))}};q.methods.forEach(m=>q.setAndDefer(q,m));q.instance=function(id){const e=q._i[id]||[];q.methods.forEach(m=>q.setAndDefer(e,m));return e};q.load=function(id,o){const u="https://analytics.tiktok.com/i18n/pixel/events.js";q._i=q._i||{};q._i[id]=[];q._i[id]._u=u;q._t=q._t||{};q._t[id]=+new Date;q._o=q._o||{};q._o[id]=o||{};const s=d.createElement("script");s.async=!0;s.src=u+"?sdkid="+id+"&lib="+n;const x=d.getElementsByTagName("script")[0];x.parentNode.insertBefore(s,x)};q.load(t)}(window,document,"ttq")}},
 fire(meta,tt,data){try{this.init();if(this.on.meta&&window.fbq&&meta)fbq("track",meta,data.m);if(this.on.tt&&window.ttq&&tt)tt==="page"?ttq.page():ttq.track(tt,data.t)}catch(e){}},
 item(id,qty){const p=typeof prod==="function"?prod(id):null,price=p?+p.price||0:0;return{id:String(id),name:p?p.name:"",price,qty:Math.max(1,+qty||1)}},
 page(){this.fire("PageView","page",{})},
 /* settings (with the pixel IDs) arrive after the first page view: catch that page up once */
 late(){const was=!!(this.on.meta||this.on.tt);this.init();if(!was&&(this.on.meta||this.on.tt)){this.page();const p=(location.hash.slice(1)||"/").split("?")[0].split("/").filter(Boolean);if(p[0]==="product"&&p[1])this.view(p[1])}},
 view(id){const i=this.item(id);this.fire("ViewContent","ViewContent",{m:{content_ids:[i.id],content_type:"product",content_name:i.name,value:i.price,currency:"USD"},t:{contents:[{content_id:i.id,content_type:"product",content_name:i.name,price:i.price}],value:i.price,currency:"USD"}})},
 cart(id,qty){const i=this.item(id,qty);this.fire("AddToCart","AddToCart",{m:{content_ids:[i.id],content_type:"product",value:i.price*i.qty,currency:"USD"},t:{contents:[{content_id:i.id,content_type:"product",quantity:i.qty,price:i.price}],value:i.price*i.qty,currency:"USD"}})},
 lines(){try{return (typeof coLines==="function"?coLines():[]).map(l=>({id:String(l.p.id),qty:l.qty,price:+l.pr||+l.p.price||0}))}catch(e){return[]}},
 checkout(){const L=this.lines(),v=L.reduce((a,l)=>a+l.price*l.qty,0);this.fire("InitiateCheckout","InitiateCheckout",{m:{content_ids:L.map(l=>l.id),content_type:"product",num_items:L.reduce((a,l)=>a+l.qty,0),value:v,currency:"USD"},t:{contents:L.map(l=>({content_id:l.id,content_type:"product",quantity:l.qty,price:l.price})),value:v,currency:"USD"}})},
 purchase(no,total){const L=this.lines(),v=total==null?L.reduce((a,l)=>a+l.price*l.qty,0):+total;this.fire("Purchase","CompletePayment",{m:{content_ids:L.map(l=>l.id),content_type:"product",value:v,currency:"USD"},t:{contents:L.map(l=>({content_id:l.id,content_type:"product",quantity:l.qty,price:l.price})),value:v,currency:"USD",order_id:String(no)}})}};
