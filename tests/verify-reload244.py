from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
from perf204 import SETUP
src=Path("watch-monitor.user.js").read_text()
hook="""window.extra44={paused:()=>!!paused239,askScanFailure,wait:()=>failureDecision!==null};"""
code=src[:src.rindex("})();")]+hook+"})();"
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.set_default_timeout(8000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width"><body style="height:6000px">Fixture</body>'))
 p.goto('https://1337x.to/')
 ev=p.evaluate
 def attach():
  ev(SETUP,0)
  p.add_script_tag(content=code)
  p.wait_for_function("!!window.extra44")
  p.wait_for_timeout(500)
 attach()
 ev("""()=>{scrollTo(0,704);document.body.insertAdjacentHTML('afterbegin','<form id="challenge-form"><button>test</button></form>')}""")
 p.wait_for_function('extra44.paused()')
 p.reload()
 attach()
 p.wait_for_function("scrollY===704&&!extra44.paused()")
 print('PASS verification reload and position recovery')
 ev("""()=>{window.opened=[];window.GM_openInTab=url=>opened.push(url);
 window.out=[];extra44.askScanFailure({name:'Demo'}, {code:'VERIFY',url:'https://1337x.to/torrent/123/demo/'}).then(x=>out.push(x));}""")
 p.locator('[data-action="failure-open"]').first.click()
 assert ev('opened.length===1&&out.length===0')
 ev("""()=>{for(const h of [true,false,true,false]){Object.defineProperty(document,'hidden',{configurable:true,value:h});document.dispatchEvent(new Event('visibilitychange'))}}""")
 assert ev('out')==['retry'],ev('out')
 assert not errors,errors
 print('PASS scan verification open once, no automatic click, one retry on return')
 b.close()
