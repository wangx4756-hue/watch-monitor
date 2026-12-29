/* 2.0.17-grok: real Chromium with a mobile viewport; all sites are local fixtures.
   This is a simulated environment, not a physical mobile device. */
const fs=require('node:fs'),assert=require('node:assert/strict'),zlib=require('node:zlib'),{chromium}=require('playwright');
let code=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const names=['japanScanSwitchHtml','loadState','normalizeScanSources','japanScanChoice','japanScanTemplate','japanScanLabel','japanScanHome','onScanSource','rowSiteJumpHtml','sourceFromUrl','cleanSourceKeywords','jvs2017Code','jvs2017Load','jvs2017Resolve','jvs2017Match','nativeIdentity','gxt228Order','gxt228Key','rememberAvsoxResources','avsoxRows','paintAvsoxPlainRows','ensureAvsoxPlainStyle','loadCollection','searchScope','fetchJapan','passJpCut'];
const extra="window.__jvsTest={"+names.join(',')+","+ 
"mount:m=>{rememberAvsoxResources(m);document.documentElement.classList.add('gxt-avsox-plain');ensureAvsoxPlainStyle();ensureAvsoxPlainToggle();paintAvsoxPlainRows(avsoxRows(m),1,'test');},"+
"owned:m=>{rememberAvsoxResources(m);avsoxOwned=m.map(packAvsox);renderAvsoxOwned();}};\n";
const at=code.lastIndexOf('})();');code=code.slice(0,at)+extra+code.slice(at);

