/* 2.0.17-grok: real Chromium with a mobile viewport; all sites are local fixtures.
   This is a simulated environment, not a physical mobile device. */
const fs=require('node:fs'),assert=require('node:assert/strict'),zlib=require('node:zlib'),{chromium}=require('playwright');
let code=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const names=['japanScanSwitchHtml','loadState','normalizeScanSources','japanScanChoice','japanScanTemplate','japanScanLabel','japanScanHome','onScanSource','rowSiteJumpHtml','sourceFromUrl','cleanSourceKeywords','jvs2017Code','jvs2017Load','jvs2017Resolve','jvs2017Match','nativeIdentity','jvs2017Detail','samePreviewPage','gxt201PreviewIdentity','gxt228Order','gxt228Key','rememberAvsoxResources','avsoxRows','paintAvsoxPlainRows','ensureAvsoxPlainStyle','loadCollection','searchScope','fetchJapan','passJpCut'];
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
const image=png(320,240), original=png(960,640);
const base='https://javstore.net',img='https://img2.javstore.net/images/2026/12/27/';
const entries=[
 {id:1,title:'1Pondo 122726_001 Studio One',collage:'122726_001-1pon_s.jpg'},
 {id:2,title:'Caribbeancom 122726-001 Studio Two',collage:'122726-001-carib_s.jpg'},
 {id:3,title:'[Reducing Mosaic] PRED-388 Example Three',collage:'PRED-388_s.jpg'},
 {id:4,title:'[FHD] PRED-388 Example Four',collage:'PRED-388-cen_s.jpg'},
 {id:5,title:'10musume 122726-001 Example Five',collage:'122726-001-10mu_s.jpg'},
 {id:6,title:'破解无码 ABC-123 Example Six',collage:'ABC-123_s.jpg'},
 {id:7,title:'Caribbeancom 010125-001 Gentle River Evening Story',collage:'010125-001-carib_s.jpg'},
 {id:8,title:'1Pondo 010125-001 Unrelated Catalog Entry',collage:'010125-001-1pon_s.jpg'}
];
const link=e=>base+'/'+e.id+'-fixture-pn.html';
const doc=body=>'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fixture</title></head><body>'+body+'</body></html>';
let lateCollage=false;
function response(raw,detailFetch=false){
 const u=new URL(raw);
 if(u.hostname==='javstore.net'){
  const detail=u.pathname.match(/^\/(\d+)-fixture-pn\.html$/);
  if(detail){
   const e=entries.find(x=>x.id===Number(detail[1]));
   if(e?.id===7)return doc('<article><h1>'+e.title+'</h1><img src="'+img+'7-cover.jpg"><a href="'+img+e.collage+'">Screens</a><a href="'+img+'framea.jpg"><img src="'+img+'thumb/a.jpg"></a><a href="'+img+'frameb.jpg"><img src="'+img+'thumb/b.jpg"></a><div class="related"><img src="'+img+'unrelated.jpg"></div></article>');

   if(e)return doc('<article><h1>'+e.title+'</h1><img src="'+img+e.id+'-cover.jpg"><a href="'+img+e.collage+'">Screens</a>'+(e.id===2&&detailFetch?'<div class=sample-gallery><a href="'+img+'sample-2.jpg"><img src="'+img+'thumb/sample-2.jpg"></a><img data-original="'+img+'sample-2.jpg?width=100" src="'+img+'thumb/alias.jpg"><img src="'+img+'thumb/sample-3.jpg"><img data-full="'+img+'sample-4.jpg" src="'+img+'thumb/sample-4.jpg"></div>':'')+'</article>');
  }
  const visibleEntries=entries.filter(e=>e.id<7);
  let list=visibleEntries;
  if(u.pathname.includes('416-av-uncensored'))list=visibleEntries.filter(e=>e.id!==4);
  if(u.pathname.includes('398-av-censored'))list=visibleEntries.filter(e=>e.id===4||e.id===3&&false);
  if(u.pathname==='/search'){
   const q=(u.searchParams.get('q')||'').toLowerCase().replace(/[-_ ]/g,'');
   if(/^\d+$/.test(q))list=(q==='010125001'?entries:visibleEntries).filter(e=>e.title.toLowerCase().replace(/[-_ ]/g,'').includes(q));
  }
  const page=Number(u.searchParams.get('page')||(u.pathname.match(/-page-(\d+)-/)||[])[1]||1);
  if(page>1)list=[...list].reverse();
  const next=new URL(u);
  if(u.pathname==='/search')next.searchParams.set('page',String(page+1));
  else next.pathname=u.pathname.replace(/(?:-page-\d+)?-cn\.html$/,'-page-'+(page+1)+'-cn.html');
  return doc('<div class="flex-1 min-w-0"><div class="grid">'+list.map(e=>'<a href="'+link(e)+'"><img data-full="'+img+e.id+'-cover.jpg" src="'+img+e.id+'-cover.jpg"><h3>'+e.title+'</h3><p>27/12/2026</p></a>').join('')+'</div></div>'+(page===1?'<a href="'+next.href+'">2</a>':''));
 }
 if(u.hostname==='blogjav.net'){
  if(u.searchParams.get('s')==='XYZ 888')return doc('<article><h2 class="entry-title"><a href="/late-sheet/">XYZ-888 fixture</a></h2><img src="'+img+'late-cover.jpg"></article>');
  if(u.pathname==='/late-sheet/')return doc('<article><h1>XYZ-888 fixture</h1><div class="sample-gallery"><img data-full="'+img+'late-still.jpg"></div>'+(lateCollage?'<div class="contact-sheet"><img data-full="'+img+'late-sheet.jpg"></div>':'')+'</article>');
  if(u.pathname==='/fixture-blog-originals/')return doc('<article><h1>XYZ-777 fixture</h1><div class="contact-sheet"><a href="'+img+'blog-sheet.jpg"><img src="'+img+'thumb/blog-sheet.jpg"></a></div><div class="sample-gallery"><img data-full="'+img+'blog-still.jpg" src="'+img+'thumb/blog-still.jpg"></div></article>');
  if(u.searchParams.get('s')==='XYZ 777')return doc('<article><h2 class="entry-title"><a href="/fixture-blog-originals/">XYZ-777 fixture</a></h2></article>');
 }
 if(u.hostname==='avsox.shop'){
  if(/\/movies?\/abc700$/.test(u.pathname))return doc('<section class="movie-detail"><h1>XYZ-731 Native gallery</h1><img class="video-cover" src="'+img+'original.jpg"><div class="sample-gallery"><a href="'+img+'native-still1.jpg">Original 1</a><a href="'+img+'native-still2.jpg"><img src="'+img+'thumb/native2.jpg"></a></div></section>');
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
  const requests=[],errors=[],imageRequests=[];
  await context.exposeBinding('__gm',async(_,o)=>{
   requests.push(o.url);
   if(o.url.startsWith('https://javstore.net/search')&&new URL(o.url).searchParams.get('q')==='XYZ-777')return {status:503,url:o.url,text:'Unavailable'};
   if(o.url.includes('avsox.shop/javu/data/api/'))return {status:200,url:o.url,text:JSON.stringify({code:200,data:o.url.endsWith('/getMovie')?[...movies,noStills,noProvider,blogOnly,spare,blockedProvider,nativeGallery,unknownStudio].find(m=>m.movieId===JSON.parse(o.data||'["abc100"]')[0]):[]})};
   if(o.url.startsWith('https://blogjav.net/')&&new URL(o.url).searchParams.get('s')==='XYZ 998'){
    return {status:503,url:o.url,text:'Unavailable'};
   }
   return {status:200,url:o.url,text:response(o.url,true)};
  });
  await context.addInitScript(()=>{
   const cache=window.localStorage;
   window.GM_getValue=(k,d)=>{const x=cache.getItem('gm:'+k);return x===null?d:JSON.parse(x);};
   window.GM_setValue=(k,v)=>cache.setItem('gm:'+k,JSON.stringify(v));
   window.GM_deleteValue=k=>cache.removeItem('gm:'+k);
   window.GM_listValues=()=>Object.keys(cache).filter(k=>k.startsWith('gm:')).map(k=>k.slice(3));
   window.GM_registerMenuCommand=()=>{};window.GM_addValueChangeListener=()=>1;window.GM_removeValueChangeListener=()=>{};
   window.GM_openInTab=()=>({close(){}});window.GM_setClipboard=()=>{};
   window.GM_xmlhttpRequest=o=>{let aborted=false;window.__gm({url:o.url,data:o.data}).then(r=>{if(!aborted)o.onload?.({status:r.status,responseText:r.text,response:r.text,responseHeaders:'',finalUrl:r.url});});return {abort(){aborted=true;}};};
  });
  const movies=[
   {movieId:'abc100',movieFanHao:'122726_001',from:'caribbeancom',title:'Caribbeancom fixture',posterSmall:img+'thumb/poster.jpg',posterLarge:img+'original.jpg',sampleSmall:[img+'thumb/sample-1.jpg'],sampleLarge:[img+'sample-1.jpg']},
   {movieId:'abc200',movieFanHao:'122726001',from:'pacopacomama',title:'Pacopacomama fixture',cover:img+'original.jpg'}
  ];
  const noStills={...movies[0],movieId:'abc300',sampleLarge:[],sampleSmall:[img+'thumb/only.jpg']};
  const noProvider={...noStills,movieId:'abc400',movieFanHao:'XYZ-999',title:'XYZ-999 fixture'};
  const blogOnly={...noStills,movieId:'abc500',movieFanHao:'XYZ-777',title:'XYZ-777 fixture'};
  const nativeGallery={...noStills,movieId:'abc700',movieFanHao:'XYZ-731',title:'XYZ-731 Native gallery'};
  const unknownStudio={...noStills,movieId:'abc710',movieFanHao:'010125_001',title:'Gentle River Evening Story',from:''};
  const blockedProvider={...noStills,movieId:'abc650',movieFanHao:'XYZ-998',title:'XYZ-998 fixture'};
  const spare={...noStills,movieId:'abc600',movieFanHao:'XYZ-888',title:'XYZ-888 fixture',
    sampleLarge:[img+'spare-1.jpg',img+'spare-2.jpg',img+'spare-3.jpg']};
  await context.route('**/*',async route=>{
   const u=route.request().url();
   if(route.request().resourceType()==='image'||/\.(jpg|png|webp)(\?|$)/.test(u)){
    imageRequests.push(u);
    return route.fulfill({status:200,contentType:'image/png',body:u.endsWith('/original.jpg')||u.endsWith('/sample-1.jpg')||u.endsWith('/sample-2.jpg')?original:image});
   }
   if(route.request().resourceType()==='document')return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:response(u)});
   if(['fetch','xhr'].includes(route.request().resourceType())){requests.push(u);return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:response(u),headers:{'access-control-allow-origin':'*'}});}
   return route.abort();
  });
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  async function open(url){await page.goto(url,{waitUntil:'domcontentloaded'});await page.addScriptTag({content:code});}
  async function shown(row,src){await page.waitForFunction(({el,src})=>el.querySelector('img')?.getAttribute('src')===src, {el:await row.elementHandle(),src},{timeout:10000});}
  async function check(row,cover,collage,label){
   // Preserve the real click while centering the control away from the fixed back button.
   const click=async locator=>{
    await locator.waitFor({state:'visible'});
    await locator.evaluate(el=>el.scrollIntoView({block:'center'}));
    await locator.click({timeout:6000});
   };
   await row.locator('[data-jvs2017-mode="full"]').waitFor({state:'visible',timeout:12000});
   const slot=row.locator('[data-gxt229-native],[data-jvs2017-native]').first();
   await shown(slot,cover);
   await click(row.locator('[data-jvs2017-mode="full"]'));await shown(slot,collage);
   await click(row.locator('[data-jvs2017-number="1"]'));await shown(slot,cover);
   await click(row.locator('[data-jvs2017-number]').last());await shown(slot,collage);
   await click(row.locator('[data-jvs2017-mode="single"]'));await shown(slot,cover);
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
  assert.match(code,/\/\/ @version\s+2\.0\.49-grok\b/);
  assert.match(code,/^\/\/ @connect\s+blogjav\.net$/m);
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
  imageRequests.length=0;
  row=await openRow('abc100');
  const box=row.locator('[data-gxt229-native]');
  await shown(box,img+'original.jpg');
  assert.equal(await box.locator('img').first().evaluate(im=>im.naturalWidth),960);
  const num=n=>row.locator('[data-jvs2017-number="'+n+'"]');
  await num(4).waitFor();
  await page.waitForFunction(()=>!document.querySelector('#gxt-avsox-plain .gxt-open [data-jvs2017-number="3"]')?.disabled);
  assert(!imageRequests.some(u=>u.endsWith('/sample-1.jpg')||u.endsWith('/sample-2.jpg')),'AVSOX samples must load on demand');
  for(const [n,file] of [[2,'sample-1.jpg'],[3,'sample-2.jpg']]){
   await num(n).click();
   await shown(box,img+file);
  }
  await row.locator('[data-jvs2017-number]').last().click();
  await shown(box,img+entries[1].collage);
  await num(1).click();
  await shown(box,img+'original.jpg');
  assert(!imageRequests.some(u=>/\/thumb\/sample|sample-2\.jpg\?width=100/.test(u)));
  console.log('PASS AVSOX API original poster, provider sample, no thumb requests and fixed slot order');
  await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX plain list preserves original cover');
  const none=await page.evaluate(async m=>__jvsTest.jvs2017Resolve({source:'avsox',region:'jp',url:'https://avsox.shop/cn/movies/'+m.movieId,code:m.movieFanHao,title:m.movieFanHao+' '+m.title}),movies[1]);
  assert(!none?.collage,'must not use another studio with the same date');
  const before=requests.filter(u=>u.includes('javstore.net')||u.endsWith('/getMovie')).length;
  await page.reload({waitUntil:'domcontentloaded'});await page.addScriptTag({content:code});
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount(m),movies);
  row=await openRow('abc100');await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX cached collage after reload');
  assert.equal(requests.filter(u=>u.includes('javstore.net')||u.endsWith('/getMovie')).length,before,'persistent cache should prevent repeat requests');
  console.log('PASS AVSOX studio separation and persistent cache');

  await open('https://avsox.shop/cn');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.owned(m),movies);
  row=page.locator('#gxt-avsox-own .gxt-avsox-row').first();
  if(!await row.evaluate(el=>el.classList.contains('gxt-row-open')))await row.locator('.gxt-avsox-title').click();
  await check(row,img+'original.jpg',img+entries[1].collage,'AVSOX owned list');

  await open('https://avsox.shop/cn?native=1');
  await check(page.locator('a.movie-card'),img+'original.jpg',img+entries[1].collage,'AVSOX native card');
  assert.equal(new URL(page.url()).pathname,'/cn');

  await open('https://avsox.shop/cn/movies/abc100');
  const detailCard=page.locator('section.movie-detail');
  await shown(detailCard.locator('[data-gxt229-native]'),img+'original.jpg');
  assert.equal(await detailCard.locator('[data-supplement244]').count(),0);
  assert.equal(await detailCard.locator('[data-gxt-slot]').count(),1);
  await open('https://avsox.shop/cn?native=1');
  await check(page.locator('a.movie-card'),img+'original.jpg',img+entries[1].collage,'AVSOX list after original-only detail');
  await open('https://avsox.shop/cn/search/quality');
  await page.waitForTimeout(300);
  await page.evaluate(m=>{
   const k='gxt-jvs2019-collage',cache=GM_getValue(k,{});
   const code=__jvsTest.jvs2017Code(m[2].movieFanHao);
   cache['avsox-original223|'+code.key+'|caribbeancom']={at:Date.now(),collage:'',url:''};
   GM_setValue(k,cache);
   __jvsTest.mount(m);
  },[noStills,noProvider,blogOnly]);
  row=await openRow('abc300');
  const enriched=row.locator('[data-gxt229-native]');
  for(const [n,file] of [[2,'sample-2.jpg'],[3,'sample-4.jpg'],[4,entries[1].collage]]){
   await row.locator('[data-gxt-slot="'+n+'"]').click({timeout:6000});
   await shown(enriched,img+file);
   assert.equal(await enriched.locator('[data-gxt2027-note]').textContent(),'补图 · JAVStore');

  }
  await row.locator('.gxt-avsox-title').click();
  row=await openRow('abc400');
  await shown(row.locator('[data-gxt229-native]'),img+'original.jpg');
  await row.locator('[data-jvs2017-mode="full"][data-pic222="empty"]').waitFor({timeout:6000});
  assert.equal(await row.locator('[data-gxt-slot]').count(),1);
  assert.equal(await row.locator('[data-gxt-slot][data-pic222="empty"]').count(),0);
  assert.equal(await row.locator('[data-gxt2027-note]').textContent(),'未找到');
  assert(!imageRequests.some(u=>u===img+'thumb/only.jpg'));
  console.log('PASS AVSOX fills both missing originals from sheet provider, and leaves absent slots empty');
  await row.locator('.gxt-avsox-title').click();
  row=await openRow('abc500');
  for(const [n,file] of [[2,'blog-still.jpg'],[3,'blog-sheet.jpg']]){
   await row.locator('[data-gxt-slot="'+n+'"]').click({timeout:6000});
   await shown(row.locator('[data-gxt229-native]'),img+file);
  }
  assert.equal(await row.locator('[data-gxt-slot]').count(),3);
  assert.equal(await row.locator('[data-gxt2027-note]').textContent(),'补图 · Blogjav ｜ 搜索异常 · 3/4');
  console.log('PASS AVSOX recovers past stale misses and follows a thumbnail-free Blogjav result despite a JAVStore outage');
  async function openSpare(){
   await open('https://avsox.shop/cn/search/spare');
   await page.waitForTimeout(300);
   await page.evaluate(m=>__jvsTest.mount([m]),spare);
   const card=await openRow('abc600');
   await shown(card.locator('[data-gxt229-native]'),img+'original.jpg');
   return card;
  }
  row=await openSpare();
  let fourth=row.locator('[data-gxt-slot="4"]');
  await fourth.click({timeout:6000});
  await shown(row.locator('[data-gxt229-native]'),img+'spare-3.jpg');
  assert.equal(await row.locator('[data-gxt-slot]').last().getAttribute('data-gxt-fourth-type'),'sample');
  await row.getByText('校准预览图',{exact:true}).click();
  const label=page.locator('#gxt-221-modal label').filter({has:page.locator('img[src="'+img+'spare-3.jpg"]')});
  await label.locator('input').check();
  await page.locator('#gxt-221-modal').getByText('保存首图',{exact:false}).click();
  await page.locator('#gxt-221-modal').waitFor({state:'detached'});
  const savedLock=await page.evaluate(()=>{
   const key='gxt201-preview:avsox:abc600',data=GM_getValue(key,{});
   GM_setValue(key,{...data,preferred:'',fourth224:''});
   return data.fourth224;
  });
  assert.equal(savedLock,img+'spare-3.jpg');
  await page.waitForTimeout(450);
  async function ageMissingProvider(){
   await page.evaluate(()=>{
    const key='gxt-jvs2019-collage',cache=GM_getValue(key,{});
    for(const [k,v] of Object.entries(cache))if(k.includes('xyz888')||k.includes('xyz:888')||v.url?.includes('late-sheet'))v.at=1;
    GM_setValue(key,cache);
   });
  }
  await ageMissingProvider();
  lateCollage=true;
  row=await openSpare();
  fourth=row.locator('[data-gxt-slot]').last();
  await page.waitForFunction(()=>{const s=[...document.querySelectorAll('[data-id="abc600"] [data-gxt-slot]')];return s.length&&s[s.length-1].dataset.gxtFourthType==='full';});
  await fourth.click();
  await shown(row.locator('[data-gxt229-native]'),img+'late-sheet.jpg');
  await page.evaluate(url=>{
   const key='gxt201-preview:avsox:abc600',cache=GM_getValue(key,{});
   GM_setValue(key,{...cache,preferred:url,fourth224:url});
  },savedLock);
  await open('https://avsox.shop/cn/search/spare');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount([m]),spare);
  row=await openRow('abc600');
  await shown(row.locator('[data-gxt229-native]'),img+'spare-3.jpg');
  assert.equal(await row.locator('[data-gxt-slot]').last().getAttribute('data-gxt-fourth-type'),'sample');
  console.log('PASS slot 4 official reserve, late sheet replacement and calibrated slot lock');
  await open('https://avsox.shop/cn/search/blocked');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount([m]),blockedProvider);
  row=await openRow('abc650');
  await shown(row.locator('[data-gxt229-native]'),img+'original.jpg');
  await row.locator('[data-jvs2017-mode="full"][data-pic222="retry"]').waitFor({timeout:7000});
  assert.equal(await row.locator('[data-gxt-slot]').count(),1);
  assert.equal(await row.locator('[data-gxt2027-note]').textContent(),'搜索异常');
  const status47=row.locator('[data-gxt2027-note]');
  await status47.click();
  const trace47=row.locator('[data-gxt2029-trace]');
  assert.match(await trace47.innerText({timeout:2500}),/Blogjav 搜索 · HTTP 503/);
  await status47.click();
  assert.equal(await trace47.count(),0);
  await shown(row.locator('[data-gxt229-native]'),img+'original.jpg');
  console.log('PASS provider access error opens and closes HTTP trace without disturbing the original cover');
  const singular='https://avsox.shop/cn/movie/abc700';
  await open(singular);
  row=page.locator('section.movie-detail');
  const alias=await page.evaluate(url=>{
    const t=__jvsTest,plural=url.replace('/movie/','/movies/');
    return [t.nativeIdentity(url)?.id,t.gxt201PreviewIdentity({url}),t.samePreviewPage(url,plural)];
  },singular);
  assert.deepEqual(alias,['avsox:abc700','avsox:abc700',true]);
  for(const [n,file] of [[2,'native-still1.jpg'],[3,'native-still2.jpg']]){
   const button=row.locator('[data-gxt-slot="'+n+'"]');
   await button.evaluate(el=>el.scrollIntoView({block:'center'}));
   await button.click({timeout:7500});
   await shown(row.locator('[data-gxt229-native]'),img+file);
  }
  console.log('PASS singular AVSOX detail identity and underlying gallery originals despite API large cover');

  await open('https://avsox.shop/cn/search/unknown-studio');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount([m]),unknownStudio);
  row=await openRow('abc710');
  for(const [n,file] of [[2,'framea.jpg'],[3,'frameb.jpg'],[4,'010125-001-carib_s.jpg']]){
   await row.locator('[data-gxt-slot="'+n+'"]').click({timeout:7500});
   await shown(row.locator('[data-gxt229-native]'),img+file);
  }
  const mismatch=await page.evaluate(()=>__jvsTest.jvs2017Match({code:'010125_001',title:'010125_001'},'Caribbeancom 010125-001 Gentle River Evening Story'));
  assert.equal(mismatch,false,'a shared date code alone is insufficient');
  const thirdParty=()=>requests.filter(u=>u.includes('javstore.net')||u.includes('blogjav.net')).length;
  const prior=thirdParty();
  await page.waitForTimeout(450);
  await open('https://avsox.shop/cn/search/unknown-studio');
  await page.waitForTimeout(300);
  await page.evaluate(m=>__jvsTest.mount([m]),unknownStudio);
  row=await openRow('abc710');
  await row.locator('[data-gxt-slot="3"]').click({timeout:7500});
  await shown(row.locator('[data-gxt229-native]'),img+'frameb.jpg');
  assert.equal(thirdParty(),prior);
  console.log('PASS standalone JAVStore originals, missing studio disambiguation and cached reload');
  assert.deepEqual(errors,[]);
  console.log('PASS JVS 2017 mobile browser regression (simulated sites)');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
