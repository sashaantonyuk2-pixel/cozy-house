"""SEO pages for the storefront (run by .github/workflows/seo.yml, hourly and after every push).

The shop itself is one app (index.html + assets/store.*.js) with #/ routes, which Google does not index as separate pages.
This script reads the live catalog from Supabase (public data only, publishable key) and writes, from index.html as a template:
  p/<slug>/index.html   — one page per active product   (title, description, photo, price, Product + Breadcrumb JSON-LD)
  c/<slug>/index.html   — one page per category that has products
  paintings/, handwoven/, about/, contacts/, delivery/, returns/, faq/, privacy/, terms/  — fixed pages
  sitemap.xml           — every page above (submit it in Google Search Console)
  feed.xml              — product catalog for Instagram/Facebook (Meta Commerce Manager) and TikTok
  index.html <!--SEO:SITE--> block — site verification metas (all pages) + Organization/WebSite JSON-LD (home page)
  seo-map.json          — product/category id → slug; a renamed product keeps its old address as a redirect
Each page carries its own content for search engines and social previews; for visitors the app opens straight away on the
same item (the address becomes the usual …/#/product/<id>). Asset files no longer referenced by index.html are removed.
Standard library only. Run from the repository root:  python3 .github/scripts/seo.py
"""
import json, os, re, shutil, sys, unicodedata, urllib.request, html as H

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
os.chdir(ROOT)
cfg = open('src/shared/supabase.js', encoding='utf-8').read()
SB_URL = re.search(r'SB_URL="([^"]+)"', cfg).group(1)
SB_KEY = re.search(r'SB_KEY="([^"]+)"', cfg).group(1)
SITE = re.search(r'SITE_URL="([^"]+)"', cfg).group(1).rstrip('/') + '/'
BASE = '/' + SITE.split('://', 1)[1].split('/', 1)[1]          # e.g. /cozy-house/
FIXED = {  # path: (hash route, title, description)
    'about': ('#/about', 'Our story', 'Who we are and how we pick cozy things for your home.'),
    'contacts': ('#/contacts', 'Contact us', 'Questions about an order or a product? Get in touch with our team.'),
    'delivery': ('#/delivery', 'Shipping & payment', 'Shipping times, costs and payment options.'),
    'returns': ('#/returns', 'Returns & refunds', 'How to return an item and get a refund.'),
    'faq': ('#/faq', 'FAQ', 'Answers about orders, shipping, returns and refunds.'),
    'privacy': ('#/privacy', 'Privacy policy', 'How we collect, use and protect your personal data.'),
    'terms': ('#/terms', 'Terms of service', 'The terms that apply when you shop with us.'),
}
ART = {'paintings': 'custom-paintings', 'handwoven': 'handwoven-decor'}   # same as ART_K in src/shared/core.js


def get(path):
    if os.environ.get('SEO_FIXTURE'):  # local test: {"categories": [...], "products": [...], ...}
        return json.load(open(os.environ['SEO_FIXTURE']))[path.split('?')[0]]
    rq = urllib.request.Request(SB_URL + '/rest/v1/' + path, headers={'apikey': SB_KEY, 'Accept': 'application/json'})
    with urllib.request.urlopen(rq, timeout=60) as r:
        return json.loads(r.read().decode('utf-8'))


def slugify(s):
    s = str(s or '').replace('×', 'x').replace('&', ' and ').replace('\'', '').replace('’', '')
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:70].strip('-') or 'item'


def esc(x):
    return H.escape(str(x or ''), quote=True)


def clip(x, n):
    x = re.sub(r'\s+', ' ', str(x or '')).strip()
    return x if len(x) <= n else x[:n - 1].rstrip() + '…'


def plain(x):
    return re.sub(r'<[^>]+>|[*_#`>]', '', str(x or ''))


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace('<', '\\u003c') + '</script>'


# ---------- data ----------
try:
    cats = get('categories?select=id,name,parent_id,also_parents,description,subtitle,image,banner,seo_title,seo_desc&order=position')
    prods = get('products?select=id,name,sku,category_id,price,old_price,stock,short_description,description,highlights,images,'
                'image_alt,brand,seo_title,seo_description,updated_at,lead_max,ship_fee&active=eq.true&order=position')
    revs = get('reviews?select=product_id,rating&status=eq.approved&limit=10000')
    sets = (get('store_settings?select=data&id=eq.1') or [{}])[0].get('data') or {}
except Exception as e:  # never wipe the pages because the database could not be reached
    print('Supabase not reachable, nothing changed:', e)
    sys.exit(0)
