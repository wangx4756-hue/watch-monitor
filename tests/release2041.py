"""041 mobile layout, progress, dated records, failed-switch retry and isolated image policy."""
from pathlib import Path
from textwrap import dedent
fixture=Path('tests/release2027.py').read_text().split('    # A stop during')[0]
prefix,setup=fixture.split('with sync_playwright() as pw:')
names41='watchRow,gxt249ManagementButtons,jpConflict238,gxt243HardConflict,posted241,gxt201RecentRows,task241,live241,history241,signature241,jet241,gxt229MediaEntry,gxt2029GetSlotRecord,'
exec(prefix.replace("names = 'loadState,", "names = '"+names41+"loadState,"))
with sync_playwright() as pw:
    code=code.replace('window.t={',"""window.t={mock:()=>{
      const extra=[1,2,3,4].map(i=>({src:'https://img.example.com/x'+i+'.jpg',type:i===4?'full':i===1?'cover':'sample',fallback2012:true,fb2019Four:true}));
      jetImages241=async()=>extra;
      const pic=picture222;let fail=true;
      picture222=(x,it)=>{if(fail&&x.src.endsWith('/x2.jpg')){fail=false;return Promise.resolve(null);}return pic(x,it);};
    },""")
    exec(dedent(setup.replace('b.new_page(viewport=', 'b.new_page(is_mobile=True,has_touch=True,viewport=')))
    rows[800]='Demo'
    boot(url='https://1337x.to/sort-search/listing/1/')
    check=ev("""()=>{
      const a={title:'121926_001 緑の街と青い湖の物語',region:'jp'},b={title:'121926-001 未来の列車に乗って出発'};
      return [t.jpConflict238(a,b.title),t.gxt243HardConflict(a,b),t.jpConflict238(a,'121926-001 緑の街と青い湖の物語'),t.jpConflict238({title:'122926_001 Model Collection select 12'},'122926_001')];
    }""")
    assert check==[True,True,False,False],check
    ok('same numeric ID, conflicting work vs delimiter variation and missing metadata')
    days=ev("""()=>{
      const now=Date.parse('2026-12-29T14:00:00+08:00');
      const rows=['5 hours ago','Yesterday','Dec. 27th 26','2026-12-29','foo','Updated 2026-12-28'];
      const items=rows.map((label,i)=>{const node=document.createElement('td');node.textContent=label;
        return {i,region:i===3?'jp':'en',date:t.posted241(node,now),addedAt:now}});
      return ['all','jp','en'].map(region=>t.gxt201RecentRows({items},3,region,now).map(x=>x.i));
    }""")
    assert days==[[0,3,1,2],[3],[0,1,2]],days
    ok('English relative timestamps anchored once and JP release days, no addedAt fallback')
    ev("""()=>{window.finish=t.task241('加载页面 · demo.example',4);document.querySelector('#gxt-dock').classList.add('gxt-away')}""")
    status=p.locator('#gxt-progress241')
    status.wait_for()
    p.wait_for_timeout(1100)
    assert 'demo.example' in status.inner_text()
    assert status.evaluate("b=>{const r=b.getBoundingClientRect();return r.bottom<=visualViewport.height&&r.top>0&&document.elementFromPoint(r.x+10,r.y+12)===b}")
    ev("finish('模拟超时',true)")
    status.tap()
    assert '模拟超时' in p.locator('#gxt230-dialog').inner_text()
    assert ev("!t.live241.size")
    ok('status visible without dock, retained error, tap detail and cleanup')
    boot(url='https://1337x.to/sort-search/listing/1/')
    sig=ev("""()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d');
      x.fillStyle='white';x.fillRect(0,0,960,540);x.fillStyle='#c22';x.fillRect(350,100,250,220);x.fillStyle='black';x.fillRect(390,421,190,40);
      const pure=t.signature241(c);x.fillStyle='blue';x.fillRect(0,0,300,540);return [pure,t.signature241(c)]}""")
    assert sig==[True,False],sig
    ev("""()=>{t.go({type:'home'});const s=t.loadState(),list=document.createElement('section');list.id='watch';
      document.querySelector('#gxt-root .gxt-stats-grid').before(list);
      list.innerHTML=[true,false].map(scanPaused=>t.watchRow(s,{name:scanPaused?'PureMature':'Series',catId:'en_series',region:'en',scanPaused},false)).join('');
      t.gxt249ManagementButtons(list)}""")
    for width in (320,390,430):
        p.set_viewport_size(dict(width=width,height=844))
        geom=ev("""()=>[...document.querySelectorAll('#watch article')].map(e=>{
          const a=e.querySelector('.gxt-item-title').getBoundingClientRect(),b=e.querySelector('.gxt-item-meta').getBoundingClientRect();
          return [e.offsetHeight,Math.abs((a.top+a.bottom-b.top-b.bottom)/2)<2,a.width>30,b.right<=e.getBoundingClientRect().right];})""")
        assert len(geom)==2 and geom[0][0]==geom[1][0] and all(all(x[1:]) for x in geom),geom
    ok('compact single-line watch layout and local signature control')
    boot(url='https://1337x.to/sort-search/listing/1/')
    ev("t.closePanel()")
    flags=ev("""()=>{window.it={url:'https://1337x.to/torrent/552/a/',title:'JetM.TV 26 12 21 Alice Martin 1080p',source:'1337x'};
      return [t.jet241(it),t.jet241({...it,title:'DemoSite 26 12 21 Alice Martin'}),t.jet241(it,{preferred:'locked',images:[]})]}""")
    assert flags==[True,False,False],flags
    ev("""async()=>{t.mock();const box=document.createElement('div');box.id='box';document.body.prepend(box);await t.gxt201MountPreview(box,it)}""")
    slot=p.locator('#box [data-gxt-slot="2"]')
    slot.tap()
    p.wait_for_timeout(160)
    assert p.locator('#box [data-gxt-slot]').count()==4
    slot.tap()
    p.wait_for_function("document.querySelector('#box img').src.endsWith('/x2.jpg')")
    ok('only JetM bypasses origin, failed second image retains numbering and retries')
    assert not errors, errors
    b.close()
