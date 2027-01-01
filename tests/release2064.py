#!/usr/bin/env python3
"""2.0.64-grok: studio isolation, magnet pill, source manager, BT4G verify, lazy images, list scroll."""
import os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.64-grok\n", raw)
jp = raw.split("const JP_EXT")[1].split("const esc")[0]
assert "bt4g.org" not in jp
assert "https://bt4gprx.com/search?q=${q}&orderby=time" in jp
assert "gxt229TextBadge('本站磁力" not in raw
assert "GM_registerMenuCommand('配置补全备用来源'" in raw
assert "GM_registerMenuCommand('磁力搜索源'" not in raw
print("PASS static: name, version, BT4G manual domain, static badge removed, no settings entry")

cut = raw.rindex("})();")
exposed = raw[:cut] + """
window.t = {
  knownCoverUrl, knownOfficialStillsSpec, jpWrongMedia238,
  gxt2064SourceEnabled, gxt228Order, gxt2064SourceState, gxt2064SetEnabled,
  gxt2064MoveSource, gxt2064OrderList, gxt2064Cooling, gxt228Search,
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

    # lazy images
    pg, errors = boot(browser, html())
    pg.wait_for_timeout(6500)
    imgs = pg.evaluate("() => [...document.querySelectorAll('img.gxt-row-pic')].map(i => ({loading:i.getAttribute('loading'), decoding:i.getAttribute('decoding'), top:Math.round(i.getBoundingClientRect().top)}))")
    assert any(i["loading"] == "lazy" for i in imgs), imgs
    assert all(i["decoding"] == "async" for i in imgs), imgs
    assert any(i["loading"] == "eager" for i in imgs), imgs
    ok(f"off-screen list images use loading=lazy: {imgs}")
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
    browser.close()
print("ALL 2.0.64-grok CHECKS PASSED")
