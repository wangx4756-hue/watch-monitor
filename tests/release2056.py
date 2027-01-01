"""2.0.57-grok: 7-item cross-site UX & polish verification (mobile 390px)."""
import pathlib, re
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path("/workspace/watch-monitor-2048")
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw, "@name must remain exact"
assert re.search(r"// @version\s+2\.0\.57-grok\n", raw), "@version must be 2.0.57-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.57-grok/watch-monitor.user.js" in raw

code = re.sub(r"^\s*//\s*==UserScript==[\s\S]*?//\s*==/UserScript==", "", raw)
code = code.replace(
    "install115Clicks();",
    "window.__t2056={paintAvsoxPlainRows,gxt200PreviewControls,gxt2027Paint,gxt242Badge,gxt228Order};install115Clicks();",
    1,
)

BLUE = "rgb(54, 136, 232)"
AMBER = "rgb(180, 83, 9)"
PURPLE = "rgb(168, 85, 217)"
GREEN = "rgb(46, 173, 87)"
RED = "rgb(229, 57, 53)"
INK = "rgb(23, 32, 51)"
DETAIL_BG = "rgb(228, 248, 239)"
DETAIL_FG = "rgb(20, 83, 45)"
DETAIL_BD = "rgb(154, 217, 189)"

SUKEBEI_HTML = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=480px"></head><body>
<table class="torrent-list"><tbody>
<tr class="default"><td>cat</td><td colspan="2"><a href="/view/1001">+++ FC2-PPV-4894083 サンプル タイトル</a></td><td><a href="magnet:?xt=urn:btih:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa">m</a></td><td>4.2 GiB</td><td>2026-12-31 10:00</td><td>20</td></tr>
<tr class="default"><td>cat</td><td colspan="2"><a href="/view/1002">FC2-PPV-4894083 720p duplicate</a></td><td><a href="magnet:?xt=urn:btih:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb">m</a></td><td>1.1 GiB</td><td>2026-12-31 09:00</td><td>5</td></tr>
<tr class="default"><td>cat</td><td colspan="2"><a href="/view/1003">SSIS-123 日本語タイトル</a></td><td><a href="magnet:?xt=urn:btih:cccccccccccccccccccccccccccccccccccccccc">m</a></td><td>3.0 GiB</td><td>2026-12-31 08:00</td><td>12</td></tr>
</tbody></table></body></html>"""

AVSOX_HTML = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div class="movie-list"></div></body></html>"""

