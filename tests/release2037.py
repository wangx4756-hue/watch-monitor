"""2.0.37-grok regression: JetM.TV HTTP 200 ImageVenue placeholders are replaced
by the complete backfill; other 1337x posts resolve ImageVenue viewer images.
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

names = "gxt201ImageCandidates,gxt201PreviewData,fb2012AfterDraw,fb2012Normalize,fb2012TinyImage,drawPreview,previewRoles221,previewCandidates,gxt2034NeedsViewer,gxt2034ResolveViewer,gxt2034ViewerImage,gxt2034ViewerHost,gxt2034ThumbLike,fb2020ApplyImages"
hook = r"""
 cacheProbe:()=>{let details=0,external=0;fetchDetailShared=async url=>{details++;return {url,doc:new DOMParser().parseFromString('<div id="description"><a href="https://img.example.com/origin.jpg"><img src="https://img.example.com/origin.jpg"></a></div>','text/html')}};gxt2027Lookup=async()=>{external++;return []};return ()=>[details,external]},
 configure:(options,four)=>{
  window.calls2037=[];window.lookups2037=0;
  fb2012Memory.delete(options.key);
  fb2012Lookup=async()=>{window.lookups2037++;return options.empty?[]:four.slice(0,1).map(x=>({...x}));};
  const original=fb2020ScheduleCell;
  fb2020ScheduleCell=(item,images)=>{window.calls2037.push((images||[]).map(x=>x.src));return original(item,images);};
  fb2018WithCollage=async()=>four.map(x=>({...x}));
  if(options.originOnly)gxt2029ItemStrategy=()=>"origin-only";
 }
