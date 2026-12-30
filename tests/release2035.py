"""2.0.36-grok regression: remove redundant leading 1337x thumbnails while
preserving thumbnail-only posts. Offline Chromium, non-adult SVG fixtures."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2.0.38\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.38-review/watch-monitor.user.js" in raw

names = "previewCandidates,previewDisplayRoles2031,gxt200PreviewControls,drawPreview,previewDetail,gxt201PreviewData,gxt201ImageCandidates,freshPreview"
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

lead = "https://cdn.example.com/leading-preview.jpg"
mixed = [
    '<a href="https://img3.pixhost.to/images/12/scene_one.jpg"><img src="https://t3.pixhost.to/thumbs/12/scene_one.jpg"></a>',
    '<a href="https://imx.to/u/i/scene_two.jpg"><img src="https://imx.to/u/t/scene_two.jpg"></a>',
    '<a href="https://www.imagebam.com/view/ME123"><img src="https://thumbs4.imagebam.com/aa/bb/scene_three.jpg"></a>',
    '<a href="https://cdn.example.com/final_collage.jpg">Original image 4</a>',
]
expected = [
    "https://img3.pixhost.to/images/12/scene_one.jpg",
    "https://imx.to/u/i/scene_two.jpg",
    "https://thumbs4.imagebam.com/aa/bb/scene_three.jpg",
    "https://cdn.example.com/final_collage.jpg",
]
cache_detail = f'<div id="description"><img src="{lead}">' + "".join(mixed) + "</div>"
hits, errors, kinds = [], [], {}

def svg(w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#468"/></svg>'

def dims(url):
    u = urlsplit(url)
    parts = u.path.strip("/").split("/")
    if u.hostname == "runtime.example.com" and len(parts) == 2:
        kind = kinds.get(parts[0], "normal")
        if kind == "allsmall":
            return 300, 200
        if parts[1] == "lead.jpg":
            return (800, 600) if kind == "large" else (300, 200)
        if kind == "broken" and parts[1] == "scene0.jpg":
            return None
    return 800, 600

def serve(r):
    url = r.request.url
    u = urlsplit(url)
    hits.append(url)
    if re.search(r"\.(jpg|jpeg|png|webp)$", u.path):
        d = dims(url)
        if d is None:
            return r.fulfill(status=404, body="missing")
        return r.fulfill(content_type="image/svg+xml", body=svg(*d))
    if u.path.startswith("/torrent/"):
        return r.fulfill(content_type="text/html", body=cache_detail)
    r.fulfill(content_type="text/html", body='<meta name="viewport" content="width=device-width"><body>fixture</body>')

def ok(name):
    print("PASS", name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which("chromium"))
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(15000)
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("https://1337x.to/")
    p.evaluate(SETUP, 0)
    p.expose_function("detailFixture", lambda: cache_detail)
    p.evaluate("""()=>{window.gm=[];window.GM_xmlhttpRequest=o=>{gm.push(o.url);
      setTimeout(async()=>{
        const u=new URL(o.url);
        if(u.hostname==='1337x.to'&&u.pathname.startsWith('/torrent/')){
          return o.onload({status:200,responseText:await window.detailFixture(),finalUrl:o.url,responseHeaders:''});
        }
        o.onerror({});
      },10);return {abort(){}};
    };}""")
    p.add_script_tag(content=code)
    p.wait_for_function("!!window.t")
    ev = p.evaluate

    def extract(html, base="https://1337x.to/torrent/11/demo/"):
        return ev("""({html,base})=>{
          const doc=new DOMParser().parseFromString('<div id="description">'+html+'</div>','text/html');
          return t.previewCandidates(doc,base);
        }""", {"html": html, "base": base})

    got = extract(f'<img src="{lead}">' + "".join(mixed))
    assert [x["src"] for x in got] == expected, got
    assert not any("2035" in k for x in got for k in x), got
    ok("leading bare thumbnail removed before four linked full images")

    got = extract(f'<img src="{lead}">' + "".join(mixed[:3]))
    assert [x["src"] for x in got] == expected[:3], got
    ok("leading bare thumbnail removed before three linked full images")

    got = extract(f'<img src="{lead}"><img src="https://t2.pixhost.to/thumbs/12/separate_lead.jpg">' + "".join(mixed))
    assert [x["src"] for x in got] == expected, got
    ok("multiple leading bare thumbnails removed, including lifted known-host thumbnail")

    for n in (1, 2, 3, 4, 5):
        bare = [f"https://t3.pixhost.to/thumbs/22/only_thumb_{i}.jpg" for i in range(n)]
        got = extract("".join(f'<img src="{u}">' for u in bare))
        assert len(got) == n and [x["thumb"] for x in got] == bare, (n, got)
        plain = [f"https://cdn.example.com/bare_preview_{i}.jpg" for i in range(n)]
        got = extract("".join(f'<img src="{u}">' for u in plain))
        assert [x["src"] for x in got] == plain, (n, got)
    mixed_bare = [lead, "https://t3.pixhost.to/thumbs/22/only_a.jpg", "https://imx.to/u/t/only_b.jpg", "https://imx.to/u/t/only_c.jpg"]
    got = extract("".join(f'<img src="{u}">' for u in mixed_bare))
    assert len(got) == 4 and got[0]["src"] == lead, got
    ok("thumbnail-only posts keep every thumbnail")

    got = extract(f'<img src="{lead}">' + "".join(mixed[:2]))
    assert [x["src"] for x in got] == [lead] + expected[:2], got
    got = extract("".join(mixed))
    assert [x["src"] for x in got] == expected, got
    got = extract("".join(mixed[:2]) + f'<img src="{lead}">' + "".join(mixed[2:]))
    assert [x["src"] for x in got] == expected[:2] + [lead] + expected[2:], got
    ok("two full links preserve leading thumbnail; full first image and middle images stay")

    for first in (expected[3], "https://imx.to/u/t/scene_two.jpg"):
        got = extract(f'<img src="{first}">' + "".join(mixed))
        assert set(x["src"] for x in got) == set(expected) and len(got) == 4, got
    ok("leading duplicate of a later full image does not remove that full image")

    other = extract(f'<img src="{lead}">' + "".join(mixed), "https://javdb.com/v/demo")
    assert any(x["src"] == lead for x in other), other
    ok("leading-thumbnail extraction change is limited to 1337x")

    runtime = """async ({id,count,mode,flags,jp})=>{
      document.body.innerHTML='';
      const prefix='https://runtime.example.com/'+id+'/';
      const names=['lead',...Array.from({length:count-1},(_,i)=>i===count-2?'end_collage':'scene'+i)];
      const imgs=names.map(n=>({src:prefix+n+'.jpg',link:prefix+n+'.jpg',thumb:'',native228:true}));
      Object.assign(imgs[0],flags||{});
      const url=jp?'https://javdb.com/v/'+id:'https://1337x.to/torrent/'+id+'/demo/';
      let item,host;
      if(mode==='draw'){
        document.body.innerHTML='<table class="table-list"><tbody><tr><td class="name"><a href="/torrent/'+id+'/demo/">Runtime Scene '+id+'</a></td></tr></tbody></table>';
        item=Object.assign(t.previewDetail(document.querySelector('tr')),{scope:'en',source:'1337x'});
      }else{
        host=document.createElement('div');host.style.width='360px';document.body.append(host);
        host.dataset.gxt201Record=jp?'javdb:'+id:'1337x:'+id;
        item={url,source:jp?'javdb':'1337x',scope:jp?'javdb':'en',slot:host};
      }
      const firstStart=mode==='click'?1:0;
      if(mode==='draw'){
        await t.drawPreview(item,imgs);
        host=item.cell.querySelector('[data-gxt-inline-preview]');
      }else{
        const img=document.createElement('img');img.style.width='320px';img.style.height='180px';
        host.append(img);img.src=imgs[firstStart].src;await img.decode();
        t.gxt200PreviewControls(item,imgs,host,img,null,undefined,firstStart,mode==='click',true);
        if(mode==='click')host.querySelector('[data-gxt-slot="1"]').click();
      }
      await new Promise(r=>setTimeout(r,500));
      const read=()=>{
        const current=mode==='draw'?item.cell.querySelector('[data-gxt-inline-preview]'):host;
        const bar=current?.querySelector('[data-gxt200-preview-controls]');
        const image=current?.querySelector('img');
        return {
          buttons:bar?[...bar.querySelectorAll('[data-gxt-slot]')].map(b=>b.textContent):[],
          roles:bar?bar.roles2027().map(i=>i<0?null:bar.images222[i].src):[],
          pressed:bar?[...bar.querySelectorAll('[data-gxt-slot][aria-pressed="true"]')].map(b=>b.textContent):[],
          shown:image?.getAttribute('src'),
          full:imgs.map(x=>x.src)
        };
      };
      const result=read();
      if(mode==='draw'&&count===5&&result.roles.length===4){
        await t.drawPreview(item,imgs);
        await new Promise(r=>setTimeout(r,200));
        result.redraw=read();
      }
      return result;
    }"""

    seq = 1500
    def render(count=5, mode="draw", flags=None, jp=False, kind="normal"):
        global seq
        seq += 1
        kinds[str(seq)] = kind
        return ev(runtime, {"id": seq, "count": count, "mode": mode, "flags": flags or {}, "jp": jp})

    for mode in ("draw", "initial", "click"):
        r = render(5, mode)
        assert r["buttons"] == ["1", "2", "3", "4"], (mode, r)
        assert r["roles"] == r["full"][1:], (mode, r)
        assert r["shown"] == r["full"][1] and r["pressed"] == ["1"], (mode, r)
        if "redraw" in r:
            assert r["redraw"]["roles"] == r["full"][1:] and r["redraw"]["shown"] == r["full"][1], r
        ok(f"runtime 300x200 leading thumbnail removed from five images ({mode})")

        r = render(4, mode)
        assert r["buttons"] == ["1", "2", "3", "4"], (mode, r)
        assert r["roles"] == r["full"] and r["shown"] == r["full"][0], (mode, r)
        ok(f"four-image entry keeps its 300x200 first image ({mode})")

    for kind in ("allsmall", "broken", "large"):
        for mode in ("draw", "initial"):
            r = render(5, mode, kind=kind)
            assert len(r["roles"]) == 4 and len(r["full"]) == 5 and r["roles"][0] == r["full"][0], (kind, mode, r)
            assert r["shown"] == r["full"][0], (kind, mode, r)
        ok(f"runtime keeps leading image when {kind}")

    for flags in ({"keep2027": True}, {"fourthLock224": True}, {"fallback2012": True}, {"type": "full"}):
        r = render(5, "draw", flags)
        assert r["full"][0] in r["roles"], (flags, r)
    r = render(5, "initial", jp=True)
    assert r["shown"] == r["full"][0] and len(r["roles"]) == 4 and len(r["full"]) == 5, r
    ok("protected images and other sites retain their images")

    hits.clear()
    cache = ev("""async()=>{
      const item={id:'1800',key:'1337x.to:1800',source:'1337x',scope:'en',url:'https://1337x.to/torrent/1800/cache/',title:'Cache Scene'};
      const urls=[
        'https://img3.pixhost.to/images/12/scene_one.jpg',
        'https://imx.to/u/i/scene_two.jpg',
        'https://images4.imagebam.com/aa/bb/full_scene.jpg',
        'https://cdn.example.com/final_collage.jpg'
      ];
      const full=urls.map(src=>({src,link:src,thumb:'',native228:true}));
      const key='gxt201-preview:1337x:1800';
      const old=images=>({linked205:true,sourceOrder207:true,complete:2,at:Date.now(),all2027:true,all2030:true,all2034:true,images});
      store[key]=old([{src:'https://cdn.example.com/leading-preview.jpg',link:'https://cdn.example.com/leading-preview.jpg',thumb:''},...full]);
      const stale=t.gxt201PreviewData(item);
      t.gxt201PreviewData(item,store[key].images,undefined,false);
      const partial={complete:t.gxt201PreviewData(item).complete,flag:!!store[key].all2035};
      gm.length=0;
      const refreshed=await t.gxt201ImageCandidates(item);
      const saved=structuredClone(store[key]);
      const fresh=t.gxt201PreviewData(item);
      await t.gxt201ImageCandidates(item);
      const fetches=gm.filter(u=>u.includes('/torrent/1800/')).length;
      store[key]=old(full);
      const four=t.gxt201PreviewData(item).complete;
      store[key]=old(full.slice(0,2));
      const short=t.gxt201PreviewData(item).complete;
      const thumbs=full.map(x=>({...x}));
      thumbs[0]={...thumbs[0],src:'https://cdn.example.com/thumbs/cache_first.jpg'};
      store[key]=old(thumbs);
      const thumb=t.gxt201PreviewData(item).complete;
      return {stale:stale.complete,partial,refreshed:refreshed.map(x=>x.src),saved,fresh:fresh.complete,fetches,four,short,thumb};
    }""")
    assert cache["stale"] is False, cache
    assert cache["partial"] == {"complete": False, "flag": False}, cache
    assert cache["saved"].get("all2035") and cache["saved"].get("all2034") and cache["saved"].get("all2030"), cache
    assert cache["fresh"] is True, cache
    assert lead not in cache["refreshed"] and len(cache["refreshed"]) == 4, cache
    assert cache["four"] is True and cache["short"] is False and cache["thumb"] is False, cache
    fetches = cache["fetches"] + sum("/torrent/1800/" in h for h in hits)
    assert fetches == 1, (fetches, cache)
    ok("old 1337x cache re-fetches once, removes leading thumbnail, and stores all2035")

    assert not errors, errors
    b.close()
print("ALL 2.0.36-grok TESTS PASSED")
