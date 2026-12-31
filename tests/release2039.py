"""Offline mobile Chromium. Synthetic pages only, no external requests."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP

raw = Path("watch-monitor.user.js").read_text()
hook = """
window.q239={fetchWithTimeout,paused:()=>!!paused239,gxt228Search};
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
    logs=ev("GM_getValue('gxt-verify241',[])")
    assert any('启动验证等待' in line for line in logs) and any('验证暂停' in line for line in logs) and any('恢复页面' in line for line in logs),logs
    print("PASS verification history includes boot, pause and page restoration")
    print("PASS native verification before boot and during use, no request while blocked, single resume + scroll")
    ev("""()=>{const f=document.createElement('iframe');f.id='probe44';f.src='https://challenges.cloudflare.com/test';f.hidden=true;document.body.append(f)}""")
    p.wait_for_timeout(250)
    assert not ev('q239.paused()')
    ev("document.querySelector('#probe44').hidden=false")
    p.wait_for_function("q239.paused()")
    ev("""()=>{document.querySelector('#probe44').style.display='none';window.tick44=setInterval(()=>document.body.append(document.createTextNode(' ')),40)}""")
    p.wait_for_function("!q239.paused()",timeout=1800)
    ev("clearInterval(tick44)")
    print('PASS visible challenge frame, hidden widget and busy-page recovery')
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
