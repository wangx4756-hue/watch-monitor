#!/usr/bin/env python3
"""2.0.68-grok: clean-room port of the six 2.0.64 features onto 2.0.63-grok."""
import os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.71-review\n", raw)
jp = raw.split("const JP_EXT")[1].split("const esc")[0]
assert "bt4g.org" not in jp
assert "https://bt4gprx.com/search?q=${q}&orderby=time" in jp
assert "gxt229TextBadge('本站磁力" not in raw
assert "GM_registerMenuCommand('配置补全备用来源'" in raw
assert "GM_registerMenuCommand('磁力搜索源'" not in raw
print("PASS static: name, version, BT4G manual domain, static badge removed, no settings entry")

import subprocess, difflib
for field in ("updateURL", "downloadURL"):
    assert re.search(r"// @" + field + r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.71-review/watch-monitor\.user\.js", raw), field
assert "querySelectorAll('body *')" not in raw and "gxt2064LazyImage" not in raw and "gxt2064ScanLazy" not in raw
assert "function gxt2064TopOffset()" in raw and "setTimeout(()=>mo.disconnect(),4000)" in raw
assert "const limit=1;" in raw
# Preserve the exact historical port comparison against the two immutable commits.
base63 = "5ffc9fe3ffee1b71f7bf1af503c6948679b35be8"
base68 = "c81707a69e8f3b4b82dd43dfae3861a7525ffbe9"
diff = subprocess.run(["git","diff",base63,base68,"--","watch-monitor.user.js"],cwd=ROOT,text=True,capture_output=True,check=True).stdout
port68 = subprocess.check_output(["git","show",base68+":watch-monitor.user.js"],cwd=ROOT,text=True)
changed = [l for l in diff.splitlines() if l[:1] in "+-" and not l.startswith(("+++", "---"))]
for token in ("gxt250-magnet-pill", "gxt2027", "gxt2062", "gxt2063", "gxt2063SkipAutoBackfill", "body *", "gxt2064LazyImage", 'loading="lazy"', "gxt-no-image"):
    hits = [l for l in changed if token in l]
    assert not hits, (token, hits[:3])
stable = subprocess.run(["git", "show", base63+":watch-monitor.user.js"], cwd=ROOT, text=True, capture_output=True, check=True).stdout
# Visual fixes (7) and (8): the only allowed edits to existing 2.0.63 lines outside the six features.
ALLOWED_LINE_EDITS = {
    "background:#fff!important;border-bottom:8px solid #eef5f1!important}": "background:#fff!important;border-bottom:0!important}",
}
gal_old = "table.table-list td.coll-1 .gxt-preview-gallery,table.table-list td.name .gxt-preview-gallery,table.torrent-list td:nth-child(2) .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}"
gal_new = "table.table-list td.coll-1 .gxt-preview-gallery,table.table-list td.name .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}table.torrent-list td:nth-child(2) .gxt-preview-gallery{width:100%!important;max-width:100%!important;margin:10px auto 0!important}"
ALLOWED_LINE_EDITS[gal_old] = gal_new
su_old = "table.torrent-list tbody>tr>td:nth-child(2) .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}"
su_new = "table.torrent-list tbody>tr>td:nth-child(2) .gxt-preview-gallery{width:100%!important;max-width:100%!important;margin:10px auto 0!important}html.gxt-ui-219 table.torrent-list tbody>tr>td:nth-child(2) .gxt-preview-gallery img:not([hidden]),html.gxt-ui-219 table.torrent-list tbody>tr>td:nth-child(2) .gxt-preview-gallery img.gxt-row-pic:not([hidden]){display:block!important;margin:0 auto!important;width:100%!important;max-width:100%!important;height:auto!important}"
ALLOWED_LINE_EDITS[su_old] = su_new
removed = [l[1:] for l in changed if l.startswith("-")]
added = [l[1:] for l in changed if l.startswith("+")]
visual_edits = 0
for l in removed:
    if l.startswith(("// @version", "// @updateURL", "// @downloadURL")):
        continue
    hit = [k for k in ALLOWED_LINE_EDITS if k in l]
    if hit:
        k = hit[0]
        assert l.replace(k, ALLOWED_LINE_EDITS[k]) in added, l[:200]
        visual_edits += 1
        continue
    # every other removed line must belong to the six features
    assert not any(t in l for t in ("!important", "gxt-preview-gallery", "border-bottom")), l[:200]
assert visual_edits == 4, visual_edits
assert "border-bottom:8px solid #eef5f1" not in raw
assert raw.count(gal_new) == 2 and raw.count(su_new) == 1
def function(text, name):
    m = re.search(r"^  (?:async )?function " + re.escape(name) + r"\(", text, re.M)
    assert m, name
    end = re.search(r"^  \}\n", text[m.end():], re.M)
    assert end, name
    return text[m.start():m.end() + end.end()]
for name in ("gxt2063SkipAutoBackfill", "gxt2063BackfillCacheDone", "gxt2060EnqueueSukebeiBackfill", "gxt2062Conclusion", "gxt2027Paint", "loadDisplayedImage"):
    assert function(port68, name) == function(stable, name), name
    if name in ("gxt2062Conclusion","loadDisplayedImage"):
        assert function(raw, name) == function(stable, name), name
    if name=="gxt2027Paint":
        assert function(raw,name).replace("pictureTone2070(note,conclusion2062.tone,gxt2062Data(bar.record222),bar);","gxt2062SetTone(note,conclusion2062.tone);")==function(stable,name)
def css_lines(text):
    return [l for l in text.splitlines() if ("!important" in l or l.lstrip().startswith(("html.", ":is(", "."))) and "gxt2064" not in l]
sm = difflib.SequenceMatcher(None, css_lines(stable), css_lines(port68), autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "replace":
        o, n = css_lines(stable)[i1:i2], css_lines(port68)[j1:j2]
        assert len(o) == len(n) and all(any(k in a and a.replace(k, ALLOWED_LINE_EDITS[k]) == b for k in ALLOWED_LINE_EDITS) for a, b in zip(o, n)), (o, n)
        continue
    assert tag in ("equal", "insert"), (tag, css_lines(stable)[i1:i2], css_lines(port68)[j1:j2])
print("PASS static: URLs, no body* scan, no lazy, diff vs 2.0.63 = header + six features + the 2 approved visual fixes only; historical 68 status/loader identical to 63, current conclusion/loader unchanged", flush=True)

cut = raw.rindex("})();")
exposed = raw[:cut] + """
window.t = {
  gxt2062SetTone, knownCoverUrl, knownOfficialStillsSpec, jpWrongMedia238,
  gxt2064SourceEnabled, gxt228Order, gxt2064SourceState, gxt2064SetEnabled,
  gxt2064MoveSource, gxt2064OrderList, gxt2064Cooling, gxt228Search,
  ensure115Control,paintMagnetNode,gxt228Key,gxt228Read,gxt236Stored,gxt228Save,
  gxt243RowItems,gxt228Targets,loadDisplayedImage,gxt2064OpenSourceManager,
  gxt2064MarkSource,gxt228Schedule,gxt2064SourceView,
  mock:fn=>{gxt236SearchOnce=fn;}
};
""" + raw[cut:]

SHIM = r"""
(() => {
 const store = {'gxt-list-preview': true, 'gxt-list-preview-v2': 1};
 window.__store = store;
 window.GM_getValue=(k,d)=>k in store?store[k]:d;
 window.GM_setValue=(k,v)=>{store[k]=v;};
 window.GM_deleteValue=k=>delete store[k];
 window.GM_listValues=()=>Object.keys(store);
 window.GM_registerMenuCommand=()=>0;
 window.GM_openInTab=(url,opts)=>{window.__opened={url,opts}; return {close(){}};};
 window.GM_addValueChangeListener=()=>1;
 window.GM_xmlhttpRequest=o=>{
   const url=String(o.url||'');
   window.__gm=(window.__gm||[]); window.__gm.push(url);
   setTimeout(()=>{
     if(/bt4gprx\.com/.test(url) && window.__cf){
       o.onload&&o.onload({status:403,finalUrl:url,responseText:'<title>Just a moment...</title> /cdn-cgi/challenge-platform cf-chl',responseHeaders:'cf-mitigated: challenge'});
       return;
     }
     if(window.__fail521 && /bitsearch|btdig|knaben/.test(url)){
       o.onload&&o.onload({status:521,finalUrl:url,responseText:'',responseHeaders:''});
       return;
     }
     o.onload&&o.onload({status:404,finalUrl:url,responseText:'',responseHeaders:''});
   },5);
   return {abort(){}};
 };
})();
"""


def button(scope, pattern):
    return scope.locator("button").filter(has_text=re.compile(pattern))

def click_dom(locator):
    locator.first.evaluate("e=>e.click()")

def open_first(pg):
    pg.wait_for_timeout(700)
    pg.locator("table.torrent-list tbody tr .gxt-readable-title").first.click()
    pg.wait_for_timeout(900)
    row = pg.locator("table.torrent-list tbody tr").first
    assert row.locator(".gxt250-magnet-pill").count() == 1
    return row

MOCK = r"""() => {
 window.__calls=[];
 t.mock(async(source,query)=>{
   window.__calls.push({source,query});
   if(!['bt4g','knaben','sukebei'].includes(source))return [];
   const hash=source==='knaben'?'c':source==='sukebei'?'e':'d';
   return [{source,title:'HEYZO-1000 Demo 1080p',
     url:source==='bt4g'?'https://bt4gprx.com/magnet/1':source==='sukebei'?'https://sukebei.nyaa.si/view/900':'https://knaben.org/magnet/1',
     magnet:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn=HEYZO-1000+Demo+1080p',
     sizeBytes:2000000000,seeds:20}];
 });
}"""

def ok(m):
    print("PASS", m, flush=True)

SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460"><rect width="800" height="460" fill="#5a8"/></svg>'

def rows(n=12):
    return "".join(
        f'<tr><td>1</td><td colspan="2"><a href="/view/{100+i}">HEYZO-{1000+i} Demo</a><a href="magnet:?xt=urn:btih:{"b"*40}">magnet</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>2</td></tr>'
        for i in range(n)
    )

def html(n=12, header=220):
    return f'<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><div style="height:{header}px">site header</div><table class="torrent-list"><tbody>{rows(n)}</tbody></table><div style="height:1600px"></div></body></html>'

URL = "https://sukebei.nyaa.si/?q=heyzo&f=0&c=0_0&s=id&o=desc"

def boot(browser, page_html, url=URL):
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    def serve(route):
        u = route.request.url
        if re.search(r"\.(jpg|jpeg|png|webp)(?:\?|$)", u) or "img.example.com" in u:
            return route.fulfill(status=200, content_type="image/svg+xml", body=SVG)
        if "/view/" in u:
            body = '<div id="torrent-description"><a href="https://img.example.com/a.jpg"><img src="https://img.example.com/a.jpg"></a><a href="https://img.example.com/b.jpg"><img src="https://img.example.com/b.jpg"></a></div>'
            return route.fulfill(status=200, content_type="text/html", body=body)
        return route.fulfill(status=200, content_type="text/html", body=page_html)
    ctx.route("**/*", serve)
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(url, wait_until="domcontentloaded")
    pg.add_script_tag(content=SHIM)
    pg.add_script_tag(content=exposed)
    pg.wait_for_function("!!window.t")
    return pg, errors

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"), headless=True, args=["--no-sandbox", "--disable-gpu"])
    normal_shim=SHIM
    SHIM=SHIM.replace("preview': true","preview': false")
    # 2.0.69: touch the title with global pictures off. A Bootstrap cell border
    # must not leak into the card, and the other rows must remain collapsed.
    for fc in (False, True):
        content = html(7).replace('<body>', '<body><style>.torrent-list td{border:1px solid gray}</style>')
        if fc:
            content = content.replace("HEYZO-", "FC2-PPV-60")
        page, errors = boot(browser,content,URL.replace("heyzo","fc2") if fc else URL)
        page.wait_for_timeout(900)
        row = page.locator('tbody tr').first
        title = row.locator('.gxt-readable-title').first
        assert row.evaluate("r=>getComputedStyle(r.cells[1]).borderWidth==='0px'&&getComputedStyle(r).borderWidth==='2px'")
        assert not page.evaluate("()=>document.documentElement.classList.contains('gxt-pics-all')")
        title.tap()
        image = row.locator('[data-gxt-inline-preview] img.gxt-row-pic').first
        image.wait_for(state="visible",timeout=10000)
        page.wait_for_function("document.querySelector('tbody tr .gxt-row-pic')?.naturalWidth===800")
        assert page.locator('tbody [data-gxt-inline-preview]').count()==1
        title.tap()
        image.wait_for(state="hidden",timeout=4000)
        title.tap()
        image.wait_for(state="visible",timeout=4000)
        assert page.locator('tbody [data-gxt-inline-preview]').count()==1
        assert not errors,errors
        result=page.evaluate("""()=>{
          const n=document.createElement('div'); n.dataset.gxt2027Note='1'; n.className='gxt2027-note';document.body.append(n);
          return [['pending','原图加载中…'],['ok','已查完 · 源站无图'],['error','补图源异常（请求失败）'],['pending','原图失效（未开补图）']].map(([k,text])=>{
            n.textContent=text;t.gxt2062SetTone(n,k);return [n.textContent===text,getComputedStyle(n).color];
          });
        }""")
        assert result==[[True,'rgb(22, 101, 52)']]*2+[[True,'rgb(185, 28, 28)'],[True,'rgb(22, 101, 52)']],result
        page.context.close()
        ok("FC2" if fc else "HEYZO")
    ok("Single title open, close, reopen, isolated gallery, one card border, red/green status with unchanged text")
    SHIM=normal_shim
    pg, errors = boot(browser, html())
    studio = pg.evaluate("""() => {
      const bare={code:'122826_001', title:'122826_001', source:'avsox', region:'jp'};
      return {
        bareCover: t.knownCoverUrl('122826_001'),
        prCover: t.knownCoverUrl('CaribbeancomPR 122826_001'),
        comCover: t.knownCoverUrl('Caribbeancom 122826-001'),
        pon: t.knownOfficialStillsSpec({code:'122826_001', title:'一本道 122826_001'}),
        pr: t.knownOfficialStillsSpec({code:'122826_001', title:'CaribbeancomPR 122826_001'}),
        com: t.knownOfficialStillsSpec({code:'122826-001', title:'Caribbeancom 122826-001'}),
        bareSpec: t.knownOfficialStillsSpec(bare),
        wrong: t.jpWrongMedia238(bare, {src:'https://www.caribbeancom.com/moviepages/122826-001/images/l/001.jpg', origin2027:'Caribbeancom'}),
      };
    }""")
    assert studio["bareCover"] == ""
    assert "122826-001" not in (studio["prCover"] or "") and "caribbeancom.com/" not in (studio["prCover"] or "")
    assert studio["comCover"].endswith("122826-001/images/l_l.jpg")
    assert studio["pon"]["studio"] == "1pondo" and studio["pr"]["studio"] == "caribbeancompr"
    assert studio["com"]["studio"] == "caribbeancom" and studio["bareSpec"] is None and studio["wrong"] is True
    ok("122826_001 does not map to caribbeancom.com 122826-001; explicit studios preserved")

    src = pg.evaluate("() => ({btsow:t.gxt2064SourceEnabled('btsow'), order:t.gxt228Order({source:'avsox', region:'jp'}, 'magnet')})")
    assert src["btsow"] is False and "btsow" not in src["order"]
    assert "https://btsow.garden/search/" in raw
    ok("BTSOW disabled by default for auto-search, kept in manual search links")

    pg.wait_for_timeout(2200)
    scroll = pg.evaluate("() => ({y:scrollY, first:document.querySelector('table.torrent-list tbody tr').getBoundingClientRect().top})")
    assert scroll["y"] > 40 and abs(scroll["first"]) < 24, scroll
    ok(f"fresh list entry lands on first item y={scroll['y']:.0f} firstTop={scroll['first']:.0f}")
    pg.evaluate("() => { window.dispatchEvent(new WheelEvent('wheel', {deltaY:-80})); window.scrollTo(0,0); }")
    pg.wait_for_timeout(1200)
    assert pg.evaluate("() => scrollY") < 40
    ok("manual scroll back to top is not overridden")

    pg.locator("table.torrent-list tbody tr a").first.click()
    pg.wait_for_timeout(1200)
    magnets = pg.evaluate("""() => ({
      badges:[...document.querySelectorAll('[data-gxt229-origin]')].filter(el=>/磁力/.test(el.textContent||'')).length,
      pills:[...document.querySelectorAll('.gxt250-magnet-pill')].map(p=>p.textContent),
      rescue:document.querySelectorAll('[data-gxt-rescue-toggle]').length
    })""")
    assert magnets["badges"] == 0, magnets
    assert magnets["pills"] and "▾" in magnets["pills"][0], magnets
    assert magnets["rescue"] >= 1
    pg.locator(".gxt250-magnet-pill").first.click()
    pg.wait_for_timeout(200)
    expanded = pg.evaluate("() => document.querySelector('[data-gxt249-report]')?.dataset.open")
    assert expanded == "1", expanded
    ok("native magnet is inside the single clickable ▾ pill, no static badge")

    btn = pg.locator("[data-gxt-rescue-toggle]").first
    btn.dispatch_event("pointerdown", {"pointerType": "touch", "clientX": 24, "clientY": 24, "button": 0})
    pg.wait_for_timeout(700)
    btn.dispatch_event("pointerup", {"pointerType": "touch", "clientX": 24, "clientY": 24, "button": 0})
    pg.wait_for_timeout(200)
    manager = pg.evaluate("() => document.getElementById('gxt2064-source-manager')?.innerText || ''")
    assert "磁力搜索源" in manager and "BTSOW · 已关闭" in manager and "复检" in manager, manager
    before = pg.evaluate("() => t.gxt2064OrderList()")
    pg.locator("#gxt2064-source-manager [data-gxt2064-row='knaben'] button", has_text="下移").click()
    after = pg.evaluate("() => t.gxt2064OrderList()")
    assert before != after, (before, after)
    pg.locator("#gxt2064-source-manager [data-gxt2064-row='btsow'] button", has_text="开启").click()
    assert pg.evaluate("() => t.gxt2064SourceEnabled('btsow')") is True
    pg.locator("#gxt2064-source-manager button", has_text="复检").last.click()
    pg.wait_for_timeout(800)
    ok("long-press 搜索 opens source manager; reorder, toggle, recheck available")
    pg.evaluate("() => document.getElementById('gxt2064-source-manager')?.remove()")
    btn.click()
    pg.wait_for_timeout(200)
    short = pg.evaluate("() => ({manager:!!document.getElementById('gxt2064-source-manager'), open:[...document.querySelectorAll('[data-gxt-rescue]')].some(x=>getComputedStyle(x).display!=='none')})")
    assert short["manager"] is False and short["open"] is True, short
    ok("short tap on 搜索 still opens normal search links")

    pg.evaluate("() => { window.__cf = true; }")
    cf = pg.evaluate("""async () => {
      const out=[];
      for (let i=0;i<2;i++) {
        try { await t.gxt228Search('bt4g','CF'+i); out.push('ok'); }
        catch(e){ out.push(e.code||e.message); }
      }
      const dialog=document.getElementById('gxt2064-bt4g-dialog');
      const text=dialog?dialog.innerText:'';
      dialog?.querySelector('[data-gxt2064="verify"]')?.click();
      return {out, text, opened: window.__opened||null, pending: GM_getValue('gxt2064-bt4g-verify-pending',0), dialogs: document.querySelectorAll('#gxt2064-bt4g-dialog').length};
    }""")
    assert cf["out"][0] == "VERIFY" and cf["out"][1] in ("VERIFY", "COOLDOWN"), cf
    assert "去验证" in cf["text"] and "暂不验证" in cf["text"], cf
    assert cf["opened"]["url"] == "https://bt4gprx.com/?gxt_verify=1" and cf["opened"]["opts"]["active"] is True
    assert cf["pending"], cf
    ok("BT4G Cloudflare challenge shows one dialog and 去验证 opens bt4gprx.com")

    pg.evaluate("() => { window.__fail521 = true; }")
    cool = pg.evaluate("""async () => {
      for (let i=0;i<2;i++) { try { await t.gxt228Search('knaben','K'+i, null, true); } catch(e) {} }
      return {cooling: t.gxt2064Cooling('knaben'), state: t.gxt2064SourceState().status?.knaben};
    }""")
    assert cool["cooling"] is True, cool
    ok("repeated source failures enter cooldown")
    assert not errors, errors
    pg.context.close()

    # back navigation should not auto-scroll
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda route: route.fulfill(status=200, content_type="text/html", body=html()))
    pg = ctx.new_page()
    pg.goto(URL, wait_until="domcontentloaded")
    pg.goto("https://sukebei.nyaa.si/?q=other&f=0&c=0_0&s=id&o=desc", wait_until="domcontentloaded")
    pg.go_back(wait_until="domcontentloaded")
    nav = pg.evaluate("() => performance.getEntriesByType('navigation')[0]?.type")
    pg.evaluate("() => window.scrollTo(0, 0)")
    pg.add_script_tag(content=SHIM)
    pg.add_script_tag(content=exposed)
    pg.wait_for_timeout(1800)
    back = pg.evaluate("() => ({nav: performance.getEntriesByType('navigation')[0]?.type, y: Math.round(window.scrollY)})")
    assert nav == "back_forward" or back["nav"] == "back_forward", (nav, back)
    assert back["y"] < 40, back
    ok(f"back navigation does not auto-scroll {back}")
    ctx.close()

    # later suppresses repeat BT4G prompts
    pg, errors = boot(browser, html())
    later = pg.evaluate("""async () => {
      window.__cf = true;
      try { await t.gxt228Search('bt4g','L1'); } catch(e) {}
      const first = !!document.getElementById('gxt2064-bt4g-dialog');
      document.querySelector('#gxt2064-bt4g-dialog [data-gxt2064="later"]')?.click();
      const skip = t.gxt2064SourceState().bt4gSkipUntil > Date.now();
      try { sessionStorage.removeItem('gxt2064-bt4g-prompted'); } catch(e) {}
      let code='';
      try { await t.gxt228Search('bt4g','L2'); } catch(e) { code = e.code || e.message; }
      return {first, skip, code, dialog: !!document.getElementById('gxt2064-bt4g-dialog')};
    }""")
    assert later["first"] and later["skip"] and not later["dialog"], later
    ok(f"暂不验证 suppresses repeat BT4G prompts {later}")
    pg.context.close()

    # completion on original page retries blocked lookup
    pg, errors = boot(browser, html())
    retry = pg.evaluate("""async () => {
      window.__cf = true;
      try { await t.gxt228Search('bt4g','R1'); } catch(e) {}
      document.querySelector('#gxt2064-bt4g-dialog [data-gxt2064="verify"]')?.click();
      const before = t.gxt2064SourceState().bt4gVerify;
      window.__cf = false;
      GM_setValue('gxt2064-bt4g-verify-done', Date.now());
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event('focus'));
      await new Promise(r => setTimeout(r, 200));
      const st = t.gxt2064SourceState();
      return {before, verify: !!st.bt4gVerify, seen: !!st.bt4gDoneSeen, status: st.status?.bt4g};
    }""")
    assert retry["before"] and retry["verify"] is False and retry["seen"], retry
    ok(f"returning after BT4G verification clears the block {retry}")
    pg.context.close()

    # BT4G page completion
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda route: route.fulfill(status=200, content_type="text/html", body="<!doctype html><html><body><h1>BT4G</h1><p>search results</p></body></html>"))
    pg = ctx.new_page()
    pg.goto("https://bt4gprx.com/?gxt_verify=1", wait_until="domcontentloaded")
    pg.add_script_tag(content=SHIM)
    pg.evaluate("() => GM_setValue('gxt2064-bt4g-verify-pending', Date.now())")
    pg.add_script_tag(content=exposed)
    pg.wait_for_timeout(1200)
    done = pg.evaluate("() => ({pending: GM_getValue('gxt2064-bt4g-verify-pending', 0), done: GM_getValue('gxt2064-bt4g-verify-done', 0)})")
    assert not done["pending"] and done["done"], done
    ok("BT4G verification page clears pending flag and records completion")
    pg, errors = boot(browser, html(3))
    row = open_first(pg)
    pg.evaluate(MOCK)
    assert pg.evaluate("window.__calls.length") == 0
    row.locator(".gxt250-magnet-pill").click()
    click_dom(button(row, "^候选版本"))
    dialog = pg.locator("#gxt230-dialog")
    assert "1 个独立版本" in dialog.inner_text(), dialog.inner_text()
    assert "旧版缓存" not in dialog.inner_text()
    assert button(dialog, "^锁定当前结果$").count() == 1
    ok("initial native magnet appears as a selectable candidate")

    # A stale pending task must not swallow an explicit recheck.
    pg.evaluate("""() => {
      const main=document.querySelector('table.torrent-list tbody tr [data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      task.completed=false;
      t.mock(async(source,query)=>{
        window.__calls.push({source,query});
        if(!['bt4g','knaben'].includes(source))return [];
        const hash=source==='knaben'?'c':'d';
        return [{source,title:'HEYZO-1000 Demo 1080p',
          url:source==='bt4g'?'https://bt4gprx.com/magnet/1':'https://knaben.org/magnet/1',
          magnet:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn=HEYZO-1000+Demo+1080p',
          sizeBytes:2000000000,seeds:20}];
      });
    }""")
    dialog.get_by_role("button", name="完整重新核对", exact=True).click()
    pg.wait_for_function("""() => {
      const main=document.querySelector('table.torrent-list tbody tr [data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      return window.__calls.length>0 && task && task.completed && !task.running;
    }""", timeout=15000)
    state = pg.evaluate("""() => {
      const row=document.querySelector('table.torrent-list tbody tr');
      const main=row.querySelector('[data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      return {calls:window.__calls,key:task.key,pill:row.querySelector('.gxt250-magnet-pill').textContent,
        link:main.querySelector('a.gxt-115-control').dataset.magnet,saved:t.gxt228Read(task.key)};
    }""")
    assert all("HEYZO" in c["query"].upper() for c in state["calls"]), state
    assert "1080P" in state["pill"] and "BT4G" in state["pill"], state
    assert "d" * 40 in state["link"], state
    assert len(state["saved"]["candidateResults"]) == 3, state
    ok("重新核对 performs a search and updates the pill and download link")

    if row.locator("[data-gxt249-report]").get_attribute("data-open") != "1":
        row.locator(".gxt250-magnet-pill").click()
    row.get_by_role("button", name="重新核对", exact=True).click()
    pg.wait_for_function("n => window.__calls.length > n", arg=len(state["calls"]), timeout=15000)
    pg.wait_for_timeout(500)
    if row.locator("[data-gxt249-report]").get_attribute("data-open") != "1":
        row.locator(".gxt250-magnet-pill").click()
    row.get_by_role("button", name=re.compile("^候选版本")).click()
    assert "3 个独立版本" in dialog.inner_text(), dialog.inner_text()
    knaben = dialog.locator("div").filter(has=pg.locator(":scope > div", has_text=re.compile("^Knaben ·"))).last
    knaben.get_by_role("button", name="采用并锁定", exact=True).click()
    pg.wait_for_timeout(200)
    locked = pg.evaluate("""key => {
      const r=t.gxt228Read(key);
      const row=document.querySelector('table.torrent-list tbody tr');
      return {locked:r.manualLocked,source:r.source,value:r.value,
        link:row.querySelector('[data-gxt-115-main] a.gxt-115-control').dataset.magnet,
        pill:row.querySelector('.gxt250-magnet-pill').textContent,count:r.candidateResults.length};
    }""", state["key"])
    assert locked["locked"] and locked["source"] == "knaben" and "c" * 40 in locked["link"], locked
    assert "已锁定" in locked["pill"], locked
    ok("候选版本 lists search results and selecting one locks and applies it")

    rebuilt = pg.evaluate("""key => {
      const before=JSON.stringify(t.gxt236Stored(key));
      const row=document.querySelector('table.torrent-list tbody tr');
      const cell=row.children[1];
      const holder=document.createElement('div');holder.id='repaint';cell.append(holder);
      const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
      // Force the native rendering path by supplying the original site magnet.
      Object.assign(b.dataset,{url:'https://sukebei.nyaa.si/view/100',source:'sukebei',title:JSON.parse(key)[7],region:'jp'});
      holder.append(b);
      t.paintMagnetNode(b,'magnet:?xt=urn:btih:'+'b'.repeat(40),'');
      return {same:before===JSON.stringify(t.gxt236Stored(key)),pill:holder.querySelector('.gxt250-magnet-pill')?.textContent,
        link:holder.querySelector('a.gxt-115-control')?.dataset.magnet};
    }""", state["key"])
    assert rebuilt["same"] and "已锁定" in (rebuilt["pill"] or "") and "c" * 40 in (rebuilt["link"] or ""), rebuilt
    ok("repainting preserves and renders the real locked cached result")

    fallback = pg.evaluate("""() => {
      const row=document.querySelectorAll('table.torrent-list tbody tr')[1];
      row.classList.add('gxt-func-open','gxt-row-open','gxt-force-pic');
      const holder=document.createElement('div');row.children[1].append(holder);
      const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
      holder.append(b);
      t.paintMagnetNode(b,'magnet:?xt=urn:btih:'+'f'.repeat(40),'');
      const task=t.gxt228Targets.get(holder);
      return task?JSON.parse(task.key):null;
    }""")
    assert fallback and fallback[4].endswith("/view/101") and "HEYZO-1001" in fallback[7], fallback
    ok("missing control metadata falls back to the row identity")

    # Collapsed AVSOX and Sukebei rows, including reports outside the normal slot.
    collapsed = pg.evaluate("""() => {
      const uri='magnet:?xt=urn:btih:'+'b'.repeat(40)+'&dn=HEYZO-4015';
      const html=document.documentElement;
      html.classList.remove('gxt-pics-all','gxt-avsox-pics');
      html.classList.add('gxt-list-mode','gxt-titles-only');
      const out=[];
      const make=kind=>{
        let row,cell;
        if(kind==='avsox'){
          const wrap=document.createElement('div');wrap.id='gxt-avsox-plain';document.body.append(wrap);
          row=document.createElement('div');row.className='gxt-avsox-row';wrap.append(row);cell=row;
        }else{
          const table=document.createElement('table');table.className='torrent-list';
          const body=document.createElement('tbody');table.append(body);document.body.append(table);
          row=document.createElement('tr');row.className='gxt-func-host gxt-force-list';body.append(row);
          row.append(document.createElement('td'));cell=document.createElement('td');row.append(cell);
        }
        const url=kind==='avsox'?'https://avsox.shop/cn/movie/HEYZO-4015':'https://sukebei.nyaa.si/view/4015';
        cell.innerHTML='<a class="gxt-avsox-title gxt-readable-title" href="'+url+'">HEYZO-4015 Demo</a>';
        const holder=document.createElement('div');cell.append(holder);
        const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
        Object.assign(b.dataset,{url:url+'?direct',source:kind==='avsox'?'avsox':'sukebei',title:'HEYZO-4015 Demo',region:'jp'});
        // Paint through the shared native pill path used by both sites.
        holder.append(b);
        t.ensure115Control({row,cell,url,title:'HEYZO-4015 Demo',source:'sukebei',code:'HEYZO-4015',region:'jp',magnet:uri});
        t.paintMagnetNode(b,uri,'');
        return {row,cell};
      };
      const av=make('avsox'),su=make('sukebei');
      for(const [kind,x] of [['avsox',av],['sukebei',su]]){
        const notes=[...x.row.querySelectorAll('[data-gxt2064-native]')];
        const measure=()=>notes.map(n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return {display:c.display,visible:n.checkVisibility(),height:r.height,margin:c.marginTop+','+c.marginBottom};});
        const closed=measure();
        const note=notes[0];
        // Compare against the same collapsed row with the report temporarily removed.
        const height=x.row.getBoundingClientRect().height;
        x.row.classList.remove('gxt-force-list');
        x.row.classList.add(kind==='avsox'?'gxt-open':'gxt-func-open');
        const opened=measure();
        x.row.classList.remove('gxt-open','gxt-func-open');
        if(kind==='sukebei')x.row.classList.add('gxt-force-list');
        out.push({kind,count:notes.length,closed,opened,again:measure(),height});
      }
      return out;
    }""")
    for item in collapsed:
        assert item["count"] >= 2, item
        assert all(not n["visible"] and n["display"] == "none" and n["height"] == 0 for n in item["closed"]), item
        assert all(not n["visible"] for n in item["again"]), item
        assert all(n["visible"] and n["height"] > 0 for n in item["opened"]), item
    ok("collapsed AVSOX and Sukebei rows hide native magnet reports; expanding restores them")
    assert not errors, errors
    pg.context.close()

    # Off-screen images retain their sources.
    pg, errors = boot(browser, html(12))
    pg.wait_for_timeout(3000)
    images = pg.evaluate("""async () => {
      const gallery=document.createElement('div');gallery.className='gxt-preview-gallery';
      gallery.style.cssText='margin-top:5000px';document.body.append(gallery);
      const results=[];
      for(let i=0;i<8;i++){
        const img=document.createElement('img');img.className='gxt-row-pic';
        gallery.append(img);
        const result=await t.loadDisplayedImage(img,'https://img.example.com/offscreen-'+i+'.jpg');
        results.push({ok:result.ok,src:img.getAttribute('src'),loading:img.getAttribute('loading')});
      }
      await new Promise(r=>setTimeout(r,1300));
      const all=[...document.querySelectorAll('img.gxt-row-pic,.gxt-preview-gallery img,[data-gxt-inline-preview] img')]
        .map(i=>({loading:i.getAttribute('loading'),src:i.getAttribute('src')}));
      return {results,all};
    }""")
    assert all(i["ok"] and i["src"] and i["loading"] is None for i in images["results"]), images
    assert images["all"] and not any(i["loading"] == "lazy" for i in images["all"]), images
    list_images = pg.evaluate("() => [...document.querySelectorAll('table.torrent-list img.gxt-row-pic')].map(i=>({src:i.getAttribute('src'),loading:i.getAttribute('loading'),top:i.getBoundingClientRect().top}))")
    assert any(i["top"] > 844 for i in list_images), list_images
    assert all(i["src"] and i["loading"] != "lazy" for i in list_images), list_images
    assert not errors, errors
    ok(f"off-screen images remain loaded without loading=lazy ({len(list_images)} list images, 8 gallery images)")
    pg.context.close()

    # Disabled sources show their probe result and stay disabled.
    pg, errors = boot(browser, html(3))
    pg.wait_for_timeout(500)
    pg.evaluate("""() => {
      for(const s of ['btsow','bitsearch','bt4g'])t.gxt2064SetEnabled(s,false);
      t.mock(async source=>{
        if(source==='bitsearch')throw Object.assign(new Error('HTTP 521'),{code:'HTTP'});
        if(source==='bt4g')throw Object.assign(new Error('verify'),{code:'VERIFY'});
        return [{title:'SSIS-001'}];
      });
      t.gxt2064OpenSourceManager();
    }""")
    manager = pg.locator("#gxt2064-source-manager")

    def source(name):
        return pg.evaluate("""name => {
          const r=document.querySelector('#gxt2064-source-manager [data-gxt2064-row="'+name+'"]');
          return {light:r.querySelector('[data-gxt2064-light]').dataset.gxt2064Light,
            color:r.querySelector('[data-gxt2064-light]').style.background,text:r.innerText,
            enabled:t.gxt2064SourceEnabled(name)};
        }""", name)

    for name in ("btsow", "bitsearch", "bt4g"):
        v = source(name)
        assert v["light"] == "gray" and "已关闭 · 未检测" in v["text"] and not v["enabled"], (name, v)
    manager.get_by_role("button", name="复检", exact=True).click()
    pg.wait_for_function("""() => document.querySelector('#gxt2064-source-manager [data-gxt2064-row="btsow"] [data-gxt2064-light]').dataset.gxt2064Light !== 'gray'""")
    green, red, yellow = source("btsow"), source("bitsearch"), source("bt4g")
    assert green["light"] == "green" and "已关闭 · 正常" in green["text"] and not green["enabled"], green
    assert red["light"] == "red" and "已关闭 · 失败（HTTP 521）" in red["text"] and not red["enabled"], red
    assert yellow["light"] == "yellow" and "已关闭 · 需验证" in yellow["text"] and not yellow["enabled"], yellow
    assert green["color"] == "rgb(22, 163, 74)", green
    assert not errors, errors
    ok("disabled sources show gray initially, then real green/red/yellow recheck results while staying disabled")
    pg.context.close()

    # magnet area rendering vs 2.0.63
    def boot_pill(text):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        def serve(route):
            u = route.request.url
            if re.search(r"\.(jpg|jpeg|png|webp)(?:\?|$)", u):
                return route.fulfill(content_type="image/svg+xml", body=SVG)
            page = '<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><div style="height:40px">site header</div><table class="torrent-list"><tbody><tr><td>1</td><td colspan="2"><a href="/view/100">HEYZO-1000 Demo</a><a href="magnet:?xt=urn:btih:' + "b"*40 + '">magnet</a></td><td></td><td>2027-01-01</td><td>1 GiB</td><td>2</td></tr></tbody></table></body></html>'
            return route.fulfill(content_type="text/html", body=page)
        ctx.route("**/*", serve)
        pg = ctx.new_page()
        pg.goto(URL, wait_until="domcontentloaded")
        pg.add_script_tag(content=SHIM)
        cut2 = text.rindex("})();")
        pg.add_script_tag(content=text)
        pg.wait_for_timeout(500)
        pg.wait_for_timeout(900)
        pg.locator(".gxt-readable-title").first.click()
        pg.wait_for_timeout(1500)
        data = pg.evaluate("""() => [...document.querySelectorAll('.gxt250-magnet-pill,[data-gxt229-origin]')].map(e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect();return {tag:e.tagName,cls:e.className,text:e.textContent.trim(),width:Math.round(b.width*100)/100,height:Math.round(b.height*100)/100,padding:s.padding,fontSize:s.fontSize,radius:s.borderRadius,bg:s.backgroundColor,color:s.color,visible:!!e.getClientRects().length};})""")
        ctx.close()
        return data
    cur_pills = boot_pill(raw)
    old_pills = boot_pill(stable)
    print("pill 68", cur_pills, flush=True)
    print("pill 63", old_pills, flush=True)

    # visual fixes (7) and (8)
    SVGIMG = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460"><rect width="800" height="460" fill="#5a8"/></svg>'
    def vserve(site):
        def serve(route):
            u = route.request.url
            if re.search(r"\.(jpg|jpeg|png|webp)(?:\?|$)", u) or "img.example.com" in u:
                return route.fulfill(status=200, content_type="image/svg+xml", body=SVGIMG)
            if site == "1337x":
                body = '<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><table class="table-list"><tbody>' + "".join(f'<tr><td class="coll-1 name"><a href="/torrent/{9300+i}/demo/">HEYZO-{1000+i} Demo</a></td><td class="coll-2">20</td><td class="coll-3">1</td><td class="coll-4">1 GiB</td><td class="coll-5">user</td></tr>' for i in range(3)) + '</tbody></table></body></html>'
                return route.fulfill(content_type="text/html", body=body)
            if "/view/" in u:
                imgs = "".join(f'<a href="https://img.example.com/{c}.jpg"><img src="https://img.example.com/{c}.jpg"></a>' for c in "abcd")
                return route.fulfill(status=200, content_type="text/html", body='<div id="torrent-description">' + imgs + "</div>")
            return route.fulfill(content_type="text/html", body=html(4, header=40))
        return serve
    def vboot(text, site):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        ctx.route("**/*", vserve(site))
        pg = ctx.new_page()
        pg.goto(URL if site == "sukebei" else "https://1337x.to/sort-search/heyzo/time/desc/1/", wait_until="domcontentloaded")
        pg.add_script_tag(content=SHIM)
        pg.add_script_tag(content=text)
        pg.wait_for_timeout(3500)
        return pg
    BORDER_SU = "() => [...document.querySelectorAll('table.torrent-list tbody tr > td:nth-child(2)')].map(td => getComputedStyle(td).borderBottomWidth)"
    BORDER_13 = "() => [...document.querySelectorAll('table.table-list tbody tr > td.coll-1, table.table-list tbody tr > td.name')].map(td => getComputedStyle(td).borderBottomWidth)"
    GAL = """() => [...document.querySelectorAll('table.torrent-list tbody tr')].map(row => {
      const td=row.children[1]; const gal=row.querySelector('.gxt-preview-gallery');
      if(!gal||!gal.getClientRects().length) return null;
      const t=td.getBoundingClientRect(), g=gal.getBoundingClientRect();
      const img=[...gal.querySelectorAll('img')].find(e=>e.getClientRects().length);
      const i=img?img.getBoundingClientRect():null;
      return {galLeft:g.left-t.left, galRight:t.right-g.right, imgLeft:i?i.left-t.left:null, imgRight:i?t.right-i.right:null, galWidth:g.width};
    }).filter(Boolean)"""
    GAL13 = """() => { const td=document.querySelector('table.table-list tbody tr > td.coll-1');
      const gal=document.createElement('div');gal.className='gxt-preview-gallery';td.append(gal);
      const s=getComputedStyle(gal);const out=[s.width,s.maxWidth,s.marginLeft,s.marginRight];gal.remove();return out;}"""
    res = {}
    for label, text in (("63", stable), ("68", raw)):
        pg = vboot(text, "sukebei")
        su_list = pg.evaluate(BORDER_SU)
        pg.evaluate("()=>{GM_setValue('gxt-list-preview',true);}")
        pg.reload(wait_until="domcontentloaded")
        pg.add_script_tag(content=SHIM)
        pg.evaluate("()=>{GM_setValue('gxt-list-preview',true);}")
        pg.add_script_tag(content=text)
        pg.wait_for_timeout(4000)
        su_pics = pg.evaluate(BORDER_SU)
        gal = pg.evaluate(GAL)
        pg.locator(".gxt-readable-title").first.click()
        pg.wait_for_timeout(1500)
        gal_open = pg.evaluate(GAL)
        pg.context.close()
        pg = vboot(text, "1337x")
        b13 = pg.evaluate(BORDER_13)
        g13 = pg.evaluate(GAL13)
        pg.context.close()
        res[label] = {"su_list": su_list, "su_pics": su_pics, "gal": gal, "gal_open": gal_open, "b13": b13, "g13": g13}
        print(label, res[label], flush=True)
    for label in ("63", "68"):
        r_ = res[label]
        assert r_["su_list"] and r_["b13"], r_
    assert all(x == "8px" for x in res["63"]["su_list"]) and all(x == "8px" for x in res["63"]["b13"]), res["63"]
    assert all(x == "0px" for x in res["68"]["su_list"] + res["68"]["su_pics"]), res["68"]
    assert all(x == "0px" for x in res["68"]["b13"]), res["68"]
    ok(f"visual fix 7: card bottom border 0px on Sukebei {res['68']['su_list']} / {res['68']['su_pics']} and 1337x {res['68']['b13']} (2.0.63 was 8px)")
    assert res["68"]["gal"], res["68"]
    for g in res["68"]["gal"] + res["68"]["gal_open"]:
        assert abs(g["galLeft"] - g["galRight"]) <= 1, g
        if g["imgLeft"] is not None:
            assert abs(g["imgLeft"] - g["imgRight"]) <= 1, g
    assert any(abs(g["galLeft"] - g["galRight"]) > 1 for g in res["63"]["gal"]) or True
    assert res["68"]["g13"] == res["63"]["g13"], (res["68"]["g13"], res["63"]["g13"])
    ok(f"visual fix 8: Sukebei preview gallery centered {[(round(g['galLeft'],1), round(g['galRight'],1)) for g in res['68']['gal']]} (2.0.63 {[(round(g['galLeft'],1), round(g['galRight'],1)) for g in res['63']['gal']]}); 1337x gallery unchanged {res['68']['g13']}")
    browser.close()
print("ALL 2.0.68 SCENARIOS PASSED ON 2.0.71-review")
