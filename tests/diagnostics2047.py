"""Exercise capture-phase list handlers, native <details>, empty galleries and narrow screens."""
import os
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
src=Path(os.environ.get('WM_OLD47','watch-monitor.user.js')).read_text()
hooks=r"""
window.d47={
 scans:()=>{view={type:'scans'};openPanel()},
 test:async()=>{
   const item={title:'110226_001 Fixture',code:'110226_001',source:'avsox',url:'https://avsox.shop/cn/movie/test47'};
   const m=gxt2029MetricsStore();
   Object.assign(m,{originAttempts:4218,originSuccess:3785,backfillAttempts:1947,backfillSuccess:1449,fourSlotChecks:3179,fourSlotComplete:1414});
   jvs2017SearchRows=async()=>[{title:'110226_01 Other'}];
   fetchHtml=async url=>{throw new RequestError('error',url,'TIMEOUT')};
   await jvs2017Resolve(item);
   const slot=document.createElement('div');slot.id='fixture47';
   bodyEl.prepend(slot);
   slot.dataset.gxt201Record=gxt201PreviewIdentity(item);
   gxt200PreviewControls({...item,slot},[],slot,null,null,undefined,-1,true);
   gxt2027SetStatus(item,'error');
   gxt2029SetSlotState(item,-1,'搜索异常','测试结束');
   bodyEl.scrollTop=0;
 }
};
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
 p.set_default_timeout(5000)
 p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width"><body>Fixture</body>'))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('https://avsox.shop/cn/')
 p.evaluate(SETUP,0)
 p.add_script_tag(content=src[:src.rindex('})();')]+hooks+'})();')
 p.wait_for_timeout(500)
 p.evaluate('d47.scans()')
 p.evaluate('d47.test()')
 note=p.locator('#fixture47 [data-gxt2027-note]')
 trace=p.locator('#fixture47 [data-gxt2029-trace]')
 note.tap()
 message=trace.inner_text() if trace.count() else ''
 print('tap zero-image status:',message,flush=True)
 note.tap()
 assert not trace.count()
 p.evaluate('d47.scans()')
 metrics=p.locator('[data-gxt2029-metrics]')
 details=metrics.locator('details').first
 summary=details.locator('summary')
 summary.tap()
 opened=details.evaluate('el=>el.open')
 print('tap history:',opened,flush=True)
 if opened:
    log=details.inner_text()
    summary.tap()
    assert not details.evaluate('el=>el.open')
 for width in [390,320,412]:
    p.set_viewport_size(dict(width=width,height=840))
    size=metrics.locator('.gxt-scan-totals').evaluate('el=>[el.clientWidth,el.scrollWidth,el.lastElementChild.getBoundingClientRect().right,innerWidth]')
    print('metrics',width,size,flush=True)
    if not os.getenv('WM_OLD47'):assert size[1]<=size[0]+1 and size[2]<=width+1,size
 if not os.getenv('WM_OLD47'):
    assert opened and not errors,errors
    for word in ['110226_001','Blogjav','超时','番号','过滤','ms']:
        assert word in message and word in log,(word,message,log)
    verify=metrics.locator('details').nth(1)
    verify.locator('summary').tap()
    assert verify.evaluate('el=>el.open')
 b.close()
