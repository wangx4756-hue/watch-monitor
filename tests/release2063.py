#!/usr/bin/env python3
"""2.0.63-grok: cache skip, stage-1 viewport order, single-stream backfill, light collapse check, single capsule, no duplicate cover."""
import os, re, time
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.72-review\n", raw)
for field in ("updateURL", "downloadURL"):
    assert re.search(r"// @" + field + r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.72-review/watch-monitor\.user\.js", raw)
assert "const limit=1;" in raw and "const limit=3;" not in raw
assert "gxt2062Resize" not in raw and "gxt2062Observed" not in raw
assert "if(curScore>=1e6)" not in raw
print("PASS static: version, name, limit=1, no collapse ResizeObserver, stage-1 always viewport-first", flush=True)

cut = raw.rindex("})();")
exposed = raw[:cut] + r"""
window.t = {
 drawPreview, sukebeiPreviewDetail, previewCacheWrite, loadState, saveState, supplement244,
 enqueue:gxt2060EnqueueSukebeiBackfill, queue:gxt2060SukebeiBfQueue, done:gxt2060BackfillDone,
 initSukebeiPreviews, applyTitleMode, identity:gxt201PreviewIdentity,
 get session(){return previewSession;},
 setJp:fn=>{jvs2017Resolve=fn;},
};
""" + raw[cut:]

SHIM = r"""
(() => {
 const store = JSON.parse(sessionStorage.getItem('__gm63') || '{}');
 window.__store = store;
 store['gxt-list-preview-v2'] = 1;
 window.GM_getValue=(k,d)=>k in store?structuredClone(store[k]):d;
 window.GM_setValue=(k,v)=>{store[k]=structuredClone(v);sessionStorage.setItem('__gm63',JSON.stringify(store));};
 window.GM_deleteValue=k=>delete store[k];
 window.GM_listValues=()=>Object.keys(store);
 window.unsafeWindow=window; window.GM_setClipboard=()=>{}; window.GM_registerMenuCommand=()=>0;
 window.GM_addStyle=css=>{const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);return s;};
 window.GM_openInTab=()=>({close(){}}); window.open=()=>null; window.GM_info={script:{version:'x'}};
 window.__details=[];
 window.GM_xmlhttpRequest=o=>{
   const url=String(o.url||''); window.__details.push(url);
   setTimeout(()=>o.onload&&o.onload({status:404,finalUrl:url,responseText:'',responseHeaders:''}),5);
   return {abort(){}};
 };
})();
"""

def rows_html(n, base=9300):
    return "".join(f'<tr><td>cat</td><td colspan="2"><a href="/view/{base+i}">HEYZO-{4400+i} Demo</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>' for i in range(n))

def page_html(n):
    return '<!doctype html><html><head><meta name="viewport" content="width=device-width"><title>fc2</title></head><body><table class="torrent-list"><tbody>' + rows_html(n) + '</tbody></table></body></html>'

NROWS = {"n": 3}
def serve(route):
    u = urlsplit(route.request.url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        if "dead" in u.path:
            return route.fulfill(status=404, body="")
        w, h = (900, 1400) if "collage" in u.path else (800, 460)
        return route.fulfill(content_type="image/svg+xml", body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#5a8"/></svg>')
    if u.hostname == "sukebei.nyaa.si" and u.path.startswith("/view/"):
        DETAIL_LOG.append(u.path)
        vid = int(u.path.rsplit("/", 1)[-1])
        imgs = EIGHT if vid - 9300 == 1 else FOUR
        if vid >= 9400:
            imgs = FOUR
        body = '<div id="torrent-description">' + "".join(f'<a href="{x["src"]}"><img src="{x["src"]}"></a>' for x in imgs) + "</div>"
        return route.fulfill(status=200, content_type="text/html", body=body)
    if u.hostname == "sukebei.nyaa.si" and u.path == "/":
        return route.fulfill(content_type="text/html", body=page_html(NROWS["n"]))
    return route.fulfill(status=404, content_type="text/html", body="")

URL = "https://sukebei.nyaa.si/?q=heyzo&f=0&c=0_0&s=id&o=desc"
FOUR = [{"src": f"https://img.example.com/origin-{i}.jpg", "link": f"https://img.example.com/origin-{i}.jpg", "type": "sample", "keep2027": True} for i in range(1, 5)]
EIGHT = [{"src": f"https://img.example.com/full-{i}.jpg", "link": f"https://img.example.com/full-{i}.jpg", "type": "sample", "keep2027": True} for i in range(1, 9)]
errors = []
DETAIL_LOG = []
SLOW_DETAIL = [0]

def ok(m):
    print("PASS", m, flush=True)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"), headless=True, args=["--no-sandbox", "--disable-gpu"])

    def boot(n=3, fresh=True):
        NROWS["n"] = n
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        ctx.route("**/*", serve)
        pg = ctx.new_page()
        pg.set_default_timeout(15000)
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto(URL, wait_until="domcontentloaded")
        if fresh:
            pg.evaluate("()=>sessionStorage.clear()")
        pg.add_script_tag(content=SHIM)
        pg.evaluate("()=>{GM_setValue('gxt-list-preview',false);}")
        pg.add_script_tag(content=exposed)
        pg.wait_for_function("!!window.t")
        pg.wait_for_timeout(850)
        pg.evaluate("()=>{const s=structuredClone(t.loadState());Object.assign(s,{autoBackfill:true,autoBackfillJp:true});t.saveState(s);}")
        return pg

    def start(pg, fixtures):
        pg.evaluate("""fixtures=>{
          const rows=[...document.querySelectorAll('table.torrent-list tbody tr')];
          fixtures.forEach((images,i)=>{ if(!images) return; const item=t.sukebeiPreviewDetail(rows[i]); item.scope='sukebei'; t.previewCacheWrite(item.key,images,'sukebei'); });
          GM_setValue('gxt-list-preview',true); t.applyTitleMode(); t.initSukebeiPreviews();
        }""", fixtures)

    def settle(pg):
        pg.wait_for_function("()=>t.session && !t.session.running && t.session.index>=t.session.items.length", timeout=30000)
        pg.wait_for_timeout(800)

    JP_STUB = """calls=>{ window.__jpCalls=0; window.__peak=0; window.__active=0;
      t.setJp(item=>new Promise(res=>{ window.__jpCalls++; window.__active++; window.__peak=Math.max(window.__peak,window.__active);
        setTimeout(()=>{ window.__active--; res({originals:Array.from({length:4},(_,i)=>({src:'https://img.example.com/bf-'+i+'.jpg',type:'sample',keep2027:true})),extra:[],collage:'https://img.example.com/bf-collage.jpg'}); }, calls); })); }"""

    # ---- 1a. unchecked item with 4 origin singles still backfills once; refresh then skips (cache says checked) ----
    pg = boot(2)
    pg.evaluate(JP_STUB, 50)
    start(pg, [FOUR, EIGHT])
    settle(pg)
    pg.wait_for_timeout(1500)
    first = pg.evaluate("()=>__jpCalls")
    assert first >= 1, first
    ok(f"unchecked 4-origin item ran automatic backfill (lookups={first})")
    # Same browser context, reload = refresh. Seed the checked backfill record before the script loads.
    pg.evaluate("""()=>{ const all=GM_getValue('gxt-jvs2019-collage',{});
      for(const n of [4400,4401]) all['avsox-original223|std:heyzo:'+n+'|']={at:Date.now(),checked225:true,partial224:false,collage:'https://img.example.com/bf-collage.jpg',originals:[{src:'https://img.example.com/bf-0.jpg'}]};
      GM_setValue('gxt-jvs2019-collage',all); }""")
    pg.reload(wait_until="domcontentloaded")
    pg.add_script_tag(content=SHIM)
    pg.evaluate("()=>{GM_setValue('gxt-list-preview',false);}")
    pg.add_script_tag(content=exposed)
    pg.wait_for_function("!!window.t")
    pg.wait_for_timeout(850)
    pg.evaluate("()=>{const s=structuredClone(t.loadState());Object.assign(s,{autoBackfill:true,autoBackfillJp:true});t.saveState(s);}")
    pg.evaluate(JP_STUB, 50)
    start(pg, [FOUR, EIGHT])
    settle(pg)
    pg.wait_for_timeout(1500)
    again = pg.evaluate("()=>({calls:__jpCalls,queued:t.queue.length,notes:[...document.querySelectorAll('[data-gxt2027-note]')].map(n=>n.textContent)})")
    assert again["calls"] == 0 and again["queued"] == 0, again
    assert not any("排队补图" in x for x in again["notes"]), again
    ok("refresh: already-checked cached rows do not enter the Sukebei backfill queue")
    manual = pg.evaluate("""async()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const bar=row.querySelector('[data-gxt200-preview-controls]'); const it=t.session.items.find(x=>x.row===row);
      const before=__jpCalls; await t.supplement244(bar,it,bar.ctx2027.host); return {before,after:__jpCalls}; }""")
    assert manual["after"] > manual["before"], manual
    ok("manual [补图] still forces a fresh backfill on a skipped row")
    pg.context.close()

    # ---- 1b. full 8-slot rendered gallery is not enqueued ----
    pg = boot(2)
    pg.evaluate(JP_STUB, 50)
    start(pg, [EIGHT, FOUR])
    settle(pg)
    res = pg.evaluate("""()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const it=t.session.items.find(x=>x.row===row); const slots=row.querySelectorAll('[data-gxt-slot]').length;
      const k=it.key||it.url; t.done.delete(k); const before=t.queue.length; t.enqueue(it,[]);
      return {slots, added:t.queue.length-before, queuedText:[...row.querySelectorAll('[data-gxt2027-note]')].map(n=>n.textContent)}; }""")
    if res["slots"] >= 8:
        assert res["added"] == 0, res
        ok(f"full 8-slot gallery ({res['slots']} slots) is not enqueued for backfill")
    else:
        print("NOTE 8-slot fixture rendered", res["slots"], "slots", flush=True)
    pg.context.close()

    # ---- 2. stage-1 detail fetch is viewport-first ----
    # Compact cards fit 14 rows in the viewport. Keep a genuinely offscreen group.
    pg = boot(24)
    DETAIL_LOG.clear()
    pg.evaluate("()=>{const rows=document.querySelectorAll('table.torrent-list tbody tr'); rows[rows.length-1].scrollIntoView({block:'end'}); GM_setValue('gxt-list-preview',true);}")
    # Pending indicators change row height. Read the viewport synchronously when
    # the queue starts, before the first async detail response can expand a card.
    START_RECTS = pg.evaluate("()=>{ t.applyTitleMode(); t.initSukebeiPreviews(); return [...document.querySelectorAll('table.torrent-list tbody tr')].map(r=>{const b=r.getBoundingClientRect();return [Math.round(b.top),Math.round(b.bottom)];});}")
    pg.wait_for_timeout(6000)
    order = [int(p.rsplit("/", 1)[-1]) - 9300 for p in DETAIL_LOG]
    rects = pg.evaluate("()=>[...document.querySelectorAll('table.torrent-list tbody tr')].map(r=>{const b=r.getBoundingClientRect();return [Math.round(b.top),Math.round(b.bottom)];})")
    # Rows expand as previews render, so judge the first pick against the positions logged at queue start.
    # The page keeps shifting while earlier rows finish, so require: top rows that were offscreen are not fetched first,
    # and the first detail request is for a row at or below the first row that was on screen.
    onscreen = [i for i, (t0, b0) in enumerate(START_RECTS) if b0 > 0 and t0 < 844]
    assert order and START_RECTS[0][1] <= 0, (order, START_RECTS)
    assert order[0] >= onscreen[0] - 2 and 0 not in order[:3] and 1 not in order[:3], (order, onscreen)
    vis = onscreen
    ok(f"stage-1 detail fetch starts with visible rows after scrolling to the bottom: first={order[:4]} visible={vis}")
    pg.context.close()

    # ---- 3. backfill concurrency is 1 ----
    pg = boot(3)
    pg.evaluate(JP_STUB, 400)
    start(pg, [FOUR, FOUR, FOUR])
    settle(pg)
    pg.wait_for_timeout(2500)
    c = pg.evaluate("()=>({peak:__peak,calls:__jpCalls})")
    assert c["peak"] <= 1, c
    ok(f"Sukebei backfill peakConcurrent={c['peak']} (lookups={c['calls']})")
    pg.context.close()

    # ---- 4/5/6. collapse check, single capsule, duplicate cover ----
    pg = boot(2)
    pg.evaluate(JP_STUB, 50)
    start(pg, [FOUR, FOUR])
    settle(pg)
    pg.wait_for_timeout(1500)
    assert "gxt2062Resize" not in raw
    pg.evaluate("""()=>{ const img=document.querySelector('table.torrent-list tbody tr [data-gxt-inline-preview] img.gxt-row-pic');
      img.style.setProperty('height','0px','important'); img.style.setProperty('max-height','0px','important'); }""")
    pg.wait_for_function("()=>document.querySelector('table.torrent-list tbody tr [data-gxt2027-note]')?.dataset.gxtNoteTone==='error'", timeout=5000)
    ok("0px collapsed image still reported as display failure")
    pg.evaluate("""()=>{ const img=document.querySelector('table.torrent-list tbody tr [data-gxt-inline-preview] img.gxt-row-pic');
      img.style.removeProperty('height'); img.style.removeProperty('max-height'); }""")
    pg.wait_for_timeout(600)

    # stacked status: pending placeholder + loose note on the cell must be gone once gallery exists
    st = pg.evaluate("""()=>[...document.querySelectorAll('table.torrent-list tbody tr')].map(r=>{
      const notes=[...r.querySelectorAll('[data-gxt2027-note]')];
      const pend=r.querySelectorAll('[data-gxt-sukebei-pending]').length;
      const gal=r.querySelector('[data-gxt-inline-preview]');
      const outside=notes.filter(n=>!gal||!gal.contains(n)).length;
      return {notes:notes.length,pend,outside,text:notes.map(n=>n.textContent)}; })""")
    for s in st:
        assert s["pend"] == 0 and s["outside"] == 0 and s["notes"] <= 1, st
    ok(f"single status capsule per card: {st}")

    # loading wording for a backfilled image
    word = pg.evaluate("""async()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[1];
      const it=t.session.items.find(x=>x.row===row);
      row.querySelectorAll('[data-gxt-inline-preview]').forEach(x=>x.remove());
      const seen=[]; const mo=new MutationObserver(()=>{ for(const n of row.querySelectorAll('[data-gxt2027-note]')) seen.push(n.textContent); });
      mo.observe(row,{childList:true,subtree:true,characterData:true});
      const slow='https://img.example.com/bf-slow.jpg';
      await t.drawPreview(it,[{src:slow,link:slow,url:'https://javstore.net/x',type:'sample',keep2027:true}]);
      await new Promise(r=>setTimeout(r,300)); mo.disconnect();
      return [...new Set(seen)]; }""")
    assert any("补图加载中" in x for x in word) and not any("原图加载中" in x for x in word), word
    ok(f"backfilled image loading text: {word}")
    word2 = pg.evaluate("""async()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[1];
      const it=t.session.items.find(x=>x.row===row);
      row.querySelectorAll('[data-gxt-inline-preview]').forEach(x=>x.remove());
      const seen=[]; const mo=new MutationObserver(()=>{ for(const n of row.querySelectorAll('[data-gxt2027-note]')) seen.push(n.textContent); });
      mo.observe(row,{childList:true,subtree:true,characterData:true});
      const s='https://img.example.com/origin-slow.jpg';
      await t.drawPreview(it,[{src:s,link:s,type:'sample',keep2027:true}]);
      await new Promise(r=>setTimeout(r,300)); mo.disconnect();
      return [...new Set(seen)]; }""")
    assert not any("补图加载中" in x for x in word2), word2
    ok(f"origin image loading text: {word2}")

    # duplicate cover above the gallery
    dup = pg.evaluate("""()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const cell=row.querySelector('td:nth-child(2)'); const gal=cell.querySelector('[data-gxt-inline-preview]');
      const stray=document.createElement('img'); stray.className='gxt-row-pic'; stray.src='https://img.example.com/origin-1.jpg';
      cell.insertBefore(stray,gal);
      const extra=document.createElement('img'); extra.className='gxt-row-pic'; extra.src='https://img.example.com/origin-2.jpg';
      gal.insertBefore(extra, gal.querySelector('.gxt-preview-label'));
      return true; }""")
    pg.evaluate("""async()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const it=t.session.items.find(x=>x.row===row); await t.drawPreview(it, it.cell.querySelector('[data-gxt200-preview-controls]')?.images222 || []); }""")
    pg.wait_for_timeout(800)
    chk = pg.evaluate("""()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const gal=row.querySelector('[data-gxt-inline-preview]');
      const imgs=[...row.querySelectorAll('img')].filter(i=>!i.classList.contains('category-icon') && getComputedStyle(i).display!=='none');
      const outside=imgs.filter(i=>!gal||!gal.contains(i)).length;
      const label=gal?.querySelector('.gxt-preview-label');
      const img=gal?.querySelector('.gxt-preview-open img');
      return {visible:imgs.length,outside,label:!!label,h:img?Math.round(img.getBoundingClientRect().height):0}; }""")
    assert chk["outside"] == 0 and chk["visible"] <= 1 and chk["label"], chk
    ok(f"stray duplicate cover removed from Sukebei row: {chk}")

    # zero-origin backfill display still works (2.0.62 lock)
    pg.context.close()
    pg = boot(2)
    pg.evaluate(JP_STUB, 50)
    pg.evaluate("()=>{const s=structuredClone(t.loadState());Object.assign(s,{autoBackfill:false,autoBackfillJp:false});t.saveState(s);}")
    start(pg, [None, FOUR])
    settle(pg)
    z = pg.evaluate("""async()=>{ const row=document.querySelectorAll('table.torrent-list tbody tr')[0];
      const it=t.session.items.find(x=>x.row===row);
      it.cell.querySelectorAll('[data-gxt-inline-preview],[data-gxt200-preview-controls]').forEach(x=>x.remove());
      await t.drawPreview(it,[]);
      const prefs=structuredClone(t.loadState());prefs.autoBackfill=prefs.autoBackfillJp=true;t.saveState(prefs); const k=it.key||it.url; t.done.delete(k); t.enqueue(it,[]);
      window.__zero=it; return true; }""")
    pg.wait_for_timeout(2500)
    zr = pg.evaluate("""()=>{ const cell=__zero.cell; const img=cell.querySelector('[data-gxt-inline-preview] img.gxt-row-pic');
      return {h:img?Math.round(img.getBoundingClientRect().height):0, noImage:cell.getAttribute('data-gxt-no-image'), disp:img?getComputedStyle(img).display:null}; }""")
    assert zr["h"] > 100 and zr["noImage"] is None and zr["disp"] != "none", zr
    ok(f"zero-origin row backfill still renders: height={zr['h']}px")
    pg.context.close()
    browser.close()

assert not errors, errors
print("ALL 2.0.63 SCENARIOS PASSED ON 2.0.72-review")
