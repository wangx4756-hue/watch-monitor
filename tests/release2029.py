"""2.0.29-grok: origin-first, slot-merge backfill, AVSOX stills & error fix, per-slot status/trace,
global toggle & per-series strategy, dedupe/degrade/single-slot repair, and diagnostics metrics. Offline Chromium."""
import re, struct, zlib
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
raw = (ROOT / 'watch-monitor.user.js').read_text('utf-8')
assert re.search(r'// @name\s+1337x & JAVDB 本地新种监控导航\n', raw)
assert re.search(r'// @version\s+2\.0\.48-grok\n', raw)
assert re.search(r'// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.48-grok/watch-monitor\.user\.js\n', raw)

names = (
    'loadState,saveState,normalizeState,emptyState,previewRoles221,gxt200PreviewControls,'
    'gxt201MountPreview,gxt201PreviewData,gxt201PreviewIdentity,avsoxMediaEntries,'
    'gxt2027Origin,gxt2027Lookup,gxt2027JpOutcome,gxt2027Paint,gxt2027SetStatus,'
    'gxt2029ItemStrategy,gxt2029CanAutoBackfill,gxt2029AllowPreemptive,gxt2029MergeSlots,'
    'gxt2029SourceOk,gxt2029SourceFail,gxt2029SourceDegraded,gxt2029SetSlotState,'
    'gxt2029GetSlotRecord,gxt2029RecordLoad,gxt2029RecordBackfill,gxt2029RecordFourSlot,'
    'gxt2029MetricsSummary,gxt2029ResetMetrics,gxt2029RepairSlot,setWatchImageStrategy,'
    'gxt223WatchMenu,loadDisplayedImage,fb2012AfterDraw,previewBackup222,restorePreview222,'
    'gxt252CloudSnapshot,openPanel,render'
)
pos = raw.rfind('})();')
assert pos > 0
injected = raw[:pos] + f'\nwindow.__t={{{names}}};\n' + raw[pos:]

def png(w, h, rgb=(70, 130, 180)):
    def ch(t, b): return struct.pack('>I', len(b)) + t + b + struct.pack('>I', zlib.crc32(t + b) & 0xffffffff)
    row = b'\x00' + bytes(rgb) * w
    return b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(row * h)) + ch(b'IEND', b'')

IMGS = {
    'orig1.jpg': png(420, 600, (50, 120, 190)),
    'orig2.jpg': png(640, 360, (60, 150, 120)),
    'orig3.jpg': png(640, 360, (140, 100, 70)),
    'orig_sheet.jpg': png(600, 1000, (90, 90, 150)),
    'bf1.jpg': png(420, 600, (180, 90, 60)),
    'bf2.jpg': png(640, 360, (170, 120, 50)),
    'bf3.jpg': png(640, 360, (130, 160, 70)),
    'bf_sheet.jpg': png(600, 1000, (120, 80, 160)),
    'flaky.jpg': png(640, 360, (80, 160, 160)),
}
H = 'https://img.example.com/'

