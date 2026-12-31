"""2.0.30-grok: 1337x viewer-linked image-host screenshots, stale cache re-fetch,
needPartial fallthrough guard, and single-image failure isolation. Offline Chromium, non-adult fixtures."""
import json, re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path('watch-monitor.user.js').read_text()
assert re.search(r'// @name\s+1337x & JAVDB 本地新种监控导航\n', raw)
assert re.search(r'// @version\s+2\.0\.48-grok\n', raw)
assert re.search(r'// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.48-grok/watch-monitor\.user\.js\n', raw)
assert re.search(r'// @downloadURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.48-grok/watch-monitor\.user\.js\n', raw)
names = 'previewCandidates,previewRoles221,gxt201PreviewData,freshPreview,fb2012AfterDraw,gxt2029MergeSlots'
cut = raw.rindex('})();')
code = raw[:cut] + 'window.t={' + names + '};' + raw[cut:]

GM = """()=>{window.gm=[];window.gmMode='none';window.gmDelay=200;
window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  if(o.responseType==='blob'||!o.url.includes('xx0day.com')||gmMode==='error')return o.onerror({});
  const u=new URL(o.url);let body='<html><body>nothing</body></html>';
  if(gmMode==='same'){
   if(u.search.includes('s='))body='<html><body><a href="https://xx0day.com/demosite-26-11-24-alice-smith-xxx/">Demosite</a></body></html>';
   else body='<div class="entry-content"><img src="https://img3.pixhost.cc/images/77/o1.jpg"><img src="https://img3.pixhost.cc/images/77/o2.jpg"></div>';
  }else if(gmMode==='extra'){
   if(u.search.includes('s='))body='<html><body><a href="https://xx0day.com/demosite-26-11-24-alice-smith-xxx/">Demosite</a></body></html>';
   else body='<div class="entry-content"><img src="https://img3.pixhost.cc/images/77/bf1.jpg"><img src="https://img3.pixhost.cc/images/77/bf2.jpg"><img src="https://img3.pixhost.cc/images/77/bf_collage.jpg"></div>';
  }
  o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:''});
 },gmDelay);return {abort(){}};};}"""

# 2.0.35 removes an unlinked leading preview when >=3 full links follow.
FOUR = ('<a href="https://img.example.com/cover.jpg"><img src="https://img.example.com/cover.jpg"></a>'
        '<a href="https://imgbox.com/abc123"><img src="https://thumbs2.imgbox.com/1a/2b/XYZ123_t.jpg"></a>'
        '<a href="https://www.imagebam.com/view/ME0001"><img src="https://thumbs4.imagebam.com/1a/2b/shot3abc.jpg"></a>'
        '<a href="https://vipr.im/im/abcd"><img src="https://vipr.im/images/scene_collage.jpg"></a>')
TWO = '<img src="https://img3.pixhost.cc/images/77/o1.jpg"><img src="https://img3.pixhost.cc/images/77/o2.jpg">'
TINY = ('<img src="https://img.example.com/frame0.jpg">'
        '<img src="https://img.example.com/o2.jpg"><img src="https://img.example.com/o3.jpg">'
        '<img src="https://img.example.com/scene_collage.jpg">')
details = {701: FOUR, 702: FOUR, 703: TWO, 704: TINY}
TITLE = 'Demosite 26 11 24 Alice Smith 1080p'
rows = {}
hits, errors = [], []

