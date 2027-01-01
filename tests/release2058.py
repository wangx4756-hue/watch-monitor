"""2.0.60-grok: short galleries continue on initial load; complete galleries stay cached.
390px mobile Playwright, offline non-adult fixtures."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

ROOT = Path("/workspace/watch-monitor-2048")
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw, "@name must remain exact"
assert re.search(r"// @version\s+2\.0\.63-grok\n", raw), "@version must be 2.0.62-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.63-grok/watch-monitor.user.js" in raw

names = "fb2012AfterDraw,drawPreview,previewRoles221,previewDisplayRoles2031,jvs2017Resolve,jvs2017Code,gxt201ImageCandidates,gxt201PreviewData"
hook = r"""
  setWest:(fn)=>{gxt2027Lookup=fn;},
  setOfficial:(fn)=>{knownOfficialStills=fn;},
  roles:(list,item)=>previewRoles221(list,item),
  display:(list,item)=>previewDisplayRoles2031(list,item)
"""
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "," + hook + "};" + raw[cut:]

TITLE = "Demosite 26 11 24 Alice Smith 1080p"
H = "https://img.example.com/"

def svg(w, h, color="#468"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="{color}"/></svg>'

def serve(r):
    u = urlsplit(r.request.url)
    path = u.path
    if re.search(r"\.(jpg|jpeg|png|webp)$", path):
        if "collage" in path or "sheet" in path:
            return r.fulfill(content_type="image/svg+xml", body=svg(900, 1400, "#845"))
        if "cover" in path:
            return r.fulfill(content_type="image/svg+xml", body=svg(450, 640, "#486"))
        return r.fulfill(content_type="image/svg+xml", body=svg(800, 450, "#468"))
    if path.startswith("/torrent/"):
        return r.fulfill(content_type="text/html", body='<div id="description"><p>fixture</p></div>')
    if "listing" in path:
        body = f'<tr><td class="name"><a href="/torrent/901/demo/">{TITLE}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>'
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

def ok(name):
    print("PASS", name, flush=True)

RUN = r"""async (opt)=>{
  const row=[...document.querySelectorAll('tr')].find(r=>[...r.querySelectorAll('a')].some(x=>(x.getAttribute('href')||x.getAttribute('data-gxt-href')||'').includes('/torrent/901/')));
  const a=row.querySelector('td.name a.gxt-readable-title, td.name a');
  let cell=row.querySelector('td.name')||row;
  const item={row,title:a,cell,id:'901',url:new URL((a.getAttribute('href')||a.getAttribute('data-gxt-href')),location.href).href,sourceHref:(a.getAttribute('href')||a.getAttribute('data-gxt-href')),source:'1337x',scope:'en',fullId:'1337x:901'};
  cell.querySelector('[data-gxt-inline-preview]')?.remove();
  cell.querySelector('[data-gxt200-preview-controls]')?.remove();
  const origin=opt.origin.map(x=>({...x}));
  const outcome=await t.drawPreview(item,origin,undefined,null);
  const gallery=cell.querySelector('[data-gxt-inline-preview]');
  if(gallery) item.cell=gallery.parentElement;
  const bar0=item.cell.querySelector('[data-gxt200-preview-controls]');
  const before=(bar0?.images222||[]).map(x=>x.src);
  const beforeButtons=[...(bar0?.querySelectorAll('button')||[])].map(x=>x.textContent.trim()).filter(x=>/^\d+$/.test(x));
  const roles=t.roles(origin,item);
  let lookups=0;
  t.setWest(async()=>{lookups++; return (opt.extra||[]).map(x=>({...x}));});
  const out=await t.fb2012AfterDraw(item,origin,outcome,undefined,null);
  await new Promise(r=>setTimeout(r,400));
  const g=item.cell.querySelector('[data-gxt-inline-preview]');
  const bar=g?.querySelector('[data-gxt200-preview-controls]');
  const after=(bar?.images222||[]).map(x=>x.src);
  const buttons=[...(bar?.querySelectorAll('button')||[])].map(x=>x.textContent.trim()).filter(x=>/^\d+$/.test(x));
  const shown=g?.querySelector('img');
  return {outcome,out,roles,before,after,beforeButtons,buttons,lookups,retry:!!item.retry238,
    shown:shown?.currentSrc||shown?.src||'', state:g?.dataset?.gxtLoadState||'',
    w:shown?.naturalWidth||0, h:shown?.naturalHeight||0};
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium") or "/usr/bin/google-chrome")
    p = b.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    p.set_default_timeout(15000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.route("**/*", serve)

    def boot():
        p.goto("https://1337x.to/sort-search/listing/time/desc/1/")
        p.evaluate(SETUP, 0)
        p.add_script_tag(content=code)
        p.wait_for_function("!!window.t")
        p.click("#gxt-title-mode")
        p.wait_for_timeout(600)

    cover = {"src": H+"cover.jpg", "link": H+"cover.jpg", "thumb": "", "type": "cover"}
    collage = {"src": H+"scene_collage.jpg", "link": H+"scene_collage.jpg", "thumb": "", "type": "full"}
    still1 = {"src": H+"still1.jpg", "link": H+"still1.jpg", "thumb": "", "type": "sample"}
    still2 = {"src": H+"still2.jpg", "link": H+"still2.jpg", "thumb": "", "type": "sample"}
    extra = [
        {"src": H+"bf_still1.jpg", "type": "sample", "fallback2012": True},
        {"src": H+"bf_still2.jpg", "type": "sample", "fallback2012": True},
        {"src": H+"bf_collage.jpg", "type": "full", "fallback2012": True},
    ]

    boot()
    a = p.evaluate(RUN, {"origin": [cover, collage], "extra": extra})
    print("A", a, flush=True)
    assert a["retry"] is False, a
    assert a["lookups"] >= 1, a
    assert any(s.endswith("cover.jpg") for s in a["after"]), a
    assert any("collage" in s for s in a["after"]), a
    assert sum(1 for s in a["after"] if "still" in s) >= 1, a
    assert len(a["after"]) > len(a["before"]), a
    assert a["state"] != "failed", a
    ok("A 2-image cover+collage auto-fills middle stills on initial load without retry238")

    boot()
    b1 = p.evaluate(RUN, {"origin": [cover], "extra": extra})
    print("B", b1, flush=True)
    assert b1["retry"] is False, b1
    assert b1["lookups"] >= 1, b1
    assert any(s.endswith("cover.jpg") for s in b1["after"]), b1
    assert len(b1["after"]) > len(b1["before"]), b1
    assert any("still" in s or "collage" in s for s in b1["after"] if not s.endswith("cover.jpg")), b1
    ok("B 1-image cover auto-fills middle stills and collage on initial load")

    boot()
    c = p.evaluate(RUN, {"origin": [cover, still1, still2, collage], "extra": extra})
    print("C", c, flush=True)
    assert c["retry"] is False, c
    assert c["lookups"] == 0, c
    assert len(c["after"]) >= 4, c
    assert not any("bf_" in s for s in c["after"]), c
    ok("C complete cover+stills+collage stops with zero external backfill lookups")

    boot()
    d = p.evaluate(RUN, {"origin": [cover, collage], "extra": []})
    print("D", d, flush=True)
    assert d["retry"] is False, d
    assert d["lookups"] >= 1, d
    assert len(d["after"]) == len(d["before"]) == 2, d
    assert any(s.endswith("cover.jpg") for s in d["after"]), d
    assert any("collage" in s for s in d["after"]), d
    assert d["state"] != "failed", d
    assert d["shown"], d
    ok("D 2-image gallery stays at origin images when backfill returns nothing")

    # JP 121126-001: origin cover + cached JAVStore collage, checked, 0 middle stills.
    jp = p.evaluate(r"""async ()=>{
      const item={code:'121126-001',title:'Caribbeancom 121126-001',url:'https://avsox.shop/cn/movies/demo121126',source:'avsox',region:'jp',jvsStudio:'caribbeancom',hasSheet238:true,missingStills224:2,stillKeys225:[]};
      const code=t.jvs2017Code('121126-001');
      const key='avsox-original223|'+code.key+'|-|caribbeancom';
      const collage='https://www.javstore.net/collage/121126-001.jpg';
      const entry={at:Date.now(),checked225:true,blog225:true,partial224:false,collage,url:'https://www.javstore.net/121126-001',originals:[],extra:[],demand246:{sheet:true,stills:2}};
      store['gxt-jvs2019-collage']={[key]:entry};
      let official=0, gm=[];
      const prev=GM_xmlhttpRequest;
      GM_xmlhttpRequest=o=>{gm.push(o.url); setTimeout(()=>o.onerror({}),10); return {abort(){}};};
      t.setOfficial(async()=>{official++; return [1,2,3].map(n=>({src:'https://www.caribbeancom.com/moviepages/121126-001/images/l/00'+n+'.jpg',type:'sample',officialSample224:true,origin2027:'Caribbeancom',original223:true}));});
      const res=await t.jvs2017Resolve(item);
      const stills=(res?.originals||[]).map(x=>x.src);
      GM_xmlhttpRequest=prev;
      return {official,stills,collage:res?.collage||'',gm,key};
    }""")
    print("JP", jp, flush=True)
    assert jp["official"] >= 1, jp
    assert len(jp["stills"]) >= 2, jp
    assert jp["collage"], jp
    ok("JP 121126-001 cached cover+JAVStore collage with 0 middle stills fetches official stills on initial resolve")


    # Fresh page so the in-memory JP cache starts from the seeded complete entry.
    p.goto("https://1337x.to/sort-search/listing/time/desc/1/")
    p.evaluate(SETUP, 0)
    p.evaluate("""()=>{
      const key='avsox-original223|date:121126:001|-|caribbeancom';
      store['gxt-jvs2019-collage']={[key]:{at:Date.now(),checked225:true,blog225:false,partial224:false,
        collage:'https://www.javstore.net/collage/121126-001.jpg',url:'https://www.javstore.net/121126-001',
        originals:[
          {src:'https://www.caribbeancom.com/moviepages/121126-001/images/l/001.jpg',type:'sample',officialSample224:true},
          {src:'https://www.caribbeancom.com/moviepages/121126-001/images/l/002.jpg',type:'sample',officialSample224:true}
        ],extra:[],demand246:{sheet:true,stills:2}}};
    }""")
    p.add_script_tag(content=code)
    p.wait_for_function("!!window.t")
    jpfull = p.evaluate(r"""async ()=>{
      const item={code:'121126-001',title:'Caribbeancom 121126-001',url:'https://avsox.shop/cn/movies/demo121126b',source:'avsox',region:'jp',jvsStudio:'caribbeancom',hasSheet238:true,missingStills224:0,
        stillKeys225:['https://www.caribbeancom.com/moviepages/121126-001/images/l/001.jpg','https://www.caribbeancom.com/moviepages/121126-001/images/l/002.jpg']};
      let official=0, gm=[];
      const prev=GM_xmlhttpRequest;
      GM_xmlhttpRequest=o=>{gm.push(o.url); setTimeout(()=>o.onerror({}),10); return {abort(){}};};
      t.setOfficial(async()=>{official++; return [];});
      const res=await t.jvs2017Resolve(item);
      GM_xmlhttpRequest=prev;
      return {official,gm,stills:(res?.originals||[]).map(x=>x.src),collage:res?.collage||''};
    }""")
    print("JP complete", jpfull, flush=True)
    assert jpfull["official"] == 0, jpfull
    assert jpfull["gm"] == [], jpfull
    assert len(jpfull["stills"]) == 2, jpfull
    assert jpfull["collage"], jpfull
    ok("JP complete cached gallery returns cache without official or provider requests")

    assert not errors, errors
    b.close()
print("ALL 2.0.62-grok CHECKS PASSED")
