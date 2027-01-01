"""Offline mobile DOM and provider regression, no third-party traffic."""
from pathlib import Path
import subprocess
import os
root=Path(__file__).resolve().parents[1]
fixture=(root/'tests/release2068.py').read_text()
exec(fixture[:fixture.index('assert "// @name')]+fixture[fixture.index("cut = raw.rindex"):fixture.index("with sync_playwright()")])
SHIM=SHIM.replace("preview': true","preview': false")
base=subprocess.check_output(['git','show','e68528d62e9463ac08b2f9de44c20b0d2ae70bd0:watch-monitor.user.js'],cwd=root,text=True)
def install(src,extra=''):
    global exposed
    exposed=src[:src.rindex('})();')]+"""window.t={
    gxt2029ItemStrategy,gxt2063SkipAutoBackfill,jvs2017CacheSet,jvs2017ItemStudio,jvs2017Code,knownOfficialStills,knownOfficialStillsSpec,
    saveState,loadState,sukebeiPreviewDetail,drawPreview,previewRules,gxt201PreviewIdentity,
    sukebeiFc2Backfill,gxt2060EnqueueSukebeiBackfill,gxt2062Data,gxt2027Paint,
    mock:fn=>{jvs2017Resolve=fn},gxt228Search,gxt236SearchOnce,paintListTitles,
    """+extra+"""};})();"""
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=['--no-sandbox'])
    for fc in (False,True):
        for name,src in [('69',base),('current',raw)]:
            install(src)
            content=html(3).replace('HEYZO-1000','FC2-PPV-5033381' if fc else 'HEYZO-1000')
            pg,errors=boot(browser,content,URL.replace("heyzo","fc2") if fc else URL)
            pg.wait_for_timeout(550)
            result=pg.evaluate("""async()=>{
              const st=structuredClone(t.loadState());st.autoBackfill=st.autoBackfillJp=true;t.saveState(st);
              const row=document.querySelector('table.torrent-list tbody tr'), it=t.sukebeiPreviewDetail(row);
              it.scope='sukebei'; const code=t.jvs2017Code(it.title?.textContent||it.title);
              row.classList.remove('gxt-row-shut','gxt-force-list');row.classList.add('gxt-force-pic','gxt-func-open','gxt-row-open');
              const images=[{src:'https://img.example.com/main.jpg',type:'sample'}];
              const rev=t.previewRules('sukebei').revision;
              await t.drawPreview(it,images,rev,null);
              const bar=row.querySelector('[data-gxt200-preview-controls]');
              const im=bar.img2029;
              const cached={checked225:true,originals:[1,2,3].map(i=>({src:'https://img.example.com/still-'+i+'.jpg',type:'sample'})),collage:'https://img.example.com/collage.jpg'};
              t.jvs2017CacheSet('avsox-original223|'+code.key+'|'+(t.jvs2017ItemStudio(it)||''),cached);
              let calls=0;t.mock(async()=>{calls++;return cached});
              const time=performance.now();
              for(let i=0;i<3;i++)t.gxt2060EnqueueSukebeiBackfill(it,images,rev,null);
              const ms=performance.now()-time;
              await new Promise(r=>setTimeout(r,150));
              const buttons=row.querySelectorAll('[data-gxt-slot]');
              return {calls,count:buttons.length,same:im.isConnected,ms,code:code.key};
            }""")
            print(name,result,flush=True)
            assert not errors,errors
            assert pg.evaluate('''()=>['origin-first','origin-only','backfill-first'].every(imageStrategy=>
                t.gxt2029ItemStrategy({title:'Series Seven Demo'},{watchlist:[{name:'Series Seven',imageStrategy}]})===imageStrategy)''')
            if name=='current':
                assert result['count']==5 and result['calls']==0 and result['same'],result
                pg.locator('[data-gxt-slot]').nth(1).tap(timeout=4000)
                pg.wait_for_function("()=>document.querySelector('[data-gxt-inline-preview] img').src.includes('still-')")
            if not fc:
                probe=pg.evaluate("""async()=>{
                  window.GM_xmlhttpRequest=opts=>setTimeout(()=>opts.url.includes('001.jpg')?opts.ontimeout():opts.onload({status:200}),8);
                  const it={code:'HEYZO-1000',title:'HEYZO-1000',studio:'heyzo'};
                  try{return (await t.knownOfficialStills(it,null,'heyzo')).length}catch{return 0}
                }""")
                print(name,'partial HEAD',probe)
                if name=='current':assert probe==5
                timing=pg.evaluate("""async()=>{
                  const row=document.querySelectorAll('table.torrent-list tbody tr')[1],it=t.sukebeiPreviewDetail(row);
                  Object.assign(it,{scope:'sukebei',slot:it.cell,studio:'heyzo',code:'HEYZO-1001'});
                  row.classList.remove('gxt-row-shut','gxt-force-list');row.classList.add('gxt-force-pic','gxt-func-open','gxt-row-open');
                  await t.drawPreview(it,[{src:'https://img.example.com/main2.jpg',type:'sample'}],t.previewRules('sukebei').revision,null);
                  const bar=row.querySelector('[data-gxt200-preview-controls]');
                  let calls=0,early=0;
                  const start=performance.now();
                  window.GM_xmlhttpRequest=opts=>{
                    calls++;
                    setTimeout(()=>opts.onload({status:200}),opts.url.includes('006.jpg')?650:20);
                  };
                  const mo=new MutationObserver(()=>{if(!early&&bar.querySelectorAll('[data-gxt-slot]').length>1)early=performance.now()-start});
                  mo.observe(bar,{childList:true,subtree:true});
                  const all=await t.knownOfficialStills(it,null,'heyzo');
                  mo.disconnect();
                  return {calls,early,total:performance.now()-start,returned:all.length};
                }""")
                print(name,'slow tail',timing)
                assert timing['calls']==timing['returned']==6
                if name=='current':assert 0<timing['early']<timing['total']
                else:assert not timing['early']

            pg.context.close()
    install(raw,'report2070,imageReport2070,pictureTone2070,magnetReport2070,suspect2070,gxt228Report,gxt228Save,gxt228Read,gxt2064SourceView,upload2070,uploadAttr2070,scanDay,gxt2027Loose,gxt2064SetEnabled,jvs2017Match')
    content="""<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body>
    <table class="table-list"><tbody><tr><td class="coll-1 name"><a href="/torrent/9300/demo/">Sample Movie 1080p</a></td><td class="coll-date">Jan. 2nd '23</td><td>1 GiB</td></tr></tbody></table></body></html>"""
    pg,errors=boot(browser,content,"https://1337x.to/sort-search/sample/time/desc/1/")
    pg.wait_for_timeout(850)
    hints=pg.evaluate("""()=>{
       const el=document.querySelector('a[data-gxt-upload]')||document.querySelector('td.name a');
       const css=getComputedStyle(el,'::after');
       return [el.textContent,css.content,css.fontSize,css.color,
          t.upload2070({date:'2026-04-01',releaseDate:'2026-04-01'}),
          t.upload2070({source:'sukebei',seedPosted244:'2026-05-01'}),
          t.upload2070({seedPosted244:'2026-02-30'}),t.uploadAttr2070({seedPosted244:'2023-02-02'}),
          t.upload2070({seedPosted244:t.scanDay(Date.now())})]
    }""")
    print("Upload",hints)
    assert hints[:8]==['Sample Movie 1080p','"上传 2023-01-02"','11px','rgb(54, 136, 232)','','','',' data-gxt-upload="上传 2023-02-02"'] and len(hints[8])==8
    bit=pg.evaluate("""async()=>{
      let n=0; t.gxt2064SetEnabled('bitsearch',true);
      window.GM_xmlhttpRequest=o=>{n++;setTimeout(()=>o.onload({status:n===1?404:200,finalUrl:o.url,responseHeaders:'',responseText:JSON.stringify({success:true,results:[]})}),5)};
      const run=async(q,m=false)=>{try{await t.gxt228Search('bitsearch',q,null,m);return 'ok'}catch(e){return [e.code,e.message]}};
      return [await run('test1'),t.gxt2064SourceView('bitsearch'),await run('test2'),await run('test1',true),t.gxt2064SourceView('bitsearch'),n]
    }""")
    print("Bitsearch",bit)
    assert '404' in bit[0][1] and '404' in bit[1]['reason'] and bit[2][0]=='COOLDOWN' and bit[3]=='ok' and bit[4]['light']=='green' and bit[5]==2
    flags=pg.evaluate("""()=>{
      const x={source:'demo',reason:'请求超时'},k='timing';
      const outcomes=[t.report2070(k,[x],1),t.report2070(k,[x],4000),t.report2070(k,[x],61001),
        t.report2070(k,[],62000),t.report2070(k,[x],130000),t.report2070(k,[{...x,reason:'网站验证或限流'}],199999)];
      const host=document.createElement('div');document.body.append(host);
      const it={url:'https://avsox.shop/movie/zz90',source:'avsox',code:'120626_001',title:'120626_001 Sample mountain travel documentary'};
      const d=t.gxt2062Data(it,true);d.errors={demo:'解析异常'};d.checked=true;
      t.imageReport2070(it,d,false);
      t.gxt2027Loose(host,'搜索异常',it);
      const note=host.querySelector('[data-gxt2027-note]'),before=note.textContent;
      note.click();
      const red=[getComputedStyle(note).color,note.textContent===before,host.innerText.includes('建议上报 · demo · 解析异常')];
      d.errors={};t.imageReport2070(it,d,false);t.gxt2027Loose(host,'未找到',it);
      const green=getComputedStyle(note).color;
      const report=document.createElement('div');document.body.append(report);
      const key='["durable","magnet","jp","avsox","test","test","","test",""]';
      const err={status:'fail',attempts:[{source:'bitsearch',status:'fail',errorCode:'PARSE',errorText:'搜索结构未识别'}]};
      const saved=t.gxt228Save(key,err);t.gxt228Report(report,t.gxt228Read(key),'magnet',()=>{});
      const toggle=report.querySelector('.gxt250-magnet-pill');toggle.click();
      const mag=[getComputedStyle(toggle).color,report.innerText.includes('建议上报'),saved.report2070];
      const clear=t.gxt228Save(key,{status:'none',attempts:[{source:'bitsearch',status:'none'}]});
      const good=t.magnetReport2070(key,{...err,status:'ready'});
      const refuse=t.suspect2070(it,'120626-001 Another unrelated title','日期冲突');
      const strong=t.suspect2070(it,it.title,'证据不足');
      return {outcomes,red,green,mag,clear:clear.report2070,good,refuse,strong}
    }""")
    print('Alert results',flags)
    assert flags['outcomes']==['','','demo · 请求超时 · 多轮未恢复','','','']
    assert flags['red']==['rgb(185, 28, 28)',True,True] and flags['green']=='rgb(22, 101, 52)'
    assert flags['mag'][:2]==['rgb(185, 28, 28)',True] and flags['strong'] and not any(flags[k] for k in ['refuse','clear','good'])
    assert not errors,errors
    pg.context.close()
    browser.close()
print('PASS 70 mobile offline fixtures')
