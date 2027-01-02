"""Offline mobile regressions. The only requests served are synthetic browser fixtures."""
from pathlib import Path
import time
from perf204 import fixture as nav
previous = Path(__file__).with_name('release2070.py').read_text()
exec(previous[:previous.index("with sync_playwright() as p:")])
v71 = subprocess.check_output(['git','show','e34ed3d141b92127409d23a5cf8497a2ca02dda7:watch-monitor.user.js'],cwd=root,text=True)
setup = previous.split('result=pg.evaluate("""')[1].split('"""')[0]
extra = """gxt228Lookup,mergeResults,gxt201RecentRows,emptyState,scanDay,pictures222,picture222,probes222,gxt2064RecheckSources,gxt2064SourceView,gxt2064SetEnabled,
gxt2064SourceEnabled,gxt2064OrderList,gxt230SourceSettings,gxt228Listings,gxt236SourceCooldown,gxt228Match,
gxt2029MetricsStore,gxt2029MetricsFlush,gxt2029MetricsHtml,gxt2029ResetMetrics,recordMagnets72,fc2Pictures72,
stub:fn=>{gxt236SearchOnce=fn},reload:()=>{gxt2029MetricsMem.data=null}"""
switch = """async n=>{
  const bar=document.querySelector('table.torrent-list tbody tr [data-gxt200-preview-controls]'),img=bar.img2029;
  const start=performance.now(),prev=img.src;
  bar.querySelector('[data-gxt-slot="'+n+'"]').click();
  while(img.src===prev||!img.complete||bar.loading2029()){
    if(performance.now()-start>5000)throw Error('switch timeout '+n);
    await new Promise(requestAnimationFrame);
  }
  return [img.src.split('/').pop(),Math.round(performance.now()-start)];
}"""
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for series in ('HEYZO','FC2'):
        for label,src in [('71',v71),('72',raw)]:
            install(src,extra if label=='72' else 'pictures222')
            content=html(2).replace('HEYZO-1000','FC2-PPV-5033381' if series=='FC2' else 'HEYZO-1000')
            pg,errors=boot(browser,content,URL.replace('heyzo',series.lower()))
            hits=[]
            def serve(r):
                hits.append(r.request.url.split('/')[-1])
                if 'still-' in hits[-1]:time.sleep(.35)
                r.fulfill(status=200,content_type='image/svg+xml',body=SVG)
            pg.route('https://img.example.com/**',serve)
            pg.wait_for_timeout(550)
            outcome=pg.evaluate(setup)
            assert outcome['count']==5 and outcome['same'] and not outcome['calls'],outcome
            pg.wait_for_timeout(1150)
            before=list(hits)
            cold=pg.evaluate(switch,2)
            pg.evaluate(switch,1)
            warm=pg.evaluate(switch,2)
            print(series,label,'before',before,'first and repeat ms',cold,warm,'requests',hits,flush=True)
            assert cold[0]==warm[0]=='still-1.jpg' and hits.count('still-1.jpg')==1
            if label=='72':
                assert before==['main.jpg','still-1.jpg'],before
                assert pg.evaluate("""async()=>{
                  const bar=document.querySelector('[data-gxt200-preview-controls]');
                  for(const n of [3,3,1])bar.querySelector('[data-gxt-slot="'+n+'"]').click();
                  await new Promise(r=>setTimeout(r,800));
                  return bar.img2029.src.endsWith('main.jpg')&&!bar.loading2029()&&!t.probes222.size;
                }""")
                assert pg.evaluate("""async()=>{
                  const data={src:'https://img.example.com/shared.jpg',type:'sample'};
                  const a=t.picture222(data,{},{}),b=t.picture222(data,{},{});await Promise.all([a,b]);
                  return a===b&&!a.owner72&&t.pictures222.size<=8;
                }""")
                assert hits.count('shared.jpg')==1
                assert pg.evaluate("()=>t.gxt2029MetricsStore().pictures72['img.example.com'].cache>=2")
            assert not errors,errors
            pg.context.close()
    pg,errors=boot(browser,html(2))
    result=pg.evaluate("""async()=>{
      const it={source:'sukebei',region:'jp',title:'HEYZO-1000 Demo',url:'https://sukebei.nyaa.si/view/105'};
      const attempt=async source=>{
        if(source==='bt4g')return [{source,title:'HEYZO-1001 Demo 1080p',url:'https://bt4gprx.com/magnet/wrong'}];
        if(source==='knaben')return [{source,title:'HEYZO-1000 Demo 1080p',url:'https://knaben.org/magnet/1'}];
        throw Error('unexpected source '+source);
      };
      const fetched=[];
      const outcome=await t.gxt228Lookup(it,'magnet',()=>true,()=>{},attempt,async row=>{
        fetched.push(row.source);return 'magnet:?xt=urn:btih:'+'a'.repeat(40)+'&dn=HEYZO-1000+Demo+1080p';
      });
      return [outcome.status,fetched,t.gxt2029MetricsStore().magnets72];
    }""")
    assert result[:2]==['ready',['knaben']],result
    assert result[2]['bt4g']['rejected']==result[2]['knaben']['solo']==1,result
    pg.evaluate('()=>t.gxt2029ResetMetrics()')
    recent=pg.evaluate("""()=>{
      const state=t.emptyState(),entry={catId:'en_series',name:'Fixture',region:'en'};
      const make=(id,res=720)=>({id,source:'1337x',title:'Fixture Story '+id+' '+res+'p',date:t.scanDay(Date.now()),url:'https://1337x.to/torrent/'+id+'/demo/'});
      const tail=[make('123'),make('124')];
      state.watchlist=[entry];
      t.mergeResults(state,entry,tail,true,'1337x');
      const latest=()=>t.gxt201RecentRows(state,1,'all').map(x=>x.id);
      const base=latest();
      t.mergeResults(state,entry,[make('125'),...tail],false,'1337x');
      const first=latest();
      const item=Object.values(state.items).find(x=>x.id==='125');item.seen=true;item.isNew=false;
      t.mergeResults(state,entry,[make('125'),...tail],false,'1337x');
      return [base,first,latest(),Object.values(state.items).map(x=>[x.id,x.monitorReview?.reason])];
    }""")
    assert recent[:3]==[[],['125'],['125']],recent
    assert pg.evaluate("""()=>{
      const it={source:'sukebei',title:'FC2-PPV-1234567 Demo',scope:'sukebei'},code=t.jvs2017Code(it.title);
      const page=(num,heading)=>({url:'https://fc2db.com/articles/'+num,
        doc:new DOMParser().parseFromString('<main><h1>'+heading+'</h1><div class="sample-images">'+
          '<img src="https://img.example.com/samples/demo.jpg"><a href="/articles/1234568"><img src="https://img.example.com/other.jpg"></a>'+
          '<img src="https://img.example.com/FC2-PPV-1234568.jpg"></div></main>','text/html')});
      for(const p of [page(1234568,''),page(1234567,'FC2 1234568')]){
        try{t.fc2Pictures72(p,it,code);return false}catch(e){if(e.code!=='PARSE')throw e}
      }
      const imgs=t.fc2Pictures72(page(1234567,'Demo'),it,code);
      return imgs.length===1&&imgs[0].src.endsWith('demo.jpg');
    }""")
    result=pg.evaluate("""async()=>{
      const keys=t.gxt2064OrderList(),src=keys[0],key=src+'|SSIS-001';
      t.gxt2064SetEnabled(src,false);
      t.gxt228Listings.set(key,{until:Date.now()+60000,promise:Promise.resolve([])});
      t.gxt236SourceCooldown.set(src,{until:Date.now()+30000});
      GM_setValue('gxt239-timeout:'+src,{until:Date.now()+30000});
      let calls=0,live=0,peak=0,stale=false;
      t.stub(async s=>{
        if(s===src&&t.gxt228Listings.has(key))stale=true;
        calls++;peak=Math.max(peak,++live);await new Promise(r=>setTimeout(r,20));live--;
        return s===keys[1]?Object.assign([],{unparsedRows:1}):[];
      });
      await Promise.all([t.gxt2064RecheckSources(),t.gxt2064RecheckSources()]);
      t.gxt230SourceSettings();
      return [calls===keys.length,peak,stale,t.gxt2064SourceEnabled(src),!!GM_getValue('gxt239-timeout:'+src),
        t.gxt236SourceCooldown.has(src),t.gxt2064SourceView(src).light,t.gxt2064SourceView(keys[1]).light];
    }""")
    assert result==[True,2,False,False,False,False,'green','yellow'],result
    assert pg.locator('#gxt2064-source-manager').is_visible()
    assert pg.evaluate("""()=>{
      const attempts=[{source:'knaben',status:'ready'},{source:'sukebei',status:'none',rejectedCount:2},
        {source:'bt4g',status:'verify'}];
      t.recordMagnets72(attempts,new Map(attempts.map(a=>[a.source,24])));
      t.gxt2029MetricsFlush();t.reload();
      const x=t.gxt2029MetricsStore().magnets72;
      const ok=x.knaben.solo===1&&x.sukebei.rejected===2&&x.bt4g.error===1&&!x.bt4g.compared&&
        t.gxt2029MetricsHtml().includes('本轮唯一命中 1/1');
      t.gxt2029ResetMetrics();
      return ok&&!Object.keys(t.gxt2029MetricsStore().magnets72).length;
    }""")
    for code,variant,wrong in [('HEYZO-1000','HEYZO 1000','HEYZO-1001'),('FC2-PPV-5033381','FC2 PPV 5033381','FC2-PPV-5033382')]:
        res=pg.evaluate("""([code,variant,wrong])=>{
          const item={source:'sukebei',region:'jp',title:code+' Demo',url:location.href};
          return [variant,wrong].map(tit=>t.gxt228Match(item,{title:tit+' Demo 1080p',source:'knaben'},'magnet'));
        }""",[code,variant,wrong])
        assert res==[True,False],(code,res)
    assert not errors,errors
    pg.context.close()
    pg,hits,errors=nav(browser,str(root/'watch-monitor.user.js'),2)
    row=pg.locator('[data-unread-row]').first
    btn=row.locator('[data-action="toggle-rescue"]').first
    if not btn.is_visible():row.locator('.gxt-item-title').first.tap()
    pg.wait_for_timeout(1300)
    btn.scroll_into_view_if_needed()
    pg.wait_for_timeout(300)
    c=pg.context.new_cdp_session(pg)
    manager=pg.locator('#gxt2064-source-manager')
    for dx in (32,12):
        xy=btn.bounding_box()
        pt=dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)
        c.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[pt]))
        pg.wait_for_timeout(120)
        c.send('Input.dispatchTouchEvent',dict(type='touchMove',touchPoints=[{**pt,'x':pt['x']+dx}]))
        pg.wait_for_timeout(550)
        c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        assert manager.is_visible()==(dx==12),dx
    manager.get_by_text('关闭',exact=True).last.tap()
    pg.locator('[data-action="more"],[data-action="go-more"]').last.tap(timeout=4000)
    pg.locator('[data-action="magnet-sources72"]').tap(timeout=4000)
    assert manager.is_visible() and not errors,errors
    browser.close()
print('PASS 72 offline mobile')
