"""Real Chromium taps on intercepted mobile pages. No site or GM network access."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP

code=Path("watch-monitor.user.js").read_text()
rows=''.join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">Example {i} Demo</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>' for i in range(100,116))
html='<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;transform:translateZ(0)}.container{min-height:3000px}</style><div class="container"><table class="table-list"><tbody>'+rows+'</tbody></table></div>'

def check(p):
    p.wait_for_timeout(180)
    info=p.evaluate("""()=>{
      const dock=document.querySelector('#gxt-dock'),cs=getComputedStyle(dock),r=dock.getBoundingClientRect();
      return [cs.backgroundColor,cs.paddingBottom,cs.pointerEvents,cs.boxShadow,r.bottom,
        ...['gxt-title-mode','gxt-fab'].map(id=>{
          const el=document.getElementById(id),b=el.getBoundingClientRect(),v=visualViewport;
          // Compare the on-screen tap target after compensating for page zoom.
          return b.top>=v.offsetTop && b.bottom<=v.offsetTop+v.height+1 && b.left>=v.offsetLeft && b.right<=v.offsetLeft+v.width+1 && b.height*v.scale>=42 && (v.scale===1||Math.abs(b.height*v.scale-44)<1) &&
            document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===el;
        }),document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)!==dock];
    }""")
    print(p.url,info)
    assert all(info[5:]) and info[:4]==['rgba(0, 0, 0, 0)','0px','none','none']

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    for av in (False,True):
        p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(4000)
        def native(r):
            if r.request.url.endswith('.jpg'):
                r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="100"/>')
            elif '/torrent/' in r.request.url:
                r.fulfill(content_type='text/html',body='<div id="description"><img src="/tiny.jpg">'+
                    ''.join(f'<a href="/original{i}.jpg"><img alt="{alt}" src="/thumb{i}.jpg"></a>' for i,alt in enumerate(['normal','contact sheet','sample','sample']))+'</div>')
            else:
                r.fulfill(content_type='text/html',body='<meta name=viewport content=width=device-width><body></body>' if av else html)
        p.route('**/*',native)
        p.goto('https://avsox.click/search/demo' if av else 'https://1337x.to/sort-search/demo/time/desc/1/')
        p.evaluate(SETUP.replace('https://javdb.com/v/test','https://1337x.to/torrent/2').replace('javdb','1337x').replace("'jp'","'en'"),24)
        p.evaluate("store['gxt-preview-mode206']='full'")
        p.add_script_tag(content=code.replace('  function paintAvsoxPlainRows(', '  window.paint=paintAvsoxPlainRows; function paintAvsoxPlainRows('))
        p.wait_for_timeout(850)
        if av:
            p.evaluate("""()=>paint(Array.from({length:45},(_,i)=>({id:String(i+100),url:location.origin+'/movies/'+(i+100),title:'Demo '+i})),2,'demo')""")
        check(p)
        assert p.evaluate("getComputedStyle(document.body).paddingBottom")=='0px'
        if av:
            assert p.evaluate("document.querySelector('#gxt-avsox-plain').getBoundingClientRect().bottom===innerHeight && parseInt(getComputedStyle(document.querySelector('#gxt-avsox-plain')).paddingBottom)<15")
        for area in (('#gxt-avsox-plain' if av else 'body'),'#gxt-body'):
            if area=='#gxt-body':
                p.tap('#gxt-fab')
                p.tap('[data-action=go-unread]')
                check(p)
            el=p.locator(area)
            h=el.evaluate('e=>e.clientHeight')
            for y,shown in [(180,False),(175,True),(270,False),(999999,True),(0,True)]:
                el.evaluate('(e,y)=>e.scrollTop=y',y)
                p.wait_for_timeout(160)
                assert p.locator('#gxt-dock').is_visible()==shown,(area,y,el.evaluate('e=>[e.scrollTop,e.scrollHeight]'))
                assert el.evaluate('e=>e.clientHeight')==h
            if not av and area=='body':
                p.set_viewport_size(dict(width=360,height=575))
                check(p)
                session=p.context.new_cdp_session(p)
                session.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=1.45))
                check(p)
                session.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=1))
                p.wait_for_timeout(200)
            before=p.inner_text('#gxt-title-mode')
            p.tap('#gxt-title-mode')
            p.wait_for_function('s=>document.querySelector("#gxt-title-mode").textContent!==s',arg=before)
            if not av and area=='body':
                gallery=p.locator('.gxt-preview-gallery').first
                gallery.locator('button[aria-pressed=true]:text-is("4")').wait_for(timeout=8000)
                assert gallery.locator('img').get_attribute('src').endswith('/original1.jpg')
                gallery.get_by_text('1',exact=True).tap()
                gallery.locator('button[aria-pressed=true]:text-is("1")').wait_for()
                assert gallery.locator('img').get_attribute('src').endswith('/original0.jpg')
            if area!='#gxt-body': p.tap('#gxt-title-mode')
        assert not errors,errors
        p.close()
    print('PASS native 1337x and AVSOX and panel hit tests, resize, zoom, scroll and tap')

    # Global preference and per-row override, using genuinely different aspect ratios.
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def serve(r):
        url=r.request.url
        if url.endswith('.jpg'):
            w,h=(100,300) if 'sheet' in url else (300,100)
            r.fulfill(content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"/>')
        elif '/v/' in url:
            r.fulfill(content_type='text/html',body='<div class="video-cover"><img src="/normal.jpg"></div><div class="contact-sheet"><img src="/sheet.jpg"></div>')
        else:
            r.fulfill(content_type='text/html',body='<meta name=viewport content=width=device-width><body>demo</body>')
    p.route('**/*',serve)
    p.goto('https://javdb.com/')
    p.evaluate(SETUP,3)
    p.add_script_tag(content=code)
    def mode(value):
        p.tap('#gxt-fab')
        p.tap('#gxt-nav [data-action=go-more]')
        p.tap('[data-action=preview-mode206][data-value='+value+']')
        assert p.evaluate("store['gxt-preview-mode206']")==value
        p.tap('#gxt-nav [data-action=go-unread]')
        if '显示图' in p.inner_text('#gxt-title-mode'):p.tap('#gxt-title-mode')
    mode('full')
    images=p.locator('[data-unread-preview] img')
    def source(n,name):
        p.wait_for_function("""([n,name])=>{
          const img=document.querySelectorAll('[data-unread-preview] img')[n];
          return img?.complete&&img.naturalWidth&&img.src.endsWith(name+'.jpg')
        }""",arg=[n,name])
    source(0,'sheet')
    source(1,'sheet')
    portrait=images.first.bounding_box()
    assert abs(portrait['width']*3-portrait['height'])<2 and portrait['height']<=609,portrait
    p.locator('[data-jvs2017-mode=single]').first.tap()
    source(0,'normal')
    source(1,'sheet')
    wide=images.first.bounding_box()
    assert abs(wide['height']*3-wide['width'])<2 and wide['width']>portrait['width'],wide
    assert p.evaluate("store['gxt-preview-mode206']")=='full'
    p.get_by_text('下一张',exact=True).first.tap()
    source(0,'sheet')
    mode('single')
    source(0,'normal')
    source(1,'normal')
    p.locator('[data-jvs2017-mode=full]').first.tap()
    source(0,'sheet')
    source(1,'normal')
    assert not errors,errors
    print('PASS global and independent image modes, actual next image and portrait/landscape sizing')
