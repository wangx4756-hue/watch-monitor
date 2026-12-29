/* Offline coverage of 248 changes; all sample titles are synthetic. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i);return src.slice(i,j)};
let pass=0;const test=(n,f)=>{f();pass++;console.log('PASS',n)};
const ctx=vm.createContext({Date,Map,Set,location:{href:'https://example.org/list/1'},view:{type:'detail'},document:{title:'Synthetic title',createElement:()=>({style:{},dataset:{},isConnected:true,append(){},addEventListener(n,fn){this.click=fn},remove(){this.isConnected=false}}),addEventListener(){}},setTimeout:()=>1,clearTimeout(){},gxt228Read:k=>k==='cached'?{}:null,gxt242Wake(){},gxt242Interaction(){},collectionText:(x,n)=>String(x||'').slice(0,n),validNavigationEntry:x=>x?.startsWith('https://')?x:'',leaseToken:()=> 'id',gxt228Identity:()=>({kind:'pair',query:'041422-001'})});
vm.runInContext('let gxt242Job=null,gxt242Timer=0,gxt242Listening=false,gxt243BackgroundController=null;const gxt242Jobs=new Map();'+take('  function gxt242PaintJob','  function gxt242Wake')+take('  function gxt242Attach(entries','  function gxt242AttachAvsox')+take('  function nativeBookmark','  function rememberNativeReturn')+take('  function catalogText211','  function gxt228Identity')+take('  function gxt243QueryTitle','  function gxt243Queries'),ctx);
const call=(fn,...a)=>{ctx.args=a;return vm.runInContext(fn+'(...args)',ctx)};
test('manual preprocessing only, cached row skipped, manual pause survives reattach',()=>{
 const anchor={parentElement:{insertBefore(){}}},e=[{key:'cached',eligible:true,cached:true},{key:'new',eligible:true,cached:false}];
 call('gxt242Attach',e,anchor);assert.equal(vm.runInContext('gxt242Job',ctx),null);vm.runInContext('gxt242Jobs.values().next().value.button.click({preventDefault(){},stopPropagation(){}})',ctx);assert(vm.runInContext('gxt242Job.running',ctx));assert.equal(vm.runInContext('gxt242Job.done.size',ctx),1);
 vm.runInContext('gxt242Job.button.click({preventDefault(){},stopPropagation(){}})',ctx);
 call('gxt242Attach',e,anchor);assert(!vm.runInContext('gxt242Job.running',ctx));assert(vm.runInContext('gxt242Job.manualPause',ctx));
 vm.runInContext('gxt242Job.button.click({preventDefault(){},stopPropagation(){}})',ctx);assert(vm.runInContext('gxt242Job.running',ctx));
});
test('unassociated native record is directly saved without adding fake watch entries',()=>{
 const archive={items:{}};const x=call('nativeBookmark',{title:'Synthetic title',page:{url:'https://example.org/detail/1',id:'src:1'},keys:[]},archive);
 assert(x);assert.equal(x.keys.length,0);assert.equal(x.url,'https://example.org/detail/1');assert.equal(x.sourceId,'src:1');
});
test('title extraction preserves meaningful text and uses natural phrase boundary',()=>{
 const title=call('gxt243QueryTitle',{title:'041422_001 短編 ～春の美しい山々を歩く旅～ 2026-12-07 1080P'});
 assert(!title.includes('041422'));assert(!title.includes('2026-12-07'));assert(!title.includes('1080P'));assert(title.includes('春の美しい山々を歩く旅'));
 const core=call('gxt243CoreTitle',title);assert(core.includes('春の美しい山々を歩く旅'));
});
test('explicit historical reset retains unverified history and confirmation guard',()=>{
 const segment=take("      if(action==='coverage-rebase')","      if(action==='stop-scan')");
 assert(segment.includes('if(!confirm('));assert(segment.includes('historicalGap'));assert(segment.includes('snap.ids=[...snap.partialHeadIds]'));assert(!segment.includes('delete state.items'));
});
test('all title styles use red resolution and no en-only strip',()=>{assert(src.includes(".gxt-title-res{color:var(--wm-res)!important"));assert(!take('function paintListTitles','  function openSharedRow').includes('strip1337TitleColors()'));});
console.log('PASS '+pass+' new 248 regressions');
