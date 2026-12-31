"""Real Chromium, non-network fixtures. Compare against WM_OLD only for measurements."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
import os
src=Path(os.getenv('WM_OLD','watch-monitor.user.js')).read_text()
hooks=r"""
window.run246=async()=>{
 const wait=n=>new Promise(r=>setTimeout(r,n)),now=()=>Math.round(performance.now());
 const it={source:'avsox',region:'jp',title:'TEST-931 Gallery',code:'TEST-931',url:'https://avsox.shop/cn/movie/demo931'};
 const west={title:'FreeUseFantasy 26 05 10 Alice Test',scope:'en',source:'1337x',url:'https://1337x.to/torrent/123/demo/'};
 const state=loadState(), out={};
 const slot=document.createElement('div');document.body.prepend(slot);
 const oldFetch=fetchHtml;
 let outside=0;
 fetchHtml=async url=>{if(url.includes('bt4g'))outside++;return {url,doc:new DOMParser().parseFromString('<main/>','text/html')}};
 state.autoBackfill=false;saveState(state);
 await fillSlotFromPage(slot,{...it,source:'javdb',url:'https://javdb.com/v/demo'},unreadPreviewToken);
 out.off=outside;
 const flags=()=>[it,west].map(x=>gxt2029CanAutoBackfill(x));
 out.flags=[flags()];
 state.autoBackfill=true;state.autoBackfillEn=false;saveState(state);out.flags.push(flags());
 state.autoBackfillEn=true;state.autoBackfillJp=false;saveState(state);out.flags.push(flags());
 state.autoBackfillJp=true;saveState(state);
 let peak=0,active=0,gets=0;
 fb2015TwistFetch=async u=>{gets++;peak=Math.max(peak,++active);await wait(250);active--;return u};
 const images=[1,2,1,3,4].map(n=>'https://img401.imagetwist.com/i/1/'+n+'.jpg');
 let start=now();
 await Promise.all(images.map(fb2014TwistBlobUrl));
 Object.assign(out,{twist:now()-start,peak,gets});
 let blog=0,jvs=0;
 jvs2017SearchRows=async()=>{jvs++;await wait(11000);throw Object.assign(Error('timeout'),{code:'TIMEOUT'})};
 fetchHtml=async url=>{
   blog++;await wait(10500);
   return {url,doc:new DOMParser().parseFromString('<article><h2>TEST-931 Gallery</h2></article>','text/html')};
 };
 avsoxMediaEntries=()=>['a','b','sheet'].map(x=>({type:x==='sheet'?'full':'sample',src:'https://img.example.com/'+x+'.jpg'}));
 start=now();
 const res=await jvs2017Resolve(it);
 Object.assign(out,{ms:now()-start,stills:res.originals.length,sheet:!!res.collage,blog,jvs});
 fetchHtml=oldFetch;
 let posts=0;
 fb2012Get=async url=>{posts++;throw Object.assign(Error('timeout'),{code:'TIMEOUT'})};
 const failed=await fb2026WesternLookup({series:'demo',dates:[{yy:'25',mm:'01',dd:'02'},{yy:'25',mm:'02',dd:'01'}],performer:['Alice']});
 Object.assign(out,{posts,err:failed.networkError});
 if(typeof delayedSearch246==='function'){
   const fixture=document.createElement('div');document.body.prepend(fixture);
   const cover={src:'https://img.example.com/cover.jpg',type:'cover',original223:true};
   const gallery=[cover,...['a','b','sheet'].map(x=>({src:'https://img.example.com/'+x+'.jpg',type:x==='sheet'?'full':'sample'}))];
   const counts={jp:0,west:0};
   jvs2017Request=async()=>{counts.jp++;return {originals:[gallery[1]]}};
   gxt2027Lookup=async()=>{counts.west++;return []};
   let next=gallery,mode='ok',tries=0;
   gxt201ImageCandidates=async()=>next;
   loadDisplayedImage=async(img,url)=>{
     tries++;
     if(mode==='slow')await wait(150);
     if(mode==='cancel')return {ok:false,cancelled:true};
     return {ok:mode!=='fail'||url!==cover.src};
   };
   const mount=async item=>{fixture.replaceChildren();await gxt201MountPreview(fixture,item);await wait(80)};
   await mount(it);
   if(counts.jp)throw Error('complete gallery triggered external search');
   next=[cover];mode='slow';
   const running=mount(west);await wait(60);
   if(counts.west)throw Error('load still pending');
   await running;
   if(counts.west)throw Error('usable short original');
   mode='cancel';await mount(west);
   if(counts.west)throw Error('cancel triggered lookup');
   mode='fail';await mount(west);
   if(counts.west!==1)throw Error('failed original did not search once');
   await mount(it);
   if(counts.jp!==1||!fixture.querySelector('img:not([hidden])'))throw Error('JP failed primary did not recover');
   next=[];mode='ok';await mount(west);
   if(counts.west!==2)throw Error('missing original');
   state.autoBackfill=false;saveState(state);
   await mount(west);await mount(it);
   if(counts.west!==2||counts.jp!==1)throw Error('disabled auto lookup');
   out.triggers=counts;
 }
 return out;
};
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
 p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<body>fixture</body>'))
 p.goto('https://1337x.to/')
 p.evaluate(SETUP,0)
 p.add_script_tag(content=src[:src.rindex('})();')]+hooks+'})();')
 p.wait_for_timeout(350)
 data=p.evaluate('run246()')
 print(data,flush=True)
 b.close()
 if not os.getenv('WM_OLD'):
    assert data['flags']==[[False,False],[True,False],[False,True]] and data['off']==0
    assert data['peak']==2 and data['gets']==4
    assert data['ms']<20000 and data['stills']==2 and data['sheet'] and data['blog']==data['jvs']==1
    assert data['posts']==2 and data['err']
