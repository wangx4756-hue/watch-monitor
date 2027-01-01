#!/usr/bin/env python3
"""2.0.61-grok: focused 390px mobile regression with offline fixtures."""
import os, re, json
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = Path(os.environ.get("WM_SCRIPT", str(ROOT / "watch-monitor.user.js"))).read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.62-grok\n", raw)
for field in ("updateURL", "downloadURL"):
    assert re.search(r"// @" + field + r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.62-grok/watch-monitor\.user\.js", raw)
assert "c=2_2" not in raw

cut = raw.rindex("})();")
exposed = raw[:cut] + r"""
window.t = {
 FC2_BACKUP_URL, gxt2060ValidFc2RowTitle, gxt2060IsSukebeiFc2Query,
 gxt2029CanAutoBackfill, drawPreview, sukebeiPreviewDetail, sukebeiFc2Backfill,
 previewDetail, init1337Previews, initSukebeiPreviews, applyTitleMode,
 previewCacheWrite, loadState, saveState, supplement244, gxt2027Paint, dedupe:gxt2053SukebeiFc2Dedupe,
 get session(){return previewSession;},
 get pageBackfill(){return gxt2061PageBackfill;},
 setPage:v=>{gxt2061PageBackfill=v;},
 setWest:(a,b)=>{gxt2027Lookup=a||gxt2027Lookup; fb2012Lookup=b||fb2012Lookup;},
 setJp:fn=>{jvs2017Resolve=fn;}
};
""" + raw[cut:]

SHIM = r"""
(() => {
 const store = {};
 window.__store=store; window.__writes=[]; window.__requests=[]; window.__opened=[];
 store['gxt-list-preview-v2']=1; store['gxt-list-preview']=true;
 window.GM_getValue=(k,d)=>k in store?structuredClone(store[k]):d;
 window.GM_setValue=(k,v)=>{window.__writes.push(k);store[k]=structuredClone(v);};
 window.GM_deleteValue=k=>delete store[k];
 window.GM_listValues=()=>Object.keys(store);
 window.unsafeWindow=window;
 window.GM_setClipboard=()=>{};
 window.GM_registerMenuCommand=()=>0;
 window.GM_addStyle=css=>{const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);return s;};
 window.GM_openInTab=u=>{window.__opened.push(String(u));return {close(){}};};
 window.open=u=>{window.__opened.push(String(u));return null;};
 window.GM_info={script:{version:'2.0.61-grok'}};
 window.GM_xmlhttpRequest=o=>{
   const url=String(o.url||''); window.__requests.push(url);
   let detail=null;
   const img=u=>'<a href="'+u+'"><img src="'+u+'"></a>';
   if(url.includes('sukebei.nyaa.si/view/9101')) detail='<div id="torrent-description">'+img('https://img.example.com/images/dead.jpg')+'</div>';
   if(url.includes('sukebei.nyaa.si/view/9102')) detail='<div id="torrent-description">'+Array.from({length:8},(_,i)=>img('https://www.heyzo.com/initial-'+(i+1)+'.jpg')).join('')+'</div>';
   if(url.includes('1337x.to/torrent/901/')) detail='<div id="description">'+img('https://img.example.com/images/cover.jpg')+'</div>';
   if(detail){setTimeout(()=>o.onload&&o.onload({status:200,finalUrl:url,responseText:detail,responseHeaders:''}),5);return {abort(){}};}
   setTimeout(()=>o.onload&&o.onload({status:404,finalUrl:url,responseText:'',responseHeaders:''}),5);
   return {abort(){}};
 };
})();
"""

SUKE = """<!doctype html><html><head><meta name="viewport" content="width=device-width"><title>fc2</title></head><body>
<table class="torrent-list"><tbody>
<tr><td>cat</td><td colspan="2"><a href="/view/9101">HEYZO-3916 Demo</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>
<tr><td>cat</td><td colspan="2"><a href="/view/9102">HEYZO-3917 Demo</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>
<tr><td>cat</td><td colspan="2"><a href="/view/9103">Random Uncensored Pack fc2 bonus</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>
</tbody></table></body></html>"""

WEST = """<!doctype html><html><head><meta name="viewport" content="width=device-width"><title>1337x</title></head><body>
<table class="table-list"><tbody>
<tr><td class="coll-1 name"><a href="/torrent/901/demo/">Demosite 26 11 24 Alice Smith 1080p</a></td></tr>
</tbody></table></body></html>"""

requests = []
errors = []

def serve(route):
    u = urlsplit(route.request.url)
    requests.append(route.request.url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        if "dead" in u.path:
            return route.fulfill(status=404, body="")
        n = sum(ord(c) for c in u.path)
        w, h = (450, 640) if "cover" in u.path else ((900, 1400) if "collage" in u.path else (800, 450 + n % 30))
        color = "#%06x" % ((n * 265443) % 0xffffff)
        return route.fulfill(content_type="image/svg+xml", body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="{color}"/></svg>')
    if u.hostname == "sukebei.nyaa.si" and u.path in ("/view/9101","/view/9102"):
        urls=["https://img.example.com/images/dead.jpg"] if u.path.endswith("9101") else [f"https://www.heyzo.com/initial-{i}.jpg" for i in range(1,9)]
        return route.fulfill(status=200,content_type="text/html",body='<div id="torrent-description">'+''.join(f'<a href="{v}"><img src="{v}"></a>' for v in urls)+'</div>')
    if u.hostname == "1337x.to" and u.path.startswith("/torrent/901/"):
        return route.fulfill(status=200,content_type="text/html",body='<div id="description"><a href="https://img.example.com/images/cover.jpg"><img src="https://img.example.com/images/cover.jpg"></a></div>')
    if u.hostname == "sukebei.nyaa.si" and u.path == "/":
        return route.fulfill(content_type="text/html", body=SUKE)
    if u.hostname == "1337x.to" and "listing" in u.path:
        return route.fulfill(content_type="text/html", body=WEST)
    return route.fulfill(status=404, content_type="text/html", body="")

def ok(msg):
    print("PASS", msg, flush=True)

MEASURE = r"""sel => {
 const row=document.querySelector(sel);
 const g=row?.querySelector('[data-gxt-inline-preview]');
 const o=g?.querySelector('.gxt-preview-open');
 const img=g?.querySelector('img.gxt-row-pic');
 if(!o||!img)return {missing:true,html:row?.outerHTML.slice(0,1500)};
 const a=getComputedStyle(o), b=getComputedStyle(img), r=img.getBoundingClientRect();
 return {tag:o.tagName,role:o.getAttribute('role'),tabindex:o.getAttribute('tabindex'),
 display:a.display,background:a.backgroundColor,radius:a.borderRadius,shadow:a.boxShadow,
 border:a.borderTopWidth,imgDisplay:b.display,visibility:b.visibility,
 width:Math.round(r.width*100)/100,height:Math.round(r.height*100)/100,src:img.currentSrc||img.src,
 state:g.dataset.gxtLoadState,noImage:g.dataset.gxtNoImage||null};
}"""

def check(page, sel, label):
    page.wait_for_function("""sel=>{const i=document.querySelector(sel+' [data-gxt-inline-preview] img.gxt-row-pic');return i&&i.complete&&i.naturalWidth>16;}""", arg=sel, timeout=10000)
    page.wait_for_timeout(150)
    m = page.evaluate(MEASURE, sel)
    assert not m.get("missing"), (label,m)
    assert m["tag"]=="DIV" and m["role"]=="button" and m["tabindex"]=="0", (label,m)
    assert m["display"]=="block" and m["background"]=="rgba(0, 0, 0, 0)", (label,m)
    assert m["radius"]=="0px" and m["shadow"]=="none" and m["border"]=="0px", (label,m)
    assert m["imgDisplay"]=="block" and m["visibility"]=="visible" and m["height"]>50, (label,m)
    ok(f"{label}: {m['tag']} role={m['role']}, display={m['display']}, img={m['width']}x{m['height']}px")
    return m

SETTINGS = """()=>{const s=t.loadState();return {autoBackfill:s.autoBackfill,autoBackfillEn:s.autoBackfillEn,autoBackfillJp:s.autoBackfillJp};}"""

with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/google-chrome"),headless=True,args=["--no-sandbox","--disable-gpu"])
 ctx=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
 ctx.route("**/*",serve)

 def boot(url, settings):
   page=ctx.new_page()
   page.set_default_timeout(10000)
   page.on("console",lambda m: print("CONSOLE",m.type,m.text) if m.type=="error" and "Failed to load resource" not in m.text else None)
   page.on("pageerror",lambda e:errors.append(str(e)))
   page.goto(url,wait_until="domcontentloaded")
   page.add_script_tag(content=SHIM)
   # Disable list previews during startup so fixtures can be seeded before the queue starts.
   page.evaluate("""()=>{GM_setValue('gxt-list-preview',false);}""")
   page.add_script_tag(content=exposed)
   page.wait_for_function("!!window.t")
   page.wait_for_timeout(850)
   page.evaluate("""settings=>{const s=structuredClone(t.loadState());Object.assign(s,settings);t.saveState(s);}""",settings)
   return page

 def start(page, site, fixtures):
   page.evaluate("""({site,fixtures})=>{
     const rows=[...document.querySelectorAll('table tbody tr')];
     fixtures.forEach((images,i)=>{
       if(!images)return;
       const item=site==='sukebei'?t.sukebeiPreviewDetail(rows[i]):t.previewDetail(rows[i]);
       item.scope=site==='sukebei'?'sukebei':'en';
       t.previewCacheWrite(item.key,images,item.scope);
     });
     GM_setValue('gxt-list-preview',true);
     t.applyTitleMode();
     if(site==='sukebei')t.initSukebeiPreviews();else t.init1337Previews();
   }""",{"site":site,"fixtures":fixtures})
   page.wait_for_function("()=>t.session && !t.session.running && t.session.index>=t.session.items.length",timeout=15000)
   page.wait_for_timeout(300)

 def toggle(page):
   b=page.locator("[data-gxt-page-backfill]")
   assert b.count()==1, page.locator("[data-gxt-page-backfill]").count()
   b.scroll_into_view_if_needed()
   assert b.is_visible()
   b.click()

 jp_images=[{"src":f"https://img.example.com/jp-{i}.jpg","link":f"https://img.example.com/jp-{i}.jpg","type":"sample","fallback2012":True,"keep2027":True} for i in range(1,9)]

 # Sukebei
 pg=boot("https://sukebei.nyaa.si/?q=heyzo&f=0&c=0_0&s=id&o=desc",{"autoBackfill":True,"autoBackfillEn":False,"autoBackfillJp":False})
 fc=pg.evaluate("""()=>({url:t.FC2_BACKUP_URL,query:(()=>{const old=location.href;history.replaceState(null,'',t.FC2_BACKUP_URL.replace('https://sukebei.nyaa.si','')+'&s=id&o=desc');const q=t.gxt2060IsSukebeiFc2Query();history.replaceState(null,'',old);return q;})(),
 valid:t.gxt2060ValidFc2RowTitle('FC2-PPV-5033245 Real Video'),
 spam:t.gxt2060ValidFc2RowTitle('Random Uncensored Pack fc2 bonus'),
 spam2:t.gxt2060ValidFc2RowTitle('570-fc2ppv-spam-pack')})""")
 assert fc=={"url":"https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0","query":True,"valid":True,"spam":False,"spam2":False},fc
 ok("FC2 URL uses c=0_0 and client-side noise filter remains active")

 pg.evaluate("""images=>{window.__jpCalls=0;t.setJp(async item=>{
   if(!t.gxt2029CanAutoBackfill(item))return null;
   window.__jpCalls++;
   return {originals:images.map(x=>({...x})),extra:[],collage:''};
 });}""",jp_images)

 S1="table.torrent-list tbody tr:nth-child(1)"
 S2="table.torrent-list tbody tr:nth-child(2)"
 start(pg,"sukebei",[
   [{"src":"https://img.example.com/dead.jpg","link":"https://img.example.com/dead.jpg","type":"sample"}],
   [{"src":"https://www.heyzo.com/initial.jpg","type":"cover","link":"https://www.heyzo.com/initial.jpg"},
    *[{"src":f"https://www.heyzo.com/initial-{i}.jpg","type":"sample","keep2027":True} for i in range(2,9)]]
 ])
 check(pg,S2,"Sukebei initial draw")
 assert pg.locator("[data-gxt-page-backfill]").inner_text()=="本页补图：关"
 hidden=pg.evaluate("""sel=>{const g=document.querySelector(sel+' [data-gxt-inline-preview]');const o=g?.querySelector('.gxt-preview-open');const i=g?.querySelector('img');return {state:g?.dataset.gxtLoadState,open:o?getComputedStyle(o).display:null,img:i?getComputedStyle(i).display:null,calls:__jpCalls};}""",S1)
 assert hidden["img"]=="none" and hidden["calls"]==0,hidden
 states=pg.evaluate("""sel=>{
  const src=document.querySelector(sel+' [data-gxt-inline-preview]');
  const out=[];
  for(const [attr,val] of [['data-gxt-load-state','failed'],['data-gxt-no-image','1'],['hidden','hidden']]){
    const g=src.cloneNode(true);src.after(g);
    const o=g.querySelector('.gxt-preview-open'),i=g.querySelector('img.gxt-row-pic');
    o.removeAttribute('style');i.removeAttribute('style');
    if(attr==='hidden')i.hidden=true;else g.setAttribute(attr,val);
    out.push({attr,open:getComputedStyle(o).display,img:getComputedStyle(i).display});g.remove();
  }
  return out;
 }""",S2)
 for state in states:
  assert state["img"]=="none",states
  if state["attr"]!="hidden":assert state["open"]=="none",states
 ok("Failed/no-image preview remains hidden; disabled page makes no backfill request")
 
 before=pg.evaluate(SETTINGS)
 req_before=pg.evaluate("()=>__requests.length")

 toggle(pg)
 assert pg.evaluate("()=>t.gxt2029CanAutoBackfill(t.session.items[0])") is True
 assert pg.locator("[data-gxt-page-backfill]").inner_text()=="本页补图：开"
 assert pg.locator("[data-gxt-page-backfill]").get_attribute("aria-pressed")=="true"
 assert pg.get_by_text("本页自动补图已开启（仅当前页有效）",exact=True).count()==1
 pg.wait_for_function("sel=>!!document.querySelector(sel+' .gxt-preview-open img:not([hidden])')",arg=S1,timeout=15000)
 m=check(pg,S1,"Sukebei backfill redraw")
 assert pg.evaluate("()=>__jpCalls")>=1
 after_requests=pg.evaluate("n=>__requests.slice(n)",req_before)
 assert not any("sukebei.nyaa.si/view/" in u for u in after_requests),after_requests
 assert pg.evaluate(SETTINGS)==before

 pg.locator(S1).scroll_into_view_if_needed()
 old=m["src"]
 pg.locator(S1+' [data-gxt-slot="6"]').click()
 pg.wait_for_function("""({sel,old})=>{const i=document.querySelector(sel+' img.gxt-row-pic');return i&&i.src!==old&&i.complete;}""",arg={"sel":S1,"old":old})
 check(pg,S1,"Sukebei after clicking slot [6]")

 # Keyboard activation uses the existing click behavior.
 opener=pg.locator(S1+" .gxt-preview-open")
 opener.focus()
 pg.keyboard.press("Enter")
 pg.keyboard.press("Space")
 opened=pg.evaluate("()=>__opened.length")
 assert opened>=2,pg.evaluate("()=>({opened:__opened,url:location.href})")
 opener.locator("img").click()
 assert pg.locator("#gxt-221-viewer").is_visible()
 pg.evaluate("""()=>document.getElementById('gxt-221-viewer')?.remove()""")
 assert "sukebei.nyaa.si/?q=heyzo" in pg.url,pg.url
 ok("Preview click, Enter and Space open the image without opening the row")

 toggle(pg)
 assert pg.evaluate("()=>t.gxt2029CanAutoBackfill(t.session.items[0])") is False
 assert pg.locator("[data-gxt-page-backfill]").inner_text()=="本页补图：关"
 assert pg.get_by_text("本页自动补图已关闭（仅当前页有效）",exact=True).count()==1
 assert pg.evaluate(SETTINGS)==before
 ok("Sukebei toggle changes only current-page backfill")

 # List mode still hides images.
 mode=pg.evaluate("""sel=>{GM_setValue('gxt-list-preview',false);t.applyTitleMode();const i=document.querySelector(sel+' img.gxt-row-pic');const hidden=i?i.getClientRects().length===0:true;GM_setValue('gxt-list-preview',true);t.applyTitleMode();return hidden;}""",S1)
 assert mode is True
 check(pg,S1,"Sukebei after returning to image mode")
 noisy=pg.evaluate("""()=>{const old=location.href;history.replaceState(null,'','/?q=fc2&f=0&c=0_0&s=id&o=desc');t.dedupe();const tr=[...document.querySelectorAll('table.torrent-list tbody tr')][2];const v=tr?.getAttribute('data-gxt-fc2-noise-hidden');history.replaceState(null,'',old);return v;}""")
 assert noisy=="1",noisy
 pg.close()

 # 1337x
 west=boot("https://1337x.to/sort-search/listing/time/desc/1/",{"autoBackfill":False,"autoBackfillEn":False,"autoBackfillJp":True})
 west.evaluate("""()=>{window.__westCalls=0;const f=async item=>{if(!t.gxt2029CanAutoBackfill(item))return [];window.__westCalls++;return [
 {src:'https://img.example.com/bf_still1.jpg',type:'sample',fallback2012:true},
 {src:'https://img.example.com/bf_still2.jpg',type:'sample',fallback2012:true},
 {src:'https://img.example.com/bf_collage.jpg',type:'full',fallback2012:true}];};
 t.setWest(f,f);}""")
 start(west,"1337",[[{"src":"https://img.example.com/cover.jpg","link":"https://img.example.com/cover.jpg","type":"cover"}]])
 W="table.table-list tbody tr:first-child"
 check(west,W,"1337x initial draw")
 assert west.evaluate("()=>__westCalls")==0
 assert west.locator(".gxt-preview-toolbar > [data-gxt-page-backfill]").count()==1
 assert west.locator("#gxt-dock [data-gxt-page-backfill]").count()==0
 assert west.locator("[data-gxt-page-backfill]").inner_text()=="本页补图：关"
 saved=west.evaluate(SETTINGS)
 n=west.evaluate("()=>{window.__toggleWrites=__writes.length;return __requests.length;}")
 toggle(west)
 assert west.evaluate("()=>t.gxt2029CanAutoBackfill(t.session.items[0])") is True
 west.wait_for_function("()=>__westCalls>0 && (document.querySelector('[data-gxt200-preview-controls]')?.images222||[]).some(x=>x.fallback2012)")
 check(west,W,"1337x after enabling page backfill")
 assert west.evaluate("()=>__westCalls")==1
 assert not any("/torrent/" in u for u in west.evaluate("n=>__requests.slice(n)",n))
 toggle(west)
 assert west.evaluate("()=>t.gxt2029CanAutoBackfill(t.session.items[0])") is False
 assert west.evaluate(SETTINGS)==saved
 toggle(west)
 west.wait_for_timeout(300)
 assert west.evaluate("()=>__westCalls")==1
 assert west.evaluate(SETTINGS)==saved
 ok("1337x toggle enables and disables page backfill, backfills from existing data, preserves saved settings")

 # Reload restores saved defaults.
 west.reload(wait_until="domcontentloaded")
 west.add_script_tag(content=SHIM)
 west.add_script_tag(content=exposed)
 west.wait_for_function("!!window.t")
 assert west.evaluate("()=>t.pageBackfill") is None
 ok("Reloading resets the temporary page override")
 west.close()
 browser.close()

assert not errors,errors
print("ALL 2.0.62-grok CHECKS PASSED")
