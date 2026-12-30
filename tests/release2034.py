"""2.0.34-grok regression: 1337x thumbnail lifting, viewer-page full image,
imagetwist keep-on-failure, work-aware cross-post blacklist, same-post stem dedupe,
and one-time refresh of stale thumbnail caches.
Offline Chromium, non-adult SVG fixtures."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2\.0\.34-grok\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.34-grok/watch-monitor.user.js" in raw

names = (
    "previewCandidates,previewRoles221,previewDisplayRoles2031,gxt2034LiftThumb,gxt2034ResolveViewer,"
    "gxt2034DisplaySrc,gxt2034WorkKey,gxt2031TrackList,gxt2031IsSiteNoise,gxt2031SiteNoiseStore,"
    "gxt201PreviewData,gxt2027StemKey"
)
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

GM = """()=>{window.gm=[];window.viewerMode="ok";
window.GM_xmlhttpRequest=o=>{gm.push(o.url);
 setTimeout(()=>{
  const u=new URL(o.url);
  if(viewerMode==="fail")return o.onerror({});
  if(u.hostname.includes("imagebam.com")&&u.pathname.startsWith("/view/")){
   return o.onload({status:200,responseText:'<html><head><meta property="og:image" content="https://images4.imagebam.com/aa/bb/full_scene.jpg"></head><body><img src="https://thumbs4.imagebam.com/aa/bb/thumb_scene.jpg"></body></html>',finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname==="ibb.co"||u.hostname.endsWith(".ibb.co")){
   return o.onload({status:200,responseText:'<html><head><meta name="twitter:image" content="https://i.ibb.co/xyz/full_ibb.jpg"></head><body></body></html>',finalUrl:o.url,responseHeaders:""});
  }
  if(u.hostname.includes("imagetwist.com")&&!/\\/(?:i|th)\\//.test(u.pathname)){
   return o.onload({status:200,responseText:'<html><body><img class="pic" src="https://imagetwist.com/i/12345/full_twist.jpg"></body></html>',finalUrl:o.url,responseHeaders:""});
  }
  o.onerror({});
 },30);return {abort(){}};};}"""

details = {}
hits, errors = [], []

def serve(r):
    u = urlsplit(r.request.url)
    path = u.path
    hits.append(r.request.url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", path):
        return r.fulfill(content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#468"/></svg>')
    if path.startswith("/torrent/"):
        i = int(path.split("/")[2])
        return r.fulfill(content_type="text/html", body='<div id="description">' + details.get(i, "<p>none</p>") + "</div>")
    if "listing" in path:
        body = "".join(
            f'<tr><td class="name"><a href="/torrent/{i}/demo/">Scene Demo {i} 1080p</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 30th 26</td></tr>'
            for i in rows
        )
        return r.fulfill(content_type="text/html", body=f'<meta name="viewport" content="width=device-width"><table class="table-list"><tbody>{body}</tbody></table>')
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

rows = {}

def ok(name):
    print("PASS", name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(15000)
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
    boot()

    lifts = ev("""()=>{
      const L=(src,href)=>t.gxt2034LiftThumb(src,href||'');
      return {
        imxU: L('https://imx.to/u/t/2026/01/01/abc.jpg'),
        imxI: L('https://i001.imx.to/t/2026/01/01/abc.jpg'),
        pixOrg: L('https://t3.pixhost.org/thumbs/12/scene_one.jpg'),
        pixCc: L('https://t2.pixhost.cc/thumbs/12/scene_one.jpg'),
        acid: L('https://acidimg.cc/upload/small/2026/01/01/scene.jpg'),
        vipr: L('https://vipr.im/th/abcd.jpg'),
        fast: L('https://i88.fastpic.org/thumb/2026/0101/scene.jpg'),
        spice: L('https://imgspice.com/images/scene_t.jpg'),
        imgur: L('https://i.imgur.com/AbCdEfG s.jpg'.replace(' ','')),
        imgbox: L('https://thumbs2.imgbox.com/aa/bb/scene_t.jpg'),
        twist: L('https://imagetwist.com/th/12345/scene.jpg'),
        plain: L('https://img.example.com/scene.jpg')
      };
    }""")
    assert lifts["imxU"]["full"] == "https://imx.to/u/i/2026/01/01/abc.jpg" and lifts["imxU"]["thumb"].endswith("/u/t/2026/01/01/abc.jpg"), lifts
    assert lifts["imxI"]["full"] == "https://i001.imx.to/i/2026/01/01/abc.jpg" and lifts["imxI"]["thumb"] == "https://i001.imx.to/t/2026/01/01/abc.jpg", lifts
    assert lifts["pixOrg"]["full"] == "https://img3.pixhost.org/images/12/scene_one.jpg" and "thumbs" in lifts["pixOrg"]["thumb"], lifts
    assert lifts["pixCc"]["full"] == "https://img2.pixhost.cc/images/12/scene_one.jpg" and lifts["pixCc"]["thumb"], lifts
    assert lifts["acid"]["full"] == "https://acidimg.cc/upload/big/2026/01/01/scene.jpg" and "/small/" in lifts["acid"]["thumb"], lifts
    assert lifts["vipr"]["full"] == "https://vipr.im/i/abcd.jpg" and "/th/" in lifts["vipr"]["thumb"], lifts
    assert lifts["fast"]["full"] == "https://i88.fastpic.org/big/2026/0101/scene.jpg" and "/thumb/" in lifts["fast"]["thumb"], lifts
    assert lifts["spice"]["full"] == "https://imgspice.com/images/scene.jpg" and lifts["spice"]["thumb"].endswith("_t.jpg"), lifts
    assert lifts["imgur"]["full"] == "https://i.imgur.com/AbCdEfG.jpg" and lifts["imgur"]["thumb"].endswith("AbCdEfGs.jpg"), lifts
    assert lifts["imgbox"]["full"] == "https://images2.imgbox.com/aa/bb/scene_o.jpg" and lifts["imgbox"]["thumb"].endswith("_t.jpg"), lifts
    assert lifts["twist"]["full"] == "https://imagetwist.com/i/12345/scene.jpg" and "/th/" in lifts["twist"]["thumb"], lifts
    assert lifts["plain"] == "", lifts
    ok("lift rules return full image and keep thumbnail fallback")

    viewers = ev("""async()=>{
      const bam=await t.gxt2034ResolveViewer('https://www.imagebam.com/view/ME123','https://thumbs4.imagebam.com/aa/bb/thumb_scene.jpg');
      const ibb=await t.gxt2034ResolveViewer('https://ibb.co/abc123','https://i.ibb.co/xyz/thumb.jpg');
      const twist=await t.gxt2034ResolveViewer('https://imagetwist.com/abc123def/scene.jpg','https://imagetwist.com/odd/scene.jpg');
      const shown=await t.gxt2034DisplaySrc({src:'https://thumbs4.imagebam.com/aa/bb/thumb_scene.jpg',link:'https://www.imagebam.com/view/ME123'});
      viewerMode='fail';
      const failed=await t.gxt2034ResolveViewer('https://www.imagebam.com/view/FAIL1','https://thumbs4.imagebam.com/x.jpg');
      const kept=await t.gxt2034DisplaySrc({src:'https://thumbs4.imagebam.com/zz/thumb_fail.jpg',link:'https://www.imagebam.com/view/FAIL2'});
      viewerMode='ok';
      return {bam,ibb,twist,shown,failed,kept};
    }""")
    assert viewers["bam"] == "https://images4.imagebam.com/aa/bb/full_scene.jpg", viewers
    assert viewers["ibb"] == "https://i.ibb.co/xyz/full_ibb.jpg", viewers
    assert viewers["twist"] == "https://imagetwist.com/i/12345/full_twist.jpg", viewers
    assert viewers["shown"] == "https://images4.imagebam.com/aa/bb/full_scene.jpg", viewers
    assert viewers["failed"] == "", viewers
    assert viewers["kept"] == "https://thumbs4.imagebam.com/zz/thumb_fail.jpg", viewers
    ok("viewer pages resolve og/twitter/main image and fall back on failure")

    twist = ev("""()=>{
      const doc=new DOMParser().parseFromString('<div id="description"><a href="https://imagetwist.com/abc123xyz/odd-name.jpg"><img src="https://imagetwist.com/odd/not-a-standard-thumb"></a><a href="https://imx.to/i/full1"><img src="https://imx.to/u/t/full1.jpg"></a></div>','text/html');
      return t.previewCandidates(doc,'https://1337x.to/torrent/11/demo/').map(x=>({src:x.src,thumb:x.thumb,link:x.link}));
    }""")
    assert any("imagetwist.com" in (x["src"] or "") for x in twist), twist
    upgraded = ev("""async()=>t.gxt2034DisplaySrc({src:'https://imagetwist.com/abc123xyz/odd-name.jpg',link:'https://imagetwist.com/abc123xyz/odd-name.jpg'})""")
    assert upgraded == "https://imagetwist.com/i/12345/full_twist.jpg", upgraded
    assert any(x["src"] == "https://imx.to/u/i/full1.jpg" and x["thumb"] == "https://imx.to/u/t/full1.jpg" for x in twist), twist
    ok("non-standard imagetwist thumbnail is kept, imx thumbnail lifted")

    noise = ev("""()=>{
      const cover='https://img.example.com/shared_cover_scene.jpg';
      const mk=(id,slug,title)=>({source:'1337x',url:'https://1337x.to/torrent/'+id+'/'+slug+'/',title});
      const a=mk(101,'same-1080p','Same Movie Title 1080p.mp4');
      const b=mk(102,'same-720p','Same Movie Title 720p.mp4');
      const c=mk(103,'same-4k','Same Movie Title 4K');
      t.gxt2031TrackList(a,[{src:cover}]);
      t.gxt2031TrackList(b,[{src:cover}]);
      t.gxt2031TrackList(c,[{src:cover}]);
      const sameBlocked=t.gxt2031IsSiteNoise(a,{src:cover});
      const keys=[t.gxt2034WorkKey(a),t.gxt2034WorkKey(b),t.gxt2034WorkKey(c)];
      const logo='https://img.example.com/uploader_fixed_logoish.jpg';
      const m1=mk(201,'movie-alpha','Movie Alpha 1080p');
      const m2=mk(202,'movie-beta','Movie Beta 720p');
      const m3=mk(203,'movie-gamma','Movie Gamma 4K');
      t.gxt2031TrackList(m1,[{src:logo}]);
      const after1=t.gxt2031IsSiteNoise(m1,{src:logo});
      t.gxt2031TrackList(m2,[{src:logo}]);
      const after2=t.gxt2031IsSiteNoise(m2,{src:logo});
      t.gxt2031TrackList(m3,[{src:logo}]);
      const after3=t.gxt2031IsSiteNoise(m3,{src:logo});
      return {sameBlocked,keys,after1,after2,after3,storeKeys:Object.keys(store)};
    }""")
    assert noise["keys"][0] == noise["keys"][1] == noise["keys"][2], noise
    assert noise["sameBlocked"] is False, noise
    assert noise["after1"] is False and noise["after2"] is False and noise["after3"] is True, noise
    ok("same work across qualities is not blacklisted; three different works are")

    poisoned = {
        "gxt2031-site-noise": {
            "seen": {},
            "blocked": {"1337x|img.example.com/poison_cover.jpg": 1},
        }
    }
    boot(poisoned)
    mig = ev("""()=>{
      const item={source:'1337x',url:'https://1337x.to/torrent/301/poison/',title:'Poison Movie 1080p'};
      const blocked=t.gxt2031IsSiteNoise(item,{src:'https://img.example.com/poison_cover.jpg'});
      return {blocked, legacy: store['gxt2031-site-noise']||null, fresh: !!store['gxt2034-site-noise'] || true};
    }""")
    assert mig["blocked"] is False, mig
    assert mig["legacy"] is None, mig
    ok("legacy gxt2031-site-noise poison does not block after migration")

    stems = ev("""()=>{
      const item={source:'1337x',scope:'en',url:'https://1337x.to/torrent/401/stems/'};
      const origin=[
        {src:'https://img.example.com/scene_name_long_s.jpg',link:'https://img.example.com/scene_name_long_s.jpg'},
        {src:'https://img.example.com/scene_name_long_m.jpg',link:'https://img.example.com/scene_name_long_m.jpg'},
        {src:'https://img.example.com/scene_name_long_l.jpg',link:'https://img.example.com/scene_name_long_l.jpg'},
        {src:'https://img.example.com/scene_name_long_o.jpg',link:'https://img.example.com/scene_name_long_o.jpg'}
      ];
      const roles=t.previewDisplayRoles2031(origin,item).map(i=>origin[i].src);
      const mixed=origin.slice(0,3).concat([{src:'https://cdn.otherhost.net/scene_name_long_s.jpg',fallback2012:true,link:'https://cdn.otherhost.net/scene_name_long_s.jpg'}]);
      const mixedRoles=t.previewDisplayRoles2031(mixed,item).map(i=>mixed[i]&&mixed[i].src);
      const roles221=t.previewRoles221(origin,item).filter(i=>i>=0).map(i=>origin[i].src);
      return {roles,mixedRoles,roles221,stems:origin.map(x=>t.gxt2027StemKey(x.src))};
    }""")
    assert len(set(stems["stems"])) == 1 and stems["stems"][0], stems
    assert len(stems["roles"]) == 4, stems
    assert len(stems["roles221"]) == 4, stems
    assert not any(s and "otherhost" in s for s in stems["mixedRoles"]), stems
    assert len([s for s in stems["mixedRoles"] if s]) == 3, stems
    ok("same-post origin stem variants kept; cross-source fallback stem dropped")

    # Stale 2.0.33 cache with thumbnail src and all2030 but no all2034 is re-fetched once.
    details[702] = (
        '<a href="https://imx.to/u/i/a1.jpg"><img src="https://imx.to/u/t/a1.jpg"></a>'
        '<a href="https://imx.to/u/i/a2.jpg"><img src="https://imx.to/u/t/a2.jpg"></a>'
        '<a href="https://imx.to/u/i/a3.jpg"><img src="https://imx.to/u/t/a3.jpg"></a>'
        '<a href="https://imx.to/u/i/a4_collage.jpg"><img src="https://imx.to/u/t/a4_collage.jpg"></a>'
    )
    rows.clear()
    rows[702] = 1
    old = {
        "gxt201-preview:1337x:702": {
            "linked205": True,
            "sourceOrder207": True,
            "complete": 2,
            "at": None,
            "all2027": True,
            "all2030": True,
            "images": [
                {"src": "https://imx.to/u/t/a1.jpg", "link": "https://imx.to/view", "thumb": ""},
                {"src": "https://imx.to/u/t/a2.jpg", "link": "https://imx.to/view", "thumb": ""},
            ],
        }
    }
    boot(old, url="https://1337x.to/sort-search/listing/time/desc/1/")
    ev("()=>{store['gxt201-preview:1337x:702'].at=Date.now()}")
    # reboot so the script sees the timestamped cache
    saved = ev("()=>store")
    boot(saved, url="https://1337x.to/sort-search/listing/time/desc/1/")
    p.click("#gxt-title-mode")
    p.wait_for_function("(document.querySelector('[data-gxt-inline-preview=\"702\"] [data-gxt200-preview-controls]')?.images222||[]).length>=4", timeout=15000)
    c = ev("()=>store['gxt201-preview:1337x:702']")
    assert c.get("all2034"), c
    srcs = [x["src"] for x in c["images"]]
    assert len(srcs) >= 4, srcs
    assert all("/u/t/" not in s for s in srcs), srcs
    assert sum("/torrent/702/" in h for h in hits) >= 1, hits
    ok("stale thumbnail cache re-fetched once and recovered full images")

    assert not errors, errors
    b.close()
print("ALL 2.0.34-grok TESTS PASSED")
