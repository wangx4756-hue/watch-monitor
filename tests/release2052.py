"""2.0.52-grok: Sukebei-only fixes (plain titles, single image area, mobile detail layout)."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.54-grok\n", raw), "@version must be 2.0.54-grok"
assert re.search(r"// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.54-grok/watch-monitor\.user\.js\n", raw)
assert re.search(r"// @downloadURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.54-grok/watch-monitor\.user\.js\n", raw)

LIST = """<!DOCTYPE html><html><head><meta name="viewport" content="width=480px">
<link href="/static/css/bootstrap.min.css" rel="stylesheet"></head><body>
<div class="container"><table class="torrent-list table table-bordered table-hover table-striped"><thead><tr><th>Cat</th><th>Name</th><th>Links</th><th>Size</th><th>Date</th></tr></thead><tbody>
""" + "".join(
    f"""<tr class="default"><td><a href="/?c=2_2"><img src="/static/img/icons/sukebei/2_2.png" class="category-icon"></a></td>
<td colspan="2"><a href="/view/{4800000+i}" title="FC2-PPV-{5030000+i} sample title {i}">FC2-PPV-{5030000+i} sample title {i}</a>{" <a href='/view/%d#comments' class='comments'>2</a>" % (4800000+i) if i == 1 else ''}</td>
<td class="text-center"><a href="/download/{4800000+i}.torrent">dl</a> <a href="magnet:?xt=urn:btih:{'%040x' % (i+1)}">m</a></td>
<td class="text-center">2.1 GiB</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td></tr>
""" for i in range(14)
) + "</tbody></table></div></body></html>"

DETAIL = """<!DOCTYPE html><html><head><meta name="viewport" content="width=480px">
<link href="/static/css/bootstrap.min.css" rel="stylesheet"></head><body>
<nav class="navbar navbar-default navbar-static-top navbar-inverse"><div class="container"><div class="navbar-header">
<button type="button" class="navbar-toggle collapsed"><span class="sr-only">Toggle navigation</span></button><a class="navbar-brand" href="/">Sukebei</a></div></div></nav>
<div class="container"><div class="panel panel-default"><div class="panel-heading"><h3 class="panel-title">
[HD 720p] FC2-PPV-5032513 a very long detail title that must wrap cleanly on a narrow phone screen without overflow 1234567890
</h3></div><div class="panel-body">
<div class="row"><div class="col-md-1">Category:</div><div class="col-md-5"><a href="/?c=2_2">Real Life - Videos</a></div>
<div class="col-md-1">Info hash:</div><div class="col-md-5"><kbd>b6d1bc8953e95805e2a9eb8e789dff6b90daa8ca</kbd></div></div>
</div><div class="panel-footer clearfix"><a href="/download/1.torrent">Download Torrent</a></div></div>
<div class="panel panel-default"><div class="panel-body" id="torrent-description"><img src="https://img.example.com/wide.jpg" width="1600" height="900"><img src="https://img.example.com/sheet.jpg" style="width:1400px"></div></div>
<div class="panel panel-default"><div class="panel-heading"><h3 class="panel-title">File list</h3></div>
<div class="torrent-file-list panel-body"><ul><li><a class="folder">FC2-PPV-5032513</a><ul><li>FC2-PPV-5032513-very-long-file-name-without-any-breaks-0123456789-0123456789-0123456789.mp4</li></ul></li></ul></div></div>
</div></body></html>"""

SETUP = """
window.store={'gxt-list-preview-v2':1,'gxt-list-preview':true};
window.GM_getValue=(k,d)=>structuredClone(window.store[k]??d);
window.GM_setValue=(k,v)=>{window.store[k]=structuredClone(v)};
window.GM_deleteValue=k=>delete window.store[k];
window.GM_listValues=()=>Object.keys(window.store);
window.GM_registerMenuCommand=()=>{};
window.GM_addValueChangeListener=()=>0;
window.GM_openInTab=()=>{};
window.GM_xmlhttpRequest=o=>{ setTimeout(()=>{ try{ o.onload && o.onload({status:404,responseText:'',finalUrl:o.url,responseHeaders:''}); }catch(e){} },30); return {abort(){}}; };
"""
SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><rect width="100%" height="100%" fill="#69c"/></svg>'

def serve(route):
    u = route.request.url
    if u.startswith("https://sukebei.nyaa.si/view/"):
        if "fixture=detail" in u or u.rstrip("/").endswith("/view/123456"):
            route.fulfill(content_type="text/html", body=DETAIL)
        else:
            vid = u.split("/view/")[1].split("?")[0].split("#")[0]
            route.fulfill(content_type="text/html", body=f'<html><body><div class="panel-body" id="torrent-description"><img src="https://img.example.com/{vid}_a.jpg"><br><img src="https://img.example.com/{vid}_sheet.jpg"></div></body></html>')
    elif u.startswith("https://sukebei.nyaa.si/") and "/static/" not in u:
        route.fulfill(content_type="text/html", body=LIST)
    elif any(x in u.lower() for x in [".jpg", ".png", ".webp", ".jpeg", ".gif"]):
        route.fulfill(content_type="image/svg+xml", body=SVG)
    else:
        route.fulfill(status=404, body="")

COUNT = """() => [...document.querySelectorAll('table.torrent-list tbody tr')].filter(tr=>getComputedStyle(tr).display!=='none').map(tr => {
  const vis = e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
  const areas = [...new Set([...tr.querySelectorAll('.gxt-preview-gallery,[data-gxt-inline-preview],.gxt-229-native,[data-gxt-sukebei-pics]')])].filter(vis);
  return {
    areas: areas.length,
    bars: [...tr.querySelectorAll('[data-gxt200-preview-controls]')].filter(vis).length,
    notes: [...tr.querySelectorAll('[data-gxt2027-note]')].filter(vis).length,
  };
})"""

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)

    # --- 1 & 2: Sukebei list on a 390px phone viewport ---
    page = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", serve)
    page.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    page.evaluate(SETUP)
    page.add_script_tag(content=raw)
    page.wait_for_timeout(6000)

    titles = page.evaluate("""() => [...document.querySelectorAll('table.torrent-list tbody tr')].map(tr => {
      const a = tr.querySelector('td:nth-child(2) a:not(.comments)');
      const cs = getComputedStyle(a);
      const c = tr.querySelector('td:nth-child(2) a.comments');
      return {href: a.getAttribute('href'), dg: a.getAttribute('data-gxt-href'), color: cs.color, deco: cs.textDecorationLine,
              hiddenBatch: tr.getAttribute('data-gxt-batch-hidden') === '1', display: getComputedStyle(tr).display,
              commentsHidden: c ? (c.hidden || getComputedStyle(c).display === 'none') : null};
    })""")
    assert len(titles) == 14, len(titles)
    for i, t in enumerate(titles):
        assert t["href"] is None, (i, t)
        assert t["dg"] and "/view/" in t["dg"], (i, t)
        assert t["color"] == "rgb(23, 32, 51)", (i, t)
        assert "underline" not in t["deco"], (i, t)
    assert titles[1]["commentsHidden"] is True, titles[1]
    later = [t for t in titles if t["hiddenBatch"]]
    assert not later, later
    assert all(t["display"] != "none" for t in titles), titles
    before = page.url
    page.locator("table.torrent-list tbody tr td:nth-child(2) a").first.tap()
    page.wait_for_timeout(2000)
    assert page.url == before and "/view/" not in page.url, page.url
    detail_btns = page.evaluate("""() => [...document.querySelectorAll('table.torrent-list tbody tr')[0].querySelectorAll('[data-gxt-detail]')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent.trim())""")
    assert any("详情" in t for t in detail_btns), detail_btns
    ok("1: Sukebei list titles are plain dark text without href; tap stays on list; explicit 详情页 button available; later batches hidden")

    counts = page.evaluate(COUNT)
    assert counts and all(c["areas"] <= 1 and c["bars"] <= 1 and c["notes"] <= 1 for c in counts), counts
    assert any(c["areas"] == 1 for c in counts), counts
    # async redraws / repeated init
    page.evaluate("() => { window.dispatchEvent(new Event('load')); }")
    page.add_script_tag(content=raw)
    page.wait_for_timeout(5000)
    counts2 = page.evaluate(COUNT)
    assert all(c["areas"] <= 1 and c["bars"] <= 1 and c["notes"] <= 1 for c in counts2), counts2
    opened = page.evaluate(COUNT)[0]
    assert opened["areas"] == 1 and opened["bars"] == 1, opened
    ok("2: each visible Sukebei row has at most one image area, one slot bar and one status pill after tap, async redraw and repeated init")

    # --- 3: Sukebei detail page ---
    d = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    d.route("**/*", serve)
    d.goto("https://sukebei.nyaa.si/view/123456")
    d.evaluate(SETUP)
    d.add_script_tag(content=raw)
    d.wait_for_timeout(3000)
    info = d.evaluate("""() => {const de = document.documentElement; return {
      sw: de.scrollWidth, cw: de.clientWidth, bsw: document.body.scrollWidth,
      style: !!document.getElementById('gxt-sukebei-detail-style'),
      listStyle: !!document.getElementById('gxt-sukebei-preview-style') || !!document.getElementById('gxt-sukebei-align-style'),
      pad: parseFloat(getComputedStyle(document.body).paddingBottom),
      imgs: [...document.querySelectorAll('#torrent-description img')].map(i => i.getBoundingClientRect().width),
      galleries: document.querySelectorAll('.gxt-preview-gallery,.gxt-229-native').length,
      title: (() => {const h = document.querySelector('h3.panel-title'); const c = getComputedStyle(h); return [c.color, c.fontSize, c.fontWeight];})(),
      vw: innerWidth,
    }}""")
    assert info["style"], info
    assert not info["listStyle"], info
    assert info["sw"] <= info["cw"], info
    assert info["bsw"] <= info["cw"], info
    assert info["imgs"] and all(w <= info["cw"] for w in info["imgs"]), info
    assert info["galleries"] == 0, info
    assert info["pad"] >= 180, info
    assert info["title"][0] == "rgb(23, 32, 51)" and int(info["title"][2]) >= 700, info
    ok("3: Sukebei /view/123456 detail page fits 390px mobile viewport, images constrained, bottom clearance kept")
    browser.close()

print("ALL 2.0.52-grok TESTS PASSED")
