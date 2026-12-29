"""Mobile interaction checks. Uses the same intercepted list as mobile207."""
from pathlib import Path
exec(Path('tests/mobile207.py').read_text().split('with sync_playwright()')[0])
html=html.replace('initial-scale=1','initial-scale=1,maximum-scale=1,user-scalable=no')
html=html.replace('Example 101 Demo','ExampleSeries 26.12.27 Alice Smith, Beth Jones and Cara Stone 1080p')
script=script.replace('function picture222(data,item){',"""function picture222(data,item){
  if(window.failNext222===data.src){window.failNext222='';return Promise.resolve(null);}
""")
script=script[:script.rindex('})();')]+"""window.wm22={decorateTitle,keepHighestResolution,gxt2019PanelPagerHtml,previewBackup222,restorePreview222,faceChoice222,pictures222,gxt201PreviewIdentity,previewRoles221};})();"""
def positions(row):
    return row.evaluate("""r=>Array.from(r.querySelectorAll('button,a')).filter(b=>b.getBoundingClientRect().width).map(b=>{
      const s=getComputedStyle(b),rect=b.getBoundingClientRect();
      return [b.textContent.slice(0,10),rect.x,rect.y,rect.width,rect.height,s.fontSize,s.backgroundColor]
    })""")
def action(row):
    visible=positions(row)
    print('actions',visible[:8])
    top=[b for b in visible if b[4]==38]
    top.sort(key=lambda b:b[1])
    assert len(top)==4 and len({b[2] for b in top})==1 and max(b[3] for b in top)-min(b[3] for b in top)<1,top
    assert top[1][0]=='搜索' and '详情' in top[2][0] and '收藏' in top[3][0],top
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(5500)
    p.route('**/*',serve)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def open_main(old=None):
        p.goto('https://1337x.to/sort-search/demo/time/desc/1/')
        p.evaluate(SETUP,3)
        if old:p.evaluate('o=>window.store=o',old)
        p.add_script_tag(content=script)
        p.wait_for_timeout(730)
    open_main()
    row=p.locator('tr').first
    title=row.locator('td.name a').first
    colors=title.evaluate("t=>[...t.querySelectorAll('span')].map(s=>getComputedStyle(s).color)")
    assert colors==['rgb(54, 136, 232)','rgb(46, 173, 87)','rgb(168, 85, 217)','rgb(232, 145, 37)','rgb(22, 166, 171)','rgb(229, 57, 53)'],colors
    title.tap()
    g=row.locator('.gxt-preview-gallery')
    g.locator('img').wait_for()
    p.wait_for_timeout(700)
    assert not errors,errors
    action(row.locator('[data-gxt-115-main]'))
    pics=g.locator('[data-pic222]')
    assert [v[-1] for v in positions(g)[:6]]==['rgb(54, 125, 220)','rgb(220, 239, 226)','rgb(220, 239, 226)','rgb(220, 239, 226)','rgb(54, 125, 220)','rgb(220, 239, 226)']
    assert pics.all_inner_texts()==['1','2','3','4','单图','全片']
    g.get_by_text('全片',exact=True).tap()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('101-4.jpg')")
    assert g.locator('[data-pic222=shown]').all_inner_texts()==['4','全片']
    g.evaluate("r=>[2,3,1,2].forEach(n=>r.querySelector('[data-gxt-slot=\"'+n+'\"]').click())")
    p.wait_for_timeout(400)
    assert g.locator('img').get_attribute('src').endswith('101-2.jpg')
    p.evaluate("window.failNext222=location.origin+'/101-1.jpg'")
    pics.nth(0).tap()
    assert pics.nth(0).get_attribute('data-pic222')=='waiting'
    assert pics.nth(0).evaluate('b=>getComputedStyle(b).backgroundColor')=='rgb(255, 240, 213)'
    assert g.locator('img').get_attribute('src').endswith('101-2.jpg')
    pics.nth(0).tap()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('101-1.jpg')")
    g.get_by_text('校准预览图',exact=True).tap()
    p.locator('#gxt-221-modal input').nth(2).check()
    p.get_by_text('保存首图',exact=False).tap()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('101-3.jpg')")
    assert [hits.count('/101-'+str(n)+'.jpg') for n in range(1,5)]==[1]*4,hits
    saved=p.evaluate("()=>wm22.previewBackup222()")
    assert len(saved)==1,saved
    p.evaluate("s=>{delete store[Object.keys(s)[0]];wm22.restorePreview222(s)}",saved)
    rollback=p.evaluate("""s=>{
      const [key]=Object.keys(s), absent=key+'2', fail=key+'3', write=GM_setValue;
      const mock={preferred:'https://1337x.to/101-1.jpg'};
      window.GM_deleteValue=undefined;
      window.GM_setValue=(k,v)=>{if(k===fail)throw Error('quota');write(k,v)};
      try{wm22.restorePreview222({[key]:mock,[absent]:mock,[fail]:mock});return false;}
      catch(e){return e.message==='quota'&&store[key].preferred===s[key].preferred&&!store[absent]?.preferred;}
      finally{window.GM_setValue=write;}
    }""",saved)
    assert rollback
    open_main(p.evaluate("store"))
    title.tap()
    g.locator('img').wait_for()
    assert g.locator('img').get_attribute('src').endswith('101-3.jpg')
    assert 'user-scalable=yes' in p.locator('meta[name=viewport]').first.get_attribute('content')
    g.locator('img').tap()
    viewer=p.locator('#gxt-221-viewer')
    viewer.wait_for()
    session=p.context.new_cdp_session(p)
    for radius in [40,55,72,96]:
        session.send('Input.dispatchTouchEvent',dict(type='touchStart' if radius==40 else 'touchMove',
            touchPoints=[dict(x=190+direction*radius,y=355,id=i) for i,direction in enumerate([-1,1])]))
    session.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    p.wait_for_function("new DOMMatrix(getComputedStyle(document.querySelector('#gxt-221-viewer img')).transform).a>1.2")
    viewer.locator('.gxt235-viewback').tap()
    assert g.locator('img').get_attribute('src').endswith('101-3.jpg')
    print('PASS pinch and return. Native FaceDetector',p.evaluate('typeof window.FaceDetector'))
    result=p.evaluate("""async()=>{
      const w=wm22,it={url:'https://1337x.to/torrent/999/demo/',source:'1337x'},key='gxt201-preview:1337x:999';
      const list=[1,2,3].map(i=>({src:'https://1337x.to/'+i+'.jpg',type:i===3?'full':'sample'}));
      const roles=w.previewRoles221(list,it);
      const c=document.createElement('canvas');c.width=c.height=100;
      const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,100,100);ctx.fillStyle='black';
      for(let k=0;k<100;k+=2)ctx.fillRect(k,0,1,100);
      const im=new Image();im.src=c.toDataURL();await im.decode();
      for(const x of list)w.pictures222.set(x.src,im);
      let calls=0,pick=-1;
      const run=()=>w.faceChoice222(it,list,roles,()=>true,n=>pick=n);
      window.FaceDetector=undefined;await run();if(store[key])throw Error('unsupported detector wrote a result');
      window.FaceDetector=class{async detect(){calls++;return calls===2?[{boundingBox:{x:10,y:10,width:80,height:80},
        landmarks:[{type:'eye',locations:[{x:30,y:35},{x:70,y:35}]}]}]:[]}};
      await run();await run();const snap=w.previewBackup222();delete store[key];w.restorePreview222(snap);await run();
      const slot=store[key].auto222.slot;store[key]={preferred:list[0].src};await run();
      return [calls,pick,slot,store[key].preferred] }""")
    assert result==[2,1,2,'https://1337x.to/1.jpg'],result
    print('PASS mock detector, sheet exclusion, one-shot, backup and manual precedence')
    p.goto('https://javdb.com/')
    p.evaluate(SETUP,3)
    p.add_script_tag(content=script)
    p.wait_for_timeout(600)
    p.tap('#gxt-fab')
    p.tap('[data-action="go-unread"]')
    identity=p.locator('[data-unread-row]').first.get_attribute('data-unread-row')
    nav=p.locator(f'[data-unread-row="{identity}"]')
    nav.locator('.gxt-item-title').tap()
    nav.locator('[data-primary222]').wait_for(state='visible')
    action(nav.locator('[data-primary222]'))
    assert not errors,errors
    print('PASS calibration restore, fast switching, title colors and actions')
    b.close()
