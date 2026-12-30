"""2.0.27-grok: pause scanning, four-slot selection, backfill status and per-image origin. Offline Chromium."""
import json, re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path('watch-monitor.user.js').read_text()
assert re.search(r'// @name\s+1337x & JAVDB 本地新种监控导航\n', raw) and re.search(r'// @version\s+2\.0\.30-grok\n', raw)
names = 'loadState,saveState,acquireLease,releaseLease,ensureJob,runScan,newJob,scopeEntries,failureKeys,coverageKeys,scanOverview,scanRequested,setWatchScanPaused,gxt223WatchMenu,openPanel,closePanel,downloadBackup,restoreBackupData,gxt252CloudSnapshot,previewCandidates,previewRoles221,gxt200PreviewControls,gxt201MountPreview,gxt201PreviewData,freshPreview,gxt2027Noise,gxt2027Origin,gxt2027SetStatus,gxt2027StatusText,gxt2027Mem,gxt2027Flush,gxt2027Remember,gxt2027MarkProvider,gxt2027AnySite,jvs2017MountReady,previewBackup222,restorePreview222,isSheet206,knownCoverUrl'
cut = raw.rindex('})();')
code = raw[:cut] + 'window.t={' + names + ',go:v=>{view=v;openPanel();},view:()=>view};' + raw[cut:]
code = code.replace('function pauseScan(ms){', 'function pauseScan(ms){ms=1;')

H = 'https://img.example.com/'
def link(n): return f'<a href="{H}{n}"><img src="{H}th_{n}"></a>'
details = {
  501: link('uploader_logo.png') + ''.join(link(f'pic{i}.jpg') for i in (2,3,4)) + link('scene.mp4.jpg'),
  502: ''.join(link(f'screenshot{i}.jpg') for i in range(1,6)),
  503: ''.join(link(f'bad{i}.jpg') for i in range(1,7)),
}
rows = {}
hits, errors, broken = [], [], set()
GM = """()=>{window.gm=[];window.gmMode='none';window.gmDelay=300;
window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  if(o.responseType==='blob'||!o.url.includes('xx0day.com')||gmMode==='error')return o.onerror({});
  const u=new URL(o.url);let body='<html><body>nothing</body></html>';
  if(gmMode!=='none'){
   if(u.search.includes('s='))body='<html><body><a href="https://xx0day.com/demosite-26-11-24-alice-smith-xxx/">Demosite</a></body></html>';
   else{const n=gmMode==='full'?4:3;body='<div class="entry-content">'+Array.from({length:n},(_,i)=>'<img src="https://img3.pixhost.cc/images/77/f'+i+'.jpg">').join('')+'</div>';}
  }
  o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:''});
 },gmDelay);return {abort(){}};};}"""

