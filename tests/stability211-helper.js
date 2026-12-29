// Uses the production scan helpers loaded by watch-monitor-scan-regression.cjs.
module.exports=async({context,call,makeState,pageDoc,pageUrl,row,k,sk,entry,previous,time,store,baseline})=>{
 const assert=require('node:assert/strict');
 const reload=s=>JSON.parse(JSON.stringify(s)),fetch=s=>call('fetchScanPages',entry,s,'1337x',pageUrl(1),doc=>doc.rows);
 const merge=(s,f)=>call('mergeResults',s,entry,f.results,false,'1337x',f.coverage);
 let hits=[],state=makeState();
 const pages=fn=>{context.fetchHtml=async url=>{const i=Number(url.match(/(\d+)\/$/)[1]);hits.push(i);return {url,doc:fn(i)}}};
 const old=[row('a','Older project 2026-12-25 1080p','2026-12-25'),row('b','Other project 2026-12-24 1080p','2026-12-24')];
 context.gxt244TargetRecord=()=>null;
 pages(i=>pageDoc(i===1?old:[row(300+i)],i<4?i+1:0));
 for(let i=0;i<10;i++){
   const f=await fetch(state);assert.equal(merge(state,f).fresh,0);state=reload(state);
 }
 console.log('MEASURE 10 unchanged rounds, four-page series',hits.length,'GETs',hits.filter(i=>i>1).length,'quality GETs');
 if(!baseline)assert.equal(hits.length,13);
 hits=[];state=makeState();context.gxt244TargetRecord=()=>({resolution:1080});
 Object.assign(state.jpScanSnapshots[sk],{gap:true,gapAttempts:2,gapDeepAt:time-86400001,checkedAt:previous,gapIds:['1337x:a','1337x:b'],partialHeadIds:['1337x:1','1337x:2','1337x:3']});
 pages(i=>pageDoc(i===1?[row(1),row(2),row(3)]:[row(i+20)],i<5?i+1:0));
 for(let i=0;i<10;i++){const f=await fetch(state);merge(state,f);state=reload(state)}
 console.log('MEASURE 10 unchanged rounds, old gap',hits.length,'GETs');
 if(baseline)return;
 assert.equal(hits.length,10);
 for(let i=4,head=[1,2,3];i<=8;i++){
  head=[i,...head.slice(0,2)];pages(()=>pageDoc(head.map(n=>row(n,'Unique work '+n+' 1080p')),2));
  const f=await fetch(state);assert(f.coverage.deferred);merge(state,f);assert(state.items['1337x:'+i].isNew);state=reload(state);
 }
 assert.equal(hits.length,15);assert.equal(state.jpScanSnapshots[sk].at,previous);
 state=makeState();hits=[];pages(i=>pageDoc([row(i)],i+1));
 let f=await fetch(state);merge(state,f);assert(f.coverage.gap);
 state=reload(state);state.jobs.en={mode:'coverage'};hits=[];
 pages(i=>pageDoc(i===11?old:[row(i)],i+1));
 f=await fetch(state);assert.deepEqual(hits,[1,8,9,10,11]);assert(!f.coverage.gap);
 hits=[];pages(i=>pageDoc(i===3?old:[row(i===8?88:i)],i+1));
 f=await fetch(state);assert.deepEqual(hits,[1,8,2,3]);assert(!f.coverage.gap);
 state=makeState();hits=[];
 Object.assign(state.jpScanSnapshots[sk],{gap:true,checkedAt:previous,partialHeadIds:['1337x:1','1337x:2','1337x:3']});
 pages(i=>pageDoc((i===1?[9,8,1]:[2,3,4]).map(n=>row(n)),i+1));
 f=await fetch(state);assert.deepEqual(hits,[1,2]);assert(f.coverage.deferred);assert.equal(f.results.length,6);
 state=makeState();Object.assign(state.items['1337x:a'],{size:'3 GB',seeds:5,seen:true});
 pages(()=>pageDoc([{...old[0],size:'',seeds:null,date:''},old[1]],0));
 merge(state,await fetch(state));const a=state.items['1337x:a'];
 assert.equal(a.size,'3 GB');assert.equal(a.seeds,5);assert(a.seen);assert.equal(a.date,old[0].date);
 state=makeState();hits=[];pages(()=>pageDoc([],0));
 f=await fetch(state);merge(state,f);assert.equal(state.jpScanSnapshots[sk].at,previous);assert(state.items['1337x:a']);
 context.gxt244TargetRecord=()=>null;store.clear();hits=[];state=makeState();
 pages(i=>{if(i===2)throw Object.assign(Error('timeout'),{code:'TIMEOUT'});return pageDoc(old,2)});
 for(let n=0;n<5;n++)merge(state,await fetch(state));
 assert.equal(hits.filter(i=>i===2).length,1);
 store.clear();hits=[];let interrupted=true;
 pages(i=>{if(i===3&&interrupted)throw Object.assign(Error('stop'),{code:'STOP'});return pageDoc(i===1?old:[row(300+i)],i<4?i+1:0)});
 await assert.rejects(fetch(state),/stop/);interrupted=false;hits=[];
 const resumed=await fetch(reload(state));assert.deepEqual(hits,[1,3,4]);assert.equal(resumed.coverage.qualityPages,2);
 console.log('PASS persisted completion, aged gap, incremental adds, manual cursor, empty page, timeout and interruption');
 const shared=makeState();hits=[];
 require('node:vm').runInContext('scanPages221=new Map()',context);
 pages(()=>pageDoc([...old,row(10,'Shared project 720p'),row(11,'Shared project 1080p')],0));
 const f1=await fetch(shared),f2=await fetch(reload(shared));
 assert.deepEqual(hits,[1]);assert.equal(f1.results.length,4);assert.equal(f2.results.length,4);
 require('node:vm').runInContext('scanPages221=null',context);
 hits=[];state=makeState();
 pages(i=>pageDoc([row(i)],i+1));
 const gap=await fetch(state);merge(state,gap);state=reload(state);
 assert(state.jpScanSnapshots[sk].autoGapPending);
 hits=[];const auto=await fetch(state);assert(auto.coverage.automatic);
 assert.deepEqual(hits.slice(0,3),[1,8,9]);merge(state,auto);
 hits=[];assert((await fetch(reload(state))).coverage.deferred);assert.deepEqual(hits,[1]);
 assert(!state.jpScanSnapshots[sk].autoGapPending);
 state=makeState();pages(i=>pageDoc([row(44)],i+1));
 for(let n=0;n<3;n++){hits=[];merge(state,await fetch(state));state=reload(state);}
 assert.deepEqual(hits,[1]);assert(state.jpScanSnapshots[sk].gap);
 state.jobs.en={mode:'coverage'};hits=[];merge(state,await fetch(state));assert.deepEqual(hits,[1,2]);
 assert.equal(state.jpScanSnapshots[sk].gapStalls,2);
 console.log('PASS 221 shared multi-resolution list 2 reads -> 1 GET, one automatic continuation, stalls and manual override');
};
