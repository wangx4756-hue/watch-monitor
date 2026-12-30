"""Offline mobile Chromium. Synthetic pages only, no external requests."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
hook = """
window.q239={fetchWithTimeout,paused:()=>!!paused239,gxt228Search,gxt229ReadMedia,
 previewDisplayRoles2031, gxt2027Key,picture222,gxt2029MetricsStore,
 jvs2017Resolve, gxt2027JpOutcome, gxt2029GetSlotRecord, gxt201PreviewIdentity,
 mockJapan(){
  jvs2017SearchRows=async()=>{throw new RequestError('timeout','','TIMEOUT')};
  jvs2018BlogjavCollage=async()=>null;
 },
 recover(){
  jvs2017SearchRows=async()=>[];
  jvs2018BlogjavCollage=async()=>({url:'https://blogjav.net/demo',originals:[1,2].map(i=>({src:'https://img.example.com/demo'+i+'.jpg',type:'sample'}))});
 }
};
"""
code=raw[:raw.rindex("})();")]+hook+"})();"
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    p.set_default_timeout(7000)
    requests=[]
    errors=[]
    p.on("pageerror",lambda e: errors.append(str(e)))
    def route(r):
        u=r.request.url
        requests.append(u)
        if 'img.example.com' in u:
            if 'retry.jpg' in u and requests.count(u)<=2:
                return r.abort()
            return r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="1280" height="720" fill="green"/></svg>')
        r.fulfill(content_type='text/html',body='<title>Just a moment...</title><body style="height:7000px"><form id="challenge-form">Native verification</form></body>')
    p.route('**/*',route)
    p.goto('https://1337x.to/')
    ev=p.evaluate
    ev(SETUP,0)
    p.add_script_tag(content=code)
    p.wait_for_timeout(300)
    assert ev("!window.q239 && !log.length && !document.querySelector('#gxt-fab')") and p.inner_text("form")=="Native verification",errors
    ev("document.title='Garden'; document.querySelector('form').remove()")
    p.wait_for_function("!!window.q239 && !!document.querySelector('#gxt-fab')")
    ev("scrollTo(0,550);document.body.insertAdjacentHTML('afterbegin','<form id=challenge-form>Native verification</form>')")
    p.wait_for_function("q239.paused()")
    ev("""()=>{window.net=[];window.GM_xmlhttpRequest=o=>{
      net.push(o.url);setTimeout(()=>o.onload({status:200,responseText:'ok',finalUrl:o.url}),20);return {abort(){}}
    };window.resumeTest=q239.fetchWithTimeout('https://test.example.org/');scrollTo(0,0);}""")
    p.wait_for_timeout(300)
    assert ev("!net.length && getComputedStyle(document.querySelector('#gxt-fab')).display==='none'")
    ev("document.querySelector('form').remove()")
    p.wait_for_function("!q239.paused() && scrollY===550")
    assert ev("resumeTest.then(r=>r.text)")=="ok" and ev("net.length===1")
    print("PASS native verification before boot and during use, no request while blocked, single resume + scroll")
    got=ev("""async()=>{
      const item={source:'fc2db',url:'https://fc2db.com/articles/12345/',title:'Garden'};
      const doc=new DOMParser().parseFromString('<main><img class="cover" src="https://img.example.com/cover.jpg"><div class="sample_image"><img data-original-src="https://img.example.com/view.jpg?id=1"><img data-lazy="https://img.example.com/view.jpg?id=2"><img data-src="https://img.example.com/view.jpg?id=2&w=600"><img src="https://img.example.com/other.jpg"></div><div class="contact-sheet"><img src="https://img.example.com/sheet.jpg"></div><div class="related"><img src="https://img.example.com/sample999.jpg"></div></main>','text/html');
      const rows=await q239.gxt229ReadMedia(item,'full',()=>true,{url:item.url,doc});
      return {all:rows.map(x=>x.src),slots:q239.previewDisplayRoles2031(rows,item).map(i=>rows[i].src)};
    }""")
    assert [s.rsplit('/',1)[-1] for s in got['slots']]==['cover.jpg','view.jpg?id=1','view.jpg?id=2','sheet.jpg'],got
    assert any('other.jpg' in s for s in got['all']) and not any('sample999' in s for s in got['all']),got
    print('PASS FC2 multiple gallery sections, query identity and responsive dedupe, late sheet, exclude related')
    got=ev("""async()=>{
      const get=name=>q239.picture222({src:'https://img.example.com/'+name+'.jpg'},{url:'https://example.org/'});
      const bad=get('retry'),good=await Promise.all([get('good'),get('good')]);
      const failed=!(await bad),recovered=await get('retry');
      return [failed,recovered?.naturalWidth,good[0]===good[1],q239.gxt2029MetricsStore().imageHosts239];
    }""")
    assert got[:3]==[True,1280,True] and got[3]['img.example.com']['ok']==2 and got[3]['img.example.com']['count']==4,(got,requests)
    print("PASS isolated failure, bounded retry and recovery, merged download and per-host actual decode metrics")
    got=ev("""async()=>{
      const item={source:'avsox',url:'https://avsox.shop/cn/movie/n012345',code:'ABC-123',title:'ABC-123 Garden',missingStills224:2,hasSheet238:true};
      q239.mockJapan();
      const a=await q239.jvs2017Resolve(item);
      q239.recover();
      const b=await q239.jvs2017Resolve({...item,retry238:true});
      return [a.issues239,q239.gxt2027JpOutcome(document.body,a),b.originals?.length,b.partial224];
    }""")
    assert got==[['JAVStore · TIMEOUT'],'error',2,False],got
    print("PASS JP partial timeout identifies source and manual retry fills both stills, clears error")
    got=ev("""async()=>{
      let count=0;window.GM_xmlhttpRequest=o=>{
        count++;const timer=setTimeout(()=>o.onload({status:200,finalUrl:o.url,responseText:'<article><h3><a>ABC-123 Garden</a></h3><button data-magnet="magnet:?xt=urn:btih:'+'a'.repeat(40)+'"></button></article>'}),80);
        return {abort(){clearTimeout(timer);o.onabort?.()}};
      };
      const c=new AbortController(),a=q239.gxt228Search('btsow','ABC-123',c.signal).catch(e=>'cancelled');
      const b=q239.gxt228Search('btsow','ABC-123');c.abort();
      return [await a,(await b)[0]?.title,count];
    }""")
    assert got==['cancelled','ABC-123 Garden',1],got
    print("PASS BTSOW data-magnet parsed, cancelling one caller does not abort another")
    assert not errors,errors
    b.close()
