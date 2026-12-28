// Run: node tests/diagnostics-209.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const s=fs.readFileSync(path.join(__dirname,'..','watch-monitor.user.js'),'utf8');
new Function(s);
const start=s.indexOf("      if(source==='btsow'){",s.indexOf("  async function gxt236SearchOnce("));
const end=s.indexOf("\n      page=await fetchHtml",start);
const hs=s.indexOf("  function gxt209MismatchCounts("),he=s.indexOf("  function gxt236Size(",hs);
const ss=s.indexOf("  function gxt235RequestStage("),se=s.indexOf("  const gxt236SourceCooldown",ss);
assert.ok([start,end,hs,he,ss,se].every(i=>i>=0));
const run=new Function("fetchHtml","avsoxPost","RequestError","gxt237MergeRows","gxt237QueryHit","sameScanPage",s.slice(ss,se)+"\nreturn async()=>{const source='btsow',query='test',url='https://example.test/search',signal=null;let page;"+s.slice(start,end)+"}");
class RE extends Error{constructor(m,u,c){super(m);this.code=c}}
const doc=t=>({body:{textContent:t},querySelectorAll:()=>[],querySelector:()=>null});
(async()=>{
let calls=0;
const lookup=(html,data)=>run(async()=>({doc:doc(html),url:"https://example.test/search"}),async()=>{calls++;return {status:200,ok:true,data}},RE,x=>x,()=>false,()=>true)();
const a=await lookup("generic page",{code:200,data:[]}),b=await lookup("no results",{code:200,data:[]}),c=await lookup("generic page",{code:200,data:[{}]});
assert.equal(a.length,0);assert.ok(a.partial);assert.match(a.diagnosticStage,/API 返回空列表/);
assert.equal(b.length,0);assert.equal(b.partial,undefined);
assert.equal(c.unparsedRows,1);assert.equal(c.diagnosticStage,undefined);assert.equal(calls,2);
const h=new Function("gxt239MatchEvidence",s.slice(hs,he)+"\nreturn {gxt209MismatchCounts,gxt209MismatchLines}")((i,r,k)=>r);
const grouped=h.gxt209MismatchCounts(null,[{ok:false,reason:"编号不一致"},{ok:false,reason:"编号不一致"},{ok:false,reason:"版本标记不一致"},{ok:true}],null);
assert.deepEqual(grouped,[{reason:"编号不一致",count:2},{reason:"版本标记不一致",count:1}]);
assert.equal(h.gxt209MismatchLines({mismatchReasons:grouped}).length,2);
console.log("PASS: empty API list, explicit empty page, malformed row count, rejection reason grouping; no extra calls.");
})().catch(e=>{console.error(e);process.exitCode=1;});
