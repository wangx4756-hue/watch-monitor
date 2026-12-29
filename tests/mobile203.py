from playwright.sync_api import sync_playwright
from pathlib import Path
from shutil import which
from urllib.parse import urlparse

html='''<meta name="viewport" content="width=device-width"><div class="movie-list"><div class="item"><a class="box" href="/v/test1"><div class="cover"><img src="/cover.jpg"></div><div class="video-title"><strong>ABP-123</strong> Example</div></a></div></div>'''
detail='<div class="video-cover"><img src="/a.jpg"></div><div class="preview-images"><img src="/b.jpg"></div>'
hits=[]
def route(r):
    path=urlparse(r.request.url).path
    hits.append(path)
    if path.endswith('.jpg'):
        w,h=(100,300) if path=='/b.jpg' else (300,100)
        r.fulfill(content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><rect width="100%" height="100%" fill="blue"/></svg>')
    else:r.fulfill(content_type='text/html',body=detail if path.startswith('/v/') else html)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport=dict(width=412,height=860),is_mobile=True,has_touch=True)
    p.set_default_timeout(3000)
    errors=[]
    p.on('pageerror',lambda e: (errors.append(e),print(e.stack[:300])))
    p.route('**/*',route)
    p.goto('https://javdb.com/')
    p.evaluate("""()=>{window.store={};window.GM_getValue=(k,d)=>store[k]??d;window.GM_setValue=(k,v)=>store[k]=v;window.GM_deleteValue=k=>delete store[k];window.GM_listValues=()=>Object.keys(store);window.GM_registerMenuCommand=()=>{};window.requests=[];window.GM_xmlhttpRequest=o=>{requests.push(o.url);o.onerror({})}}""")
    p.evaluate('''()=>{store.gxt_watch_state_v2={watchlist:[],items:{'javdb:test1':{url:'https://javdb.com/v/test1',source:'javdb',title:'ABP-123 Example',region:'jp',seen:true,date:new Date(Date.now()+28800000).toISOString().slice(0,10),gxt201NewAt:Date.now(),addedAt:Date.now()}}}}''')
    p.add_script_tag(content=Path('watch-monitor.user.js').read_text())
    p.wait_for_timeout(2400)
    assert '/v/test1' not in hits
    p.tap('#gxt-title-mode')
    p.wait_for_timeout(600)
    print(hits,p.locator('body').inner_text()[:300],p.evaluate('requests'))
    next_button=p.get_by_text('下一张',exact=True)
    y=next_button.bounding_box()['y']
    next_button.tap()
    p.wait_for_function("document.querySelector('.gxt-229-image')?.src.endsWith('/b.jpg')")
    assert abs(next_button.bounding_box()['y']-y)<2
    p.get_by_text('校准预览图',exact=True).tap()
    p.locator('#gxt-221-modal input').nth(1).check()
    p.get_by_text('保存首图',exact=False).tap()
    p.wait_for_function("document.querySelector('.gxt-229-image')?.src.endsWith('/b.jpg') && document.body.innerText.includes('2 / 3')")
    next_button.tap()
    p.wait_for_function("document.body.innerText.includes('3 / 3')")
    assert hits.count('/v/test1')==1
    p.tap('#gxt-title-mode')
    assert not next_button.is_visible()
    p.evaluate("""()=>{
        const key=JSON.stringify(['durable','magnet','jp','javdb','https://javdb.com/v/test1','abp:123','','ABP-123 Example','']);
        store['gxt236-resource:'+key]={status:'ready',source:'btsow',match:'编号一致',value:'magnet:?xt=urn:btih:'+'a'.repeat(40),res:720,sizeBytes:2e9,attempts:[{source:'btsow',status:'ready',res:720,sizeBytes:2e9,stage:'demo'}]};
    }""")
    p.tap('.video-title')
    p.wait_for_timeout(500)
    print(p.locator('body').inner_text()[:450],hits,p.evaluate('requests'))
    p.tap('[data-gxt228-note] button[aria-expanded=false]')
    p.tap('[data-gxt249-report] button:text-is("详情")')
    assert p.locator('#gxt-221-modal details:not([open])').count()==1
    p.tap('#gxt-221-modal button')
    assert not p.evaluate('requests')
    assert hits.count('/v/test1')==1
    p.tap('#gxt-fab')
    p.tap('[data-action="go-recent-updates"]')
    p.tap('[data-action="recent-updates-filter"][data-value="7"]')
    assert p.evaluate("Object.entries(store).some(([k,v])=>k.endsWith('_recent_updates_201')&&v.days===7)")
    assert p.locator('[data-unread-row]').count()==1
    p.tap('[data-action="recent-updates-filter"][data-value="en"]')
    assert p.locator('[data-unread-row]').count()==0
    p.tap('[data-action="recent-updates-filter"][data-value="jp"]')
    assert p.locator('[data-unread-row]').count()==1
    assert not errors
    print('PASS')
