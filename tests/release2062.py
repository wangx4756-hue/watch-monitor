#!/usr/bin/env python3
"""2.0.62-grok: mobile status capsule and Sukebei concurrency regression."""
import os, re, json
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = Path(os.environ.get("WM_SCRIPT", str(ROOT / "watch-monitor.user.js"))).read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.63-grok\n",raw)
for field in ("updateURL","downloadURL"):
 assert re.search(r"// @"+field+r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.63-grok/watch-monitor\.user\.js",raw)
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
 setJp:fn=>{jvs2017Resolve=fn;},
 enqueue:gxt2060EnqueueSukebeiBackfill, identity:gxt201PreviewIdentity,
 queue:gxt2060SukebeiBfQueue, done:gxt2060BackfillDone,
 diag:i=>JSON.parse(JSON.stringify(gxt2062Diag.get(gxt201PreviewIdentity(i))||null)),
 info:i=>{const id=gxt201PreviewIdentity(i);return {id,rec:gxt2029Slots.get(id),state:gxt2027Mem.status.get(id),end:result238(id),active:jobs238.has(id)};}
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
   if(/sukebei[.]nyaa[.]si[/]view[/]920[0-9]/.test(url)) detail='<div id="torrent-description">'+img('https://img.example.com/images/dead.jpg')+'</div>';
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
   global ctx
   ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
   ctx.route('**/*',serve)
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


 URL="https://sukebei.nyaa.si/?q=heyzo&f=0&c=0_0&s=id&o=desc"
 DEAD=[{"src":"https://img.example.com/dead.jpg","link":"https://img.example.com/dead.jpg","type":"sample"}]
 FULL=[{"src":f"https://img.example.com/original-{i}.jpg","link":f"https://img.example.com/original-{i}.jpg","type":"sample","keep2027":True} for i in range(1,9)]
 COLORS={"ok":("rgb(232, 247, 238)","rgb(22, 101, 52)","rgb(187, 247, 208)"),
         "pending":("rgb(241, 245, 249)","rgb(71, 85, 105)","rgb(203, 213, 225)"),
         "error":("rgb(254, 226, 226)","rgb(185, 28, 28)","rgb(252, 165, 165)")}
 READ="""i=>{
   const r=document.querySelectorAll('table.torrent-list tbody tr')[i];
   const ns=[...r.querySelectorAll('[data-gxt2027-note]')];
   const n=ns[0],cs=n?getComputedStyle(n):null;
   const it=(t.session?.items||[]).find(x=>x.row===r)||t.sukebeiPreviewDetail(r);
   const inf=t.info(it);
   return {count:ns.length,text:n?.textContent||'',tone:n?.dataset.gxtNoteTone||null,
    colors:cs?[cs.backgroundColor,cs.color,cs.borderTopColor]:null,
    end:r.querySelector('[data-picture-end]')?.textContent||'',
    state:inf.rec?.itemState||'',trace:(inf.rec?.trace||[]).map(x=>x.state||''),
    diag:t.diag(it)};
 }"""

 def scenario(mode, enabled=True, title="HEYZO-3916 Demo", first=DEAD, missing=False):
   pg=boot(URL,{"autoBackfill":enabled,"autoBackfillJp":enabled})
   pg.evaluate("""({mode,title})=>{
     document.querySelector('table.torrent-list tbody tr a').textContent=title;
     window.GM_xmlhttpRequest=o=>{
       const url=String(o.url||'');window.__requests.push(url);
       setTimeout(()=>{
         const reply=(status,text='')=>o.onload({status,finalUrl:url,responseText:text,responseHeaders:''});
         const m=window.__mode||mode;
         if(url.includes('javstore.net')){
           if(m==='timeout')return o.ontimeout&&o.ontimeout();
           if(m==='network')return o.onerror&&o.onerror();
           if(m==='403')return reply(403);
           if(m==='500')return reply(500);
           if(m==='404')return reply(404);
           return reply(200,'<html><body><main><h1>Search</h1></main></body></html>');
         }
         if(url.includes('heyzo.com')&&(m==='success'||m==='loadfail'||m==='cover'&&url.includes('player_thumbnail')))return reply(200);
         return reply(404);
       },15);
       return {abort(){}};
     };
   }""",{"mode":mode,"title":title})
   if mode=="loadfail":
     pg.route("**/*heyzo.com/**",lambda r:r.fulfill(status=404,body=""))
   start(pg,"sukebei",[first,FULL])
   if missing:
     pg.evaluate("""async()=>{
       const it=t.session.items.find(x=>x.row===document.querySelector('table.torrent-list tbody tr'));
       it.cell.querySelectorAll('[data-gxt-inline-preview],[data-gxt200-preview-controls]').forEach(x=>x.remove());
       await t.drawPreview(it,[]);
     }""")
   pg.wait_for_timeout(900)
   return pg

 def expect(pg,label,tone,contains="",i=0):
   d=pg.evaluate(READ,i)
   assert d["count"]==1,(label,d)
   assert d["tone"]==tone,(label,d)
   assert d["colors"]==list(COLORS[tone]),(label,d)
   if contains:
     opts=contains if isinstance(contains,tuple) else (contains,)
     assert any(x in d["text"] for x in opts),(label,d)
   assert "有页但图失败" not in d["text"],(label,d)
   ok(f'{label}: tone={d["tone"]}, text={d["text"]}')
   return d

 def hidden(pg,label,i=1):
   d=pg.evaluate(READ,i)
   assert d["count"]==0,(label,d)
   ok(label+": capsule absent")

 def close(pg):
   pg.context.close()

 # 1. Complete original gallery: no capsule.
 pg=scenario("none")
 hidden(pg,"complete origin after normal backfill lookup")
 expect(pg,"normal 404 + 200 unmatched","ok",("源站无图","官网无样图"))
 close(pg)

 pg=scenario("404",title="FC2-PPV-5033245 Real Video")
 expect(pg,"FC2DB normal HTTP 404","ok",("源站无图","官网无样图"))
 close(pg)

 pg=scenario("success")
 expect(pg,"backfill success","ok","补图 · HEYZO")
 pg.locator("table.torrent-list tbody tr").first.scroll_into_view_if_needed()

 # Collapsed rendered image must be reported, then recover.
 pg.evaluate("""()=>{
   const img=document.querySelector('table.torrent-list tbody tr [data-gxt-inline-preview] img.gxt-row-pic');
   img.style.setProperty('height','8px','important');
   img.style.setProperty('max-height','8px','important');
 }""")
 pg.wait_for_function("""()=>document.querySelector('table.torrent-list tbody tr [data-gxt2027-note]')?.dataset.gxtNoteTone==='error'""")
 pg.wait_for_timeout(250)
 expect(pg,"collapsed rendered image","error","显示失败")
 pg.evaluate("""()=>{
   const img=document.querySelector('table.torrent-list tbody tr [data-gxt-inline-preview] img.gxt-row-pic');
   img.style.setProperty('height','auto','important');
   img.style.setProperty('max-height','none','important');
 }""")
 pg.wait_for_function("""()=>document.querySelector('table.torrent-list tbody tr [data-gxt2027-note]')?.dataset.gxtNoteTone==='ok'""")
 expect(pg,"restored rendered image","ok","补图 · HEYZO")
 close(pg)

 pg=scenario("cover")
 expect(pg,"cover only, official stills 404","ok","仅封面 · 官网无样图")
 close(pg)

 pg=scenario("none",enabled=False)
 expect(pg,"disabled, dead origin","pending","原图失效（未开补图）")
 hidden(pg,"disabled complete origin")
 close(pg)

 pg=scenario("none",enabled=False,first=FULL,missing=True)
 expect(pg,"disabled, missing origin","pending","原站无图（未开补图）")
 close(pg)

 for mode in ("timeout","403","500","network"):
   pg=scenario(mode)
   expect(pg,"backfill source "+mode,"error","补图源异常")
   if mode=="timeout":
     pg.evaluate("""async()=>{
       window.__mode='success';
       const row=document.querySelector('table.torrent-list tbody tr');
       await t.supplement244(row.querySelector('[data-gxt200-preview-controls]'),t.session.items.find(x=>x.row===row),row.querySelector('[data-gxt200-preview-controls]').ctx2027.host);
     }""")
     pg.wait_for_timeout(1000)
     expect(pg,"successful manual retry after timeout","ok","补图")
   close(pg)

 pg=scenario("loadfail")
 expect(pg,"backfill image load failure","error","已取到图但显示失败")
 close(pg)

 # Regression: a row with zero origin images must display its backfilled image.
 for mode in ("success","none"):
   pg=boot(URL,{"autoBackfill":False,"autoBackfillJp":False})
   pg.evaluate("""mode=>{
     window.GM_xmlhttpRequest=o=>{
       const url=String(o.url||'');
       setTimeout(()=>{
         const reply=(status,text='')=>o.onload({status,finalUrl:url,responseText:text,responseHeaders:''});
         if(url.includes('javstore.net'))return reply(200,'<html><body><main><h1>Search</h1></main></body></html>');
         if(mode==='success'&&url.includes('heyzo.com'))return reply(200);
         return reply(404);
       },15);
       return {abort(){}};
     };
   }""",mode)
   start(pg,"sukebei",[None,FULL])
   before=pg.evaluate("""async()=>{
     const row=document.querySelector('table.torrent-list tbody tr');
     window.__zero=t.session.items.find(x=>x.row===row);
     const cell=__zero.cell;
     cell.querySelectorAll('[data-gxt-inline-preview],[data-gxt200-preview-controls]').forEach(x=>x.remove());
     await t.drawPreview(__zero,[]);
     return {noImage:cell.getAttribute('data-gxt-no-image'),slots:cell.querySelectorAll('[data-gxt-slot]').length};
   }""")
   assert before["noImage"]=="1",before
   pg.evaluate("""()=>{
     t.setPage(true);
     __zero.cell.setAttribute('data-gxt-load-state','failed');
     const k=__zero.key||__zero.url;
     t.done.delete(k);
     t.enqueue(__zero,[]);
   }""")
   pg.wait_for_timeout(1200)
   after=pg.evaluate("""()=>{
     const cell=__zero.cell,img=cell.querySelector('[data-gxt-inline-preview] img.gxt-row-pic');
     return {noImage:cell.getAttribute('data-gxt-no-image'),load:cell.getAttribute('data-gxt-load-state'),
       height:img?img.getBoundingClientRect().height:0,display:img?getComputedStyle(img).display:null,
       opener:img?img.parentElement.tagName+':'+img.parentElement.getAttribute('role'):null};
   }""")
   if mode=="success":
     assert after["noImage"] is None and after["load"]!="failed",after
     assert after["height"]>50 and after["display"]!="none",after
     assert after["opener"]=="DIV:button",after
     ok(f'zero-origin row clears parent td state and displays image: height={after["height"]:.1f}px')
     expect(pg,"zero-origin backfill success","ok","补图 · HEYZO")
   else:
     assert after["noImage"]=="1",after
     expect(pg,"zero-origin confirmed no images","ok","源站无图")
   close(pg)

 # Queue: five items, one concurrent worker (2.0.63 restored single-stream), viewport-first remaining work.
 pg=boot(URL,{"autoBackfill":False,"autoBackfillJp":False})
 pg.evaluate("""()=>{
   const body=document.querySelector('table.torrent-list tbody');
   const template=body.children[0];
   body.innerHTML='';
   for(let i=0;i<5;i++){
     const r=template.cloneNode(true),a=r.querySelector('a');
     a.href='/view/'+(9200+i);a.textContent='HEYZO-'+(4200+i)+' Queue Demo';
     body.append(r);
   }
   window.__active=0;window.__peak=0;window.__pending=[];window.__started=[];
   t.setJp(item=>new Promise((resolve,reject)=>{
     window.__active++;window.__peak=Math.max(window.__peak,__active);
     window.__started.push(item.url);
     window.__pending.push({url:item.url,finish:(fail)=>{
       window.__active--;
       if(fail){reject(new Error('HTTP 500'));return;}
       resolve({originals:Array.from({length:4},(_,i)=>({src:'https://img.example.com/queue-'+new URL(item.url).pathname.split('/').pop()+'-'+i+'.jpg',type:'sample',keep2027:true})),extra:[],collage:''});
     }});
   }));
 }""")
 start(pg,"sukebei",[DEAD,DEAD,DEAD,DEAD,DEAD])
 pg.evaluate("""()=>{
   const rows=[...document.querySelectorAll('table.torrent-list tbody tr')];
   window.__items=rows.map(r=>t.session.items.find(x=>x.row===r));
   t.setPage(true);
   window.__items.forEach(it=>{t.done.delete(it.key||it.url);t.enqueue(it,[]);});
 }""")
 pg.wait_for_timeout(150)
 q=pg.evaluate("()=>({active:__active,peak:__peak,started:__started,queued:t.queue.map(j=>j.item.url)})")
 assert q["active"]==1 and len(q["queued"])==4,q

 def row_index(url):
   return int(url.rsplit('/',1)[1])-9200

 for url in q["started"]:
   expect(pg,f"queue active item {row_index(url)+1}","pending","补图中…",row_index(url))
 for url in q["queued"]:
   d=expect(pg,f"queue waiting item {row_index(url)+1}","pending","排队补图中",row_index(url))
   assert "找图已结束" not in d["end"] and "有页但图失败" not in d["text"],d
   assert any(x=="排队补图中" for x in d["trace"]),d

 early,later=[row_index(u) for u in q["queued"][:2]]
 pg.evaluate("""({early,later})=>{
   const rows=[...document.querySelectorAll('table.torrent-list tbody tr')];
   rows[early].style.position='absolute';rows[early].style.top='5000px';
   rows[later].scrollIntoView({block:'center'});
 }""",{"early":early,"later":later})
 pg.evaluate("()=>__pending[0].finish(false)")
 pg.wait_for_timeout(600)
 started=pg.evaluate("()=>__started")
 assert len(started)==2,started
 assert row_index(started[1])==later,started
 ok("queue picks visible waiting row before earlier offscreen row")
 first=row_index(q["started"][0])
 pg.evaluate("(i)=>document.querySelectorAll('table.torrent-list tbody tr')[i].scrollIntoView({block:'center'})",first)
 expect(pg,"queue completed first item","ok","补图",first)

 second=later
 # Release all remaining workers, bringing the last offscreen row back so its lookup can run.
 pg.evaluate("""({early})=>{
   const rows=[...document.querySelectorAll('table.torrent-list tbody tr')];
   rows[early].style.position='';rows[early].style.top='';
 }""",{"early":early})
 for step in range(8):
   pg.evaluate("""errorIndex=>{
     for(const p of __pending){
       if(p.finished||p===__pending[0])continue;
       p.finished=true;
       p.finish(Number(p.url.split('/').pop())-9200===errorIndex);
     }
     const rows=[...document.querySelectorAll('table.torrent-list tbody tr')];
     window.dispatchEvent(new Event('scroll'));
   }""",second)
   # Single-stream queue: bring every row through the viewport so no waiting lookup stalls offscreen.
   pg.evaluate("()=>{for(const r of document.querySelectorAll('table.torrent-list tbody tr'))r.scrollIntoView({block:'center'});}")
   pg.wait_for_timeout(600)

 q=pg.evaluate("()=>({peakConcurrent:__peak,active:__active,started:__started.length,queued:t.queue.length})")
 assert q["peakConcurrent"]==1,q
 assert q["active"]==0 and q["started"]==5 and q["queued"]==0,q
 for i in range(5):
   pg.evaluate("(i)=>{document.querySelectorAll('table.torrent-list tbody tr')[i].scrollIntoView({block:'center'});}",i)
   if i==second:expect(pg,f"queue completed error item {i+1}","error","补图源异常",i)
   else:expect(pg,f"queue completed item {i+1}","ok","补图",i)
 for i in range(5):
   d=pg.evaluate(READ,i)
   assert d["end"] not in ("排队补图中","补图中…"),(i,d)
 print("peakConcurrent =",q["peakConcurrent"],flush=True)
 ok("Sukebei concurrency is bounded and queued markers clear")
 close(pg)
 browser.close()

assert not errors,errors
print("ALL 2.0.62-grok CHECKS PASSED")
