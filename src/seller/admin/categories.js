/* ===== Seller Central · Категорії і підкатегорії (два рівні) ===== */
Object.assign(Admin,{
/* <option>s for a category <select>: top-level categories, their subcategories indented under them */
catOptions(sel){return topCats().map(c=>`<option value="${c.id}" ${sel===c.id?"selected":""}>${esc(c.name)}</option>`+subCats(c.id).map(s=>`<option value="${s.id}" ${sel===s.id?"selected":""}>   └ ${esc(s.name)}</option>`).join("")).join("")},
catRow(c,sub,i,n){const cnt=S.products.filter(p=>inCat(p,c.id)).length,subs=sub?[]:subCats(c.id);
 return `<tr class="${sub?"catsub":"cattop"}"><td><label class="catpic" title="Натисніть, щоб завантажити нове фото"><img src="${esc(catImg(c))}" alt=""><span class="catpicov" aria-hidden="true">${aIcon("camera")}</span><input type="file" accept="image/*" hidden data-up="${c.id}" aria-label="Змінити фото «${esc(c.name)}»"></label></td>
 <td><div class="catname">${sub?`<span class="catbranch" aria-hidden="true">└</span>`:""}<input class="field catnm" value="${esc(c.name)}" data-orig="${esc(c.name)}" maxlength="80" data-id="${c.id}" aria-label="${sub?"Назва підкатегорії":"Назва категорії"}"><button class="btn sm catsave" data-act="a:catsave" data-id="${c.id}" disabled>Зберегти</button></div>${!sub&&subs.length?`<small class="muted">${subs.length} ${subs.length===1?"підкатегорія":subs.length<5?"підкатегорії":"підкатегорій"}</small>`:""}</td>
 <td>${cnt}</td>
 <td><div class="acts"><button class="btn sm" data-act="a:catmeta" data-id="${c.id}" aria-expanded="${this.catMetaOpen.has(c.id)}">${sub?"Опис і фільтри":"Банер, опис, фільтри"}${(sub?c.desc:c.subtitle||c.desc||c.banner)?" ✓":""}</button>${sub?"":`<button class="btn sm catplus" data-act="a:catsub" data-id="${c.id}">+ Підкатегорія</button>`}<button class="btn sm" data-act="a:catmv" data-id="${c.id}" data-d="-1" title="Вище" ${i===0?"disabled":""}>↑</button><button class="btn sm" data-act="a:catmv" data-id="${c.id}" data-d="1" title="Нижче" ${i===n-1?"disabled":""}>↓</button><button class="btn sm danger" data-act="a:catdel" data-id="${c.id}" title="Видалити">✕</button></div></td></tr>`+this.catMetaRow(c,sub)},
/* «Банер і опис»: banner + subtitle for top-level categories, a short description for every category (shown on the storefront) */
catMetaOpen:new Set(),
catMetaRow(c,sub){return `<tr class="${sub?"catsub":"cattop"} catmeta" data-id="${c.id}" ${this.catMetaOpen.has(c.id)?"":"hidden"}><td></td><td colspan="3"><form class="catmetaform" data-form="catmeta"><input type="hidden" name="id" value="${c.id}">
 ${sub?"":`<div class="cmrow"><label>Фото банера</label><div class="cmban"><img src="${esc(c.banner||catImg(c))}" alt=""><label class="btn sm">Завантажити фото<input type="file" accept="image/*" hidden data-up="ban:${c.id}"></label>${c.banner?`<button type="button" class="btn sm" data-act="a:catbandel" data-id="${c.id}">Прибрати</button>`:""}</div><div class="help">Широке горизонтальне фото, найкраще 1600×800 px. Якщо не завантажити — береться фото категорії.</div></div>
 <div class="cmrow"><label>Підзаголовок</label><input class="field" name="subtitle" maxlength="160" value="${esc(c.subtitle||"")}" placeholder="Напр.: Cozy pieces for everyday living"><div class="help">Один рядок під назвою в банері (англійською).</div></div>`}
 <div class="cmrow"><label>Опис</label><textarea class="field" name="desc" maxlength="700" rows="3" placeholder="1–3 речення англійською про цю ${sub?"підкатегорію":"категорію"}">${esc(c.desc||"")}</textarea><div class="help">${sub?"Показується під назвою підкатегорії.":"Показується внизу сторінки категорії — допомагає в пошуку Google."}</div></div>
 ${this.catFiltHtml(c)}
 <div><button class="btn primary sm">Зберегти</button></div></form></td></tr>`},
/* «Фільтри в каталозі» for one category: which characteristics its page offers as filters */
catFiltHtml(c){const F=FILTERS(),par=catOf(c.parent);if(!F.length)return `<div class="cmrow"><label>Фільтри в каталозі</label><div class="help">Характеристик ще немає. <a class="textlink" href="#/admin/attrs">Створити →</a></div></div>`;
 const from=f=>!(f.cats||[]).length?"усі категорії":(f.cats||[]).includes(c.id)?"":par&&(f.cats||[]).includes(par.id)?"з «"+par.name+"»":"";
 return `<div class="cmrow"><label>Фільтри в каталозі</label><div class="cmflt">${F.map(f=>{const on=filtFor(c.id).includes(f),fr=from(f);return `<label class="check small ${f.filter===false?"muted":""}"><input type="checkbox" name="flt" value="${esc(f.id)}" ${on?"checked":""}> ${esc(f.name)} <span class="muted">· ${(f.values||[]).length} знач.${fr&&on?" · "+fr:""}${f.filter===false?" · прихована на сайті":""}</span></label>`}).join("")}</div>
 <div class="help">Позначте характеристики, за якими покупці фільтрують товари на сторінці ${c.parent?"цієї підкатегорії":"цієї категорії"}. Значення товарам задаються в картці товару. <a class="textlink" href="#/admin/attrs">Усі характеристики →</a></div></div>`},
/* apply the ticks: switch a characteristic on/off for one category without touching the others */
catFiltSave(c,ids){const F=FILTERS().slice(),par=c.parent;let ch=0;
 F.forEach(f=>{const covered=!(f.cats||[]).length||(f.cats||[]).includes(c.id)||(!!par&&(f.cats||[]).includes(par)),now=covered&&!(f.off||[]).includes(c.id),want=ids.includes(f.id);if(now===want)return;ch++;
  if(want){f.off=(f.off||[]).filter(x=>x!==c.id);if(!f.off.length)delete f.off;if(!covered)f.cats=[...(f.cats||[]),c.id]}
  else f.off=[...new Set([...(f.off||[]),c.id])]});
 if(ch)S.settings.filters=F;return ch},
categories(){const T=topCats();return `<div class="ahead"><h1>Категорії</h1></div>
 <form class="panel" data-form="catadd" style="display:flex;gap:10px;margin-bottom:18px;padding:16px"><input class="field" name="name" placeholder="Назва нової категорії" maxlength="80" required><button class="btn primary">Додати</button></form>
 <div class="tablewrap"><table class="t cattable" style="min-width:640px"><thead><tr><th>Фото</th><th>Назва</th><th>Товарів</th><th></th></tr></thead><tbody>
 ${T.map((c,i)=>{const subs=subCats(c.id);return this.catRow(c,false,i,T.length)+subs.map((s,j)=>this.catRow(s,true,j,subs.length)).join("")+
  `<tr class="catsub catnew" data-p="${c.id}" hidden><td></td><td colspan="3"><form class="catsubform" data-form="catadd"><span class="catbranch" aria-hidden="true">└</span><input type="hidden" name="parent" value="${c.id}"><input class="field" name="name" placeholder="Назва підкатегорії в «${esc(c.name)}»" maxlength="80" required><button class="btn primary sm">Додати</button><button type="button" class="btn sm" data-act="a:catsub" data-id="${c.id}">Скасувати</button></form></td></tr>`}).join("")}
 </tbody></table></div><p class="help">Порядок тут = порядок на сайті (підкатегорії рухаються в межах своєї категорії). Число товарів у категорії враховує її підкатегорії. Щоб змінити фото, натисніть на картинку категорії. Нова назва зберігається кнопкою «Зберегти» (або Enter). Якщо фото не задано, береться фото першого товару.</p>`},
});
/* category names: saved only with «Зберегти» (or Enter); the button lights up when the name changed */
document.addEventListener("input",e=>{const i=e.target;if(!i.classList||!i.classList.contains("catnm"))return;const b=i.parentNode.querySelector(".catsave");if(b){const ch=i.value.trim()!==i.dataset.orig&&!!i.value.trim();b.disabled=!ch;b.classList.toggle("primary",ch)}});
document.addEventListener("keydown",e=>{const i=e.target;if(e.key==="Enter"&&i.classList&&i.classList.contains("catnm")){e.preventDefault();const b=i.parentNode.querySelector(".catsave");b&&!b.disabled&&b.click()}});
