"""2.0.60-grok: Comprehensive 7-item real-DOM & geometry regression (390px mobile Playwright)."""
import os, re, base64
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT_PATH = os.path.join(ROOT, "watch-monitor.user.js")
raw = open(SCRIPT_PATH, "r", encoding="utf-8").read()

assert "// @name         1337x & JAVDB 本地新种监控导航" in raw
assert re.search(r"// @version\s+2\.0\.62-grok\n", raw), "@version must be 2.0.62-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.62-grok/watch-monitor.user.js" in raw
assert "// @connect      blogjav.net" not in raw, "@connect blogjav.net must be removed"

cut = raw.rindex("})();")
exposed = raw[:cut] + """  try { window.__t2060 = {
    FC2_BACKUP_URL,
    gxt2027Paint,
    gxt200PreviewControls,
    gxt2053SukebeiFc2Dedupe,
    gxt2060IsSukebeiFc2Query,
    gxt2060ValidFc2RowTitle,
    gxt2060UnifiedBack,
    gxt233NativeBack,
    gxt2060DeadOrigin,
    gxt2060BackfillDone,
    drawPreview,
    sukebeiPreviewDetail,
    sukebeiFc2Backfill,
    jvs2017Resolve,
    jvs2018BlogjavCollage,
    delayedSearch246,
    placeTitleModeButton,
    syncPicButton,
    init1337Previews: typeof init1337Previews === "function" ? init1337Previews : null,
    gxt201PreviewData: typeof gxt201PreviewData === "function" ? gxt201PreviewData : null,
  }; } catch (e) { window.__t2060Err = String(e); console.error("t2060Err:", e); }
""" + raw[cut:]

# Real 640x360 PNG image encoded as data URI (using SVG->PNG or valid minimal 640x360 SVG data URI / real PNG)
GOOD_SVG = (
    "data:image/svg+xml;base64,"
    + base64.b64encode(
        b'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">'
        b'<rect width="640" height="360" fill="#14944f"/>'
        b'<text x="40" y="180" fill="#fff" font-size="36">OK 640x360</text>'
        b"</svg>"
    ).decode()
)
GOOD_SVG_2 = (
    "data:image/svg+xml;base64,"
    + base64.b64encode(
        b'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">'
        b'<rect width="800" height="450" fill="#0f766e"/>'
        b'<text x="40" y="220" fill="#fff" font-size="36">SLOT 5</text>'
        b"</svg>"
    ).decode()
)

