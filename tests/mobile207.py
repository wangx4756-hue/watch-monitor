"""Mobile Chromium, intercepted 1337x pages with unlabelled original images. No outside traffic."""
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from perf204 import SETUP

script = Path("watch-monitor.user.js").read_text()
counts = {101:4, 102:3, 103:2}
rows = ''.join(f'<tr><td class="name"><a href="/torrent/{i}/demo/">Example {i} Demo</a></td><td class="size">1 GB</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>' for i in counts)
html = '''<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;transform:translateZ(0)}.container{min-height:2600px}
:is(#gxt-dock,.gxt-preview-gallery) button:before,:is(#gxt-dock,.gxt-preview-gallery) button:after{content:"";background:#f0f;position:absolute;width:80px;height:20px}
.gxt-preview-open{height:650px;min-height:620px;aspect-ratio:1/2}
</style><div class="container"><table class="table-list"><tbody>'''+rows+'</tbody></table></div>'
hits,errors=[],[]
def serve(route):
    path=urlsplit(route.request.url).path
    hits.append(path)
    if path.startswith('/torrent/'):
        i=int(path.split('/')[2])
        links=''.join(f'<a href="/{i}-{n}.jpg"><img src="/thumb{n}.jpg"></a>' for n in range(1,counts[i]+1))
        route.fulfill(content_type='text/html',body=f'<div id="description"><img src="/tiny.jpg">{links}</div>')
    elif path.endswith('.jpg'):
        i,n=map(int,path[1:-4].split('-'))
        h=1260 if n==counts[i] else (300 if n==1 else 180)
        tiles=''.join(f'<rect x="{x*200+4}" y="{y*140+4}" width="192" height="132" fill="hsl({(y*20+x*60)%360},40%,55%)"/>' for x in range(3) for y in range(9)) if h==1260 else ''
        route.fulfill(content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" width="600" height="{h}"><rect width="600" height="{h}" fill="{"#214466" if n==1 else "#c78e26"}"/>{tiles}</svg>')
    else:route.fulfill(content_type='text/html',body=html)

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(6500)
    p.route('**/*',serve)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('https://1337x.to/sort-search/demo/time/desc/1/')
    p.evaluate(SETUP,0)
    p.evaluate("""()=>{for(const i of [101,102,103])
      store.gxt_watch_state_v2.items['1337x:'+i]={title:'Example '+i+' Demo',source:'1337x',region:'en',url:location.origin+'/torrent/'+i+'/demo/',isNew:true,seen:false,addedAt:Date.now()-i}
      const s=store.gxt_watch_state_v2;s.watchlist=[{catId:'en_series',name:'demo',region:'en'}];s.keywordItems={'en_series::demo':Object.keys(s.items)}
    }""")
    p.add_script_tag(content=script)
    dock=p.locator('#gxt-dock')
    toggle=p.locator('#gxt-1337-mode')
    pics=p.locator('#gxt-title-mode')
    g=p.locator('.gxt-preview-gallery')
    def dockcheck(labels):
        dock.wait_for()
        assert dock.locator('button:visible').all_inner_texts()==labels
        assert dock.evaluate("""d=>{
          const c=getComputedStyle(d),v=visualViewport,bs=[...d.children];
          if(c.pointerEvents!=='none'||c.backgroundColor!=='rgba(0, 0, 0, 0)'||c.boxShadow!=='none')return false;
          return bs.every((e,i)=>{
            const r=e.getBoundingClientRect(),s=getComputedStyle(e),a=bs[0].getBoundingClientRect();
            return r.left>=0 && r.right<=v.width+1 && r.bottom<=v.height+1 && r.top===a.top && r.height===44 &&
             getComputedStyle(e,'::before').content==='none' && getComputedStyle(e,'::after').content==='none' &&
             s.backdropFilter==='none' && s.boxShadow==='none' && s.animationName==='none' &&
             [0.18,0.5,0.82].every(x=>document.elementFromPoint(r.x+r.width*x,r.y+22)===e) &&
             (!i || !d.contains(document.elementFromPoint(r.x-3,r.y+22)));
          });
        }""")
    def actual(expected):
        p.wait_for_function("""expected=>[...document.querySelectorAll('.gxt-preview-gallery')].length===expected.length &&
          expected.every(([i,n],k)=>{
            const g=document.querySelectorAll('.gxt-preview-gallery')[k],img=g.querySelector('img');
            return img?.complete && img.naturalWidth===600 && img.currentSrc.endsWith('/'+i+'-'+n+'.jpg') &&
              g.querySelector('button[aria-pressed=true]')?.textContent===String(n===expected[k][1]&&n===({101:4,102:3,103:2})[i]?4:n)
          })""",arg=list(expected.items()))
        p.wait_for_timeout(70)
    def sizes():
        return g.first.evaluate("""g=>{
          const img=g.querySelector('img'),r=img.getBoundingClientRect(),a=g.closest('td').querySelector('a').getBoundingClientRect(),
            b=img.parentElement.getBoundingClientRect(),box=g.getBoundingClientRect(),n=g.querySelector('[aria-pressed=true]').getBoundingClientRect();
          return [r.x,r.width,r.height,a.x,a.width,b.height,box.bottom-r.bottom,n.top,r.height-r.width*img.naturalHeight/img.naturalWidth,document.documentElement.scrollWidth];
        }""")
    def assert_size(v):
        x,w,h,ax,aw,bh,gap,top,err,doc=v
        assert abs(x-ax)<1 and abs(w-aw)<1 and abs(2*x+w-doc)<1 and abs(bh-h)<1 and abs(gap)<1 and abs(err)<1 and doc==390,v
    def shot(name):p.screenshot(path='/tmp/207-'+name+'.png')
    singles={i:1 for i in counts}
    dockcheck(['显示图','单图','导航'])
    pics.tap()
    actual(singles)
    dockcheck(['隐藏图','单图','导航'])
    assert all(hits.index(f'/{i}-1.jpg')<=hits.index(x) for i in counts for x in hits if x.startswith(f'/{i}-') and x.endswith('.jpg')),hits
    for k,n in enumerate(counts.values()):
        assert g.nth(k).locator('button[data-gxt-slot][aria-pressed]').all_inner_texts()==['1','2','3','4']
        assert g.nth(k).locator('button[data-gxt-slot]:disabled').count()==4-n
    assert not g.get_by_text('上一张',exact=True).count() and not g.get_by_text('下一张',exact=True).count()
    shot('one')
    toggle.tap()
    actual(counts)
    dockcheck(['隐藏图','全片','导航'])
    shot('full')
    toggle.tap()
    actual(singles)
    toggle.tap()
    actual(counts)
    before=sizes()
    for n in [1,4,2]:
        g.first.get_by_text(str(n),exact=True).tap()
        actual({**counts,101:n})
        v=sizes()
        assert_size(v)
        assert abs(v[7]-before[7])<1 and toggle.inner_text()=='全片',v
        print('Image',n,'geometry',v)
    shot('two')
    g.first.locator('img').tap()
    p.tap('#gxt-221-viewer .gxt235-viewback')
    toggle.tap()
    actual(singles)
    pics.tap()
    g.first.wait_for(state='hidden')
    after=len(hits)
    toggle.tap()
    p.wait_for_timeout(150)
    assert not any(x.endswith('.jpg') for x in hits[after:]),hits[after:]
    pics.tap()
    actual(counts)
    assert sum(x.startswith('/torrent/') for x in hits)==len(counts),hits
    height=p.evaluate('document.scrollingElement.scrollHeight')
    for y in (180,175,275,269,485,480,690,680,0):
        p.evaluate("y=>scrollTo(0,y)",y)
        p.wait_for_timeout(100)
        if y in [180,275,485,690]:
            assert not dock.is_visible()
            if y==485:shot('away')
        else:
            dockcheck(['隐藏图','全片','导航'])
            if y==480:shot('back')
        assert p.evaluate('document.scrollingElement.scrollHeight')==height
    stored=p.evaluate('store')
    p.reload()
    p.evaluate(SETUP,0)
    p.evaluate('s=>window.store=s',stored)
    p.add_script_tag(content=script)
    actual(counts)
    dockcheck(['隐藏图','全片','导航'])
    p.tap('#gxt-fab')
    p.locator('#gxt-root').wait_for()
    p.tap('[data-action=library205]')
    first=p.locator('[data-unread-preview]').first
    first.locator('img').wait_for()
    assert first.evaluate("""slot=>{
      const title=slot.closest('article').querySelector('.gxt-item-title'),r=title.getBoundingClientRect(),
        img=slot.querySelector('img').getBoundingClientRect(),pad=parseFloat(getComputedStyle(title).paddingLeft),
        active=slot.querySelector('button[aria-pressed=true]');
      return Math.abs(img.x-r.x-pad)<1 && Math.abs(img.width-r.width+2*pad)<1 &&
        getComputedStyle(active).backgroundColor==='rgb(54, 125, 220)' && active.textContent==='4';
    }""")
    shot('panel')
    toggle.tap()
    p.wait_for_function("document.querySelector('[data-unread-preview] img')?.currentSrc.endsWith('-1.jpg')")
    first.get_by_text('2',exact=True).tap()
    p.wait_for_function("document.querySelector('[data-unread-preview] img')?.currentSrc.endsWith('-2.jpg')")
    assert not errors,errors
    print('PASS mobile 1337x mode, number, width, wrapping, scrolling, zoom, no refetch and reload',hits)
