/* Real Chromium, mobile viewport, synthetic local HTML. Every network request intercepted. */
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const file=process.argv[2]||'watch-monitor.user.js',code=fs.readFileSync(file,'utf8');
const build=(id,title,size='1 GB')=>'<tr data-fixture="'+id+'"><td class="name"><a href="/torrent/'+id+'/fixture/">'+title+'</a></td><td class="size">'+size+'</td><td class="seeds">5</td><td class="coll-date">Dec. 25th 26</td></tr>';
const t=(d,name,q='')=>'DemoSeries 26 12 '+d+' '+name+' '+q+' MP4-WRB [XC]';
const first=[
build(101,t('19','Alice Example Adventure','480p'),'500 MB'),
build(102,t('19','Alice Example Adventure','2160p').replace('MP4-WRB','MP4-P2P'),'3 GB'),
build(103,t('19','Alice Example Adventure','1080p'),'2 GB'),
build(104,t('19','Alice Example Adventure','2160p').replace('MP4-WRB','MP4-UnknownGroup'),'4 GB'),
build(105,t('19','Alice Example Adventure',''),'8 GB'),
build(106,t('21','Bob Example Museum 2','2160p'),'3 GB'),
build(107,t('21','Bob Example Museum 2','1080p').replace('MP4-WRB','MP4-XXX'),'2 GB'),
build(108,t('22','Unique Unlabeled Story',''),'1 GB'),
build(109,t('23','Two Unknown Versions',''),'1 GB'),
build(110,t('23','Two Unknown Versions',''),'2 GB'),
build(111,t('24','Only Low Version','480p'),'400 MB'),
build(112,t('19','Alice Example Adventure Part 2','1080p'),'2 GB'),
build(113,t('25','Later Page Winner','480p'),'400 MB'),
build(114,t('26','Unique Other Story','1080p'),'1 GB'),
build(115,'Undated Distinct Story','1 GB'),
build(115,'Undated Distinct Story','1 GB')
];
const second=[build(201,t('25','Later Page Winner','2160p'),'5 GB'),build(202,t('19','Alice Example Adventure','720p'),'700 MB'),build(203,t('26','Second Page Unique',''),'1 GB')];
const html=(rows,more)=>'<!doctype html><html><head><title>Fixture Results</title></head><body><div class="container"><table class="table-list"><tbody>'+rows.join('')+'</tbody></table>'+(more?'<ul class="pagination"><li><a rel="next" href="/sort-search/demo/time/desc/2/">Next</a></li></ul>':'')+'</div></body></html>';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const page=await context.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async r=>{const u=new URL(r.request().url());requests.push(u.pathname);if(u.hostname==='1337x.to'&&u.pathname.startsWith('/sort-search/demo/time/desc/'))await r.fulfill({status:200,contentType:'text/html',body:u.pathname.endsWith('/2/')?html(second,false):html(first,true)});else await r.abort();});
 await page.addInitScript(()=>{
  // Persistent across fixture navigations, with no real account or external calls.
  window.GM_getValue=(k,d)=>{try{const x=localStorage.getItem('gm:'+k);return x===null?d:JSON.parse(x)}catch{return d}};
  window.GM_setValue=(k,v)=>localStorage.setItem('gm:'+k,JSON.stringify(v));window.GM_deleteValue=k=>localStorage.removeItem('gm:'+k);
  window.GM_listValues=()=>Object.keys(localStorage).filter(k=>k.startsWith('gm:')).map(k=>k.slice(3));
  window.GM_registerMenuCommand=()=>{};window.GM_addValueChangeListener=()=>1;window.GM_removeValueChangeListener=()=>{};
  window.GM_openInTab=()=>({close(){}});window.GM_setClipboard=()=>{};
  window.GM_xmlhttpRequest=o=>{const ctrl=new AbortController();fetch(o.url,{signal:ctrl.signal}).then(async r=>o.onload?.({status:r.status,responseText:await r.text(),responseHeaders:'',finalUrl:r.url})).catch(()=>o.onerror?.({}));return {abort:()=>ctrl.abort()}};
 });
 await page.goto('https://1337x.to/sort-search/demo/time/desc/1/');await page.addScriptTag({content:code});
 await page.waitForTimeout(1200);
 const snapshot=()=>page.locator('tr[data-fixture]').evaluateAll(rows=>rows.map(r=>({id:r.dataset.fixture,shown:getComputedStyle(r).display!=='none',hidden:r.getAttribute('data-gxt-res-hidden'),url:r.querySelector('td.name a')?.getAttribute('data-gxt-href')||r.querySelector('td.name a')?.getAttribute('href'),title:r.querySelector('td.name a')?.textContent,display:getComputedStyle(r).display})));
 let rows=await snapshot();console.log('first',JSON.stringify(rows));assert.equal(errors.length,0,errors.join('\n'));
 const shown=()=>rows.filter(r=>r.shown);
 assert.equal(shown().filter(r=>r.title.includes('Alice Example Adventure')&&!r.title.includes('Part 2')).length,1,'actual rendered duplicate cards');
 assert(shown().find(r=>r.title.includes('Alice Example Adventure')&&!r.title.includes('Part 2')).url.includes('/104/'),'larger 2160p chosen');
 assert.equal(shown().filter(r=>r.title.includes('Bob Example Museum')).length,1);
 assert.equal(shown().filter(r=>r.title.includes('Unique Unlabeled Story')).length,1);
 assert.equal(shown().filter(r=>r.title.includes('Two Unknown Versions')).length,1);
 assert(shown().find(r=>r.title.includes('Two Unknown Versions')).url.includes('/110/'));
 assert(shown().some(r=>r.title.includes('Only Low Version')));
 assert(shown().some(r=>r.title.includes('Part 2')));
 assert.equal(shown().filter(r=>r.title.includes('Undated Distinct Story')).length,1);
 // Real background page read is limited to fixture page 2; confirm frontend replacement.
 await page.waitForFunction(()=>[...document.querySelectorAll('tr[data-fixture]')].some(r=>getComputedStyle(r).display!=='none'&&r.querySelector('td.name a')?.textContent.includes('Later Page Winner 2160p')),{},{timeout:12000});
 rows=await snapshot();assert(shown().find(r=>r.title.includes('Later Page Winner')).url.includes('/201/'));console.log('PASS real background cross-page promotion');
 await page.goto('https://1337x.to/sort-search/demo/time/desc/2/');await page.addScriptTag({content:code});await page.waitForTimeout(1000);
 rows=await snapshot();assert.equal(shown().length,1);assert(shown()[0].title.includes('Second Page Unique'));assert.equal(errors.length,0,errors.join('\n'));
 console.log('PASS mobile actual CSS visibility, unknown/only-low retention, larger equal resolution, separate works, cross-page suppression; '+requests.length+' intercepted requests');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
