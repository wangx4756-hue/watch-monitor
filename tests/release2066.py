#!/usr/bin/env python3
"""2.0.66-grok: Sukebei borders, centered images, magnet pill and stable image status."""
import ast, os, re, subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
RAW = (ROOT / "watch-monitor.user.js").read_text()

def ok(message):
    print("PASS", message, flush=True)

assert "// @name         1337x & JAVDB 本地新种监控导航\n" in RAW
assert re.search(r"// @version\s+2\.0\.66-grok\n", RAW)
for field in ("updateURL", "downloadURL"):
    assert re.search(r"// @" + field + r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.66-grok/watch-monitor\.user\.js", RAW)
assert "const limit=1;" in RAW
assert "gxt2064LazyImage" not in RAW and "gxt2064ScanLazy" not in RAW

BASE = ROOT / "tests" / "release2063.py"
ns = {"__file__": str(BASE), "__name__": "fixtures2063"}
body = ast.parse(BASE.read_text().split("with sync_playwright() as p:")[0]).body
keep = [n for n in body if not isinstance(n, (ast.Assert, ast.For, ast.Expr))]
exec(compile(ast.Module(keep, []), str(BASE), "exec"), ns)

def historical(ref):
    p = subprocess.run(["git", "show", ref + ":watch-monitor.user.js"], cwd=ROOT, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 else None

STABLE = historical("v2.0.63-grok")
PREVIOUS = historical("v2.0.65-grok")

def function(text, name):
    m = re.search(r"^  (?:async )?function " + re.escape(name) + r"\(", text, re.M)
    assert m, name
    end = re.search(r"^  (?:async )?function ", text[m.end():], re.M)
    return text[m.start():m.end() + end.start()] if end else text[m.start():]

if STABLE:
    for name in ("gxt2027Note", "gxt2063DropLooseNotes", "gxt2027Attach", "gxt2027Paint",
                 "gxt2027Loose", "gxt2027StatusText", "gxt2062Conclusion", "gxt2062SetTone",
                 "gxt2032ApplyNoteClass", "gxt2029RenderTrace", "gxt2062ClearParentEmpty",
                 "loadDisplayedImage"):
        assert function(RAW, name) == function(STABLE, name), name
    ok("image status rendering, tones and click traces are identical to 2.0.63")

def exposed(text):
    current_cut = RAW.rindex("})();")
    existing = ns["exposed"]
    addition = existing[len(ns["raw"][:ns["raw"].rindex("})();")]):existing.rindex("})();")]
    cut = text.rindex("})();")
    return text[:cut] + addition + text[cut:]

EIGHT = ns["EIGHT"]
BACKFILL = [dict(x, src=f"https://javstore.net/bf-{i}.jpg", origin2027="JAVStore", fallback2012=True)
            for i, x in enumerate(EIGHT)]

def page_html(site):
    magnet = "magnet:?xt=urn:btih:" + "b" * 40
    if site == "1337x":
        return f'''<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body>
        <table class="table-list"><tbody><tr><td class="coll-1 name"><a href="/torrent/9300/demo/">HEYZO-1000 Demo</a></td>
        <td class="coll-2">20</td><td class="coll-3">1</td><td class="coll-4">1 GiB</td><td class="coll-5">user</td></tr></tbody></table></body></html>'''
    return f'''<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body>
    <table class="torrent-list"><tbody><tr><td>cat</td><td colspan="2">
    <a href="/view/9300">FC2-PPV-5032474 Demo</a><a href="{magnet}">magnet</a></td>
    <td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr></tbody></table></body></html>'''

def boot(browser, text, site="sukebei", images=BACKFILL):
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    errors = []
    def serve(route):
        u = urlsplit(route.request.url)
        if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
            return route.fulfill(content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460"><rect width="800" height="460" fill="#5a8"/></svg>')
        if u.hostname == "sukebei.nyaa.si" and u.path.startswith("/view/"):
            detail = '<div id="torrent-description">' + "".join(
                f'<a href="{x["src"]}"><img src="{x["src"]}"></a>' for x in images) + "</div>"
            return route.fulfill(content_type="text/html", body=detail)
        if u.path == "/":
            return route.fulfill(content_type="text/html", body=page_html(site))
        return route.fulfill(status=404, content_type="text/html", body="")
    ctx.route("**/*", serve)
    pg = ctx.new_page()
    pg.set_default_timeout(15000)
    pg.on("pageerror", lambda e: errors.append(str(e)))
    url = ns["URL"] if site == "sukebei" else "https://1337x.to/"
    pg.goto(url, wait_until="domcontentloaded")
    pg.add_script_tag(content=ns["SHIM"])
    pg.evaluate("()=>GM_setValue('gxt-list-preview',false)")
    pg.add_script_tag(content=exposed(text))
    pg.wait_for_function("!!window.t")
    pg.wait_for_timeout(700)
    if site == "sukebei":
        initial = pg.evaluate("()=>getComputedStyle(document.querySelector('table.torrent-list tbody tr > td:nth-child(2)')).borderBottomWidth")
        pg.evaluate("""images=>{
          t.setJp(async()=>({originals:[],extra:[],collage:''}));
          const row=document.querySelector('table.torrent-list tbody tr');
          const item=t.sukebeiPreviewDetail(row);item.scope='sukebei';
          t.previewCacheWrite(item.key,images,'sukebei');
          GM_setValue('gxt-list-preview',true);t.applyTitleMode();t.initSukebeiPreviews();
        }""", images)
        pg.wait_for_timeout(2500)
        if images is BACKFILL:
            pg.evaluate("""async images=>{
              const row=document.querySelector('table.torrent-list tbody tr');
              const item=t.session.items.find(x=>x.row===row)||t.sukebeiPreviewDetail(row);
              row.querySelectorAll('[data-gxt-inline-preview]').forEach(x=>x.remove());
              await t.drawPreview(item,images);
            }""",images)
            pg.wait_for_timeout(1000)
        return pg, errors, initial
    return pg, errors, None

LAYOUT = r"""() => {
 const row=document.querySelector('table.torrent-list tbody tr');
 const td=row.children[1];
 const img=[...row.querySelectorAll('.gxt-preview-gallery img.gxt-row-pic')].find(e=>e.getClientRects().length);
 const gal=row.querySelector('.gxt-preview-gallery');
 const t=td.getBoundingClientRect(),i=img.getBoundingClientRect(),g=gal.getBoundingClientRect();
 const s=getComputedStyle(td),gs=getComputedStyle(gal),is=getComputedStyle(img);
 return {left:i.left-t.left,right:t.right-i.right,contentLeft:i.left-t.left-parseFloat(s.paddingLeft),
   contentRight:t.right-i.right-parseFloat(s.paddingRight),width:i.width,
   border:s.borderBottomWidth,borderColor:s.borderBottomColor,
   gallery:[gs.width,gs.maxWidth,gs.marginLeft,gs.marginRight],image:[is.display,is.marginLeft,is.marginRight,is.width],
   innerWidth:t.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),galleryWidth:g.width};
}"""

NOTES = r"""async mode => {
 const row=document.querySelector('table.torrent-list tbody tr');
 const delay=ms=>new Promise(r=>setTimeout(r,ms));
 const read=()=>[...row.querySelectorAll('[data-gxt2027-note]')].map(n=>{
   const s=getComputedStyle(n),b=n.getBoundingClientRect();
   const img=row.querySelector('.gxt-preview-gallery img.gxt-row-pic');
   const trace=row.querySelector('[data-gxt2029-trace]');
   return {html:n.outerHTML,text:n.textContent,tone:n.dataset.gxtNoteTone,
     visible:!!n.getClientRects().length&&b.width>0&&b.height>0&&s.display!=='none'&&s.visibility!=='hidden',
     below:!!img&&b.top>=img.getBoundingClientRect().bottom-1,
     inControls:!!n.closest('[data-gxt200-preview-controls]'),
     bg:s.backgroundColor,color:s.color,border:s.border,radius:s.borderRadius,
     trace:trace?trace.querySelector('div')?.textContent:null,
     traceVisible:!!trace&&!!trace.getClientRects().length};
 });
 const out={slots:row.querySelectorAll('[data-gxt-slot]').length,pics:document.documentElement.classList.contains('gxt-pics-all')};
 out.initial=read();
 if(mode==='origin')return out;
 const n=row.querySelector('[data-gxt2027-note]');
 if(!n)return out;
 n.click();await delay(150);out.open=read();
 row.querySelector('[data-gxt2027-note]').click();await delay(150);out.closed=read();
 const img=row.querySelector('.gxt-preview-gallery img.gxt-row-pic');
 img.style.setProperty('height','0px','important');img.style.setProperty('max-height','0px','important');
 await delay(600);out.error=read();
 return out;
}"""

LIST1337 = r"""() => {
 const td=document.querySelector('table.table-list tbody tr > td.coll-1');
 const s=getComputedStyle(td);
 const gal=document.createElement('div');gal.className='gxt-preview-gallery';
 const img=document.createElement('img');img.className='gxt-row-pic';gal.append(img);td.append(gal);
 const pick=(e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]]));
 const keys=['display','width','maxWidth','marginTop','marginLeft','marginRight','marginBottom','padding','backgroundColor','borderBottom'];
 const out={cell:pick(td,keys),gallery:pick(gal,keys),image:pick(img,keys),html:document.documentElement.className};
 const originalClass=td.className;
 out.variants={};
 for(const cls of ['coll-1','name','coll-1 name']){
   td.className=cls;
   out.variants[cls]=getComputedStyle(td).borderBottomWidth;
 }
 td.className=originalClass;
 gal.remove();return out;
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"),
                                headless=True, args=["--no-sandbox", "--disable-gpu"])

    pg, errors, initial = boot(browser, RAW)
    assert initial == "0px", initial
    pics = pg.evaluate(LAYOUT)
    assert pics["border"] == "0px", pics
    current_notes = pg.evaluate(NOTES, "backfill")
    assert current_notes["slots"] == 8 and current_notes["pics"], current_notes
    assert len(current_notes["initial"]) == 1, current_notes
    note = current_notes["initial"][0]
    assert note["visible"] and note["below"] and not note["inControls"], note
    assert (note["text"], note["tone"], note["bg"], note["color"]) == (
        "补图 · JAVStore", "ok", "rgb(232, 247, 238)", "rgb(22, 101, 52)"), note
    assert current_notes["open"][0]["traceVisible"], current_notes
    assert not current_notes["closed"][0]["trace"], current_notes
    assert len(current_notes["error"]) == 1 and current_notes["error"][0]["tone"] == "error", current_notes
    ok(f"eight-slot FC2 backfilled card: one visible image status below image, click opens/closes trace: {note['text']}")
    assert not errors, errors
    pg.context.close()

    pg, errors, initial = boot(browser, RAW, images=EIGHT)
    origin = pg.evaluate(NOTES, "origin")
    assert origin["slots"] == 8 and origin["initial"] == [], origin
    layouts = [pics, pg.evaluate(LAYOUT)]
    pg.locator(".gxt-readable-title").first.click()
    pg.wait_for_timeout(1200)
    layouts.append(pg.evaluate(LAYOUT))
    for layout in layouts:
        assert layout["border"] == "0px", layout
        assert abs(layout["left"] - layout["right"]) <= 1, layout
        assert abs(layout["contentLeft"]) <= 1 and abs(layout["contentRight"]) <= 1, layout
    ok("Sukebei list, display-image and expanded cards have no 8px border; images are centered and fill content width")
    print("   layout:", [(round(x["left"], 2), round(x["right"], 2)) for x in layouts])

    states = pg.evaluate("""() => {
      const row=document.querySelector('table.torrent-list tbody tr');
      const e=row.querySelector('.gxt250-magnet-pill');
      const original=e.className;
      const parent=e.parentElement.getBoundingClientRect();
      const out={count:row.querySelectorAll('.gxt250-magnet-pill').length};
      for(const tone of ['hit','warn','empty']){
        e.className='gxt-btn gxt250-magnet-pill is-'+tone;
        const s=getComputedStyle(e);
        out[tone]={bg:s.backgroundColor,color:s.color,border:s.borderTopColor,radius:s.borderRadius,
          width:e.getBoundingClientRect().width,parent:parent.width,display:s.display};
      }
      e.className=original;
      out.actualHit=original.includes('is-hit');
      const other=[...row.querySelectorAll('[data-gxt-row-tools] button')].filter(b=>
        b.matches('[data-gxt-detail],[data-gxt-en-save],[data-gxt-rescue-toggle],button[data-picture-retry]') ||
        b.textContent.trim()==='重新找图');
      out.other=other.map(b=>{const s=getComputedStyle(b);return [b.textContent.trim(),s.backgroundColor,s.color,s.borderRadius,s.padding];});
      return out;
    }""")
    assert states["count"] == 1 and states["actualHit"], states
    expected = {
        "hit": ("rgb(228, 248, 239)", "rgb(20, 83, 45)", "rgb(188, 232, 210)"),
        "warn": ("rgb(254, 243, 199)", "rgb(146, 64, 14)", "rgb(252, 211, 77)"),
        "empty": ("rgb(241, 245, 249)", "rgb(100, 116, 139)", "rgb(203, 213, 225)"),
    }
    for tone, colors in expected.items():
        st = states[tone]
        assert (st["bg"], st["color"], st["border"]) == colors, (tone, st)
        assert st["radius"] == "999px" and 0 < st["width"] < st["parent"] * 0.75, (tone, st)
    pill = pg.locator(".gxt250-magnet-pill")
    pill.click()
    assert pg.locator("[data-gxt249-report]").is_visible()
    pill.click()
    assert not pg.locator("[data-gxt249-report]").is_visible()
    ok(f"expanded Sukebei magnet capsule restored: {states['hit']['width']:.1f}px wide, green/yellow/gray, rounded, toggles details")
    assert not errors, errors
    pg.context.close()

    if STABLE:
        pg, errors, _ = boot(browser, STABLE)
        stable_notes = pg.evaluate(NOTES, "backfill")
        assert current_notes == stable_notes, (current_notes, stable_notes)
        assert not errors, errors
        pg.context.close()
        pg, errors, _ = boot(browser, STABLE, images=EIGHT)
        assert pg.evaluate(NOTES, "origin") == origin
        assert not errors, errors
        pg.context.close()
        ok("backfilled and complete-origin image status behavior exactly matches 2.0.63")

    results = {}
    for label, text in [("current", RAW), ("previous", PREVIOUS)]:
        if not text:
            continue
        pg, errors, _ = boot(browser, text, site="1337x")
        results[label] = pg.evaluate(LIST1337)
        assert not errors, errors
        pg.context.close()
    cur = results["current"]
    assert cur["variants"] == {"coll-1": "0px", "name": "0px", "coll-1 name": "0px"}, cur
    assert cur["cell"]["borderBottom"].startswith("0px"), cur
    if "previous" in results:
        prev = results["previous"]
        for section in ("gallery", "image"):
            assert cur[section] == prev[section], (section, results)
        assert {k:v for k,v in cur["cell"].items() if k != "borderBottom"} == {
            k:v for k,v in prev["cell"].items() if k != "borderBottom"}, results
    ok("1337x coll-1 and name cells have no bottom border; other 1337x cell, gallery and image styles unchanged")

    if PREVIOUS:
        pg, errors, _ = boot(browser, PREVIOUS, images=EIGHT)
        pg.locator(".gxt-readable-title").first.click()
        pg.wait_for_timeout(1200)
        other = pg.evaluate("""() => {
          const row=document.querySelector('table.torrent-list tbody tr');
          return [...row.querySelectorAll('[data-gxt-row-tools] button')].filter(b=>
            b.matches('[data-gxt-detail],[data-gxt-en-save],[data-gxt-rescue-toggle],button[data-picture-retry]') ||
            b.textContent.trim()==='重新找图').map(b=>{
              const s=getComputedStyle(b);return [b.textContent.trim(),s.backgroundColor,s.color,s.borderRadius,s.padding];
            });
        }""")
        assert states["other"] == other, (states["other"], other)
        assert not errors, errors
        pg.context.close()
        ok("other toolbar buttons retain their previous styles")
    browser.close()

print("ALL 2.0.66-grok CHECKS PASSED")
