"""2.0.59-grok: Caribbeancom vs PR isolation + FC2 without PPV + Sukebei queue cap lifted + HEYZO default Sukebei & dedupe/backfill."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
raw = (ROOT / "watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.59-grok\n", raw), "@version must be 2.0.59-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.59-grok/watch-monitor.user.js" in raw

cut = raw.rindex("})();")
expose = (
    "window.t={jvs2017Studio,jvs2017Code,jvs2017Resolve,knownOfficialStillsMismatch2036,"
    "knownOfficialStillsSpec,watchPageMatchesSource,watchNavigationUrl,gxt223ApplySite,"
    "sourcePageUrl,loadState,isSukebeiFc2Item,gxt2053SukebeiFc2Dedupe,gxt2054SukebeiTopBars,"
    "sukebeiFc2Backfill,setOfficial:f=>{knownOfficialStills=f;}};"
)
code = raw[:cut] + expose + raw[cut:]

IMG_SVG = (
    b'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">'
    b'<rect width="800" height="450" fill="#2a5c45"/></svg>'
)

def make_sukebei_html(rows_html):
    return (
        "<!doctype html><html><head><meta charset=utf-8>"
        "<meta name=viewport content='width=device-width,initial-scale=1'>"
        "<title>Sukebei</title></head><body>"
        "<table class='torrent-list'><thead><tr><th>C</th><th>Name</th><th>L</th><th>Size</th><th>Date</th><th>S</th><th>L</th><th>D</th></tr></thead>"
        f"<tbody>{rows_html}</tbody></table></body></html>"
    )

def make_row(vid, title, size="2.4 GiB", seeds=25):
    return (
        f"<tr><td>AV</td><td><a href='/view/{vid}' title='{title}'>{title}</a></td>"
        f"<td><a href='magnet:?xt=urn:btih:{vid:040x}'>M</a></td>"
        f"<td>{size}</td><td>2027-01-01 10:00</td><td>{seeds}</td><td>2</td><td>100</td></tr>"
    )

def gm_setup(extra_store=""):
    return f"""() => {{
      window.store = {{{extra_store}}};
      window.gmUrls = [];
      window.GM_getValue = (k, d) => k in store ? store[k] : d;
      window.GM_setValue = (k, v) => {{ store[k] = v; }};
      window.GM_deleteValue = k => {{ delete store[k]; }};
      window.GM_listValues = () => Object.keys(store);
      window.unsafeWindow = window;
      window.GM_info = {{ script: {{ version: '2.0.59-grok' }} }};
      window.GM_registerMenuCommand = () => {{}};
      window.GM_openInTab = () => {{}};
      window.GM_setClipboard = () => {{}};
      window.GM_addStyle = css => {{
        const s = document.createElement('style');
        s.textContent = css;
        document.documentElement.appendChild(s);
      }};
      window.GM_xmlhttpRequest = o => {{
        window.gmUrls.push(o.url);
        if (window.__gmHandler) return window.__gmHandler(o);
        setTimeout(() => o.onerror({{}}), 10);
        return {{ abort() {{}} }};
      }};
    }}"""

def ok(msg):
    print("PASS:", msg, flush=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: (print("PAGEERR:", e, flush=True), errors.append(str(e))))

    # --- Part 1 & Part 3A: Fix 1A/1B/1C + Fix 3A ---
    page.route("https://sukebei.nyaa.si/**", lambda r: r.fulfill(
        status=200, content_type="text/html; charset=utf-8",
        body=make_sukebei_html(make_row(5100001, "Sample Item 1"))
    ))
    page.goto("https://sukebei.nyaa.si/?f=0&c=0_0&q=test&s=id&o=desc")
    page.evaluate(gm_setup())
    page.add_script_tag(content=code)
    page.wait_for_function("!!window.t")

    fix1 = page.evaluate(r"""async () => {
      const studios = {
        jp: t.jvs2017Studio('カリビアンコムプレミアム 121126_001'),
        cn: t.jvs2017Studio('加勒比PR 121126_001'),
        short: t.jvs2017Studio('caribpr 121126_001'),
        normal: t.jvs2017Studio('カリビアンコム 121126-001'),
      };

      const underItem = { code: '121126_001', title: '121126_001 Demo', jvsStudio: 'caribbeancom' };
      const dashItem = { code: '121126-001', title: '121126-001 Demo', jvsStudio: 'caribbeancompr' };
      const underVsComMismatch = t.knownOfficialStillsMismatch2036(
        underItem,
        { src: 'https://www.caribbeancom.com/moviepages/121126-001/images/l/001.jpg' },
        null, 'caribbeancom'
      );
      const dashVsPrMismatch = t.knownOfficialStillsMismatch2036(
        dashItem,
        { src: 'https://www.caribbeancompr.com/moviepages/121126_001/images/l/001.jpg' },
        null, 'caribbeancompr'
      );
      const underSpecForCom = t.knownOfficialStillsSpec(underItem, null, 'caribbeancom');
      const dashSpecForPr = t.knownOfficialStillsSpec(dashItem, null, 'caribbeancompr');
      const underSpecForPr = t.knownOfficialStillsSpec({ code: '121126_001', title: 'caribpr 121126_001' });
      const dashSpecForCom = t.knownOfficialStillsSpec({ code: '121126-001', title: 'カリビアンコム 121126-001' });

      store['gxt-jvs2019-collage'] = {
        'avsox-original223|date:121126:001|-|caribbeancom': {
          at: Date.now(), checked225: true, blog225: true, partial224: false,
          collage: 'https://img.example.com/com-collage.jpg',
          originals: [
            { src: 'https://www.caribbeancom.com/moviepages/121126-001/images/l/001.jpg', type: 'sample' },
            { src: 'https://www.caribbeancom.com/moviepages/121126-001/images/l/002.jpg', type: 'sample' },
          ],
          extra: [], demand246: { sheet: true, stills: 2 }
        },
        'avsox-original223|date:121126:001|_|caribbeancompr': {
          at: Date.now(), checked225: true, blog225: true, partial224: false,
          collage: 'https://img.example.com/pr-collage.jpg',
          originals: [
            { src: 'https://www.caribbeancompr.com/moviepages/121126_001/images/l/001.jpg', type: 'sample' },
            { src: 'https://www.caribbeancompr.com/moviepages/121126_001/images/l/002.jpg', type: 'sample' },
          ],
          extra: [], demand246: { sheet: true, stills: 2 }
        }
      };
      const prResolved = await t.jvs2017Resolve({
        code: '121126_001', title: '加勒比PR 121126_001',
        url: 'https://avsox.shop/cn/movie/pr121126', source: 'avsox', region: 'jp',
        hasSheet238: true, missingStills224: 2, stillKeys225: []
      });
      const comResolved = await t.jvs2017Resolve({
        code: '121126-001', title: 'カリビアンコム 121126-001',
        url: 'https://avsox.shop/cn/movie/com121126', source: 'avsox', region: 'jp',
        hasSheet238: true, missingStills224: 2, stillKeys225: []
      });

      const fc2NoPpv = t.jvs2017Code('FC2 5022547 素人美女 1080p');

      const st = t.loadState();
      st.scanSources = { ...(st.scanSources || {}), jp: 'avsox' };
      const heyzo = { catId: 'jp_series', region: 'jp', name: 'HEYZO', keyword: 'HEYZO' };
      const otherJp = { catId: 'jp_series', region: 'jp', name: '一本道', keyword: '1pondo' };
      const heyzoDefault = t.watchNavigationUrl(st, heyzo);
      const otherSukMatch = t.watchPageMatchesSource('https://sukebei.nyaa.si/?f=0&c=0_0&q=1pondo', 'avsox', st, otherJp);
      t.gxt223ApplySite(otherJp, st, 'avsox', '1pondo', 'https://sukebei.nyaa.si/?f=0&c=0_0&q=1pondo');
      const otherSaved = t.sourcePageUrl(st, otherJp);
      const otherNav = t.watchNavigationUrl(st, otherJp);

      return {
        studios, underVsComMismatch, dashVsPrMismatch,
        underSpecForCom, dashSpecForPr,
        underSpecForPrStudio: underSpecForPr?.studio || null,
        dashSpecForComStudio: dashSpecForCom?.studio || null,
        prCollage: prResolved?.collage || '',
        comCollage: comResolved?.collage || '',
        fc2NoPpv, heyzoDefault, otherSukMatch, otherSaved, otherNav
      };
    }""")
    print("FIX1+3A:", fix1, flush=True)
    assert fix1["studios"] == {"jp": "caribbeancompr", "cn": "caribbeancompr", "short": "caribbeancompr", "normal": "caribbeancom"}, fix1
    assert fix1["underVsComMismatch"] is True and fix1["dashVsPrMismatch"] is True, fix1
    assert fix1["underSpecForCom"] is None and fix1["dashSpecForPr"] is None, fix1
    assert fix1["underSpecForPrStudio"] == "caribbeancompr" and fix1["dashSpecForComStudio"] == "caribbeancom", fix1
    assert fix1["prCollage"] == "https://img.example.com/pr-collage.jpg", fix1
    assert fix1["comCollage"] == "https://img.example.com/com-collage.jpg", fix1
    assert fix1["fc2NoPpv"] == {"kind": "fc2", "key": "fc2:5022547", "code": "FC2-PPV-5022547"}, fix1
    assert fix1["heyzoDefault"] == "https://sukebei.nyaa.si/?f=0&c=0_0&q=HEYZO", fix1
    assert fix1["otherSukMatch"] is True, fix1
    assert fix1["otherSaved"] == "https://sukebei.nyaa.si/?f=0&c=0_0&q=1pondo", fix1
    assert fix1["otherNav"] == "https://sukebei.nyaa.si/?f=0&c=0_0&q=1pondo", fix1
    ok("Fix 1A/1B/1C + Fix 3A verified")

    # --- Part 2: Fix 2 (Sukebei 14 non-duplicate rows process past row 10 without pausing) ---
    page2 = ctx.new_page()
    page2.on("pageerror", lambda e: (print("PAGEERR2:", e, flush=True), errors.append(str(e))))
    rows14 = "".join(make_row(5200000 + i, f"SSIS-{100 + i} Title {i}") for i in range(14))
    page2.route("https://img.example.com/**", lambda r: r.fulfill(status=200, content_type="image/svg+xml", body=IMG_SVG))
    fetched_views = []
    def route_p2(r):
        m = re.search(r"/view/(\d+)", r.request.url)
        if m:
            fetched_views.append(m.group(1))
            r.fulfill(status=200, content_type="text/html; charset=utf-8",
                      body=f'<html><body><div id="torrent-description"><img src="https://img.example.com/v{m.group(1)}.jpg"></div></body></html>')
        else:
            r.fulfill(status=200, content_type="text/html; charset=utf-8", body=make_sukebei_html(rows14))
    page2.route("https://sukebei.nyaa.si/**", route_p2)
    page2.goto("https://sukebei.nyaa.si/?f=0&c=0_0&q=ssis&s=id&o=desc")
    page2.evaluate(gm_setup("'gxt-list-preview-v2':1,'gxt-list-preview':true"))
    page2.add_script_tag(content=code)
    page2.wait_for_function("document.querySelectorAll('[data-gxt-inline-preview] img').length >= 14", timeout=25000)
    qinfo = page2.evaluate("""() => ({
      rendered: document.querySelectorAll('[data-gxt-inline-preview] img').length,
      hasPauseBanner: document.body.textContent.includes('本批完成')
    })""")
    qinfo["unique"] = len(set(fetched_views))
    qinfo["fetched"] = len(fetched_views)
    print("FIX2:", qinfo, flush=True)
    assert qinfo["unique"] == 14, qinfo
    assert qinfo["hasPauseBanner"] is False, qinfo
    ok("Fix 2 verified: Sukebei 14-row list processes all 14 rows past row 10 without pausing")

    # --- Part 3: Fix 3B (Sukebei HEYZO dedupe + official cover/stills backfill + 404 fallback + numbered slots) ---
    page3 = ctx.new_page()
    page3.on("pageerror", lambda e: (print("PAGEERR3:", e, flush=True), errors.append(str(e))))
    heyzo_rows = "".join([
        make_row(5300001, "[MP4/720p] HEYZO-4016 Reencode", size="600 MiB", seeds=10),
        make_row(5300002, "HEYZO-4016 1080p FHD Full Version", size="3.8 GiB", seeds=40),
        make_row(5300003, "HEYZO 4016 SD Version", size="900 MiB", seeds=15),
    ])
    page3.route("https://img.example.com/**", lambda r: r.fulfill(status=200, content_type="image/svg+xml", body=IMG_SVG))
    page3.route("https://img.pixhost.to/**", lambda r: r.fulfill(status=200, content_type="image/svg+xml", body=IMG_SVG))
    page3.route("https://www.heyzo.com/**", lambda r: r.fulfill(status=200, content_type="image/svg+xml", body=IMG_SVG))
    def route_p3(r):
        if "/view/5300002" in r.request.url:
            r.fulfill(status=200, content_type="text/html; charset=utf-8",
                      body='<html><body><div id="torrent-description">No images here</div></body></html>')
        else:
            r.fulfill(status=200, content_type="text/html; charset=utf-8", body=make_sukebei_html(heyzo_rows))
    page3.route("https://sukebei.nyaa.si/**", route_p3)
    page3.goto("https://sukebei.nyaa.si/?f=0&c=0_0&q=HEYZO&s=id&o=desc")
    page3.evaluate(gm_setup("'gxt-list-preview-v2':1,'gxt-list-preview':true"))
    page3.evaluate(r"""() => {
      window.__jvsLookups = [];
      window.__heyzoHeads = [];
      window.__gmHandler = o => {
        const u = String(o.url || '');
        if (/\/view\/5300002/.test(u)) {
          const html = '<html><body><div id="torrent-description">No images here</div></body></html>';
          setTimeout(() => o.onload({ status: 200, responseText: html, finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/heyzo\.com\/contents\/3000\/4016\//i.test(u)) {
          window.__heyzoHeads.push(u);
          setTimeout(() => o.onload({ status: 200, responseText: '', finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/heyzo\.com\/contents\/3000\/3001\/gallery\//i.test(u)) {
          window.__heyzoHeads.push(u);
          setTimeout(() => o.onload({ status: 404, responseText: '', finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/heyzo\.com\/contents\/3000\/3001\/images\/player_thumbnail\.jpg/i.test(u)) {
          window.__heyzoHeads.push(u);
          setTimeout(() => o.onload({ status: 200, responseText: '', finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/javstore\.net\/search/i.test(u)) {
          window.__jvsLookups.push(u);
          const is3001 = /3001/.test(u);
          const html = is3001
            ? '<html><body><main><div class="grid"><a href="https://javstore.net/3001-heyzo-3001-pn.html"><h3>HEYZO-3001 Demo</h3></a></div></main></body></html>'
            : '<html><body><main><div class="grid"><a href="https://javstore.net/4016-heyzo-4016-pn.html"><h3>HEYZO-4016 Demo</h3></a></div></main></body></html>';
          setTimeout(() => o.onload({ status: 200, responseText: html, finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/javstore\.net\/4016-heyzo-4016-pn\.html/i.test(u)) {
          window.__jvsLookups.push(u);
          const html = '<html><body><article><h1>HEYZO-4016 Demo</h1>' +
            '<a href="https://img.pixhost.to/images/1/heyzo-4016-collage.jpg" title="contact sheet">contact sheet</a>' +
            '</article></body></html>';
          setTimeout(() => o.onload({ status: 200, responseText: html, finalUrl: u }), 5);
          return { abort() {} };
        }
        if (/javstore\.net\/3001-heyzo-3001-pn\.html/i.test(u)) {
          window.__jvsLookups.push(u);
          const html = '<html><body><article><h1>HEYZO-3001 Demo</h1>' +
            '<img src="https://img.example.com/heyzo-3001-still1.jpg" width="800" height="450">' +
            '<a href="https://img.pixhost.to/images/1/heyzo-3001-collage.jpg" title="contact sheet">contact sheet</a>' +
            '</article></body></html>';
          setTimeout(() => o.onload({ status: 200, responseText: html, finalUrl: u }), 5);
          return { abort() {} };
        }
        setTimeout(() => o.onerror({}), 5);
        return { abort() {} };
      };
    }""")
    page3.add_script_tag(content=code)
    page3.wait_for_function("window.__jvsLookups && window.__jvsLookups.length >= 2 && window.__heyzoHeads && window.__heyzoHeads.length >= 7", timeout=15000)
    page3.wait_for_function('!!document.querySelector(\'[data-gxt200-preview-controls][data-jvs2017-numbers="1"]\')', timeout=15000)
    fix3b = page3.evaluate(r"""async () => {
      const trs = [...document.querySelectorAll('table.torrent-list tbody > tr')];
      const hidden = trs.filter(tr => tr.getAttribute('data-gxt-fc2-dedup-hidden') === '1').length;
      const dups = trs.filter(tr => tr.getAttribute('data-gxt-fc2-dedup-dup') === '1').length;
      const kept = trs.filter(tr => tr.getAttribute('data-gxt-fc2-dedup-keep') === 'HEYZO-4016').map(tr => { const a = tr.querySelector('a[data-gxt-href*="/view/"],a[href*="/view/"]'); return a?.getAttribute('data-gxt-href') || a?.getAttribute('href') || null; });
      const banner = document.getElementById('gxt2054-dedupe')?.textContent || '';
      const bar = document.querySelector('[data-gxt200-preview-controls][data-jvs2017-numbers="1"]');
      const nums = bar ? [...bar.querySelectorAll('[data-jvs2017-number]')].map(b => b.dataset.jvs2017Number) : [];
      const slots = (bar?.images222 || []).map(x => x.src);

      // Also verify HEYZO-3001 where official gallery/001..006 return 404 -> graceful fallback to JAVStore stills + collage
      const fb3001 = await t.jvs2017Resolve({
        code: 'HEYZO-3001', title: 'HEYZO 3001 Fallback Test',
        url: 'https://sukebei.nyaa.si/view/5300999', source: 'sukebei', region: 'jp',
        hasSheet238: false, missingStills224: 2, stillKeys225: []
      });

      const heySpec = t.knownOfficialStillsSpec({ code: 'HEYZO-4017', title: 'HEYZO 4017' });
      const heyMismatch = t.knownOfficialStillsMismatch2036(
        { code: '121126-001', title: 'Caribbeancom 121126-001', jvsStudio: 'caribbeancom' },
        { src: 'https://www.heyzo.com/contents/3000/4016/gallery/001.jpg' }
      );

      return {
        hidden, dups, kept, banner,
        isHeyzoDetected: t.isSukebeiFc2Item({ source: 'sukebei', url: 'https://sukebei.nyaa.si/view/5300002', title: 'HEYZO-4016 1080p' }),
        jvsLookups: window.__jvsLookups,
        heyzoHeadsCount: window.__heyzoHeads.length,
        nums, slots,
        heySpecCover: heySpec?.coverUrl || '',
        heySpecDirectCount: heySpec?.direct?.length || 0,
        heyMismatch,
        fb3001Cover: fb3001?.cover || '',
        fb3001Collage: fb3001?.collage || '',
        fb3001Stills: (fb3001?.originals || []).map(x => x.src)
      };
    }""")
    print("FIX3B:", fix3b, flush=True)
    assert fix3b["hidden"] == 2 and fix3b["dups"] == 2, fix3b
    assert fix3b["kept"] == ["/view/5300002"], fix3b
    assert "去重 · 本页隐藏 2 条" in fix3b["banner"], fix3b
    assert fix3b["isHeyzoDetected"] is True, fix3b
    assert fix3b["heySpecCover"] == "https://www.heyzo.com/contents/3000/4017/images/player_thumbnail.jpg", fix3b
    assert fix3b["heySpecDirectCount"] == 6, fix3b
    assert fix3b["heyMismatch"] is True, fix3b
    assert fix3b["slots"][0] == "https://www.heyzo.com/contents/3000/4016/images/player_thumbnail.jpg", fix3b
    assert any("heyzo.com/contents/3000/4016/gallery/001.jpg" in s for s in fix3b["slots"][1:-1]), fix3b
    assert fix3b["slots"][-1] == "https://img.pixhost.to/images/1/heyzo-4016-collage.jpg", fix3b
    assert fix3b["fb3001Stills"] == ["https://img.example.com/heyzo-3001-still1.jpg"], fix3b
    assert fix3b["fb3001Collage"] == "https://img.pixhost.to/images/1/heyzo-3001-collage.jpg", fix3b
    assert len(fix3b["nums"]) == 8 and fix3b["nums"][0] == "1", fix3b
    ok("Fix 3B verified: Sukebei HEYZO dedupe + official cover/stills + 404 fallback + 8 numbered slots")

    assert not errors, errors
    browser.close()
print("ALL 2.0.59-grok CHECKS PASSED")
