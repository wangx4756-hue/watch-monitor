"""2.0.48-grok: Caribbeancompr official stills, AVSOX CDN cover retention,
stale Caribbeancom rejection, 001-006 HEAD probing, no JAVStore separator swap."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
assert re.search(r"// @name\s+1337x & JAVDB 本地新种监控导航\n", raw)
assert re.search(r"// @version\s+2\.0\.60-grok\n", raw)
assert "https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/v2.0.60-grok/watch-monitor.user.js" in raw

names = ",".join([
    "knownOfficialStudio2036", "knownOfficialHostStudio2036", "knownOfficialStillsMismatch2036",
    "knownOfficialCleanList2036", "knownOfficialStillsSpec", "knownOfficialStills",
    "jpWrongMedia238", "jvs2017RememberAvsox", "jvs2017Code", "gxt201PreviewData", "jvs2017Resolve",
])
cut = raw.rindex("})();")
code = raw[:cut] + "window.t={" + names + "};" + raw[cut:]

GM = r"""()=>{window.gm=[];window.headMode='ok';
window.GM_xmlhttpRequest=o=>{gm.push({url:o.url,method:o.method||'GET'});
 setTimeout(()=>{
  const u=new URL(o.url);
  if((o.method||'GET')==='HEAD' && (u.hostname.endsWith('caribbeancompr.com')||u.hostname.endsWith('caribbeancom.com'))){
    if(headMode==='network' && /\/001\.jpg$/.test(u.pathname)) return o.onerror({});
    const m=u.pathname.match(/\/00(\d)\.jpg$/);
    const n=m?Number(m[1]):0;
    const limit=u.hostname.includes('compr') ? (u.pathname.includes('121426_001')?1:3) : 5;
    const status=n && n<=limit ? 200 : 404;
    return o.onload({status,responseText:'',finalUrl:o.url,responseHeaders:'content-type: image/jpeg'});
  }
  if(u.hostname.endsWith('javstore.net')||u.hostname.endsWith('blogjav.net')){
    return o.onload({status:200,responseText:'<html><body></body></html>',finalUrl:o.url,responseHeaders:''});
  }
  o.onerror({});
 },10);return {abort(){}};};}"""

def ok(name):
    print("PASS", name)

with sync_playwright() as pw:
    exe = "/usr/bin/chromium" if Path("/usr/bin/chromium").exists() else "/usr/bin/google-chrome"
    b = pw.chromium.launch(executable_path=exe)
    p = b.new_page(viewport=dict(width=390, height=844))
    p.set_default_timeout(15000)
    p.route("**/*", lambda r: r.fulfill(content_type="text/html", body="<html><body>fixture</body></html>"))
    p.goto("https://avsox.shop/cn/")
    p.evaluate(SETUP, 0)
    p.evaluate(GM)
    p.add_script_tag(content=code)
    p.wait_for_function("!!window.t")

    spec = p.evaluate("""()=>{
      const compr=t.knownOfficialStillsSpec({code:'122826_001',title:'122826_001 Demo',series:'caribbeancompr'},{code:'122826_001'},'caribbeancompr');
      const main=t.knownOfficialStillsSpec({code:'122826-001',title:'Caribbeancom 122826-001'},{code:'122826-001'},'caribbeancom');
      const pon=t.knownOfficialStillsSpec({code:'122826_001',title:'一本道 122826_001'},{code:'122826_001'},'');
      return {compr,main,pon,studio:t.knownOfficialStudio2036({series:'caribbeancompr',code:'122826_001'},'caribbeancompr')};
    }""")
    assert spec["studio"] == "caribbeancompr", spec
    assert spec["compr"]["studio"] == "caribbeancompr" and spec["compr"]["site"] == "Caribbeancompr", spec
    assert spec["compr"]["code"] == "122826_001", spec
    assert spec["compr"]["pageUrl"] == "https://www.caribbeancompr.com/moviepages/122826_001/index.html", spec
    assert spec["compr"]["direct"] == [f"https://www.caribbeancompr.com/moviepages/122826_001/images/l/00{n}.jpg" for n in range(1,7)], spec
    assert spec["main"]["direct"] == [f"https://www.caribbeancom.com/moviepages/122826-001/images/l/00{n}.jpg" for n in range(1,7)], spec
    assert spec["pon"]["site"] == "1Pondo", spec
    ok("caribbeancompr spec uses underscore official paths and both Caribbean studios probe 001-006")

    sep = p.evaluate("""()=>{
      const stale={src:'https://www.caribbeancom.com/moviepages/122826-001/images/l/001.jpg',origin2027:'Caribbeancom',officialSample224:true,type:'sample'};
      const own={src:'https://www.caribbeancompr.com/moviepages/122826_001/images/l/001.jpg',origin2027:'Caribbeancompr',officialSample224:true,type:'sample'};
      const item={code:'122826_001',title:'122826_001 Demo',series:'caribbeancompr',jvsStudio:'caribbeancompr',source:'avsox',region:'jp',url:'https://avsox.shop/cn/movies/kgzwyqy'};
      const main={code:'122826-001',title:'Caribbeancom 122826-001',jvsStudio:'caribbeancom',source:'avsox'};
      return {
        stale:t.knownOfficialStillsMismatch2036(item, stale),
        own:t.knownOfficialStillsMismatch2036(item, own),
        reverse:t.knownOfficialStillsMismatch2036(main, own),
        cleaned:t.knownOfficialCleanList2036(item,[stale,own]).list.map(x=>x.src)
      };
    }""")
    assert sep["stale"] is True and sep["own"] is False and sep["reverse"] is True, sep
    assert sep["cleaned"] == ["https://www.caribbeancompr.com/moviepages/122826_001/images/l/001.jpg"], sep
    ok("stale Caribbeancom images are rejected on 122826_001 while Caribbeancompr images stay")

    cover = p.evaluate("""()=>{
      const src='https://file.netcdn.space/storage/caribbeancom/moviepages/121426_001/images/l_l.jpg';
      const item={code:'121426_001',title:'121426_001 イラマチオで神対応するエッチなサンタちゃん',url:'https://avsox.shop/cn/movies/kmgeoza',source:'avsox',region:'jp',cover:src};
      t.jvs2017RememberAvsox([{movieId:'kmgeoza',movieFanHao:'121426_001',from:'caribbeancompr',movieOldUrl:'https://www.caribbeancompr.com/moviepages/121426_001/index.html',posterLarge:src}]);
      const hyphen='https://file.netcdn.space/storage/caribbeancom/moviepages/122826-001/images/l_l.jpg';
      const main={code:'122826-001',title:'Caribbeancom 122826-001',url:'https://avsox.shop/cn/movies/kpaxgbd',source:'avsox',region:'jp',jvsStudio:'caribbeancom'};
      return {
        wrong:t.jpWrongMedia238(item,{src,type:'cover',original223:true}),
        cleaned:t.knownOfficialCleanList2036(item,[{src,type:'cover',original223:true}]).list.map(x=>x.src),
        saved:t.gxt201PreviewData(item,[{src,type:'cover',original223:true}]).images.map(x=>x.src),
        studio:t.knownOfficialStudio2036({...item,jvsStudio:'caribbeancompr'},'caribbeancompr'),
        mainKeepsHyphen:t.jpWrongMedia238(main,{src:hyphen,type:'cover'}),
        mainRejectsUnder:t.jpWrongMedia238(main,{src:'https://file.netcdn.space/storage/caribbeancom/moviepages/122826_001/images/l_l.jpg',type:'cover'})
      };
    }""")
    assert cover["wrong"] is False, cover
    assert cover["cleaned"] == ["https://file.netcdn.space/storage/caribbeancom/moviepages/121426_001/images/l_l.jpg"], cover
    assert cover["saved"] == cover["cleaned"], cover
    assert cover["studio"] == "caribbeancompr", cover
    assert cover["mainKeepsHyphen"] is False and cover["mainRejectsUnder"] is True, cover
    ok("AVSOX netcdn cover for 121426_001 is kept after Caribbeancompr studio is known")

    stills = p.evaluate("""async ()=>{
      const compr=await t.knownOfficialStills({code:'121426_001',title:'121426_001 Demo',jvsStudio:'caribbeancompr',series:'caribbeancompr'},{code:'121426_001'},'caribbeancompr');
      const pr=await t.knownOfficialStills({code:'122826_001',title:'122826_001 Demo',jvsStudio:'caribbeancompr',series:'caribbeancompr'},{code:'122826_001'},'caribbeancompr');
      const main=await t.knownOfficialStills({code:'122826-001',title:'Caribbeancom 122826-001',jvsStudio:'caribbeancom'},{code:'122826-001'},'caribbeancom');
      headMode='network';
      let err='';
      try{await t.knownOfficialStills({code:'122826-001',title:'Caribbeancom 122826-001',jvsStudio:'caribbeancom'},{code:'122826-001'},'caribbeancom');}
      catch(e){err=String(e&&e.message||e);}
      headMode='ok';
      return {compr:compr.map(x=>x.src), pr:pr.map(x=>x.src), main:main.map(x=>x.src), err, methods:[...new Set(gm.filter(x=>/images\\/l\\//.test(x.url)).map(x=>x.method))]};
    }""")
    assert stills["compr"] == ["https://www.caribbeancompr.com/moviepages/121426_001/images/l/001.jpg"], stills
    assert stills["pr"] == [f"https://www.caribbeancompr.com/moviepages/122826_001/images/l/00{n}.jpg" for n in range(1,4)], stills
    assert stills["main"] == [f"https://www.caribbeancom.com/moviepages/122826-001/images/l/00{n}.jpg" for n in range(1,6)], stills
    assert stills["err"] == "network", stills
    assert stills["methods"] == ["HEAD"], stills
    ok("HEAD probe keeps 200 stills in order, drops 404s, and propagates first-image network errors")

    queries = p.evaluate("""async ()=>{
      gm.length=0;
      const item={code:'122826_001',title:'122826_001 Demo',url:'https://avsox.shop/cn/movies/kgzwyqy',source:'avsox',region:'jp',jvsStudio:'caribbeancompr',missingStills224:2,retry238:true};
      t.jvs2017RememberAvsox([{movieId:'kgzwyqy',movieFanHao:'122826_001',from:'caribbeancompr',movieOldUrl:'https://www.caribbeancompr.com/moviepages/122826_001/index.html'}]);
      await t.jvs2017Resolve(item);
      const jvs=gm.map(x=>x.url).filter(u=>u.includes('javstore.net'));
      gm.length=0;
      const main={code:'122826-001',title:'Caribbeancom 122826-001',url:'https://avsox.shop/cn/movies/kpaxgbd',source:'avsox',region:'jp',jvsStudio:'caribbeancom',missingStills224:2,retry238:true};
      await t.jvs2017Resolve(main);
      const jvsMain=gm.map(x=>x.url).filter(u=>u.includes('javstore.net'));
      return {jvs,jvsMain};
    }""")
    joined = " ".join(queries["jvs"])
    assert "122826-001" not in joined and "122826_001" in joined, queries
    joined_main = " ".join(queries["jvsMain"])
    assert "122826_001" not in joined_main and "122826-001" in joined_main, queries
    ok("JAVStore date-code search keeps the original separator and does not swap _ and -")

    b.close()
print("ALL 2.0.48-grok TESTS PASSED")
