"""Mobile Chromium with isolated Tampermonkey storage and no outside network."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP

src=Path('watch-monitor.user.js').read_text()
src=src[:src.rindex('})();')]+"""window.w={loadState,saveState,scopeEntries,coverageKeys,failureKeys,keyOf,gxt252CloudSnapshot,normalizeState,setWatchScanPaused};})();"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(is_mobile=True,has_touch=True,viewport=dict(width=390,height=844))
    p.set_default_timeout(4000)
    p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<meta name=viewport content=width=device-width><body>'))
    p.goto('https://javdb.com/')
    p.evaluate(SETUP,2)
    p.evaluate("""()=>{
      const s=store.gxt_watch_state_v2,k='jp_series::demo';
      s.watchlist.push({name:'Test',catId:'jp_actress',region:'jp'});
      s.jobs={jp:{keys:['completed',k,'jp_actress::Test'],cursor:1}};
      s.baselineKeys={[k]:true};s.scanInfo={[k]:{status:'failed',coverage:{gap:true}}};
      s.jpScanSnapshots={[k+'::javdb']:{gap:true,gapIds:['old'],at:123}};
    }""")
    p.add_script_tag(content=src)
    p.tap('#gxt-fab')
    def hold(key,action):
        loc=p.locator('.gxt-name-row .gxt-item-title[data-key="'+key+'"]')
        loc.scroll_into_view_if_needed()
        box=loc.bounding_box()
        p.mouse.move(box['x']+12,box['y']+10)
        p.mouse.down()
        p.wait_for_timeout(630)
        p.mouse.up()
        p.locator('.gxt-221-grid button').get_by_text(action,exact=True).first.tap()
    p.tap('[data-cat=jp_series][data-action=open-cat]')
    hold('jp_series::demo','停止扫描')
    assert p.evaluate("""()=>{
      const k='jp_series::demo',s=w.loadState(),snap=JSON.parse(new TextDecoder().decode(w.gxt252CloudSnapshot()));
      return !w.scopeEntries(s,'jp').map(w.keyOf).includes(k)&&!w.coverageKeys(s,'jp').includes(k)&&!w.failureKeys(s,'jp').includes(k)
       &&w.scopeEntries(s,'jp').some(e=>e.name==='Test')&&s.jobs.jp.cursor===1&&s.jobs.jp.keys.join(',')==='completed,jp_actress::Test'
       &&w.normalizeState(snap).watchlist.find(e=>w.keyOf(e)===k).scanPaused&&s.keywordItems[k].length===2;
    }""")
    p.tap('[data-action=back-home]')
    p.tap('[data-action=open-scan-paused]')
    hold('jp_series::demo','恢复扫描')
    assert p.evaluate("""()=>{
      const k='jp_series::demo',s=w.loadState();
      return w.scopeEntries(s,'jp').map(w.keyOf).includes(k)&&w.failureKeys(s,'jp').includes(k)&&s.baselineKeys[k]&&s.jpScanSnapshots[k+'::javdb'].at===123;
    }""")
    p.tap('[data-action=back-home]')
    p.tap('[data-cat=jp_actress][data-action=open-cat]')
    hold('jp_actress::Test','停止扫描')
    assert p.evaluate("()=>!w.scopeEntries(w.loadState(),'jp').some(e=>e.name==='Test')")
    print('PASS series/person long press, paused view, queue exclusion, resume, saved progress and cloud snapshot')
    browser.close()
