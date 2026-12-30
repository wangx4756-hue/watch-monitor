"""Compare the real list-candidate path, with network boundaries replaced by deterministic delays."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
from shutil import which
from perf204 import SETUP
raw=Path(os.getenv('BASE241','watch-monitor.user.js')).read_text()
hook="""window.jetBench=async(title)=>{
 const counts={original:0,official:0},item={title,source:'1337x',scope:'en',url:'https://1337x.to/torrent/553122/x/'};
 const delay=ms=>new Promise(r=>setTimeout(r,ms));
 fetchDetailShared=async()=>{counts.original++;await delay(350);throw Error('offline');};
 fb2016OfficialFast=async()=>{counts.official++;await delay(150);return {images:[{src:'https://img.example.org/photo.jpg',type:'cover',fallback2012:true}]};};
 const start=performance.now();
 let pics=await gxt201ImageCandidates(item).catch(()=>[]);
 if(!pics.length)pics=await fb2015FastLookup(item);
 return [counts,Math.round(performance.now()-start),pics.length];
};
window.queueBench=async()=>{
 const info={key:'test-queue241'};
 fb2016OffWaiting.push(()=>{});
 setTimeout(()=>fb2016OffWaiting.shift(),450);
 fb2018WithCollage=async(i,base)=>{await new Promise(r=>setTimeout(r,100));return base};
 const start=performance.now();
 const result=await fb2020EnrichKey(info,[{src:'https://img.example.org/cover.jpg'}],0);
 return [Math.round(performance.now()-start),result.length];
};"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page()
    p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<body>fixture</body>'))
    p.goto('https://1337x.to/')
    p.evaluate(SETUP,0)
    p.add_script_tag(content=raw[:raw.rindex('})();')]+hook+'})();')
    x=p.evaluate("jetBench('JetM.TV 26 12 21 Alice Martin 1080p')")
    print("JetM candidate",x)
    assert x[0]==dict(original=int('BASE241' in os.environ),official=1) and x[2]==1
    queued=p.evaluate('queueBench()')
    print('JetM enrichment (simulated first-image backlog)',queued)
    assert queued[1]==1
    b.close()
