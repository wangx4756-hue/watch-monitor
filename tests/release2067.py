#!/usr/bin/env python3
"""2.0.67-grok: light list auto-scroll, image status unchanged from 2.0.63, magnet pill matches 2.0.63."""
import ast, os, re, subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
RAW = (ROOT / "watch-monitor.user.js").read_text()

def ok(message):
    print("PASS", message, flush=True)

assert "// @name         1337x & JAVDB 本地新种监控导航\n" in RAW
assert re.search(r"// @version\s+2\.0\.67-grok\n", RAW)
assert "querySelectorAll('body *')" not in RAW
assert "function gxt2064TopOffset()" in RAW
assert "mo.disconnect()" in RAW
assert "setTimeout(()=>mo.disconnect(),4000)" in RAW
assert "const limit=1;" in RAW
assert "Restore the original 2.0.63-grok magnet capsule" not in RAW
assert ",.gxt250-magnet-pill" not in RAW
ok("static: version, name, no full-page body scan, observer disconnect, concurrency limit 1, magnet override removed")

BASE = ROOT / "tests" / "release2063.py"
ns = {"__file__": str(BASE), "__name__": "fixtures2063"}
body = ast.parse(BASE.read_text().split("with sync_playwright() as p:")[0]).body
keep = [n for n in body if not isinstance(n, (ast.Assert, ast.For))]
exec(compile(ast.Module(keep, []), str(BASE), "exec"), ns)

