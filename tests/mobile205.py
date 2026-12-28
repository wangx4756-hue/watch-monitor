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
    assert page.locator('[data-unread-row]').first.evaluate("e=>getComputedStyle(e).borderTopColor")=='rgb(20, 148, 79)'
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
