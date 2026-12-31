/* Offline regression checks for watch-monitor scan logic (Node 18+).
 * Usage: node watch-monitor-scan-regression.cjs [path-to-userscript]
 * Loads selected pure scan helpers only, with dummy state and no network/storage/browser.
 */
const fs=require('fs'), vm=require('vm'), assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i+1);assert(i>=0&&j>i,'missing testable helper '+a);return source.slice(i,j);};
const time=Date.parse('2026-12-26T03:00:00Z'),previous=time-86400000;
class FixedDate extends Date{static now(){return time;}}
let requests=0;
const gxt244Store=new Map();
const context=vm.createContext({GM_getValue:(k,d)=>gxt244Store.get(k)??d,GM_setValue:(k,v)=>gxt244Store.set(k,v),gxt244TargetRecord:()=>({resolution:1080}),gxt244RememberTarget:()=>{},gxt236RowSize:r=>Number(r?.sizeBytes)||0,Date:FixedDate,Intl,URL,console,RequestError:class extends Error{}, stopScan:false, setProgress:()=>{},pauseScan:async()=>{},cancelled:()=>Error('STOP'),
 keyOf:e=>e.catId+'::'+e.name,scopeFor:e=>e.region,sourceKeyword:e=>e.keyword||e.name,
 isFc2:e=>/fc2/i.test(e.name),has:(o,k)=>Object.prototype.hasOwnProperty.call(o,k),
 listedIds:state=>[...new Set(state.watchlist.flatMap(e=>state.keywordItems[e.catId+'::'+e.name]||[]))].filter(id=>state.items[id]),
 itemTime:it=>Number(it.addedAt)||0,
 entrySourceId:s=>s.choice||'1337', scopeEntries:s=>s.watchlist,
 fetchHtml:async()=>{requests++;throw Error('No live calls in offline tests');}
});
const testSource=[
 take("  const beforeScan244=", "  const readTargets244="),
 take('  function selectedCoverageSource(state,e){','  function scanInfoHtml(state,e){'),
 take('  function datedTitleDay(title){','  // Conservative identity:'),
 take('  // Conservative identity:', '  function globalStats(state) {'),
 take('  const MAX_SCAN_PAGES=','  async function fetch1337(entry,state)'),
 take('  function fc2SourceKey(key,source){','  // JP search results may'),
 take('  function calendarDay(value){','  function pendingReviewIds(state){'),
 take('  function resolutionValues(title){','  function filmCodeKey(title){'),
 take('  function keepHighestResolution(rows){','  function hideLowerResolutionDuplicates(){'),
 take('  async function fetchListed(entry,state,source,loadPage){','  async function fetchBt4g(entry,state){')
].join('\n');
vm.runInContext(testSource,context,{timeout:2000});
const call=(name,...args)=>{context.__args=args;return vm.runInContext(name+'(...__args)',context,{timeout:2000})};
const entry={name:'Demo',catId:'en_series',region:'en'},k='en_series::Demo',sourceName='1337x',sk=k+'::'+sourceName;
const row=(id,title='Demo Project 2026-12-26 1080p',date='2026-12-26',source='1337x')=>({id:String(id),title,date,source,url:'https://example.invalid/item/'+id});
const record=(r,extra={})=>({...r,fullId:r.source+':'+r.id,region:entry.region,catId:entry.catId,keyword:entry.name,seen:false,isNew:false,addedAt:previous,...extra});
function base(){
 const a=record(row('a','Older project 2026-12-25 1080p','2026-12-25')), b=record(row('b','Other project 2026-12-24 1080p','2026-12-24'));
 return {watchlist:[entry],items:{[a.fullId]:a,[b.fullId]:b},keywordItems:{[k]:[a.fullId,b.fullId]},counts:{[k]:2},baselineKeys:{[k]:true},fc2SourceBaselines:{},jpScanSnapshots:{[sk]:{at:previous,ids:[a.fullId,b.fullId],queryKey:'query'}},scanInfo:{[k]:{source:sourceName,lastSuccess:previous}},jobs:{}};
}
let count=0;
function test(label,fn){try{fn();count++;console.log('PASS',label)}catch(e){console.error('FAIL',label);throw e}}
const arr=x=>Array.from(x);
const complete=(s,rows,query='query')=>{const tr=call('newCoverageTracker',s,entry,sourceName,query);tr.add(rows);return tr.finish()};
test('first baseline: no NEW',()=>{let s=base();s.jpScanSnapshots={};s.baselineKeys={};s.keywordItems[k]=[];s.items={};const f=complete(s,[row(1)]);assert(!f.coverage.gap);assert.equal(call('mergeResults',s,entry,f.results,true,sourceName,f.coverage).fresh,0);assert.equal(s.items['1337x:1'].monitorBaseline,true)});
test('ordinary historical connection and new record',()=>{const s=base(),f=complete(s,[row(1),row('a','Older project 2026-12-25 1080p','2026-12-25'),row('b','Other project 2026-12-24 1080p','2026-12-24')]);assert.equal(f.coverage.gap,false);assert.equal(f.coverage.overlap,2);const m=call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(m.fresh,1);assert.equal(s.items['1337x:1'].isNew,true)});
test('partial scan holds new result and preserves anchor and cutoff',()=>{const s=base(),f=complete(s,[row(1)]);assert.equal(f.coverage.gap,true);const m=call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(m.fresh,0);assert.equal(s.items['1337x:1'].monitorReview.kind,'review');assert.equal(s.jpScanSnapshots[sk].at,previous);assert.deepEqual(arr(s.jpScanSnapshots[sk].ids),['1337x:a','1337x:b']);assert.equal(call('newCoverageTracker',s,entry,sourceName,'query').limit,16)});
test('confirmed supplement promotes previously held discovery',()=>{const s=base();let f=complete(s,[row(1)]);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);f=complete(s,[row(1),row('a','Older project 2026-12-25 1080p','2026-12-25'),row('b','Other project 2026-12-24 1080p','2026-12-24')]);assert.equal(f.coverage.gap,false);const m=call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(m.fresh,1);assert(!s.items['1337x:1'].monitorReview);assert(s.items['1337x:1'].isNew);assert.equal(s.jpScanSnapshots[sk].at,time)});
test('should not call one pinned anchor a full scan',()=>{let s=base();const tr=call('newCoverageTracker',s,entry,sourceName,'query');assert(!tr.add([row('a'),row(1),row(2),row(3)]).stop);assert(tr.finish().coverage.gap)});
test('history reorder is incomplete, never advances verified cutoff',()=>{let s=base();const f=complete(s,[row('b'),row('a')]);assert(f.coverage.gap);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(s.jpScanSnapshots[sk].at,previous)});
test('parser omissions prevent complete status even with both anchors',()=>{const s=base(),rows=[row(1),row('a'),row('b')];rows.unparsedRows=1;const f=complete(s,rows);assert(f.coverage.gap);assert.equal(f.coverage.unparsedRows,1)});
test('explicit supplement has bigger budget; repeated gaps have capped budget',()=>{let s=base();s.jobs.en={mode:'coverage'};assert.equal(call('newCoverageTracker',s,entry,sourceName,'query').limit,16);s.jpScanSnapshots[sk].gapAttempts=99;assert.equal(call('newCoverageTracker',s,entry,sourceName,'query').limit,24)});
test('legacy gapIds are authoritative',()=>{let s=base();s.jpScanSnapshots[sk].ids=['1337x:partial'];s.jpScanSnapshots[sk].gapIds=['1337x:a','1337x:b'];assert.deepEqual(arr(call('sourceHistory',s,entry,sourceName,'query').target),['1337x:a','1337x:b']);assert(!complete(s,[row('a'),row('b')]).coverage.gap)});
test('changed query cannot silently mark unknown discoveries as NEW',()=>{let s=base();const f=complete(s,[row(1)],'changed');assert(f.coverage.queryChanged);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(s.items['1337x:1'].monitorReview.kind,'review');assert.equal(s.jpScanSnapshots[sk].queryKey,'changed')});
test('partial query change retains old query key and old checkpoint',()=>{let s=base(),rows=[row(1)];rows.unparsedRows=1;const f=complete(s,rows,'changed');assert(f.coverage.gap);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(s.jpScanSnapshots[sk].queryKey,'query');assert.equal(s.jpScanSnapshots[sk].at,previous);assert.deepEqual(arr(s.jpScanSnapshots[sk].ids),['1337x:a','1337x:b'])});
test('same day before verified historical anchor is NEW',()=>{let s=base();s.jpScanSnapshots[sk].at=time-3600000;const f=complete(s,[row(1),row('a','Previous project 2026-12-26 1080p','2026-12-26'),row('b','Other project 2026-12-25 1080p','2026-12-25')]);assert(!f.coverage.gap);assert.equal(call('mergeResults',s,entry,f.results,false,sourceName,f.coverage).fresh,1)});
test('same day after anchor needs review',()=>{let s=base();s.jpScanSnapshots[sk].at=time-3600000;const f=complete(s,[row('a','Previous project 2026-12-26 1080p','2026-12-26'),row(1),row('b','Other project 2026-12-25 1080p','2026-12-25')]);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(s.items['1337x:1'].monitorReview.kind,'review')});
test('244 old work with verified recent upload, already viewed and upgrade',()=>{
 for(const [viewed,res,fresh] of [[false,720,1],[true,720,0],[true,1080,1]]){
   const s=base(),r={...row(83,'Demo project 2023-01-01 '+res+'p'),seedPosted244:'2026-12-26'};
   gxt244Store.set('gxt-before-scan244',viewed?[['1337x:83',720]]:[]);
   const f=complete(s,[r,row('a'),row('b')]);
   const result=call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);
   assert.equal(result.fresh,fresh);assert.equal(s.items['1337x:83'].seen,!fresh);
 }
 gxt244Store.delete('gxt-before-scan244');
});
test('older contradictory title is review, not silently discarded',()=>{let s=base();const f=complete(s,[row(1,'Demo project 2024-01-01 1080p'),row('a'),row('b')]);call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(s.items['1337x:1'].monitorReview.kind,'review')});
test('explicit date with time is parsed, missing year not invented',()=>{assert.equal(call('monitorDay',"9:30am Dec. 26th '26"),'2026-12-26');assert.equal(call('monitorDay','Dec 26'),'')});
test('exact hash normalisation matches base32 and hexadecimal',()=>{assert.equal(call('scanExactHash',{url:'magnet:?xt=urn:btih:'+'A'.repeat(32)}),'0'.repeat(40));assert.equal(call('scanExactHash',{url:'magnet:?xt=urn:btih:'+'a'.repeat(40)}),'a'.repeat(40))});
test('239 480 to 720 to 1080 after read, archive and successful source lookup',()=>{
 const state=base(),old=context.gxt245Own;
 context.gxt245Own=()=>({res:1080,sizeBytes:2400000000});
 try{
   for(const q of [480,720,1080]){
     const it=record(row(q,'DemoSeries 26 12 20 Spring river trail '+q+'p'),{isNew:true,seen:false});
     state.items[it.fullId]=it;state.keywordItems[k].push(it.fullId);
     assert.equal(call('reconcileUnreadVersions',state,[it.fullId]).covered,0);
     assert(it.isNew);
     if(q>480)assert.equal(it.variantUpgradeResolution,q);
     it.seen=true;it.isNew=false;it.inLibrary=true;
   }
 }finally{context.gxt245Own=old;}
});
test('known same title/date variant suppresses lower resolution without setting seen',()=>{let s=base();const a=record(row('old','Demo Project 2026-12-26 2160p'),{seen:true}),b=record(row('new','Demo Project 2026-12-26 1080p'),{isNew:true,addedAt:time});s.items[a.fullId]=a;s.items[b.fullId]=b;s.keywordItems[k].push(a.fullId,b.fullId);assert.equal(call('reconcileUnreadVersions',s,[b.fullId]).covered,1);assert.equal(b.isNew,false);assert.equal(b.seen,false)});
test('higher resolution should remain NEW',()=>{let s=base();const a=record(row('old','Demo Project 2026-12-26 1080p'),{seen:true}),b=record(row('new','Demo Project 2026-12-26 2160p'),{isNew:true,addedAt:time});s.items[a.fullId]=a;s.items[b.fullId]=b;s.keywordItems[k].push(a.fullId,b.fullId);assert.equal(call('reconcileUnreadVersions',s,[b.fullId]).covered,0);assert(b.isNew)});
test('meaningful bracket text, edition and parts are not stripped',()=>{for(const [a,b] of [['Demo [Part A] 2026-12-26 1080p','Demo [Part B] 2026-12-26 2160p'],['Demo Project 2026-12-26 edition A 1080p','Demo Project 2026-12-26 edition B 2160p'],['Demo Project 2026-12-26 Part 1 1080p','Demo Project 2026-12-26 Part 2 2160p']])assert.notEqual(call('qualityTitleKey',{title:a}),call('qualityTitleKey',{title:b}))});
test('unknown identity and ambiguous resolution are not grouped by title',()=>{assert.equal(call('computeUnreadVersionMeta',{title:'Generic Project 1080p'}).key,'');assert.equal(call('computeUnreadVersionMeta',{title:'Demo Project 2026-12-26 1080p 2160p'}).key,'')});
test('only the passed fresh IDs can be changed',()=>{let s=base();const a=record(row('old','Demo Project 2026-12-26 2160p'),{seen:true}),b=record(row('new','Demo Project 2026-12-26 1080p'),{isNew:true,addedAt:time});s.items[a.fullId]=a;s.items[b.fullId]=b;s.keywordItems[k].push(a.fullId,b.fullId);call('reconcileUnreadVersions',s,[]);assert(b.isNew);b.monitorUserConfirmed=true;call('reconcileUnreadVersions',s,[b.fullId]);assert(b.isNew);assert(a.seen)});
test('222 display unifies dated, catalog and exact undated quality variants without deleting history',()=>{
 const variants=['480p','720p','1080p'].map((q,i)=>({title:['ABC-123','ABC_123','ABC123'][i]+' Test Story '+q,region:'jp',source:['javdb','avsox','sukebei'][i],fullId:'story:'+i,seen:i===0,isNew:i!==0}));
 const before=JSON.stringify(variants),best=call('keepHighestResolution',variants);
 assert.equal(best.length,1);assert.equal(best[0].fullId,'story:2');
 const state={items:Object.fromEntries(variants.map(x=>[x.fullId,x]))};
 const groups=call('groupedUnreadRecords',state,Object.keys(state.items));assert.equal(groups.length,1);assert.equal(groups[0].primaryId,'story:2');assert.equal(groups[0].ids.length,2);
 assert.equal(JSON.stringify(variants),before);
 const distinct=['Part 1','Part 2','Director Cut','Preview'].map(x=>({...variants[0],title:'ABC-123 Test Story '+x+' 720p'}));
 assert.equal(call('keepHighestResolution',[...variants,...distinct]).length,5);
 const plain=['480p','720p','1080p'].map((q,i)=>({source:'1337x',region:'en',url:'https://1337x.to/torrent/'+(301+i)+'/fixture/',title:'Unique River Example Story '+q+' x264'}));
 assert.deepEqual(arr(call('keepHighestResolution',plain)).map(r=>r.title),[plain[2].title]);
});
test('display retains distinct editions and selects highest known quality within a safe group',()=>{const rows=[row('1','Demo Project 2026-12-26 1080p'),row('2','Demo Project 2026-12-26 2160p'),row('3','Demo Project 2026-12-26 alternate 1080p')];assert.deepEqual(arr(call('keepHighestResolution',rows)).map(x=>x.id),['2','3'])});
test('source-specific history does not borrow a different source checkpoint',()=>{const s=base();assert.equal(call('hasScanSourceBaseline',s,entry,'bt4g'),false)});
test('empty filtered page retains incomplete status and counts rejected rows',()=>{const s=base();let rows=[];rows.filteredRows=12;rows.rawCount=12;const f=complete(s,rows);assert(f.coverage.gap);assert.equal(f.coverage.filteredRows,12)});
test('same ID in overlapping pages counted once',()=>{let s=base();const tr=call('newCoverageTracker',s,entry,sourceName,'query');tr.add([row(1),row('a')]);tr.add([row('a'),row('b')]);const f=tr.finish();assert.equal(f.coverage.duplicateRows,1);assert.equal(f.coverage.rows,3)});
test('switching sources preserves unresolved coverage on the old source',()=>{const s=base();s.jpScanSnapshots[sk].gap=true;s.scanInfo[k]={source:'bt4g',status:'same',coverage:{gap:false}};s.choice='bt4g';assert(!call('entryCoverageGap',s,entry));s.choice='1337';assert(call('entryCoverageGap',s,entry));assert.deepEqual(arr(call('coverageKeys',s,'en')),[k])});
test('exact prior file remains covered under changed labels',()=>{const s=base(),old=s.items['1337x:a'];old.magnet='magnet:?xt=urn:btih:'+'a'.repeat(40);old.seen=true;const r={...row(1),magnet:old.magnet};const f=complete(s,[r]);const m=call('mergeResults',s,entry,f.results,false,sourceName,f.coverage);assert.equal(m.fresh,0);assert.equal(s.items['1337x:1'].variantCoverageKind,'exact');assert(!s.items['1337x:1'].isNew);assert(old.seen)});
(async()=>{
 const s=base();let pages=0;
 const res=await call('fetchListed',entry,s,'bt4g',async()=>{pages++;return []});
 assert.equal(pages,1);assert.equal(requests,0);
 console.log('PASS bounded single-batch source; no network calls');
 count++;
 const pageUrl=n=>'https://example.invalid/sort-search/demo/time/desc/'+n+'/';
 const pageDoc=(rows,next)=>({rows,querySelectorAll:()=>next?[{getAttribute:()=>pageUrl(next)}]:[]});
 const makeState=()=>{const s=base();s.jpScanSnapshots[sk].queryKey=call('scanQueryKey',entry,sourceName,pageUrl(1));return s};
 let hits=[];
 context.fetchHtml=async url=>{const p=Number(url.match(/(\d+)\/$/)[1]);hits.push(p);return {url,doc:pageDoc(p===6?[row('a'),row('b')]:[row(p)],p+1)}};
 let f=await call('fetchScanPages',entry,makeState(),sourceName,pageUrl(1),doc=>doc.rows);
 assert.deepEqual(hits,[1,2,3,4,5,6]);assert(!f.coverage.gap);assert.equal(f.coverage.rows,7);
 console.log('PASS real pagination path reaches sixth page and verifies history');count++;
 hits=[];
 context.fetchHtml=async url=>{const p=Number(url.match(/(\d+)\/$/)[1]);hits.push(p);return {url,doc:pageDoc([row(1)],p+1)}};
 f=await call('fetchScanPages',entry,makeState(),sourceName,pageUrl(1),doc=>doc.rows);
 assert.deepEqual(hits,[1,2]);assert(f.coverage.gap);
 console.log('PASS repeated pages stop without false completion');count++;
 const unchanged=makeState(),before=JSON.stringify(unchanged);
 context.fetchHtml=async url=>{if(url===pageUrl(2))throw Error('mock network failure');return {url,doc:pageDoc([row(1)],2)}};
 await assert.rejects(call('fetchScanPages',entry,unchanged,sourceName,pageUrl(1),doc=>doc.rows),/mock network failure/);
 assert.equal(JSON.stringify(unchanged),before);
 console.log('PASS page failure does not write to historical checkpoint');count++;
 // Two unresolved attempts plus the same first-page IDs: routine scan is
 // deliberately partial and preserves old history; manual supplement still walks.
 const repeat=makeState();Object.assign(repeat.jpScanSnapshots[sk],{gap:true,gapAttempts:2,gapIds:['1337x:a','1337x:b'],partialHeadIds:['1337x:1']});
 hits=[];context.fetchHtml=async url=>{const p=Number(url.match(/(\d+)\/$/)[1]);hits.push(p);return {url,doc:pageDoc(p===2?[row('a'),row('b')]:[row(1)],p+1)}};
 f=await call('fetchScanPages',entry,repeat,sourceName,pageUrl(1),doc=>doc.rows);
 assert.deepEqual(hits,[1]);assert(f.coverage.gap);assert.match(f.coverage.reason,/历史覆盖缺口保留/);
 call('mergeResults',repeat,entry,f.results,false,sourceName,f.coverage);
 assert.equal(repeat.jpScanSnapshots[sk].at,previous);assert.deepEqual(arr(repeat.jpScanSnapshots[sk].gapIds),['1337x:a','1337x:b']);assert(repeat.items['1337x:a']);
 console.log('PASS unchanged routine head avoids redundant deep requests without advancing complete checkpoint');count++;
 repeat.jobs.en={mode:'coverage'};hits=[];
 f=await call('fetchScanPages',entry,repeat,sourceName,pageUrl(1),doc=>doc.rows);
 assert.deepEqual(hits,[1,2]);assert(!f.coverage.gap);
 console.log('PASS explicit coverage keeps working after routine deferral');count++;
 delete repeat.jobs.en;hits=[];context.fetchHtml=async url=>{const p=Number(url.match(/(\d+)\/$/)[1]);hits.push(p);return {url,doc:pageDoc(p===2?[row('a'),row('b')]:[row(2)],p+1)}};
 f=await call('fetchScanPages',entry,repeat,sourceName,pageUrl(1),doc=>doc.rows);
 assert.deepEqual(hits,[1,2]);assert(!f.coverage.gap);
 console.log('PASS changed routine head still scans through old anchors');count++;
 if(/@version\s+(?:1\.9\.(?:24[123456789]|250|251|252)|2\.0\.\d+)\b/.test(source)){
  const st=makeState();Object.assign(st.jpScanSnapshots[sk],{gap:true,gapAttempts:2,gapIds:['1337x:a','1337x:b'],partialHeadIds:['1337x:1','1337x:2','1337x:3'],gapDeepAt:time-1000});
  let tr=call('newCoverageTracker',st,entry,sourceName,st.jpScanSnapshots[sk].queryKey);
  assert(tr.add([row(4),row(1),row(2)]).deferred);let result=tr.finish();assert(result.coverage.gap&&result.coverage.deferred);
  call('mergeResults',st,entry,result.results,false,sourceName,result.coverage);
  assert.equal(st.jpScanSnapshots[sk].gapDeepAt,time-1000);assert.equal(st.jpScanSnapshots[sk].at,previous);assert.deepEqual(arr(st.jpScanSnapshots[sk].gapIds),['1337x:a','1337x:b']);
  assert(st.items['1337x:4'].monitorReview);console.log('PASS 241 changed prefix defers redundant historical walk but keeps review and original anchors');count++;
  st.jpScanSnapshots[sk].gapDeepAt=time-86400001;tr=call('newCoverageTracker',st,entry,sourceName,st.jpScanSnapshots[sk].queryKey);assert(tr.add([row(4),row(1),row(2)]).deferred);
  st.jpScanSnapshots[sk].gapDeepAt=time-1000;st.jobs.en={mode:'coverage'};tr=call('newCoverageTracker',st,entry,sourceName,st.jpScanSnapshots[sk].queryKey);assert(!tr.add([row(4),row(1),row(2)]).deferred);
  console.log('PASS 211 aged gap remains deferred until explicit deep check');count++;
  delete st.jobs.en;st.jpScanSnapshots[sk].queryKey=call('scanQueryKey',entry,sourceName);let reads=0;
  result=await call('fetchListed',entry,st,sourceName,async()=>{reads++;return [row(4),row(1),row(2)]});
  assert.equal(reads,1);assert(result.coverage.deferred);assert.match(result.coverage.reason,/历史覆盖缺口保留/);
  console.log('PASS 241 listed source reports deferred coverage accurately');count++;
 }
 await require('./stability211-helper.js')({context,call,makeState,pageDoc,pageUrl,row,k,sk,entry,previous,time,store:gxt244Store,baseline:process.env.MEASURE_BASE==='1'});
 console.log('PASS '+count+' offline regression scenarios');
})().catch(e=>{console.error(e);process.exitCode=1});

