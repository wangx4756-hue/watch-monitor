"""Measure real async resolver paths with synthetic 80 ms provider latency."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
import statistics, os
script=Path(os.environ.get('WM_BENCH_SCRIPT','watch-monitor.user.js')).read_text()
hook=r"""
window.measure238=async()=>{
 const pause=()=>new Promise(done=>setTimeout(done,80));
 let gets=0,running=0,peak=0;
 fetchHtml=async url=>{
   gets++;peak=Math.max(peak,++running);await pause();running--;
   const src=url.slice(0,-5);
   return {url,doc:new DOMParser().parseFromString('<meta property="og:image" content="'+src+'">','text/html')};
 };
 const gallery=[1,2,1,3,4].map(n=>({wrapper:'https://imgtraffic.com/fixture'+n+'.jpg.html'}));
 let begin=performance.now();
 const found=await resolvePreviewImages(gallery);
 const original=performance.now()-begin;
 fb2016LocalIndex=()=>[];
 fb2015IndexImages=async()=>{await pause();return {images:[{src:'https://a.example.com/sample.jpg'}]}};
 fb2019PostImages=async()=>{await pause();return [{src:'https://a.example.com/sheet.jpg',type:'full'}]};
 fb2019OfficialStills=async()=>{await pause();return [1,2].map(i=>({src:'https://a.example.com/sample'+i+'.jpg',type:'sample'}))};
 begin=performance.now();
 const jet=await fb2018WithCollage({yy:'24'},[{src:'https://a.example.com/cover.jpg'}]);
 const western=performance.now()-begin;
 let blog=0;
 jvs2017SearchRows=async()=>{await pause();return [{title:'TEST-711 Garden daylight',url:'https://javstore.net/88-test-pn.html'}]};
 jvs2017Detail=async()=>{await pause();return {title:'TEST-711 Garden daylight',collages:[],originals:[1,2].map(i=>({src:'https://b.example.com/sample'+i+'.jpg',type:'sample'}))}};
 jvs2018BlogjavCollage=async()=>{blog++;await pause();return null};
 begin=performance.now();
 const jp=await jvs2017Resolve({url:'https://avsox.shop/cn/movies/fixture',source:'avsox',title:'TEST-711 Garden daylight',code:'TEST-711',hasSheet238:true,missingStills224:2});
 return {original,gets,peak,urls:found.map(x=>x.src),western,jet:jet.length,jp:performance.now()-begin,blog,stills:jp.originals.length};
};
"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<body>fixture</body>'))
    rows=[]
    for _ in range(3):
        p.goto('https://1337x.to/')
        p.evaluate(SETUP,0)
        p.add_script_tag(content=script[:script.rindex('})();')]+hook+'})();')
        x=p.evaluate('measure238()')
        print(x,flush=True)
        assert x['jet']==4 and x['stills']==2 and list(dict.fromkeys(x['urls']))==['https://imgtraffic.com/fixture%d.jpg'%n for n in range(1,5)]
        if not os.getenv('WM_BENCH_SCRIPT'):
            assert x['gets']==4 and x['peak']==2 and x['blog']==0
        rows.append(x)
    print('Medians (ms)',{k:round(statistics.median(x[k] for x in rows)) for k in ['original','western','jp']})
    b.close()
