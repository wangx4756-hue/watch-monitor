"""Offline Chromium: measure requests and wait using delayed, synthetic responses."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
import sys
src=Path(sys.argv[1] if len(sys.argv)>1 else 'watch-monitor.user.js').read_text()
hooks=r"""
window.checkPictures=async()=>{
 const sleep=n=>new Promise(r=>setTimeout(r,n)), base='https://img.example.com/';
 let hits=0,details=0,queries=0;
 fb2013FetchHtml=async()=>{hits++;await sleep(100);return {text:'ok'}};
 await Promise.all([fb2012Get('https://xx0day.com/sample'),fb2012Get('https://xx0day.com/sample')]);
 const it={source:'avsox',title:'TEST-111',code:'TEST-111',url:'https://avsox.shop/cn/movie/test111'};
 const sample=n=>({type:'sample',src:base+'sample'+n+'.jpg',original223:true});
 const cover={type:'cover',src:base+'cover.jpg',original223:true};
 const sheet={type:'full',src:base+'sheet.jpg'};
 const slot=document.createElement('div');document.body.prepend(slot);it.slot=slot;
 slot.dataset.gxt201Record=gxt201PreviewIdentity(it);
 const img=new Image();slot.append(img);img.src=cover.src;await img.decode();
 gxt200PreviewControls(it,[cover],slot,img,null,undefined,0,false,true);
 const bar=slot.firstElementChild;
 gxt201PreviewData(it,[cover,sample(1),sample(2),sheet],cover.src,true,true);
 window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
 await sleep(80);
 const synced=bar.images222.length;
 jvs2017SearchRows=async()=>{queries++;return [{title:it.title,url:'https://javstore.net/11-test-pn.html'}]};
 jvs2017Detail=async()=>({title:it.title,originals:[sample(1)]});
 jvs2017PickCollage=()=>sheet.src;
 fetchHtml=async url=>({url,doc:new DOMParser().parseFromString('<article><h2><a href="/test">TEST-111</a></h2></article>','text/html')});
 avsoxMediaEntries=()=>[sample(2)];
 fetchDetailShared=async()=>{details++;await sleep(450);throw Error('slow detail')};
 const start=performance.now(),res=await jvs2017Resolve(it);
 const ms=Math.round(performance.now()-start);
 await jvs2017Resolve(it);
 const kept=gxt201PreviewData(it).preferred===cover.src;
 if(typeof publishPartial245==='function'){
   if(queries!==1||details!==0)throw Error('warm cache request');
   publishPartial245(it,{originals:[{...sample(3),src:base+'TEST-112.jpg'}]});
   if(bar.images222.length!==4)throw Error('cross-title leak');
   const alt={...it,code:'TEST-112',title:'TEST-112',url:it.url+'2'};
   slot.dataset.gxt201Record=gxt201PreviewIdentity(alt);
   gxt200PreviewControls(alt,[cover],slot,img,null,undefined,0,false,true);
   jvs2017SearchRows=async()=>[{title:alt.title,url:'https://javstore.net/12-test-pn.html'}];
   jvs2017Detail=async()=>({title:alt.title,originals:[sample(1)]});
   let more=0;
   fetchHtml=async url=>{
     const current=slot.querySelector('[data-gxt200-preview-controls]');
     if(current.images222.length!==3||img.src!==cover.src)throw Error('partial images not available');
     return {url,doc:new DOMParser().parseFromString('<article><h2><a href="/test2">TEST-112</a></h2></article>','text/html')};
   };
   avsoxMediaEntries=()=>[sample(1)];
   fetchDetailShared=async()=>{more++;throw Error('fixture timeout')};
   const result=await jvs2017Resolve(alt);
   if(more!==1||!result.partial224)throw Error('duplicate incorrectly filled gap or network failure lost');
   let tries=0;
   fb2013FetchHtml=async()=>{if(!tries++)throw Error('network');return {text:'retry'}};
   await fb2012Get('https://xx0day.com/sample').catch(()=>{});
   if(await fb2012Get('https://xx0day.com/sample')!=='retry')throw Error('failed request stuck');
 }
 return {hits,details,queries,ms,synced,kept,stills:res.originals.length,full:!!res.collage};
};
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
 def route(r):
    if 'img.example.com' in r.request.url:
        return r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"></svg>')
    r.fulfill(content_type='text/html',body='<body>Fixture</body>')
 p.route('**/*',route)
 p.goto('https://1337x.to/')
 p.evaluate(SETUP,0)
 p.add_script_tag(content=src[:src.rindex('})();')]+hooks+'})();')
 p.wait_for_timeout(400)
 data=p.evaluate('checkPictures()')
 print(data,flush=True)
 b.close()
 if len(sys.argv)==1:
    assert data==dict(hits=1,details=0,queries=1,ms=data['ms'],synced=4,kept=True,stills=2,full=True)
