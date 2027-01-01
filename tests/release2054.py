"""2.0.54-grok: compact list unification and FC2 backfill diagnostic fix."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.56-grok\n", raw), "@version must be 2.0.54-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.56-grok/watch-monitor.user.js" in raw

cut = raw.rindex("})();")
code = raw[:cut] + "window.t={jvs2017Resolve,result238,gxt201PreviewIdentity,saveEnd238,gxt2029Slots};" + raw[cut:]

def setup(preview, extra=""):
    return """
window.store={'gxt-list-preview-v2':1,'gxt-list-preview':%s,'gxt_watch_state_v2':{watchlist:[{catId:'jp_series',region:'jp',name:'FC2',keyword:'FC2'}]}%s};
window.GM_getValue=(k,d)=>structuredClone(window.store[k]??d);
window.GM_setValue=(k,v)=>{window.store[k]=structuredClone(v)};
window.GM_deleteValue=k=>delete window.store[k];
window.GM_listValues=()=>Object.keys(window.store);
window.GM_registerMenuCommand=()=>{};
window.GM_addValueChangeListener=()=>0;
window.GM_openInTab=()=>{};
window.gmlog=[];
window.GM_xmlhttpRequest=o=>{ window.gmlog.push(o&&o.url); const u=String(o&&o.url||''); setTimeout(()=>{ try{ o&&o.onload && o.onload({status:200,responseText:'<html><body><main><div class="flex-1 min-w-0"><div class="grid"><a href="https://javstore.net/1-other-title-pn.html"><h3>OTHER-1 unrelated</h3></a><a href="https://javstore.net/2-other-title-pn.html"><h3>OTHER-2 unrelated</h3></a><a href="https://javstore.net/3-other-title-pn.html"><h3>OTHER-3 unrelated</h3></a><a href="https://javstore.net/4-other-title-pn.html"><h3>OTHER-4 unrelated</h3></a><a href="https://javstore.net/5-other-title-pn.html"><h3>OTHER-5 unrelated</h3></a><a href="https://javstore.net/6-other-title-pn.html"><h3>OTHER-6 unrelated</h3></a><a href="https://javstore.net/7-other-title-pn.html"><h3>OTHER-7 unrelated</h3></a><a href="https://javstore.net/8-other-title-pn.html"><h3>OTHER-8 unrelated</h3></a><a href="https://javstore.net/9-other-title-pn.html"><h3>OTHER-9 unrelated</h3></a><a href="https://javstore.net/10-other-title-pn.html"><h3>OTHER-10 unrelated</h3></a><a href="https://javstore.net/11-other-title-pn.html"><h3>OTHER-11 unrelated</h3></a><a href="https://javstore.net/12-other-title-pn.html"><h3>OTHER-12 unrelated</h3></a><a href="https://javstore.net/13-other-title-pn.html"><h3>OTHER-13 unrelated</h3></a><a href="https://javstore.net/14-other-title-pn.html"><h3>OTHER-14 unrelated</h3></a><a href="https://javstore.net/15-other-title-pn.html"><h3>OTHER-15 unrelated</h3></a><a href="https://javstore.net/16-other-title-pn.html"><h3>OTHER-16 unrelated</h3></a><a href="https://javstore.net/17-other-title-pn.html"><h3>OTHER-17 unrelated</h3></a><a href="https://javstore.net/18-other-title-pn.html"><h3>OTHER-18 unrelated</h3></a><a href="https://javstore.net/19-other-title-pn.html"><h3>OTHER-19 unrelated</h3></a></div></div></main></body></html>',finalUrl:u,responseHeaders:'content-type: text/html'}); }catch(e){} },30); return {abort(){}}; };
""" % ("true" if preview else "false", extra)

rows = []
vid = 4900000
for i in range(12):
    num = 5040000 + i
    for title, size in [
        (f"[MP4/720p] FC2-PPV-{num} sample {i}", "640.2 MiB"),
        (f"+++ FC2-PPV-{num} sample {i}", "4.6 GiB"),
        (f"FC2-PPV-{num} sample {i}", "4.4 GiB"),
    ]:
        vid += 1
        rows.append((vid, title, size))

def table(items):
    body = "".join(
        f"""<tr class="default"><td><a href="/?c=2_2">c</a></td>
