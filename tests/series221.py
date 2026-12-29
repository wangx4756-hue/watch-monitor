"""Offline mobile Chromium. Synthetic series with interleaved release and listing dates."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,parse_qs
from perf204 import SETUP
code=Path('watch-monitor.user.js').read_text()
start='https://javstore.net/search?q=1Pondo+Aurora&gxtjvs=jvsunc&order=desc&filter=hd'
hits=[]
errors=[]
broken=False
def respond(route):
    url=urlsplit(route.request.url)
    if url.path!='/search':
        route.abort()
        return
    q=parse_qs(url.query)
    n=int(q.get('page',['1'])[0])
    hits.append(n)
    assert q['q']==['1Pondo Aurora'] and q['order']==['desc'] and q['filter']==['hd']
    rows=[]
    for i in range(10):
        serial=n*10+i
        date=f'202{n}-01-{i+1:02d}' if i else ''
        rows.append(f'<a href="/{serial}-test-pn.html" data-series="Aurora" data-release-date="{date}"><h3>一本道 Aurora {serial}</h3><p>28/01/2030</p></a>')
    if broken:rows.append('<a href="/39-test-pn.html"><h3></h3></a>')
    rows.append('<a href="/800-extra-pn.html" data-series="Ocean"><h3>1Pondo Aurora Ocean</h3></a>')
    rows.append('<a href="/801-extra-pn.html"><h3>1Pondo Ocean</h3></a>')
    nxt=f'<a href="?q=1Pondo+Aurora&page={n+1}">Next</a>' if n<3 else ''
    route.fulfill(content_type='text/html; charset=utf-8',body='<meta name="viewport" content="width=device-width"><div class="flex-1 min-w-0"><div class="grid">'+''.join(rows)+'</div></div>'+nxt)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    p.set_default_timeout(7000)
    p.route('**/*',respond)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def open_list(snapshot):
        p.goto(start)
        p.evaluate(SETUP,0)
        if snapshot:p.evaluate('s=>window.store=s',snapshot)
        p.add_script_tag(content=code)
    idx="Object.entries(store).find(([k])=>k.startsWith('gxt-jvs-series221:'))?.[1]"
    open_list(None)
    p.wait_for_function(idx+'?.next===3')
    saved=p.evaluate('store')
    hits.clear()
    open_list(saved)
    p.wait_for_function(idx+'?.done')
    assert hits==[1,3],hits
    rows=p.locator('#gxt-avsox-plain .gxt-avsox-row')
    p.wait_for_function("document.querySelector('.gxt-avsox-row')?.dataset.id==='39'")
    def ids():return rows.evaluate_all('rs=>rs.map(r=>+r.dataset.id)')
    first=ids()
    assert first==[n*10+i for n in (3,2,1) for i in range(9,0,-1)][:20],first
    pager=p.locator('#gxt-avsox-plain .gxt-avsox-pager')
    pager.get_by_label('跳转页码').fill('2')
    pager.get_by_text('跳转',exact=True).tap()
    p.wait_for_function("document.querySelector('.gxt-avsox-row')?.dataset.id==='17'")
    assert ids()==[17,16,15,14,13,12,11,10,20,30],ids()
    assert 'order=desc' in p.url and 'filter=hd' in p.url and hits==[1,3],(p.url,hits)
    saved=p.evaluate('store')
    hits.clear()
    open_list(saved)
    p.wait_for_timeout(1250)
    assert hits==[1] and ids()==first,(hits,ids())
    assert not errors,errors
    print('PASS JVS 3-page global sort, unknown dates last, same-studio exclusion, resumed pages [1,3], hot [1], jump with filters')
    broken=True
    open_list(saved)
    p.wait_for_function("document.body.innerText.includes('索引暂停')")
    assert p.evaluate(idx)==next(v for k,v in saved.items() if k.startswith('gxt-jvs-series221:'))
    assert ids()==first and not errors,errors
    print('PASS malformed refreshed head keeps prior series and cursor')
    b.close()