SHIM = r"""
(() => {
  const store = window.__store = {};
  window.__reqs = [];
  window.__gmMode = 'ok';
  window.__gmDelay = 40;
  window.GM_getValue = (k, d) => (Object.prototype.hasOwnProperty.call(store, k) ? JSON.parse(JSON.stringify(store[k])) : d);
  window.GM_setValue = (k, v) => { store[k] = JSON.parse(JSON.stringify(v)); };
  window.GM_listValues = () => Object.keys(store);
  window.GM_addValueChangeListener = () => 0;
  window.GM_registerMenuCommand = () => {};
  window.GM_openInTab = () => {};
  window.confirm = () => true;
  window.alert = () => {};
  window.GM_xmlhttpRequest = (opts) => {
    const url = String(opts.url || '');
    window.__reqs.push(url);
    const done = (status, text) => setTimeout(() => {
      if (status >= 200 && status < 400) opts.onload?.({ status, responseText: text, finalUrl: url, responseHeaders: 'content-type: text/html' });
      else if (status === 0) opts.onerror?.(new Error('net'));
      else opts.onload?.({ status, responseText: text, finalUrl: url, responseHeaders: 'content-type: text/html' });
    }, window.__gmDelay);
    if (url.includes('xx0day.com')) {
      if (window.__gmMode === 'error') return done(0, '');
      if (window.__gmMode === 'none') return done(200, '<html><body><main></main></body></html>');
      if (url.includes('/demoseries-26-11-24-alice-smith-xxx/')) {
        return done(200, '<html><body><article><div class="entry-content">'
          + '<img src="https://img.example.com/bf1.jpg">'
          + '<img src="https://img.example.com/bf2.jpg">'
          + '<img src="https://img.example.com/bf3.jpg">'
          + '<img src="https://img.example.com/bf_sheet.jpg">'
          + '</div></article></body></html>');
      }
      return done(200, '<html><body><article><h2 class="entry-title"><a href="https://xx0day.com/demoseries-26-11-24-alice-smith-xxx/">DemoSeries 26 11 24 Alice Smith 1080p</a></h2>'
        + '<img src="https://img.example.com/bf1.jpg"></article></body></html>');
    }
    if (url.includes('1337x.to/torrent/801/')) {
      return done(200, '<html><body><div id="description">'
        + '<a href="https://img.example.com/orig1.jpg"><img src="https://img.example.com/orig1.jpg"></a>'
        + '<a href="https://img.example.com/orig2.jpg"><img src="https://img.example.com/orig2.jpg"></a>'
        + '<a href="https://img.example.com/orig3.jpg"><img src="https://img.example.com/orig3.jpg"></a>'
        + '<a href="https://img.example.com/orig_sheet.jpg"><img src="https://img.example.com/orig_sheet.jpg"></a>'
        + '</div></body></html>');
    }
    if (url.includes('1337x.to/torrent/802/')) {
      return done(200, '<html><body><div id="description">no images</div></body></html>');
    }
    return done(200, '<html><body></body></html>');
  };
})();
"""

