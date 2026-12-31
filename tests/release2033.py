"""2.0.33-grok regression: 1337x origin collage trust, 全片/单图 alignment,
JP portrait false-collage guard, origin-collage merge protection, direct <img> tail collage.
Offline Chromium, non-adult SVG fixtures."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2.0.48-grok\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.48-grok/watch-monitor.user.js" in raw

names = (
    "previewRoles221,previewDisplayRoles2031,gxt2031IsCollageByDim,gxt2033IsPlainSingleByDim,"
    "isSheetOrDim2031,gxt2029MergeSlots,default222,gxt200PreviewControls,gxt2031RecordDim"
)
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

GM = """()=>{window.gm=[];window.gmMode="with-collage";
window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  if(o.responseType==="blob")return o.onerror({});
  const u=new URL(o.url);
  if(u.hostname.endsWith("xx0day.com")){
   let body="<html><body>nothing</body></html>";
   if(u.search.includes("s="))body='<html><body><a href="https://xx0day.com/demosite-26-12-01-alice-xxx/">Demosite</a></body></html>';
   else body='<div class="entry-content"><img src="https://img3.pixhost.cc/images/99/bf_single1.jpg"><img src="https://img3.pixhost.cc/images/99/bf_collage.jpg"></div>';
   return o.onload({status:200,responseText:body,finalUrl:o.url,responseHeaders:""});
  }
  o.onerror({});
 },40);return {abort(){}};};}"""

TITLE = "Demosite 26 12 01 Alice 1080p"

def gallery(prefix, n, linked_tail=True, tail_name=None):
    parts = []
    for i in range(1, n):
        parts.append(f'<img src="https://img.example.com/{prefix}_{i:02d}.jpg">')
    tail = tail_name or f"{prefix}_tail.jpg"
    if linked_tail:
        parts.append(f'<a href="https://img.example.com/{tail}"><img src="https://img.example.com/{tail}"></a>')
    else:
        parts.append(f'<img src="https://img.example.com/{tail}">')
    return "".join(parts)

details = {
    901: gallery("m", 4),                 # 4 images, tail 1280x960
    902: gallery("p", 4),                 # 4 images, tail probe fails
    903: gallery("s", 4),                 # 4 images, tail 1920x1080 plain
    904: gallery("d", 4, linked_tail=False),  # direct img tail 1280x960
}
sizes = {
    "m_tail.jpg": (1280, 960),
    "d_tail.jpg": (1280, 960),
    "s_tail.jpg": (1920, 1080),
}
fail_images = {"p_tail.jpg"}
rows = {}
hits, errors = [], []

def serve(r):
    u = urlsplit(r.request.url)
    path = u.path
    hits.append(r.request.url)
    name = path.rsplit("/", 1)[-1]
    if re.search(r"\.(jpg|png)$", path):
        if name in fail_images:
            return r.fulfill(status=404, content_type="text/plain", body="missing")
        if "collage" in path:
            w, h = 1600, 2000
        else:
            w, h = sizes.get(name, (800, 450))
        return r.fulfill(content_type="image/svg+xml", body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>')
    if path.startswith("/torrent/"):
        i = int(path.split("/")[2])
        return r.fulfill(content_type="text/html", body='<div id="description">' + details.get(i, "<p>none</p>") + "</div>")
    if "listing" in path:
        body = "".join(
            f'<tr><td class="name"><a href="/torrent/{i}/demo/">{TITLE} Part{i}</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 30th 26</td></tr>'
            for i in rows
        )
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

def ok(name):
    print("PASS", name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(12000)
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))

    def boot(store=None, url="https://1337x.to/"):
        p.goto(url)
        p.evaluate(SETUP, 0)
        p.evaluate(GM)
        if store:
            p.evaluate("s=>window.store=s", store)
        p.add_script_tag(content=code)
        p.wait_for_function("!!window.t")

    ev = p.evaluate

    # Unit checks: dimensions, direct img tail, merge, default222
    boot()
    unit = ev("""()=>{
      const t = window.t;
      const dim = (w,h) => ({naturalWidth:w, naturalHeight:h, w, h});
      const jp = {
        p600: t.gxt2031IsCollageByDim(dim(600,900)),
        p800: t.gxt2031IsCollageByDim(dim(800,1200)),
        tall: t.gxt2031IsCollageByDim(dim(1000,1800)),
        tall2: t.gxt2031IsCollageByDim(dim(800,1600)),
      };
      const plain = {
        wide: t.gxt2033IsPlainSingleByDim(dim(1920,1080)),
        mid: t.gxt2033IsPlainSingleByDim(dim(1280,960)),
        a43: t.gxt2033IsPlainSingleByDim(dim(1200,900)),
        sq: t.gxt2033IsPlainSingleByDim(dim(1000,1000)),
        none: t.gxt2033IsPlainSingleByDim(null),
      };
      const item = {source:'1337x', scope:'en', url:'https://1337x.to/torrent/1/demo/'};
      const direct = [
        {src:'https://img.example.com/a01.jpg'},
        {src:'https://img.example.com/a02.jpg'},
        {src:'https://img.example.com/a03.jpg'},
        {src:'https://img.example.com/a04.jpg'},
      ];
      const directRoles = t.previewDisplayRoles2031(direct, item);
      const directLegacy = t.previewRoles221(direct, item);
      const linked = direct.map(x => ({...x, link:'https://img.example.com/view'}));
      const linkedRoles = t.previewDisplayRoles2031(linked, item);

      const origin2 = [
        {src:'https://img.example.com/c_cover.jpg', type:'cover'},
        {src:'https://img.example.com/c_tail.jpg', link:'https://img.example.com/c_tail.jpg'},
      ];
      // cover + untyped collage: singles length is 1 if cover typed, so also test two untyped
      const originPair = [
        {src:'https://img.example.com/u01.jpg', link:'https://img.example.com/u01.jpg'},
        {src:'https://img.example.com/u02.jpg', link:'https://img.example.com/u02.jpg'},
      ];
      const origin3 = [
        {src:'https://img.example.com/v01.jpg', link:'https://img.example.com/v01.jpg'},
        {src:'https://img.example.com/v02.jpg', link:'https://img.example.com/v02.jpg'},
        {src:'https://img.example.com/v03.jpg', link:'https://img.example.com/v03.jpg'},
      ];
      const xx = [
        {src:'https://xx0day.example.com/bf_single1.jpg', type:'sample', fallback2012:true},
        {src:'https://xx0day.example.com/bf_collage.jpg', type:'full', fallback2012:true},
      ];
      const mergedPair = t.gxt2029MergeSlots(originPair, xx, item).map(x=>x.src);
      const merged3 = t.gxt2029MergeSlots(origin3, xx, item).map(x=>x.src);
      const pairRoles = t.previewDisplayRoles2031(originPair, item).map(i=>originPair[i].src);

      const jpItem = {source:'avsox', scope:'jp', url:'https://avsox.shop/cn/movie/jp6'};
      const jp6 = [
        {src:'https://cdn.example.com/jp_cover.jpg', type:'cover'},
        {src:'https://cdn.example.com/jp_sheet.jpg', type:'full'},
        {src:'https://cdn.example.com/jp_s1.jpg', type:'sample'},
        {src:'https://cdn.example.com/jp_s2.jpg', type:'sample'},
        {src:'https://cdn.example.com/jp_s3.jpg', type:'sample'},
        {src:'https://cdn.example.com/jp_s4.jpg', type:'sample'},
      ];
      const jpRoles = t.previewDisplayRoles2031(jp6, jpItem);
      const fullAt = t.default222(jpItem, jp6, 'full', true);
      const singleAt = t.default222(jpItem, jp6, 'single', true);
      return {
        jp, plain,
        directLast: direct[directRoles[directRoles.length-1]].src,
        directLen: directRoles.length,
        directTail: !!direct[directRoles[directRoles.length-1]].tail2027,
        legacyTail: directLegacy[3],
        linkedLast: linked[linkedRoles[linkedRoles.length-1]].src,
        mergedPair, merged3, pairRoles,
        jpRoles: jpRoles.map(i=>jp6[i].src),
        fullSrc: jp6[fullAt]?.src, singleSrc: jp6[singleAt]?.src, fullAt, singleAt,
      };
    }""")
    assert unit["jp"]["p600"] is False and unit["jp"]["p800"] is False, unit
    assert unit["jp"]["tall"] is True and unit["jp"]["tall2"] is True, unit
    assert unit["plain"]["wide"] is True and unit["plain"]["mid"] is False and unit["plain"]["a43"] is False, unit
    assert unit["plain"]["sq"] is False and unit["plain"]["none"] is False, unit
    ok("JP 600x900 and 800x1200 are not collages; 1000x1800 and 800x1600 tall sheets are")

    assert unit["directLen"] == 4 and unit["directLast"].endswith("a04.jpg") and unit["directTail"], unit
    assert unit["legacyTail"] == 3, unit
    assert unit["linkedLast"].endswith("a04.jpg"), unit
    ok("direct <img> 1337x tail without link qualifies as the tail collage")

    assert not any("bf_collage" in s for s in unit["mergedPair"]), unit
    assert not any("bf_collage" in s for s in unit["merged3"]), unit
    assert any(s.endswith("u02.jpg") for s in unit["mergedPair"]), unit
    ok("1337x 2-3 image origin collage is not overwritten by an xx0day collage")

    assert unit["fullSrc"].endswith("jp_sheet.jpg"), unit
    assert unit["singleSrc"].endswith("jp_cover.jpg"), unit
    assert unit["jpRoles"][-1].endswith("jp_sheet.jpg") and unit["jpRoles"][0].endswith("jp_cover.jpg"), unit
    ok("JP 6-slot default222 full jumps to slot 6 collage and single jumps to slot 1 cover")

    # 2-3 image 1337x without collage: typed samples, 全片 disabled
    no_sheet = ev("""async ()=>{
      const stage = document.body;
      const host = document.createElement('div');
      host.dataset.gxt201Record = '1337x:nosheet';
      stage.append(host);
      const imgs = [
        {src:'https://img.example.com/n1.jpg', type:'sample', link:'https://img.example.com/n1.jpg'},
        {src:'https://img.example.com/n2.jpg', type:'sample', link:'https://img.example.com/n2.jpg'},
        {src:'https://img.example.com/n3.jpg', type:'sample', link:'https://img.example.com/n3.jpg'},
      ];
      const img = document.createElement('img');
      img.src = imgs[0].src;
      host.append(img);
      await img.decode();
      const item = {url:'https://1337x.to/torrent/77/demo/', source:'1337x', scope:'en', title:'Demo', slot:host};
      window.t.gxt200PreviewControls(item, imgs, host, img, null, undefined, 0, false, true);
      const bar = host.querySelector('[data-gxt200-preview-controls]');
      const full = bar.querySelector('[data-jvs2017-mode="full"]');
      const single = bar.querySelector('[data-jvs2017-mode="single"]');
      return {fullDisabled: full.disabled, singleDisabled: single.disabled, roles: bar.roles2027().map(i=>i<0?'':bar.images222[i].src), shown: img.src};
    }""")
    assert no_sheet["fullDisabled"] is True, no_sheet
    ok("2-3 image 1337x entry without a collage keeps 全片 disabled")

    # Browser: medium landscape collage stays, no xx0day
    rows.clear(); rows[901] = 1
    hits.clear()
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/")
    p.click("#gxt-title-mode")
    g = p.locator('[data-gxt-inline-preview="901"]')
    g.locator("img").wait_for()
    p.wait_for_timeout(900)
    gm = ev("()=>gm")
    assert not any("xx0day.com" in u for u in gm), gm
    before = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="901"] [data-gxt200-preview-controls]');return b.roles2027().map(i=>i<0?null:b.images222[i].src);}""")
    assert before[-1].endswith("m_tail.jpg"), before
    g.locator('[data-gxt-slot="4"]').click()
    p.wait_for_timeout(500)
    shown = ev("""()=>document.querySelector('[data-gxt-inline-preview="901"] img').src""")
    after = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="901"] [data-gxt200-preview-controls]'); const img=b.images222.find(x=>x.src.endsWith('m_tail.jpg')); return {shown:document.querySelector('[data-gxt-inline-preview="901"] img').src, demoted:!!img.demoted2027, type:img.type||'', roles:b.roles2027().map(i=>i<0?null:b.images222[i].src)};}""")
    assert after["shown"].endswith("m_tail.jpg"), after
    assert after["demoted"] is False, after
    assert after["roles"][-1].endswith("m_tail.jpg"), after
    gm2 = ev("()=>gm")
    assert not any("xx0day.com" in u for u in gm2), gm2
    ok("1337x 1280x960 origin collage is kept, not demoted on click, and does not call xx0day")

    # probe failure on tail: no xx0day
    rows.clear(); rows[902] = 1
    hits.clear()
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/")
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="902"] img').wait_for()
    p.wait_for_timeout(1200)
    gm = ev("()=>gm")
    assert not any("xx0day.com" in u for u in gm), gm
    ok("failed slot-4 probe does not trigger xx0day backfill")

    # plain 1920x1080 slot 4 still looks up xx0day collage
    rows.clear(); rows[903] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/")
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="903"] img').wait_for()
    # 2.0.43: existing original singles only request an extra sheet on explicit retry.
    assert not any('xx0day.com' in u for u in ev('()=>gm'))
    p.locator('[data-gxt-inline-preview="903"] [data-picture-retry]').click()
    p.wait_for_function("""()=>{const b=document.querySelector('[data-gxt-inline-preview="903"] [data-gxt200-preview-controls]');return b&&b.images222.some(x=>x.src.endsWith("/bf_collage.jpg"));}""")
    s903 = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="903"] [data-gxt200-preview-controls]');return b.roles2027().map(i=>i<0?null:b.images222[i].src);}""")
    assert any(s and s.endswith("/bf_collage.jpg") for s in s903), s903
    ok("1337x plain 1920x1080 slot 4 manual retry triggers sheet-only xx0day collage lookup")

    # direct img tail in browser
    rows.clear(); rows[904] = 1
    boot(url="https://1337x.to/sort-search/listing/time/desc/1/")
    p.click("#gxt-title-mode")
    p.locator('[data-gxt-inline-preview="904"] img').wait_for()
    p.wait_for_timeout(800)
    d904 = ev("""()=>{const b=document.querySelector('[data-gxt-inline-preview="904"] [data-gxt200-preview-controls]');return {roles:b.roles2027().map(i=>i<0?null:b.images222[i].src), gm};}""")
    assert d904["roles"][-1].endswith("d_tail.jpg"), d904
    assert not any("xx0day.com" in u for u in d904["gm"]), d904
    ok("browser direct <img> 1280x960 tail stays last and does not call xx0day")

    assert not errors, errors
    b.close()

print("ALL 2.0.33-grok TESTS PASSED")