function png(w,h){
 const crc=b=>{let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
 const chunk=(type,data)=>{const t=Buffer.from(type),len=Buffer.alloc(4),sum=Buffer.alloc(4);len.writeUInt32BE(data.length);sum.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([len,t,data,sum]);};
 const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;
 const raw=Buffer.alloc((w*3+1)*h,180);for(let y=0;y<h;y++)raw[y*(w*3+1)]=0;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
const image=png(320,240);
const base='https://javstore.net',img='https://img2.javstore.net/images/2026/12/27/';
const entries=[
 {id:1,title:'1Pondo 122726_001 Studio One',collage:'122726_001-1pon_s.jpg'},
 {id:2,title:'Caribbeancom 122726-001 Studio Two',collage:'122726-001-carib_s.jpg'},
 {id:3,title:'[Reducing Mosaic] PRED-388 Example Three',collage:'PRED-388_s.jpg'},
 {id:4,title:'[FHD] PRED-388 Example Four',collage:'PRED-388-cen_s.jpg'},
 {id:5,title:'10musume 122726-001 Example Five',collage:'122726-001-10mu_s.jpg'},
 {id:6,title:'破解无码 ABC-123 Example Six',collage:'ABC-123_s.jpg'}
];
const link=e=>base+'/'+e.id+'-fixture-pn.html';
const doc=body=>'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fixture</title></head><body>'+body+'</body></html>';
function response(raw){
 const u=new URL(raw);
 if(u.hostname==='javstore.net'){
  const detail=u.pathname.match(/^\/(\d+)-fixture-pn\.html$/);
  if(detail){
   const e=entries.find(x=>x.id===Number(detail[1]));
   if(e)return doc('<article><h1>'+e.title+'</h1><img src="'+img+e.id+'-cover.jpg"><a href="'+img+e.collage+'">Screens</a></article>');
  }
  let list=entries;
  if(u.pathname.includes('416-av-uncensored'))list=entries.filter(e=>e.id!==4);
  if(u.pathname.includes('398-av-censored'))list=entries.filter(e=>e.id===4||e.id===3&&false);
  if(u.pathname==='/search'){
   const q=(u.searchParams.get('q')||'').toLowerCase().replace(/[-_ ]/g,'');
   if(/^\d+$/.test(q))list=entries.filter(e=>e.title.toLowerCase().replace(/[-_ ]/g,'').includes(q));
  }
  const page=Number(u.searchParams.get('page')||(u.pathname.match(/-page-(\d+)-/)||[])[1]||1);
  if(page>1)list=[...list].reverse();
  const next=new URL(u);
  if(u.pathname==='/search')next.searchParams.set('page',String(page+1));
  else next.pathname=u.pathname.replace(/(?:-page-\d+)?-cn\.html$/,'-page-'+(page+1)+'-cn.html');
  return doc('<div class="flex-1 min-w-0"><div class="grid">'+list.map(e=>'<a href="'+link(e)+'"><img data-full="'+img+e.id+'-cover.jpg" src="'+img+e.id+'-cover.jpg"><h3>'+e.title+'</h3><p>27/12/2026</p></a>').join('')+'</div></div>'+(page===1?'<a href="'+next.href+'">2</a>':''));
 }
 if(u.hostname==='avsox.shop'){
  if(u.pathname.includes('/movies/'))return doc('<section class="movie-detail"><h1>122726001 Caribbeancom detail</h1><img class="video-cover" src="'+img+'original.jpg"></section>');
  if(u.searchParams.get('native'))return doc('<a class="movie-card" href="/cn/movies/abc100"><img src="'+img+'original.jpg"><div class="movie-name">Caribbeancom 122726_001</div></a>');
  return doc('<main></main>');
 }
 return doc('<main>No results</main>');
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':'/usr/bin/google-chrome'),headless:true,args:['--no-sandbox']});
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const requests=[],errors=[];
  await context.exposeBinding('__gm',async(_,o)=>{
   requests.push(o.url);
   if(o.url.includes('avsox.shop/javu/data/api/'))return {status:200,url:o.url,text:JSON.stringify({code:200,data:o.url.endsWith('/getMovie')?movies[0]:[]})};
   return {status:200,url:o.url,text:response(o.url)};
  });
  await context.addInitScript(()=>{
   const cache=window.localStorage;
   window.GM_getValue=(k,d)=>{const x=cache.getItem('gm:'+k);return x===null?d:JSON.parse(x);};
   window.GM_setValue=(k,v)=>cache.setItem('gm:'+k,JSON.stringify(v));
   window.GM_deleteValue=k=>cache.removeItem('gm:'+k);
   window.GM_listValues=()=>Object.keys(cache).filter(k=>k.startsWith('gm:')).map(k=>k.slice(3));
   window.GM_registerMenuCommand=()=>{};window.GM_addValueChangeListener=()=>1;window.GM_removeValueChangeListener=()=>{};
   window.GM_openInTab=()=>({close(){}});window.GM_setClipboard=()=>{};
   window.GM_xmlhttpRequest=o=>{let aborted=false;window.__gm({url:o.url}).then(r=>{if(!aborted)o.onload?.({status:r.status,responseText:r.text,response:r.text,responseHeaders:'',finalUrl:r.url});});return {abort(){aborted=true;}};};
  });
  const movies=[
   {movieId:'abc100',movieFanHao:'122726_001',from:'caribbeancom',title:'Caribbeancom fixture',cover:img+'original.jpg'},
   {movieId:'abc200',movieFanHao:'122726001',from:'pacopacomama',title:'Pacopacomama fixture',cover:img+'original.jpg'}
  ];
  await context.route('**/*',async route=>{
   const u=route.request().url();
   if(route.request().resourceType()==='image'||/\.(jpg|png|webp)(\?|$)/.test(u))return route.fulfill({status:200,contentType:'image/png',body:image});
   if(route.request().resourceType()==='document')return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:response(u)});
   if(['fetch','xhr'].includes(route.request().resourceType())){requests.push(u);return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:response(u),headers:{'access-control-allow-origin':'*'}});}
   return route.abort();
  });
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  async function open(url){await page.goto(url,{waitUntil:'domcontentloaded'});await page.addScriptTag({content:code});}
  async function shown(row,src){await page.waitForFunction(({el,src})=>el.querySelector('img')?.getAttribute('src')===src, {el:await row.elementHandle(),src},{timeout:10000});}
  async function check(row,cover,collage,label){
   await row.locator('[data-jvs2017-mode="full"]').waitFor({state:'visible',timeout:12000});
   const slot=row.locator('[data-gxt229-native],[data-jvs2017-native]').first();
   await shown(slot,cover);
   await row.locator('[data-jvs2017-mode="full"]').click();await shown(slot,collage);
   await row.locator('[data-jvs2017-number="1"]').click();await shown(slot,cover);
   await row.locator('[data-jvs2017-number="4"]').click();await shown(slot,collage);
   await row.locator('[data-jvs2017-mode="single"]').click();await shown(slot,cover);
   if(label.includes('AVSOX plain')){
     const actions=await row.locator('[data-gxt-115-main]').evaluate(el=>[...el.querySelectorAll('button,a')].map(n=>[n.innerText,n.offsetWidth,n.offsetHeight,n.getBoundingClientRect().top]).filter(x=>x[2]===38));
     assert(actions.length===4&&new Set(actions.map(a=>a[3])).size===1,JSON.stringify(actions));
     const pic=slot.locator('img').first();
     await pic.scrollIntoViewIfNeeded();
     const top=(await pic.boundingBox()).y;
     await pic.click();
     const light=page.locator('#gxt-221-viewer img');
     await light.waitFor({state:'visible',timeout:3000});
     assert.equal(await light.getAttribute('src'),cover);
     await page.locator('[data-jvs2018-close]').click();
     assert(Math.abs((await pic.boundingBox()).y-top)<2);
     assert.equal(await slot.locator('[data-gxt-slot="1"]').getAttribute('aria-pressed'),'true');
     console.log('PASS AVSOX viewer visibility, source and close position');
   }
   console.log('PASS '+label);
  }
  async function openRow(id){
   const row=page.locator('#gxt-avsox-plain .gxt-avsox-row[data-id="'+id+'"]');
   await row.waitFor({timeout:10000});
   if(!(await row.evaluate(e=>e.classList.contains('gxt-open'))))await row.locator('.gxt-avsox-title').click();
   return row;
  }

  assert.match(code,/\/\/ @name\s+1337x & JAVDB 本地新种监控导航$/m);
  assert.match(code,/\/\/ @version\s+2\.0\.22\b/);
  await open(base+'/416-av-uncensored-cn.html');
  let row=await openRow(2);
  await check(row,img+'2-cover.jpg',img+entries[1].collage,'JVS uncensored list cover and collage');
  assert.equal(await row.locator('[data-source="jvsunc"]').first().getAttribute('data-region'),'jp');
  await row.locator('[data-gxt-avsox-save]').click();
  let stored=await page.evaluate(()=>({saved:Object.values(__jvsTest.loadCollection().items),recent:__jvsTest.loadCollection().recent}));
  assert.equal(stored.saved.length,1);assert.equal(stored.saved[0].sourceId,'jvsunc:2');
  assert(stored.recent.length>0);
  console.log('PASS JVS favorites and recent history');

  const helpers=await page.evaluate(async()=>{
   const t=__jvsTest,out={};
   for(const s of ['jvsunc','jvscen']){
    const state={...t.loadState(),scanSources:t.normalizeScanSources({jp:s})};
    const url=s==='jvsunc'?'https://javstore.net/2-fixture-pn.html':'https://javstore.net/4-fixture-pn.html';
    const item={source:s,url,title:s==='jvsunc'?'Caribbeancom 122726-001':'PRED-388',code:s==='jvsunc'?'122726-001':'PRED-388',region:'jp'};
    out[s]={choice:t.japanScanChoice(state),template:t.japanScanTemplate(state),home:t.japanScanHome(state),label:t.japanScanLabel(state),on:t.onScanSource('jp',state),
     source:t.sourceFromUrl(url),scope:t.searchScope(s),jump:t.rowSiteJumpHtml(s,url),order:t.gxt228Order(item,'magnet'),key:t.gxt228Key(item,'magnet'),
     rows:(await t.jvs2017Load(s,'',1)).map(r=>r.id),mixed:(await t.jvs2017Load(s,'mixed',1)).map(r=>r.id)};
   }
   out.html=t.japanScanSwitchHtml(t.loadState());
   out.words=t.cleanSourceKeywords({jvsunc:'one',jvscen:'two'},'base');
   out.matches=['START-693','START_693','START693'].map(c=>t.jvs2017Match({code:c,title:c},'START_693 title'));
   out.near=t.jvs2017Match({code:'START-693',title:'START-693'},'START-6930 title');
   return out;
  });
  for(const s of ['jvsunc','jvscen']){
   assert.equal(helpers[s].choice,s);assert.equal(helpers[s].source,s);assert.equal(helpers[s].scope,'jp');
   assert.equal(helpers[s].template,base+'/search?q={keyword}');assert(helpers[s].order.includes('btsow'));assert(helpers[s].key);
   assert(helpers[s].jump.includes(s));
  }
  assert.deepEqual(helpers.jvsunc.rows.map(String),['1','2','5','3','6']);
  assert.deepEqual(helpers.jvsunc.mixed.map(String),[],'2.0.19: a search keyword always filters unrelated series');
  assert.deepEqual(helpers.jvscen.rows.map(String),['4']);
  assert(helpers.html.includes('JVS无码')&&helpers.html.includes('JVS有码'));
  assert.deepEqual(helpers.words,{jvsunc:'one',jvscen:'two'});
  assert.deepEqual(helpers.matches,[true,true,true]);assert.equal(helpers.near,false);
  console.log('PASS source switching, scan filtering and Japanese region');

  await page.evaluate(()=>document.getElementById('gxt-dock')?.classList.remove('gxt-away'));
  await page.locator('#gxt-title-mode').click();
  assert.equal(await page.locator('#gxt-avsox-plain .gxt-open').count(),0);
  await page.locator('.gxt-avsox-pager').getByText('末页',{exact:true}).click();
  await page.waitForURL(/416-av-uncensored-page-2-cn\.html/);
  await page.waitForFunction(()=>document.querySelector('#gxt-avsox-plain .gxt-avsox-row')?.dataset.id==='5');
  console.log('PASS floating toggle and category pagination');

  await open(base+'/398-av-censored-cn.html');
  row=await openRow(4);await check(row,img+'4-cover.jpg',img+entries[3].collage,'JVS censored list');
  for(const [s,ids] of [['jvsunc',['1','2','3','5','6']],['jvscen',['4']]]){
   await open(base+'/search?q='+(s==='jvscen'?'PRED-388':'122726')+'&gxtjvs='+s);
   await page.locator('#gxt-avsox-plain .gxt-avsox-row').first().waitFor();
   const got=await page.locator('#gxt-avsox-plain .gxt-avsox-row').evaluateAll(rs=>rs.map(r=>r.dataset.id));
   assert(got.length&&got.every(id=>ids.includes(id)),'zone kept and keyword matched: '+got);
   await open(base+'/search?q=mixed&gxtjvs='+s);
   await page.waitForTimeout(800);
   assert.equal(await page.locator('#gxt-avsox-plain .gxt-avsox-row').count(),0,'2.0.19: keyword not in any title drops unrelated rows');
  }
  console.log('PASS direct mixed-search filtering');
  await open(link(entries[1]));
  await page.locator('#gxt-avsox-plain .gxt-avsox-row').waitFor();
  await check(page.locator('#gxt-avsox-plain .gxt-avsox-row'),img+'2-cover.jpg',img+entries[1].collage,'JVS detail');

  await open('https://avsox.shop/cn/search/122726_001');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount(m),movies);
  row=await openRow('abc100');
  await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX plain list preserves original cover');
  const none=await page.evaluate(async m=>__jvsTest.jvs2017Resolve({source:'avsox',region:'jp',url:'https://avsox.shop/cn/movies/'+m.movieId,code:m.movieFanHao,title:m.movieFanHao+' '+m.title}),movies[1]);
  assert(!none?.collage,'must not use another studio with the same date');
  const before=requests.filter(u=>u.includes('javstore.net')).length;
  await page.reload({waitUntil:'domcontentloaded'});await page.addScriptTag({content:code});
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount(m),movies);
  row=await openRow('abc100');await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX cached collage after reload');
  assert.equal(requests.slice(0).filter(u=>u.includes('javstore.net')).length,before,'persistent cache should prevent repeat requests');
  console.log('PASS AVSOX studio separation and persistent cache');

  await open('https://avsox.shop/cn');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.owned(m),movies);
  row=page.locator('#gxt-avsox-own .gxt-avsox-row').first();
  await row.locator('.gxt-avsox-title').click();
  await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX owned list');

  await open('https://avsox.shop/cn?native=1');
  await check(page.locator('a.movie-card'),img+'original.jpg',img+entries[1].collage,'AVSOX native card');
  assert.equal(new URL(page.url()).pathname,'/cn');

  await open('https://avsox.shop/cn/movies/abc100');
  await check(page.locator('section.movie-detail'),img+'original.jpg',img+entries[1].collage,'AVSOX detail');
  assert.deepEqual(errors,[]);
  console.log('PASS JVS 2017 mobile browser regression (simulated sites)');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
