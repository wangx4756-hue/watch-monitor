"""2.0.32-grok: compact dynamic slot buttons (no gray empty placeholders, collage always last, max 8),
strict deduplication (no Slot 5 duplicating Slot 1), and tasteful live working status pill."""
import base64
import re
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

SCRIPT = Path("watch-monitor.user.js")
raw = SCRIPT.read_text(encoding="utf-8")
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name mismatch"
assert re.search(r"// @version\s+2\.0\.33-grok\n", raw), "@version mismatch"
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.33-grok/watch-monitor.user.js" in raw

names = (
    "previewDisplayRoles2031,previewRoles221,gxt200PreviewControls,gxt2029MergeSlots,"
    "gxt2027Key,gxt2027StemKey,gxt2027SetStatus,gxt2029SetSlotState,gxt2027Loose,"
    "gxt2027Paint,gxt201MountPreview,GXT2032_MAX_SLOTS"
)
code = raw[: raw.rindex("})();")] + f"window.__t={{{names}}};}})();"

import struct, zlib

def make_png(w=200, h=200):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    raw = b"".join(b"\x00" + b"\x66\x99\xcc" * w for _ in range(h))
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")

PNG = make_png(200, 200)


def ok(msg):
    print("PASS", msg)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    def handle(route):
        url = route.request.url
        if url.endswith(".jpg") or url.endswith(".png") or ".jpg?" in url:
            return route.fulfill(status=200, content_type="image/png", body=PNG)
        return route.fulfill(
            status=200,
            content_type="text/html; charset=utf-8",
            body="<!doctype html><html><head><meta name='viewport' content='width=device-width'></head><body><div id='stage'></div></body></html>",
        )

    page.route("**/*", handle)

    def boot():
        page.goto("https://1337x.to/sort-search/demo/time/desc/1/", wait_until="domcontentloaded")
        page.evaluate(
            """()=>{
              window.__store = {};
              window.GM_getValue = (k, d) => (k in window.__store ? window.__store[k] : d);
              window.GM_setValue = (k, v) => { window.__store[k] = v; };
              window.GM_deleteValue = k => { delete window.__store[k]; };
              window.GM_listValues = () => Object.keys(window.__store);
              window.GM_addStyle = css => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); };
              window.GM_xmlhttpRequest = () => {};
            }"""
        )
        page.add_script_tag(content=code)

    boot()

    # ---------- T1: Compact dynamic buttons (NO gray empty buttons, collage ALWAYS last, max 8)
    def mount_case(cid, source, imgs):
        return page.evaluate(
            """async ([cid, source, imgs]) => {
              const stage = document.getElementById('stage');
              stage.replaceChildren();
              const host = document.createElement('div');
              host.id = 'case-' + cid;
              host.dataset.gxt201Record = source + ':' + cid;
              stage.append(host);
              const img = document.createElement('img');
              img.src = imgs[0].src;
              host.append(img);
              await img.decode();
              const item = {
                url: source === 'avsox' ? 'https://avsox.shop/cn/movie/' + cid : 'https://1337x.to/torrent/' + cid + '/demo/',
                source,
                scope: source === 'avsox' ? 'jp' : 'en',
                title: 'Demo Release ' + cid,
                slot: host,
              };
              window.__t.gxt200PreviewControls(item, imgs, host, img, null, undefined, 0, false, true);
              const bar = host.querySelector('[data-gxt200-preview-controls]');
              const slots = [...bar.querySelectorAll('[data-gxt-slot]')];
              return {
                labels: slots.map(b => b.textContent),
                disabledCount: slots.filter(b => b.disabled).length,
                roles: bar.roles2027().map(i => (i >= 0 ? bar.images222[i].src : '')),
              };
            }""",
            [cid, source, imgs],
        )

    H = "https://cdn.example.com/"

    # 1a: 2 images (cover + collage) -> ONLY ['1', '2'], slot 2 is collage, 全片 jumps to slot 2
    r2 = mount_case(
        "c2",
        "avsox",
        [
            {"src": H + "cover2.jpg", "type": "cover"},
            {"src": H + "sheet2_collage.jpg", "type": "full"},
        ],
    )
    assert r2["labels"] == ["1", "2"] and r2["disabledCount"] == 0, r2
    assert r2["roles"][1].endswith("sheet2_collage.jpg"), r2
    page.click('#case-c2 [data-jvs2017-mode="full"]')
    page.wait_for_function("document.querySelector('#case-c2 img').src.endsWith('sheet2_collage.jpg')")
    assert page.get_attribute('#case-c2 [data-gxt-slot="2"]', "aria-pressed") == "true"

    # 1b: 3 images (cover + 1 single + collage) -> ONLY ['1', '2', '3'], slot 3 is collage
    r3 = mount_case(
        "c3",
        "avsox",
        [
            {"src": H + "cover3.jpg", "type": "cover"},
            {"src": H + "sheet3_collage.jpg", "type": "full"},
            {"src": H + "still3_a.jpg", "type": "sample"},
        ],
    )
    assert r3["labels"] == ["1", "2", "3"] and r3["disabledCount"] == 0, r3
    assert r3["roles"][0].endswith("cover3.jpg")
    assert r3["roles"][1].endswith("still3_a.jpg")
    assert r3["roles"][2].endswith("sheet3_collage.jpg"), r3
    page.click('#case-c3 [data-jvs2017-mode="full"]')
    page.wait_for_function("document.querySelector('#case-c3 img').src.endsWith('sheet3_collage.jpg')")
    assert page.get_attribute('#case-c3 [data-gxt-slot="3"]', "aria-pressed") == "true"

    # 1c: 6 images (AVSOX cover + 4 official stills + JAVStore collage) -> 1..6, collage in slot 6
    r6 = mount_case(
        "c6",
        "avsox",
        [
            {"src": H + "av_cover.jpg", "type": "cover"},
            {"src": H + "jvs_sheet.jpg", "type": "full", "origin2027": "JAVStore"},
            {"src": H + "off_01.jpg", "type": "sample", "officialSample224": True, "origin2027": "1Pondo"},
            {"src": H + "off_02.jpg", "type": "sample", "officialSample224": True, "origin2027": "1Pondo"},
            {"src": H + "off_03.jpg", "type": "sample", "officialSample224": True, "origin2027": "1Pondo"},
            {"src": H + "off_04.jpg", "type": "sample", "officialSample224": True, "origin2027": "1Pondo"},
        ],
    )
    assert r6["labels"] == ["1", "2", "3", "4", "5", "6"] and r6["disabledCount"] == 0, r6
    assert r6["roles"][0].endswith("av_cover.jpg")
    assert r6["roles"][5].endswith("jvs_sheet.jpg"), r6
    page.click('#case-c6 [data-jvs2017-mode="full"]')
    page.wait_for_function("document.querySelector('#case-c6 img').src.endsWith('jvs_sheet.jpg')")
    assert page.get_attribute('#case-c6 [data-gxt-slot="6"]', "aria-pressed") == "true"

    # 1d: 10 images -> capped at 8 buttons 1..8 with collage in slot 8
    imgs10 = [{"src": H + "cov10.jpg", "type": "cover"}]
    for idx in range(1, 9):
        imgs10.append({"src": f"{H}still10_{idx}.jpg", "type": "sample"})
    imgs10.append({"src": H + "sheet10_collage.jpg", "type": "full"})
    r10 = mount_case("c10", "avsox", imgs10)
    assert r10["labels"] == ["1", "2", "3", "4", "5", "6", "7", "8"] and r10["disabledCount"] == 0, r10
    assert r10["roles"][0].endswith("cov10.jpg")
    assert r10["roles"][7].endswith("sheet10_collage.jpg"), r10
    ok("T1 compact dynamic buttons (2/3/6/10->8), zero gray empty buttons, collage always last")

    # ---------- T2: Strict deduplication (eliminate Slot 5 duplicating Slot 1)
    dedupe_res = page.evaluate(
        """() => {
          const t = window.__t;
          const item = { url: 'https://1337x.to/torrent/901/demo/', source: '1337x', scope: 'en', title: 'Demo 26 12 30' };
          // Case A: Origin has cover + 2 singles; xx0day has duplicate cover (different host) + collage
          const originA = [
            { src: 'https://host-a.example.com/release_alpha_2026_cover.jpg', type: 'cover' },
            { src: 'https://host-a.example.com/scene_still_01.jpg', type: 'sample' },
            { src: 'https://host-a.example.com/scene_still_02.jpg', type: 'sample' },
          ];
          const xxA = [
            { src: 'https://xx0day.example.com/wp-content/uploads/dup_cover.jpg', type: 'cover', fallback2012: true, fb2016Source: 'xx0day-post' },
            { src: 'https://xx0day.example.com/wp-content/uploads/release_collage_4x4.jpg', type: 'full', fallback2012: true, fb2016Source: 'xx0day-post' },
          ];
          const mergedA = t.gxt2029MergeSlots(originA, xxA, item);
          const rolesA = t.previewDisplayRoles2031(mergedA, item).map(i => mergedA[i].src);

          // Case B: Origin has 4 singles (no collage); xx0day provides true collage -> stays 4 slots, NO slot 5
          const originB = [
            { src: 'https://host-a.example.com/b_s1.jpg', type: 'sample' },
            { src: 'https://host-a.example.com/b_s2.jpg', type: 'sample' },
            { src: 'https://host-a.example.com/b_s3.jpg', type: 'sample' },
            { src: 'https://host-a.example.com/b_s4.jpg', type: 'sample' },
          ];
          const xxB = [
            { src: 'https://xx0day.example.com/b_sheet.jpg', type: 'full', fallback2012: true, fb2016Source: 'xx0day-post' },
          ];
          const mergedB = t.gxt2029MergeSlots(originB, xxB, item);
          const rolesB = t.previewDisplayRoles2031(mergedB, item).map(i => mergedB[i].src);

          // Case C: Key + stem dedupe across query params, WP size suffix, imgbox _t/_o, and cross-host identical stem
          const kQuery = t.gxt2027Key('https://cdn.example.com/pic1.jpg?w=800&ssl=1') === t.gxt2027Key('https://cdn.example.com/pic1.jpg');
          const kWp = t.gxt2027Key('https://cdn.example.com/hero-600x400.jpg') === t.gxt2027Key('https://cdn.example.com/hero.jpg');
          const kImgbox = t.gxt2027Key('https://thumbs2.imgbox.com/aa/bb/xyz123_t.jpg') === t.gxt2027Key('https://images2.imgbox.com/aa/bb/xyz123_o.jpg');
          const kStem = t.gxt2027StemKey('https://host1.example.com/studio_episode_2026_12_30_main.jpg')
            === t.gxt2027StemKey('https://host2.example.com/uploads/studio_episode_2026_12_30_main-800x450.jpg');
          const kGeneric = t.gxt2027StemKey('https://host1.example.com/001.jpg') === '';

          return { rolesA, rolesB, kQuery, kWp, kImgbox, kStem, kGeneric };
        }"""
    )
    assert len(dedupe_res["rolesA"]) == 4, dedupe_res
    assert not any("dup_cover.jpg" in u for u in dedupe_res["rolesA"]), dedupe_res
    assert dedupe_res["rolesA"][3].endswith("release_collage_4x4.jpg"), dedupe_res
    assert len(dedupe_res["rolesB"]) == 4 and dedupe_res["rolesB"][3].endswith("b_sheet.jpg"), dedupe_res
    assert all(dedupe_res[k] for k in ("kQuery", "kWp", "kImgbox", "kStem", "kGeneric")), dedupe_res
    ok("T2 strict dedupe eliminates Slot 5 duplicate cover & keeps 1337x backfill within 4 slots")

    # ---------- T3: Tasteful live working status pill (.gxt2027-note)
    pill_res = page.evaluate(
        """async () => {
          const t = window.__t;
          const css = [...document.querySelectorAll('style')].map(s => s.textContent).join(' ');
          const hasCss = css.includes('@keyframes gxt2032Pulse')
            && css.includes('.gxt2027-note.is-working-origin')
            && css.includes('.gxt2027-note.is-working-backfill')
            && css.includes('.gxt2027-note.is-done-backfill');

          const stage = document.getElementById('stage');
          stage.replaceChildren();
          const host = document.createElement('div');
          host.dataset.gxt201Record = '1337x:950';
          stage.append(host);

          // 3a: Origin loading loose pill
          t.gxt2027Loose(host, '原站加载中');
          const n1 = host.querySelector('[data-gxt2027-note]');
          const originClasses = n1 ? [...n1.classList] : [];
          const originText = n1 ? n1.textContent : '';

          // 3b: Mount bar with backfilled image, simulate backfill running -> done -> error -> empty
          const img = document.createElement('img');
          img.src = 'https://cdn.example.com/pill_fb.jpg';
          host.append(img);
          await img.decode();
          const item = { url: 'https://1337x.to/torrent/950/demo/', source: '1337x', scope: 'en', title: 'Demo Pill', slot: host };
          const list = [
            { src: 'https://cdn.example.com/pill_fb.jpg', type: 'cover', fallback2012: true, fb2016Source: 'xx0day-post' },
            { src: 'https://cdn.example.com/pill_s1.jpg', type: 'sample', fallback2012: true, fb2016Source: 'xx0day-post' },
            { src: 'https://cdn.example.com/pill_s2.jpg', type: 'sample', fallback2012: true, fb2016Source: 'xx0day-post' },
            { src: 'https://cdn.example.com/pill_sheet.jpg', type: 'full', fallback2012: true, fb2016Source: 'xx0day-post' },
          ];
          t.gxt200PreviewControls(item, list, host, img, null, undefined, 0, false, true);

          t.gxt2029SetSlotState(item, -1, '补图中 · xx0day.com', '查询中');
          const nWork = host.querySelector('[data-gxt2027-note]');
          const bfClasses = nWork ? [...nWork.classList] : [];
          const bfText = nWork ? nWork.textContent : '';

          // Transition to done: must stop pulsing and show quiet source label
          t.gxt2029SetSlotState(item, -1, '', '完成');
          const nDone = host.querySelector('[data-gxt2027-note]');
          const doneClasses = nDone ? [...nDone.classList] : [];
          const doneText = nDone ? nDone.textContent : '';

          // Error & empty result loose checks (no pulsing)
          t.gxt2027Loose(host, '搜索异常');
          const errClasses = [...host.querySelector('[data-gxt2027-note]').classList];
          t.gxt2027Loose(host, '未找到');
          const emptyClasses = [...host.querySelector('[data-gxt2027-note]').classList];

          return { hasCss, originClasses, originText, bfClasses, bfText, doneClasses, doneText, errClasses, emptyClasses };
        }"""
    )
    assert pill_res["hasCss"], pill_res
    assert "is-working-origin" in pill_res["originClasses"] and "is-working-backfill" not in pill_res["originClasses"], pill_res
    assert pill_res["originText"] == "原站加载中", pill_res
    assert "is-working-backfill" in pill_res["bfClasses"] and "is-working-origin" not in pill_res["bfClasses"], pill_res
    assert "补图中 · xx0day.com" in pill_res["bfText"], pill_res
    assert "is-done-backfill" in pill_res["doneClasses"], pill_res
    assert "is-working-origin" not in pill_res["doneClasses"] and "is-working-backfill" not in pill_res["doneClasses"], pill_res
    assert pill_res["doneText"] == "补图 · xx0day.com", pill_res
    assert "is-error" in pill_res["errClasses"] and "is-working-backfill" not in pill_res["errClasses"], pill_res
    assert "is-empty-result" in pill_res["emptyClasses"] and "is-working-backfill" not in pill_res["emptyClasses"], pill_res
    ok("T3 live working status pill (origin blue pulse -> backfill amber pulse -> quiet done/error/empty)")

    assert not errors, f"page errors: {errors}"
    browser.close()

print("ALL 2.0.33-grok TESTS PASSED")
