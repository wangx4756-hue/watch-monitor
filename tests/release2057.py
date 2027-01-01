"""2.0.57-grok: Comprehensive 8-item polish verification (390px mobile Playwright)."""
import base64, pathlib, re
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path("/workspace/watch-monitor-2048")
raw = (ROOT / "watch-monitor.user.js").read_text()
assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw, "@name must remain exact"
assert re.search(r"// @version\s+2\.0\.57-grok\n", raw), "@version must be 2.0.57-grok"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.57-grok/watch-monitor.user.js" in raw

code = re.sub(r"^\s*//\s*==UserScript==[\s\S]*?//\s*==/UserScript==", "", raw)
code = code.replace(
    "install115Clicks();",
    "window.__t2057={gxt200PreviewControls,drawPreview,gxt2027Paint,paintEnd238,saveEnd238,gxt201PreviewIdentity,paintAvsoxPlainRows,gxt233NativeBack};install115Clicks();",
    1,
)

# Real 800x450 valid PNG generated via minimal zlib/struct so naturalWidth=800, naturalHeight=450
import struct, zlib
def make_png(w=800, h=450, rgb=(40, 140, 90)):
    def chunk(tag, data):
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xffffffff)
    row = b"\x00" + bytes(rgb) * w
    raw_img = zlib.compress(row * h, 1)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack("!IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", raw_img) + chunk(b"IEND", b"")

PNG_OK = make_png(800, 450, (36, 132, 86))
PNG_OK_2 = make_png(800, 450, (66, 96, 168))
PNG_TINY = make_png(12, 12, (200, 40, 40))

AMBER = "rgb(180, 83, 9)"

# Sukebei list with 18 rows (including FC2 without PPV, FC2 duplicates, and many rows for scroll test)
suk_rows = [
    '<tr class="default"><td>cat</td><td colspan="2"><a href="/view/5001">+++ FC2-PPV-5030289 8槽测试样本 1080p</a></td><td><a href="magnet:?xt=urn:btih:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa">m</a></td><td>4.5 GiB</td><td>2026-12-31 12:00</td><td>30</td></tr>',
    '<tr class="default"><td>cat</td><td colspan="2"><a href="/view/5002">FC2-PPV-5030289 720p duplicate</a></td><td><a href="magnet:?xt=urn:btih:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb">m</a></td><td>1.1 GiB</td><td>2026-12-31 11:00</td><td>5</td></tr>',
    '<tr class="default"><td>cat</td><td colspan="2"><a href="/view/5003">FC2 5022547 无PPV写法番号测试 1080p</a></td><td><a href="magnet:?xt=urn:btih:cccccccccccccccccccccccccccccccccccccccc">m</a></td><td>3.2 GiB</td><td>2026-12-31 10:00</td><td>18</td></tr>',
    '<tr class="default"><td>cat</td><td colspan="2"><a href="/view/5004">FC2-PPV-5032513 标准PPV写法 1080p</a></td><td><a href="magnet:?xt=urn:btih:dddddddddddddddddddddddddddddddddddddddd">m</a></td><td>2.8 GiB</td><td>2026-12-31 09:00</td><td>12</td></tr>',
]
for idx in range(5, 21):
    suk_rows.append(
        f'<tr class="default"><td>cat</td><td colspan="2"><a href="/view/{5000+idx}">FC2 {5022500+idx} 滚动测试第{idx}条 1080p</a></td><td><a href="magnet:?xt=urn:btih:{idx:040x}">m</a></td><td>2.5 GiB</td><td>2026-12-31 08:00</td><td>10</td></tr>'
    )

SUKEBEI_HTML = (
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=480px"></head><body>'
    '<table class="torrent-list"><tbody>' + "".join(suk_rows) + "</tbody></table></body></html>"
)

AVSOX_HTML = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div class="movie-list"></div></body></html>'

