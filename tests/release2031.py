"""2.0.31-grok: site-wide useless image elimination (rule + cross-post auto-blacklist),
dynamic 5-6 slot buttons on demand, dimension/aspect-ratio-aware Slot 4 collage protection,
and JP uncensored official public sample stills for missing AVSOX Slot 2/3.
Offline Chromium, non-adult SVG fixtures."""
import json, re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2\.0\.49-grok\n", raw)
assert re.search(r"// @updateURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.49-grok/watch-monitor\.user\.js\n", raw)
assert re.search(r"// @downloadURL\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.49-grok/watch-monitor\.user\.js\n", raw)
names = "gxt2027Noise,gxt2031IsSiteNoise,gxt2031TrackList,gxt2031SiteNoiseStore,previewRoles221,previewDisplayRoles2031,gxt2031IsCollageByDim,isSheetOrDim2031,gxt2029MergeSlots,knownOfficialStills,knownOfficialStillsSpec,jvs2017Resolve,gxt2027Origin,gxt2027AnySite,gxt200PreviewControls,jvs2017MountReady"
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

GM = """()=>{window.gm=[];window.gmMode="none";window.gmDelay=50;
window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  if(o.responseType==="blob")return o.onerror({});
  const u=new URL(o.url);
  if(u.hostname.endsWith("xx0day.com")){
   let body="<html><body>nothing</body></html>";
   if(gmMode==="singles-only"){
    if(u.search.includes("s="))body=`<html><body><a href="https://xx0day.com/demosite-26-12-01-alice-xxx/">Demosite</a></body></html>`;
    else body=`<div class="entry-content"><img src="https://img3.pixhost.cc/images/99/bf_single1.jpg"><img src="https://img3.pixhost.cc/images/99/bf_single2.jpg"></div>`;
   }else if(gmMode==="with-collage"){
    if(u.search.includes("s="))body=`<html><body><a href="https://xx0day.com/demosite-26-12-01-alice-xxx/">Demosite</a></body></html>`;
    else body=`<div class="entry-content"><img src="https://img3.pixhost.cc/images/99/bf_single1.jpg"><img src="https://img3.pixhost.cc/images/99/bf_collage.jpg"></div>`;
   }
   return o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("caribbeancom.com")&&u.pathname.includes("/images/l/")){
   return o.onload({status:200,responseText:"",finalUrl:o.url,responseHeaders:"content-type: image/jpeg"});
  }
  if(u.hostname.endsWith("1pondo.tv")&&u.pathname.includes("/movie_gallery/")){
   const body=JSON.stringify({MovieID:"123026_001",Rows:[
    {Img:"movie_gallery/sample/123026_001/pub1.jpg",Protected:false},
    {Img:"movie_gallery/sample/123026_001/pub2.jpg",Protected:false},
    {Img:"movie_gallery/member/123026_001/priv1.jpg",Protected:true}
   ]});
   return o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("pacopacomama.com")&&u.pathname.includes("/movie_gallery/")){
   const body=JSON.stringify({MovieID:"123026_100",Rows:[
    {Img:"movie_gallery/sample/123026_100/p1.jpg",Protected:false},
    {Img:"movie_gallery/sample/123026_100/p2.jpg",Protected:false},
    {Img:"movie_gallery/member/123026_100/pm.jpg",Protected:true}
   ]});
   return o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("10musume.com")&&u.pathname.includes("/movie_gallery/")){
   const body=JSON.stringify({MovieID:"123026_01",Rows:[
    {Img:"movie_gallery/sample/123026_01/m1.jpg",Protected:false},
    {Img:"movie_gallery/sample/123026_01/m2.jpg",Protected:false},
    {Img:"movie_gallery/member/123026_01/mm.jpg",Protected:true}
   ]});
   return o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.endsWith("javstore.net")||u.hostname.endsWith("blogjav.net")){
   return o.onload({status:200,responseText:"<html><body></body></html>",finalUrl:o.url,responseHeaders:""});
  }
  o.onerror({});
 },gmDelay);return {abort(){}};};}"""