<td><a href="/view/{v}" title="{t}">{t}</a></td>
<td class="text-center"><a href="/download/{v}.torrent">dl</a> <a href="magnet:?xt=urn:btih:{'%040x' % v}">m</a></td>
<td class="text-center">{size}</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td>
<td class="text-center">3</td><td class="text-center">0</td><td class="text-center">1</td></tr>"""
        for v, t, size in items
    )
    return f"""<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<div class="container"><table class="torrent-list table"><thead><tr><th>Cat</th><th>Name</th><th>Links</th><th>Size</th><th>Date</th></tr></thead><tbody>
{body}</tbody></table>
<ul class="pagination"><li><a href="/?p=1">1</a></li><li class="active"><a>2</a></li><li><a href="/?p=3">3</a></li></ul>
</div></body></html>"""

LIST = table(rows)
ONE = table([(4900100, "FC2-PPV-4635799 sample title", "2.1 GiB")])
LIST1337 = """<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<table class="table-list"><tbody>
<tr><td class="coll-1 name"><a href="/torrent/1001/SexMex-sample-one/">SexMex 26 12 23 Azul Morales XXX 2160p</a></td><td class="coll-date">Dec. 23rd '26</td><td><a href="magnet:?xt=urn:btih:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa">m</a></td></tr>
<tr><td class="coll-1 name"><a href="/torrent/1002/SexMex-sample-two/">SexMex 26 12 27 Melany Latina XXX 2160p</a></td><td class="coll-date">Dec. 27th '26</td><td><a href="magnet:?xt=urn:btih:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb">m</a></td></tr>
</tbody></table></body></html>"""
AVSOX = """<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<div id="waterfall"><div class="movie-list"></div></div>
<div id="app"></div></body></html>"""

hits = []

def serve(route):
    u = route.request.url
    hits.append(u)
    if "1337x." in u and "/torrent/" not in u:
        route.fulfill(content_type="text/html", body=LIST1337)
    elif "avsox." in u and "/api/" not in u:
        route.fulfill(content_type="text/html", body=AVSOX)
    elif "sukebei.nyaa.si" in u and "/view/" in u:
        route.fulfill(content_type="text/html", body="<html><body><div id='torrent-description'></div></body></html>")
    elif "sukebei.nyaa.si" in u and "one=1" in u:
        route.fulfill(content_type="text/html", body=ONE)
    elif "sukebei.nyaa.si" in u and "/static/" not in u:
        route.fulfill(content_type="text/html", body=LIST)
    elif "javstore" in u or "blogjav" in u or "fc2db" in u:
        route.fulfill(status=200, content_type="text/html", body='<html><body><main><div class="flex-1 min-w-0"><div class="grid"><a href="https://javstore.net/1-other-title-pn.html"><h3>OTHER-1 unrelated</h3></a><a href="https://javstore.net/2-other-title-pn.html"><h3>OTHER-2 unrelated</h3></a><a href="https://javstore.net/3-other-title-pn.html"><h3>OTHER-3 unrelated</h3></a><a href="https://javstore.net/4-other-title-pn.html"><h3>OTHER-4 unrelated</h3></a><a href="https://javstore.net/5-other-title-pn.html"><h3>OTHER-5 unrelated</h3></a><a href="https://javstore.net/6-other-title-pn.html"><h3>OTHER-6 unrelated</h3></a><a href="https://javstore.net/7-other-title-pn.html"><h3>OTHER-7 unrelated</h3></a><a href="https://javstore.net/8-other-title-pn.html"><h3>OTHER-8 unrelated</h3></a><a href="https://javstore.net/9-other-title-pn.html"><h3>OTHER-9 unrelated</h3></a><a href="https://javstore.net/10-other-title-pn.html"><h3>OTHER-10 unrelated</h3></a><a href="https://javstore.net/11-other-title-pn.html"><h3>OTHER-11 unrelated</h3></a><a href="https://javstore.net/12-other-title-pn.html"><h3>OTHER-12 unrelated</h3></a><a href="https://javstore.net/13-other-title-pn.html"><h3>OTHER-13 unrelated</h3></a><a href="https://javstore.net/14-other-title-pn.html"><h3>OTHER-14 unrelated</h3></a><a href="https://javstore.net/15-other-title-pn.html"><h3>OTHER-15 unrelated</h3></a><a href="https://javstore.net/16-other-title-pn.html"><h3>OTHER-16 unrelated</h3></a><a href="https://javstore.net/17-other-title-pn.html"><h3>OTHER-17 unrelated</h3></a><a href="https://javstore.net/18-other-title-pn.html"><h3>OTHER-18 unrelated</h3></a><a href="https://javstore.net/19-other-title-pn.html"><h3>OTHER-19 unrelated</h3></a></div></div></main></body></html>')
    else:
        route.fulfill(status=404, body="")

def ok(msg):
    print("PASS", msg)

SNAP = """() => {
  const vis = el => el && getComputedStyle(el).display !== 'none' && el.getClientRects().length;
  const rows = [...document.querySelectorAll('table.torrent-list tbody > tr')];
  const shown = rows.filter(tr => getComputedStyle(tr).display !== 'none');
  return {
    cls: document.documentElement.className,
    visible: shown.length,
    batch: document.querySelectorAll('.gxt-native-batch-bar').length,
    banner: [...document.querySelectorAll('.gxt-preview-toolbar')].filter(vis).map(b => b.textContent).join(' | '),
    browse: document.getElementById('gxt-227-browse')?.textContent || '',
    dedupe: document.getElementById('gxt2054-dedupe')?.textContent || '',
    preprocess: document.getElementById('gxt2054-preprocess')?.textContent || [...document.querySelectorAll('[data-gxt242-preprocess]')].map(b => b.textContent).join(' | '),
    pills: [...document.querySelectorAll('table.torrent-list [data-gxt242-status]')].filter(vis).map(b => b.textContent),
    chips: shown.filter(tr => (tr.querySelector('[data-gxt-fc2-merge]')?.textContent || '').startsWith('合并 ')).length,
    mode: document.getElementById('gxt-title-mode')?.textContent || '',
    order: (() => {
      const table = document.querySelector('table.torrent-list');
      if (!table) return [];
      const out = [];
      let n = table.parentElement.firstElementChild;
      while (n) { if (n.id || n.hasAttribute('data-gxt242-preprocess') || n.tagName === 'TABLE') out.push(n.id || (n.hasAttribute('data-gxt242-preprocess') ? 'gxt242-preprocess' : 'TABLE')); n = n.nextElementSibling; }
      return out;
    })(),
  };
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    page = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", serve)
    page.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    page.evaluate(setup(False))
    page.add_script_tag(content=code)
    page.wait_for_timeout(4500)
    snap = page.evaluate(SNAP)
    assert "gxt-titles-only" in snap["cls"], snap
    assert snap["visible"] == 12, snap
    assert snap["batch"] == 0, snap
    assert "自动预览" not in snap["banner"], snap
    assert "浏览来源" in snap["browse"] and "JavDB" in snap["browse"] and "AVSOX" in snap["browse"], snap
    assert snap["dedupe"].startswith("去重 · 本页隐藏 "), snap
    assert "预处理本页" in snap["preprocess"] and "逐条处理，不自动下载" in snap["preprocess"], snap
    assert snap["pills"] == [], snap
    assert snap["chips"] == 12, snap
    assert snap["mode"] == "显示图", snap
    assert snap["order"][:3] == ["gxt-227-browse", "gxt2054-dedupe", "gxt242-preprocess"], snap
    chip = page.locator("[data-gxt-fc2-merge]").first
    chip_id = chip.get_attribute("data-gxt-fc2-merge")
    chip.click()
    page.wait_for_timeout(400)
    opened = page.evaluate("""(id) => [...document.querySelectorAll('table.torrent-list tbody > tr[data-gxt-fc2-dedup-dup]')].filter(tr => getComputedStyle(tr).display !== 'none' && (tr.textContent || '').includes(id)).length""", chip_id)
    assert opened >= 2, opened
    ok("1: Sukebei defaults to compact list, no in-page batches or auto-preview banner, no 含磁力, has browse/dedupe/preprocess, FC2 merge still expands")

    page.locator("#gxt-title-mode").click()
    page.wait_for_timeout(5000)
    img = page.evaluate("""() => {
      const rows = [...document.querySelectorAll('table.torrent-list tbody > tr')].filter(tr => getComputedStyle(tr).display !== 'none');
      const empty = rows.filter(tr => (tr.textContent || '').includes('未获得可用图片'));
      const heights = empty.map(tr => Math.round(tr.getBoundingClientRect().height));
      return {mode: document.getElementById('gxt-title-mode')?.textContent, pics: document.documentElement.classList.contains('gxt-pics-all'), empty: empty.length, heights, controls: empty.map(tr => !!tr.querySelector('[data-gxt200-preview-controls]'))};
    }""")
    assert img["pics"] and img["mode"] == "显示列表", img
    assert img["empty"] >= 1, img
    assert all(h < 240 for h in img["heights"]), img
    ok("2: 显示图 opens previews and no-image cards stay compact " + str(img["heights"][:4]))

    page.evaluate("""() => {
      const id = 'abc';
      window.store['gxt235-return-tickets'] = {abc: {from: location.href.split('#')[0], to: location.href.split('#')[0], expires: Date.now() + 3600000}};
    }""")
    # ticket match uses hash; set hash and refresh back button via reload of script state
    page.evaluate("""() => { location.hash = '#gxt235-return-abc'; }""")
    page.wait_for_timeout(300)
    page.evaluate("""() => {
      const b = document.getElementById('gxt233-back');
      if (b) b.hidden = false;
    }""")
    back = page.evaluate("""() => {
      const b = document.getElementById('gxt233-back');
      const dock = document.getElementById('gxt-dock');
      const fab = document.getElementById('gxt-fab');
      const br = b.getBoundingClientRect(), dr = dock.getBoundingClientRect();
      return {hidden: b.hidden, backBottom: Math.round(br.bottom), dockTop: Math.round(dr.top), right: Math.round(innerWidth - br.right), gap: Math.round(dr.top - br.bottom), fab: fab.textContent};
    }""")
    assert back["gap"] >= 0 and back["gap"] <= 16, back
    assert back["right"] <= 20, back
    ok("3: ← 返回 sits just above the bottom-right 导航 dock " + str(back))

    # FC2-PPV-4635799 style backfill
    blog_hits = []
    page2 = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    page2.on("pageerror", lambda e: errors.append(str(e)))
    def serve2(route):
        u = route.request.url
        if "blogjav" in u:
            blog_hits.append(u)
        serve(route)
    page2.route("**/*", serve2)
    page2.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc&one=1")
    page2.evaluate(setup(False, ",'gxt-jvs2019-collage':{'avsox-original223|fc2:4635799|':{collage:'https://img.example.com/thumb_4635799.jpg',url:'https://sukebei.nyaa.si/view/4900100',originals:[{src:'https://img.example.com/thumb_a.jpg'},{src:'https://img.example.com/th/b.jpg'}],checked225:true,blog225:true,partial224:false,at:Date.now()}},'gxt-picture-end:sukebei:4900100':'找图已结束 · 异常中断'"))
    page2.add_script_tag(content=code)
    page2.wait_for_timeout(1500)
    page2.evaluate("() => { window.store['gxt-picture-end:sukebei:4900100'] = '找图已结束 · 异常中断'; }")
    before = page2.evaluate("() => ({mem: t.result238('sukebei:4900100'), store: window.store['gxt-picture-end:sukebei:4900100']})")
    assert before["store"] == "找图已结束 · 异常中断", before
    result = page2.evaluate("""async () => {
      const cell = document.querySelector('table.torrent-list td:nth-child(2)');
      const title = cell.querySelector('a');
      const item = {cell, row: cell.closest('tr'), title, url: 'https://sukebei.nyaa.si/view/4900100', source: 'sukebei', scope: 'sukebei', code: 'FC2-PPV-4635799', id: '4900100', hasSheet238: false, missingStills224: 2, retry238: true};
      const out = await t.jvs2017Resolve(item);
      const rec = t.gxt2029Slots.get('sukebei:4900100');
      return {collage: out && out.collage, end: t.result238('sukebei:4900100'), store: window.store['gxt-picture-end:sukebei:4900100'], blog: !!(out && out.blog225), trace: (rec && rec.trace || []).map(x => (x.state || '') + ' ' + (x.detail || '')), gm: window.gmlog || []};
    }""")
    print("BACKFILL", result)
    joined = " | ".join(result["trace"])
    assert "JAVStore · 未匹配作品" in joined, joined
    assert "已有拼图地址" not in joined, joined
    assert any("blogjav" in str(u) for u in result["gm"]) or "Blogjav" in joined, result
    assert result["end"] == "找图已结束" and result["store"] == "找图已结束", result
    assert not result["collage"], result
    ok("4: invalid prior collage is not treated as a JAVStore hit, later providers stay eligible, stale 异常中断 is cleared")

    p1337 = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    p1337.route("**/*", serve)
    p1337.goto("https://1337x.to/sort-search/sexmex/time/desc/1/")
    p1337.evaluate(setup(False))
    p1337.add_script_tag(content=raw)
    p1337.wait_for_timeout(3500)
    en = p1337.evaluate("""() => ({
      rows: document.querySelectorAll('table.table-list tbody tr').length,
      titles: [...document.querySelectorAll('table.table-list tbody tr a')].map(a => a.textContent.trim()).slice(0, 2),
      preprocess: [...document.querySelectorAll('[data-gxt242-preprocess]')].map(b => b.textContent).join(' | '),
      mode: document.getElementById('gxt-title-mode')?.textContent || ''
    })""")
    assert en["rows"] >= 2, en
    ok("5: 1337x list remains intact " + str(en))

    assert not errors, errors
    browser.close()

print("ALL 2.0.54-grok TESTS PASSED")
