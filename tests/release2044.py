"""Mobile Chromium, offline fixtures only. Test origin policy, dwell, lookup and return."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP

src=Path('watch-monitor.user.js').read_text()
hooks=r"""
window.w={gxt252CloudSnapshot,loadState,saveState,openPanel,closePanel,gxt2029CanAutoBackfill,watchPicture244,priorViews244,priorRead244,computeUnreadVersionMeta,gxt200PreviewControls,gxt201PreviewIdentity,gxt221ImageViewer,parse1337,gxt235StartBrowse,gxt222Snapshot,gxt222ResumeSnapshot,live:()=>jobs238.size, go:v=>{view=v;openPanel()},body:()=>bodyEl,
lookup:async()=>{
 const calls=[];
 fb2026Posts=()=>[{url:'first'},{url:'second'}];fb2026Pick=x=>x;
 fb2012Get=async u=>{calls.push(u);return u};
 fb2012ExtractImages=u=>(u==='first'?['a','b']:['b','c','story_collage']).map(x=>({src:'https://img.example.com/'+x+'.jpg',fallback2012:true}));
 const result=await fb2026WesternLookup(fb2026WesternNormalize('DemoSeries 26 05 10 Alice Test'));
 return [calls,result.images.map(x=>[x.src,x.type])];
},
jp:async()=>{
 const it={title:'TEST-111',source:'avsox',url:'https://avsox.shop/cn/movie/test111'};
 const box=document.createElement('section');box.style.cssText='position:fixed;top:30px;left:0;width:360px;z-index:110000';document.body.append(box);
 it.slot=box;box.dataset.gxt201Record=gxt201PreviewIdentity(it);
 const img=new Image();img.style.width='330px';box.append(img);img.src='https://img.example.com/cover.jpg';await img.decode();
 window.jpCalls=0;jvs2017Resolve=async()=>{jpCalls++;return {source:'avsox',url:it.url,extra:['https://img.example.com/still.jpg']}};
 gxt200PreviewControls(it,[{src:img.src,type:'cover'}],box,img,null,undefined,0,false,true);
 await jvs2017Request(box,it,true);
 if(jpCalls)return false;
 const panel=box.querySelector('[data-gxt200-preview-controls]');
 panel.querySelector('[data-supplement244]').click();
 await new Promise(r=>setTimeout(r,300));
 const ok=jpCalls===1&&panel.images222.length===2&&img.src.endsWith('/cover.jpg');
 box.remove();return ok;
},
mock:()=>{window.calls=0;fb2012Lookup=async()=>{calls++;await new Promise(r=>setTimeout(r,120));return [{src:'https://img.example.com/extra.jpg',type:'sample',fallback2012:true}]}},
mount:async id=>{
 const it={title:'DemoSeries 26 05 10 Alice Test 720p',url:'https://1337x.to/torrent/'+id+'/demo/',source:'1337x',scope:'en'};
 const box=document.createElement('section');box.id='fixture';box.style.cssText='position:fixed;top:50px;left:0;width:360px;z-index:100000';document.body.append(box);
 it.slot=box;box.dataset.gxt201Record=gxt201PreviewIdentity(it);
 const img=new Image();img.style.width='330px';box.append(img);img.src='https://img.example.com/a.jpg';await img.decode();
 gxt200PreviewControls(it,[{src:img.src}],box,img,null,undefined,0,false,true);return it.url;
},
};
"""
code=src[:src.rindex('})();')]+hooks+'})();'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
 p.set_default_timeout(7000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
    if 'img.example.com' in r.request.url:
        return r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="blue"/></svg>')
    r.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width"><body>Fixture</body>')
 p.route('**/*',route)
 ev=p.evaluate
 p.goto('https://1337x.to/')
 ev(SETUP,0)
 p.add_script_tag(content=code)
 p.wait_for_timeout(600)
 ev("w.closePanel()")
 flags=ev("""()=>{const s=w.loadState();s.autoBackfillEn=false;s.autoBackfillJp=true;w.saveState(s);
 const check=()=>['1337x','avsox'].map(source=>w.gxt2029CanAutoBackfill({source}));
 const a=check(),r=w.loadState();r.autoBackfill=false;w.saveState(r);return [a,check()]}""")
 assert flags==[[False,True],[False,False]],flags
 assert ev("""()=>{const snap=JSON.parse(new TextDecoder().decode(w.gxt252CloudSnapshot()));return snap.autoBackfill===false&&snap.autoBackfillEn===false&&snap.autoBackfillJp===true}""")
 ev("w.mock();w.mount(789)")
 p.wait_for_timeout(350)
 ev("document.querySelector('#fixture').remove()")
 ev("w.mount(790)")
 p.wait_for_timeout(2250)
 got=ev("Array.from(w.priorViews244().keys())")
 assert '1337x:789' not in got and '1337x:790' in got,got
 print('PASS fast skip and two-second visible pre-scan view')
 assert ev("""()=>[720,1080].map(n=>w.priorRead244(w.priorViews244(),'1337x:791',w.computeUnreadVersionMeta({source:'1337x',region:'en',title:'DemoSeries 26 05 10 Alice Test '+n+'p'},true)))""")==[True,False]
 ev("document.querySelector('[data-supplement244]').click();document.querySelector('[data-supplement244]').click()")
 p.wait_for_function('calls===1&&!w.live()')
 assert ev("document.querySelector('#fixture img').src.endsWith('/a.jpg') && document.querySelector('#fixture [data-gxt200-preview-controls]').images222.length===2")
 print('PASS independent switches, manual supplement despite global off, duplicate click coalesced and original retained')
 assert ev('w.jp()'),ev('jpCalls')
 print('PASS manual AVSOX fill with global off and unchanged cover')
 data=ev("w.lookup()")
 assert data[0][-2:]==['first','second'] and len(data[1])==4 and data[1][0][1]=='full' and all(x[1]=='sample' for x in data[1][1:]),data
 print('PASS 2+3 same-work posts deduplicate to 4, no artificial sheet')
 ev("w.gxt221ImageViewer(document.querySelector('#fixture img'))")
 cdp=p.context.new_cdp_session(p)
 def width():
    return ev("document.querySelector('.gxt235-viewback').getBoundingClientRect().width*visualViewport.scale")
 before=width()
 cdp.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=2))
 p.wait_for_timeout(350)
 assert ev('visualViewport.scale>1.8') and abs(width()-before)<3,(width(),before)
 print('PASS page scale 1x to 2x visual button width',before,width())
 cdp.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=1))
 ev("document.querySelector('.gxt235-viewback').click();document.querySelector('#fixture').remove()")
 ev("""()=>{const s=w.loadState();s.watchlist=Array.from({length:42},(_,i)=>({catId:'en_series',region:'en',name:'Fixture'+i}));w.saveState(s);w.go({type:'cat',catId:'en_series'})}""")
 p.wait_for_timeout(450)
 start=ev("()=>{w.body().scrollTop=750;return w.gxt222Snapshot()}")
 assert start['scroll']>500,start['scroll']
 def enter():
    with p.expect_navigation(url="**/sort-search/demo/**"):
        ev("w.gxt235StartBrowse('https://1337x.to/sort-search/demo/time/desc/1/')")
 def inject():
    p.wait_for_load_state("load")
    ev(SETUP,0)
    ev("Object.assign(store,JSON.parse(sessionStorage.fixture44))")
    p.add_script_tag(content=code)
    p.wait_for_timeout(800)
 ev("""()=>{window.addEventListener('pagehide',()=>sessionStorage.fixture44=JSON.stringify(store))}""")
 enter()
 inject()
 p.locator('#gxt233-back').click()
 p.wait_for_timeout(500)
 pos=ev('w.gxt222Snapshot()')
 assert pos['view']['type']=='cat' and abs(pos['scroll']-start['scroll'])<5,(pos['view'],pos['scroll'],start['scroll'])
 print('PASS navigation category -> 1337 search -> script Back, position',pos['scroll'])
 assert not errors,errors
 b.close()
