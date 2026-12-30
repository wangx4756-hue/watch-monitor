"""2.0.40 regression. Mobile Chromium, intercepted HTML/SVG and in-memory userscript storage."""
from pathlib import Path
from textwrap import dedent

fixture = Path('tests/release2027.py').read_text().split('    # A stop during')[0]
prefix,setup=fixture.split('with sync_playwright() as pw:')
extra='avsoxCovers,jvs2017Meta,jvs2017NativeItem,jvs2017DetailInfo,gxt229ReadMedia,jpChecked238,jpWrongMedia238,avsoxMediaEntries,gxt238CandidateDialog,gxt238Candidate,torrentStamp240,watchRow,gxt249ManagementButtons,'
exec(prefix.replace("names = 'loadState,", "names = '"+extra+"loadState,"))
with sync_playwright() as pw:
    code=code.replace('window.t={',"""window.t={fakeApi:()=>{
      avsoxMovieDetails=async()=>({movieFanHao:'ABC-321',posterLarge:'https://img.example.com/other.jpg'});
      fetchDetailShared=async url=>({url,doc:new DOMParser().parseFromString('<h1>ABC-123</h1><img class="cover" src="https://img.example.com/right.jpg">','text/html')});
    },""")
    exec(dedent(setup.replace('b.new_page(viewport=', 'b.new_page(is_mobile=True,has_touch=True,viewport=')))
    rows[801]='Demo video'
    boot(url='https://1337x.to/sort-search/listing/1/')
    data=ev("""async()=>{
      const it={source:'avsox',region:'jp',url:'https://avsox.shop/cn/movie/abc238',code:'ABC-123',title:'ABC-123'};
      const src='https://img.example.com/';
      const links=['ABC-321/sample.jpg','ABC-123/sample.jpg','still-123.jpg','abc00321pl.jpg','abc00123pl.jpg','cover.jpg?fanhao=ABC-321','sample-2.jpg'];
      const key='gxt201-preview:avsox:abc238';
      const cache={images:links.map(x=>({src:src+x})),at:Date.now(),complete:2};
      GM_setValue(key,cache);
      const clean=t.gxt201PreviewData(it);
      GM_setValue(key,{...cache,preferred:src+links[0],fourth224:src+links[0]});
      const manual=t.gxt201PreviewData(it);
      const doc=new DOMParser().parseFromString('<main><h1>ABC-123</h1><a href="/cn/movie/other"><img class="cover" src="/bad.jpg"></a><img class="cover" src="/good.jpg"></main>','text/html');
      const detail=t.jvs2017DetailInfo(doc,it.url),gallery=t.avsoxMediaEntries(doc,it.url,'avsox');
      t.avsoxCovers.set('92','avsox');t.avsoxCovers.set('jvs:92','jvs');t.jvs2017Meta.set('92',{code:'ABC-456'});
      const parent=document.createElement('div');parent.id='gxt-avsox-plain';
      parent.innerHTML='<div class="gxt-avsox-row" data-id="92" data-jvs-source="jvsunc" data-title="ABC-123"></div>';
      const jvs=t.jvs2017NativeItem(parent.firstChild);
      t.fakeApi();const early=[],api=await t.gxt229ReadMedia({...it,showCover238:x=>early.push(x.src)},'full');
      return [clean.images.map(x=>links.indexOf(x.src.slice(src.length))),clean.complete,manual.images.some(x=>x.fourthLock224&&x.src===manual.preferred),
        detail.cover.endsWith('/good.jpg'),gallery.map(x=>x.src.split('/').pop()),jvs.cover,jvs.code,early,api.map(x=>x.src)];
    }""")
    assert data==[[1,2,4,6],False,True,True,['good.jpg'],'jvs','ABC-123',[],[H+'right.jpg']],data
    ok('JP media identity, old cache repair, calibration, opaque ID, provider isolation, linked works and API conflict')
    flags=ev("""()=>['GhostFreakXX.jpg','ghost-freak-xx_2.png','image-expired.jpg','file_deleted.jpg','scene_with_watermark.jpg','scene-GhostFreakXX.jpg','real.jpg'].map(x=>t.gxt2027Noise('https://img.example.com/'+x))""")
    assert flags==[True,True,True,True,False,False,False],flags
    ok('standalone logo and expired files, retain normal watermarks')
    cdp=p.context.new_cdp_session(p)
    p.wait_for_selector('#gxt-dock')
    def screen():
        return ev("""()=>[...document.querySelectorAll('#gxt-dock button:not([hidden])')].map(x=>{
          const r=x.getBoundingClientRect(),v=visualViewport;
          return [Math.round(r.width*v.scale),Math.round(r.height*v.scale),r.left>=v.offsetLeft-1&&r.right<=v.offsetLeft+v.width+1&&r.top>=v.offsetTop&&r.bottom<=v.height+v.offsetTop+1,document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===x];
        })""")
    p.wait_for_timeout(150)
    before=screen()
    for scale in [2,3,1]:
        cdp.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=scale))
        p.wait_for_timeout(180)
        after=screen()
        assert abs(ev('visualViewport.scale')-scale)<0.02
        assert len(before)>=2 and before==after and all(x[-1] and x[-2] for x in after),(before,after)
    ok('dock size, visibility and hit tests at 1x/2x/3x/1x')
    ev("""()=>{t.go({type:'home'});const s=t.loadState(),list=document.createElement('section');list.id='watch';
      document.querySelector('#gxt-root .gxt-stats-grid').before(list);
      list.innerHTML=[true,false].map((scanPaused,i)=>t.watchRow(s,{name:'Long series name with subtitle '+i,catId:'jp_series',region:'jp',scanPaused},true)).join('');
      t.gxt249ManagementButtons(list)}""")
    for width in (320,390,430):
        p.set_viewport_size(dict(width=width,height=844))
        p.wait_for_timeout(130)
        boxes=ev("""()=>[...document.querySelectorAll('#watch .gxt-watch240')].map(x=>{
          const m=x.querySelector('.gxt-item-meta'),r=x.getBoundingClientRect(),c=[...m.children].map(y=>y.getBoundingClientRect());
          return [r.height,c.length, Math.round(Math.max(...c.map(y=>y.top+y.height/2))-Math.min(...c.map(y=>y.top+y.height/2))),c[0].left>=r.left&&c.at(-1).right<=r.right];
        })""")
        assert len(boxes)==2 and boxes[0][1]==5 and boxes[0][0]==boxes[1][0] and all(x[2]<=1 and x[3] for x in boxes),(width,boxes)
    ok('paused and active row height, single action line at 320/390/430')
    ev("""()=>{const url='magnet:?xt=urn:btih:'+'a'.repeat(40),title='Demo 720p';
      const rows=['knaben','btsow','sukebei'].map((source,i)=>t.gxt238Candidate({source,url,title,uploadDate:['2026-04-01','2026-04-03','2026-02-30'][i]}));
      t.gxt238CandidateDialog(null,{candidateResults:rows});}""")
    date=p.get_by_text('种子发布日期：',exact=False).first
    assert date.is_visible() and '2026-04-01' in date.inner_text() and '2026-04-03' in date.inner_text() and '02-30' not in date.inner_text(),date.inner_text()
    assert date.evaluate('e=>getComputedStyle(e).color')=='rgb(56, 123, 75)'
    assert ev("""()=>{const el=document.createElement('div');el.innerHTML='<time datetime="2026-04-02">yesterday</time>';return [t.torrentStamp240(el),t.torrentStamp240({published_at:'2026-04-04'}),t.torrentStamp240({lastSeen:'2026-04-05'})]}""")==['2026-04-02','2026-04-04','']
    ok('same hash multiple source dates visible and highlighted, no last-seen substitution')
    assert not errors,errors
    b.close()
