"""Offline mobile DOM and provider regression, no third-party traffic."""
from pathlib import Path
import subprocess
import statistics
import os
root=Path(__file__).resolve().parents[1]
fixture=(root/'tests/release2068.py').read_text()
exec(fixture[:fixture.index('assert "// @name')]+fixture[fixture.index("cut = raw.rindex"):fixture.index("with sync_playwright()")])
SHIM=SHIM.replace("preview': true","preview': false")
base=subprocess.check_output(['git','show','e68528d62e9463ac08b2f9de44c20b0d2ae70bd0:watch-monitor.user.js'],cwd=root,text=True)
def install(src,extra=''):
    global exposed
    exposed=src[:src.rindex('})();')]+"""window.t={
    gxt2063SkipAutoBackfill,jvs2017CacheSet,jvs2017ItemStudio,jvs2017Code,knownOfficialStills,knownOfficialStillsSpec,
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
            pg.context.close()
    browser.close()