GM_SHIM = """
(() => {
  const store = {};
  window.__gmRequests = [];
  window.__detailInFlight = 0;
  window.__maxDetailInFlight = 0;
  window.GM_getValue = (k, d) => (k in store ? store[k] : d);
  window.GM_setValue = (k, v) => { store[k] = v; };
  window.GM_deleteValue = (k) => { delete store[k]; };
  window.GM_listValues = () => Object.keys(store);
  window.unsafeWindow = window;
  window.GM_setClipboard = () => {};
  window.GM_registerMenuCommand = () => 0;
  window.GM_addStyle = (css) => {
    const s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
    return s;
  };
  window.GM_openInTab = () => ({ close() {} });
  window.GM_info = { script: { version: '2.0.60-grok' } };
  window.GM_xmlhttpRequest = (opts) => {
    const url = String(opts.url || '');
    window.__gmRequests.push(url);
    if (window.__mockGmHandler) {
      const handled = window.__mockGmHandler(opts, url);
      if (handled) return handled;
    }
    setTimeout(() => opts.onload && opts.onload({ status: 404, finalUrl: url, responseText: '', responseHeaders: '' }), 5);
    return { abort() {} };
  };
})();
"""

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"),
        headless=True,
        args=["--no-sandbox", "--disable-gpu"],
    )
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)

    # =========================================================================
    # PAGE 1: Sukebei FC2 list — Fixes 1, 2, 3, 4, 5, 6
    # =========================================================================
    page = ctx.new_page()
    page.on("pageerror", lambda e: print("PAGEERR:", e, flush=True))

    SUKEBEI_HTML = """<!doctype html><html><head><meta charset="utf-8"><title>fc2 :: Sukebei</title></head><body>
    <table class="torrent-list"><tbody>
      <tr class="default">
        <td>cat</td>
        <td colspan="2"><a href="/view/9001" title="+++ FC2-PPV-5033245 Real Video">+++ FC2-PPV-5033245 Real Video</a></td>
        <td><a href="magnet:?xt=urn:btih:1111111111111111111111111111111111111111">m</a></td>
        <td data-timestamp="1767225600">2027-01-01</td><td>2.1 GiB</td><td>50</td>
      </tr>
      <tr class="default">
        <td>cat</td>
        <td colspan="2"><a href="/view/9002" title="FC2 5022547 Valid Without PPV">FC2 5022547 Valid Without PPV</a></td>
        <td><a href="magnet:?xt=urn:btih:2222222222222222222222222222222222222222">m</a></td>
        <td data-timestamp="1767225600">2027-01-01</td><td>1.8 GiB</td><td>30</td>
      </tr>
      <tr class="default">
        <td>cat</td>
        <td colspan="2"><a href="/view/9003" title="570-fc2ppv-spam-pack">570-fc2ppv-spam-pack</a></td>
        <td><a href="magnet:?xt=urn:btih:3333333333333333333333333333333333333333">m</a></td>
        <td data-timestamp="1767225600">2027-01-01</td><td>500 MiB</td><td>5</td>
      </tr>
      <tr class="default">
        <td>cat</td>
        <td colspan="2"><a href="/view/9004" title="Random Uncensored Crack Pack fc2 bonus">Random Uncensored Crack Pack fc2 bonus</a></td>
        <td><a href="magnet:?xt=urn:btih:4444444444444444444444444444444444444444">m</a></td>
        <td data-timestamp="1767225600">2027-01-01</td><td>900 MiB</td><td>8</td>
      </tr>
      <tr class="default">
        <td>cat</td>
        <td colspan="2"><a href="/view/9005" title="HEYZO-4002 Test Dead Origin">HEYZO-4002 Test Dead Origin</a></td>
        <td><a href="magnet:?xt=urn:btih:5555555555555555555555555555555555555555">m</a></td>
        <td data-timestamp="1767225600">2027-01-01</td><td>1.9 GiB</td><td>40</td>
      </tr>
    </tbody></table></body></html>"""

    page.route("https://sukebei.nyaa.si/**", lambda route: route.fulfill(status=200, content_type="text/html", body=SUKEBEI_HTML))
    page.route("https://anime-jav.vip/**", lambda route: route.fulfill(status=404, body=""))
    page.route("https://dead.example.invalid/**", lambda route: route.fulfill(status=404, body=""))
    page.route("https://www.heyzo.com/**", lambda route: route.fulfill(
        status=200,
        content_type="image/svg+xml",
        body='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#2563eb"/></svg>'
    ))
    page.route("https://good.example.invalid/**", lambda route: route.fulfill(
        status=200,
        content_type="image/svg+xml",
        body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="#14944f"/></svg>'
    ))

    page.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=2_2&s=id&o=desc", wait_until="domcontentloaded")
    page.add_script_tag(content=GM_SHIM)
    page.add_script_tag(content=exposed)
    page.wait_for_timeout(400)

    # --- Fix 6: FC2_BACKUP_URL + Sukebei q=fc2 noise filter ---
    f6 = page.evaluate("""() => {
      window.__t2060.gxt2053SukebeiFc2Dedupe();
      const rows = [...document.querySelectorAll('table.torrent-list tbody > tr')];
      return {
        backupUrl: window.__t2060.FC2_BACKUP_URL,
        isFc2Query: window.__t2060.gxt2060IsSukebeiFc2Query(),
        rows: rows.map(tr => ({
          href: (tr.querySelector('a[href*="/view/"],a[data-gxt-href*="/view/"]')?.getAttribute('data-gxt-href') || tr.querySelector('a[href*="/view/"]')?.getAttribute('href') || ''),
          noiseHidden: tr.getAttribute('data-gxt-fc2-noise-hidden'),
          display: getComputedStyle(tr).display,
        }))
      };
    }""")
    assert f6["backupUrl"] == "https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0", f6
    assert f6["isFc2Query"] is True, f6
    by_href = {r["href"]: r for r in f6["rows"]}
    assert by_href["/view/9001"]["noiseHidden"] is None and by_href["/view/9001"]["display"] != "none", by_href
    assert by_href["/view/9002"]["noiseHidden"] is None and by_href["/view/9002"]["display"] != "none", by_href
    assert by_href["/view/9003"]["noiseHidden"] == "1" and by_href["/view/9003"]["display"] == "none", by_href
    assert by_href["/view/9004"]["noiseHidden"] == "1" and by_href["/view/9004"]["display"] == "none", by_href
    ok("Fix 6: FC2_BACKUP_URL uses c=0_0 and q=fc2 hides non-FC2 junk rows while keeping valid FC2 rows")

    # --- Fix 5: Bottom floating bar middle button is 返回, no separate floating #gxt233-back ---
    f5 = page.evaluate("""() => {
      window.__t2060.gxt233NativeBack();
      window.__t2060.placeTitleModeButton();
      const dock = document.getElementById('gxt-dock');
      const btns = [...dock.querySelectorAll('button')].filter(b => !b.hidden && getComputedStyle(b).display !== 'none');
      const floatingBack = document.getElementById('gxt233-back');
      return {
        floatingExists: !!floatingBack,
        labels: btns.map(b => b.textContent.trim()),
        ids: btns.map(b => b.id),
      };
    }""")
    assert f5["floatingExists"] is False, f5
    assert len(f5["labels"]) == 3, f5
    assert f5["labels"][1] == "返回" and f5["labels"][2] == "导航", f5
    assert "单图" not in f5["labels"], f5
    # Click middle 返回 button and verify it triggers unified back (opens nav panel when no previous route)
    page.locator("#gxt-1337-mode").click()
    page.wait_for_timeout(150)
    panel_opened = page.evaluate("() => document.getElementById('gxt-root')?.style.display === 'flex'")
    assert panel_opened is True, "Clicking middle 返回 button should invoke unified back -> openNavPanel()"
    page.evaluate("() => { const r = document.getElementById('gxt-root'); if (r) r.style.display = 'none'; }")
    ok(f"Fix 5: #gxt-dock has 3 buttons {f5['labels']}, no floating #gxt233-back, 返回 click works")

    # --- Fix 1: Eliminate "Buttons Visible, Image Hidden" Deadlock + slot switch [1] -> [5] ---
    f1 = page.evaluate(r"""async ([good1, good2]) => {
      document.documentElement.classList.add('gxt-pics-all');
      const tr = document.querySelector('table.torrent-list tbody tr');
      const cell = tr.querySelector('td:nth-child(2)');
      const gallery = document.createElement('div');
      gallery.className = 'gxt-preview-gallery';
      gallery.setAttribute('data-gxt-inline-preview', '9001');
      gallery.dataset.gxtLoadState = 'failed';
      const openBtn = document.createElement('button');
      openBtn.className = 'gxt-preview-open';
      const img = document.createElement('img');
      img.className = 'gxt-row-pic';
      img.hidden = true;
      img.style.setProperty('display', 'none', 'important');
      openBtn.appendChild(img);
      gallery.appendChild(openBtn);
      cell.appendChild(gallery);

      const imgs = [
        { src: 'https://good.example.invalid/s1.jpg', type: 'cover', fallback2012: true, source: 'javstore' },
        { src: 'https://good.example.invalid/s2.jpg', type: 'sample', fallback2012: true, source: 'javstore' },
        { src: 'https://good.example.invalid/s3.jpg', type: 'sample', fallback2012: true, source: 'javstore' },
        { src: 'https://good.example.invalid/s4.jpg', type: 'sample', fallback2012: true, source: 'javstore' },
        { src: 'https://good.example.invalid/s5.jpg', type: 'full', fallback2012: true, source: 'javstore', fourthLock224: true },
      ];
      const item = { row: tr, cell, id: '9001', key: 'sukebei:9001', scope: 'sukebei', url: 'https://sukebei.nyaa.si/view/9001', title: tr.querySelector('a') };
      window.__t2060.gxt200PreviewControls(item, imgs, gallery, img, null, 'r1', 0, false, true);
      const bar = gallery.querySelector('[data-gxt200-preview-controls]');

      // Step A: simulate earlier failure locking img.hidden = true
      img.hidden = true;
      img.style.setProperty('display', 'none', 'important');
      gallery.dataset.gxtLoadState = 'failed';

      // Step B: now a valid image finishes loading
      await new Promise(resolve => {
        img.onload = resolve;
        img.src = 'https://good.example.invalid/s1.jpg';
      });
      window.__t2060.gxt2027Paint(bar);

      const r1 = img.getBoundingClientRect();
      const step1 = {
        hidden: img.hidden,
        display: getComputedStyle(img).display,
        width: Math.round(r1.width),
        height: Math.round(r1.height),
        noImage: gallery.dataset.gxtNoImage || '',
        compact: bar.dataset.gxtCompactEmpty || '',
        loadState: gallery.dataset.gxtLoadState || '',
      };

      // Step C: switch to slot 5 and verify still visible with real geometry
      const slot5Btn = [...bar.querySelectorAll('button')].filter(b => /^\d+$/.test((b.textContent || '').trim())).at(-1);
      slot5Btn.click();
      await new Promise(r => setTimeout(r, 250));
      const r5 = img.getBoundingClientRect();
      const step5 = {
        hidden: img.hidden,
        display: getComputedStyle(img).display,
        width: Math.round(r5.width),
        height: Math.round(r5.height),
      };
      return { step1, step5 };
    }""", [GOOD_SVG, GOOD_SVG_2])
    assert f1["step1"]["hidden"] is False and f1["step1"]["display"] != "none", f1
    assert f1["step1"]["width"] > 200 and f1["step1"]["height"] > 40, f1
    assert f1["step1"]["noImage"] == "" and f1["step1"]["compact"] == "", f1
    assert f1["step5"]["hidden"] is False and f1["step5"]["display"] != "none", f1
    assert f1["step5"]["width"] > 200 and f1["step5"]["height"] > 40, f1
    ok(f"Fix 1: img.hidden deadlock broken & real rendered geometry verified ({f1['step1']['width']}x{f1['step1']['height']} -> slot 5 {f1['step5']['width']}x{f1['step5']['height']})")

    # --- Fix 2: Truly empty/dead-candidate card collapses to compact single-line strip ---
    f2 = page.evaluate("""async () => {
      const tr = document.querySelectorAll('table.torrent-list tbody tr')[1];
      const cell = tr.querySelector('td:nth-child(2)');
      const gallery = document.createElement('div');
      gallery.className = 'gxt-preview-gallery';
      gallery.setAttribute('data-gxt-inline-preview', '9002');
      const lbl = document.createElement('div');
      lbl.className = 'gxt-preview-label';
      lbl.textContent = '全片预览 · 点击查看原图';
      const openBtn = document.createElement('button');
      openBtn.className = 'gxt-preview-open';
      const img = document.createElement('img');
      img.className = 'gxt-row-pic';
      openBtn.appendChild(img);
      gallery.append(lbl, openBtn);
      cell.appendChild(gallery);

      const deadImgs = [
        { src: 'https://dead.example.invalid/a.jpg', type: 'cover' },
        { src: 'https://dead.example.invalid/b.jpg', type: 'full' },
      ];
      const item = { row: tr, cell, id: '9002', key: 'sukebei:9002', scope: 'sukebei', url: 'https://sukebei.nyaa.si/view/9002', title: tr.querySelector('a') };
      window.__t2060.gxt200PreviewControls(item, deadImgs, gallery, img, null, 'r1', -1, true);
      const bar = gallery.querySelector('[data-gxt200-preview-controls]');
      // Force dead img load completion (naturalWidth === 0)
      await new Promise(resolve => {
        img.onerror = resolve;
        img.src = 'https://dead.example.invalid/a.jpg';
      });
      window.__t2060.gxt2027Paint(bar);
      return {
        noImage: gallery.dataset.gxtNoImage || '',
        compact: bar.dataset.gxtCompactEmpty || '',
        imgHidden: img.hidden,
        openDisplay: getComputedStyle(openBtn).display,
        lblDisplay: getComputedStyle(lbl).display,
        galleryHeight: Math.round(gallery.getBoundingClientRect().height),
      };
    }""")
    assert f2["noImage"] == "1" and f2["compact"] == "1" and f2["imgHidden"] is True, f2
    assert f2["openDisplay"] == "none" and f2["lblDisplay"] == "none", f2
    assert f2["galleryHeight"] < 120, f2
    ok(f"Fix 2: dead-candidate card collapses cleanly to compact strip (height={f2['galleryHeight']}px)")

    # --- Fix 3 & Fix 4: Dead origin HEYZO-4002 fails once -> triggers backfill cleanly, ZERO blogjav.net requests, no false 搜索异常 ---
    origin_hits = []
    def track_origin(route):
        origin_hits.append(route.request.url)
        route.fulfill(status=404, body="")
    page.unroute("https://anime-jav.vip/**")
    page.route("https://anime-jav.vip/**", track_origin)

    f34 = page.evaluate(r"""async () => {
      window.__gmRequests = [];
      // Mock JAVStore returning empty so official HEYZO stills supply images, and verify ZERO blogjav.net requests
      window.__mockGmHandler = (opts, url) => {
        if (url.includes('javstore.net')) {
          setTimeout(() => opts.onload && opts.onload({ status: 200, finalUrl: url, responseText: '<html><body></body></html>', responseHeaders: '' }), 10);
          return { abort() {} };
        }
        if (url.includes('heyzo.com')) {
          setTimeout(() => opts.onload && opts.onload({ status: 200, finalUrl: url, responseText: '', responseHeaders: 'content-type: image/jpeg\r\ncontent-length: 65000\r\n' }), 10);
          return { abort() {} };
        }
        return null;
      };
      const tr = document.querySelectorAll('table.torrent-list tbody tr')[4]; // HEYZO-4002
      tr.removeAttribute('data-gxt-fc2-noise-hidden');
      const cell = tr.querySelector('td:nth-child(2)');
      const item = window.__t2060.sukebeiPreviewDetail(tr);
      const deadOrigin = [{ src: 'https://anime-jav.vip/dead-4002.jpg', type: 'cover', link: item.url }];

      const out = await window.__t2060.drawPreview(item, deadOrigin, undefined, null);
      // Wait for queued backfill to run and render official HEYZO cover/stills
      for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 100));
        const img = cell.querySelector('[data-gxt-inline-preview] img');
        if (img && !img.hidden && img.complete && img.naturalWidth > 16) break;
      }
      const img = cell.querySelector('[data-gxt-inline-preview] img');
      const note = cell.querySelector('[data-gxt2027-note]')?.textContent || '';
      const r = img ? img.getBoundingClientRect() : { width: 0, height: 0 };
      const blogReqs = window.__gmRequests.filter(u => u.includes('blogjav.net'));
      const blogDirect = await window.__t2060.jvs2018BlogjavCollage('HEYZO-4002');
      return {
        initialOut: out,
        deadRecorded: window.__t2060.gxt2060DeadOrigin.get(item.key)?.has('https://anime-jav.vip/dead-4002.jpg') || false,
        imgSrc: img?.src || '',
        imgHidden: img?.hidden,
        width: Math.round(r.width),
        height: Math.round(r.height),
        note,
        blogReqs,
        blogDirect,
      };
    }""")
    assert f34["initialOut"] == "failed" and f34["deadRecorded"] is True, f34
    assert "heyzo.com" in f34["imgSrc"] and f34["imgHidden"] is False, f34
    assert f34["width"] > 200 and f34["height"] > 40, f34
    assert f34["blogReqs"] == [] and f34["blogDirect"] is None, f34
    assert "搜索异常" not in f34["note"] and "Blogjav" not in f34["note"], f34
    # Dead origin URL should have been attempted only once (direct + maybe proxy), NEVER looped 3+ times
    assert len(origin_hits) <= 2, f"Dead origin retried too many times: {origin_hits}"
    ok(f"Fix 3 & 4: HEYZO-4002 dead origin failed once ({len(origin_hits)} hit) -> backfilled official image ({f34['width']}x{f34['height']}), 0 blogjav.net requests, note='{f34['note']}'")

    # =========================================================================
    # PAGE 2: 1337x list — Fix 7 (breathing 正在抓图… + 排队抓图中… + safe pipelining)
    # =========================================================================
    p1337 = ctx.new_page()
    p1337.on("pageerror", lambda e: print("PAGEERR1337:", e, flush=True))
    HTML_1337 = """<!doctype html><html><head><meta charset="utf-8"><title>1337x</title></head><body>
    <table class="table-list"><tbody>
      <tr><td class="coll-1 name"><a href="/torrent/101/Alpha-Movie/">Alpha Movie 2027 1080p</a></td></tr>
      <tr><td class="coll-1 name"><a href="/torrent/102/Beta-Movie/">Beta Movie 2027 1080p</a></td></tr>
      <tr><td class="coll-1 name"><a href="/torrent/103/Gamma-Movie/">Gamma Movie 2027 1080p</a></td></tr>
    </tbody></table></body></html>"""

    p1337.route("https://1337x.to/**", lambda route: route.fulfill(status=200, content_type="text/html", body=HTML_1337))
    p1337.route("https://img.example.invalid/**", lambda route: route.fulfill(
        status=200,
        content_type="image/svg+xml",
        body='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#14944f"/></svg>'
    ))

    p1337.goto("https://1337x.to/sort-search/test/time/desc/1/", wait_until="domcontentloaded")
    p1337.add_script_tag(content=GM_SHIM)
    p1337.add_script_tag(content=exposed)
    p1337.wait_for_timeout(300)

    f7 = p1337.evaluate(r"""async () => {
      let activeDetail = 0, maxDetail = 0;
      const detailUrls = [];
      let releaseFirst;
      const firstStarted = new Promise(r => { releaseFirst = r; });
      const origFetch = window.fetch.bind(window);
      window.fetch = async (input, init) => {
        const url = String(typeof input === 'string' ? input : input?.url || '');
        if (url.includes('/torrent/')) {
          activeDetail++;
          if (activeDetail > maxDetail) maxDetail = activeDetail;
          detailUrls.push(url);
          if (url.includes('/101/')) releaseFirst();
          const delay = url.includes('/101/') ? 350 : 60;
          await new Promise(r => setTimeout(r, delay));
          activeDetail--;
          const id = url.match(/\/torrent\/(\d+)\//)?.[1] || '101';
          const html = '<!doctype html><html><head><title>Torrent ' + id + ' | 1337x</title></head><body><div class="box-info torrent-detail-page"><div class="box-info-heading"><h1>Movie ' + id + ' 2027 1080p</h1></div><div id="description"><p>Full preview gallery for movie ' + id + ' with high resolution screenshot:</p><a href="https://img.example.invalid/pic-' + id + '.jpg"><img src="https://img.example.invalid/pic-' + id + '.jpg"></a></div></div></body></html>';
          const resp = new Response(html, { status: 200, headers: { 'content-type': 'text/html' } }); Object.defineProperty(resp, 'url', { value: url }); return resp;
        }
        return origFetch(input, init);
      };

      window.__mockGmHandler = (opts, url) => {
        if (url.includes('/torrent/')) {
          activeDetail++;
          if (activeDetail > maxDetail) maxDetail = activeDetail;
          detailUrls.push(url);
          if (url.includes('/101/')) releaseFirst();
          const delay = url.includes('/101/') ? 350 : 60;
          setTimeout(() => {
            activeDetail--;
            const id = url.match(/\/torrent\/(\d+)\//)?.[1] || '101';
            opts.onload && opts.onload({
              status: 200,
              finalUrl: url,
              responseText: '<!doctype html><html><head><title>Torrent ' + id + ' | 1337x</title></head><body><div class="box-info torrent-detail-page"><div class="box-info-heading"><h1>Movie ' + id + ' 2027 1080p</h1></div><div id="description"><p>Full preview gallery for movie ' + id + ' with high resolution screenshot:</p><a href="https://img.example.invalid/pic-' + id + '.jpg"><img src="https://img.example.invalid/pic-' + id + '.jpg"></a></div></div></body></html>',
              responseHeaders: ''
            });
          }, delay);
          return { abort() {} };
        }
        return null;
      };
      // Click 显示图 button to enter 显示图 mode and start 1337x previews
      const toggleBtn = document.getElementById('gxt-title-mode');
      if (toggleBtn && toggleBtn.textContent.trim() === '显示图') toggleBtn.click();
      else window.__t2060.init1337Previews();

      await firstStarted;
      await new Promise(r => setTimeout(r, 40));

      const rows = [...document.querySelectorAll('table.table-list tbody tr')];
      const snap = rows.map(tr => {
        const el = tr.querySelector('[data-gxt-sukebei-pending]');
        return {
          text: el?.textContent || '',
          active: el?.getAttribute('data-gxt-queue-active') || '',
          anim: el ? getComputedStyle(el).animationName : '',
        };
      });

      // Wait for all 3 rows to finish
      for (let i = 0; i < 60; i++) {
        await new Promise(r => setTimeout(r, 100));
        const done = document.querySelectorAll('table.table-list tbody tr [data-gxt-inline-preview] img').length;
        if (done >= 3) break;
      }
      const pendingLeft = document.querySelectorAll('[data-gxt-sukebei-pending]').length;
      return { snap, maxDetail, detailCount: detailUrls.length, detailUrls, pendingLeft, imgs: document.querySelectorAll('table.table-list tbody tr [data-gxt-inline-preview] img').length, barStatus: document.querySelector('.gxt-preview-toolbar span')?.textContent || '' };
    }""")
    assert f7["snap"][0]["text"] == "正在抓图…" and f7["snap"][0]["active"] == "1" and f7["snap"][0]["anim"] == "gxtBreath", f7
    assert f7["snap"][1]["text"] == "排队抓图中…" and f7["snap"][1]["active"] == "", f7
    assert f7["snap"][2]["text"] == "排队抓图中…" and f7["snap"][2]["active"] == "", f7
    assert f7["maxDetail"] == 1 and f7["detailCount"] == 3 and f7["pendingLeft"] == 0, f7
    ok(f"Fix 7: 1337x shows breathing '正在抓图…' (anim={f7['snap'][0]['anim']}) + '排队抓图中…', safe pipelining maxDetailInFlight={f7['maxDetail']}, pendingLeft={f7['pendingLeft']}")

    browser.close()

print("ALL 2.0.62-grok CHECKS PASSED")
