"""2.0.51-grok: AVSOX magnet verification and 115-friendly ranking.
Real cases from the user's review screenshots (123126_001 1Pondo, 123026-001 Caribbeancom)."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2\.0\.55-grok\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.55-grok/watch-monitor.user.js" in raw
assert "v2.0.48-grok" not in raw

cut = raw.rindex("})();")
names = ["gxt239MatchEvidence", "reviewReason221", "gxt230ReviewRows", "gxt228Choose", "gxt239PublisherInfo", "gxt2018Minimal"]
code = raw[:cut] + "window.t={" + ",".join(names) + "};" + raw[cut:]

H = "magnet:?xt=urn:btih:"

def ok(name):
    print("PASS", name)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    page = browser.new_page()
    page.route("**/*", lambda route: route.fulfill(content_type="text/html", body="<body>demo</body>"))
    page.goto("https://javdb.com/")
    page.evaluate(SETUP, 1)
    page.add_script_tag(content=code)
    t = lambda expr: page.evaluate(expr)

    item1 = {"source": "avsox", "region": "jp", "title": "123126_001 海の幸も和服の似合う痴女も美味！ これが女体盛りだ！ 2026-12-31"}
    good_hd = "+++ 123126_001-1PON 一本道 海の幸も和服の似合う痴女も美味！ これが女体盛りだ！"
    good_720 = "[MP4/720p] 123126_001-1PON 一本道 海の幸も和服の似合う痴女も美味！ これが女体盛りだ！"
    bad_carib = "+++ 123126-001-CARIB カリビアンコム 帰省してきた発情期の痴女に搾精されまくった一泊二日"
    bad_carib720 = "[MP4/720p] 123126-001-CARIB カリビアンコム 帰省してきた発情期の痴女に搾精されまくった一泊二日"
    bad_spam = "[94yp.com 附近真人] 001 これが女体盛りだ 海の幸も和服の似合う痴女も美味 [泷泽萝拉][吉泽明步][在线直看 fyy8.com]"

    def decision(item, title):
        return page.evaluate("([i,r])=>t.gxt239MatchEvidence(i,r,'magnet')", [item, {"source": "sukebei", "title": title}])

    def review(item, title):
        return page.evaluate("([i,r])=>{const d=t.gxt239MatchEvidence(i,r,'magnet');return {reason:t.reviewReason221(i,r,d),rows:t.gxt230ReviewRows(i,[r],'magnet').length}}", [item, {"source": "sukebei", "title": title}])

    assert decision(item1, good_hd)["ok"] is True, decision(item1, good_hd)
    assert decision(item1, good_720)["ok"] is True, decision(item1, good_720)
    assert decision(item1, "[Uncensored] " + good_hd)["ok"] is True
    ok("123126_001 auto-passes the 1PON full titles")

    for bad in (bad_carib, bad_carib720):
        assert decision(item1, bad)["ok"] is False, bad
        rv = review(item1, bad)
        assert rv["reason"] == "" and rv["rows"] == 0, (bad, rv)
    assert decision(item1, bad_spam)["ok"] is False
    ok("123126_001 rejects hyphen CARIB titles and the 94yp repost")

    item2 = {"source": "avsox", "region": "jp", "title": "123026-001 社長秘書のお仕事 Vol.13 2026-12-30"}
    assert decision(item2, "123026-001-CARIB")["ok"] is True, decision(item2, "123026-001-CARIB")
    for bad in ("123026_001", "123026_001-1PON"):
        assert decision(item2, bad)["ok"] is False, (bad, decision(item2, bad))
        rv = review(item2, bad)
        assert rv["reason"] == "" and rv["rows"] == 0, (bad, rv)
    ok("123026-001 auto-passes 123026-001-CARIB and rejects underscore 1PON rows")

    assert page.evaluate("t.gxt239PublisherInfo('123126_001-1PON')")["brand"] == "1pondo"
    assert page.evaluate("t.gxt239PublisherInfo('123026-001-CARIB')")["brand"] == "caribbeancom"
    assert page.evaluate("t.gxt239PublisherInfo('121426_001-CARIBPR')")["brand"] == "caribbeancompr"
    assert page.evaluate("t.gxt239PublisherInfo('121426_001 カリビアンコムプレミアム')")["brand"] == "caribbeancompr"
    assert page.evaluate("t.gxt239PublisherInfo('010126_100-PACO')")["brand"] == "pacopacomama"
    assert page.evaluate("t.gxt239PublisherInfo('010126_01-10MU')")["brand"] == "10musume"
    assert page.evaluate("t.gxt2018Minimal('123026-001-CARIB')") is True
    ok("studio suffixes 1PON/CARIB/CARIBPR/PACO/10MU are recognized")

    def choose(item, rows):
        return page.evaluate("([i,r])=>{const c=t.gxt228Choose(i,r,'magnet',()=>true);return {title:c.row&&c.row.title,size:c.row&&c.row.size,ambiguous:c.ambiguous}}", [item, rows])

    def row(title, size, seeds, h, source="sukebei"):
        return {"source": source, "title": title, "size": size, "seeds": seeds, "magnet": H + h * 40}

    picked = choose(item1, [
        row(good_hd, "2.79 GB", 251, "a"),
        row(good_720, "0.67 GB", 900, "b"),
    ])
    assert picked["title"] == good_hd and picked["ambiguous"] is False, picked
    ok("unlabeled 2.79 GB HD beats 720p 0.67 GB even with fewer seeds")

    picked = choose(item1, [
        row(good_720, "0.67 GB", 900, "b"),
        row("[1080p] " + good_hd, "1.40 GB", 1, "c"),
        row(good_hd, "2.79 GB", 5, "a"),
    ])
    assert picked["title"].startswith("[1080p]"), picked
    ok("explicit 1080p ranks above unlabeled full-movie size")

    picked = choose(item1, [
        row("tiny " + good_hd, "0.20 GB", 999, "d"),
        row("medium " + good_hd, "0.90 GB", 1, "e"),
    ])
    assert picked["title"].startswith("medium"), picked
    picked = choose(item1, [
        row("tiny " + good_hd, "0.20 GB", 999, "d"),
        row(good_720, "0.67 GB", 1, "b"),
    ])
    assert picked["title"] == good_720, picked
    ok("tiny files under 300 MB rank last")

    picked = choose(item1, [
        row("btsow " + good_hd, "", 1, "f", "btsow"),
        row("sukebei " + good_hd, "", 1, "g", "sukebei"),
    ])
    assert picked["ambiguous"] is False and picked["title"], picked
    ok("verified unlabeled candidates without size are ranked, not left ambiguous")

    browser.close()

print("ALL 2.0.51-grok TESTS PASSED")
