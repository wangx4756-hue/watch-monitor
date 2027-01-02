"""Mobile interaction tests with synthetic pages and no external requests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
from perf204 import fixture

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page,hits,errors=fixture(browser,'watch-monitor.user.js')
    tap=page.tap
    panel=page.locator('#gxt-body')
    dock=page.locator('#gxt-dock')
    assert dock.is_visible()
    assert page.locator('[data-action=browse205][data-key=jp_series]').inner_text().endswith('24')
    assert not page.locator('[data-action=browse205][data-key=en_series]').count()
    assert page.locator('[data-unread-row]').first.evaluate("e=>getComputedStyle(e).borderTopColor")=='rgb(220, 239, 226)'
    def scroll(y,visible):
        panel.evaluate('(el,y)=>el.scrollTop=y',y)
        page.wait_for_timeout(220)
        assert dock.is_visible()==visible,(y,dock.is_visible())
    scroll(200,False)
    scroll(194,True)
    scroll(300,False)
    scroll(999999,True)
    scroll(0,True)
    tap('[data-action=browse205][data-key=jp_series]')
    tap('#gxt-fab')
    tap('[data-action=library205]')
    assert page.locator('[data-unread-row]').count()==24
    tap('#gxt-fab')
    tap('[data-action=go-unread]')
    assert page.locator('[data-action=browse205][data-key=jp_series].blue').count()
    tap('#gxt-title-mode')
    page.locator('[data-unread-preview] img').first.wait_for()
    page.locator('[data-unread-preview] img').first.tap()
    page.locator('#gxt-221-viewer').wait_for()
    tap('#gxt-221-viewer .gxt235-viewback')
    assert not errors,errors
    print('PASS filters, library, toolbar directions and edges, border and image viewer')
    page.context.close()
    page=browser.new_page(viewport={'width':412,'height':860},is_mobile=True,has_touch=True)
    page.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<body>fixture</body>'))
    page.goto('https://1337x.to/')
    code=Path('watch-monitor.user.js').read_text()
    page.add_script_tag(content=code.replace('  function previewCandidates(doc,base', '  window.candidates=previewCandidates;\n  function previewCandidates(doc,base'))
    result=page.evaluate("""()=>{
        const doc=new DOMParser().parseFromString('<div id="description"><img src="/tiny.jpg">'+
          [1,2,3,4].map(i=>'<a href="/full'+i+'.jpg"><img src="/thumb'+i+'.jpg"></a>').join('')+'</div>','text/html');
        return candidates(doc,'https://1337x.to/torrent/100/a/');
    }""")
    assert [x['src'] for x in result]==[f'https://1337x.to/full{i}.jpg' for i in range(1,5)],result
    assert all(not x['thumb'] for x in result)
    print('PASS four 1337x links without embedded thumbnail or fallback')

    # Feed confirmed update times independently of release and import dates. Exercise the actual panel handlers.
    p=browser.new_page(viewport=dict(width=412,height=860), is_mobile=True,has_touch=True)
    p.set_default_timeout(3500)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"/>') if r.request.url.endswith('.jpg') else r.fulfill(content_type='text/html',body='<meta name=viewport content=width=device-width><div class="video-cover"><img src="/main.jpg"></div><div class="preview-images"><img src="/2.jpg"><img src="/3.jpg"></div>'))
    p.goto('https://javdb.com/')
    from perf204 import SETUP
    p.evaluate(SETUP,3)
    p.evaluate("""()=>{
      const a=Object.values(store.gxt_watch_state_v2.items);
      a[0].date=a[1].date=new Date(Date.now()+28800000).toISOString().slice(0,10);
      a[1].isNew=false;a[1].seen=true;
      a[0].date="2011-02-03";
      a[2].date=a[1].date;
      a[0].gxt201NewAt=a[1].gxt201NewAt=Date.now();
      a[2].gxt201NewAt=Date.now()-10*86400000;
    }""")
    p.add_script_tag(content=code)
    p.tap('#gxt-fab')
    p.tap('[data-action=go-recent-unread]')
    assert p.locator('[data-unread-row]').count()==1
    p.tap('#gxt-fab')
    p.tap('[data-action=go-recent-updates]')
    assert p.locator('[data-unread-row]').count()==2
    p.locator('[data-unread-row] .gxt-item-title').first.tap()
    saved=p.locator('[data-unread-row] [data-action=unread-save]').first
    saved.tap()
    assert '已收藏' in saved.inner_text()
    p.tap('#gxt-fab')
    p.tap('#gxt-nav [data-action=go-more]')
    p.tap('[data-action=go-collection]')
    assert p.locator('[data-gxt201-saved-preview]').count()==1
    assert p.locator('#gxt-title-mode').is_visible()
    if '显示图' in p.locator('#gxt-title-mode').inner_text(): p.tap('#gxt-title-mode')
    p.get_by_text('下一张',exact=True).first.tap()
    assert not errors,errors
    print('PASS recent unread, update time limits, save and collection')
