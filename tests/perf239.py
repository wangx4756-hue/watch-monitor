"""Offline browser benchmark. Network waits simulated at provider boundary."""
import os, statistics
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from perf204 import SETUP
base=os.getenv('WM239_BASE')
s=Path(base or 'watch-monitor.user.js').read_text()
hook="""
window.time239=async()=>{
 const item={region:'jp',source:'avsox',title:'ABC-123 Garden scene',url:'https://avsox.shop/cn/movie/n012345'};
 let active=0,peak=0,calls=0;
 const search=async source=>{
   calls++;peak=Math.max(peak,++active);
   const slow=['bitsearch','btdig'].includes(source);
   await new Promise(done=>setTimeout(done,slow?450:20));active--;
   if(slow)throw new RequestError('timeout','','TIMEOUT');
   return [];
 };
 const begin=performance.now(),r=await gxt228Lookup(item,'magnet',()=>true,()=>{},search,async x=>x.url);
 return {ms:Math.round(performance.now()-begin),peak,calls,status:r.status};
};
"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<body>fixture</body>'))
    p.goto('https://1337x.to/')
    p.evaluate(SETUP,0)
    p.add_script_tag(content=s[:s.rindex('})();')]+hook+'})();')
    rows=[p.evaluate('time239()') for _ in range(3)]
    print('Search 239',rows,statistics.median(x['ms'] for x in rows))
    assert all(r['status']=='fail' and r['calls']==14 and r['peak']==(1 if base else 2) for r in rows)
    b.close()