def serve(r):
    u = urlsplit(r.request.url); path = u.path
    hits.append(r.request.url)
    if re.search(r'\.(jpg|png)$', path):
        if path.endswith('frame0.jpg'):
            w, h = 200, 120
        elif 'collage' in path:
            w, h = 800, 1400
        elif path.endswith('cover.jpg'):
            w, h = 450, 640
        else:
            w, h = 800, 450
        return r.fulfill(content_type='image/svg+xml', body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>')
    if path.startswith('/torrent/'):
        i = int(path.split('/')[2])
        return r.fulfill(content_type='text/html', body='<div id="description">' + details.get(i, '<p>none</p>') + '</div>')
    if 'listing' in path:
        body = ''.join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">{TITLE}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>' for i in rows)
        return r.fulfill(content_type='text/html', body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type='text/html', body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

def ok(name): print('PASS', name)

LIST = "id=>(document.querySelector('[data-gxt-inline-preview=\"'+id+'\"] [data-gxt200-preview-controls]')?.images222||[])"

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which('chromium'))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(10000)
    p.route('**/*', serve)
    p.on('pageerror', lambda e: errors.append(str(e)))
    def boot(store=None, url='https://1337x.to/', mode=None):
        p.goto(url); p.evaluate(SETUP, 0); p.evaluate(GM)
        if store: p.evaluate('s=>window.store=s', store)
        if mode: p.evaluate('m=>gmMode=m', mode)
        p.add_script_tag(content=code); p.wait_for_function('!!window.t')
    ev = p.evaluate

    # Fix 1: viewer-linked image-host thumbnails and non-whitelist hosts are kept.
    boot()
    res = ev("""html=>{const d=new DOMParser().parseFromString('<div id=description>'+html+'</div>','text/html');
      const l=t.previewCandidates(d,'https://1337x.to/torrent/9/a/');
      return {list:l.map(x=>({src:x.src,thumb:x.thumb,type:x.type||''})),roles:t.previewRoles221(l,{source:'1337x'}).map(i=>i<0?null:l[i].src)}}""", FOUR)
    srcs = [x['src'] for x in res['list']]
    assert srcs == ['https://img.example.com/cover.jpg', 'https://images2.imgbox.com/1a/2b/XYZ123_o.jpg',
                    'https://thumbs4.imagebam.com/1a/2b/shot3abc.jpg', 'https://vipr.im/images/scene_collage.jpg'], res
    assert res['list'][1]['thumb'] == 'https://thumbs2.imgbox.com/1a/2b/XYZ123_t.jpg', res
    assert all(x['thumb'] == '' for i, x in enumerate(res['list']) if i != 1), res
    assert None not in res['roles'] and len(set(res['roles'])) == 4, res
    assert res['roles'][3].endswith('scene_collage.jpg'), res
    ok('F1 cover + imgbox + imagebam + vipr.im collage all captured into four slots')

    ads = ev("""()=>{const mk=h=>{const d=new DOMParser().parseFromString('<div id=description>'+h+'</div>','text/html');return t.previewCandidates(d,'https://1337x.to/torrent/9/a/').map(x=>x.src)};
      return {
       exo: mk('<img src="https://img.example.com/cover.jpg"><a href="https://ads.exoclick.com/ads/?x=1"><img src="https://img.example.com/promo1.jpg"></a><a href="https://chaturbate.com/in/?tour=abc&ref=xyz"><img src="https://img.example.com/cb1.jpg" width="120" height="60"></a><a href="https://t.me/somepromo"><img src="https://img.example.com/tg1.jpg"></a>'),
       filebtn: mk('<img src="https://img.example.com/cover.jpg"><a href="https://rapidgator.net/file/abc"><img src="https://img.example.com/download_button.png"></a>'),
       promo: mk('<img src="https://img.example.com/cover.jpg"><a href="https://sponsor.example.net/?aff=12"><img src="https://img.example.com/sponsor_banner.jpg"></a>'),
       tiny: mk('<img src="https://img.example.com/tiny.jpg"><a href="https://img.example.com/full1.jpg"><img src="https://img.example.com/thumb1.jpg"></a>'),
       hosts: mk('<a href="https://imgfrost.net/i/a"><img src="https://imgfrost.net/t/a.jpg"></a><a href="https://picbaron.com/a"><img src="https://picbaron.com/t/b.jpg"></a><a href="https://silverpic.com/a"><img src="https://silverpic.com/t/c.jpg"></a>')
      }}""")
    assert ads['exo'] == ['https://img.example.com/cover.jpg'], ads
    assert ads['filebtn'] == ['https://img.example.com/cover.jpg'], ads
    assert ads['promo'] == ['https://img.example.com/cover.jpg'], ads
    assert ads['tiny'] == ['https://img.example.com/full1.jpg'], ads
    assert len(ads['hosts']) == 3, ads
    ok('F1 ad/promo/affiliate/filehost buttons filtered, other image hosts kept, unlinked tiny preview still dropped')

    # Fix 1 end-to-end: complete original gallery triggers no backfill.
    rows.clear(); rows[701] = 1
    hits.clear()
    boot(url='https://1337x.to/sort-search/listing/time/desc/1/', mode='extra')
    p.click('#gxt-title-mode')
    g = p.locator('[data-gxt-inline-preview="701"]')
    g.locator('img').wait_for()
    p.wait_for_timeout(1500)
    lst = ev(LIST, '701')
    assert len(lst) == 4 and any('images2.imgbox.com' in x['src'] for x in lst) and any('imagebam' in x['src'] for x in lst) and any('vipr.im' in x['src'] for x in lst), lst
    assert not any(x.get('fallback2012') for x in lst), lst
    assert ev('gm') == [] and not any('xx0day' in h for h in hits), (ev('gm'), hits)
    assert g.locator('[data-gxt-slot]:disabled').count() == 0
    ok('F1 native list shows all four original images with zero backfill requests')

    # Fix 2: 2.0.29 cache (all2027, no all2030) with two slots is re-fetched once; calibration kept.
    rows.clear(); rows[702] = 1
    old = {'gxt201-preview:1337x:702': {'linked205': True, 'sourceOrder207': True, 'complete': 2, 'at': ev('Date.now()'),
            'all2027': True, 'preferred': 'https://img.example.com/cover.jpg',
            'images': [{'src': 'https://img.example.com/cover.jpg', 'link': 'https://img.example.com/cover.jpg', 'thumb': ''},
                       {'src': 'https://vipr.im/images/scene_collage.jpg', 'link': 'https://vipr.im/abcd', 'thumb': ''}]}}
    hits.clear()
    boot(old, url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.click('#gxt-title-mode')
    p.wait_for_function("(document.querySelector('[data-gxt-inline-preview=\"702\"] [data-gxt200-preview-controls]')?.images222||[]).length>=4")
    c = ev("store['gxt201-preview:1337x:702']")
    assert c.get('all2030') and c['preferred'] == 'https://img.example.com/cover.jpg' and len(c['images']) == 4, c
    assert sum('/torrent/702/' in h for h in hits) == 1, hits
    ok('F2 stale 2.0.29 cache re-fetched once, four originals recovered, calibration kept')
    hits.clear()
    boot(ev('store'), url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.click('#gxt-title-mode')
    p.locator('[data-gxt-inline-preview="702"] img').wait_for(state='attached')
    p.wait_for_timeout(800)
    assert not any('/torrent/702/' in h for h in hits), hits
    ok('F2 refreshed cache is not re-fetched again')

    # Fix 3: needPartial with no new backfill images never removes the working original gallery.
    rows.clear(); rows[703] = 1
    boot(url='https://1337x.to/sort-search/listing/time/desc/1/', mode='same')
    p.click('#gxt-title-mode')
    p.locator('[data-gxt-inline-preview="703"] img').wait_for()
    p.wait_for_timeout(1500)
    r3 = ev("""async()=>{const g=document.querySelector('[data-gxt-inline-preview="703"]');window.__g703=g;
      const row=g.closest('tr'),a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const item={row,title:a,cell:g.parentElement,id:'703',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en'};
      const before=g.querySelector('[data-gxt200-preview-controls]').images222.map(x=>x.src);
      gm.length=0;
      const out=await t.fb2012AfterDraw({...item,retry238:true},g.querySelector('[data-gxt200-preview-controls]').images222,'shown',undefined,null);
      const now=document.querySelector('[data-gxt-inline-preview="703"]');
      return {out,same:now===window.__g703,before,after:now?.querySelector('[data-gxt200-preview-controls]')?.images222?.map(x=>x.src)||[],gm:gm.filter(u=>u.includes('xx0day')).length,cache:Object.keys(store).filter(k=>/fallback|xx0day/i.test(k)).map(k=>[k,JSON.stringify(store[k]).slice(0,300)]),src:now?.querySelector('img')?.src}}""")
    print('F3 detail', r3)
    assert 'pixhost' in json.dumps(r3['cache']), r3
    assert r3['same'], r3
    assert r3['after'] == r3['before'] and len(r3['after']) == 2 and not any('bf' in s for s in r3['after']), r3
    assert r3['src'] and ('o1.jpg' in r3['src'] or 'o2.jpg' in r3['src']), r3
    ok('F3 needPartial backfill without new images keeps the original gallery node and images')

    # Fix 4: tiny displayed image only excludes itself.
    rows.clear(); rows[704] = 1
    boot(url='https://1337x.to/sort-search/listing/time/desc/1/', mode='extra')
    ev("()=>{const s=store.gxt_watch_state_v2;s.autoBackfill=false}")
    p.click('#gxt-title-mode')
    p.locator('[data-gxt-inline-preview="704"] img').wait_for(state='attached')
    p.wait_for_timeout(800)
    r4 = ev("""async()=>{const row=[...document.querySelectorAll('tr')].find(r=>[...r.querySelectorAll("a")].some(x=>(x.getAttribute("href")||x.getAttribute("data-gxt-href")||"").includes("/torrent/704/")));
      let g=row.querySelector('[data-gxt-inline-preview]');
      const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const item={row,title:a,cell:g.parentElement,id:'704',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en'};
      const origin=['frame0.jpg','o2.jpg','o3.jpg','scene_collage.jpg'].map(n=>({src:'https://img.example.com/'+n,link:'https://img.example.com/'+n,thumb:''}));
      store.gxt_watch_state_v2.autoBackfill=true;
      const pre=g.querySelector('[data-gxt200-preview-controls]').images222.map(x=>x.src);
      g.querySelector('[data-gxt200-preview-controls]').selectSource(origin[0].src);
      await new Promise(r=>setTimeout(r,600));
      const shown=g.querySelector('[data-gxt200-preview-controls]').shown2027?.()?.src;
      const dims=[g.querySelector('img').naturalWidth,g.querySelector('img').naturalHeight];
      const out=await t.fb2012AfterDraw(item,origin,'shown',undefined,null);
      await new Promise(r=>setTimeout(r,800));
      g=row.querySelector('[data-gxt-inline-preview]');
      return {pre,shown,dims,out,list:g?.querySelector('[data-gxt200-preview-controls]')?.images222?.map(x=>x.src)||[]}}""")
    print('F4 detail', r4)
    assert r4['shown'] and r4['shown'].endswith('frame0.jpg'), r4
    for n in ('o2.jpg', 'o3.jpg', 'scene_collage.jpg'):
        assert any(s.endswith(n) for s in r4['list']), r4
    assert len(r4['list'])==3 and not any('xx0day' in url for url in ev('()=>gm')), r4
    assert not any(s.endswith('frame0.jpg') for s in r4['list']), r4
    ok('F4 tiny displayed image excluded alone; other original slots preserved')
    assert not errors, errors
    b.close()
print('ALL 2.0.30 CHECKS PASSED')
