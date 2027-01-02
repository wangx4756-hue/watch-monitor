"""Mobile offline regressions for per-watch settings, search overlays and provider health."""
from pathlib import Path
from perf204 import fixture as nav
root=Path(__file__).resolve().parents[1]
fixture=(root/'tests/release2068.py').read_text()
exec(fixture[:fixture.index('assert "// @name')]+fixture[fixture.index("cut = raw.rindex"):fixture.index("with sync_playwright()")])
SHIM=SHIM.replace("preview': true","preview': false")
assert 'data-gxt-page-backfill' not in raw and 'gxt2061PageBackfill' not in raw
exposed=raw[:raw.rindex('})();')]+"""window.t={
  openPanel,gxt223WatchMenu,loadState,saveState,gxt2029CanAutoBackfill,gxt252CloudSnapshot,validateBackup,restoreBackupData,
  selectedCoverageSource,watchNavigationUrl,fetchJapan,fetchEn,entrySourceId,gxt2029SourceDegraded,
  backfillPreference71,gxt2062Data,gxt2027Loose,jvs2017Resolve,rescueGroups,searchHere71,gxt201PreviewIdentity,jobs238,
  stubScan:()=>{
    fetchScanPages=async(e,state,site,url)=>[site,url];
    fetchAvsox=async()=>['avsox']; fetchBt4g=async()=>['bt4g']; fetch1337=async()=>['1337x'];
  },
  stubImages:()=>{
    jvs2017SearchRows=async()=>[];
    window.calls=0;
    fetchHtml=async url=>{
      if(!url.includes('fc2db.com'))throw Error(url);
      window.calls++;
      if(!window.healthy)throw Object.assign(Error('challenge'),{code:'VERIFY'});
      return {doc:new DOMParser().parseFromString('<main></main>','text/html'),url};
    };
  }
};})();"""
def hold(pg,btn):
    btn.scroll_into_view_if_needed()
    pg.wait_for_timeout(300)
    xy=btn.bounding_box()
    c=pg.context.new_cdp_session(pg)
    c.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)]))
    pg.wait_for_timeout(750)
    c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    pg.wait_for_timeout(220)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=['--no-sandbox'])
    pg,errors=boot(browser,html(3))
    pg.set_default_timeout(4500)
    pg.wait_for_timeout(500)
    pg.evaluate("""()=>{
      const s=structuredClone(t.loadState());
      s.watchlist=[['jp_series','FC2'],['jp_series','HEYZO'],['jp_actress','Alice Doe'],['en_actress','Jane Roe'],['en_series','ExampleSeries']].map(([catId,name])=>({catId,name,region:catId.slice(0,2)}));
      s.watchlist[0].sourceKeywords={sukebei:'FC2-PPV'};
      s.scanSources={jp:'avsox',en:'1337'};
      s.autoBackfill=s.autoBackfillJp=s.autoBackfillEn=false;
      t.saveState(s);
    }""")
    menu=pg.locator('#gxt-221-modal')
    def choose(key,label,value):
        pg.evaluate("key=>t.gxt223WatchMenu(key)",key)
        menu.locator('button').filter(has_text=label).tap()
        menu.get_by_text(value,exact=True).tap()
    choose('jp_series::FC2','更新来源','Sukebei')
    choose('jp_series::FC2','自动补图','独立开启')
    choose('jp_actress::Alice Doe','自动补图','独立关闭')
    choose('en_actress::Jane Roe','更新来源','BT4G')
    choose('en_actress::Jane Roe','自动补图','独立开启')
    choose('en_series::ExampleSeries','自动补图','独立关闭')
    pg.evaluate('window.confirm=()=>true')
    data=pg.evaluate("""async()=>{
      t.stubScan();
      const snap=JSON.parse(new TextDecoder().decode(t.gxt252CloudSnapshot()));
      const tmp=structuredClone(t.loadState());delete tmp.watchlist[0].autoBackfill71;t.saveState(tmp);
      t.restoreBackupData(snap,'test');
      const st=t.loadState(),[a,b,c,d,e]=st.watchlist;
      const sites=await Promise.all([t.fetchJapan(a,st),t.fetchJapan(b,st),t.fetchEn(d,st),t.fetchEn(e,st)]);
      const fc={url:'https://sukebei.nyaa.si/view/35',source:'sukebei',title:document.createElement('a')};
      fc.title.textContent='FC2-PPV-1234567';
      const check=t.gxt2029CanAutoBackfill;
      const flags=[check(fc),check({...fc,title:'HEYZO-1234'}),check({...fc,title:'FC22-101'}),check({...fc,title:'FC2 Alice Doe'}),
        check({source:'1337x',title:'Jane.Roe'}),check({...fc,title:'unrelated',keys:['jp_series::FC2']}),
        check({...fc,title:'FC2-123',detailOnly245:true})];
      const other=structuredClone(st);other.autoBackfill=other.autoBackfillJp=other.autoBackfillEn=true;t.saveState(other);
      flags.push(check({...fc,title:'Alice Doe'}),check({...fc,title:'HEYZO-1234'}),check({source:'1337x',title:'ExampleSeries Demo'}));
      t.jobs238.set(t.gxt201PreviewIdentity(fc),{manual:true});
      flags.push(check({...fc,title:'Alice Doe',retry238:true}));t.jobs238.clear();
      return [sites,flags,t.selectedCoverageSource(st,a),t.entrySourceId(st,a),snap.watchlist[0].autoBackfill71,st.scanSources];
    }""")
    print('routing, permissions and restored snapshot',data,flush=True)
    assert [x[0] for x in data[0]]==['sukebei','avsox','bt4g','1337x'] and 'FC2-PPV' in data[0][0][1]
    assert data[1]==[True,False,False,False,True,True,False,False,True,False,True] and data[2:5]==['sukebei','avsox',True]
    assert data[-1]['jp']=='avsox' and data[-1]['en']=='1337'
    choose('jp_series::FC2','更新来源','跟随全局')
    choose('jp_series::FC2','自动补图','跟随全局')
    assert pg.evaluate("()=>{let e=t.loadState().watchlist[0];return !('autoBackfill71' in e)&&t.selectedCoverageSource(t.loadState(),e)==='avsox'}")
    assert pg.evaluate('''()=>{
      const e={region:'jp',catId:'jp_series',name:'Caribbeancom',autoBackfill71:true};
      const st={watchlist:[e],keywordItems:{'jp_series::Caribbeancom':['avsox:123']}};
      const check=it=>t.backfillPreference71(it,st,'jp')===true;
      return check({url:'https://avsox.shop/movie/123',source:'avsox'})&&
        check({studio:'Caribbeancom',title:'123456-001'})&&!check({title:'Caribbeancom PR 123456_001'});
    }''')
    assert not errors,errors
    pg.context.close()
    pg,errors=boot(browser,html(2))
    pg.set_default_timeout(5000)
    pg.evaluate('''()=>{
      const st=structuredClone(t.loadState());
      st.watchlist=[{name:'Alice Doe',region:'jp',catId:'jp_actress'}];t.saveState(st);
    }''')
    pg.evaluate("()=>t.openPanel()")
    pg.tap('[data-action="open-cat"][data-cat="jp_actress"]')
    name=pg.locator('.gxt235-sort-title').filter(has_text='Alice Doe').first
    name.wait_for()
    hold(pg,name)
    assert pg.locator('#gxt-221-modal button').filter(has_text='自动补图').is_visible()
    assert pg.locator('#gxt-221-modal button').filter(has_text='更新来源').is_visible()
    assert not errors,errors
    pg.context.close()
    pg,errors=boot(browser,html(2))
    pg.wait_for_timeout(450)
    result=pg.evaluate("""async()=>{
      t.stubImages();
      const st=structuredClone(t.loadState());st.autoBackfill=st.autoBackfillJp=true;t.saveState(st);
      const out=[];
      for(const n of [1,2,3,4,5,6]){
        const it={url:'https://sukebei.nyaa.si/view/'+n,source:'sukebei',code:'FC2-PPV-510000'+n,title:'FC2 PPV 510000'+n,retry238:n===5};
        if(n===5)window.healthy=true;if(n===6)window.healthy=false;
        const r=await t.jvs2017Resolve(it), d=t.gxt2062Data(it);
        const host=document.createElement('div');document.body.append(host);
        for(let k=0;k<4;k++)t.gxt2027Loose(host,r.partial224?'搜索异常':'未找到',it);
        const note=host.querySelector('[data-gxt2027-note]');
        out.push([note.dataset.gxtNoteTone,window.calls,d.errors.FC2DB,d.report2070,t.gxt2029SourceDegraded('FC2DB'),getComputedStyle(note).color]);
      }
      return out;
    }""")
    print('mocked FC2DB provider, cooldown and recovery',result,flush=True)
    assert [x[0] for x in result]==['warn','warn','error','warn','ok','warn']
    assert [x[1] for x in result]==[1,2,3,3,4,5] and result[3][2]=='冷却中' and result[2][4] and not result[4][4]
    assert 'FC2DB' in result[2][3] and len(set(x[5] for x in result))==3
    assert pg.evaluate("""()=>['1337x','javdb','sukebei','avsox','jvsunc','jvscen'].every(source=>{
      const a=t.rescueGroups({source}).flat().filter(x=>x[1]==='site');
      return a.length===1&&a[0][0]==='本站'&&a[0][2]('Demo').includes('Demo');
    })""")
    assert not errors,errors
    pg.context.close()
    pg,hits,err=nav(browser,str(root/'watch-monitor.user.js'),4)
    row=pg.locator('[data-unread-row]').first
    btn=row.locator('[data-action="toggle-rescue"]').first
    if not btn.is_visible():row.locator('.gxt-item-title').first.tap()
    pg.wait_for_timeout(1300)
    hold(pg,btn)
    manager=pg.locator('#gxt2064-source-manager')
    manager.get_by_text('复检',exact=True).tap(trial=True)
    manager.get_by_text('关闭',exact=True).last.tap()
    assert not manager.count()
    btn.tap()
    row.locator('[data-rescue-kind="site"]').tap()
    dlg=pg.locator('#gxt-221-modal')
    dlg.locator('input').fill('Test Entry')
    pg.route('https://javdb.com/search?*',lambda r:r.fulfill(content_type='text/html',body='<main>Results</main>'))
    dlg.get_by_text('搜索',exact=True).tap()
    pg.wait_for_url("https://javdb.com/search?*",wait_until="domcontentloaded",timeout=10000)
    from urllib.parse import urlparse,parse_qs
    assert parse_qs(urlparse(pg.url).query).get('q')==['Test Entry'],pg.url
    assert not dlg.count() and not err,err
    pg.context.close()
    browser.close()
print('PASS 71 offline mobile')
