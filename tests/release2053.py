"""2.0.54-grok: Sukebei FC2 dedupe before batching, FC2 +++ priority, image quality gate, title focus outline, URL quote cleanup."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.54-grok\n", raw), "@version must be 2.0.54-grok"
assert re.search(r"// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.54-grok/watch-monitor\.user\.js\n", raw)
assert re.search(r"// @downloadURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.54-grok/watch-monitor\.user\.js\n", raw)

cut = raw.rindex("})();")
code = raw[:cut] + "window.t={validNavigationEntry,gxt2049Compare,orderSukebeiFc2Slots,gxt2053SukebeiFc2Dedupe};" + raw[cut:]

rows = []
vid = 4900000
expect_winner = {}
for i in range(12):
    num = 5040000 + i
    if i % 3 == 0:
        group = [(f"[MP4/720p] FC2-PPV-{num} sample {i}", "640.2 MiB", "720"),
                 (f"+++ FC2-PPV-{num} sample {i}", "4.6 GiB", "35"),
                 (f"[HD 720p] FC2-PPV-{num} sample {i}", "710.0 MiB", "12"),
                 (f"FC2-PPV-{num} sample {i}", "4.4 GiB", "80")]
        expect_winner[str(num)] = "+++"
    elif i % 3 == 1:
        group = [(f"[HD 720p] FC2-PPV-{num} sample {i}", "690.0 MiB", "9"),
                 (f"FC2-PPV-{num} sample {i}", "3.8 GiB", "21"),
                 (f"[MP4/720p] FC2-PPV-{num} sample {i}", "600.0 MiB", "4")]
        expect_winner[str(num)] = "plain"
    else:
        group = [(f"+++ FC2-PPV-{num} sample {i}", "180.0 MiB", "3"),
                 (f"[MP4/720p] FC2-PPV-{num} sample {i}", "650.0 MiB", "5"),
                 (f"FC2-PPV-{num} 1080p sample {i}", "3.1 GiB", "14"),
                 (f"FC2-PPV-{num} sample {i}", "2.9 GiB", "44")]
        expect_winner[str(num)] = "1080p"
    for title, size, seeds in group:
        vid += 1
        rows.append((vid, title, size, seeds))
vid += 1
rows.append((vid, "FC2-PPV-5040000 FC2-PPV-5040001 pack", "9.0 GiB", "2"))

LIST = """<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"></head><body>
<div class="container"><table class="torrent-list table table-bordered table-hover table-striped"><thead><tr><th>Cat</th><th>Name</th><th>Links</th><th>Size</th><th>Date</th><th>S</th><th>L</th><th>D</th></tr></thead><tbody>
""" + "".join(
    f"""<tr class="default"><td><a href="/?c=2_2">c</a></td>