"""
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "," + hook + "};" + raw[cut:]

JETM = "JetM.TV 26 12 21 Alice Martin 1080p"
OTHER = "Other Studio 26 12 21 Bob Stone 1080p"
title = JETM
THUMB = "https://cdn-thumbs.imagevenue.com/86/a1/b8/ME12345_t.jpg"
VIEWER = "https://www.imagevenue.com/ME12345"
FULL = "https://cdn-images.imagevenue.com/86/a1/b8/ME12345.jpg"
VIEWER_HTML = (
    '<html><head><meta property="og:image" content="' + THUMB + '"></head><body>'
    '<img src="https://imagevenue.com/images/logo_light.png">'
    '<img id="main-image" src="' + FULL + '"></body></html>'
)
errors = []

def svg(w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>'

def serve(r):
    u = urlsplit(r.request.url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        if u.hostname == "cdn-thumbs.imagevenue.com":
            return r.fulfill(status=200, content_type="image/svg+xml", body=svg(400, 400))
        if "collage" in u.path:
            return r.fulfill(content_type="image/svg+xml", body=svg(1600, 1200))
        return r.fulfill(content_type="image/svg+xml", body=svg(800, 450))
    if u.path.startswith("/torrent/"):
        body = f'<div id="description"><a href="{VIEWER}"><img src="{THUMB}"></a></div>'
        return r.fulfill(content_type="text/html", body=body)
    if "listing" in u.path:
        body = f'<tr><td class="name"><a href="/torrent/801/demo/">{title}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 21st 26</td></tr>'
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(15000)
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))

    def boot(direct=False):
        p.goto("https://1337x.to/sort-search/listing/time/desc/1/")
        p.evaluate(SETUP, 0)
        p.evaluate("""html=>{window.gm=[];window.GM_xmlhttpRequest=o=>{gm.push(o.url);
          setTimeout(()=>{if(o.url==='https://www.imagevenue.com/ME12345')return o.onload({status:200,responseText:html,finalUrl:o.url,responseHeaders:''});o.onerror({});},10);
          return {abort(){}};};}""", VIEWER_HTML)
        p.add_script_tag(content=code)
        p.wait_for_function("!!window.t")
        # The legacy scenario requires an existing original gallery. Seed it with
        # automatic supplements switched off, then restore the normal setting.
        if title==JETM:
            if direct:
                p.evaluate("""t.configure({key:'direct'},[{src:'https://img.example.com/jetm_cover.jpg',type:'cover',fallback2012:true,fb2019Four:true}])""")
            else:
                p.evaluate("store.gxt_watch_state_v2.autoBackfill=false")
        p.click("#gxt-title-mode")
        p.locator('[data-gxt-inline-preview="801"] img').wait_for()
        p.wait_for_timeout(300)
        if title==JETM and not direct:
            p.evaluate("store.gxt_watch_state_v2.autoBackfill=true")

    RUN = r"""async options=>{
      const row=[...document.querySelectorAll('tr')].find(r=>[...r.querySelectorAll('a')].some(x=>(x.getAttribute('href')||x.getAttribute('data-gxt-href')||'').includes('/torrent/801/')));
      const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const cell=row.querySelector('[data-gxt-inline-preview]').parentElement;
      const item={row,title:a,cell,id:'801',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en',fullId:'1337x:801'};
      const info=t.fb2012Normalize(a.textContent);
      const H='https://img.example.com/';
      const four=[
        {src:H+'jetm_cover.jpg',fallback2012:true,fb2016Source:'official',type:'cover'},
        {src:H+'jetm_still1.jpg',fallback2012:true,fb2016Source:'official-still',type:'sample',fb2019Four:true},
        {src:H+'jetm_still2.jpg',fallback2012:true,fb2016Source:'official-still',type:'sample',fb2019Four:true},
        {src:'https://xx0day.com/jetm_collage.jpg',fallback2012:true,type:'full',fb2019Four:true}
      ];
      t.configure({...options,key:info.key},four);
      const origin=Array.from({length:options.count||2},(_,i)=>options.good?
        {src:'https://img.example.com/good'+i+'.jpg',link:'https://img.example.com/good'+i+'.jpg',thumb:'',...(i===3?{type:'full'}:{})}:
        {src:'https://cdn-thumbs.imagevenue.com/86/a1/b8/ME1234'+i+'_t.jpg',link:'https://www.imagevenue.com/ME1234'+i,thumb:''});
      cell.querySelector('[data-gxt-inline-preview]')?.remove();
      cell.querySelector('[data-gxt200-preview-controls]')?.remove();
      const outcome=await t.drawPreview(item,origin,undefined,null);
      const initial=cell.querySelector('[data-gxt-inline-preview] img');
      const tiny=t.fb2012TinyImage(initial),width=initial?.naturalWidth;
      const roles=t.previewRoles221(origin,item).filter(i=>i>=0).length;
      const snapshot=()=>{
        const g=cell.querySelector('[data-gxt-inline-preview]');
        const bar=g?.querySelector('[data-gxt200-preview-controls]');
        return {list:(bar?.images222||[]).map(x=>x.src),shown:g?.querySelector('img')?.currentSrc||'',
          buttons:[...(bar?.querySelectorAll('button')||[])].map(x=>x.textContent).filter(x=>/^\d+$/.test(x))};
      };
      await t.fb2012AfterDraw(item,origin,outcome,undefined,null);
      const immediate=snapshot();
      await new Promise(r=>setTimeout(r,options.wait||1800));
      const final=snapshot();
      const g=cell.querySelector('[data-gxt-inline-preview]');
      if(!options.empty&&!options.originOnly&&!options.good&&g){
        t.fb2020ApplyImages({kind:'cell',host:g,item,images:four.slice(0,1)},four);
      }
      await new Promise(r=>setTimeout(r,100));
      return {outcome,tiny,width,roles,immediate,final,after:snapshot(),calls:window.calls2037,lookups:window.lookups2037};
    }"""

    expected = ["https://img.example.com/jetm_cover.jpg", "https://img.example.com/jetm_still1.jpg",
                "https://img.example.com/jetm_still2.jpg", "https://xx0day.com/jetm_collage.jpg"]

    for series in ('JacquieEtMichelTV','JM.TV','FreeUseFantasy','Other Studio JetM.TV'):
        title=series+' 26 12 21 Alice Martin 1080p'
        boot()
        assert p.evaluate('gm.includes("https://www.imagevenue.com/ME12345") && !gm.some(u=>/xx0day|jacquie/i.test(u))'), (series,p.evaluate('gm'))
        assert p.locator('[data-gxt-inline-preview="801"] img').first.get_attribute('src')==FULL,series
    print('PASS 1337 non-JetM series use the single working original without supplements')
    cached=p.evaluate("""async()=>{
      const it={url:'https://1337x.to/torrent/818/demo/',source:'1337x',title:'JacquieEtMichelTV 26 12 21 Alice Martin'};
      const old=[{src:'https://img.example.com/old.jpg',fallback2012:true}];
      t.gxt201PreviewData(it,old,undefined,true);
      const counts=t.cacheProbe();
      const first=await t.gxt201ImageCandidates(it),second=await t.gxt201ImageCandidates(it);
      return [...counts(),first[0].src,second[0].src]
    }""")
    assert cached==[1,0,'https://img.example.com/origin.jpg','https://img.example.com/origin.jpg'],cached
    print('PASS internal JacquieEtMichelTV supplement-only cache rechecked once and original reused')
    title=JETM
    boot(direct=True)
    assert p.locator('[data-gxt-inline-preview="801"] img').first.get_attribute('src')==expected[0]
    assert p.evaluate("lookups2037===1&&!gm.some(x=>x.includes('imagevenue.com'))")
    print('PASS JetM direct list uses one supplement lookup and no ImageVenue request')
    for count in (2, 4):
        boot()
        r = p.evaluate(RUN, {"count": count})
        assert r["outcome"] == "shown" and not r["tiny"] and r["width"] == 400, r
        if count == 4:
            assert r["roles"] >= 4, r
        assert r["calls"], r
        for state in ("immediate", "final", "after"):
            assert not any("imagevenue" in s for s in r[state]["list"]), (state, r)
        assert all("imagevenue" not in s for call in r["calls"] for s in call), r
        assert r["immediate"]["list"] == expected[:1], r
        assert r["final"]["list"] == expected, r
        assert r["after"]["list"] == expected, r
        assert r["final"]["buttons"] == ["1", "2", "3", "4"], r
        assert "imagevenue" not in r["final"]["shown"], r
        print(f"PASS JetM {count} HTTP 200 ImageVenue placeholders replaced by cover, stills and xx0day collage")

    boot()
    r = p.evaluate(RUN, {"count": 2, "empty": True, "wait": 200})
    assert len(r["final"]["list"]) == 2 and all("imagevenue.com" in s for s in r["final"]["list"]), r
    print("PASS JetM keeps origin images when backfill returns nothing")

    boot()
    r = p.evaluate(RUN, {"count": 4, "originOnly": True, "wait": 200})
    assert r["lookups"] == 0 and len(r["final"]["list"]) == 4 and all("imagevenue.com" in s for s in r["final"]["list"]), r
    print("PASS JetM origin-only strategy is preserved")

    boot()
    r = p.evaluate(RUN, {"count": 4, "good": True, "wait": 200})
    assert r["lookups"] == 0 and len(r["final"]["list"]) == 4 and all("good" in s for s in r["final"]["list"]), r
    print("PASS complete JetM origin gallery without ImageVenue is unchanged")

    title = OTHER
    boot()
    r = p.evaluate("""async ({thumb,viewer,full})=>{
      const doc=new DOMParser().parseFromString('<div id="description"><a href="'+viewer+'"><img src="'+thumb+'"></a></div>','text/html');
      const candidates=t.previewCandidates(doc,'https://1337x.to/torrent/801/demo/');
      const data=candidates[0];
      const needs=t.gxt2034NeedsViewer(data);
      const resolved=await t.gxt2034ResolveViewer(data.link,data.src);
      const row=[...document.querySelectorAll('tr')].find(r=>r.querySelector('[data-gxt-inline-preview]'));
      const cell=row.querySelector('[data-gxt-inline-preview]').parentElement;
      const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
      const item={row,title:a,cell,id:'801',url:'https://1337x.to/torrent/801/demo/',source:'1337x',scope:'en',fullId:'1337x:801'};
      await t.fb2012AfterDraw(item,candidates,'shown',undefined,null);
      const shown=cell.querySelector('[data-gxt-inline-preview] img')?.currentSrc;
      const parse=h=>t.gxt2034ViewerImage(h,viewer);
      return {candidates,needs,resolved,shown,
        og:parse('<meta property="og:image" content="'+full+'">'),
        reversed:parse('<img src="'+full+'" id="main-image">'),
        lazy:parse('<img id="main-image" data-src="'+full+'">'),
        none:parse('<meta property="og:image" content="'+thumb+'"><img src="https://imagevenue.com/images/logo.png"><a href="https://cdn-images.imagevenue.com/logo.png">x</a>'),
        pathThumb:t.gxt2034ThumbLike('https://www.imagevenue.com/thumbs/a.jpg'),
        fullThumb:t.gxt2034ThumbLike(full),
        spoof:t.gxt2034ViewerHost('https://imagevenue.com.example.org/ME12345'),
        other:t.gxt2034ViewerImage('<meta property="og:image" content="https://images.example.com/a.jpg">','https://imagebam.com/view/abc'),
        thumbOnly:t.gxt2034NeedsViewer({src:thumb,link:thumb})};
    }""", {"thumb": THUMB, "viewer": VIEWER, "full": FULL})
    assert r["candidates"][0]["src"] == THUMB and r["candidates"][0]["link"] == VIEWER, r
    assert r["needs"] is True and r["resolved"] == FULL, r
    assert r["shown"] == FULL, r
    assert r["og"] == FULL and r["reversed"] == FULL and r["lazy"] == FULL, r
    assert r["none"] == "", r
    assert r["pathThumb"] and not r["fullThumb"] and not r["spoof"] and not r["thumbOnly"], r
    assert r["other"] == "https://images.example.com/a.jpg", r
    print("PASS non-JetM 1337x ImageVenue thumbnail resolves to the full viewer image")

    assert not errors, errors
    b.close()
print("ALL 2.0.37-grok TESTS PASSED")
