"""2.0.36-grok regression: JetM.TV failed origin images stay out of the backfill
and 2/3/4 background fill still runs; JP official stills require an explicit studio.
Offline Chromium, non-adult SVG fixtures."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2\.0\.48-grok\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.48-grok/watch-monitor.user.js" in raw

names = "knownOfficialStillsSpec,jvs2017Resolve,jvs2017Code,fb2012AfterDraw,fb2012Normalize,drawPreview,gxt201PreviewData"
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

GM = """()=>{window.gm=[];window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  if(o.responseType==="blob")return o.onerror({});
  const u=new URL(o.url);
  if(u.hostname.endsWith("caribbeancom.com")&&u.pathname.includes("/images/l/")){
   return o.onload({status:200,responseText:"",finalUrl:o.url,responseHeaders:"content-type: image/jpeg"});
  }
  if(u.hostname.endsWith("1pondo.tv")&&u.pathname.includes("/movie_gallery/")){
   return o.onload({status:200,responseText:JSON.stringify({Rows:[
    {Img:"movie_gallery/sample/122826_001/pub1.jpg",Protected:false},
    {Img:"movie_gallery/sample/122826_001/pub2.jpg",Protected:false}
   ]}),finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("pacopacomama.com")&&u.pathname.includes("/movie_gallery/")){
   return o.onload({status:200,responseText:JSON.stringify({Rows:[
    {Img:"movie_gallery/sample/122826_100/p1.jpg",Protected:false}
   ]}),finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("10musume.com")&&u.pathname.includes("/movie_gallery/")){
   return o.onload({status:200,responseText:JSON.stringify({Rows:[
    {Img:"movie_gallery/sample/122826_01/m1.jpg",Protected:false}
   ]}),finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("javstore.net")||u.hostname.endsWith("blogjav.net")){
   return o.onload({status:200,responseText:"<html><body></body></html>",finalUrl:o.url,responseHeaders:""});
  }
  o.onerror({});
 },20);return {abort(){}};};}"""

JETM = "JetM.TV 26 12 21 Alice Martin 1080p"
ORIGIN = '<img src="https://img.example.com/fr_fail1.jpg"><img src="https://img.example.com/fr_fail2.jpg">'
TWO_OK = '<img src="https://img.example.com/fr_ok1.jpg"><img src="https://img.example.com/fr_ok2.jpg">'
rows = {}
details = {801: ORIGIN, 802: TWO_OK}
hits, errors = [], []

def svg(w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>'

def serve(r):
    url = r.request.url
    u = urlsplit(url)
    hits.append(url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        if "fr_fail" in u.path:
            return r.fulfill(status=404, body="missing")
        if "collage" in u.path:
            return r.fulfill(content_type="image/svg+xml", body=svg(1600, 1200))
        return r.fulfill(content_type="image/svg+xml", body=svg(800, 450))
    if u.path.startswith("/torrent/"):
        i = int(u.path.split("/")[2])
        return r.fulfill(content_type="text/html", body='<div id="description">' + details.get(i, "<p>none</p>") + "</div>")
    if "listing" in u.path:
        body = "".join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">{JETM}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 21st 26</td></tr>' for i in rows)
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

SEED = "()=>{const key='jacquieetmicheltv|261221|alice-martin|v16';const H='https://img.example.com/';\nstore['gxt-preview-fallback-2019']={[key]:{at:Date.now(),images:[\n{src:H+'jetm_cover.jpg',fallback2012:true,fb2016Source:'official',type:'cover',fb2019Four:true},\n{src:H+'jetm_still1.jpg',fallback2012:true,fb2016Source:'official-still',type:'sample',fb2019Four:true},\n{src:H+'jetm_still2.jpg',fallback2012:true,type:'sample',fb2019Four:true},\n{src:H+'jetm_collage.jpg',fallback2012:true,type:'full',fb2019Four:true}]}};}"

def ok(name):
    print("PASS", name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(15000)
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))

    def boot(store=None, url="https://avsox.click/", pre=None):
        p.goto(url)
        p.evaluate(SETUP, 0)
        p.evaluate(GM)
        if store:
            p.evaluate("s=>window.store=s", store)
        if pre:
            p.evaluate(pre)
        p.add_script_tag(content=code)
        p.wait_for_function("!!window.t")

    ev = p.evaluate
    boot()
    spec = ev("""()=>{
      const code={code:'122826-001',kind:'date',key:'date:122826:001'};
      const none=t.knownOfficialStillsSpec({code:'122826_001',title:'122826_001 Demo'},code,'');
      const pon=t.knownOfficialStillsSpec({code:'122826_001',title:'122826_001 Demo'},code,'1pondo');
      const pon2=t.knownOfficialStillsSpec({code:'122826_001',title:'一本道 122826_001'},code,'');
      const car=t.knownOfficialStillsSpec({code:'122826-001',title:'Caribbeancom 122826-001'},{code:'122826-001'},'caribbeancom');
      const car2=t.knownOfficialStillsSpec({title:'カリビアン 122826-001'},{code:'122826-001'},'');
      const prem=t.knownOfficialStillsSpec({code:'122826_001',title:'122826_001 Demo',series:'caribbeancompr'},code,'caribbeancompr');
      const paco=t.knownOfficialStillsSpec({code:'122826_100',title:'122826_100 Demo'},{code:'122826-100'},'pacopacomama');
      const mus=t.knownOfficialStillsSpec({code:'122826_01',title:'122826_01 Demo'},{code:'122826-01'},'10musume');
      const dashBlind=t.knownOfficialStillsSpec({code:'122826-001',title:'122826-001 Demo'},{code:'122826-001'},'');
      return {none,pon,pon2,car,car2,prem,paco,mus,dashBlind};
    }""")
    assert spec["none"] is None, spec
    assert spec["dashBlind"] is None, spec
    assert spec["pon"] and spec["pon"]["site"] == "1Pondo" and spec["pon"]["code"] == "122826_001", spec
    assert spec["pon2"] and spec["pon2"]["site"] == "1Pondo" and spec["pon2"]["code"] == "122826_001", spec
    assert spec["car"] and spec["car"]["site"] == "Caribbeancom" and spec["car"]["code"] == "122826-001", spec
    assert spec["car2"] and spec["car2"]["site"] == "Caribbeancom", spec
    assert spec["prem"] and spec["prem"]["site"] == "Caribbeancompr" and spec["prem"]["code"] == "122826_001", spec
    assert spec["paco"] and spec["paco"]["site"] == "Pacopacomama", spec
    assert spec["mus"] and spec["mus"]["site"] == "10musume", spec
    ok("knownOfficialStillsSpec requires explicit studio and never guesses Caribbeancom from a dash")

    poisoned = ev("""async ()=>{
      const item={code:'122826_001',title:'122826_001 Demo',url:'https://avsox.click/cn/movie/poison1',source:'avsox',missingStills224:2};
      const code=t.jvs2017Code('122826_001');
      const key='avsox-original223|'+code.key+'||'+encodeURIComponent('122826_001 Demo');
      const alt='avsox-original223|'+code.key+'|';
      const entry={at:Date.now(),checked225:true,blog225:true,collage:'',url:'https://www.caribbeancom.com/moviepages/122826-001/index.html',
        originals:[{src:'https://www.caribbeancom.com/moviepages/122826-001/images/l/001.jpg',type:'sample',officialSample224:true,origin2027:'Caribbeancom',url:'https://www.caribbeancom.com/moviepages/122826-001/index.html'}],
        extra:['https://www.caribbeancom.com/moviepages/122826-001/images/l/001.jpg']};
      store['gxt-jvs2019-collage']={[key]:entry,[alt]:entry,[alt+'|poison1']:entry};
      const res=await t.jvs2017Resolve(item);
      const srcs=(res?.originals||[]).map(x=>x.src);
      const saved=t.gxt201PreviewData({...item,url:item.url},[{src:'https://www.caribbeancom.com/moviepages/122826-001/images/l/002.jpg',origin2027:'Caribbeancom',officialSample224:true},{src:'https://img.example.com/keep.jpg'}]);
      return {code,srcs,keys:Object.keys(store['gxt-jvs2019-collage']||{}),saved:saved.images.map(x=>x.src),gm:gm.slice()};
    }""")
    assert not any("caribbeancom.com" in s for s in poisoned["srcs"]), poisoned
    assert not any("caribbeancom.com" in s for s in poisoned["saved"]), poisoned
    assert any(s.endswith("keep.jpg") for s in poisoned["saved"]), poisoned
    ok("poisoned 122826_001 cache with caribbeancom.com stills is invalidated")

    rows.clear(); rows[801] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", pre=SEED)
    p.click("#gxt-title-mode")
    p.wait_for_timeout(1800)
    failed = ev("""async ()=>{
      const row=[...document.querySelectorAll('tr')].find(r=>[...r.querySelectorAll('a')].some(x=>(x.getAttribute('href')||x.getAttribute('data-gxt-href')||'').includes('/torrent/801/')));
      const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const cell=row.querySelector('td.name')||row;
      const item={row,title:a,cell,id:'801',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en',fullId:'1337x:801'};
      const info=t.fb2012Normalize(a.textContent);
      const H='https://img.example.com/';
      const four=[
        {src:H+'jetm_cover.jpg',fallback2012:true,fb2016Source:'official',type:'cover',fb2019Four:true},
        {src:H+'jetm_still1.jpg',fallback2012:true,fb2016Source:'official-still',type:'sample',fb2019Four:true},
        {src:H+'jetm_still2.jpg',fallback2012:true,type:'sample',fb2019Four:true},
        {src:H+'jetm_collage.jpg',fallback2012:true,type:'full',fb2019Four:true}
      ];
      store['gxt-preview-fallback-2019']={[info.key]:{at:Date.now(),images:four}};
      const origin=[
        {src:H+'fr_fail1.jpg',link:H+'fr_fail1.jpg',thumb:''},
        {src:H+'fr_fail2.jpg',link:H+'fr_fail2.jpg',thumb:''}
      ];
      item.cell.querySelector('[data-gxt-inline-preview]')?.remove();
      item.cell.querySelector('[data-gxt200-preview-controls]')?.remove();
      const outcome=await t.drawPreview(item,origin,undefined,null);
      const before=(item.cell.querySelector('[data-gxt200-preview-controls]')?.images222||[]).map(x=>x.src);
      const out=await t.fb2012AfterDraw(item,origin,outcome,undefined,null);
      await new Promise(r=>setTimeout(r,2500));
      const g=item.cell.querySelector('[data-gxt-inline-preview]');
      const list=(g?.querySelector('[data-gxt200-preview-controls]')?.images222||[]).map(x=>x.src);
      return {outcome,out,before,list,key:info.key,xxOnly:!!info.xxOnly,state:g?.dataset?.gxtLoadState||'',cache:store['gxt-preview-fallback-2019'],connected:item.cell.isConnected,href:a.getAttribute('href'),saved:a.getAttribute('data-gxt-href'),dbg:window.__dbg2036,rowHasCell:row.contains(item.cell),rowHasTitle:row.contains(a),html:item.cell.innerHTML.slice(0,400)};
    }""")
    assert failed["outcome"] == "failed", failed
    assert not any("fr_fail" in s for s in failed["list"]), failed
    assert any("jetm_" in s for s in failed["list"]), failed
    assert sum("jetm_" in s for s in failed["list"]) >= 4, failed
    ok("JetM failed origin images are removed and background fill completes 4 backfill slots")

    rows.clear(); rows[802] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", pre=SEED)
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="802"] img').wait_for()
    p.wait_for_timeout(800)
    partial = ev("""async ()=>{
      const row=[...document.querySelectorAll('tr')].find(r=>[...r.querySelectorAll('a')].some(x=>(x.getAttribute('href')||x.getAttribute('data-gxt-href')||'').includes('/torrent/802/')));
      const g0=row.querySelector('[data-gxt-inline-preview]');
      const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const item={row,title:a,cell:g0.parentElement,id:'802',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en',fullId:'1337x:802'};
      const info=t.fb2012Normalize(a.textContent);
      const H='https://img.example.com/';
      const four=[
        {src:H+'jetm_cover.jpg',fallback2012:true,fb2016Source:'official',type:'cover',fb2019Four:true},
        {src:H+'jetm_still1.jpg',fallback2012:true,fb2016Source:'official-still',type:'sample',fb2019Four:true},
        {src:H+'jetm_still2.jpg',fallback2012:true,type:'sample',fb2019Four:true},
        {src:H+'jetm_collage.jpg',fallback2012:true,type:'full',fb2019Four:true}
      ];
      store['gxt-preview-fallback-2019']={[info.key]:{at:Date.now(),images:four}};
      const H0='https://img.example.com/';
      const origin=[{src:H0+'fr_ok1.jpg',link:H0+'fr_ok1.jpg',thumb:''},{src:H0+'fr_ok2.jpg',link:H0+'fr_ok2.jpg',thumb:''}];
      g0.querySelector('[data-gxt200-preview-controls]')?.remove();
      g0.remove();
      await t.drawPreview(item,origin,undefined,null);
      const out=await t.fb2012AfterDraw(item,origin,'shown',undefined,null);
      await new Promise(r=>setTimeout(r,2500));
      const g=item.cell.querySelector('[data-gxt-inline-preview]');
      const list=(g?.querySelector('[data-gxt200-preview-controls]')?.images222||[]).map(x=>x.src);
      return {out,list,origin:origin.map(x=>x.src)};
    }""")
    assert any("jetm_still" in s or "jetm_collage" in s for s in partial["list"]), partial
    ok("JetM needPartial still schedules fb2020ScheduleCell and fills later slots")

    assert not errors, errors
    b.close()
print("ALL 2.0.36-grok TESTS PASSED")