EN_HTML = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>
<table class="table-list"><tbody>
<tr><td class="coll-1 name"><a href="/sub/1/">c</a><a href="/torrent/7001/sexmex-azul/">SexMex 26 12 23 Azul Morales XXX 2160p</a></td><td class="seeds">18</td><td class="size">3.2 GB</td></tr>
<tr><td class="coll-1 name"><a href="/sub/1/">c</a><a href="/torrent/7002/amateurallure-reyna/">AmateurAllure 26 12 27 Reyna Belle XXX 1080p</a></td><td class="seeds">9</td><td class="size">1.8 GB</td></tr>
</tbody></table></body></html>"""

EN_DETAIL_BROKEN = """<!doctype html><html><body>
<a href="magnet:?xt=urn:btih:dddddddddddddddddddddddddddddddddddddddd">Magnet</a>
<div id="description"><img src="https://broken.invalid/fail-full.jpg" alt="full"></div>
</body></html>"""

SETUP = """(listMode) => {
  const s = new Map();
  const state = {
    watchlist: [
      { catId: 'jp_series', region: 'jp', name: 'FC2', sourcePageUrls: { sukebei: 'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc' } },
      { catId: 'en_series', region: 'en', name: 'SexMex' },
    ],
    scanSources: { jp: 'sukebei', en: '1337' },
    items: {},
  };
  s.set('gxt-monitor-state-v1', state);
  s.set('gxt-list-preview', !!listMode);
  window.__gmRequests = [];
  window.GM_getValue = (k, d) => s.has(k) ? s.get(k) : d;
  window.GM_setValue = (k, v) => { s.set(k, v); };
  window.GM_deleteValue = k => s.delete(k);
  window.GM_listValues = () => [...s.keys()];
  window.GM_xmlhttpRequest = opts => {
    window.__gmRequests.push(opts.url || '');
    const u = String(opts.url || '');
    setTimeout(() => {
      if (u.includes('/torrent/7002/')) {
        opts.onload?.({ status: 200, finalUrl: u, responseText: """ + repr(EN_DETAIL_BROKEN) + """ });
      } else if (u.includes('broken.invalid')) {
        opts.onerror?.(new Error('network fail'));
      } else {
        opts.onload?.({ status: 200, finalUrl: u, responseText: '<html><body></body></html>' });
      }
    }, 30);
    return { abort() {} };
  };
  window.GM_openInTab = () => {};
  window.GM_setClipboard = () => {};
}"""

def serve(route):
    u = route.request.url
    if "sukebei.nyaa.si" in u:
        return route.fulfill(status=200, content_type="text/html; charset=utf-8", body=SUKEBEI_HTML)
    if "avsox.shop" in u:
        return route.fulfill(status=200, content_type="text/html; charset=utf-8", body=AVSOX_HTML)
    if "1337x.to" in u:
        return route.fulfill(status=200, content_type="text/html; charset=utf-8", body=EN_HTML)
    if "broken.invalid" in u:
        return route.abort("failed")
    return route.fulfill(status=404, body="")

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    errors = []

    # ==========================================================
    # 1. 1337x: Item 1 (显示列表), Item 2 (浏览来源), Item 4 (配色), Item 5 (绿色详情页), Item 6 (单行紧凑失败态), Item 7 (无含磁力)
    # ==========================================================
    pe = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pe.on("pageerror", lambda e: errors.append("1337x: " + str(e)))
    pe.route("**/*", serve)
    pe.goto("https://1337x.to/sort-search/sexmex/time/desc/1/")
    pe.evaluate(SETUP, False)
    pe.add_script_tag(content=code)
    pe.wait_for_timeout(3000)

    # Item 2: 1337x top bar has 浏览来源 with 1337x disabled/active + other EN sources
    en_browse = pe.evaluate("""() => {
      const bar = document.getElementById('gxt-227-browse');
      if (!bar) return null;
      const btns = [...bar.querySelectorAll('button')].map(b => ({ text: b.textContent, disabled: b.disabled, bg: getComputedStyle(b).backgroundColor, color: getComputedStyle(b).color }));
      const table = document.querySelector('table.table-list');
      const aboveTable = !!(table && (bar.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING));
      return { text: bar.textContent, btns, aboveTable };
    }""")
    assert en_browse and "浏览来源" in en_browse["text"] and en_browse["aboveTable"], en_browse
    b1337 = [b for b in en_browse["btns"] if b["text"] == "1337x"]
    assert b1337 and b1337[0]["disabled"], en_browse
    assert any(b["text"] == "BT4G" and not b["disabled"] for b in en_browse["btns"]), en_browse
    ok("Item 2: 1337x top bar renders 浏览来源 switcher above table")

    # Item 4: 1337x series=blue, person=purple, date=green, res=red
    en_colors = pe.evaluate("""() => {
      const a = document.querySelector('table.table-list tbody tr:nth-child(1) a[data-gxt-href*="/torrent/"], table.table-list tbody tr:nth-child(1) a[href*="/torrent/"]');
      return {
        series: getComputedStyle(a.querySelector('.gxt-title-series')).color,
        person: getComputedStyle(a.querySelector('.gxt-title-person')).color,
        date: getComputedStyle(a.querySelector('.gxt-title-date')).color,
        res: getComputedStyle(a.querySelector('.gxt-title-res')).color,
      };
    }""")
    assert en_colors == {"series": BLUE, "person": PURPLE, "date": GREEN, "res": RED}, en_colors
    ok("Item 4 (1337x): series=blue, performer=purple, date=green, res=red")

    # Item 5: 1337x 详情页 button is green
    pe.locator("table.table-list tbody tr:nth-child(1) a[data-gxt-href*='/torrent/'], table.table-list tbody tr:nth-child(1) a[href*='/torrent/']").first.click()
    pe.wait_for_timeout(800)
    en_detail = pe.evaluate("""() => {
      const b = document.querySelector('table.table-list tbody tr:nth-child(1) [data-gxt-detail]');
      if (!b) return null;
      const cs = getComputedStyle(b);
      return { text: b.textContent, bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor };
    }""")
    assert en_detail and en_detail["text"] == "详情页" and en_detail["bg"] == DETAIL_BG and en_detail["color"] == DETAIL_FG and en_detail["border"] == DETAIL_BD, en_detail
    ok("Item 5 (1337x): 详情页 button styled green")

    # Item 1: Toggle image mode on 1337x -> bottom-left button reads 显示列表 (NOT 隐藏图)
    pe.locator("#gxt-title-mode").click()
    pe.wait_for_timeout(2500)
    mode_label = pe.locator("#gxt-title-mode").text_content()
    assert mode_label == "显示列表", f"Expected 显示列表, got {mode_label}"
    ok("Item 1: 1337x expanded-image dock button reads 显示列表")

    # Item 6: Simulate failed image card on 1337x row 2 (exact screenshot scenario)
    en_fail = pe.evaluate("""() => {
      const row = document.querySelector('table.table-list tbody tr:nth-child(2)');
      const cell = row.querySelector('td.name') || row.querySelector('td');
      for (const old of cell.querySelectorAll('[data-gxt-inline-preview],[data-gxt200-preview-controls],[data-gxt2027-note]')) old.remove();
      const gallery = document.createElement('div');
      gallery.className = 'gxt-preview-gallery';
      gallery.setAttribute('data-gxt-inline-preview', '7002');
      gallery.dataset.gxtLoadState = 'failed';
      const sub = document.createElement('div'); sub.className = 'gxt-sub'; sub.textContent = '图片未能加载';
      const openBtn = document.createElement('button'); openBtn.className = 'gxt-btn'; openBtn.textContent = '打开详情';
      const img = document.createElement('img'); img.className = 'gxt-row-pic'; img.alt = '全片预览'; img.hidden = true; img.src = 'https://broken.invalid/fail-full.jpg';
      gallery.append(sub, openBtn, img);
      cell.append(gallery);
      window.__t2056.gxt200PreviewControls(
        { id: '7002', source: '1337x', scope: 'en', url: 'https://1337x.to/torrent/7002/amateurallure-reyna/', row, cell },
        [{ src: 'https://broken.invalid/fail-full.jpg', type: 'full' }],
        gallery, img, null, 1, -1, true
      );
      const bar = gallery.querySelector('[data-gxt200-preview-controls]');
      const note = gallery.querySelector('[data-gxt2027-note]');
      const retry = gallery.querySelector('[data-picture-retry]');
      const endText = gallery.querySelector('[data-picture-end]');
      const visBtns = [...bar.querySelectorAll('button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent);
      return {
        imgDisplay: getComputedStyle(img).display,
        subDisplay: getComputedStyle(sub).display,
        openBtnDisplay: getComputedStyle(openBtn).display,
        endDisplay: endText ? getComputedStyle(endText).display : 'none',
        compactAttr: bar.dataset.gxtCompactEmpty,
        visBtns,
        noteText: note ? note.textContent : '',
        noteRect: note ? note.getBoundingClientRect().toJSON() : null,
        retryRect: retry ? retry.getBoundingClientRect().toJSON() : null,
        barHeight: Math.round(bar.getBoundingClientRect().height),
        rowHeight: Math.round(row.getBoundingClientRect().height),
      };
    }""")
    assert en_fail["imgDisplay"] == "none", en_fail
    assert en_fail["subDisplay"] == "none" and en_fail["openBtnDisplay"] == "none", en_fail
    assert en_fail["compactAttr"] == "1", en_fail
    assert en_fail["visBtns"] == ["重新找图"], en_fail
    assert en_fail["noteText"] and en_fail["noteRect"] and en_fail["retryRect"], en_fail
    assert abs(en_fail["noteRect"]["top"] - en_fail["retryRect"]["top"]) <= 12, en_fail
    assert en_fail["barHeight"] <= 48, en_fail
    # Tap status pill -> expands diagnostics + calibration controls
    pe.locator("table.table-list tbody tr:nth-child(2) [data-gxt-inline-preview='7002'] [data-gxt2027-note]").click()
    pe.wait_for_timeout(300)
    en_expanded = pe.evaluate("""() => {
      const g = document.querySelector('table.table-list tbody tr:nth-child(2) [data-gxt-inline-preview]');
      const bar = g.querySelector('[data-gxt200-preview-controls]');
      const trace = g.querySelector('[data-gxt2029-trace]');
      const visBtns = [...bar.querySelectorAll('button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent);
      return { openAttr: bar.dataset.gxtCompactOpen, hasTrace: !!trace, visBtns };
    }""")
    assert en_expanded["openAttr"] == "1" and en_expanded["hasTrace"] and "校准预览图" in en_expanded["visBtns"], en_expanded
    ok(f"Item 6 (1337x): failed card hides broken img, single compact row (bar={en_fail['barHeight']}px, row={en_fail['rowHeight']}px), pill expands diagnostics+calibration")
    pe.close()

    # ==========================================================
    # 2. Sukebei: Item 3 (real gxt242 预处理本页), Item 4 (amber code), Item 5 (green 详情页), Item 6 (compact no-img), Item 7 (no 含磁力 in list/img/expanded)
    # ==========================================================
    ps = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    ps.on("pageerror", lambda e: errors.append("Sukebei: " + str(e)))
    ps.route("**/*", serve)
    ps.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    ps.evaluate(SETUP, False)
    ps.add_script_tag(content=code)
    ps.wait_for_timeout(3000)

    # Item 3: Real gxt242 preprocess bar (no dummy #gxt2054-preprocess), count skips deduped hidden row (2 visible rows, not 3)
    sk_pre = ps.evaluate("""() => ({
      dummy: !!document.getElementById('gxt2054-preprocess'),
      realText: document.querySelector('[data-gxt242-preprocess]')?.textContent || '',
      order: window.__t2056.gxt228Order({ source: 'sukebei', region: 'jp', url: 'https://sukebei.nyaa.si/view/1001' }, 'magnet'),
      listBadges: [...document.querySelectorAll('table.torrent-list [data-gxt242-status]')].filter(el => getComputedStyle(el).display !== 'none').length,
    })""")
    assert not sk_pre["dummy"], sk_pre
    assert "预处理本页" in sk_pre["realText"] and "0/2" in sk_pre["realText"], sk_pre
    assert sk_pre["order"] == ["btsow", "bt4g", "knaben", "bitsearch", "btdig"], sk_pre
    assert sk_pre["listBadges"] == 0, sk_pre
    # Click 预处理本页 -> transitions to 暂停预处理 (real gxt242 job), then pause -> 继续预处理 / 预处理本页
    ps.locator("[data-gxt242-preprocess] button").click()
    ps.wait_for_timeout(200)
    running_txt = ps.locator("[data-gxt242-preprocess] button").text_content()
    assert running_txt == "暂停预处理", f"Expected 暂停预处理, got {running_txt}"
    ps.locator("[data-gxt242-preprocess] button").click()
    ps.wait_for_timeout(200)
    paused_note = ps.locator("[data-gxt242-preprocess] span").text_content()
    assert "已暂停" in paused_note, paused_note
    ok("Item 3: Sukebei uses real gxt242 preprocess (skips deduped hidden rows, pause/resume works, external order aligned)")

    # Item 5 (Sukebei): expand row -> green 详情页 button + 含磁力 hidden
    ps.locator("table.torrent-list tbody tr:nth-child(1) a").first.click()
    ps.wait_for_timeout(600)
    sk_detail = ps.evaluate("""() => {
      const b = document.querySelector('table.torrent-list tbody tr:nth-child(1) [data-gxt-detail]');
      if (!b) return null;
      const cs = getComputedStyle(b);
      const visBadges = [...document.querySelectorAll('table.torrent-list [data-gxt242-status]')].filter(el => getComputedStyle(el).display !== 'none').length;
      return { text: b.textContent, bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor, visBadges };
    }""")
    assert sk_detail and sk_detail["bg"] == DETAIL_BG and sk_detail["color"] == DETAIL_FG and sk_detail["border"] == DETAIL_BD and sk_detail["visBadges"] == 0, sk_detail
    ok("Item 5 & 7 (Sukebei): 详情页 green, 含磁力 hidden in expanded & list modes")

    # Item 6 & 7 (Sukebei image mode): 含磁力 still hidden, empty-image row is single compact row
    ps.locator("#gxt-title-mode").click()
    ps.wait_for_timeout(1500)
    sk_img = ps.evaluate("""() => {
      const row = document.querySelector('table.torrent-list tbody tr:nth-child(3)');
      const cell = row.querySelector('td:nth-child(2)');
      window.__t2056.gxt200PreviewControls({ id: '1003', source: 'sukebei', scope: 'sukebei', url: 'https://sukebei.nyaa.si/view/1003', row, cell }, [], cell, null, null, 1, -1, true);
      const bar = cell.querySelector('[data-gxt200-preview-controls]');
      const visBtns = [...bar.querySelectorAll('button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent);
      const visBadges = [...document.querySelectorAll('table.torrent-list [data-gxt242-status]')].filter(el => getComputedStyle(el).display !== 'none').length;
      return { compact: bar.dataset.gxtCompactEmpty, visBtns, barHeight: Math.round(bar.getBoundingClientRect().height), visBadges };
    }""")
    assert sk_img["compact"] == "1" and sk_img["visBtns"] == ["重新找图", "补图"] and sk_img["barHeight"] <= 48 and sk_img["visBadges"] == 0, sk_img
    ok(f"Item 6 & 7 (Sukebei image mode): compact single row ({sk_img['barHeight']}px), 含磁力 hidden")
    ps.close()

    # ==========================================================
    # 3. AVSOX: Item 4 (amber code), Item 5 (green 详情页), Item 6 (compact no-img), Item 7 (list visible, image inline in bar, expanded hidden)
    # ==========================================================
    pa = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pa.on("pageerror", lambda e: errors.append("AVSOX: " + str(e)))
    pa.route("**/*", serve)
    pa.goto("https://avsox.shop/cn/")
    pa.evaluate(SETUP, False)
    pa.add_script_tag(content=code)
    pa.wait_for_timeout(2000)
    pa.evaluate("""() => window.__t2056.paintAvsoxPlainRows([
      { id: 'a101', url: location.origin + '/cn/movies/a101', title: '123126-001 日本語テスト', date: '2026-12-30' },
      { id: 'a102', url: location.origin + '/cn/movies/a102', title: '010127-001 二番目', date: '2026-12-29' }
    ], 1, '')""")
    pa.wait_for_timeout(1200)

    # Collapsed pure list mode: 含磁力/待查 visible on AVSOX
    av_list = pa.evaluate("""() => {
      const row = document.querySelector('#gxt-avsox-plain .gxt-avsox-row:nth-of-type(1)');
      window.__t2056.gxt242Badge(row, '含磁力');
      const badge = row.querySelector('[data-gxt242-status]');
      const codeEl = row.querySelector('.gxt-title-code');
      return {
        codeColor: codeEl ? getComputedStyle(codeEl).color : '',
        badgeDisplay: badge ? getComputedStyle(badge).display : 'none',
        badgeText: badge ? badge.textContent : '',
      };
    }""")
    assert av_list["codeColor"] == AMBER and av_list["badgeDisplay"] != "none" and av_list["badgeText"] == "含磁力", av_list

    # Image mode (not expanded with 115): 含磁力 folded inline INTO [data-gxt200-preview-controls], no standalone line!
    av_img = pa.evaluate("""() => {
      document.documentElement.classList.add('gxt-avsox-pics', 'gxt-pics-all');
      const row = document.querySelector('#gxt-avsox-plain .gxt-avsox-row:nth-of-type(1)');
      window.__t2056.gxt200PreviewControls({ id: 'a101', source: 'avsox', url: row.dataset.url, row, cell: row }, [], row, null, null, 1, -1, true);
      const bar = row.querySelector('[data-gxt200-preview-controls]');
      const badge = row.querySelector('[data-gxt242-status]');
      const note = bar.querySelector('[data-gxt2027-note]');
      return {
        inBar: badge && badge.parentElement === bar,
        badgeDisplay: badge ? getComputedStyle(badge).display : 'none',
        compact: bar.dataset.gxtCompactEmpty,
        barHeight: Math.round(bar.getBoundingClientRect().height),
        sameLine: badge && note ? Math.abs(badge.getBoundingClientRect().top - note.getBoundingClientRect().top) <= 12 : false,
      };
    }""")
    assert av_img["inBar"] and av_img["badgeDisplay"] != "none" and av_img["compact"] == "1" and av_img["sameLine"] and av_img["barHeight"] <= 48, av_img
    ok(f"Item 6 & 7 (AVSOX image mode): 含磁力 folded inline into compact bar ({av_img['barHeight']}px), no standalone line")

    # Expanded row (click row 2 -> mounts 115 slot + 详情页): 含磁力 hidden, 详情页 green
    pa.locator("#gxt-avsox-plain .gxt-avsox-row:nth-of-type(2)").click()
    pa.wait_for_timeout(800)
    av_exp = pa.evaluate("""() => {
      const row = document.querySelector('#gxt-avsox-plain .gxt-avsox-row:nth-of-type(2)');
      window.__t2056.gxt242Badge(row, '含磁力');
      const badge = row.querySelector('[data-gxt242-status]');
      const b = row.querySelector('[data-gxt-avsox-detail]');
      const cs = b ? getComputedStyle(b) : null;
      return {
        has115: !!row.querySelector('[data-gxt-115-slot]'),
        badgeDisplay: badge ? getComputedStyle(badge).display : 'none',
        detailText: b ? b.textContent : '',
        bg: cs ? cs.backgroundColor : '',
        color: cs ? cs.color : '',
        border: cs ? cs.borderTopColor : '',
      };
    }""")
    assert av_exp["has115"] and av_exp["badgeDisplay"] == "none", av_exp
    assert av_exp["detailText"] == "详情页" and av_exp["bg"] == DETAIL_BG and av_exp["color"] == DETAIL_FG and av_exp["border"] == DETAIL_BD, av_exp
    ok("Item 5 & 7 (AVSOX expanded): 详情页 green, 含磁力 hidden alongside 115 controls")
    pa.close()