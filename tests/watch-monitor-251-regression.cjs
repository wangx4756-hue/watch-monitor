/* Synthetic offline checks; no downloads or external requests. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j);};
let count=0;async function test(n,f){await f();count++;console.log('PASS '+n);}
(async()=>{
 await test('normalized snapshot cache compares full raw content and returns isolated clones',()=>{
  let calls=0;
  const ctx=vm.createContext({normalizeState:v=>{calls++;return v?{...v,normalized:true}:{items:{}};}});
  vm.runInContext(take('  let gxt251NormalizedMemo=','  function loadState()'),ctx);
  const f=vm.runInContext('gxt251NormalizedState',ctx);
  const original={localCommit:{id:'same',rev:1,at:1},items:{x:{seen:false}}};
  const first=f(original);first.items.x.seen=true;
  assert.equal(f(original).items.x.seen,false);assert.equal(calls,1);
  const second={...original,items:{x:{seen:true}}};assert.equal(f(second).items.x.seen,true);assert.equal(calls,2);
  f(null);f(original);assert.equal(calls,4);assert.equal(original.items.x.seen,false);
 });
 await test('exact snapshot memo is bounded and receipt checks remain mandatory',()=>{
  let calls=0;const ctx=vm.createContext({normalizeState:v=>{calls++;return v;}});
  vm.runInContext(take('  let gxt251NormalizedMemo=','  function loadState()'),ctx);
  const f=vm.runInContext('gxt251NormalizedState',ctx);const large={x:'x'.repeat(4000001)};f(large);f(large);assert.equal(calls,2);
  assert(take('  function loadState()','  function latestUpgradeBackup').includes('readStateSnapshot()'));
  assert(take('  function saveState(','  // Frequency affects').includes('current.blocked||compareCommits(known,draft)>0'));
 });
 await test('render-scoped entry stats reuse calculation without leaking into later mutations',()=>{
  let n=0;const ctx=vm.createContext({keyOf:e=>e.key,groupedUnreadRecords:(s,ids)=>{n++;return ids.filter(id=>s.items[id].isNew);}});
  vm.runInContext(take('  function entryStats(','  function listedIds('),ctx);
  const f=vm.runInContext('entryStats',ctx),s={keywordItems:{k:['a']},items:{a:{isNew:true}},counts:{}};
  f.renderMemo={state:s,values:new Map()};assert.equal(f(s,{key:'k'}).fresh,1);assert.equal(f(s,{key:'k'}).fresh,1);assert.equal(n,1);
  f.renderMemo=null;s.items.a.isNew=false;assert.equal(f(s,{key:'k'}).fresh,0);assert.equal(n,2);
 });
 await test('version grouping preserves choice and avoids file-size reads when resolution differs',()=>{
  let calls=0;const ctx=vm.createContext({displayMeta222:it=>({key:'one',resolution:it.res}),itemTime:it=>it.addedAt,gxt245Own:it=>{calls++;return {sizeBytes:it.size};},gxt236RowSize:it=>it.size});
  vm.runInContext(take('  function groupedUnreadRecords(','  function globalStats('),ctx);
  const f=vm.runInContext('groupedUnreadRecords',ctx),mk=(res,size,addedAt)=>({res,size,addedAt,source:'1337x',isNew:true});
  const st={items:{a:mk(720,9,1),b:mk(1080,1,2),c:mk(1080,2,3),d:mk(1080,1,4)}};
  const groups=f(st,['a','b','c','d']);assert.equal(groups[0].primaryId,'c');assert.equal(calls,3);
 });
 await test('deferred hydration cancels stale render and does not execute twice',()=>{
  const slots=new Map(),frames=new Map();let id=0;const ctx=vm.createContext({document:{hidden:false},root:{style:{display:'flex'}},gxt226SyncForce:false,console,setTimeout:f=>{slots.set(++id,f);return id;},clearTimeout:i=>slots.delete(i),requestAnimationFrame:f=>{frames.set(++id,f);return id;},cancelAnimationFrame:i=>frames.delete(i)});
  vm.runInContext(take('  let gxt251RenderEpoch=','  function render(){'),ctx);const f=vm.runInContext('gxt251QueueHydration',ctx);
  const events=[];f(()=>events.push('old'));const obsolete=[...slots.values(),...frames.values()];f(()=>events.push('new'));obsolete.forEach(q=>q());[...frames.values()].forEach(q=>q());[...slots.values()].forEach(q=>q());assert.deepEqual(events,['new']);
  ctx.document.hidden=true;f(()=>events.push('hidden'));[...slots.values()].forEach(q=>q());assert.equal(ctx.gxt226SyncForce,true);assert.deepEqual(events,['new']);
 });
 await test('selected keyword uses enabled shared sites, no saved-resource mutation or exact-title requirement',async()=>{
  const calls=[],results=[],details=[];const ctx=vm.createContext({URL,AbortController,console,scanning:false,foreignLease:()=>false,gxt228Region:x=>x.region,gxt243PersonNames:()=>[],gxt243BackgroundController:null,gxt242Foreground:0,toast:()=>{},document:{createElement:()=>({})},gxt230Dialog:(title,cancel)=>{const box={isConnected:true,append(){}};return{box,close(){box.isConnected=false;cancel?.();}};},gxt228Button:()=>{},gxt228Search:async(s,q)=>{calls.push([s,q]);return [{source:s,title:'Synthetic Collection 2026',url:'https://example.invalid/1'},{source:s,title:'Other example',url:'https://example.invalid/2'}];},gxt243Enrich:x=>x,gxt243HardConflict:()=>true,gxt228Match:()=>false,gxt238SameIdentity:()=>false,gxt228StrictMagnet:()=>'',gxt228Resource:async r=>{details.push(r);return '';},gxt238Candidate:(row,_,state,reason)=>({...row,state,reason}),referenceDestination:(l,q)=>l.url.replace('{keyword}',encodeURIComponent(q)),gxt238CandidateDialog:(item,result)=>results.push(result),gxt235RequestStage:()=>'',gxt228Key:()=>{throw Error('must not read stored selection');},gxt236Valid:()=>false});
  vm.runInContext(take('  async function lanes239(','  function gxt242HtmlSizes(')+take('  function gxt249SearchAdapter(','  async function gxt249StartCombined('),ctx);
  const run=vm.runInContext('gxt249CombinedDialog',ctx);await run({title:'Synthetic Collection',region:'en',gxt251TextSearch:true},'Synthetic Collection',[{name:'BTSOW',url:'https://btsow.garden/search/{keyword}'},{name:'Disabled',url:'https://knaben.org/search/{keyword}',combined:false}]);
  assert.equal(calls.length,1);assert.equal(results[0].candidateResults.length,1);assert.equal(results[0].candidateResults[0].state,'review');assert.equal(results[0].gxt251TextSearch,true);assert.equal(details.length,0);assert.equal(ctx.gxt242Foreground,0);
  const match=vm.runInContext('gxt251TextMatch',ctx);assert(match('Ｓｙｎｔｈｅｔｉｃ 123','Synthetic-123 title'));assert(!match('Synthetic 123','Synthetic 456'));
 });
 await test('selected-text entry is wired, independent actions bypass AVSOX row click, and partial read is gated',()=>{
  const select=take('  function gxt221OpenSelection(','  function gxt221ImageViewer(');
  assert(select.includes("if(kind==='all'){dismiss();void gxt251SelectionCombined"));
  assert(src.includes("toolbar.append(follow,search,combined)"));
  assert(src.indexOf("if(t.closest('[data-gxt250-actions]")<src.indexOf("const plainRow=t.closest('#gxt-avsox-plain"));
  assert(src.includes('patchRead&&compareCommits(localCommit(state),localCommit(fresh))===0'));assert(src.includes('if(!patched)try{render();}'));
  assert(src.includes('gxt251UnreadRender.base===gxt251ReadBase(state)'));
 });
 await test('confirmed read locally changes only the intended row and retains title, image and action nodes',()=>{
  class E{
   constructor(tag='div'){this.tag=tag;this.dataset={};this.children=[];this.attrs={};this.className='';this.textContent='';this.hidden=false;}
   setAttribute(k,v){this.attrs[k]=v;}
   prepend(e){this.children.unshift(e);e.parent=this;}
   add(e){this.children.push(e);e.parent=this;return e;}
   remove(){if(this.parent)this.parent.children=this.parent.children.filter(q=>q!==this);this.parent=null;}
   querySelectorAll(q){let out=[];for(const c of this.children){if(q.startsWith('.')?c.className.split(' ').includes(q.slice(1)):q==='[data-unread-row]'?!!c.dataset.unreadRow:q==='[data-action="seen-item"]'?c.dataset.action==='seen-item':Object.hasOwn(c.attrs,q.slice(1,-1)))out.push(c);out.push(...c.querySelectorAll(q));}return out;}
   querySelector(q){return this.querySelectorAll(q)[0]||null;}
  }
  const root={style:{display:'flex'}},body=new E(),top=new E(),make=(parent,attr)=>{const e=parent.add(new E());e.setAttribute(attr,'1');return e;};
  const count=make(top,'data-gxt251-live-unread'),warning=make(body,'data-gxt251-read-warning'),pending=make(body,'data-gxt251-read-pending');
  const row=(id)=>{const r=body.add(new E('article'));r.dataset.unreadRow=id;r.dataset.readState='new';r.className='gxt-row-open';const title=r.add(new E());title.className='gxt-item-title';title.add(new E()).className='gxt-unread-flag';const meta=r.add(new E());make(meta,'data-gxt251-read-status');meta.className='gxt-item-meta';const img=r.add(new E('img'));const button=r.add(new E('button'));button.dataset.action='seen-item';button.dataset.seen='0';return {r,title,meta,img,button};};
  const a=row('a'),b=row('b'),view={type:'unread'},state={localCommit:{rev:1,at:1,id:'x'},updatedAt:1,items:{a:{isNew:true,seen:false},b:{isNew:true,seen:false}}};
  let nav=0;const ctx=vm.createContext({root,bodyEl:body,topEl:top,view,document:{createElement:t=>new E(t)},localCommit:s=>s?.localCommit||null,gxt226LedgerHint:null,gxt226SyncForce:false,gxt243RenderStats:s=>({unread:Object.values(s.items).filter(x=>x.isNew&&!x.seen).length}),stateStorageWarning:'',stateWriteIssue:'',gxt226ReadIssue:'',pendingReads:new Map(),renderNav:()=>nav++,gxt226RenderedSignature:'',gxt226StateSignature:s=>JSON.stringify(s.localCommit),state});
  vm.runInContext(take('  let gxt251UnreadRender=','  let gxt251RenderEpoch='),ctx);
  vm.runInContext('gxt251UnreadRender={view,base:gxt251ReadBase(state),rowCount:2}',ctx);
  const can=vm.runInContext('gxt251CanPatchRead',ctx),patch=vm.runInContext('gxt251PatchRead',ctx);assert(can(state));
  const changed={...state,localCommit:{rev:2,at:2,id:'y'},items:{a:{isNew:false,seen:true},b:state.items.b}};
  assert(patch(changed,new Set(['a'])));assert.equal(a.r.dataset.readState,'read');assert.equal(a.button.dataset.seen,'1');assert.equal(a.title.querySelector('.gxt-unread-flag'),null);assert.equal(a.meta.querySelector('[data-gxt251-read-status]').textContent,'✓ 已读');
  assert.equal(a.r.children[2],a.img);assert.equal(a.r.children[3],a.button);assert.equal(a.r.className,'gxt-row-open');assert.equal(b.r.dataset.readState,'new');assert.equal(body.querySelectorAll('[data-unread-row]')[1],b.r);assert(count.textContent.includes('1 条'));assert(warning.hidden&&pending.hidden);assert.equal(nav,1);assert(can(changed));assert(!can(state));
  ctx.gxt226SyncForce=true;assert(!can(changed));assert(!patch(changed,new Set(['b'])));
 });
 await test('closing and replacing combined-search overlay invokes cancellation exactly once',()=>{
  let old=null,aborted=0;class E{constructor(){this.isConnected=false;this.children=[];this.style={};}append(e){this.children.push(e);}remove(){this.isConnected=false;if(old===this)old=null;}}
  const ctx=vm.createContext({document:{getElementById:()=>old,createElement:()=>new E()},gxt228Button:()=>{},gxt223TopLayer:e=>{old=e;e.isConnected=true;},gxt230ArmBack:()=>{}});
  vm.runInContext(take('  function gxt230Dialog(','  function gxt242EvidencePatterns('),ctx);
  const dialog=vm.runInContext('gxt230Dialog',ctx),a=dialog('first',()=>aborted++);const b=dialog('second',()=>aborted++);assert.equal(aborted,1);a.close();assert.equal(aborted,1);b.close();b.close();assert.equal(aborted,2);
 });
 await test('external selection pages register browser-back handler and quality changes invalidate summary cache',()=>{assert(take('  if(externalSelectionHosts.some','  injectFab();').includes("window.addEventListener('popstate',()=>{gxt230HandleBack();});"));assert(take('  function gxt243RenderStats','  let gxt251UnreadRender').includes('gxt245RecordSupplement.revision||0'));});
 console.log('PASS '+count+' new 251 regressions');
})().catch(e=>{console.error(e);process.exitCode=1;});
