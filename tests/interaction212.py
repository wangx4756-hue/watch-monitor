"""Mobile Chromium, synthetic sites, persisted GM storage double. No live traffic."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
from urllib.parse import urlsplit

code = Path('watch-monitor.user.js').read_text()
hook = """  window.wm212={loadState,saveState,loadCollection,saveCollection,siteFeedCard,
    recent:()=>loadCollection().recent,recordOpen,
    read:i=>gxt228Read(gxt228Key(i,'magnet')),
    save:(i,r)=>gxt228Save(gxt228Key(i,'magnet'),r),
    show:type=>{view={type};openPanel()},
    combined:(i,r)=>{gxt228Search=async()=>[r];return gxt249CombinedDialog(i,'ABP-123',[{name:'BTSOW',url:'https://btsow.garden/search/{keyword}'}])},
    fake:r=>{gxt228Search=async source=>[{source,title:r.targetTitle,url:r.value}]}};
"""
code = code.replace('  function validateBackup(parsed){',hook+'  function validateBackup(parsed){')
errors, hits = [], []
def serve(route):
    path = urlsplit(route.request.url).path
    hits.append(path)
    body = '<meta name=viewport content=width=device-width><body><h1>ABP-123 Example 0</h1>'
    route.fulfill(content_type='text/html',body=body)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    def start(store=None,url='https://javdb.com/'):
        page=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
        page.route('**/*',serve)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(4500)
        page.goto(url)
        page.evaluate(SETUP,3)
        if store:page.evaluate('s=>window.store=s',store)
        page.evaluate("""()=>{store['gxt-list-preview-v2']=1;store['gxt-list-preview']=false}""")
        page.add_script_tag(content=code)
        page.wait_for_function('!!window.wm212')
        page.wait_for_timeout(250)
        page.evaluate("""()=>{window.ref=wm212.loadState().items['javdb:test0']}""")
        return page

    def reopen(p,url='https://javdb.com/'):
        store=p.evaluate('store')
        p.close()
        return start(store,url)

    def button(label):
        return p.get_by_role('button',name=label,exact=True).first
    def report():
        r=p.locator('[data-unread-row="javdb:test0"] [data-gxt228-note]').first
        r.wait_for()
        if not r.locator('[data-gxt249-report]').is_visible():
            r.locator(':scope > button').first.tap()
        return r
    def candidates():
        report().locator('button',has_text='候选版本').first.tap()
    def open_row():
        p.evaluate("wm212.show('library205')")
        row=p.locator('[data-unread-row="javdb:test0"]')
        if "gxt-row-open" not in row.get_attribute("class"):
            row.locator(".gxt-item-title").tap()
        p.wait_for_timeout(1100)
        return row
    p=start()
    low='magnet:?xt=urn:btih:'+'a'*40
    high='magnet:?xt=urn:btih:'+'b'*40
    def resource(uri,res):
        return dict(status='ready',source='btsow',value=uri,targetTitle='ABP-123 Example 0 '+str(res)+'p',res=res,match='编号一致')
    p.evaluate('r=>wm212.save(ref,r)',resource(low,720))
    row=open_row()
    candidates()
    button('锁定当前结果').tap()
    p.wait_for_function('wm212.read(ref).manualLocked')
    p.evaluate('r=>wm212.fake(r)',resource(high,1080))
    report().get_by_text('重新核对',exact=True).tap()
    p.wait_for_function("wm212.read(ref).recheckNote?.includes('保留人工锁定')")
    assert p.evaluate('wm212.read(ref).value')==low
    p=reopen(p)
    row=open_row()
    assert '已锁定' in report().inner_text()
    assert 'a'*40 in row.locator('a.gxt-115-control').get_attribute('data-magnet')
    candidates()
    before=len(hits)
    button('解除锁定').tap()
    assert not p.evaluate('wm212.read(ref).manualLocked')
    assert before==len(hits)
    assert p.evaluate('r=>wm212.save(ref,r).value',resource(high,1080))==high
    print('PASS lock current selection, forced search, close/reopen, actual 115 control, unlock without request')
    p.evaluate('r=>wm212.combined(ref,r)',dict(source='btsow',url=low,title='ABP-123 Example 0 720p'))
    button('采用并锁定').tap()
    assert p.evaluate('wm212.read(ref).value')==low
    p.wait_for_function('wm212.read(ref).manualLocked')
    print('PASS combined result selected manually')
    assert not errors,errors