if not cats and not prods:
    print('Empty catalog returned, nothing changed')
    sys.exit(0)

NAME = sets.get('name') or 'CozyHouseVibe'
C = {c['id']: c for c in cats}
top = lambda c: not c.get('parent_id') or c['parent_id'] not in C
also = lambda c: [a for a in (c.get('also_parents') or []) if a in C and top(C[a])]


def in_cat(p, cid):
    c = C.get(p.get('category_id'))
    return p.get('category_id') == cid or (c is not None and (c.get('parent_id') == cid or cid in also(c)))


R = {}
for r in revs:
    R.setdefault(r['product_id'], []).append(r['rating'])

# ---------- slugs (kept between runs; a renamed item gets a new address and the old one redirects) ----------
try:
    M = json.load(open('seo-map.json', encoding='utf-8'))
except Exception:
    M = {}
M.setdefault('p', {}); M.setdefault('c', {}); M.setdefault('old', {}); prev_files = set(M.get('files', []))


def assign(kind, items, name_of):
    cur, taken = M[kind], set()
    out = {}
    for it in items:
        want = slugify(name_of(it))
        s, n = want, 2
        while s in taken:
            s = '%s-%d' % (want, n); n += 1
        taken.add(s)
        old = cur.get(it['id'])
        if old and old != s:
            M['old'][kind + '/' + old] = kind + '/' + s
        out[it['id']] = s
    for k, v in list(M['old'].items()):          # an old address that is a live page again is no longer a redirect
        if k.startswith(kind + '/') and k[len(kind) + 1:] in taken:
            del M['old'][k]
    M[kind] = {**{k: v for k, v in cur.items() if k not in out}, **out}
    return out


art_cats = set(ART.values())
show_cats = [c for c in cats if c['id'] not in art_cats and
             (any(in_cat(p, c['id']) for p in prods) or (top(c) and any(C.get(a, {}).get('parent_id') == c['id'] for a in art_cats)))]
PS = assign('p', prods, lambda p: p['name'])
CS = assign('c', show_cats, lambda c: c['name'])
url_p = lambda p: SITE + 'p/' + PS[p['id']] + '/'
url_c = lambda c: SITE + 'c/' + CS[c['id']] + '/'

# ---------- site-wide: verification metas (Seller Central → SEO → Головна), Organization + WebSite (home page only) ----------
def vtoken(v):
    """accepts the code or the whole <meta …content="…"> tag pasted from Search Console / Bing / Pinterest"""
    v = str(v or '').strip()
    m = re.search(r'content\s*=\s*["\']([^"\']+)', v)
    v = (m.group(1) if m else v).strip()
    return v if re.fullmatch(r'[A-Za-z0-9_\-:.=+/]{4,200}', v) else ''


VERIFY = ''.join('<meta name="%s" content="%s">' % (n, esc(vtoken(sets.get(k)))) for k, n in
                 (('verifyGoogle', 'google-site-verification'), ('verifyBing', 'msvalidate.01'), ('verifyPinterest', 'p:domain_verify'))
                 if vtoken(sets.get(k)))


def social_urls():
    out = []
    ig = str(sets.get('instagram') or '').strip()
    if ig:
        out.append(ig if ig.startswith('http') else 'https://www.instagram.com/' + ig.lstrip('@').strip('/') + '/')
    for line in str(sets.get('seoSameAs') or '').splitlines():
        u = line.strip()
        if re.match(r'^https://[^\s"<>]+$', u) and u not in out:
            out.append(u)
    return out[:10]


ORG = {'@context': 'https://schema.org', '@type': 'Organization', '@id': SITE + '#organization', 'name': NAME, 'url': SITE,
       'logo': SITE + 'images/logo-512.png'}
if sets.get('tagline'):
    ORG['description'] = clip(sets.get('tagline'), 200)
if social_urls():
    ORG['sameAs'] = social_urls()
if sets.get('email') or sets.get('phone'):
    ORG['contactPoint'] = {'@type': 'ContactPoint', 'contactType': 'customer service', 'areaServed': 'US', 'availableLanguage': 'English',
                           **({'email': sets['email']} if sets.get('email') else {}), **({'telephone': sets['phone']} if sets.get('phone') else {})}
WEBSITE = {'@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '#website', 'name': NAME, 'url': SITE,
           'publisher': {'@id': SITE + '#organization'}}
SITE_HOME = VERIFY + ld(ORG) + ld(WEBSITE)