def serve(r):
    u = urlsplit(r.request.url); path = u.path
    hits.append(r.request.url)
    if re.search(r'\.(jpg|png)$', path):
        if any(b in path for b in broken): return r.fulfill(status=404, body='')
        h = 1200 if path.endswith('scene.mp4.jpg') else 450
        return r.fulfill(content_type='image/svg+xml', body=f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="{h}"><rect width="800" height="{h}" fill="#468"/></svg>')
    if path.startswith('/torrent/'):
        i = int(path.split('/')[2])
        return r.fulfill(content_type='text/html', body='<div id="description">' + details.get(i, '<p>none</p>') + '</div>')
    if '/sort-search/' in path and 'listing' not in path:
        name = path.split('/')[2]; base = {'Alpha':100,'Bravo':200,'Carol':300}.get(name,400)
        body = ''.join(f'<tr><td class="name"><a href="/torrent/{base+k}/x/">{name} clip{k} 1080p</a></td><td class="size">1 GB</td><td class="coll-date">Dec. 25th 26</td></tr>' for k in range(3))
        return r.fulfill(content_type='text/html', body=f'<table class="table-list"><tbody>{body}</tbody></table>')
    if 'listing' in path:
        body = ''.join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">{n}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>' for i,n in rows.items())
        return r.fulfill(content_type='text/html', body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type='text/html', body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

passed = []
def ok(name): passed.append(name); print('PASS', name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which('chromium'))
    p = b.new_page(viewport=dict(width=390,height=844))
    p.set_default_timeout(10000)
    p.route('**/*', serve)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.accept())
    def boot(store=None, url='https://1337x.to/', init=None):
        p.goto(url); p.evaluate(SETUP, 0); p.evaluate(GM)
        if store: p.evaluate('s=>window.store=s', store)
        if init: p.evaluate(init)
        p.add_script_tag(content=code); p.wait_for_function('!!window.t')
    ev = p.evaluate
    scan = "async(mode)=>{if(!t.acquireLease())throw Error('lease');const j=t.ensureJob('en',mode||'all');if(!j){t.releaseLease();return null;}await t.runScan('en');return j.keys}"

    # A stop during an in-flight request must not stop the next watch.
    boot(init="()=>{const s=store.gxt_watch_state_v2;s.watchlist=['Alpha','Bravo'].map(name=>({catId:'en_series',name,region:'en'}));s.keywordItems={}}")
    ev("""()=>{const old=window.fetch;window.aborted=false;
      window.fetch=(url,opt)=>String(url).includes('Alpha')?new Promise((resolve,reject)=>{
        opt.signal.addEventListener('abort',()=>{window.aborted=true;reject(new DOMException('aborted','AbortError'))});
        setTimeout(()=>t.setWatchScanPaused('en_series::Alpha',true),15);
      }):old(url,opt)}""")
    ev(scan, 'all')
    assert ev("aborted && t.loadState().watchlist[0].scanPaused && !t.loadState().baselineKeys['en_series::Alpha'] && t.loadState().baselineKeys['en_series::Bravo']")
    ok('T1 pause cancels only the active watch and continues its neighbor')

    # ---------- Task 1
    boot(init="()=>{const s=store.gxt_watch_state_v2;s.watchlist=[['en_series','Alpha'],['en_series','Bravo'],['en_actress','Carol']].map(([catId,name])=>({catId,name,region:'en'}));s.keywordItems={}}")
    assert len(ev(scan, 'all')) == 3
    snap = "k=>{const s=t.loadState();return JSON.stringify([s.baselineKeys[k],s.keywordItems[k],s.scanInfo[k],Object.entries(s.jpScanSnapshots).filter(([x])=>x.startsWith(k)),(s.keywordItems[k]||[]).map(i=>s.items[i])])}"
    A = 'en_series::Alpha'
    before = ev(snap, A); assert '1337x:100' in before
    ev("t.go({type:'cat',catId:'en_series'})")
    p.locator(f'.gxt-name-row:has([data-key="{A}"]) [data-gxt249-manage]').click()
    p.locator('#gxt-221-modal').get_by_text('停止扫描', exact=True).click()
    assert ev("t.loadState().watchlist.find(e=>e.name==='Alpha').scanPaused") is True
    assert ev(snap, A) == before
    ev("t.gxt223WatchMenu('en_series::Alpha')")
    assert p.locator('#gxt-221-modal').get_by_text('恢复扫描', exact=True).count() == 1
    ev("t.gxt223WatchMenu('en_actress::Carol')")
    p.locator('#gxt-221-modal').get_by_text('停止扫描', exact=True).click()
    ok('T1 menu pause for series and person, data preserved')

    hits.clear()
    assert ev(scan, 'all') == ['en_series::Bravo']
    assert any('Bravo' in h for h in hits) and not any('Alpha' in h or 'Carol' in h for h in hits), hits
    ev("()=>{const s=t.loadState();s.jobs.en=t.newJob('en',['en_series::Alpha','en_series::Bravo'],'all');t.saveState(s)}")
    hits.clear(); ev(scan, 'resume')
    assert not any('Alpha' in h for h in hits) and any('Bravo' in h for h in hits)
    ev("async()=>{await t.scanRequested('single','en_series::Alpha')}")
    assert not any('Alpha' in h for h in hits)
    ok('T1 paused items excluded from incremental scan and queue, zero requests')
    keep = ev('store')
    r = ev("""async()=>{const s=t.loadState();
      for(const k of ['en_series::Alpha','en_series::Bravo'])s.scanInfo[k]={...s.scanInfo[k],status:'failed',coverage:{gap:true}};
      s.jobs.en=t.newJob('en',['en_actress::Carol'],'all');t.saveState(s);
      return [t.failureKeys(t.loadState(),'en'),t.coverageKeys(t.loadState(),'en'),t.scanOverview(t.loadState()).coverage]}""")
    assert r == [['en_series::Bravo'], ['en_series::Bravo'], 1], r
    hits.clear(); assert ev(scan, 'coverage') == ['en_series::Bravo']
    assert not any('Alpha' in h for h in hits)
    ok('T1 excluded from failure rescan and coverage/gap recheck')

    boot(keep)
    ev("t.go({type:'home'})")
    card = p.locator('[data-action=open-scan-paused]')
    assert '已停扫' in card.inner_text() and '2 项' in card.inner_text()
    card.click()
    assert p.locator('.gxt-name-row').count() == 2
    with p.expect_download() as d: ev("t.downloadBackup(t.loadState(),'t')")
    local = json.loads(Path(d.value.path()).read_text())
    cloud = json.loads(ev("new TextDecoder().decode(t.gxt252CloudSnapshot())"))
    for data in (local, cloud):
        assert sorted(e['name'] for e in data['watchlist'] if e.get('scanPaused')) == ['Alpha','Carol']
        ev("()=>{t.setWatchScanPaused('en_series::Alpha',false)}")
        assert ev("d=>t.restoreBackupData(d,'t')", data)
        assert ev("t.loadState().watchlist.find(e=>e.name==='Alpha').scanPaused") is True
    ok('T1 paused state survives reload, local and cloud backup round-trip')
    ev("t.go({type:'scan-paused'})")
    p.locator(f'[data-action=resume-watch-scan][data-key="{A}"]').click()
    assert p.locator('.gxt-name-row').count() == 1
    assert ev(snap, A) == before
    assert sorted(ev(scan, 'all')) == [A, 'en_series::Bravo']
    hist = ev("t.loadState().scanHistory[0]")
    assert hist['baselineRows'] == 0 and hist['ok'] == 2, hist
    ok('T1 resume from 已停扫 continues incrementally without full rescan')

    # ---------- Task 2
    roles = """html=>{const d=new DOMParser().parseFromString('<div id=description>'+html+'</div>','text/html');
      const l=t.previewCandidates(d,'https://1337x.to/torrent/9/a/');return t.previewRoles221(l,{source:'1337x'}).map(i=>i<0?null:l[i].src.split('/').pop())}"""
    assert ev(roles, details[501]) == ['pic2.jpg','pic3.jpg','pic4.jpg','scene.mp4.jpg']
    assert ev(roles, link('uploader_logo.png')+''.join(link(f'screenshot{i}.jpg') for i in (2,3,4))+link('collage.jpg')) == ['screenshot2.jpg','screenshot3.jpg','screenshot4.jpg','collage.jpg']
    assert ev(roles, ''.join(link(f'screenshot{i}.jpg') for i in range(1,9))+f'<img src="{H}final-collage.jpg">')[3] == 'final-collage.jpg'
    assert ev(roles, link('collage.jpg')+''.join(link(f's{i}.jpg') for i in range(3))) == ['s0.jpg','s1.jpg','s2.jpg','collage.jpg']
    ok('T2 five-image bug and late/early collage')
    assert ev(roles, ''.join(f'<a href="{H}s{i}.jpg"><img alt="sample image" src="{H}t{i}.jpg"></a>' for i in range(5))) == ['s0.jpg','s1.jpg','s2.jpg','s3.jpg']
    for s in ('javdb','sukebei','fc2db','avsox','jvsunc','bt4g','1337x'):
        assert ev("s=>t.previewRoles221([0,1,2,3,4].map(i=>({src:'https://a.example.com/'+i+'.jpg',type:'sample'})).concat([{src:'https://a.example.com/c.jpg',type:'cover'}]),{source:s})", s) == [5,0,1,2], s
    ok('T2 unified allocation on all sites')
    assert ev("['scene_watermarked.jpg','with_logo_scene2.jpg','studio-watermark-03.jpg','catalogo.jpg','brazzers_01.jpg'].some(f=>t.gxt2027Noise('https://a.example.com/'+f))") is False
    assert ev("['uploader_logo.png','mylogo.png','ad_banner.jpg','placeholder.jpg','removed.png'].every(f=>t.gxt2027Noise('https://a.example.com/'+f))")
    assert ev(roles, link('scene_with_logo.jpg')+link('b.jpg'))[0] == 'scene_with_logo.jpg'
    assert ev("t.previewRoles221(['http://a.example.com/x.jpg','https://www.a.example.com/x.jpg?w=300','https://t3.pixhost.cc/thumbs/1/y.jpg','https://img3.pixhost.cc/images/1/y.jpg'].map(src=>({src,type:'sample'})),{source:'javdb'})") == [0,2,-1,-1]
    ok('T2 noise and duplicates filtered, watermarked stills kept')

    rows.clear(); rows[501] = 'Fixture one'; rows[503] = 'Fixture three'
    broken.add('bad1.jpg')
    boot(url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.click('#gxt-title-mode')
    g = p.locator('[data-gxt-inline-preview="501"]')
    g.locator('img').wait_for()
    assert g.locator('[data-gxt-slot]:disabled').count() == 0
    assert g.locator('[data-gxt2027-note]').count() == 0
    g.locator('[data-gxt-slot="4"]').click()
    p.wait_for_function("document.querySelector('[data-gxt-inline-preview=\"501\"] img').src.endsWith('scene.mp4.jpg')")
    g3 = p.locator('[data-gxt-inline-preview="503"]')
    p.wait_for_function("document.querySelector('[data-gxt-inline-preview=\"503\"] img')?.src.endsWith('bad2.jpg')")
    assert g3.locator('[data-gxt-slot="1"]').get_attribute('aria-pressed') == 'true'
    broken.add('bad3.jpg')
    g3.locator('[data-gxt-slot="2"]').click()
    p.wait_for_function("document.querySelector('[data-gxt-inline-preview=\"503\"] img').src.endsWith('bad4.jpg')")
    assert 'bad1.jpg' in json.dumps(ev("store['gxt201-preview:1337x:503']"))
    ok('T2 native list shows four slots; default and switched failures fail over')
    broken.clear()
    boot(ev('store'), url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.wait_for_function("document.querySelector('[data-gxt-inline-preview=\"503\"] img')?.src.endsWith('bad1.jpg')")
    ok('T2 transient failure not permanently excluded')

    old = ev('store')
    old['gxt201-preview:1337x:501'] = {'linked205':True,'sourceOrder207':True,'complete':2,'at':old['gxt201-preview:1337x:501']['at'],'preferred':H+'pic3.jpg',
        'images':[{'src':H+n,'link':H+n,'thumb':''} for n in ('uploader_logo.png','pic2.jpg','pic3.jpg')]}
    boot(old, url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.wait_for_function("document.querySelector('[data-gxt-inline-preview=\"501\"] img')?.src.endsWith('pic3.jpg')")
    c = ev("store['gxt201-preview:1337x:501']")
    assert c['all2027'] and c['preferred'] == H+'pic3.jpg' and len(c['images']) == 4, c
    ok('T2 old truncated cache re-evaluated, calibration kept')

    # ---------- Task 3
    mount = """async([id,title])=>{document.getElementById('box')?.remove();const s=document.createElement('div');s.id='box';document.body.prepend(s);
      window.done=t.gxt201MountPreview(s,{url:'https://1337x.to/torrent/'+id+'/a/',source:'1337x',title:title||'Demosite 26 11 24 Alice Smith 1080p'});}"""
    note = "()=>document.querySelector('#box [data-gxt2027-note]')?.textContent||''"
    def wait_note(txt): p.wait_for_function("x=>(document.querySelector('#box [data-gxt2027-note]')?.textContent||'')===x", arg=txt)
    boot(); ev("gmMode='none'"); ev(mount, [601, None]); wait_note('补图中 · xx0day.com'); wait_note('未找到')
    boot(); ev("gmMode='error'"); ev(mount, [602, None]); wait_note('补图中 · xx0day.com'); wait_note('搜索异常')
    boot(); ev("gmMode='part'"); ev(mount, [603, None]); wait_note('补图 · xx0day.com ｜ 3/4')
    assert ev("()=>{const i=document.querySelector('#box img').getBoundingClientRect(),n=document.querySelector('#box [data-gxt2027-note]').getBoundingClientRect();return n.top>=i.bottom-1}")
    boot(); ev("gmMode='full'"); ev(mount, [604, None]); wait_note('补图 · xx0day.com')
    assert '补图成功' not in p.inner_text('#box')
    p.click('#box [data-gxt-slot="4"]'); p.wait_for_function("document.querySelector('#box img').src.endsWith('f3.jpg')"); wait_note('补图 · xx0day.com')
    ev(mount, [501, None]); ev("window.done"); assert ev(note) == ''
    ok('T3 status 补图中/未找到/搜索异常/3/4/complete/original')

    mixed = """async()=>{document.getElementById('box')?.remove();const s=document.createElement('div');s.id='box';document.body.prepend(s);
      const it={url:'https://1337x.to/torrent/700/a/',source:'1337x',title:'x',slot:s};s.dataset.gxt201Record='1337x:700';
      const H='https://img.example.com/';
      const l=[{src:H+'m1.jpg',type:'cover'},{src:H+'m2.jpg',type:'sample',fallback2012:true,fb2016Source:'xx0day-post'},{src:H+'m3.jpg',type:'sample',fallback2012:true,fb2016Source:'official-still'},{src:H+'m4.jpg',type:'full',origin2027:'Blogjav'},{src:H+'m5.jpg',type:'sample',origin2027:'JAVStore'},{src:H+'m6.jpg',type:'sample'}];
      const img=new Image();img.src=l[0].src;s.append(img);await img.decode();window.it=it;t.gxt200PreviewControls(it,l,s,img,null,undefined,0,false,true);}"""
    boot(); ev(mixed)
    for n, txt in ((2,'补图 · xx0day.com'),(3,'补图 · JacquieEtMichelTV'),(4,'补图 · Blogjav'),(1,'')):
        p.click(f'#box [data-gxt-slot="{n}"]'); wait_note(txt)
    broken.add('m2.jpg'); ev("document.querySelector('#box [data-gxt200-preview-controls]').drop2027(new Set(['https://img.example.com/m2.jpg']))")
    p.click('#box [data-gxt-slot="2"]'); wait_note('补图 · JacquieEtMichelTV')
    p.click('#box [data-gxt-slot="3"]'); wait_note('补图 · JAVStore')
    broken.clear()
    ev("()=>{const bar=document.querySelector('#box [data-gxt200-preview-controls]');bar.images222.forEach(x=>{if(x.src.endsWith('m5.jpg'))x.fourthLock224=true});bar.syncRoles224();bar.selectSource('https://img.example.com/m5.jpg')}")
    assert p.get_attribute('#box [data-gxt-slot="4"]','aria-pressed') == 'true'; wait_note('补图 · JAVStore')
    ok('T3 per-image origin follows switching, failover and calibration')

    ev("()=>{t.gxt2027SetStatus(it,'none')}"); wait_note('补图 · JAVStore')
    ev("()=>{t.gxt2027SetStatus(it,'running')}"); wait_note('补图 · JAVStore ｜ 补图中')
    ev("()=>{t.gxt2027SetStatus(it,'error')}"); wait_note('补图 · JAVStore')
    ev("t.gxt2027Flush()")
    with p.expect_download() as d: ev("t.downloadBackup(t.loadState(),'t')")
    local = json.loads(Path(d.value.path()).read_text())
    cloud = json.loads(ev("new TextDecoder().decode(t.gxt252CloudSnapshot())"))
    look = "t.gxt2027Origin({src:'https://img.example.com/m4.jpg'},{url:'https://1337x.to/torrent/700/a/',source:'1337x'})"
    boot(ev('store')); assert ev(look) == 'Blogjav'
    for data in (local, cloud):
        boot(); assert ev(look) == ''
        assert ev("d=>t.restoreBackupData(d,'t')", data); assert ev(look) == 'Blogjav'
    ok('T3 origin persists across reload, local and cloud restore')

    hist_init = """()=>{const H='https://img.example.com/';
      store['gxt-preview-fallback-2014']={a:{at:1,images:[{src:H+'h1.jpg',link:H+'h1.jpg',fallback2012:true}]}};
      store['gxt-preview-fallback-2016']={a:{at:1,images:[{src:H+'h2.jpg',link:H+'h2.jpg',fallback2012:true},{src:H+'h3.jpg',link:'https://www.jacquieetmicheltv.net/v/1',fallback2012:true}]}};
      store['gxt-jvs2019-collage']={'avsox|x|y':{at:1,collage:'https://img2.javstore.net/a_s.jpg',url:'https://javstore.net/1-a-pn.html'},'avsox|z|y':{at:1,collage:'https://img3.pixhost.cc/images/5/z.jpg',url:'https://javstore.net/2-a-pn.html'}};
      store['gxt201-preview:1337x:800']={images:[{src:H+'h1.jpg'}],preferred:H+'h1.jpg',complete:2,at:Date.now(),linked205:true,sourceOrder207:true,all2027:true};}"""
    boot(init=hist_init); hits.clear()
    res = ev("""()=>{const H='https://img.example.com/',w={url:'https://1337x.to/torrent/800/a/',source:'1337x'},a={url:'https://avsox.click/cn/movies/abc',source:'avsox'},j={url:'https://javstore.net/9-a-pn.html',source:'jvsunc'};
      const o=t.gxt2027Origin;return [
      o({src:H+'h1.jpg'},w),o({src:H+'h2.jpg'},w),o({src:H+'h3.jpg'},w),o({src:H+'h9.jpg',fallback2012:true},w),o({src:'https://img3.pixhost.cc/images/1/q.jpg'},w),
      o({src:'https://img2.javstore.net/a_s.jpg',source:'jvsunc',url:'https://javstore.net/1-a-pn.html',hint:'contact sheet 全片预览'},a),
      o({src:'https://img3.pixhost.cc/images/5/z.jpg'},a),
      o({src:'https://cf.javfree.me/q.jpg',source:'avsox',url:'https://blogjav.net/post/'},a),
      o({src:'https://www.caribbeancom.com/moviepages/1/images/l_l.jpg',source:'avsox',url:a.url},a),
      o({src:'https://img2.javstore.net/b.jpg',source:'jvsunc',url:j.url},j),
      o({src:'https://cf.javfree.me/q.jpg',source:'avsox',url:'https://blogjav.net/post/'},j),
      t.gxt2027AnySite(t.knownCoverUrl('carib 010125-001')),t.gxt2027AnySite(t.knownCoverUrl('1pondo 010125_001')),t.gxt2027AnySite(t.knownCoverUrl('pacopaco 010125_001'))]}""")
    assert res == ['xx0day.com','来源未知','JacquieEtMichelTV','来源未知','','JAVStore','来源未知','Blogjav','','','Blogjav','Caribbeancom','1Pondo','Pacopacomama'], res
    # A newer native gallery can share the exact same file with an old provider.
    assert ev("""()=>{const src='https://img.example.com/h1.jpg',it={url:'https://1337x.to/torrent/801/demo/',source:'1337x'};
      const doc=new DOMParser().parseFromString('<div id="description"><img src="'+src+'"></div>','text/html');
      return t.gxt2027Origin(t.previewCandidates(doc,it.url)[0],it)}""")== ''
    assert ev("""()=>t.gxt2027Origin({src:'https://img.example.com/unattributed.jpg',url:'https://avsox.click/movies/x',source:'jvsunc'},
      {url:'https://avsox.click/movies/x',source:'avsox'})""")=='来源未知'
    # Back up before any new-version render stamps the legacy file.
    old_origins=ev("t.previewBackup222()")
    assert 'xx0day.com' in old_origins['gxt2027-origins']['1337x:800']['o'].values()
    ev(mount, [800, 'plain']); wait_note('补图 · xx0day.com ｜ 1/4')
    # 2.0.30: a pre-2.0.30 1337x cache missing slots is re-read from its own detail page once; no backfill source is queried.
    assert sum('/torrent/800/' in h for h in hits) <= 1 and ev('gm.length') == 0, hits
    assert ev("store['gxt201-preview:1337x:800'].preferred") == H+'h1.jpg'
    ok('T3 historical origin recovery without backfill requests (at most one origin detail re-read)')

    boot(init="""()=>{const s=store.gxt_watch_state_v2;const d=new Date(Date.now()+28800000).toISOString().slice(0,10);
      s.watchlist=[{catId:'en_series',name:'demo',region:'en'}];s.items={'1337x:604':{title:'Demosite 26 11 24 Alice Smith 1080p',source:'1337x',region:'en',url:'https://1337x.to/torrent/604/a/',isNew:true,seen:false,addedAt:Date.now(),date:d}};s.keywordItems={'en_series::demo':['1337x:604']}}""")
    ev("gmMode='part';gmDelay=20")
    for v in ('library205','unread','recent-updates'):
        ev("v=>t.go({type:v})", v)
        if '显示图' in p.inner_text('#gxt-title-mode'): p.click('#gxt-title-mode')
        p.locator('#gxt-root [data-gxt2027-note]').first.wait_for()
        p.wait_for_function("document.querySelector('#gxt-root [data-gxt2027-note]')?.textContent==='补图 · xx0day.com ｜ 3/4'")
    ev("t.go({type:'recent-updates'})")
    p.locator('#gxt-root [data-action=unread-save]').first.evaluate('e=>e.click()')
    ev("t.go({type:'collection'})")
    p.wait_for_function("document.querySelector('#gxt-root [data-gxt2027-note]')?.textContent==='补图 · xx0day.com ｜ 3/4'")
    ok('T3 same label in library, unread, recent and favorites')
    assert not errors, errors
    print('ALL', len(passed), 'CASES PASSED')
    b.close()
