"""Mobile Chromium, synthetic sites, persisted GM storage double. No live traffic."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
from urllib.parse import urlsplit

code = Path('watch-monitor.user.js').read_text()
hook = """  window.wm212={loadState,saveState,loadCollection,saveCollection,siteFeedCard,
    recent:()=>loadCollection().recent,recordOpen,fetchDetailShared,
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
    def start(store=None,url='https://javdb.com/',hidden=False):
        page=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
        page.route('**/*',serve)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(4500)
        page.goto(url)
        page.evaluate(SETUP,3)
        if store:page.evaluate('s=>window.store=s',store)
        page.evaluate("""()=>{store['gxt-list-preview-v2']=1;store['gxt-list-preview']=false}""")
        if hidden:page.evaluate("Object.defineProperty(document,'hidden',{configurable:true,value:true})")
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
        try:r.wait_for()
        except Exception:
            print("REPORT FAILURE",errors,hits,p.evaluate("""()=>[wm212.read(ref)?.manualLocked,Array.from(document.querySelectorAll("[data-unread-row]"),x=>[x.className,x.innerText,x.getBoundingClientRect().y,x.querySelector("[data-gxt228-note]")?.outerHTML?.slice(0,150)])]"""));raise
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
    count=hits.count('/v/test0')
    row=open_row()
    print('JAVDB empty preview detail GETs',hits.count('/v/test0')-count)
    assert hits.count('/v/test0')-count==1,hits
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
    p.wait_for_function('''()=>document.querySelector('[data-unread-row="javdb:test0"] a.gxt-115-control')?.dataset.magnet.includes("aaaaaaaaaaaa")''')
    print('PASS combined result selected manually')
    assert not errors,errors

    assert [x['id'] for x in p.evaluate('wm212.recent()')]==['javdb:test0']
    p=start()
    p.evaluate("wm212.show('library205')")
    assert p.evaluate("wm212.recent()")==[]
    def expand(id):
        row=p.locator('[data-unread-row="javdb:test'+id+'"]')
        title=row.locator('.gxt-item-title')
        if 'gxt-row-open' in row.get_attribute('class'):title.tap()
        title.tap()
        p.wait_for_function("id=>wm212.recent()[0]?.id==='javdb:test'+id",arg=id)
    expand('1')
    first=p.evaluate('wm212.recent()[0].at')
    p.wait_for_timeout(650)
    expand('0')
    expand('1')
    recent=p.evaluate('wm212.recent()')
    assert [x['id'] for x in recent]==['javdb:test1','javdb:test0'] and recent[0]['at']>first,recent
    p.evaluate("""()=>{const a=wm212.loadCollection();a.items.saved={id:'saved',title:ref.title,url:ref.url,sourceId:ref.fullId,keys:[]};wm212.saveCollection(a);wm212.show('collection')}""")
    p.locator('[data-manage-collection="saved"] .gxt-item-title').tap()
    p.wait_for_function("wm212.recent()[0].kind==='saved'")
    assert len(p.evaluate('wm212.recent()'))==2
    p=reopen(p)
    p.evaluate("wm212.show('recent')")
    assert p.locator('#gxt-body .gxt-item-title').count()==2
    assert p.locator('#gxt-body .gxt-unread-list-row').first.get_attribute('data-manage-collection')=='saved'
    print('PASS panel expansion, repeat timestamp, saved/scan dedupe, close/reopen and rendered order')
    p=reopen(p,'https://javdb.com/v/test2')
    assert p.evaluate('wm212.recent()[0].id')=='javdb:test2'
    p=reopen(p,'https://1337x.to/torrent/444/example/?ref=tmp')
    assert p.evaluate("wm212.recent()[0].id")== '1337x:444'
    assert p.evaluate("wm212.recent()[0].url")=='https://1337x.to/torrent/444/example/'
    p.evaluate("wm212.show('recent')")
    assert '1337x' in p.locator('#gxt-body .gxt-unread-list-row').first.inner_text()
    assert p.evaluate("Object.keys(wm212.loadCollection().items).length")==1
    p.evaluate("""()=>{document.querySelector('#gxt-body').innerHTML=wm212.siteFeedCard({source:'sukebei',title:'Offline story',url:'https://sukebei.nyaa.si/view/555'})}""")
    p.locator('#gxt-body .gxt-item-title').tap()
    p.wait_for_function("wm212.recent()[0].id==='sukebei:555'")
    save=p.locator('[data-action=feed-save221]')
    save.tap()
    p.wait_for_function("Object.values(wm212.loadCollection().items).some(x=>x.sourceId==='sukebei:555')")
    assert '已收藏' in save.inner_text()
    save.tap()
    assert p.evaluate("Object.keys(wm212.loadCollection().items).length")==1
    print('PASS save and remove a non-library feed item without creating a scan record')
    p=reopen(p,'https://avsox.shop/cn/movies/test333')
    assert p.evaluate("wm212.recent()[0].id")=='avsox:test333'
    p=reopen(p,'https://fc2db.com/video/1234567')
    assert p.evaluate("wm212.recent()[0].id")=='fc2db:1234567'
    assert not errors,errors
    print('PASS native JAVDB, 1337x, AVSOX, FC2 and site feed, unsaved details do not create favorites')

    p=start(url='https://javdb.com/v/test1',hidden=True)
    assert not p.evaluate('wm212.recent()')
    p.evaluate("async()=>{await wm212.fetchDetailShared('/v/test0')}")
    assert not p.evaluate('wm212.recent()')
    p.evaluate("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))")
    p.wait_for_function("wm212.recent()[0]?.id==='javdb:test1'")
    before=p.evaluate('wm212.recent()')
    p.evaluate("window.dispatchEvent(new Event('focus'))")
    p.wait_for_timeout(700)
    assert p.evaluate('wm212.recent()')==before
    p.evaluate('''()=>{const a=wm212.loadCollection();a.recent=[{kind:'scan',id:'javdb:test0',at:1},
      {kind:'scan',id:'javdb:test1',at:9},{kind:'scan',id:'javdb:test1',at:2}];wm212.saveCollection(a);wm212.show('recent')}''')
    assert p.locator('#gxt-body [data-unread-row]').evaluate_all('nodes=>nodes.map(n=>n.dataset.unreadRow)')==['javdb:test1','javdb:test0']
    print('PASS hidden page, background detail fetch, visible return, unchanged focus and unsorted old history')
    assert not errors,errors