# ---------- shipping and returns for Product offers (same numbers as the shop: Settings → Доставка / Повернення) ----------
def rng(v, a, b):
    n = [int(x) for x in re.findall(r'\d+', str(v or ''))]
    return (n[0], n[1] if len(n) > 1 else n[0]) if n else (a, b)


def num(v, d):
    try:
        return float(v)
    except (TypeError, ValueError):
        return d


PREP, TRANSIT, STD = rng(sets.get('shipPrep'), 1, 2), rng(sets.get('shipStdDays'), 3, 5), num(sets.get('shipStandard'), 12)
RET_DAYS = int(num(sets.get('returnDays'), 14)) or 14
RETURN_LD = {'@type': 'MerchantReturnPolicy', 'applicableCountry': 'US', 'returnPolicyCategory': 'https://schema.org/MerchantReturnFiniteReturnWindow',
             'merchantReturnDays': RET_DAYS, 'returnMethod': 'https://schema.org/ReturnByMail',
             'returnFees': 'https://schema.org/ReturnShippingFees', 'merchantReturnLink': SITE + 'returns/'}


def ship_ld(p):
    """made-to-order items add their own lead time to the handling time"""
    fee = num(p.get('ship_fee'), STD) if p.get('ship_fee') is not None else STD
    lead = int(num(p.get('lead_max'), 0))
    return {'@type': 'OfferShippingDetails',
            'shippingRate': {'@type': 'MonetaryAmount', 'value': '%.2f' % fee, 'currency': 'USD'},
            'shippingDestination': {'@type': 'DefinedRegion', 'addressCountry': 'US'},
            'deliveryTime': {'@type': 'ShippingDeliveryTime',
                             'handlingTime': {'@type': 'QuantitativeValue', 'minValue': PREP[0], 'maxValue': max(PREP[1], lead), 'unitCode': 'DAY'},
                             'transitTime': {'@type': 'QuantitativeValue', 'minValue': TRANSIT[0], 'maxValue': TRANSIT[1], 'unitCode': 'DAY'}}}


