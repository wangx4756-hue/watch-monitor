/* 246: execute actual native list grouping/replacement/visibility code with synthetic DOM.
   The companion Chromium regression additionally checks computed CSS when browser installed. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
const store=new Map(),u='https://1337x.to/search/demo/1/',gm=(k,v)=>store.get(k)??v;
let rows=[],walks=0;const location=new URL(u),document={querySelectorAll:q=>q==='table.table-list tbody tr'?rows:[],createElement:()=>new El()};
class El{
 constructor(text=''){this.textContent=text;this.dataset={};this.attrs=new Map();this.values=new Map();this.classList={values:new Set(),contains:k=>this.classList.values.has(k),add:k=>this.classList.values.add(k)};this.style={setProperty:(k,v,p='')=>this.values.set(k,[v,p]),getPropertyValue:k=>this.values.get(k)?.[0]||'',getPropertyPriority:k=>this.values.get(k)?.[1]||'',removeProperty:k=>this.values.delete(k)};}
 setAttribute(k,v){this.attrs.set(k,String(v))}getAttribute(k){return this.attrs.get(k)??null}hasAttribute(k){return this.attrs.has(k)}removeAttribute(k){this.attrs.delete(k)}remove(){}insertAdjacentElement(){}
}
function row(id,title,size='1 GB'){
 const tr=new El(),a=new El(title),cell=new El(),sz=new El(size),date=new El('Dec. 25th'),seeds=new El('5');
 a.setAttribute('href','/torrent/'+id+'/fixture/');a.closest=()=>cell;
 tr.querySelector=(q)=>q.includes('a:')||q.includes('a[')||q.includes('gxt-readable-title')?a:q==='td.name'?cell:q==='td.size'?sz:q==='td.coll-date'?date:q==='td.seeds'?seeds:null;
 tr.querySelectorAll=()=>[];tr.nextElementSibling=null;tr.a=a;tr.sz=sz;return tr;
}
const ctx=vm.createContext({URL,Date,document,location,console,GM_getValue:gm,GM_setValue:(k,v)=>store.set(k,v),gxt236RowSize:r=>r.sizeBytes||Number.parseFloat(r.size||0)*(/GB/i.test(r.size||'')?1e9:1e6),gxt228Key:()=>'',GXT236_PREFIX:'gxt236-resource:',gxt236Valid:r=>r?.status==='ready',gxt241Rejected:()=>false,loadState:()=>({items:{}}),previewUploader:()=>'',previewSession:null,nativeRows:new WeakMap(),listRowInfo:new WeakMap(),initNativeListBatches:()=>{},gxt245StartWalk:()=>walks++});
vm.runInContext(take('  function gxt244EnTitle','  function qualityTitleKey')+take('  function resolutionValues','  function filmCodeKey')+take('  function previewDetail','  // One row per result')+take('  function isOwnPreviewRow','  function dedupePreviewRows')+take('  const gxt245OriginalRows','  function gxt245StartWalk'),ctx);
const run=(fn,...a)=>{ctx.args=a;return vm.runInContext(fn+'(...args)',ctx)};
const t=(day,name,q='')=>'DemoSeries 26 12 '+day+' '+name+' '+q+' MP4-WRB [XC]';
const shown=()=>rows.filter(r=>r.style.getPropertyValue('display')!=='none');
const actual=r=>r.a.getAttribute('data-gxt-href')||r.a.getAttribute('href');
const paint=()=>{vm.runInContext('gxt245LastPaint=0;gxt245PaintNative()',ctx)};
let total=0;function test(n,f){f();console.log('PASS',n);total++}
test('same page actual hidden style, exact version winner, distinct parts, unknown and only low retained',()=>{
 rows=[row(101,t('19','Alice Example Adventure','480p'),'500 MB'),row(102,t('19','Alice Example Adventure','2160p'),'3 GB'),row(103,t('19','Alice Example Adventure','1080p'),'2 GB'),row(104,t('19','Alice Example Adventure','2160p'),'4 GB'),row(105,t('19','Alice Example Adventure'),'8 GB'),row(106,t('21','Bob Example Museum 2','2160p')),row(107,t('21','Bob Example Museum 2','1080p')),row(108,t('22','Unique Unlabeled Story')),row(109,t('23','Two Unknown Versions'),'1 GB'),row(110,t('23','Two Unknown Versions'),'2 GB'),row(111,t('24','Only Low Version','480p')),row(112,t('19','Alice Example Adventure Part 2','1080p')),row(115,'Undated Distinct Story'),row(115,'Undated Distinct Story')];
 paint();
 assert.equal(shown().length,7);
 assert(actual(shown()[0]).includes('/104/'));assert(shown()[0].a.textContent.includes('2160p'));
 assert(actual(shown().find(r=>r.a.textContent.includes('Two Unknown'))).includes('/110/'));
 assert(shown().some(r=>r.a.textContent.includes('Unique Unlabeled')));
 assert(shown().some(r=>r.a.textContent.includes('Only Low Version')));
 assert(shown().some(r=>r.a.textContent.includes('Part 2')));
 for(const r of rows.filter(r=>!shown().includes(r))){assert.equal(r.getAttribute('data-gxt-res-hidden'),'1');assert.equal(r.style.getPropertyPriority('display'),'important');}
 paint();assert.equal(shown().length,7);
});
test('visibility wins mobile force-display and previous inline display is restored',()=>{
 const r=new El();r.style.setProperty('display','block','important');r.className='gxt-preview-row';
 run('gxt246SetHidden',r,true);assert.equal(r.style.getPropertyValue('display'),'none');assert.equal(r.style.getPropertyPriority('display'),'important');
 run('gxt246SetHidden',r,true);run('gxt246SetHidden',r,false);assert.equal(r.style.getPropertyValue('display'),'block');assert.equal(r.style.getPropertyPriority('display'),'important');
 assert(!r.hasAttribute('data-gxt-res-hidden'));
 assert(src.includes('html.gxt-list-mode body table.table-list tbody tr[data-gxt-res-hidden="1"][data-gxt-res-hidden="1"]'));
});
test('replacement deferral keeps actual high row rather than hiding it',()=>{
 rows=[row(301,t('20','Pending Preview Story','480p'),'400 MB'),row(302,t('20','Pending Preview Story','2160p'),'4 GB')];ctx.previewSession={running:true};paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/302/'));ctx.previewSession=null;paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/302/'));
});
test('cross-page high result upgrades earliest visible row and later copy is hidden; unique unknown survives',()=>{
 rows=[row(401,t('27','Later Page Winner','480p'),'400 MB')];paint();
 const high={source:'1337x',region:'en',id:'402',url:'https://1337x.to/torrent/402/fixture/',title:t('27','Later Page Winner','2160p'),size:'5 GB'};
 run('gxt245IndexScanPage','https://1337x.to/search/demo/2/',[high],true,'');paint();assert(actual(rows[0]).includes('/402/'));assert(rows[0].a.textContent.includes('2160p'));
 ctx.location=new URL('https://1337x.to/search/demo/2/');rows=[row(402,high.title,'5 GB'),row(403,t('28','Second Page Unique'))];paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/403/'));
});
test('isolated later page does not hide unique-to-view work using incomplete earlier scope',()=>{
 const rec={source:'1337x',region:'en',url:'https://1337x.to/torrent/501/fixture/',title:t('27','Later Page Winner','2160p')};
 const id=run('gxt245WorkId',rec),p=run('gxt245PagePlan',{2:[id]},3,[rec]);assert.equal(p[0].hidden,false);
});
test('adjacent pages with identical work but different release IDs are not a repeated response',()=>{
 const p1='https://1337x.to/search/repeat/1/',p2='https://1337x.to/search/repeat/2/',a={source:'1337x',region:'en',id:'601',url:'https://1337x.to/torrent/601/fixture/',title:t('29','Same Work Different Release','480p')},b={...a,id:'602',url:'https://1337x.to/torrent/602/fixture/',title:t('29','Same Work Different Release','2160p')};
 run('gxt245IndexScanPage',p1,[a],true,p2);run('gxt245IndexScanPage',p2,[b],true,'');
 const state=run('gxt245ReadPages',run('gxt245PageIdentity',p1).scope);
 assert.equal(state.pages[1][0],state.pages[2][0]);assert.notEqual(state.releaseIds[1][0],state.releaseIds[2][0]);
 assert(src.includes('same=before.releaseIds?.[current.page-1]'));
});
if(src.includes('function gxt247WorkTitle')){
 test('247 P2P, XXX, unfamiliar release groups, codecs, unlabeled and dates map to one work',()=>{
  const titles=['DemoSeries 26 11 22 Jane Doe Example Story XXX 720p MP4-P2P [XC]','DemoSeries 26 11 22 Jane Doe Example Story XXX 480p MP4-XXX [XC]','DemoSeries.2026.11.22.Jane.Doe.Example.Story.2160p.WEB-DL-UNKNOWNTAG','DemoSeries 26 11 22 Jane Doe Example Story XXX MP4-OtherGroup [XC]','DemoSeries 26 11 22 Jane Doe Example Story','DemoSeries 26 11 22 Jane Doe Example Story 4K MKV-ANOTHER99'];
  const id=x=>run('gxt247WorkTitle',x).id;assert.equal(new Set(titles.map(id)).size,1);assert.equal(id(titles[0]),id('DemoSeries 26 11 22 Jane Doe Example Story 2160 MP4-Unknown [XC]'));assert.equal(id(titles[0]),id('DemoSeries 26 11 22 Jane Doe Example Story [XC]'));
  assert.notEqual(id(titles[0]),id(titles[0].replace('Jane Doe','Different Person')));
  assert.notEqual(id(titles[0]),id(titles[0].replace('Example Story','Different Story')));
  assert.notEqual(id(titles[0]),id(titles[0].replace('26 11 22','26 11 23')));
  assert.notEqual(id(titles[0]),id(titles[0].replace('Example Story','Example Story Part 2')));
  assert.notEqual(id(titles[0]),id('DemoSeries 26 11 22 Jane Doe Example Story 1080p [Part2]'));
  assert.equal(id('DemoSeries 26 11 22 Jane Doe Example Story 1080p [Part2]'),id('DemoSeries 26 11 22 Jane Doe Example Story Part 2 2160p MP4-P2P'));
  ctx.location=new URL('https://1337x.to/search/aliases/1/');rows=titles.map((t,i)=>row(700+i,t,(i+1)+' GB'));
  paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/705/'));assert.equal(rows.filter(r=>r.style.getPropertyPriority('display')==='important'&&r.style.getPropertyValue('display')==='none').length,5);
 });
 test('247 legacy high native and page positions migrate without network or deleting original',()=>{
  const p1='https://1337x.to/search/migration/1/',p2='https://1337x.to/search/migration/2/',legacy={source:'1337x',region:'en',id:'810',url:'https://1337x.to/torrent/810/fixture/',title:'DemoSeries 26 12 05 Legacy Migration Example 2160p MP4-P2P [XC]',size:'5 GB'};
  const oldId=run('gxt244EnTitle',legacy.title).id,newId=run('gxt245WorkId',legacy);assert.notEqual(oldId,newId);
  store.set('gxt245-best:'+oldId,{native:legacy,supplements:[]});
  const scope=run('gxt245PageIdentity',p1).scope,old={done:true,count:2,head:'811',pages:{1:[oldId],2:[oldId]},releaseIds:{1:['811'],2:['810']},nextByPage:{1:p2,2:''}};
  store.set('gxt245-pages:'+scope,old);ctx.location=new URL(p1);
  rows=[row(811,legacy.title.replace('2160p MP4-P2P','480p MP4-XXX'),'500 MB')];
  const tasks=[];Object.assign(ctx,{root:null,scanning:false,foreignLease:()=>false,gxt242Foreground:0,detailFlight:new Map(),gxt242LastTouch:0,setTimeout:f=>{tasks.push(f);return tasks.length},clearTimeout(){}});
  paint();assert.equal(run('gxt245ReadPages',scope).legacyPages[2][0],oldId);
  for(let i=0;tasks.length&&i<10;i++)tasks.shift()();
  const state=run('gxt245ReadPages',scope);assert.equal(state.done,true);assert.deepEqual(Array.from(state.pages[2]),[newId]);assert.equal(Object.keys(state.legacyPages).length,0);assert(actual(shown()[0]).includes('/810/'));assert(store.has('gxt245-best:'+oldId));
 });
 test('247 honest status distinguishes cached, reading, paused, verification and historical coverage',()=>{
  const state={pages:{1:['a'],2:['b']},done:false};const txt=(s,p,h=3,n=1)=>run('gxt247StatusText',s,p,h,n);
  assert(txt(state,'reading').includes('索引中 2/10'));assert(txt(state,'paused').includes('暂停'));
  assert(txt(state,'verify').includes('需验证'));assert(txt(state,'failed').includes('未完成'));assert(txt({...state,done:true,count:10},'').includes('索引中 2/10'));
  assert(txt({...state,nextByPage:{2:''}},'complete').includes('已完成 2 页'));assert(txt(state,'migrating').includes('整理历史索引'));assert(txt(state,'',0,0).includes('仅本页'));
 });
}
async function test247Walk(){
 if(!src.includes('function gxt247WorkTitle'))return;
 const p1='https://1337x.to/search/walk/1/',p2='https://1337x.to/search/walk/2/',p3='https://1337x.to/search/walk/3/';
 const raw=(id,title,size)=>({source:'1337x',region:'en',id:String(id),url:'https://1337x.to/torrent/'+id+'/fixture/',title,size});
 const low=raw(910,'DemoSeries 26 12 06 Incremental Update Story 480p MP4-XXX [XC]','400 MB'),high=raw(911,low.title.replace('480p MP4-XXX','2160p MP4-P2P'),'5 GB'),other=raw(912,'DemoSeries 26 12 07 Another Different Story 720p MP4-P2P','900 MB');
 ctx.location=new URL(p1);rows=[row(910,low.title,low.size)];paint();
 run('gxt245IndexScanPage',p1,[low],true,p2);
 // The real walk, not a copy of its algorithm, with an offline network and timer.
 vm.runInContext(take('  function gxt245StartWalk','  function hideLowerResolutionDuplicates'),ctx);
 const tasks=[],requests=[];const table={before(bar){document.bar=bar}};
 document.querySelector=q=>q==='table.table-list'?table:null;document.getElementById=id=>document.bar?.id===id?document.bar:null;
 document.createElement=tag=>{const el=new El();el.tag=tag;el.children=[];el.append=c=>el.children.push(c);el.querySelector=q=>el.children.find(c=>c.tag===q)||null;return el};
 Object.assign(ctx,{AbortController,root:null,scanning:false,foreignLease:()=>false,gxt242Foreground:0,detailFlight:new Map(),gxt242LastTouch:0,gxt242Job:null,RequestError:Error,
  setTimeout:f=>{tasks.push(f);return tasks.length},clearTimeout(){},
  fetchHtml:async url=>{requests.push(url);assert.equal(url,p2);return {url,doc:{rows:[high],querySelectorAll:()=>[{getAttribute:()=>p3}]}}},parse1337:d=>d.rows});
 const scope=run('gxt245PageIdentity',p1).scope;
 run('gxt245StartWalk',run('gxt245PageIdentity',p1),run('gxt245ReadPages',scope));
 document.hidden=true;tasks.shift()();assert.equal(requests.length,0);assert(document.bar.querySelector('span').textContent.includes('暂停'));
 assert.equal(tasks.length,0,'hidden walk must not poll');
 document.hidden=false;vm.runInContext('gxt245Walk.wake()',ctx);tasks.shift()();await new Promise(setImmediate);
 assert.deepEqual(requests,[p2]);assert.equal(run('gxt245ReadPages',scope).done,false);assert(actual(shown()[0]).includes('/911/'));
 assert(document.bar.querySelector('span').textContent.includes('索引中 2/10'));
 // A monitoring scan indexed the next page while our walk waited: do not issue it again.
 run('gxt245IndexScanPage',p3,[other],true,'');tasks.shift()();await new Promise(setImmediate);
 assert.deepEqual(requests,[p2]);assert.equal(run('gxt245ReadPages',scope).done,true);
 assert(document.bar.querySelector('span').textContent.includes('已完成 3 页'));
 console.log('PASS 247 real background scheduler pauses, promotes on page two, skips indexed page three and updates DOM status');total++;
}
test('248 rolling window retains 1-10 and only needs pages 11-16 when on page 7',()=>{
 const pages={},nextByPage={};for(let n=1;n<=10;n++){pages[n]=['w'+n];nextByPage[n]='https://1337x.to/search/rolling/'+(n+1)+'/';}
 const state={pages,nextByPage,done:true,count:10};let w=run('gxt248Window',state,7);
 assert.equal(w.count,4);assert.equal(w.end,16);assert.equal(w.next,nextByPage[10]);assert.equal(w.done,false);
 for(let n=11;n<=16;n++){pages[n]=['w'+n];nextByPage[n]='https://1337x.to/search/rolling/'+(n+1)+'/';}
 w=run('gxt248Window',state,8);assert.equal(w.count,9);assert.equal(w.next,nextByPage[16]);assert.equal(w.end,17);
});
async function test248Rolling(){
 const base='https://1337x.to/search/rolling2/',url=n=>base+n+'/',raw=n=>({source:'1337x',region:'en',id:String(2000+n),url:'https://1337x.to/torrent/'+(2000+n)+'/fixture/',title:'DemoSeries 26 12 '+String(n).padStart(2,'0')+' Rolling Example '+n+' 2160p MP4-WRB',size:'3 GB'});
 const requests=[],tasks=[];ctx.location=new URL(url(7));rows=[row(2007,raw(7).title)];document.hidden=false;
 Object.assign(ctx,{setTimeout:f=>{tasks.push(f);return tasks.length},clearTimeout(){},fetchHtml:async u=>{requests.push(Number(u.split('/').at(-2)));let n=Number(u.split('/').at(-2));return {url:u,doc:{rows:[raw(n)],querySelectorAll:()=>[{getAttribute:()=>url(n+1)}]}}}});
 document.querySelectorAll=q=>q==='table.table-list tbody tr'?rows:q.includes('pagination')?[{getAttribute:()=>url(8)}]:[];
 for(let n=1;n<=10;n++)run('gxt245IndexScanPage',url(n),[raw(n)],true,url(n+1));
 paint();for(let i=0;i<25&&tasks.length;i++){tasks.shift()();await new Promise(setImmediate);}
 assert.deepEqual(requests,[11,12,13,14,15,16]);
 ctx.location=new URL(url(8));rows=[row(2008,raw(8).title)];document.querySelectorAll=q=>q==='table.table-list tbody tr'?rows:q.includes('pagination')?[{getAttribute:()=>url(9)}]:[];
 paint();for(let i=0;i<15&&tasks.length;i++){tasks.shift()();await new Promise(setImmediate);}
 assert.deepEqual(requests,[11,12,13,14,15,16,17]);console.log('PASS 248 actual rolling network scheduler reuses cached pages');total++;
}
test247Walk().then(test248Rolling).then(()=>console.log('PASS '+total+' dedupe DOM-integration scenarios')).catch(e=>{console.error(e);process.exitCode=1});