EN_HTML = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>
<table class="table-list"><tbody>
<tr><td class="coll-1 name"><a href="/sub/1/">c</a><a href="/torrent/8001/sexmex-loaded/">SexMex 26 12 29 Azul Morales XXX 2160p</a></td><td class="seeds">22</td><td class="size">3.4 GB</td></tr>
<tr><td class="coll-1 name"><a href="/sub/1/">c</a><a href="/torrent/8002/sexmex-failed/">SexMex 26 12 28 Reyna Belle XXX 1080p</a></td><td class="seeds">9</td><td class="size">1.8 GB</td></tr>
</tbody></table></body></html>"""

SETUP = r"""(opts) => {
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
  s.set('gxt-list-preview', !!opts.listMode);
  if (opts.preseed) {
    for (const [k, v] of Object.entries(opts.preseed)) s.set(k, v);
  }
  window.__gmStore = s;
  window.__gmDetailOrder = [];
  window.GM_getValue = (k, d) => s.has(k) ? s.get(k) : d;
  window.GM_setValue = (k, v) => { s.set(k, v); };
  window.GM_deleteValue = k => s.delete(k);
  window.GM_listValues = () => [...s.keys()];
  window.GM_xmlhttpRequest = req => {
    const u = String(req.url || '');
    const m = u.match(/\/view\/(\d+)/);
    if (m) window.__gmDetailOrder.push(Number(m[1]));
    const delay = opts.detailDelay || 30;
    setTimeout(() => {
      if (u.includes('bad-img.example.com')) {
        req.onerror?.(new Error('fail'));
      } else if (u.includes('/view/')) {
        req.onload?.({
          status: 200,
          finalUrl: u,
          responseText: '<html><body><div id="torrent-description"><img src="https://ok-img.example.com/pic-' + (m ? m[1] : '0') + '.png"></div></body></html>',
        });
      } else {
        req.onload?.({ status: 200, finalUrl: u, responseText: '<html><body></body></html>' });
      }
    }, delay);
    return { abort() {} };
  };
  window.GM_openInTab = () => {};
  window.GM_setClipboard = () => {};
}"""

fetched_views = []
def serve(route):
    u = route.request.url
    m_view = re.search(r"/view/(\d+)", u)
    if "sukebei.nyaa.si" in u and m_view:
        vid = int(m_view.group(1))
        fetched_views.append(vid)
        route.fulfill(
            status=200,
            content_type="text/html; charset=utf-8",
            body=f'<html><body><div id="torrent-description"><img src="https://ok-img.example.com/pic-{vid}.png"></div></body></html>',
        )
        return
    if "ok-img.example.com" in u:
        body = PNG_OK_2 if "slot2" in u else PNG_OK
        route.fulfill(status=200, content_type="image/png", body=body)
    elif "tiny-img.example.com" in u:
        route.fulfill(status=200, content_type="image/png", body=PNG_TINY)
    elif "bad-img.example.com" in u:
        route.fulfill(status=404, content_type="text/plain", body="not found")
    elif "sukebei.nyaa.si" in u:
        route.fulfill(status=200, content_type="text/html; charset=utf-8", body=SUKEBEI_HTML)
    elif "avsox.shop" in u:
        route.fulfill(status=200, content_type="text/html; charset=utf-8", body=AVSOX_HTML)
    elif "1337x.to" in u:
        route.fulfill(status=200, content_type="text/html; charset=utf-8", body=EN_HTML)
    else:
        route.abort()

def ok(msg):
    print("PASS", msg)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox"])
    errors = []

    # ==========================================================
    # 1. SUKEBEI: Items 1, 2, 3, 5, 6, 7, 8
    # ==========================================================
    ps = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    ps.on("pageerror", lambda e: errors.append("Sukebei: " + str(e)))
    ps.route("**/*", serve)
    ps.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    ps.evaluate(SETUP, {
        "listMode": False,
        "preseed": {
            "gxt-nav-history-v1": ["https://sukebei.nyaa.si/"],
            "gxt-picture-end:sukebei:5001": "找图已结束 · 异常中断",
        },
    })
    ps.add_script_tag(content=code)
    ps.wait_for_timeout(1600)

    # Item 5: FC2 5022547 without PPV highlights entire code in amber
    fc2_color = ps.evaluate("""() => {
      const a = [...document.querySelectorAll('table.torrent-list a.gxt-readable-title')].find(x => (x.textContent || '').includes('5022547'));
      const codeEl = a?.querySelector('.gxt-title-code');
      return { text: codeEl?.textContent || '', color: codeEl ? getComputedStyle(codeEl).color : '' };
    }""")
    assert fc2_color["text"] == "FC2 5022547" and fc2_color["color"] == AMBER, fc2_color
    ok(f"Item 5 (FC2 without PPV): '{fc2_color['text']}' highlighted in {fc2_color['color']}")

    # Item 6: #gxt233-back sits cleanly above #gxt-dock with >= 8px clearance
    back_pos = ps.evaluate("""() => {
      window.__t2057.gxt233NativeBack();
      const b = document.getElementById('gxt233-back');
      if (b) b.hidden = false;
      const d = document.getElementById('gxt-dock');
      d?.resetPosition?.();
      const br = b.getBoundingClientRect();
      const dr = d.getBoundingClientRect();
      return { backBottom: Math.round(br.bottom), dockTop: Math.round(dr.top), clearance: Math.round(dr.top - br.bottom) };
    }""")
    assert back_pos["clearance"] >= 8, back_pos
    ok(f"Item 6 (#gxt233-back clearance): backBottom={back_pos['backBottom']}px, dockTop={back_pos['dockTop']}px, clearance={back_pos['clearance']}px")

    # Item 7: FC2 dedupe hides duplicate, keeps top summary bar, has ZERO per-card 合并 N 条 buttons
    dedupe_chk = ps.evaluate("""() => {
      const dups = [...document.querySelectorAll('table.torrent-list tbody tr[data-gxt-fc2-dedup-hidden="1"]')];
      const chips = document.querySelectorAll('[data-gxt-fc2-merge]').length;
      const summary = document.getElementById('gxt2054-dedupe')?.textContent?.trim() || '';
      return { hiddenDups: dups.length, chips, summary };
    }""")
    assert dedupe_chk["hiddenDups"] == 1 and dedupe_chk["chips"] == 0 and "去重 · 本页隐藏 1 条" in dedupe_chk["summary"], dedupe_chk
    ok(f"Item 7 (Sukebei dedupe): hidden={dedupe_chk['hiddenDups']}, chips={dedupe_chk['chips']}, summary='{dedupe_chk['summary']}'")

    # Item 1 + 2 + 3 + 7 (label) + 8 (stale cache cleared on loaded Sukebei card):
    # Draw an 8+2 (10-image) FC2 card where slot 1 is broken (404) and slot 2..10 are valid PNGs!
    card_res = ps.evaluate("""async () => {
      window.GM_setValue('gxt-list-preview', true);
      document.documentElement.classList.add('gxt-pics-all');
      document.documentElement.classList.remove('gxt-titles-only');
      const row = document.querySelector('table.torrent-list tbody tr:nth-child(1)');
      const cell = row.querySelector('td:nth-child(2)');
      const a = cell.querySelector('a.gxt-readable-title');
      const item = { row, cell, title: a, sourceHref: a.getAttribute('data-gxt-href') || a.getAttribute('href') || '', id: '5001', source: 'sukebei', scope: 'sukebei', url: 'https://sukebei.nyaa.si/view/5001' };
      const imgs = [
        { src: 'https://bad-img.example.com/slot1-broken.jpg', link: 'https://bad-img.example.com/slot1-broken.jpg', type: 'cover' },
        { src: 'https://ok-img.example.com/slot2.png', link: 'https://ok-img.example.com/slot2.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot3.png', link: 'https://ok-img.example.com/slot3.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot4.png', link: 'https://ok-img.example.com/slot4.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot5.png', link: 'https://ok-img.example.com/slot5.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot6.png', link: 'https://ok-img.example.com/slot6.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot7.png', link: 'https://ok-img.example.com/slot7.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot8.png', link: 'https://ok-img.example.com/slot8.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot9.png', link: 'https://ok-img.example.com/slot9.png', type: 'sample' },
        { src: 'https://ok-img.example.com/slot10-full.png', link: 'https://ok-img.example.com/slot10-full.png', type: 'full' },
      ];
      const out = await window.__t2057.drawPreview(item, imgs);
      const gal = cell.querySelector('[data-gxt-inline-preview]');
      if (!gal) return { debugOut: out, cellHtml: cell.innerHTML.slice(0, 300), sourceHref: item.sourceHref, href: a.getAttribute('href'), gxtHref: a.getAttribute('data-gxt-href') };
      const img = gal.querySelector('img');
      const bar = gal.querySelector('[data-gxt200-preview-controls]');
      const labelText = gal.querySelector('.gxt-preview-label')?.textContent || '';
      const slotBtns = [...bar.querySelectorAll('button[data-gxt-slot]')].filter(b => getComputedStyle(b).display !== 'none');
      const row2Els = [...bar.children].filter(el => !el.matches('[data-gxt-slot],[data-gxt-row-break]') && !el.hidden && getComputedStyle(el).display !== 'none');
      const yCluster = els => {
        const ys = els.map(e => Math.round(e.getBoundingClientRect().top));
        const rows = [];
        for (const y of ys) {
          if (!rows.some(r => Math.abs(r - y) <= 10)) rows.push(y);
        }
        return rows.length;
      };
      const allBtnTexts = [...bar.querySelectorAll('button')].map(b => b.textContent);
      const endText = bar.querySelector('[data-picture-end]')?.textContent || '';
      const storedEnd = window.__gmStore.get('gxt-picture-end:sukebei:5001');
      return {
        imgHeight: Math.round(img.getBoundingClientRect().height),
        imgNatW: img.naturalWidth,
        imgHidden: img.hidden,
        imgSrc: img.src,
        labelText,
        slotCount: slotBtns.length,
        slotRowCount: yCluster(slotBtns),
        row2Count: yCluster(row2Els),
        totalRowCount: yCluster([...slotBtns, ...row2Els]),
        row2Texts: row2Els.map(e => e.textContent),
        hasModeOrPrevNext: allBtnTexts.some(t => ['单图', '全片', '上一张', '下一张'].includes(t)),
        hasSupp: !!bar.querySelector('[data-supplement244]'),
        endText,
        storedEnd,
      };
    }""")
    assert "imgHeight" in card_res, card_res
    assert card_res["imgHeight"] > 50 and card_res["imgNatW"] == 800 and not card_res["imgHidden"], card_res
    assert "slot2.png" in card_res["imgSrc"], card_res
    assert card_res["labelText"] == "全片预览 · 点击查看原图", card_res
    assert card_res["slotCount"] == 8 and card_res["slotRowCount"] == 1 and card_res["row2Count"] == 1 and card_res["totalRowCount"] == 2, card_res
    assert not card_res["hasModeOrPrevNext"], card_res
    assert card_res["hasSupp"], card_res
    assert card_res["endText"] == "找图已结束" and card_res["storedEnd"] == "找图已结束", card_res
    ok(f"Item 1 (2-row toolbar): 8 slots on 1 row + {card_res['row2Texts']} on 1 row = {card_res['totalRowCount']} rows total, zero mode/prev/next buttons")
    ok(f"Item 3 (auto-advance): slot 1 (404) -> auto-advanced to {card_res['imgSrc']} (height={card_res['imgHeight']}px, natW={card_res['imgNatW']})")
    ok(f"Item 7 (label preserved): '{card_res['labelText']}'")
    ok(f"Item 8 (Sukebei stale cache cleared): rendered='{card_res['endText']}', stored='{card_res['storedEnd']}'")

    # Item 2: Compact no-image bar on Sukebei shows status pill + 重新找图 + 补图, hides slots & calibration until pill clicked
    sk_compact = ps.evaluate("""() => {
      const row = document.querySelector('table.torrent-list tbody tr:nth-child(4)');
      const cell = row.querySelector('td:nth-child(2)');
      window.__t2057.gxt200PreviewControls({ id: '5004', source: 'sukebei', scope: 'sukebei', url: 'https://sukebei.nyaa.si/view/5004', row, cell }, [], cell, null, null, 1, -1, true);
      const bar = cell.querySelector('[data-gxt200-preview-controls]');
      const vis = () => [...bar.children].filter(el => !el.hidden && getComputedStyle(el).display !== 'none').map(el => el.textContent.trim());
      const before = vis();
      const barH = Math.round(bar.getBoundingClientRect().height);
      const pill = bar.querySelector('[data-gxt2027-note]');
      pill.click();
      const after = vis();
      return { compact: bar.dataset.gxtCompactEmpty, before, barH, after };
    }""")
    assert sk_compact["compact"] == "1" and "重新找图" in sk_compact["before"] and "补图" in sk_compact["before"] and "校准预览图" not in sk_compact["before"] and sk_compact["barH"] <= 44, sk_compact
    assert "校准预览图" in sk_compact["after"], sk_compact
    ok(f"Item 2 (Sukebei compact no-img): height={sk_compact['barH']}px, default={sk_compact['before']}, expanded includes 校准预览图")
    ps.close()

    # ==========================================================
    # 2. SUKEBEI ITEM 4: 显示图 mode immediate pending status row + viewport prioritization
    # ==========================================================
    ps4 = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    ps4.on("pageerror", lambda e: errors.append("Sukebei-Item4: " + str(e)))
    ps4.route("**/*", serve)
    ps4.goto("https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0&s=id&o=desc")
    ps4.evaluate(SETUP, {"listMode": False, "detailDelay": 180})
    ps4.add_script_tag(content=code)
    ps4.wait_for_timeout(1200)
    # Scroll down to bottom rows (5015..5020) BEFORE clicking 显示图!
    ps4.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
    ps4.wait_for_timeout(200)
    ps4.locator("#gxt-title-mode").click()
    ps4.wait_for_timeout(150)
    pending_snap = ps4.evaluate("""() => {
      const rows = [...document.querySelectorAll('table.torrent-list tbody tr:not([data-gxt-fc2-dedup-hidden="1"])')];
      const withStatus = rows.filter(r => r.querySelector('[data-gxt-sukebei-pending],[data-gxt-inline-preview],[data-gxt200-preview-controls]')).length;
      return { total: rows.length, withStatus };
    }""")
    assert pending_snap["total"] > 10 and pending_snap["withStatus"] == pending_snap["total"], pending_snap
    fetched_views.clear()
    ps4.wait_for_timeout(2000)
    order = (fetched_views or ps4.evaluate("() => window.__gmDetailOrder"))[:6]
    # Since user scrolled to the bottom (rows 5012..5020), visible bottom rows should be fetched BEFORE offscreen top rows!
    assert any(x >= 5010 for x in order[:3]), f"Expected visible bottom row (>=5010) in first 3 fetches, got {order}"
    ok(f"Item 4 (Sukebei visible priority + pending row): all {pending_snap['withStatus']}/{pending_snap['total']} rows got immediate status; first fetches={order}")
    ps4.close()

    # ==========================================================
    # 3. 1337x: Item 2 (compact bar with 补图) + Item 8 (stale 异常中断 cleared on loaded, kept on failed)
    # ==========================================================
    pe = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pe.on("pageerror", lambda e: errors.append("1337x: " + str(e)))
    pe.route("**/*", serve)
    pe.goto("https://1337x.to/sort-search/sexmex/time/desc/1/")
    pe.evaluate(SETUP, {
        "listMode": False,
        "preseed": {
            "gxt-picture-end:1337x:8001": "找图已结束 · 异常中断",
            "gxt-picture-end:1337x:8002": "找图已结束 · 异常中断",
        },
    })
    pe.add_script_tag(content=code)
    pe.wait_for_timeout(1500)
    en_res = pe.evaluate("""async () => {
      window.GM_setValue('gxt-list-preview', true);
      document.documentElement.classList.add('gxt-pics-all');
      document.documentElement.classList.remove('gxt-titles-only');
      const r1 = document.querySelector('table.table-list tbody tr:nth-child(1)');
      const c1 = r1.querySelector('td.name');
      const a1 = c1.querySelector('a[href*="/torrent/"],a[data-gxt-href*="/torrent/"]');
      const it1 = { row: r1, cell: c1, title: a1, sourceHref: a1.getAttribute('data-gxt-href') || a1.getAttribute('href') || '', id: '8001', source: '1337x', scope: 'en', url: 'https://1337x.to/torrent/8001/sexmex-loaded/' };
      await window.__t2057.drawPreview(it1, [{ src: 'https://ok-img.example.com/en1.png', link: 'https://ok-img.example.com/en1.png', type: 'cover' }]);
      const bar1 = c1.querySelector('[data-gxt200-preview-controls]');

      const r2 = document.querySelector('table.table-list tbody tr:nth-child(2)');
      const c2 = r2.querySelector('td.name');
      const a2 = c2.querySelector('a[href*="/torrent/"],a[data-gxt-href*="/torrent/"]');
      const it2 = { row: r2, cell: c2, title: a2, sourceHref: a2.getAttribute('data-gxt-href') || a2.getAttribute('href') || '', id: '8002', source: '1337x', scope: 'en', url: 'https://1337x.to/torrent/8002/sexmex-failed/' };
      await window.__t2057.drawPreview(it2, [{ src: 'https://bad-img.example.com/en2.jpg', link: 'https://bad-img.example.com/en2.jpg', type: 'cover' }]);
      const bar2 = c2.querySelector('[data-gxt200-preview-controls]');
      const vis2 = [...bar2.querySelectorAll('button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent);

      return {
        loadedEndText: bar1.querySelector('[data-picture-end]')?.textContent || '',
        loadedStored: window.__gmStore.get('gxt-picture-end:1337x:8001'),
        failedCompact: bar2.dataset.gxtCompactEmpty,
        failedVisBtns: vis2,
        failedBarH: Math.round(bar2.getBoundingClientRect().height),
        failedEndText: bar2.querySelector('[data-picture-end]')?.textContent || '',
        failedStored: window.__gmStore.get('gxt-picture-end:1337x:8002'),
      };
    }""")
    assert en_res["loadedEndText"] == "找图已结束" and en_res["loadedStored"] == "找图已结束", en_res
    assert en_res["failedCompact"] == "1" and en_res["failedVisBtns"] == ["重新找图", "补图"] and en_res["failedBarH"] <= 44, en_res
    assert "异常中断" in en_res["failedStored"], en_res
    ok(f"Item 2 & 8 (1337x): loaded cleared stale cache ('{en_res['loadedEndText']}'), failed kept compact row ({en_res['failedBarH']}px, {en_res['failedVisBtns']}) & preserved '{en_res['failedStored']}'")
    pe.close()

    # ==========================================================
    # 4. AVSOX: Item 2 (compact bar shows status pill + 重新找图 + 补图)
    # ==========================================================
    pa = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True, device_scale_factor=3)
    pa.on("pageerror", lambda e: errors.append("AVSOX: " + str(e)))
    pa.route("**/*", serve)
    pa.goto("https://avsox.shop/cn/")
    pa.evaluate(SETUP, {"listMode": False})
    pa.add_script_tag(content=code)
    pa.wait_for_timeout(1500)
    av_res = pa.evaluate("""() => {
      window.__t2057.paintAvsoxPlainRows([
        { id: 'a201', url: location.origin + '/cn/movies/a201', title: '123126-001 テスト', date: '2026-12-30' },
      ]);
      const row = document.querySelector('#gxt-avsox-plain .gxt-avsox-row');
      const host = document.createElement('div');
      host.dataset.gxtLoadState = 'failed';
      row.appendChild(host);
      window.__t2057.gxt200PreviewControls({ id: 'a201', source: 'avsox', url: location.origin + '/cn/movies/a201', row, cell: row }, [], host, null, null, 1, -1, true);
      const bar = host.querySelector('[data-gxt200-preview-controls]');
      const visBtns = [...bar.querySelectorAll('button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent);
      return { compact: bar.dataset.gxtCompactEmpty, visBtns, barH: Math.round(bar.getBoundingClientRect().height) };
    }""")
    assert av_res["compact"] == "1" and av_res["visBtns"] == ["重新找图", "补图"] and av_res["barH"] <= 44, av_res
    ok(f"Item 2 (AVSOX compact no-img): height={av_res['barH']}px, visBtns={av_res['visBtns']}")
    pa.close()

    browser.close()
    assert not errors, errors
    print("ALL 2.0.57-grok CHECKS PASSED")