def faq_ld():
    """FAQ page: «## Question» + answer lines from Settings → FAQ text"""
    qa, q, a = [], None, []
    for line in str(sets.get('faqText') or '').splitlines() + ['# ']:
        if line.startswith('# ') or line.startswith('## '):
            if q and ''.join(a).strip():
                qa.append((q, clip(plain(re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', ' '.join(a))), 1000)))
            q, a = (line[3:].strip() if line.startswith('## ') else None), []
        elif q is not None:
            a.append(line.strip())
    return {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': x, 'acceptedAnswer': {'@type': 'Answer', 'text': y}} for x, y in qa[:50]]} if qa else None


# ---------- template ----------
ROOT_HTML = open('index.html', encoding='utf-8').read()
T = ROOT_HTML
for m in ('<!--SEO:ROUTE-->', '<!--SEO:HEAD-->', '<!--SEO:MAIN-->', '<!--SEO:SITE-->'):
    if m not in T:
        sys.exit('index.html has no ' + m + ' marker — run src/build.py first')
T = re.sub(r'<!--SEO:SITE-->.*?<!--/SEO:SITE-->', lambda m: '<!--SEO:SITE-->' + VERIFY + '<!--/SEO:SITE-->', T, count=1, flags=re.S)
T = T.replace('href="assets/', 'href="' + BASE + 'assets/').replace('src="assets/', 'src="' + BASE + 'assets/')
ASSETS = set(re.findall(r'assets/([\w.-]+)', T))


def page(route, title, desc, canon, img='', og_type='website', lds=(), main=''):
    title, desc = clip(title, 70), clip(plain(desc), 160)
    head = ''.join([
        '<link rel="canonical" href="%s">' % esc(canon),
        '<meta property="og:site_name" content="%s">' % esc(NAME),
        '<meta property="og:type" content="%s">' % og_type,
        '<meta property="og:title" content="%s">' % esc(title),
        '<meta property="og:description" content="%s">' % esc(desc),
        '<meta property="og:url" content="%s">' % esc(canon),
        ('<meta property="og:image" content="%s"><meta name="twitter:card" content="summary_large_image">' % esc(img)) if img.startswith('http') else '',
        '<style>.js .seo-pre{display:none}</style>',
    ] + [ld(x) for x in lds])
    # visitors: open the app on the same item right away (keeps ?utm=… / ?fbclid=…); search engines and link previews read the static content
    route_js = ('<script>document.documentElement.classList.add("js");if(!/^#\\/./.test(location.hash))'
                'history.replaceState(null,"","%s"+location.search+"%s");else history.replaceState(null,"","%s"+location.search+location.hash)</script>'
                % (BASE, route, BASE))
    out = T.replace('<!--SEO:ROUTE-->', route_js, 1).replace('<!--SEO:HEAD-->', head, 1)
    out = out.replace('<!--SEO:MAIN-->', '<div class="shell section seo-pre">' + main + nav_html + '</div>', 1)
    out = re.sub(r'<title>.*?</title>', '<title>' + esc(title) + '</title>', out, count=1, flags=re.S)
    out = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(desc), out, count=1)
    return out


def crumbs(items):
    lst = [('Home', SITE)] + items
    vis = ' / '.join('<a href="%s">%s</a>' % (esc(u), esc(n)) if u else esc(n) for n, u in lst)
    data = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, **({'item': u} if u else {})} for i, (n, u) in enumerate(lst)]}
    return '<div class="crumbs">' + vis + '</div>', data


def money(v):
    return '$%.2f' % float(v)


def card(p):
    im = next((u for u in (p.get('images') or []) if str(u).startswith('http')), '')
    return ('<li><a href="%s">%s<b>%s</b></a> <span>%s</span></li>'
            % (esc(url_p(p)), '<img src="%s" alt="%s" loading="lazy" width="160">' % (esc(im), esc(p['name'])) if im else '', esc(p['name']), money(p['price'])))


tops = [c for c in show_cats if top(c)]
nav_html = ('<nav aria-label="Categories"><h2>Shop by category</h2><ul>' + ''.join(
    '<li><a href="%s">%s</a></li>' % (esc(url_c(c)), esc(c['name'])) for c in tops) +
    ''.join('<li><a href="%s%s/">%s</a></li>' % (SITE, k, t) for k, t in (('paintings', 'Custom paintings'), ('handwoven', 'Handwoven decor')) if ART[k] in C) +
    '</ul></nav>')

files, sitemap = {}, [(SITE, None)]

# products
for p in prods:
    c = C.get(p.get('category_id'))
    par = C.get(c.get('parent_id')) if c else None
    path = [(par['name'], url_c(par) if par['id'] in CS else None)] if par else []
    if c:
        path.append((c['name'], url_c(c) if c['id'] in CS else None))
    cr, cr_ld = crumbs(path + [(p['name'], None)])
    imgs = [u for u in (p.get('images') or []) if str(u).startswith('http')]
    rv = R.get(p['id'], [])
    desc = p.get('seo_description') or p.get('short_description') or p.get('description') or ''
    hl = [re.sub(r'^[\s•✓–-]+', '', x).strip() for x in str(p.get('highlights') or '').split('\n') if x.strip()][:5]
    avail = 'https://schema.org/' + ('InStock' if (p.get('stock') or 0) > 0 else 'OutOfStock')
    prod_ld = {'@context': 'https://schema.org', '@type': 'Product', 'name': p['name'], 'url': url_p(p),
               'description': clip(plain(p.get('description') or p.get('short_description') or ''), 500) or p['name'],
               'image': imgs[:5], 'brand': {'@type': 'Brand', 'name': p.get('brand') or NAME},
               'offers': {'@type': 'Offer', 'priceCurrency': 'USD', 'price': '%.2f' % float(p['price']), 'availability': avail,
                          'itemCondition': 'https://schema.org/NewCondition', 'url': url_p(p),
                          'shippingDetails': ship_ld(p), 'hasMerchantReturnPolicy': RETURN_LD}}
    if p.get('sku'):
        prod_ld['sku'] = p['sku']
    if rv:
        prod_ld['aggregateRating'] = {'@type': 'AggregateRating', 'ratingValue': '%.1f' % (sum(rv) / len(rv)), 'reviewCount': len(rv)}
    main = (cr + '<article><h1>%s</h1>' % esc(p['name']) +
            ''.join('<img src="%s" alt="%s" width="600">' % (esc(u), esc(p.get('image_alt') or p['name'])) for u in imgs[:1]) +
            '<p><b>%s</b>%s · %s</p>' % (money(p['price']), (' <s>%s</s>' % money(p['old_price'])) if p.get('old_price') else '',
                                         'In stock' if (p.get('stock') or 0) > 0 else 'Out of stock') +
            ('<p>%s</p>' % esc(p['short_description']) if p.get('short_description') else '') +
            ('<ul>' + ''.join('<li>%s</li>' % esc(x) for x in hl) + '</ul>' if hl else '') +
            ''.join('<p>%s</p>' % esc(plain(x)) for x in str(p.get('description') or '').split('\n') if x.strip()) + '</article>')
    files['p/%s/index.html' % PS[p['id']]] = page('#/product/' + p['id'], p.get('seo_title') or '%s | %s' % (p['name'], NAME),
                                                   desc, url_p(p), imgs[0] if imgs else '', 'product', (prod_ld, cr_ld), main)
    sitemap.append((url_p(p), (p.get('updated_at') or '')[:10] or None))

# categories
for c in show_cats:
    par = C.get(c.get('parent_id')) if not top(c) else None
    cr, cr_ld = crumbs(([(par['name'], url_c(par) if par['id'] in CS else None)] if par else []) + [(c['name'], None)])
    subs = [x for x in show_cats if not top(x) and (x.get('parent_id') == c['id'] or c['id'] in also(x))] if top(c) else []
    items = [p for p in prods if in_cat(p, c['id'])]
    desc = c.get('seo_desc') or c.get('description') or c.get('subtitle') or 'Shop %s at %s.' % (c['name'].lower(), NAME)
    img = next((u for u in (c.get('banner'), c.get('image')) if str(u or '').startswith('http')), '')
    main = (cr + '<h1>%s</h1>' % esc(c['name']) + ('<p>%s</p>' % esc(c.get('subtitle')) if c.get('subtitle') else '') +
            ('<p>%s</p>' % esc(c.get('description')) if c.get('description') else '') +
            ('<ul>' + ''.join('<li><a href="%s">%s</a></li>' % (esc(url_c(x)), esc(x['name'])) for x in subs) + '</ul>' if subs else '') +
            ('<ul>' + ''.join(card(p) for p in items[:60]) + '</ul>' if items else ''))
    files['c/%s/index.html' % CS[c['id']]] = page('#/shop?cat=' + c['id'], c.get('seo_title') or '%s | %s' % (c['name'], NAME), desc, url_c(c), img,
                                                   'website', (cr_ld,), main)
    sitemap.append((url_c(c), None))

# handmade landings and fixed pages
for k, cid in ART.items():
    if cid in C:
        c = C[cid]
        title = c.get('seo_title') or ('Handwoven decor made to order' if k == 'handwoven' else 'Custom paintings from your photo') + ' | ' + NAME
        adesc = c.get('seo_desc') or c.get('description') or c.get('subtitle') or title
        cr, cr_ld = crumbs([(c['name'], None)])
        files['%s/index.html' % k] = page('#/' + k, title, adesc, SITE + k + '/',
                                          next((u for u in (c.get('banner'), c.get('image')) if str(u or '').startswith('http')), ''),
                                          'website', (cr_ld,), cr + '<h1>%s</h1><p>%s</p>' % (esc(c['name']), esc(c.get('description') or '')))
        sitemap.append((SITE + k + '/', None))
for k, (route, title, desc) in FIXED.items():
    cr, cr_ld = crumbs([(title, None)])
    fl = faq_ld() if k == 'faq' else None
    files['%s/index.html' % k] = page(route, '%s | %s' % (title, NAME), desc, SITE + k + '/', '', 'website', (cr_ld,) + ((fl,) if fl else ()),
                                      cr + '<h1>%s</h1><p>%s</p>' % (esc(title), esc(desc)))
    sitemap.append((SITE + k + '/', None))

# old addresses of renamed products/categories → redirect to the new one
for old, new in M['old'].items():
    kind, s = new.split('/', 1)
    if old + '/index.html' in files or (s not in PS.values() and s not in CS.values()):
        continue
    u = SITE + new + '/'
    files[old + '/index.html'] = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Moved</title>'
                                  '<link rel="canonical" href="%s"><meta name="robots" content="noindex">'
                                  '<meta http-equiv="refresh" content="0;url=%s"></head><body><a href="%s">%s</a></body></html>' % (u, u, u, u))