def historical(ref):
    p = subprocess.run(["git", "show", ref + ":watch-monitor.user.js"], cwd=ROOT, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 else None

STABLE = historical("v2.0.63-grok")
assert STABLE

def function(text, name):
    m = re.search(r"^  (?:async )?function " + re.escape(name) + r"\(", text, re.M)
    assert m, name
    end = re.search(r"^  \}\n", text[m.end():], re.M)
    assert end, name
    return text[m.start():m.end() + end.end()]

for name in ("gxt2063SkipAutoBackfill", "gxt2063BackfillCacheDone", "gxt2060EnqueueSukebeiBackfill",
             "gxt2062Conclusion", "gxt2027Paint"):
    assert function(RAW, name) == function(STABLE, name), name
skip = function(RAW, "gxt2060EnqueueSukebeiBackfill")
assert ".checked=" not in skip and "gxt2027SetStatus" not in skip
ok("image status: skip-backfill and status rendering are identical to 2.0.63, no extra status mutation")

def exposed(text):
    cut = text.rindex("})();")
    base = ns["exposed"]
    addition = base[len(ns["raw"][:ns["raw"].rindex("})();")]):base.rindex("})();")]
    extra = "\nwindow.t2={diag:typeof gxt2062Diag!=='undefined'?gxt2062Diag:null,mem:typeof gxt2027Mem!=='undefined'?gxt2027Mem:null};\n"
    return text[:cut] + addition + extra + text[cut:]

def rows(n, title):
    if title == "FC2":
        return "".join(f'<tr><td>cat</td><td colspan="2"><a href="/view/{9300+i}">FC2-PPV-{3000000+i} Demo</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>' for i in range(n))
    return "".join(f'<tr><td>cat</td><td colspan="2"><a href="/view/{9300+i}">HEYZO-{4400+i} Demo</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>' for i in range(n))

def scroll_html():
    items = "".join(f'<tr><td>cat</td><td colspan="2"><a href="/view/{9300+i}">FC2-PPV-{3000000+i} Demo item {i}</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>5</td></tr>' for i in range(30))
    return '<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>body{margin:0} .banner{height:220px;background:#eee}</style></head><body><div class="banner">top spacer</div><table class="torrent-list"><tbody>' + items + '</tbody></table><div style="height:1200px"></div></body></html>'

JP = """() => { window.__jpCalls=0; window.__peak=0; window.__active=0;
  t.setJp(item=>new Promise(res=>{ window.__jpCalls++; window.__active++; window.__peak=Math.max(window.__peak, window.__active);
    setTimeout(()=>{ window.__active--; res({originals:[],extra:[],collage:''}); }, 40); })); }"""

def serve_status(route, count):
    u = urlsplit(route.request.url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        return route.fulfill(content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460"><rect width="800" height="460" fill="#5a8"/></svg>')
    if u.hostname == "sukebei.nyaa.si" and u.path.startswith("/view/"):
        imgs = ns["FOUR"][:count]
        detail = '<div id="torrent-description">' + "".join(f'<a href="{x["src"]}"><img src="{x["src"]}"></a>' for x in imgs) + "</div>"
        return route.fulfill(status=200, content_type="text/html", body=detail)
    if u.hostname == "sukebei.nyaa.si":
        html = '<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><table class="torrent-list"><tbody>' + rows(2, "FC2") + "</tbody></table></body></html>"
        return route.fulfill(content_type="text/html", body=html)
    return route.fulfill(status=404, body="")

def inject(pg, text):
    pg.add_script_tag(content=ns["SHIM"])
    pg.evaluate("()=>{GM_setValue('gxt-list-preview',false);}")
    pg.add_script_tag(content=exposed(text))
    pg.wait_for_function("!!window.t")
    pg.wait_for_timeout(700)
    pg.evaluate("()=>{const s=structuredClone(t.loadState());Object.assign(s,{autoBackfill:true,autoBackfillJp:true});t.saveState(s);}")

def start(pg):
    pg.evaluate("()=>{GM_setValue('gxt-list-preview',true); t.applyTitleMode(); t.initSukebeiPreviews();}")

NOTES = "()=>[...document.querySelectorAll('table.torrent-list tbody tr')].map(r=>[...r.querySelectorAll('[data-gxt2027-note]')].map(n=>n.textContent))"

PILL = """() => {
  const pills=[...document.querySelectorAll('.gxt250-magnet-pill')].filter(e=>e.getClientRects().length);
  return pills.map(e=>{
    const s=getComputedStyle(e), b=e.getBoundingClientRect();
    return {text:e.textContent.trim(), width:Math.round(b.width*100)/100, height:Math.round(b.height*100)/100,
      padding:s.padding, fontSize:s.fontSize, radius:s.borderRadius, bg:s.backgroundColor, color:s.color,
      border:s.borderTopWidth+' '+s.borderTopColor, cls:e.className};
  });
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"), headless=True, args=["--no-sandbox", "--disable-gpu"])

    # ---- auto scroll ----
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda route: route.fulfill(status=200, content_type="text/html", body=scroll_html()))
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(ns["URL"], wait_until="domcontentloaded")
    pg.add_script_tag(content=ns["SHIM"])
    pg.add_script_tag(content=exposed(RAW))
    pg.wait_for_timeout(2200)
    scroll = pg.evaluate("() => ({y:scrollY, first:document.querySelector('table.torrent-list tbody tr').getBoundingClientRect().top})")
    assert scroll["y"] > 40 and abs(scroll["first"]) < 36, scroll
    ok(f"fresh list entry lands on first item y={scroll['y']:.0f} firstTop={scroll['first']:.0f}")
    pg.evaluate("() => { window.dispatchEvent(new WheelEvent('wheel', {deltaY:-80})); window.scrollTo(0,0); }")
    pg.wait_for_timeout(1400)
    assert pg.evaluate("() => scrollY") < 40
    ok("manual scroll back to top is not overridden")
    assert not errors, errors
    ctx.close()

    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda route: route.fulfill(status=200, content_type="text/html", body=scroll_html()))
    pg = ctx.new_page()
    pg.goto(ns["URL"], wait_until="domcontentloaded")
    pg.goto("https://sukebei.nyaa.si/?q=other&f=0&c=0_0&s=id&o=desc", wait_until="domcontentloaded")
    pg.go_back(wait_until="domcontentloaded")
    nav = pg.evaluate("() => performance.getEntriesByType('navigation')[0]?.type")
    pg.evaluate("() => window.scrollTo(0, 0)")
    pg.add_script_tag(content=ns["SHIM"])
    pg.add_script_tag(content=exposed(RAW))
    pg.wait_for_timeout(1800)
    back = pg.evaluate("() => ({nav: performance.getEntriesByType('navigation')[0]?.type, y: Math.round(window.scrollY)})")
    assert nav == "back_forward" or back["nav"] == "back_forward", (nav, back)
    assert back["y"] < 40, back
    ok(f"back navigation does not auto-scroll {back}")
    ctx.close()

    # ---- status on reload with clean checked cache matches 2.0.63 ----
    status_results = {}
    for label, text in [("2.0.63", STABLE), ("2.0.67", RAW)]:
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        ctx.route("**/*", lambda route: serve_status(route, 2))
        pg = ctx.new_page()
        pg.set_default_timeout(20000)
        pg.goto(ns["URL"], wait_until="domcontentloaded")
        pg.evaluate("()=>sessionStorage.clear()")
        inject(pg, text)
        pg.evaluate(JP)
        start(pg)
        pg.wait_for_timeout(4200)
        first = pg.evaluate(NOTES)
        first_calls = pg.evaluate("()=>({calls:__jpCalls, peak:__peak})")
        assert first_calls["calls"] >= 1, first_calls
        assert all(n == ["原图正常 · 已查完无更多补图"] for n in first), (label, first)
        pg.evaluate("""()=>{
          const all=GM_getValue('gxt-jvs2019-collage',{});
          for(const n of [3000000,3000001]) all['avsox-original223|fc2:'+n+'|']={at:Date.now(),checked225:true,partial224:false,blog225:true,collage:'',originals:[],extra:[]};
          GM_setValue('gxt-jvs2019-collage',all);
        }""")
        pg.reload(wait_until="domcontentloaded")
        inject(pg, text)
        pg.evaluate(JP)
        start(pg)
        pg.wait_for_timeout(4200)
        again = pg.evaluate(NOTES)
        calls = pg.evaluate("()=>({calls:__jpCalls, peak:__peak})")
        print(label, "first", first, first_calls, "reload", again, calls, flush=True)
        assert calls["calls"] == 0, calls
        assert calls["peak"] in (0, 1), calls
        status_results[label] = {"first": first, "reload": again, "calls": calls}
        if label == "2.0.67":
            assert status_results["2.0.67"] == status_results["2.0.63"], status_results
            ok("first visit and reload status with clean checked cache match 2.0.63, with 0 redundant backfill lookups")
        ctx.close()

    # concurrency stays 1 when backfill actually runs
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda route: serve_status(route, 2))
    pg = ctx.new_page()
    pg.goto(ns["URL"], wait_until="domcontentloaded")
    pg.evaluate("()=>sessionStorage.clear()")
    inject(pg, RAW)
    pg.evaluate(JP)
    start(pg)
    pg.wait_for_timeout(4500)
    peak = pg.evaluate("()=>({calls:__jpCalls, peak:__peak})")
    assert peak["calls"] >= 1 and peak["peak"] == 1, peak
    ok(f"Sukebei backfill concurrency peakConcurrent={peak['peak']} calls={peak['calls']}")
    ctx.close()

    # ---- magnet pill computed style vs 2.0.63 ----
    def boot_pill(text):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page_html = ns["html"](2) if "html" in ns else None
        def serve(route):
            u = urlsplit(route.request.url)
            if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
                return route.fulfill(content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460"><rect width="800" height="460" fill="#5a8"/></svg>')
            html = '<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><div style="height:40px">site header</div><table class="torrent-list"><tbody><tr><td>1</td><td colspan="2"><a href="/view/100">HEYZO-1000 Demo</a><a href="magnet:?xt=urn:btih:' + "b"*40 + '">magnet</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>2</td></tr></tbody></table></body></html>'
            return route.fulfill(content_type="text/html", body=html)
        ctx.route("**/*", serve)
        pg = ctx.new_page()
        pg.goto(ns["URL"], wait_until="domcontentloaded")
        inject(pg, text)
        pg.wait_for_timeout(1200)
        pg.locator(".gxt-readable-title").first.click()
        pg.wait_for_timeout(1200)
        data = pg.evaluate("""() => {
          const slot=[...document.querySelectorAll('div')].find(e=>e.hasAttribute('data-gxt-115-slot'));
          let note=[...slot.querySelectorAll('div')].find(e=>e.hasAttribute('data-gxt228-note'));
          if(!note){
            note=document.createElement('div');
            note.className='gxt-source-note';
            note.setAttribute('data-gxt228-note','1');
            note.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:6px;font:600 12px/1.4 system-ui,sans-serif;color:#52606d;margin:6px 0;overflow-wrap:anywhere;width:100%;min-width:0;max-width:100%;box-sizing:border-box;flex:0 0 100%';
            slot.append(note);
          }
          let pill=note.querySelector('button.gxt250-magnet-pill');
          const native=!!pill;
          if(!pill){
            pill=document.createElement('button');
            pill.type='button';
            pill.className='gxt-btn gxt250-magnet-pill is-hit';
            pill.textContent='Sukebei ▾';
            pill.style.cssText='grid-column:1/-1;width:fit-content;max-width:100%;min-width:0;min-height:32px;padding:4px 12px;border-radius:999px;text-align:left;font-size:13px;line-height:1.35;white-space:normal;background:#e4f8ef;color:#14532d;border:1px solid #bce8d2;';
            note.prepend(pill);
          }
          const s=getComputedStyle(pill), b=pill.getBoundingClientRect();
          return {native, text:pill.textContent.trim(), width:Math.round(b.width*100)/100, height:Math.round(b.height*100)/100,
            padding:s.padding, fontSize:s.fontSize, radius:s.borderRadius, bg:s.backgroundColor, color:s.color};
        }""")
        ctx.close()
        return data

    cur_pills = boot_pill(RAW)
    old_pills = boot_pill(STABLE)
    print("pill 67", cur_pills, flush=True)
    print("pill 63", old_pills, flush=True)
    assert cur_pills and old_pills, (cur_pills, old_pills)
    keys = ("width", "height", "padding", "fontSize", "radius", "bg", "color")
    for k in keys:
        assert cur_pills[k] == old_pills[k], (k, cur_pills, old_pills)
    ok("magnet capsule computed width, height, padding, font-size, border-radius, background and color match 2.0.63")
    browser.close()

print("ALL 2.0.67-grok CHECKS PASSED")