TITLE = "Demosite 26 12 01 Alice 1080p"
FOUR_TALL = (
    '<img src="https://img.example.com/t1_01.jpg">'
    '<img src="https://img.example.com/t1_02.jpg">'
    '<img src="https://img.example.com/t1_03.jpg">'
    '<a href="https://img.example.com/04_tall.jpg"><img src="https://img.example.com/04_tall.jpg"></a>'
)
FOUR_GRID = (
    '<img src="https://img.example.com/t2_01.jpg">'
    '<img src="https://img.example.com/t2_02.jpg">'
    '<img src="https://img.example.com/t2_03.jpg">'
    '<a href="https://img.example.com/04_grid.jpg"><img src="https://img.example.com/04_grid.jpg"></a>'
)
FOUR_STILL = (
    '<img src="https://img.example.com/t3_01.jpg">'
    '<img src="https://img.example.com/t3_02.jpg">'
    '<img src="https://img.example.com/t3_03.jpg">'
    '<a href="https://img.example.com/04_still.jpg"><img src="https://img.example.com/04_still.jpg"></a>'
)
FIVE_IMGS = "".join(f'<img src="https://img.example.com/f{i}.jpg">' for i in range(1, 6))
EIGHT_IMGS = "".join(f'<img src="https://img.example.com/e{i}.jpg">' for i in range(1, 9))
details = {801: FOUR_TALL, 802: FOUR_GRID, 803: FOUR_STILL, 804: FOUR_STILL, 805: FIVE_IMGS, 806: EIGHT_IMGS}
rows = {}
hits, errors = [], []