# ---------- write ----------
changed = 0
root_new = re.sub(r'<!--SEO:SITE-->.*?<!--/SEO:SITE-->', lambda m: '<!--SEO:SITE-->' + SITE_HOME + '<!--/SEO:SITE-->', ROOT_HTML, count=1, flags=re.S)
if root_new != ROOT_HTML:
    open('index.html', 'w', encoding='utf-8').write(root_new); changed += 1
for f, body in files.items():
    if not os.path.exists(f) or open(f, encoding='utf-8').read() != body:
        os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, 'w', encoding='utf-8').write(body); changed += 1
for f in sorted(prev_files - set(files)):        # products that were removed or hidden
    if os.path.exists(f):
        os.remove(f); changed += 1
        d = os.path.dirname(f)
        while d and os.path.isdir(d) and not os.listdir(d):
            os.rmdir(d); d = os.path.dirname(d)
sm = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      ''.join('  <url><loc>%s</loc>%s</url>\n' % (esc(u), '<lastmod>%s</lastmod>' % d if d else '') for u, d in sitemap) + '</urlset>\n')
if not os.path.exists('sitemap.xml') or open('sitemap.xml', encoding='utf-8').read() != sm:
    open('sitemap.xml', 'w', encoding='utf-8').write(sm); changed += 1
