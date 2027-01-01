"""Chromium mobile touch gestures on the native page, navigation and viewer."""
from pathlib import Path
exec(Path('tests/mobile207.py').read_text().split('with sync_playwright()')[0])
script=script[:script.rindex('})();')]+'''window.openFixtureViewer=(img,jp)=>gxt221ImageViewer(img,jp);
window.avsoxSettled=()=>!!avsoxPlainKey&&!avsoxPlainBusy;
window.fixtureAvsox=()=>{
  document.documentElement.classList.add('gxt-avsox-plain');
  ensureAvsoxPlainStyle();ensureAvsoxPlainToggle();
  const rows=Array.from({length:24},(_,i)=>({id:'case'+i,source:'avsox',title:'Fixture '+i,url:location.origin+'/cn/movies/case'+i}));
  paintAvsoxPlainRows(rows,1,'demo');
};})();'''

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    ctx=browser.new_context(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    page=ctx.new_page()
    def route_fixture(route):
        if urlsplit(route.request.url).hostname=='avsox.shop':
            return route.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no,maximum-scale=1"><main></main>')
        return serve(route)
    page.route('**/*',route_fixture)
    page.set_default_timeout(7000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    cdp=ctx.new_cdp_session(page)
    def touch(kind,points=()):
        cdp.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(points)]))
    def pinch(y,distances):
        for i,d in enumerate(distances):
            touch('touchStart' if i==0 else 'touchMove',[(195-d,y),(195+d,y)])
        touch('touchEnd')
    def drag(start,end):
        touch('touchStart',[start])
        for t in range(1,5):
            touch('touchMove',[(start[0]+(end[0]-start[0])*t/4,start[1]+(end[1]-start[1])*t/4)])
        page.wait_for_timeout(135)
        touch('touchEnd')
    position_js='''()=>[visualViewport.scale,visualViewport.pageLeft,visualViewport.pageTop+
      (document.querySelector('#gxt-root[style*="display: flex"] .gxt-body,#gxt-avsox-plain')?.scrollTop||0)]'''
    def native_position():
        return page.evaluate(position_js)
    def native_zoom(label):
        pinch(320,[34,60,88,133])
        page.wait_for_function('visualViewport.scale>1.6')
        before=native_position()
        drag((245,365),(130,249))
        page.wait_for_function(f"p=>{{const v=({position_js})();return v[1]>p[1]+3&&v[2]>p[2]+3;}}",arg=before)
        forward=native_position()
        drag((145,249),(246,355))
        try:
            page.wait_for_function(f"p=>{{const v=({position_js})();return v[1]<p[1]-3&&v[2]<p[2]-3;}}",arg=forward)
        except Exception:
            print(label,before,forward,native_position())
            raise
        pinch(320,[155,118,65,20])
        page.wait_for_function('visualViewport.scale<1.08')
        print('PASS native pinch, diagonal pan in both directions and pinch reset',label)
    def load_1337():
        page.goto('https://1337x.to/sort-search/demo/time/desc/1/')
        page.evaluate(SETUP,0)
        page.add_script_tag(content=script)
        page.wait_for_timeout(650)
    load_1337()
    native_zoom('1337x')
    # Start viewer checks with a fresh page so compositor pinch-settle timing
    # cannot intercept the test tap that opens the inline preview.
    load_1337()
    page.wait_for_function('Math.abs(visualViewport.scale-1)<0.02')
    page.locator('td.name a').first.tap()
    image=page.locator('.gxt-preview-gallery img').first
    image.wait_for()
    image.evaluate('img=>img.scrollIntoView({block:"center"})')
    before=page.evaluate('scrollY')
    original=image.get_attribute('src')
    for japanese in [False,True]:
        if japanese:
            image.evaluate('(im)=>openFixtureViewer(im,true)')
        else:
            image.tap()
        viewer=page.locator('#gxt-221-viewer')
        stage=viewer.locator('.gxt-221-stage')
        stage.wait_for()
        pinch(320,[27,50,75,115,165])
        matrix="""()=>{const m=new DOMMatrix(getComputedStyle(document.querySelector('#gxt-221-viewer img')).transform);return [m.a,m.e,m.f]}"""
        page.wait_for_function(f'({matrix})()[0]>2.5')
        viewer.locator('.gxt-221-viewbar').get_by_text('重置').tap()
        page.wait_for_function(f'({matrix})()[0]===1')
        for _ in range(5):
            viewer.get_by_text('＋',exact=True).tap()
        page.wait_for_function(f'({matrix})()[0]>5')
        bounds=[]
        for dx,dy in [(1,1),(-1,-1),(-1,1),(1,-1)]:
            for _ in range(13):
                drag((195,360),(195+dx*145,360+dy*240))
            page.wait_for_timeout(70)
            corners=stage.evaluate("""el=>{
              const a=el.getBoundingClientRect(),b=el.querySelector('img').getBoundingClientRect();
              return [b.left-a.left,b.top-a.top,a.right-b.right,a.bottom-b.bottom];
            }""")
            bounds.append(corners)
            assert corners[0 if dx==1 else 2]>=-2 and corners[1 if dy==1 else 3]>=-2,corners
        page.keyboard.press('Escape')
        viewer.wait_for(state='detached')
        assert image.get_attribute('src')==original
        assert abs(page.evaluate('scrollY')-before)<2
        print('PASS actual four image corners reached, no swipe-close on zoom, Escape restores row',japanese,bounds)
    page.locator('#gxt-fab').tap()
    page.locator('#gxt-root').wait_for()
    page.wait_for_timeout(450)
    native_zoom('navigation')
    page.goto('https://avsox.shop/cn/search/demo')
    page.evaluate(SETUP,0)
    page.add_script_tag(content=script)
    # The fixture GM request fails asynchronously and replaces the list on completion.
    page.wait_for_function('window.avsoxSettled()')
    page.evaluate('fixtureAvsox()')
    page.locator('#gxt-avsox-plain .gxt-avsox-row').first.wait_for()
    page.wait_for_timeout(450)
    native_zoom('AVSOX')
    assert not errors,errors
    browser.close()
