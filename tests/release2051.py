"""2.0.51-grok: Regression suite covering all 4 approved items."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw), "@name must stay unchanged"
assert re.search(r"// @version\s+2\.0\.60-grok\n", raw), "@version must be 2.0.60-grok"
assert re.search(r"// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.60-grok/watch-monitor\.user\.js\n", raw)
assert re.search(r"// @downloadURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.60-grok/watch-monitor\.user\.js\n", raw)

# Item 1 source check: .gxt-jp-studio-tag & .gxt-jp-title-line completely removed
assert "gxt-jp-studio-tag" not in raw, ".gxt-jp-studio-tag must be removed"
assert "gxt-jp-title-line" not in raw, ".gxt-jp-title-line must be removed"
assert "jpStudioTag" not in raw, "jpStudioTag must be removed"

cut = raw.rindex("})();")
names = [
    "openPanel",
    "loadState",
    "saveState",
    "openWatchDetail",
    "unreadListRowHtml",
    "watchPageMatchesSource",
    "sourcePageUrl",
    "watchNavigationUrl",
    "gxt223ApplySite",
    "FC2_BACKUP_URL",
    "isSukebeiFc2Item",
    "orderSukebeiFc2Slots",
    "gxt2032ApplyNoteClass",
    "gxt250MagnetPillInfo",
    "gxt200PreviewControls",
    "previewDisplayRoles2031",
]
code = raw[:cut] + "window.t={" + ",".join(names) + "};" + raw[cut:]


def ok(msg):
    print("PASS", msg)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)

    # --- Items 1, 2, 3 in panel context ---
    page = browser.new_page()
    page.route("**/*", lambda route: route.fulfill(content_type="text/html", body="<body>demo</body>"))
    page.goto("https://javdb.com/")
    page.evaluate(SETUP, 1)
    page.add_script_tag(content=code)

    # Item 1: JP series detail view renders title cleanly without .gxt-jp-studio-tag
    res1 = page.evaluate("""() => {
      const st = t.loadState();
      st.watchlist = [
        { catId: 'jp_series', region: 'jp', name: '一本道', keyword: '1pondo' },
        { catId: 'jp_series', region: 'jp', name: 'FC2', keyword: 'FC2' },
      ];
      st.items = {
        'avsox:122626_001': {
          id: 'avsox:122626_001',
          source: 'avsox',
          region: 'jp',
          title: '122626_001 テスト作品',
          url: 'https://avsox.shop/cn/movie/122626_001',
          keys: ['jp::一本道'],
          seen: false,
          isNew: true,
          date: '2026-12-26',
          size: '2.5 GB',
        }
      };
      t.saveState(st);
      t.openPanel();
      t.openWatchDetail('jp::一本道', 'all');
      const item = st.items['avsox:122626_001'];
      const rowHtml = t.unreadListRowHtml({ primary: item, items: [item] }, st, { items: {}, prefs: {} }, false);
      const wrap = document.createElement('div');
      wrap.innerHTML = rowHtml;
      return {
        hasStudioTag: !!wrap.querySelector('.gxt-jp-studio-tag'),
        hasTitleLine: !!wrap.querySelector('.gxt-jp-title-line'),
        titleText: wrap.querySelector('.gxt-item-title')?.textContent || '',
      };
    }""")
    assert res1["hasStudioTag"] is False and res1["hasTitleLine"] is False, res1
    assert "122626_001" in res1["titleText"], res1
    ok("Item 1: .gxt-jp-studio-tag and .gxt-jp-title-line cleanly removed")

    # Item 2: Pre-2.0.50 pill/small-label fonts restored while keeping 3-color pill themes
    res2 = page.evaluate("""() => {
      const root = document.getElementById('gxt-root');
      const probe = document.createElement('div');
      probe.innerHTML = `
        <div class="gxt-sub" id="p-sub">sub</div>
        <span class="gxt-count" id="p-count">12</span>
        <div class="gxt-item-meta" id="p-meta"><span class="gxt-pill" id="p-pill">AVSOX</span></div>
        <span class="gxt-magnet-state is-ready" id="p-mag">有磁力</span>
        <span class="gxt-magnet-state is-wait" id="p-mag-wait">待核对</span>
        <span class="gxt-magnet-state is-none" id="p-mag-none">未收录</span>
      `;
      root.appendChild(probe);

      const note = document.createElement('div');
      note.className = 'gxt2027-note';
      note.textContent = '补图完成 · JAVStore';
      t.gxt2032ApplyNoteClass(note, 'done-backfill');
      document.body.appendChild(note);

      const noteErr = document.createElement('div');
      noteErr.className = 'gxt2027-note is-error';
      document.body.appendChild(noteErr);

      const gs = id => getComputedStyle(document.getElementById(id));
      return {
        subFs: gs('p-sub').fontSize,
        countFs: gs('p-count').fontSize,
        metaFs: gs('p-meta').fontSize,
        pillFs: gs('p-pill').fontSize,
        magFs: gs('p-mag').fontSize,
        magFw: gs('p-mag').fontWeight,
        magBg: gs('p-mag').backgroundColor,
        magWaitBg: gs('p-mag-wait').backgroundColor,
        magNoneBg: gs('p-mag-none').backgroundColor,
        noteFs: getComputedStyle(note).fontSize,
        noteBg: getComputedStyle(note).backgroundColor,
        noteErrBg: getComputedStyle(noteErr).backgroundColor,
      };
    }""")
    assert res2["subFs"] == "13px", res2
    assert res2["countFs"] == "13px", res2
    assert res2["metaFs"] in ("12.5px", "13px"), res2
    assert res2["pillFs"] == "12px", res2
    assert res2["magFs"] == "16px" and int(res2["magFw"]) >= 700, res2
    assert res2["magBg"] == "rgb(228, 248, 239)", res2  # #e4f8ef green
    assert res2["magWaitBg"] == "rgb(254, 243, 199)", res2  # #fef3c7 amber
    assert res2["magNoneBg"] == "rgb(241, 245, 249)", res2  # #f1f5f9 gray
    assert res2["noteFs"] == "11px", res2
    assert res2["noteBg"] == "rgb(228, 248, 239)", res2
    assert res2["noteErrBg"] == "rgb(254, 243, 199)", res2
    assert "font-size:13px;line-height:1.35" in raw, "115 toggle pill should restore 13px font"
    ok("Item 2: Pre-2.0.50 pill/small-label fonts restored while keeping v2.0.50 3-color pill themes")

    # Item 3: FC2 defaults to and accepts Sukebei URL under AVSOX global JP source
    res3 = page.evaluate("""() => {
      const st = t.loadState();
      st.scanSources = { ...(st.scanSources || {}), jp: 'avsox' };
      const fc2 = { catId: 'jp_series', region: 'jp', name: 'FC2', keyword: 'FC2' };
      const other = { catId: 'jp_series', region: 'jp', name: '一本道', keyword: '1pondo' };
      const sukUrl = 'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0';
      const customSukUrl = 'https://sukebei.nyaa.si/?q=fc2-ppv&f=0&c=0_0';

      const defaultNav = t.watchNavigationUrl(st, fc2);
      const fc2Matches = t.watchPageMatchesSource(sukUrl, 'avsox', st, fc2);
      const otherMatches = t.watchPageMatchesSource('https://1337x.to/search/1pondo/1/', 'avsox', st, other);

      // Save custom Sukebei URL on FC2 under avsox source via gxt223ApplySite
      t.gxt223ApplySite(fc2, st, 'avsox', 'FC2', customSukUrl);
      const savedRead = t.sourcePageUrl(st, fc2);
      const navAfterSave = t.watchNavigationUrl(st, fc2);

      // Non-FC2 entry must still reject unrelated non-Sukebei host under avsox
      let otherRejected = false;
      try { t.gxt223ApplySite(other, st, 'avsox', '1pondo', 'https://1337x.to/search/1pondo/1/'); }
      catch { otherRejected = true; }

      return { defaultNav, fc2Matches, otherMatches, savedRead, navAfterSave, otherRejected, backup: t.FC2_BACKUP_URL };
    }""")
    assert res3["defaultNav"] == "https://sukebei.nyaa.si/?q=fc2&f=0&c=2_2", res3
    assert res3["fc2Matches"] is True and res3["otherMatches"] is False, res3
    assert res3["savedRead"] == "https://sukebei.nyaa.si/?q=fc2-ppv&f=0&c=0_0", res3
    assert res3["navAfterSave"] == "https://sukebei.nyaa.si/?q=fc2-ppv&f=0&c=0_0", res3
    assert res3["otherRejected"] is True, res3
    ok("Item 3: FC2 defaults to and accepts Sukebei URL under AVSOX while non-FC2 entries still validate strictly")

    # Item 4: Sukebei FC2 detection & standard Japanese slot ordering [cover, ...stills, collage]
    res4 = page.evaluate("""() => {
      const fc2Item = { scope: 'sukebei', source: 'sukebei', url: 'https://sukebei.nyaa.si/view/999001', title: 'FC2-PPV-4601234 美人素人' };
      const nonFc2Suk = { scope: 'sukebei', source: 'sukebei', url: 'https://sukebei.nyaa.si/view/999002', title: 'SSIS-123 Something' };
      const nonSukFc2 = { scope: 'jp', source: 'avsox', url: 'https://avsox.shop/cn/movie/fc2-4601234', title: 'FC2-PPV-4601234 美人素人' };

      const originImages = [
        { src: 'https://img.example.com/origin_sheet_contact.jpg', thumb: 'https://img.example.com/origin_sheet_contact.jpg', link: 'https://img.example.com/origin_sheet_contact.jpg', type: 'full', hint: 'contact sheet' },
        { src: 'https://img.example.com/origin_still1.jpg', thumb: 'https://img.example.com/origin_still1.jpg', link: 'https://img.example.com/origin_still1.jpg', type: 'sample' },
      ];
      const providerWithCollage = {
        url: 'https://javstore.net/4601234-fc2-ppv-4601234-pn.html',
        coverOriginal224: { src: 'https://fc2db.com/img/4601234_cover.jpg', thumb: 'https://fc2db.com/img/4601234_cover.jpg', link: 'https://fc2db.com/articles/4601234', type: 'cover', source: 'fc2db' },
        originals: [
          { src: 'https://fc2db.com/img/4601234_s1.jpg', thumb: 'https://fc2db.com/img/4601234_s1.jpg', link: 'https://fc2db.com/articles/4601234', type: 'sample', source: 'fc2db' },
          { src: 'https://fc2db.com/img/4601234_s2.jpg', thumb: 'https://fc2db.com/img/4601234_s2.jpg', link: 'https://fc2db.com/articles/4601234', type: 'sample', source: 'fc2db' },
        ],
        collage: 'https://pixhost.cc/images/4601234_jvs_collage.jpg',
      };
      const ordered1 = t.orderSukebeiFc2Slots(originImages, providerWithCollage, fc2Item);
      const roles1 = t.previewDisplayRoles2031(ordered1, fc2Item);

      // Fallback case: provider has NO collage -> valid Sukebei origin collage becomes last slot
      const providerNoCollage = {
        url: 'https://fc2db.com/articles/4601234',
        coverOriginal224: providerWithCollage.coverOriginal224,
        originals: [providerWithCollage.originals[0]],
        collage: '',
      };
      const ordered2 = t.orderSukebeiFc2Slots(originImages, providerNoCollage, fc2Item);

      // Max 8 slots cap check
      const manyStills = Array.from({ length: 12 }, (_, i) => ({
        src: 'https://fc2db.com/img/4601234_extra_' + i + '.jpg',
        thumb: 'https://fc2db.com/img/4601234_extra_' + i + '.jpg',
        link: 'https://fc2db.com/articles/4601234',
        type: 'sample',
      }));
      const ordered3 = t.orderSukebeiFc2Slots(originImages, { ...providerWithCollage, originals: manyStills }, fc2Item);

      return {
        isFc2Suk: t.isSukebeiFc2Item(fc2Item),
        isNonFc2Suk: t.isSukebeiFc2Item(nonFc2Suk),
        isNonSukFc2: t.isSukebeiFc2Item(nonSukFc2),
        o1Srcs: ordered1.map(x => x.src),
        o1FirstType: ordered1[0]?.type,
        o1LastType: ordered1.at(-1)?.type,
        o1LastLocked: !!ordered1.at(-1)?.fourthLock224,
        roles1Len: roles1.length,
        roles1First: ordered1[roles1[0]]?.src,
        roles1Last: ordered1[roles1.at(-1)]?.src,
        o2First: ordered2[0]?.src,
        o2Last: ordered2.at(-1)?.src,
        o2LastType: ordered2.at(-1)?.type,
        o3Len: ordered3.length,
        o3First: ordered3[0]?.src,
        o3Last: ordered3.at(-1)?.src,
      };
    }""")
    assert res4["isFc2Suk"] is True and res4["isNonFc2Suk"] is False and res4["isNonSukFc2"] is False, res4
    assert res4["o1Srcs"][0] == "https://fc2db.com/img/4601234_cover.jpg", res4
    assert res4["o1Srcs"][-1] == "https://pixhost.cc/images/4601234_jvs_collage.jpg", res4
    assert res4["o1FirstType"] == "cover" and res4["o1LastType"] == "full" and res4["o1LastLocked"] is True, res4
    assert res4["roles1First"] == "https://fc2db.com/img/4601234_cover.jpg", res4
    assert res4["roles1Last"] == "https://pixhost.cc/images/4601234_jvs_collage.jpg", res4
    assert res4["o2First"] == "https://fc2db.com/img/4601234_cover.jpg", res4
    assert res4["o2Last"] == "https://img.example.com/origin_sheet_contact.jpg" and res4["o2LastType"] == "full", res4
    assert res4["o3Len"] == 8 and res4["o3First"] == "https://fc2db.com/img/4601234_cover.jpg" and res4["o3Last"] == "https://pixhost.cc/images/4601234_jvs_collage.jpg", res4
    ok("Item 4: Sukebei FC2 backfill orders slots as [cover, ...stills, collage] (max 8, JVS/Blogjav preferred, origin fallback)")

    browser.close()

print("ALL 2.0.51-grok TESTS PASSED")
