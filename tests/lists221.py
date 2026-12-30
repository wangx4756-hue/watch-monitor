"""Mobile render, on-demand images, native navigation and shape of numbered roles."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
from perf204 import fixture, SETUP
import collections
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    page,hits,errors=fixture(b,'watch-monitor.user.js')
    page.tap('#gxt-title-mode')
    slots=page.locator('[data-unread-preview]')
    slots.first.locator('img').wait_for()
    page.wait_for_timeout(400)
    assert 1<=len([p for kind,p in hits if kind=='detail'])<24,hits
    for i in range(24):
        s=slots.nth(i)
        s.scroll_into_view_if_needed()
        s.locator('img').wait_for()
        assert s.locator('[data-gxt-slot]').all_text_contents()==['1','2','3','4','5','6','7','8']
        assert s.locator('[data-gxt-slot="8"]').is_enabled() and s.locator('[data-gxt-slot="8"]').get_attribute('data-gxt-fourth-type')=='sample'
    calls=collections.Counter(p for k,p in hits if k=='detail')
    assert len(calls)==24 and max(calls.values())==1,calls
    assert not errors,errors
    print('PASS lazy loading through 24 rows, one detail per row, no fake contact sheet')
    page.close()
    p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    p.set_default_timeout(5000)
    code=Path('watch-monitor.user.js').read_text()
    code=code[:code.rindex('})();')]+'window.hooks={previewRoles221,nativePagePlan221,siteFeedCard,gxt2019PanelPagerHtml};})();'
    html='<meta name="viewport" content="width=device-width"><div class="pagination"><a href="/sort-search/one/time/desc/6/">6</a><a href="/sort-search/one/time/desc/12/" rel="last">12</a></div>'
    p.route('**/*',lambda route:route.fulfill(content_type='text/html',body=html))
    p.goto('https://1337x.to/sort-search/one/time/desc/7/?filter=hd')
    p.evaluate(SETUP,0)
    p.add_script_tag(content=code)
    pager=p.locator('.gxt-pager2019').first
    pager.wait_for()
    assert pager.locator('button').all_inner_texts()==['首页','上一页','5','6','7','8','9','下一页','末页','跳转']
    roles=p.evaluate("""()=>{
      const cover={src:'c',type:'cover'},x={src:'x',type:'sample'},y={src:'y',type:'sample'},sheet={src:'f',type:'full'};
      return [[x,cover,sheet,y],[sheet],[x,x,sheet],[cover,x,y],[cover,sheet]].map(list=>hooks.previewRoles221(list,{source:'javdb'}))
    }""")
    assert roles==[[1,0,3,2],[-1,-1,-1,0],[0,-1,-1,2],[0,1,2,-1],[0,-1,-1,1]],roles
    pager.get_by_label('跳转页码').fill('9')
    pager.get_by_text('跳转',exact=True).tap()
    p.wait_for_url('https://1337x.to/sort-search/one/time/desc/9/?filter=hd')
    print('PASS native page 7 window 5..9, jump preserves search + sort + filter, sparse preview permutations')
    p.unroute('**/*')
    seen=[]
    def pages(route):
        url=route.request.url
        seen.append(url)
        link='<a href="?q=name&amp;page=4">4</a>' if 'page=2' in url else '<a href="?q=name&amp;page=7" rel="last">7</a>'
        route.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width"><div class="pagination">'+link+'</div>')
    p.route('**/*',pages)
    p.goto('https://javdb.com/search?q=name&sb=1&f=all&page=2')
    p.evaluate(SETUP,0)
    p.add_script_tag(content=code)
    pager.get_by_text('末页',exact=True).tap()
    p.wait_for_url('https://javdb.com/search?q=name&sb=1&f=all&page=7')
    assert [u.split('page=')[-1] for u in seen if 'page=' in u]==['2','4','7'],seen
    print('PASS sliding native pager resolves real end on tap only')
    b.close()
