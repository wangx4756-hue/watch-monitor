"""Mobile Chromium. Shared 2027 fixture routes every request to local HTML/SVG."""
from pathlib import Path
from textwrap import dedent
fixture=Path('tests/release2027.py').read_text().split('    # A stop during')[0]
prefix,setup=fixture.split('with sync_playwright() as pw:')
exec(prefix.replace("names = 'loadState,", "names = 'fallbackSlot238,begin238,detailLinkNear,previewSearchKey238,wrongDetail238,jobs238,result238,jpChecked238,jvs2017PickCollage,jpPreviewCandidates,providerDetailMatches225,jvs2017Match,jvs2017DetailInfo,avsoxMediaEntries,loadState,"))
with sync_playwright() as pw:
    code=code.replace('window.t={', """window.t={token:()=>unreadPreviewToken,jet:()=>{
      const pic=(src,type)=>({src:'https://img.example.com/'+src+'.jpg',fallback2012:true,type});
      fb2012Lookup=async()=>[pic('cover','cover')];
      fb2016LocalIndex=()=>[];
      fb2015IndexImages=async()=>({images:[pic('post','sample')]});
      fb2019OfficialStills=async()=>[pic('still1','sample'),pic('still2','sample')];
      fb2019PostImages=()=>new Promise(done=>window.finishPost=()=>done([pic('sheet','full')]));
    },hold:()=>{
      avsoxMovieDetails=async()=>({posterLarge:'https://img.example.com/early.jpg'});
      fetchDetailShared=url=>new Promise(done=>window.detailDone=()=>done({url,doc:new DOMParser().parseFromString('<main></main>','text/html')}));
      jvs2017Resolve=()=>new Promise(done=>window.providerDone=()=>done(null));
    },""")
    exec(dedent(setup))
    mount="""async ([id,name])=>{
      document.querySelector('#box')?.remove();
      const box=document.createElement('div');box.id='box';document.body.prepend(box);
      window.it={url:'https://1337x.to/torrent/'+id+'/a/',source:'1337x',title:name||'Demosite 26 11 24 Alice Smith 1080p'};
      await t.gxt201MountPreview(box,it);
    }"""
    end='#box [data-picture-end]'
    retry='#box [data-picture-retry]'
    def ended():
        p.wait_for_function("s=>document.querySelector(s)?.textContent==='找图已结束'",arg=end)
        assert not ev('t.jobs238.size')
        assert p.locator(retry).is_enabled()
        assert not re.search('加载中|补图中|等待补图',p.inner_text('#box'))
    boot()
    ev(mount,[501,'Fixture']);ended()
    ev("""()=>{const x=t.gxt201PreviewData(it);t.gxt201PreviewData(it,x.images,x.images[1].src)}""")
    hits.clear()
    p.click(retry);ended()
    assert len([x for x in hits if '/torrent/501/' in x])==1,hits
    assert ev("t.gxt201PreviewData(it).preferred.endsWith('pic3.jpg')")
    boot(ev('store'))
    assert ev("t.result238('1337x:501')")=='找图已结束'
    ev(mount,[501,'Fixture']);ended()
    assert ev("document.querySelector('#box img').src.endsWith('pic3.jpg')")
    ok('completion persists across page reload and returning to a calibrated item')
    boot()
    ev("gmDelay=30");ev(mount,[777,None]);ended()
    ev("gm=[];gmMode='full';gmDelay=160");hits.clear()
    ev("s=>{const b=document.querySelector(s);b.click();b.click();b.click()}",retry)
    p.wait_for_function("gm.length===1")
    assert ev("t.jobs238.size===1")
    p.wait_for_function("document.querySelector('#box img')?.naturalWidth>0")
    ended()
    assert ev('gm.length')==2,ev('gm')
    assert sum('/torrent/777/' in x for x in hits)==1,hits
    ok('negative cache bypass and single request group on triple click')
    boot()
    ev("gmMode='error';gmDelay=10");ev(mount,[888,None]);ended()
    assert '搜索异常' in p.inner_text('#box')
    ok('search error is terminal and separate from an empty response')
    boot()
    ev("""()=>{window.release=null;
      const s=document.createElement('div');s.id='box';document.body.prepend(s);
      const item={url:'https://avsox.shop/cn/movies/unit238',source:'avsox',title:'ABC-826 Morning',code:'ABC-826'};
      t.gxt201PreviewData(item,[{src:'https://img.example.com/original.jpg',type:'cover',original223:true}],undefined,true,true);
      window.trigger=()=>t.gxt201MountPreview(s,item);
    }""")
    ev("trigger()")
    ended()
    ok('AVSOX controller settles including failure')
    boot();details[601]=link("single.jpg")
    ev(mount,[601,None]);ended()
    ev("gm=[];gmMode='full';gmDelay=100")
    p.click(retry);ended()
    assert ev("gm.length===2&&t.gxt201PreviewData(it).images.length>1&&document.querySelector('#box img').src.endsWith('single.jpg')"),ev('[gm,t.gxt201PreviewData(it)]')
    ok('manual rerun fills a partial panel without displacing its displayed original')
    boot();hits.clear()
    ev("""()=>{t.hold();const slot=document.createElement('div');slot.id='box';document.body.prepend(slot);
      window.task=t.gxt201MountPreview(slot,{source:'avsox',url:'https://avsox.shop/cn/movie/abc238',code:'ABC-826',title:'ABC-826 Morning'});
    }""")
    p.wait_for_function("document.querySelector('#box img')?.naturalWidth===800&&!!window.detailDone")
    assert ev("t.jobs238.size===1&&!t.result238('avsox:abc238')")
    ev("detailDone()")
    p.wait_for_function("!!window.providerDone")
    assert p.locator(retry).is_disabled() and not p.locator(end).is_visible()
    assert sum('/early.jpg' in x for x in hits)==1,hits
    ev("window.dispatchEvent(new PageTransitionEvent('pagehide'))")
    aborted=ev('store')
    assert aborted['gxt-picture-end:avsox:abc238']=='找图已结束 · 异常中断'
    ev("providerDone()");ended()
    boot(aborted)
    assert ev("t.result238('avsox:abc238')")=='找图已结束 · 异常中断'
    ok('one early AVSOX cover, waits for delayed detail and external provider, persists pagehide interruption')
    data=ev("""()=>{
      const x={code:'ABC-826',title:'ABC-826 Morning In The Forest',actresses:['Alice Smith','Judy Jones']};
      const date={title:'1Pondo 010125_001 Green river hillside',code:'010125_001'};
      const results=[t.jvs2017Match(x,'ABC826 Morning In The Forest | Cast: Judy Jones'),
       t.jvs2017Match(x,'ABC-826'),t.jvs2017Match(x,'ABC-8260 Morning In The Forest'),
       t.jvs2017Match(x,'ABC-826 | Cast: Bob Smith'),t.jvs2017Match(x,'ABC-826 Ocean Cruise Sunset'),
       t.jvs2017Match(date,'Caribbeancom 010125-001 Green river hillside'),
       t.jvs2017Match(date,'010125-001 Green river hillside'),
       t.providerDetailMatches225(x,'ABC-825 Morning In The Forest',x.title)];
      const html='<main><article><h1>ABC-826</h1><img class="cover" src="/ABC-826.jpg"><div class="related-posts"><img class="cover" src="/ABC-827.jpg"><div class="sample-gallery"><img src="/sample-7.jpg"></div></div></article></main>';
      const doc=new DOMParser().parseFromString(html,'text/html'),url='https://javstore.net/33-fixture-pn.html';
      const details=t.jvs2017DetailInfo(doc,url),gallery=t.avsoxMediaEntries(doc,url,'jvsunc',true);
      const old=t.jpChecked238(x,{checked225:true,originals:['ABC-826','ABC-827'].map(k=>({src:'https://img.example.com/'+k+'.jpg'}))});
      const prior=t.jpChecked238(x,{collage:'https://img.example.com/sheet.jpg',sheetEvidence238:'ABC-827 Wrong Work',checked225:true});
      const sheet=t.jvs2017PickCollage({collages:['ABC-827','ABC-826'].map(k=>'https://img.example.com/'+k+'.jpg')},x);
      const more=new DOMParser().parseFromString('<main><aside class="related"><img class="cover" src="https://img.example.com/poster.jpg"></aside></main>','text/html');
      const a={title:'ABC-826 春の日差しと森の散歩'};
      results.push(t.jvs2017Match(a,'ABC-826 星空を巡る冬の列車'),t.jvs2017Match(a,'ABC-826 春の日差しと森の散歩 4K'));
      return [results,sheet,prior.collage,t.jpPreviewCandidates(more,url,'javdb').length,details.extra.length,gallery.length,old.originals.map(x=>x.src),old.checked225];
    }""")
    assert data==[[True,True,False,False,False,False,True,False,False,True],H+'ABC-826.jpg','',0,0,1,[H+'ABC-826.jpg'],False],data
    ok('JP near codes, cast overlap, explicit conflicts, missing fields, detail mismatch, recommendations and selective cache repair')
    boot()
    ev("""()=>{window.it={url:'https://1337x.to/torrent/603/a/',title:'JetM.TV 26 12 21 Alice Martin 1080p',source:'1337x'};
      const box=document.createElement('div');box.id='box';document.body.prepend(box);
      t.jet();window.task=t.gxt201MountPreview(box,it);
    }""")
    p.wait_for_function("!!window.finishPost&&document.querySelector('#box img')?.naturalWidth===800")
    size="document.querySelector('#box [data-gxt200-preview-controls]').images222.length"
    p.wait_for_function(size+"===3")
    assert p.locator(retry).is_disabled() and not p.locator(end).is_visible()
    ev("finishPost()");ended()
    assert ev(size)==4
    ok('JetM renders the cover and official stills before the final sheet, with a single completion')
    boot()
    value=ev("""()=>{
      const title='1Pondo 010125_001 Green river hillside',it={title,code:'010125_001'};
      const url='https://bt4gprx.com/magnet/detail?id=4';
      const doc=new DOMParser().parseFromString('<h1>010125-002</h1><a href="/v/1">Caribbeancom 010125-001 Green river hillside</a><a href="/v/2">1Pondo 010125-0010 Green river hillside</a><aside><a href="/v/3">'+title+'</a></aside><a href="/v/4">'+title+'</a>','text/html');
      return [t.detailLinkNear(doc,title,url,it),t.wrongDetail238(it,url,{doc,url}),t.previewSearchKey238(it)!==t.previewSearchKey238({...it,title:'Caribbeancom 010125_001'})];
    }""")
    assert value==['https://bt4gprx.com/v/4',True,True],value
    ok('library fallback rejects near numbers, same-date cross-studio rows, related links and wrong details')
    boot()
    ev("""async()=>{
      const slot=document.createElement('div');slot.id='box';slot.dataset.unreadPreview='demo';document.body.prepend(slot);
      const item={source:'bt4g',title:'Test item distant island',url:'https://bt4gprx.com/magnet/detail?id='+'a'.repeat(40)};
      const end=t.begin238(item);
      try{if(!await t.gxt201MountPreview(slot,item))await t.fallbackSlot238(slot,item,()=>true,t.token());}
      finally{end()}
    }""")
    ended();p.click(retry);ended()
    assert p.locator(retry).count()==1
    ok('empty library fallback preserves the retry control and completion marker')
    rows[501]='Fixture';boot(url='https://1337x.to/sort-search/listing/time/desc/1/')
    p.click('#gxt-title-mode')
    p.wait_for_function("document.querySelector('tr [data-picture-end]')?.textContent==='找图已结束'")
    p.locator('tr [data-picture-retry]').first.click()
    p.wait_for_function("document.querySelector('tr [data-picture-end]')?.textContent==='找图已结束'")
    assert p.locator('tr [data-picture-retry]').count()==1 and p.locator('tr [data-gxt-inline-preview] img').count()==1
    ok('native list finishes and reruns without duplicate bars')
    assert not errors,errors
    b.close()
