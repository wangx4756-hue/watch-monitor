/* Offline 249 checks, synthetic titles and hashes only. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
let count=0;
const test=async(n,f)=>{await f();count++;console.log('PASS',n)};
const mag=h=>'magnet:?xt=urn:btih:'+h.repeat(40);
const hash=v=>String(v||'').match(/btih:([a-f0-9]{40})/i)?.[1].toLowerCase()||'';
const ctx=vm.createContext({URL,AbortController,Map,Set,Date,Math,console,
 gxt238Hash:hash,gxt236Valid:r=>!!r&&r.status==='ready'&&!!hash(r.value),
 gxt228Label:x=>x||'原站',gxt229ResolvedQuality:()=>1080,gxt237MagnetSize:()=>2e9,
 collectionText:(x,n)=>String(x||'').slice(0,n),validReferenceTemplate:x=>/^https:/.test(x||'')?x:'',
 sharedReferenceLinks:()=>[],gxt228Region:x=>x.region||'en',gxt243PersonNames:()=>[],gxt243Enrich:x=>x,
 gxt239MatchEvidence:()=>({ok:true}),gxt243HardConflict:()=>false,gxt228Match:()=>true,gxt238SameIdentity:()=>true,
 gxt228StrictMagnet:v=>hash(v)?v:'',gxt238Candidate:r=>({source:r.source,siteTitle:r.title,value:r.magnet||r.url}),
 gxt228Key:()=> 'fixture',gxt228Read:()=>null,scanning:false,foreignLease:()=>false,
 gxt242Foreground:0,gxt243BackgroundController:null,toast:()=>{},gxt235RequestStage:()=> 'failed',
 referenceDestination:(l,q)=>l.url.replace('{keyword}',encodeURIComponent(q)),
 document:{createElement:()=>({textContent:''})},
 gxt230Dialog:()=>{const box={isConnected:true,append(){}};return {box,close(){box.isConnected=false}}},
 gxt228Button:(box,label,fn)=>({label,fn}),gxt238CandidateDialog:(item,result)=>{ctx.dialogResult=result},
 gxt228Search:async(source,q)=>{ctx.calls.push([source,q]);return [{source,title:'Synthetic entry',url:mag('a')}]},
 gxt228Resource:async()=>'',calls:[],dialogResult:null,
 setTimeout:fn=>{ctx.timers.push(fn)},requestAnimationFrame:fn=>{ctx.frames.push(fn)},timers:[],frames:[]
});
vm.runInContext([
 take('  function gxt249GroupCandidates(','  function gxt238CandidateDialog('),
 take('  function gxt249ReportSummary(','  let gxt242Job='),
 take('  function normalizeSearchSites(','  function searchScope('),
 take('  async function lanes239(','  function gxt242HtmlSizes(')+take('  function gxt249SearchAdapter(','  async function gxt249StartCombined('),
 take('  const gxt249PendingPaint=','  function onRootClick(')
].join('\n'),ctx);
const call=(fn,...a)=>{ctx.args=a;return vm.runInContext(fn+'(...args)',ctx)};
(async()=>{
 await test('exact hash groups same resource but unknown and distinct versions remain separate',()=>{
  const rows=[{source:'a',value:mag('a')},{source:'b',value:mag('a')},{source:'c',value:mag('b')},{source:'a',url:'https://example.org/1'},{source:'b',url:'https://example.org/1'}];
  const out=call('gxt249GroupCandidates',rows);assert.equal(out.length,4);assert.equal(out[0].gxt249Alternatives.length,2);assert.equal(rows[0].gxt249Alternatives,undefined);
 });
 await test('actual usable native link cannot be labeled as failed fallback',()=>{
  assert.match(call('gxt249ReportSummary',{status:'uncertain'},mag('a'),'native'),/^native · 1080P · 2\.00 GB$/);
  assert.equal(call('gxt249ReportSummary',{status:'uncertain'},''),'匹配存疑');
  assert.equal(call('gxt249ReportSummary',{status:'ready',source:'btsow',value:mag('a'),res:2160,sizeBytes:5e9},''),'btsow · 2160P · 5.00 GB');
 });
 await test('old customized search list gets new defaults once; explicit new deletion remains deleted',()=>{
  const old={searchSites:{en:[{name:'Custom',url:'https://example.org/?q={keyword}',combined:false}]}};
  let rows=call('configuredSearchSites',{},old,'en');assert.deepEqual(Array.from(rows,r=>r.name),['Custom','Bitsearch','BTDig']);assert.equal(rows[0].combined,false);
  old.searchSites249={en:true};rows=call('configuredSearchSites',{},old,'en');assert.deepEqual(Array.from(rows,r=>r.name),['Custom']);
 });
 await test('one manual request queries every enabled recognized source, independent of first success; custom shown as manual, no automatic selection',async()=>{
  ctx.calls.length=0;
  const links=[{name:'BTSOW',url:'https://btsow.garden/search/{keyword}'},{name:'BT4G',url:'https://bt4gprx.com/?q={keyword}'},{name:'Bitsearch',url:'https://bitsearch.eu/?q={keyword}'},{name:'BTDig',url:'https://btdig.com/search?q={keyword}'},{name:'Knaben',url:'https://knaben.org/search/{keyword}',combined:false},{name:'Custom',url:'https://example.org/?q={keyword}'}];
  await call('gxt249CombinedDialog',{title:'Synthetic entry',region:'en'},'synthetic',links);
  assert.deepEqual(ctx.calls.map(x=>x[0]),['btsow','bt4g','bitsearch','btdig']);assert.equal(ctx.dialogResult.candidateResults.length,4);assert.equal(ctx.dialogResult.gxt249ManualSites.length,1);assert.equal(ctx.dialogResult.status,'none');assert.equal(ctx.gxt242Foreground,0);
 });
 await test('paint task executes once even after flush and delayed callbacks',()=>{
  let n=0;call('gxt249AfterPaint',()=>n++);assert.equal(n,0);call('gxt249DrainPaint');assert.equal(n,1);for(const f of ctx.frames)f();for(const f of ctx.timers)f();assert.equal(n,1);
 });
 await test('native save remains present and AVSOX control creation is not skipped with existing link',()=>{
  const av=take('  function avsoxPlainMagnet(','  function avsoxKickMagnet(');
  assert(av.includes('if(!magnetAlreadyPresent)'));assert(av.includes('gxt249SaveNative'));assert(!av.includes('button.remove()'));
  const en=take('  function placeEnSave(','  function placeList115(');assert(en.includes('gxt249SaveNative'));assert(!en.includes('button.remove()'));
 });
 await test('status details retained and combined search uses shared comparison, no auto mutation',()=>{
  const report=take('  function gxt228Report(','  function gxt249ReportSummary(');assert(report.includes('while(note.firstChild)panel.append(note.firstChild)'));assert(report.includes('aria-expanded'));assert(report.includes('候选版本'));
  const combined=take('  async function gxt249CombinedDialog(','  async function gxt249StartCombined(');assert(combined.includes('gxt238CandidateDialog'));assert(!/gxt228Save\(|gxt238Lock\(|GM_setValue\(/.test(combined));
 });
 console.log('PASS '+count+' new 249 regressions');
})().catch(e=>{console.error(e);process.exitCode=1});