def run():
    with sync_playwright() as pw:
        from shutil import which
        browser = pw.chromium.launch(headless=True, executable_path=which("chromium"))
        ctx = browser.new_context(viewport={'width': 412, 'height': 915})
        page = ctx.new_page()
        flaky_hits = {'n': 0}
        broken = set()

        def handle_route(route):
            url = route.request.url
            if url.startswith(H):
                name = url[len(H):].split('?')[0]
                if name in broken:
                    return route.abort()
                if name == 'flaky.jpg':
                    flaky_hits['n'] += 1
                    if flaky_hits['n'] == 1:
                        return route.abort()
                data = IMGS.get(name)
                if data:
                    return route.fulfill(status=200, content_type='image/png', body=data)
                return route.abort()
            if url.startswith('https://1337x.to/'):
                return route.fulfill(status=200, content_type='text/html', body='<!doctype html><html><body><main id="m"></main></body></html>')
            return route.abort()

        page.route('**/*', handle_route)

        def boot(seed_store=None):
            page.goto('https://1337x.to/sort-search/demo/time/desc/1/')
            page.add_script_tag(content=SHIM)
            if seed_store is not None:
                page.evaluate('s => { Object.assign(window.__store, s); }', seed_store)
            page.add_script_tag(content=injected)
            page.wait_for_function('() => !!window.__t')

        # 1. Strict Origin-First & No Racing + Slot-Only Merge Backfill
        boot()
        res1 = page.evaluate("""async () => {
          const t = window.__t;
          const st = t.loadState();
          st.watchlist.push({ catId: 'en_series', region: 'en', name: 'DemoSeries' });
          t.saveState(st);
          const item = { url: 'https://1337x.to/torrent/801/demo/', source: '1337x', scope: 'en', title: 'DemoSeries 26 11 24 Alice Smith 1080p' };
          const defaultStrat = t.gxt2029ItemStrategy(item);
          const preemptDefault = t.gxt2029AllowPreemptive(item);
          const slot = document.createElement('div'); document.body.prepend(slot);
          window.__reqs.length = 0;
          await t.gxt201MountPreview(slot, item);
          const externalReqs = window.__reqs.filter(u => u.includes('xx0day') || u.includes('jacquieetmicheltv'));
          const merged = t.gxt2029MergeSlots(
            [{ src: 'https://img.example.com/orig1.jpg', type: 'cover' }, { src: 'https://img.example.com/orig2.jpg', type: 'sample' }],
            [
              { src: 'https://img.example.com/bf1.jpg', type: 'cover', fallback2012: true },
              { src: 'https://img.example.com/bf2.jpg', type: 'sample', fallback2012: true },
              { src: 'https://img.example.com/bf_sheet.jpg', type: 'full', fallback2012: true }
            ],
            item
          );
          const srcs = merged.map(x => x.src.split('/').pop());
          return { defaultStrat, preemptDefault, externalReqs, srcs };
        }""")
        assert res1['defaultStrat'] == 'origin-first', res1
        assert res1['preemptDefault'] is False, res1
        assert res1['externalReqs'] == [], res1
        assert 'orig1.jpg' in res1['srcs'] and 'orig2.jpg' in res1['srcs'] and 'bf_sheet.jpg' in res1['srcs'] and len(res1['srcs']) >= 4, res1
        print('PASS T1/T2 strict origin-first (no racing) and slot-only merge backfill')

        # 2. AVSOX Slot 2/3 sample-box recovery, Slot 4 official-single typing, and 搜索异常 root-cause fix
        res2 = page.evaluate("""() => {
          const t = window.__t;
          const html = '<html><body><div class="movie-cover"><img src="https://img.example.com/orig1.jpg"></div>'
            + '<div id="sample-waterfall">'
            + '<a class="sample-box" href="https://img.example.com/orig2.jpg"><img src="https://img.example.com/thumbs/s2.jpg"></a>'
            + '<a class="sample-box" href="https://img.example.com/orig3.jpg"><img src="https://img.example.com/thumbs/s3.jpg"></a>'
            + '</div></body></html>';
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const entries = t.avsoxMediaEntries(doc, 'https://avsox.shop/cn/movies/abc123', 'avsox');
          const samples = entries.filter(x => x.type === 'sample').map(x => x.src);
          const list = [
            { src: 'https://img.example.com/orig1.jpg', type: 'cover' },
            { src: 'https://img.example.com/orig2.jpg', type: 'sample', officialSample224: true },
            { src: 'https://img.example.com/orig3.jpg', type: 'sample', officialSample224: true },
            { src: 'https://img.example.com/bf2.jpg', type: 'sample', officialSample224: true }
          ];
          const s = document.createElement('div'); document.body.prepend(s);
          const img = new Image(); img.src = list[0].src; s.append(img);
          const it = { url: 'https://avsox.shop/cn/movies/abc123', source: 'avsox', title: 'TEST-001', slot: s };
          s.dataset.gxt201Record = t.gxt201PreviewIdentity(it);
          t.gxt200PreviewControls(it, list, s, img, null, undefined, 0, false, true);
          const b4Type = s.querySelector('[data-gxt-slot="4"]').dataset.gxtFourthType;
          const jpNullOutcome = t.gxt2027JpOutcome(s, null);
          return { samples, b4Type, jpNullOutcome };
        }""")
        assert res2['samples'] == [H + 'orig2.jpg', H + 'orig3.jpg'], res2
        assert res2['b4Type'] == 'sample', res2
        assert res2['jpNullOutcome'] == 'none', res2
        print('PASS T3 AVSOX sample-box Slot 2/3 recovery, Slot 4 sample typing, and null->none outcome fix')

        # 3. Per-Slot Status Labels, URL-found != display-success, and Click-to-Expand Trace
        res3 = page.evaluate("""async () => {
          const t = window.__t;
          const s = document.createElement('div'); s.id = 'trace-box'; document.body.prepend(s);
          const it = { url: 'https://1337x.to/torrent/810/t/', source: '1337x', title: 'Trace Demo', slot: s };
          s.dataset.gxt201Record = t.gxt201PreviewIdentity(it);
          const list = [
            { src: 'https://img.example.com/orig1.jpg', type: 'cover' },
            { src: 'https://img.example.com/bf2.jpg', type: 'sample', fallback2012: true, fb2016Source: 'xx0day-post' },
            { src: 'https://img.example.com/orig3.jpg', type: 'sample' },
            { src: 'https://img.example.com/orig_sheet.jpg', type: 'full' }
          ];
          const img = new Image(); img.src = list[0].src; s.append(img); await img.decode();
          t.gxt200PreviewControls(it, list, s, img, null, undefined, 0, false, true);
          const bar = s.querySelector('[data-gxt200-preview-controls]');
          const seen = [];
          for (const st of ['原图加载中', '原站缺图', '原图加载异常', '等待补图', '补图中 · xx0day.com', '补图加载中', '图片加载失败']) {
            t.gxt2029SetSlotState(it, 0, st, 'step');
            seen.push(s.querySelector('[data-gxt2027-note]')?.textContent || '');
          }
          t.gxt2029SetSlotState(it, 0, '', '');
          bar.loading2029 = () => true;
          t.gxt2029SetSlotState(it, 1, '补图加载中', '');
          const origShown = bar.shown2027;
          bar.shown2027 = () => list[1];
          bar.activeSlot2029 = () => 1;
          t.gxt2027Paint(bar);
          const whileLoading = s.querySelector('[data-gxt2027-note]')?.textContent || '';
          bar.loading2029 = () => false;
          t.gxt2029SetSlotState(it, 1, '', 'loaded');
          t.gxt2027Paint(bar);
          const afterLoaded = s.querySelector('[data-gxt2027-note]')?.textContent || '';
          bar.shown2027 = origShown;
          const noteEl = s.querySelector('[data-gxt2027-note]');
          const beforeClick = !!s.querySelector('[data-gxt2029-trace]');
          noteEl.click();
          const traceText = s.querySelector('[data-gxt2029-trace]')?.textContent || '';
          noteEl.click();
          const afterCollapse = !!s.querySelector('[data-gxt2029-trace]');
          return { seen, whileLoading, afterLoaded, beforeClick, traceText, afterCollapse };
        }""")
        assert res3['seen'] == ['原图加载中', '原站缺图', '原图加载异常', '等待补图', '补图中 · xx0day.com', '补图加载中', '图片加载失败'], res3
        assert res3['whileLoading'] == '补图加载中' and '补图 · xx0day.com' not in res3['whileLoading'], res3
        assert res3['afterLoaded'] == '补图 · xx0day.com', res3
        assert not res3['beforeClick'] and '图1：' in res3['traceText'] and '过程：' in res3['traceText'] and not res3['afterCollapse'], res3
        print('PASS T4 per-slot status lifecycle, URL-found != display-success, and click-to-expand trace')

        # 4. Global Auto-Backfill Toggle & Per-Series Long-Press Strategy + Reload & Backup/Restore
        res4 = page.evaluate("""async () => {
          const t = window.__t;
          const st = t.loadState();
          const entry = st.watchlist.find(e => e.name === 'DemoSeries');
          const key = entry.catId + '::' + entry.name;
          const it = { url: 'https://1337x.to/torrent/802/demo/', source: '1337x', scope: 'en', title: 'DemoSeries 26 11 24 Alice Smith 1080p', watchKey: key };
          t.gxt201PreviewData(it, [{ src: 'https://img.example.com/orig1.jpg', type: 'cover' }], 'https://img.example.com/orig1.jpg', true);
          t.openPanel();
          document.querySelector('[data-action="go-more"]')?.click();
          document.querySelector('[data-action="toggle-auto-backfill"][data-value="off"]').click();
          const afterOffState = t.loadState().autoBackfill;
          window.__reqs.length = 0;
          const lookupWhenOff = await t.gxt2027Lookup(it, null);
          const reqsWhenOff = window.__reqs.length;
          const calKept = t.gxt201PreviewData(it).preferred;
          document.querySelector('[data-action="toggle-auto-backfill"][data-value="on"]').click();
          t.gxt223WatchMenu(key);
          const menuBtns = [...document.querySelectorAll('button')].map(b => b.textContent);
          t.setWatchImageStrategy(key, 'origin-only');
          const canOriginOnly = t.gxt2029CanAutoBackfill(it);
          t.setWatchImageStrategy(key, 'backfill-first');
          const stratBf = t.gxt2029ItemStrategy(it);
          const preemptBf = t.gxt2029AllowPreemptive(it);
          const snap = JSON.parse(new TextDecoder().decode(t.gxt252CloudSnapshot()));
          return {
            afterOffState, lookupLen: lookupWhenOff.length, reqsWhenOff, calKept,
            hasStrategyMenu: menuBtns.some(x => x.includes('图片策略')),
            canOriginOnly, stratBf, preemptBf,
            snapAutoBackfill: (snap.state || snap).autoBackfill,
            snapStrat: (snap.state || snap).watchlist.find(e => e.name === 'DemoSeries')?.imageStrategy
          };
        }""")
        assert res4['afterOffState'] is False and res4['lookupLen'] == 0 and res4['reqsWhenOff'] == 0, res4
        assert res4['calKept'] == H + 'orig1.jpg', res4
        assert res4['hasStrategyMenu'] is True, res4
        assert res4['canOriginOnly'] is False and res4['stratBf'] == 'backfill-first' and res4['preemptBf'] is False, res4
        assert res4['snapAutoBackfill'] is True and res4['snapStrat'] == 'backfill-first', res4
        saved_store = page.evaluate('() => window.__store')
        boot(saved_store)
        reloaded = page.evaluate("""() => {
          const t = window.__t;
          const it = { url: 'https://1337x.to/torrent/802/demo/', source: '1337x', scope: 'en', title: 'DemoSeries 26 11 24 Alice Smith 1080p' };
          return { strat: t.gxt2029ItemStrategy(it), auto: t.loadState().autoBackfill };
        }""")
        assert reloaded['strat'] == 'backfill-first' and reloaded['auto'] is True, reloaded
        print('PASS T5 global auto-backfill switch, per-series strategy menu, cache preservation and backup/reload')

        # 5. Performance & Stability: in-flight dedupe, consecutive-error cooldown, single-slot repair, finite retry
        flaky_hits['n'] = 0
        res5 = page.evaluate("""async () => {
          const t = window.__t;
          window.__reqs.length = 0;
          window.__gmMode = 'ok';
          const it = { url: 'https://1337x.to/torrent/820/a/', source: '1337x', scope: 'en', title: 'DemoSeries 26 11 24 Alice Smith 1080p' };
          const [a, b] = await Promise.all([t.gxt2027Lookup(it, null), t.gxt2027Lookup(it, null)]);
          const dedupeReqs = window.__reqs.filter(u => u.includes('xx0day')).length;
          t.gxt2029SourceOk('xx0day.com');
          t.gxt2029SourceFail('xx0day.com');
          t.gxt2029SourceFail('xx0day.com');
          const before3 = t.gxt2029SourceDegraded('xx0day.com');
          t.gxt2029SourceFail('xx0day.com');
          const after3 = t.gxt2029SourceDegraded('xx0day.com');
          t.gxt2029SourceOk('xx0day.com');
          const afterRecover = t.gxt2029SourceDegraded('xx0day.com');
          const probe = new Image();
          const retryRes = await t.loadDisplayedImage(probe, 'https://img.example.com/flaky.jpg');
          const s = document.createElement('div'); document.body.prepend(s);
          const list = [
            { src: 'https://img.example.com/orig1.jpg', type: 'cover' },
            { src: 'https://img.example.com/orig2.jpg', type: 'sample' },
            { src: 'https://img.example.com/orig_sheet.jpg', type: 'full' }
          ];
          const img = new Image(); img.src = list[0].src; s.append(img); await img.decode();
          const itRep = { url: 'https://1337x.to/torrent/821/a/', source: '1337x', scope: 'en', title: 'DemoSeries 26 11 24 Alice Smith 1080p', slot: s };
          s.dataset.gxt201Record = t.gxt201PreviewIdentity(itRep);
          t.gxt200PreviewControls(itRep, list, s, img, null, undefined, 0, false, true);
          const bar = s.querySelector('[data-gxt200-preview-controls]');
          const repaired = await t.gxt2029RepairSlot(bar, 2, itRep);
          const keptOrig1 = bar.images222.some(x => x.src.endsWith('orig1.jpg'));
          const keptOrig2 = bar.images222.some(x => x.src.endsWith('orig2.jpg'));
          const addedBf = bar.images222.length > 3;
          return { aLen: a.length, bLen: b.length, dedupeReqs, before3, after3, afterRecover, retryOk: retryRes.ok, repaired, keptOrig1, keptOrig2, addedBf };
        }""")
        assert res5['aLen'] > 0 and res5['bLen'] == res5['aLen'] and res5['dedupeReqs'] <= 2, res5
        assert res5['before3'] is False and res5['after3'] is True and res5['afterRecover'] is False, res5
        assert res5['retryOk'] is True and flaky_hits['n'] == 2, (res5, flaky_hits)
        assert res5['repaired'] is True and res5['keptOrig1'] and res5['keptOrig2'] and res5['addedBf'], res5
        print('PASS T6 in-flight dedupe, consecutive-error cooldown, single-slot repair and finite retry')

        # 6. Diagnostics Page Real Runtime Statistics (zero extra network requests)
        res6 = page.evaluate("""() => {
          const t = window.__t;
          t.gxt2029ResetMetrics();
          t.gxt2029RecordLoad(false, true);
          t.gxt2029RecordLoad(false, false);
          t.gxt2029RecordLoad(true, true);
          t.gxt2029RecordBackfill('xx0day.com', true, 320, false);
          t.gxt2029RecordBackfill('JAVStore', false, 180, true);
          t.gxt2029RecordFourSlot('1337x:901', 4);
          t.gxt2029RecordFourSlot('1337x:902', 2);
          window.__reqs.length = 0;
          t.openPanel();
          document.querySelector('[data-action="go-more"]')?.click();
          document.querySelector('[data-action="go-scans"]')?.click();
          const card = document.querySelector('[data-gxt2029-metrics]');
          const text = card?.textContent || '';
          const extraReqs = window.__reqs.length;
          document.querySelector('[data-action="reset-img-metrics"]')?.click();
          const afterReset = t.gxt2029MetricsSummary().raw;
          return { text, extraReqs, afterReset };
        }""")
        for needle in ['图片机制实际效果统计', '统计样本', '50.0% (1/2)', '66.7% (2/3)', 'xx0day.com：成功 1 次', '搜索异常：1 次', '图片加载失败：1 次']:
            assert needle in res6['text'], (needle, res6['text'])
        assert res6['extraReqs'] == 0, res6
        assert res6['afterReset']['displayAttempts'] == 0 and res6['afterReset']['backfillAttempts'] == 0, res6
        print('PASS T7 diagnostics page real runtime statistics with zero extra network requests')

        browser.close()
        print('ALL 6 RELEASE-2029 SUITES PASSED')

if __name__ == '__main__':
    run()
