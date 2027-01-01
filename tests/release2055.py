"""2.0.60-grok: cross-site optical size and title color unification (mobile 390px)."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.62-grok\n", raw), "@version must be 2.0.62-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.62-grok/watch-monitor.user.js" in raw

cut = raw.rindex("})();")
code = raw[:cut] + "window.t={paintAvsoxPlainRows,gxt2055HighlightLeadingCode};" + raw[cut:]

SETUP = """
window.store={'gxt-list-preview-v2':1,'gxt-list-preview':false,'gxt_watch_state_v2':{watchlist:[{catId:'jp_series',region:'jp',name:'FC2',keyword:'FC2'}]}};
window.GM_getValue=(k,d)=>structuredClone(window.store[k]??d);
window.GM_setValue=(k,v)=>{window.store[k]=structuredClone(v)};
window.GM_deleteValue=k=>delete window.store[k];
window.GM_listValues=()=>Object.keys(window.store);
window.GM_registerMenuCommand=()=>{};
window.GM_addValueChangeListener=()=>0;
window.GM_openInTab=()=>{};
window.GM_xmlhttpRequest=o=>{ setTimeout(()=>{ try{ o&&o.onload && o.onload({status:404,responseText:'',finalUrl:o.url,responseHeaders:''}); }catch(e){} },10); return {abort(){}}; };
"""

SUKE = """<!DOCTYPE html><html><head><meta name="viewport" content="width=480px"></head><body>
<div class="container"><table class="torrent-list table"><thead><tr><th>Cat</th><th>Name</th><th>Links</th><th>Size</th><th>Date</th></tr></thead><tbody>
<tr class="default"><td><a href="/?c=2_2">c</a></td><td><a href="/view/5001" title="FC2-PPV-4894083 サンプル タイトル">FC2-PPV-4894083 サンプル タイトル</a></td><td class="text-center"><a href="magnet:?xt=urn:btih:0000000000000000000000000000000000005001">m</a></td><td class="text-center">4.6 GiB</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td><td>3</td><td>0</td><td>1</td></tr>
<tr class="default"><td><a href="/?c=2_2">c</a></td><td><a href="/view/5002" title="+++ fc2-ppv-4894084 sample title 1080p">+++ fc2-ppv-4894084 sample title 1080p</a></td><td class="text-center"><a href="magnet:?xt=urn:btih:0000000000000000000000000000000000005002">m</a></td><td class="text-center">4.4 GiB</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td><td>3</td><td>0</td><td>1</td></tr>
<tr class="default"><td><a href="/?c=2_2">c</a></td><td><a href="/view/5003" title="SSIS-123 日本語タイトル">SSIS-123 日本語タイトル</a></td><td class="text-center"><a href="magnet:?xt=urn:btih:0000000000000000000000000000000000005003">m</a></td><td class="text-center">4.4 GiB</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td><td>3</td><td>0</td><td>1</td></tr>
</tbody></table>
<ul class="pagination"><li class="active"><a>1</a></li><li><a href="/?p=2">2</a></li></ul>
</div></body></html>"""

AVSOX = """<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<div id="waterfall"><div class="movie-list"></div></div><div id="app"></div></body></html>"""

LIST1337 = """<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<table class="table-list"><tbody>
<tr><td class="coll-1 name"><a href="/torrent/1001/SexMex-sample-one/">SexMex 26 12 23 Azul Morales XXX 2160p</a></td><td class="coll-date">Dec. 23rd '26</td><td><a href="magnet:?xt=urn:btih:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa">m</a></td></tr>
<tr><td class="coll-1 name"><a href="/torrent/1002/SexMex-sample-two/">SexMex 26 12 27 Melany Latina XXX 480p</a></td><td class="coll-date">Dec. 27th '26</td><td><a href="magnet:?xt=urn:btih:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb">m</a></td></tr>
</tbody></table></body></html>"""

def serve(route):
    u = route.request.url
    if "1337x." in u and "/torrent/" not in u:
        route.fulfill(content_type="text/html", body=LIST1337)
    elif "avsox." in u and "/api/" not in u and "/cn" in u:
        route.fulfill(content_type="text/html", body=AVSOX)
    elif "sukebei.nyaa.si" in u and "/view/" not in u and "/static/" not in u:
        route.fulfill(content_type="text/html", body=SUKE)
    else:
        route.fulfill(status=404, body="")

SPANS = """(sel) => {
  const a = document.querySelector(sel);
  const cs = getComputedStyle(a);
  const parts = [];
  const walk = n => { for (const c of n.childNodes) {
    if (c.nodeType === 3) { if (c.nodeValue.trim()) parts.push({text: c.nodeValue, color: getComputedStyle(c.parentElement).color, size: getComputedStyle(c.parentElement).fontSize, cls: ''}); }
    else if (c.nodeType === 1) { if (c.childNodes.length === 1 && c.firstChild.nodeType === 3 || !c.querySelector('span')) parts.push({text: c.textContent, color: getComputedStyle(c).color, size: getComputedStyle(c).fontSize, cls: c.className}); else walk(c); }
  } };
  walk(a);
  const codes = [...a.querySelectorAll('.gxt-title-code')].map(c => ({text: c.textContent, color: getComputedStyle(c).color, size: getComputedStyle(c).fontSize}));
  return {codes, text: a.textContent, fontSize: cs.fontSize, lineHeight: cs.lineHeight, color: cs.color, parts,
    html: a.innerHTML,
    viewport: document.querySelector('meta[name="viewport"]')?.content || '', innerWidth: window.innerWidth,
    scale: window.visualViewport ? window.visualViewport.scale : 1};
}"""

BLUE = "rgb(54, 136, 232)"
AMBER = "rgb(180, 83, 9)"
PURPLE = "rgb(168, 85, 217)"
GREEN = "rgb(46, 173, 87)"
RED = "rgb(229, 57, 53)"
INK = "rgb(23, 32, 51)"

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    errors = []

    # Sukebei
    pg = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.route("**/*", serve)
    pg.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    pg.evaluate(SETUP)
    pg.add_script_tag(content=code)
    pg.wait_for_timeout(4500)
    rows = [pg.evaluate(SPANS, f"table.torrent-list tbody tr:nth-child({i}) td:nth-child(2) a.gxt-readable-title") for i in (1, 2, 3)]
    for r in rows:
        print("SUKEBEI", r["viewport"], r["innerWidth"], r["fontSize"], r["lineHeight"], r["parts"])
    s = rows[0]
    assert s["viewport"] == "width=device-width, initial-scale=1, viewport-fit=cover", s["viewport"]
    assert s["innerWidth"] == 390, s["innerWidth"]
    for r in rows:
        assert r["fontSize"] == "16px", r
    code0 = s["codes"]
    assert code0 and code0[0]["text"] == "FC2-PPV-4894083" and code0[0]["color"] == AMBER, s
    dates = [x for x in s["parts"] if "gxt-title-date" in x["cls"]]
    assert dates and dates[0]["color"] == GREEN, s
    body = [x for x in s["parts"] if x not in dates and x["color"] != AMBER]
    assert body and all(x["color"] == INK for x in body), s
    c1 = rows[1]["codes"]
    assert c1 and c1[0]["text"].lower() == "fc2-ppv-4894084" and c1[0]["color"] == AMBER, rows[1]
    res = [x for x in rows[1]["parts"] if "gxt-title-res" in x["cls"]]
    assert res and res[0]["color"] == RED, rows[1]
    c2 = rows[2]["codes"]
    assert c2 and c2[0]["text"] == "SSIS-123" and c2[0]["color"] == AMBER, rows[2]
    # text preserved (copy / extraction unaffected)
    assert s["text"].startswith("FC2-PPV-4894083 ") and s["text"].endswith("2026-12-31"), s["text"]
    ok("1: Sukebei list viewport -> device-width, titles 16px, whole leading code blue, date green, body ink, resolution red")
    pg.close()

    # AVSOX
    pa = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pa.on("pageerror", lambda e: errors.append(str(e)))
    pa.route("**/*", serve)
    pa.goto("https://avsox.shop/cn/")
    pa.evaluate(SETUP)
    pa.add_script_tag(content=code)
    pa.wait_for_timeout(2500)
    pa.evaluate("""()=>t.paintAvsoxPlainRows([
      {id:'101',url:location.origin+'/cn/movies/a101',title:'123126-001 日本語タイトル テスト',date:'2026-12-30'},
      {id:'102',url:location.origin+'/cn/movies/a102',title:'010127-001 別のタイトル',date:'2026-12-29'},
      {id:'103',url:location.origin+'/cn/movies/a103',title:'122626_001 三番目',date:'2026-12-28'}
    ],1,'')""")
    pa.wait_for_timeout(1500)
    av = [pa.evaluate(SPANS, f"#gxt-avsox-plain .gxt-avsox-row:nth-of-type({i}) .gxt-avsox-title") for i in (1, 2, 3)]
    for r in av:
        print("AVSOX", r["fontSize"], r["lineHeight"], r["parts"])
    for r, want in zip(av, ["123126-001", "010127-001", "122626_001"]):
        assert r["fontSize"] == "16px", r
        c = [x for x in r["parts"] if "gxt-title-code" in x["cls"].split()]
        assert c and c[0]["text"] == want and c[0]["color"] == AMBER, r
        d = [x for x in r["parts"] if "gxt-avsox-date" in x["cls"]]
        assert d and d[0]["color"] == GREEN, r
        rest = [x for x in r["parts"] if x not in c and x not in d]
        assert rest and all(x["color"] == INK for x in rest), r
    ok("2: AVSOX titles 16px, leading code blue, date green, rest dark ink")
    pa.close()

    # 1337x
    pe = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pe.on("pageerror", lambda e: errors.append(str(e)))
    pe.route("**/*", serve)
    pe.goto("https://1337x.to/sort-search/sexmex/time/desc/1/")
    pe.evaluate(SETUP)
    pe.add_script_tag(content=code)
    pe.wait_for_timeout(4000)
    en = [pe.evaluate(SPANS, f"table.table-list tbody tr:nth-child({i}) a[data-gxt-href*='/torrent/'], table.table-list tbody tr:nth-child({i}) a[href*='/torrent/']") for i in (1, 2)]
    for r in en:
        print("1337X", r["fontSize"], r["lineHeight"], r["parts"])
    for r in en:
        assert r["fontSize"] == "17px", r
        person = [x for x in r["parts"] if "gxt-title-person" in x["cls"]]
        series = [x for x in r["parts"] if "gxt-title-series" in x["cls"]]
        date = [x for x in r["parts"] if "gxt-title-date" in x["cls"]]
        res = [x for x in r["parts"] if "gxt-title-res" in x["cls"]]
        assert person and all(x["color"] == PURPLE for x in person), r
        assert series and series[0]["text"] == "SexMex" and all(x["color"] == BLUE for x in series), r
        assert date and all(x["color"] == GREEN for x in date), r
        assert res and all(x["color"] == RED for x in res), r
        for x in person + date + res:
            assert x["size"] == "17px", (x, r)
    assert "Azul Morales" in [x["text"] for x in en[0]["parts"] if "gxt-title-person" in x["cls"]], en[0]
    ok("3: 1337x titles 17px, performer blue, studio neutral ink, date green, resolution red")

    assert not errors, errors
    browser.close()

print("ALL 2.0.62-grok TESTS PASSED")
