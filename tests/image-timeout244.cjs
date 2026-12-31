// Offline: injected clock counts actual configured waits, not real network latency.
const vm=require('node:vm'),assert=require('node:assert/strict');
const source=require('fs').readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const fn=source.slice(source.indexOf('  function loadDisplayedImage('),source.indexOf('\n  //',source.indexOf('  function loadDisplayedImage(')));
let elapsed=0,requests=[];
const ctx=vm.createContext({URL,Promise,location:{href:'https://1337x.to/'},previewSafeUrl:s=>s,fb2012ImagetwistDirectThumb:true,
 fb2014IsImagetwist:s=>s.includes('imagetwist'),imagetwistFullUrl:s=>s.replace('/th/','/i/'),imagetwistThumbUrl:s=>s.replace('/i/','/th/'),
 imageProxyUrl:()=>'',displayImageUrl:async()=>'',site241:u=>new URL(u).hostname,gxt2029SourceFail(){},record241(){},
 setTimeout:(fn,ms)=>setImmediate(()=>{elapsed+=ms;fn()}),clearTimeout:clearImmediate});
vm.runInContext(fn,ctx);
const img={set src(x){requests.push(x)},removeAttribute(){}};
ctx.loadDisplayedImage(img,'https://cdn.imagetwist.com/i/12/a.jpg').then(out=>{
 console.log('timeout-only fixture',requests.length,'thumbnail attempts, configured wait',elapsed,'ms');
 if(!process.argv[2]){assert.equal(requests.length,1);assert.equal(elapsed,8000);assert.equal(out.ok,false);}
});