# product catalog for Instagram / Facebook (Meta Commerce Manager) and TikTok catalogs — Google Merchant RSS format,
# id = product id (the same id the Meta / TikTok pixels send), link = the product's own page
def cat_path(p):
    c = C.get(p.get('category_id'))
    if not c:
        return ''
    par = C.get(c.get('parent_id'))
    return ' > '.join(x['name'] for x in ([par] if par else []) + [c])
_twin = {}
def feed_img(u):
    """Meta catalogs reject WebP: use the JPEG twin Seller Central stores next to each WebP photo, when it exists."""
    if not re.search(r'\.webp(\?.*)?$', u):
        return u
    j = re.sub(r'\.webp(\?.*)?$', '.jpg', u)
    if j not in _twin:
        try:
            with urllib.request.urlopen(urllib.request.Request(j, method='HEAD'), timeout=20) as r:
                _twin[j] = r.status == 200
        except Exception:
            _twin[j] = False
    return j if _twin[j] else u
items = []
for p in prods:
    imgs = [feed_img(u) for u in (p.get('images') or []) if str(u).startswith('http')]
    if not imgs:
        continue   # catalogs reject items without a photo
    price, old = float(p['price']), float(p['old_price']) if p.get('old_price') else 0
    desc = clip(plain(p.get('description') or p.get('short_description') or p['name']), 4900)
    tag = lambda k, v: '<g:%s>%s</g:%s>' % (k, esc(v), k)
    items.append('<item>' + ''.join([
        tag('id', p['id']), tag('title', clip(p['name'], 150)), tag('description', desc), tag('link', url_p(p)),
        tag('image_link', imgs[0]), ''.join(tag('additional_image_link', u) for u in imgs[1:10]),
        tag('availability', 'in stock' if (p.get('stock') or 0) > 0 else 'out of stock'), tag('condition', 'new'),
        tag('price', '%.2f USD' % (old if old > price else price)), tag('sale_price', '%.2f USD' % price) if old > price else '',
        tag('brand', p.get('brand') or NAME), tag('mpn', p['sku']) if p.get('sku') else '', tag('identifier_exists', 'no'),
        tag('product_type', cat_path(p)) if cat_path(p) else '']) + '</item>')
feed = ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel>'
        '<title>%s</title><link>%s</link><description>%s product catalog</description>\n%s\n</channel></rss>\n'
        % (esc(NAME), esc(SITE), esc(NAME), '\n'.join(items)))
if not os.path.exists('feed.xml') or open('feed.xml', encoding='utf-8').read() != feed:
    open('feed.xml', 'w', encoding='utf-8').write(feed); changed += 1
M['files'] = sorted(files)
open('seo-map.json', 'w', encoding='utf-8').write(json.dumps(M, ensure_ascii=False, indent=1, sort_keys=True) + '\n')
# assets of older builds: removed a day after a newer build replaced them (a browser may still hold an old index.html
# for a few minutes after an update, and it must still find the files that page asks for)
import subprocess, time
for f in os.listdir('assets') if os.path.isdir('assets') else []:
    if f.startswith('store.') and f not in ASSETS:
        try:
            added = int(subprocess.run(['git', 'log', '-1', '--format=%ct', '--', 'assets/' + f], capture_output=True, text=True).stdout.strip() or 0)
        except Exception:
            added = 0
        newest = max([int(subprocess.run(['git', 'log', '-1', '--format=%ct', '--', 'assets/' + a], capture_output=True, text=True).stdout.strip() or 0) for a in ASSETS] or [0])
        if newest and time.time() - newest > 86400:
            os.remove(os.path.join('assets', f)); changed += 1
print('SEO pages: %d products, %d categories, %d fixed; %d files changed' % (len(prods), len(show_cats), len(FIXED) + 2, changed))