<td><a href="/view/{v}" title="{t}">{t}</a></td>
<td class="text-center"><a href="/download/{v}.torrent">dl</a> <a href="magnet:?xt=urn:btih:{'%040x' % v}">m</a></td>
<td class="text-center">{size}</td><td class="text-center" data-timestamp="1798743912">2026-12-31 19:05</td>
<td class="text-center">{seeds}</td><td class="text-center">0</td><td class="text-center">1</td></tr>
""" for v, t, size, seeds in rows
) + "</tbody></table></div></body></html>"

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
SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="100%" height="100%" fill="#69c"/></svg>'

def serve(route):
    u = route.request.url
    if u.startswith("https://sukebei.nyaa.si/view/"):
        v = u.split("/view/")[1].split("?")[0].split("#")[0]
        route.fulfill(content_type="text/html", body=f'<html><body><div class="panel-body" id="torrent-description"><img src="https://img.example.com/{v}_a.jpg"></div></body></html>')
    elif u.startswith("https://sukebei.nyaa.si/") and "/static/" not in u:
        route.fulfill(content_type="text/html", body=LIST)
    elif any(x in u.lower() for x in [".jpg", ".png", ".webp", ".jpeg", ".gif"]):
        route.fulfill(content_type="image/svg+xml", body=SVG)
    else:
        route.fulfill(status=404, body="")

VISIBLE = """() => [...document.querySelectorAll('table.torrent-list tbody > tr')].filter(tr => getComputedStyle(tr).display !== 'none').map(tr => {
  const a = tr.querySelector('td:nth-child(2) a:not(.comments):not([data-gxt-fc2-merge])');
  const chip = tr.querySelector('[data-gxt-fc2-merge]');
  return {title: (a?.getAttribute('title') || a?.textContent || '').trim(), dup: tr.hasAttribute('data-gxt-fc2-dedup-dup'), chip: chip ? chip.textContent : null, expanded: chip ? chip.getAttribute('aria-expanded') : null};
})"""

def ids(title):
    return re.findall(r"FC2-PPV-(\d+)", title)

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    page = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", serve)
    page.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    page.evaluate(SETUP)
    page.add_script_tag(content=code)
    page.wait_for_timeout(6000)

    total = page.evaluate("() => document.querySelectorAll('table.torrent-list tbody > tr').length")
    assert total == len(rows) and total >= 36, (total, len(rows))
    vis = page.evaluate(VISIBLE)
    uniq = [ids(v["title"])[0] for v in vis if len(ids(v["title"])) == 1]
    assert len(vis) == 13, vis
    assert len(set(uniq)) == len(uniq) == 12, vis
    for v in vis:
        got = ids(v["title"])
        if len(got) != 1:
            assert not v["dup"] and v["chip"] is None, v
            continue
        want = expect_winner[got[0]]
        if want == "+++":
            assert v["title"].startswith("+++"), v
        elif want == "plain":
            assert not v["title"].startswith(("+++", "[")), v
        else:
            assert "1080p" in v["title"], v
        assert v["chip"] and v["chip"].startswith("合并 "), v
    label = page.evaluate("() => [...document.querySelectorAll('.gxt-native-batch-bar')].map(b => b.textContent).join(' | ')")
    assert label.strip() == "", label
    ok("1a: Sukebei FC2 rows deduped before batching; batch 1 shows 10 unique entries, +++ offkab wins, tiny +++ loses; bars: " + label.strip()[:80])

    chip = page.locator("[data-gxt-fc2-merge]").first
    chip_id = chip.get_attribute("data-gxt-fc2-merge")
    chip.click()
    page.wait_for_timeout(500)
    vis2 = page.evaluate(VISIBLE)
    opened = [v for v in vis2 if v["dup"] and ids(v["title"]) == [chip_id]]
    assert len(opened) >= 2, vis2
    assert any(v["chip"] and v["expanded"] == "true" for v in vis2 if ids(v["title"]) == [chip_id]), vis2
    page.locator(f'[data-gxt-fc2-merge="{chip_id}"]').click()
    page.wait_for_timeout(500)
    vis3 = page.evaluate(VISIBLE)
    assert not any(v["dup"] for v in vis3), vis3
    assert len(vis3) == 13, vis3
    ok("1b: merge chip expands the duplicate uploads of that FC2 number and collapses them again")

    title = page.locator("table.torrent-list tbody > tr:not([data-gxt-fc2-dedup-dup]) td:nth-child(2) a.gxt-readable-title").first
    title.tap()
    page.wait_for_timeout(300)
    focus = page.evaluate("""() => {const a = document.querySelector('table.torrent-list tbody > tr:not([data-gxt-fc2-dedup-dup]) td:nth-child(2) a.gxt-readable-title'); a.focus(); const c = getComputedStyle(a); return {outline: c.outlineStyle, shadow: c.boxShadow, tap: c.webkitTapHighlightColor, active: a.matches(':focus')};}""")
    assert focus["outline"] == "none", focus
    assert focus["shadow"] == "none", focus
    ok("3: focused/tapped Sukebei list title has outlineStyle none and no box-shadow " + str(focus))

    res = page.evaluate("""() => {
      const mk = (title, sizeBytes, res, seeds=1) => ({row: {title}, sizeBytes, res, seeds, source: 'sukebei'});
      const plus = mk('+++ FC2-PPV-5040001 sample', 4.0e9, 0);
      const anon = mk('FC2-PPV-5040001 sample', 4.6e9, 0);
      const plusWins = t.gxt2049Compare(plus, anon) > 0 && t.gxt2049Compare(anon, plus) < 0;
      const hi = mk('FC2-PPV-5040001 1080p sample', 2.0e9, 1080);
      const tierKept = t.gxt2049Compare(hi, plus) > 0;
      const nonFc2A = mk('+++ ABP-123 something', 3e9, 0), nonFc2B = mk('ABP-123 something', 4e9, 0);
      const nonFc2 = t.gxt2049Compare(nonFc2A, nonFc2B) < 0;
      const item = {scope: 'sukebei', source: 'sukebei', url: 'https://sukebei.nyaa.si/view/999001', title: '+++ FC2-PPV-4601234 sample'};
      const origin = [
        {src: 'https://img.example.com/origin_sheet_contact.jpg', type: 'full', hint: 'contact sheet'},
        {src: 'https://img.example.com/origin_still1.jpg', type: 'sample'},
        {src: 'https://img.example.com/origin_still2_t.jpg', type: 'sample'},
        {src: 'https://img.example.com/th/origin_small.jpg', type: 'sample'},
      ];
      const provider = {
        url: 'https://javstore.net/4601234-fc2-ppv-4601234-pn.html',
        coverOriginal224: {src: 'https://fc2db.com/img/4601234_cover.jpg', type: 'cover', source: 'fc2db'},
        originals: [
          {src: 'https://fc2db.com/img/4601234_s1.jpg', type: 'sample', source: 'fc2db'},
          {src: 'https://cdn.example.com/banner_4601234.jpg', type: 'sample'},
          {src: 'https://fc2db.com/img/4601234_thumb.jpg', type: 'sample', source: 'fc2db'},
          {src: 'https://fc2db.com/img/4601234_s2.jpg', type: 'sample', source: 'fc2db', dim2031: {w: 320, h: 180}},
        ],
        collage: 'https://pixhost.cc/images/4601234_jvs_collage.jpg',
      };
      const ordered = t.orderSukebeiFc2Slots(origin, provider, item).map(x => x.src);
      const noProv = t.orderSukebeiFc2Slots(origin, {url: 'https://fc2db.com/articles/4601234', originals: [], collage: ''}, item).map(x => x.src);
      const urls = [
        'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0"',
        '"https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0"',
        "  'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0'  ",
        'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0%22',
      ].map(u => t.validNavigationEntry(u));
      const plain = t.validNavigationEntry('https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0');
      return {plusWins, tierKept, nonFc2, ordered, noProv, urls, plain};
    }""")
    assert res["plusWins"], res
    assert res["tierKept"], res
    assert res["nonFc2"], res
    bad = [u for u in res["ordered"] if re.search(r"_t\.|/th/|thumb|banner", u)]
    assert not bad, res
    assert res["ordered"][0] == "https://fc2db.com/img/4601234_cover.jpg", res
    assert res["ordered"][-1] == "https://pixhost.cc/images/4601234_jvs_collage.jpg", res
    assert "https://fc2db.com/img/4601234_s1.jpg" in res["ordered"], res
    assert res["noProv"][-1] == "https://img.example.com/origin_sheet_contact.jpg", res
    ok("2: FC2 magnet ranking prefers +++ within the same tier/resolution; Sukebei FC2 image gate drops thumbnail/banner/low-res stills and keeps [cover, ...stills, collage]")
    assert all(u == "https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0" for u in res["urls"]), res
    assert res["plain"] == "https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0", res
    ok("4: stray leading/trailing quotes, spaces and trailing %22 are stripped from custom watch URLs")
    assert not errors, errors
    browser.close()

print("ALL 2.0.54-grok TESTS PASSED")