def serve(r):
    u = urlsplit(r.request.url); path = u.path
    hits.append(r.request.url)
    if re.search(r"\.(jpg|png)$", path):
        if path.endswith("04_tall.jpg") or "collage" in path:
            w, h = 800, 1400
        elif path.endswith("04_grid.jpg"):
            w, h = 2000, 1500
        else:
            w, h = 800, 450
        return r.fulfill(content_type="image/svg+xml", body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>')
    if path.startswith("/torrent/"):
        i = int(path.split("/")[2])
        return r.fulfill(content_type="text/html", body='<div id="description">' + details.get(i, "<p>none</p>") + "</div>")
    if "listing" in path:
        body = "".join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">{TITLE} Part{i}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 30th 26</td></tr>' for i in rows)
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

def ok(name): print("PASS", name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(10000)
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))
    def boot(store=None, url="https://1337x.to/", mode=None):
        p.goto(url); p.evaluate(SETUP, 0); p.evaluate(GM)
        if store: p.evaluate("s=>window.store=s", store)
        if mode: p.evaluate("m=>gmMode=m", mode)
        p.add_script_tag(content=code); p.wait_for_function("!!window.t")
    ev = p.evaluate

    # T1: Rule-based useless image filtering + cross-post site-wide repeating URL auto-blacklist
    boot()
    t1 = ev("""()=>{
      const noise = [
        "https://img.example.com/download_btn.png",
        "https://img.example.com/hr_divider.png",
        "https://img.example.com/vip_banner.jpg",
        "https://img.example.com/uploader_signature.jpg",
        "https://img.example.com/qrcode_01.png",
        "https://img.example.com/buttons/donate_now.png",
        "https://img.example.com/separator.gif"
      ].map(u => t.gxt2027Noise(u));
      const keep = [
        "https://img.example.com/scene_with_watermark.jpg",
        "https://img.example.com/still_with_logo_01.jpg",
        "https://img.example.com/01.jpg"
      ].map(u => t.gxt2027Noise(u));
      const rep = "https://img.example.com/anon_fixed_999.jpg";
      const itemA = {source:"1337x", url:"https://1337x.to/torrent/901/a/"};
      const itemB = {source:"1337x", url:"https://1337x.to/torrent/902/b/"};
      const listA = [{src:rep},{src:"https://img.example.com/a1.jpg"},{src:"https://img.example.com/a2.jpg"},{src:"https://img.example.com/a3.jpg"},{src:"https://img.example.com/a_sheet.jpg",type:"full"}];
      const listB = [{src:rep},{src:"https://img.example.com/b1.jpg"},{src:"https://img.example.com/b2.jpg"},{src:"https://img.example.com/b3.jpg"},{src:"https://img.example.com/b_sheet.jpg",type:"full"}];
      t.gxt2031TrackList(itemA, listA);
      const rA1 = t.previewRoles221(listA, itemA).map(i=>i<0?null:listA[i].src);
      t.gxt2031TrackList(itemB, listB);
      // 2.0.34: two torrents are no longer enough; a third distinct work triggers the blacklist.
      const itemC = {source:"1337x", url:"https://1337x.to/torrent/904/c-other/"};
      const listC = [{src:rep},{src:"https://img.example.com/c9.jpg"}];
      const twoOnly = t.gxt2031IsSiteNoise(itemB, {src:rep});
      t.gxt2031TrackList(itemC, listC);
      const rB  = t.previewRoles221(listB, itemB).map(i=>i<0?null:listB[i].src);
      const rA2 = t.previewRoles221(listA, itemA).map(i=>i<0?null:listA[i].src);
      const listCal = [{src:rep, keep2027:true},{src:"https://img.example.com/c1.jpg"}];
      const rCal = t.previewRoles221(listCal, {source:"1337x",url:"https://1337x.to/torrent/903/c/"}).map(i=>i<0?null:listCal[i].src);
      return {noise, keep, rA1, rB, rA2, rCal, twoOnly, blocked: t.gxt2031IsSiteNoise(itemB, {src:rep})};
    }""")
    assert all(t1["noise"]), t1
    assert not any(t1["keep"]), t1
    assert t1["twoOnly"] is False, t1
    assert t1["blocked"] is True, t1
    assert "anon_fixed_999.jpg" not in str(t1["rB"]), t1
    assert "anon_fixed_999.jpg" not in str(t1["rA2"]), t1
    assert t1["rB"][3].endswith("b_sheet.jpg") and t1["rA2"][3].endswith("a_sheet.jpg"), t1
    assert t1["rCal"][0].endswith("anon_fixed_999.jpg"), t1
    ok("T1 rule-based useless filter + cross-post site-wide auto-blacklist + manual calibration respected")

    # T2: Dynamic slot buttons (4 normal, 5 for 5 imgs, 6 max for 8 imgs with tail in slot 6, lazy load)
    rows.clear(); rows[801] = 1; rows[805] = 1; rows[806] = 1
    hits.clear()
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", mode="none")
    p.click("#gxt-title-mode")
    for rid, exp_count in [(801, 4), (805, 5), (806, 8)]:
        g = p.locator(f'[data-gxt-inline-preview="{rid}"]')
        g.locator("img").wait_for()
        slots = g.locator("[data-gxt-slot]")
        assert slots.count() == exp_count, f"row {rid}: expected {exp_count} slots, got {slots.count()}"
    # Extra slots 5 & 6 on row 806 must NOT have been preloaded
    g806 = p.locator('[data-gxt-inline-preview="806"]')
    r806 = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="806"] [data-gxt200-preview-controls]');return b.roles2027().map(i=>i<0?"":b.images222[i].src);}""")
    slot5_src, slot6_src, slot7_src, slot8_src = r806[4], r806[5], r806[6], r806[7]
    assert slot5_src not in hits and slot6_src not in hits and slot7_src not in hits, (slot5_src, slot6_src, slot7_src, hits)
    assert slot8_src.endswith("/e8.jpg"), r806
    g806.locator('[data-gxt-slot="8"]').click()
    p.wait_for_function("""src=>document.querySelector('[data-gxt-inline-preview="806"] img')?.src===src""", arg=slot8_src)
    ok("T2 dynamic slot buttons 4/5/6 (max 6) with lazy load on demand")

    # T3a: Dimension-aware Slot 4 collage protection (tall 800x1400 & grid 2000x1500 generic names -> ZERO backfill)
    rows.clear(); rows[801] = 1; rows[802] = 1
    hits.clear()
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", mode="with-collage")
    p.click("#gxt-title-mode")
    for rid in (801, 802):
        p.locator(f'[data-gxt-inline-preview="{rid}"] img').wait_for()
    p.wait_for_timeout(450)
    gm_calls = ev("()=>gm")
    assert not any("xx0day.com" in u for u in gm_calls), gm_calls
    ok("T3a generic-named tall & grid Slot 4 collages kept with ZERO xx0day backfill")

    # T3b: Ordinary single-still Slot 4 -> keeps original when xx0day has only singles; upgrades when xx0day has true collage
    rows.clear(); rows[803] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", mode="singles-only")
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="803"] img').wait_for()
    p.wait_for_timeout(450)
    s803 = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="803"] [data-gxt200-preview-controls]');return b.roles2027().map(i=>i<0?null:b.images222[i].src);}""")
    assert s803[3].endswith("/04_still.jpg"), s803
    ok("T3b ordinary Slot 4 preserved when xx0day has no true collage")

    rows.clear(); rows[804] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/", mode="with-collage")
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="804"] img').wait_for()
    # 2.0.43: existing original singles only request an extra sheet on explicit retry.
    assert not any('xx0day.com' in u for u in ev('()=>gm'))
    p.locator('[data-gxt-inline-preview="804"] [data-picture-retry]').click()
    p.wait_for_function("""()=>{const b=document.querySelector('[data-gxt-inline-preview="804"] [data-gxt200-preview-controls]');return b&&b.images222.some(x=>x.src.endsWith("/bf_collage.jpg"));}""")
    s804 = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="804"] [data-gxt200-preview-controls]');return b.roles2027().slice(0,4).map(i=>i<0?null:b.images222[i].src);}""")
    assert s804[0].endswith("/t3_01.jpg") and s804[1].endswith("/t3_02.jpg") and s804[2].endswith("/t3_03.jpg") and s804[3].endswith("/bf_collage.jpg"), s804
    ok("T3c ordinary Slot 4 upgraded to true xx0day collage while keeping original Slots 1-3")

    # T4: JP uncensored official public sample stills for missing AVSOX Slot 2/3 (4 studios + no overwrite when origin has stills)
    boot(url="https://avsox.click/", mode="none")
    t4 = ev("""async ()=>{
      const cases = [
        {code:"010124-001", title:"Caribbeancom 010124-001 Demo", url:"https://avsox.click/cn/movie/c1", source:"avsox", missingStills224:2},
        {code:"123026_001", title:"1Pondo 123026_001 Demo", url:"https://avsox.click/cn/movie/p1", source:"avsox", missingStills224:2},
        {code:"123026_100", title:"Pacopacomama 123026_100 Demo", url:"https://avsox.click/cn/movie/m1", source:"avsox", missingStills224:2},
        {code:"123026_01",  title:"10musume 123026_01 Demo", url:"https://avsox.click/cn/movie/t1", source:"avsox", missingStills224:2}
      ];
      const out = [];
      for (const it of cases) {
        const res = await t.jvs2017Resolve(it);
        out.push({
          code: it.code,
          srcs: (res?.originals||[]).map(x=>x.src),
          origins: (res?.originals||[]).map(x=>t.gxt2027Origin(x, it))
        });
      }
      // When origin already has 2 stills (missingStills224: 0), official gallery should NOT be queried
      const before = gm.length;
      const fullItem = {code:"123026_001", title:"1Pondo 123026_001 AlreadyHasStills", url:"https://avsox.click/cn/movie/p2", source:"avsox", missingStills224:0};
      const resFull = await t.jvs2017Resolve(fullItem);
      const queriedAfter = gm.slice(before).filter(u=>u.includes("movie_gallery"));
      return {out, queriedAfter, anySite10: t.gxt2027AnySite("https://www.10musume.com/movies/123026_01/")};
    }""")
    assert t4["anySite10"] == "10musume", t4
    assert len(t4["out"][0]["srcs"]) == 6 and "caribbeancom.com/moviepages/010124-001/images/l/001.jpg" in t4["out"][0]["srcs"][0], t4
    assert set(t4["out"][0]["origins"]) == {"Caribbeancom"}, t4
    assert len(t4["out"][1]["srcs"]) == 2 and all("priv1" not in s for s in t4["out"][1]["srcs"]), t4
    assert set(t4["out"][1]["origins"]) == {"1Pondo"}, t4
    assert len(t4["out"][2]["srcs"]) == 2 and all("pm.jpg" not in s for s in t4["out"][2]["srcs"]), t4
    assert set(t4["out"][2]["origins"]) == {"Pacopacomama"}, t4
    assert len(t4["out"][3]["srcs"]) == 2 and all("mm.jpg" not in s for s in t4["out"][3]["srcs"]), t4
    assert set(t4["out"][3]["origins"]) == {"10musume"}, t4
    assert t4["queriedAfter"] == [], t4
    ok("T4 JP 4-studio official public stills fill missing Slot 2/3 with concrete source labels & skip when origin already full")

    assert not errors, errors
    b.close()
    print("ALL 2.0.31-grok TESTS PASSED")
