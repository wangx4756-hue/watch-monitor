/* 1.9.228 source supplement regressions. Synthetic data only; zero live requests. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
let time=Date.parse('2026-12-26T00:00:00Z'),writes=0;
class Clock extends Date{static now(){return time}}
const gm=new Map();
const is239=/@version\s+(?:1\.9\.(?:239|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is238=/@version\s+(?:1\.9\.(?:23[89]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is237=/@version\s+(?:1\.9\.(?:23[789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is236=/@version\s+(?:1\.9\.(?:23[6789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is235=/@version\s+(?:1\.9\.(?:23[56789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is233=/@version\s+(?:1\.9\.(?:23[3456789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is230=/@version\s+(?:1\.9\.(?:23[0123456789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src);
const is229=is230||/@version\s+1\.9\.229\b/.test(src);
class RequestError extends Error{constructor(message,url,code){super(message);this.url=url;this.code=code}}
const ctx=vm.createContext({URL,Date:Clock,console,RequestError,GM_getValue:(k,v)=>gm.get(k)??v,GM_setValue:(k,v)=>{gm.set(k,v);writes++},sourceFromUrl:u=>{try{const h=new URL(u).hostname;return h==='javdb.com'?'javdb':h==='sukebei.nyaa.si'?'sukebei':h==='avsox.shop'?'avsox':h==='bt4gprx.com'?'bt4g':''}catch{return ''}},resolutionValues:t=>new Set([...String(t).matchAll(/\b(480|720|1080|1440|2160|4320)p\b/g)].map(m=>Number(m[1]))),btsowPageUrl:q=>'https://example.invalid/search?q='+encodeURIComponent(q)});
if(src.includes('  // JVS2017_START'))vm.runInContext(take('  // JVS2017_START','  // JVS2017_END'),ctx);
vm.runInContext(take('  function partMarker(title)','  function duplicateTitleKey')+take('  function validMagnetUri(value){','  function downloadAvailability(')+(src.includes('function gxt244EnTitle')?take('  function gxt244EnTitle','  function qualityTitleKey'):'')+take('  // 1.9.228: a supplemental lookup','  function gxt228Visible(node){'),ctx);
const call=(n,...a)=>{ctx.args=a;return vm.runInContext(n+'(...args)',ctx)};
const item={source:'sukebei',region:'jp',url:'https://sukebei.nyaa.si/view/123',title:'ABC-123 Example title'};
const row=(source,title='ABC-123 Example title',id='1')=>({source,title,url:source==='javdb'?'https://javdb.com/v/'+id:source==='avsox'?'https://avsox.shop/cn/movies/'+id:'https://sukebei.nyaa.si/view/'+id});
let total=0;
async function test(name,fn){await fn();total++;console.log('PASS',name)}
const plain=x=>JSON.parse(JSON.stringify(x));
const lookup=(i,k,rows,resource,alive=()=>true,verifyImage=async()=>true)=>call('gxt228Lookup',is233&&k==='magnet'&&i.source==='sukebei'?{...i,source:'legacy'}:i,k,alive,()=>{},rows,async(...a)=>{const r=await resource(...a);return is229&&k==='preview'&&typeof r==='string'&&r?{value:r,imageType:'cover'}:r},verifyImage);
(async()=>{
await test('canonical code variants, not substring matches',()=>{assert(call('gxt228Match',item,row('javdb','ABC-123 Different translated title'),'preview'));assert(!call('gxt228Match',item,row('javdb','ABC-1234 Example title'),'preview'));assert(!call('gxt228Match',item,row('javdb','ABC-124 Example title'),'magnet'));assert(!call('gxt228Match',item,row('javdb','ABC-123 DEF-456 compilation'),'preview'))});
await test('number alone without publisher is not sufficient',()=>{const a={...item,title:'122626_100 Example title'};if(is229)assert.equal(call('gxt228Identity',a).kind,'pair');else assert.equal(call('gxt228Identity',a),null);assert(!call('gxt228Match',a,row('javdb','122626_100 Other title'),'preview'));assert(call('gxt228Match',{...a,title:'1pondo 122626_100 Example'},row('javdb','一本道 122626-100'),'preview'));assert(!call('gxt228Match',{...a,title:'1pondo 122626_100 Example'},row('javdb','caribbeancom 122626-100'),'preview'))});
await test('explicit part, preview sample and resolution mismatch rejected',()=>{assert(!call('gxt228Match',{...item,title:'ABC-123 Part 1'},row('javdb','ABC-123 Part 2'),'preview'));assert(!call('gxt228Match',item,row('javdb','ABC-123 trailer'),'magnet'));assert.equal(call('gxt228Match',{...item,title:'ABC-123 1080p'},row('javdb','ABC-123 720p'),'magnet'),is229);assert.equal(call('gxt228Match',{...item,title:'ABC-123 1080p'},row('javdb','ABC-123'),'magnet'),is229);assert(call('gxt228Match',{...item,title:'ABC-123 1080p'},row('javdb','ABC-123 720p'),'preview'))});
await test('multiple matched results remain ambiguous unless exact title isolates one',()=>{const amb=call('gxt228Choose',item,[row('javdb','ABC-123 variant A','1'),row('javdb','ABC-123 variant B','2')],'preview');assert(amb.ambiguous&&!amb.row);const unique=call('gxt228Choose',item,[row('javdb',item.title,'1'),row('javdb','ABC-123 variant B','2')],'preview');assert.equal(unique.row.url,'https://javdb.com/v/1')});
await test('western matching uses complete dated title rather than broad series or number',()=>{const x={region:'en',source:'1337x',title:'Example Series 26 11 10 Jane Doe Story 1080p'};assert(call('gxt228Match',x,{title:x.title.toLowerCase(),source:'bt4g'},'magnet'));assert(!call('gxt228Match',x,{title:'Example Series 26 11 10 Jane Doe Other 1080p',source:'bt4g'},'magnet'));assert.equal(call('gxt228Identity',{...x,title:'ABC-123 generic title'}),null)});
await test('three Japanese sources are independent and original source is not searched again',()=>{assert.deepEqual(plain(call('gxt228Order',item,'preview')),['javdb','avsox']);assert.deepEqual(plain(call('gxt228Order',{...item,source:'javdb'},'preview')),['avsox','sukebei']);assert(!call('gxt228Order',item,'magnet').includes('sukebei'));assert.deepEqual(plain(call('gxt228Order',{region:'en',source:'1337x'},'magnet')),(src.includes('function gxt244EnTitle')?['bt4g','btsow','knaben','bitsearch','btdig']:is233?[]:is230?['bt4g','btsow','knaben']:['bt4g','btsow']))});
await test('stop at first proven image and record actual source and matched record',async()=>{const seen=[];const r=await lookup(item,'preview',async s=>{seen.push(s);return [row(s)]},async r=>'https://example.invalid/image.jpg');assert.deepEqual(seen,['javdb']);assert.equal(r.status,'ready');assert.equal(r.source,'javdb');assert.equal(r.match,'编号一致');assert.equal(r.url,'https://javdb.com/v/1')});
await test('failed image load falls through to next source',async()=>{let n=0;const r=await lookup(item,'preview',async s=>[row(s)],async r=>'https://example.invalid/'+r.source+'.jpg',()=>true,async()=>++n===2);assert.equal(r.source,'avsox');assert.deepEqual(plain(r.attempts.map(a=>a.status)),['fail','ready'])});
await test('no reliable identity makes zero requests',async()=>{let n=0;const r=await lookup({...item,title:'A bare name'},'magnet',async()=>{n++;return[]},async()=>{n++;return''});assert.equal(n,0);assert.equal(r.status,'uncertain')});
await test('verification is not mistaken for no results after other sources return none',async()=>{const r=await lookup(item,'preview',async s=>{if(s==='javdb')throw Object.assign(Error('check'),{code:'VERIFY',url:'https://javdb.com/check'});return[]},async()=>{throw Error('must not request')});assert.equal(r.status,'verify');assert.equal(r.verifySource,'javdb');assert.deepEqual(plain(r.attempts.map(a=>a.status)),['verify','none'])});
await test('blocked first backup does not prevent later successful backup',async()=>{const r=await lookup(item,'preview',async s=>{if(s==='javdb')throw Object.assign(Error('check'),{code:'VERIFY',url:'https://javdb.com/check'});return[row(s)]},async()=> 'https://example.invalid/image.jpg');assert.equal(r.status,'ready');assert.equal(r.source,'avsox');assert.equal(r.attempts[0].status,'verify')});
await test('network errors never appear as definitive no match',async()=>{const r=await lookup(item,'preview',async s=>{if(s==='javdb')throw Error('network');return []},async()=> '');assert.equal(r.status,'fail')});
await test('original-site verification remains actionable; explicit retry first checks original',async()=>{const input={...item,primaryError:{code:'VERIFY',url:item.url}};const r=await lookup(input,'preview',async()=>[],async()=> '');assert.equal(r.status,'verify');assert.equal(r.verifySource,'sukebei');const calls=[];const ready=await lookup({...input,recheckPrimary:true},'preview',async()=>{throw Error('should stop')},async r=>{calls.push(r.source);return 'https://example.invalid/own.jpg'});assert.equal(ready.source,'sukebei');assert.deepEqual(calls,['sukebei']);});
await test('closed row cancels remaining requests and cannot write result',async()=>{let active=true,n=0;const r=await lookup(item,'preview',async()=>{n++;active=false;return[row('javdb')]},async()=>{n++;return'bad'},()=>active);assert.equal(r.status,'cancelled');assert.equal(n,1)});
await test('supplement cache is independent, bounded by TTL, and cancelled results not persisted',()=>{const key=call('gxt228Key',item,'preview'),before=writes;call('gxt228Save',key,{status:'cancelled'});assert.equal(writes,before);call('gxt228Save',key,{status:'ready',source:'javdb',value:'https://example.invalid/image.jpg'});assert.equal(call('gxt228Read',key).source,'javdb');assert.deepEqual([...gm.keys()],['gxt-supplement-v1']);time+=8*86400000;assert.equal(call('gxt228Read',key),null);assert.notEqual(key,call('gxt228Key',item,'magnet'))});
await test('visible/open gate, serial queue, verification return and source report wired',()=>{assert(src.includes('gxt228Opened(container,kind)&&'+(is229?'gxt229VisibleRow(container)':'gxt228Visible(note)')));assert(src.includes('task.run=gxt228Turn.then'));assert(src.includes("gxt228Button(note,'去验证'"));assert(src.includes(is238?'gxt228Report(note,result,kind,retry,review,openCandidates)':is230?'gxt228Report(note,result,kind,retry,review)':'gxt228Report(note,result,kind,retry)'));assert(src.includes('if(item.primaryError)'));assert(src.includes('data-gxt228-missing="1"'));});
await test('strict magnet hash checks reject malformed and competing info hashes',()=>{const a='magnet:?xt=urn:btih:'+'a'.repeat(40),b='magnet:?xt=urn:btih:abc';assert.equal(call('gxt228StrictMagnet',a),a);assert.equal(call('gxt228StrictMagnet',b),'');assert.equal(call('gxt228StrictMagnet',a+'&xt=urn:btih:'+'b'.repeat(40)),'')});
if(!is233)await test('invalid candidate magnet never accepted; next exact source succeeds',async()=>{const seen=[];const r=await lookup(item,'magnet',async s=>{seen.push(s);return[row(s)]},async r=>r.source==='javdb'?'magnet:?xt=urn:btih:abc':'magnet:?xt=urn:btih:'+'a'.repeat(40));assert.equal(r.status,'ready');assert.equal(r.source,'avsox');assert.deepEqual(seen,is230?['javdb','avsox','bt4g','btsow','knaben']:is229?['javdb','avsox','bt4g','btsow']:['javdb','avsox']);assert.equal(r.attempts[0].status,'uncertain')});
if(is229){
await test('publisher suffix and bare number require strong matching evidence',()=>{const a={...item,title:'[MP4/720p] 121526-001-CARIB Example Alpha Story'};assert.equal(call('gxt228Identity',a).query,'121526-001');assert(call('gxt228Match',a,row('javdb','121526-001 Example Alpha Story'),'preview'));assert(!call('gxt228Match',a,row('javdb','121526-001 Different Story'),'preview'));assert(!call('gxt228Match',a,row('javdb','121526-001 1pondo Example Alpha Story'),'preview'));});
await test('cover, contact sheet, sample, unknown stay distinct',()=>{assert.equal(call('gxt229ImageType','https://example.invalid/cover/a.jpg'),'cover');assert.equal(call('gxt229ImageType','https://example.invalid/contact-sheet.jpg'),'full');assert.equal(call('gxt229ImageType','https://example.invalid/random.jpg','screenshots'),'sample');assert.equal(call('gxt229ImageType','https://example.invalid/random.jpg'),'unknown');const list=[{src:'c',type:'sample'},{src:'a',type:'full'},{src:'b',type:'cover'}];assert.equal(call('gxt229ChooseMedia',list,'preview').src,'b');assert.equal(call('gxt229ChooseMedia',list,'full').src,'a');assert.equal(call('gxt229ChooseMedia',[list[2]],'full'),null)});
await test('cover from a later source wins over a sample',async()=>{const r=await lookup(item,'preview',async s=>[row(s)],async r=>({value:'https://example.invalid/'+r.source+'.jpg',imageType:r.source==='javdb'?'sample':'cover'}));assert.equal(r.source,'avsox');assert.equal(r.imageType,'cover')});
await test('full contact sheet from a later source wins over sample',async()=>{const r=await lookup(item,'full',async s=>[row(s)],async r=>({value:'https://example.invalid/'+r.source+'.jpg',imageType:r.source==='javdb'?'sample':'full'}));assert.equal(r.source,'avsox');assert.equal(r.imageType,'full')});
if(!is233)await test('highest verified resolution compared across all usable sources',async()=>{const res={javdb:720,avsox:1080,bt4g:2160,btsow:0};const seen=[];const r=await lookup(item,'magnet',async s=>{seen.push(s);return[row(s,'ABC-123 Example title '+(res[s]?res[s]+'p':''))]},async r=>'magnet:?xt=urn:btih:'+'a'.repeat(40)+'&dn='+encodeURIComponent(r.title));assert.deepEqual(seen,is230?['javdb','avsox','bt4g','btsow','knaben']:['javdb','avsox','bt4g','btsow']);assert.equal(r.source,'bt4g');assert.equal(r.res,2160)});
if(!is233)await test('blocked source means a successful resolution result is incomplete',async()=>{const r=await lookup(item,'magnet',async s=>{if(s==='javdb')throw Object.assign(Error('verify'),{code:'VERIFY',url:'https://javdb.com/check'});return[row(s,'ABC-123 Example title 1080p')]},async r=>'magnet:?xt=urn:btih:'+'a'.repeat(40)+'&dn='+encodeURIComponent(r.title));assert.equal(r.status,'ready');assert.equal(r.res,1080);assert(r.incomplete);assert.equal(r.verifySource,'javdb')});
if(!is233)await test('verified 4320p terminates comparison',async()=>{let n=0;const r=await lookup(item,'magnet',async s=>{n++;return[row(s,'ABC-123 Example title 4320p')]},async r=>'magnet:?xt=urn:btih:'+'a'.repeat(40)+'&dn='+encodeURIComponent(r.title));assert.equal(r.res,4320);assert.equal(n,1)});
}
if(is230){
await test('uncertain same-number candidates exposed without selecting them automatically',async()=>{const a={...item,title:'Studio 121526-001 Original Story'};const r=await lookup(a,'preview',async s=>[row(s,'121526-001 Different Story')],async()=>{throw Error('must not fetch')});assert.equal(r.status,'uncertain');assert.equal(r.reviewCandidates.length,2);assert(r.attempts.every(x=>x.stage==='候选待核实'))});
await test('confirmed candidate reused without asking again',async()=>{const a={...item,title:'Studio 121526-001 Original Story'};const b=row('javdb','121526-001 Different Story');assert(call('gxt230ManualSave',a,'preview',b));const r=await lookup(a,'preview',async()=>{throw Error('must not search again')},async()=> 'https://example.invalid/a.jpg');assert.equal(r.status,'ready');assert.equal(r.match,'人工核实一致')});
await test('later image in same verified record used after first load fails',async()=>{let n=0;const r=await lookup(item,'preview',async s=>[row(s)],async()=>({value:'https://example.invalid/bad.jpg',imageType:'cover',alternatives:[{value:'https://example.invalid/good.jpg',imageType:'cover'}]}),()=>true,async()=>++n===2);assert.equal(r.status,'ready');assert.equal(r.value,'https://example.invalid/good.jpg');assert.equal(r.source,'javdb')});
await test('matched record with no image is distinguished from no matched record',async()=>{const r=await lookup(item,'preview',async s=>s==='javdb'?[row(s)]:[],async()=> '');assert.equal(r.status,'none');assert.equal(r.attempts[0].stage,'匹配记录未提取到图片');assert.equal(r.attempts[1].stage,'无匹配记录')});
await test('backup source switch independent and does not search disabled source',()=>{gm.set('gxt230-supplement-sources',{knaben:false,javdb:false});assert(!call('gxt228Order',item,'magnet').includes('knaben'));assert(!call('gxt228Order',item,'preview').includes('javdb'));gm.delete('gxt230-supplement-sources')});
await test('back guard returns from detail to category to home, with home boundary in 236',()=>{
const hctx=vm.createContext({history:{state:{},pushState(s){this.state=s},back(){}},location:{href:'https://example.invalid/'},Date,Math,gxt222Leaving:false,gxt230BackId:'',gxt230BackNative:null,gxt230ClosingGuard:false,view:{type:'detail',catId:'cat1'},root:{style:{display:'flex'},querySelectorAll:()=>[]},document:{getElementById:()=>null},gxt227FlushScrollPass:()=>{},gxt226SavePanel:()=>{},gxt235PanelBack(){hctx.view=vm.runInContext('gxt230BackParent(view)',hctx);vm.runInContext('gxt230ArmBack()',hctx);},render:()=>{},closePanel(){hctx.root.style.display='none'},entryByKey:()=>null,loadState:()=>({})});
vm.runInContext(take('  function gxt230ArmBack(){','  function openPanel(){'),hctx);
vm.runInContext('gxt230ArmBack()',hctx);assert(hctx.history.state.gxt230Back);
hctx.history.state={};assert(vm.runInContext('gxt230HandleBack()',hctx));assert.equal(hctx.view.type,'cat');
hctx.history.state={};assert(vm.runInContext('gxt230HandleBack()',hctx));assert.equal(hctx.view.type,'home');
hctx.history.state={};assert(vm.runInContext('gxt230HandleBack()',hctx));assert.equal(hctx.root.style.display,/@version\s+(?:1\.9\.(?:249|250|251|252)|2\.0\.\d+)\b/.test(src)?'none':is236?'flex':'none');
});
await test('feed cards mount shared controller, source referer and back guard wired',()=>{assert(src.includes('data-feed-title="'));assert(src.includes('gxt201MountPreview(slot,item,()=>token===feedPreviewToken'));assert(src.includes("loadDisplayedImage(img,src,'',null,[row?.url].filter(Boolean))"));assert(src.includes('if(gxt230HandleBack())return;'));assert(src.includes("GM_registerMenuCommand('配置补全备用来源'"));});
}
if(/@version\s+(?:1\.9\.(?:23[23456789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src)){
await test('compact explicit catalog code preserves literal, also matches prefixed compact and separated variants',()=>{
 const a={...item,source:'avsox',code:'zx191024',title:'Example metadata title'};
 assert.equal(call('gxt228Identity',a).query,'zx191024');
 assert(call('gxt228Match',a,row('sukebei','[1080p] ZX191024 Example title'),'magnet'));
 assert(call('gxt228Match',a,row('sukebei','[720p] ZX-191024 Example title'),'preview'));
 assert(!call('gxt228Match',a,row('sukebei','ZX1910249 Example title'),'magnet'));
});
await test('missed literal retries a bounded alternate query, then stops on verified result',async()=>{
 const a={...item,source:'avsox',code:'ZX191024',title:'Example metadata title'};
 const seen=[],r=await lookup(a,'preview',async(s,q)=>{seen.push([s,q]);return q==='ZX-191024'?[row(s,'ZX-191024 Example title')]:[]},async()=> 'https://example.invalid/cover.jpg');
 assert.equal(r.status,'ready');assert.deepEqual(seen,[['javdb','ZX191024'],['javdb','ZX-191024']]);
 assert.deepEqual(plain(r.attempts[0].queries),[{query:'ZX191024',count:0},{query:'ZX-191024',count:1}]);
});
await test('partial search result cannot be reported as a conclusive absence',async()=>{
 const r=await lookup(item,'preview',async()=>Object.assign([],{unparsedRows:1}),async()=> '');
 assert.equal(r.status,'fail');assert(r.attempts.every(x=>x.stage==='部分搜索结果未解析'));
});
if(!is233)await test('known local resource retained without external search',async()=>{
 const input={...item,primaryError:{code:'PRIMARY_PENDING',url:item.url},recheckPrimary:true};
 const r=await lookup(input,'magnet',async()=>{throw Error('unexpected backup search')},async()=> 'magnet:?xt=urn:btih:'+'a'.repeat(40));
 assert.equal(r.source,'sukebei');assert.equal(r.status,'ready');assert.equal(r.attempts.length,1);
});
await test('actual source adapter reads magnet from the exact parsed search row',async()=>{
 const uri='magnet:?xt=urn:btih:'+'b'.repeat(40);
 const results=[{source:'sukebei',id:'42',url:'https://sukebei.nyaa.si/view/42',title:'ZX191024 Example'}];
 const target={href:'/view/42',magnet:uri},wrong={href:'/view/43',magnet:'magnet:?xt=urn:btih:'+'c'.repeat(40)};
 ctx.fetchHtml=async url=>({url,doc:{querySelectorAll:()=>[wrong,target]}});
 ctx.sameScanPage=()=>true;ctx.parseSukebei=()=>results;ctx.gxt231SukebeiTitle=r=>r;ctx.gxt231TitleHref=r=>r.href;ctx.rowMagnet=r=>r.magnet;
 const rows=await call('gxt228Search','sukebei','ZX191024');
 assert.equal(rows.length,1);assert.equal(rows[0].magnet,uri);
 assert.equal(await call('gxt228Resource',rows[0],'magnet',()=>true),uri);
});
await test('AVSOX native row carries explicit catalog code into fallback',()=>{
 vm.runInContext(take('  function gxt228NodeItem(node){','  function gxt228MagnetMissing('),ctx);
 const result=call('gxt228NodeItem',{dataset:{title:'Example',url:'https://avsox.shop/cn/movies/test',source:'avsox'},closest:()=>({dataset:{code:'ZX191024'}})});
 assert.equal(result.code,'ZX191024');assert.equal(call('gxt228Identity',result).query,'ZX191024');
});
}
if(is233){
 const av={source:'avsox',region:'jp',title:'ABC-123 Example',code:'ABC-123',url:'https://avsox.shop/cn/movies/example'};
 const mk=(source,res,hash='a')=>({source,title:'ABC-123 Example '+res+'p',url:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn='+encodeURIComponent('ABC-123 Example '+res+'p')});
 const query=async (lookupRows)=>call('gxt228Lookup',is237?{...av,gxt236Force:true}:av,'magnet',()=>true,()=>{},lookupRows,async row=>row.url);
 await test('AVSOX prioritizes BTSOW then Sukebei then BT4G then Knaben; native-only sources do not supplement',()=>{assert.deepEqual(plain(call('gxt228Order',av,'magnet')),(src.includes('function gxt244EnTitle')?['btsow','sukebei','bt4g','knaben','bitsearch','btdig']:['btsow','sukebei','bt4g','knaben']));assert.deepEqual(plain(call('gxt228Order',item,'magnet')),['btsow','bt4g','knaben','bitsearch','btdig']);});
 await test('higher resolution wins even if default source already returned a valid result',async()=>{const seen=[];const q=await query(async s=>{seen.push(s);return [mk(s,s==='sukebei'?2160:1080)]});assert.deepEqual([...new Set(seen)],['btsow','sukebei','bt4g','knaben']);assert.equal(q.source,'sukebei');assert.equal(q.res,2160);});
 await test('equal resolution uses BTSOW and reports as default source',async()=>{const q=await query(async s=>[mk(s,1080)]);assert.equal(q.source,'btsow');assert(q.nativeDefault);});
 await test('manual verification or partial source is not a complete comparison',async()=>{const q=await query(async s=>{if(s==='btsow')throw Object.assign(Error('verify'),{code:'VERIFY',url:'https://example.invalid/challenge'});return Object.assign([mk(s,1080)],{partial:true})});assert(q.incomplete);assert.equal(q.verifySource,'btsow');assert.equal(q.source,'sukebei');});
 await test('8K result is compared without assuming a global maximum',async()=>{const seen=[];const q=await query(async s=>{seen.push(s);return [mk(s,4320)]});assert.deepEqual([...new Set(seen)],is236?['btsow','sukebei','bt4g','knaben']:['btsow']);assert.equal(q.res,4320);});
 await test('no automatic image supplementation or verification redirection',()=>{assert(src.includes('function gxt228PreviewMissing(){return false;}'));assert(src.includes("if(kind!=='magnet'||!container?.isConnected"));assert(src.includes("function backgroundVerify(){return '';}"));assert(src.includes('function finishVerifyReturn(){return false;}'));assert(!take('  function gxt229MountMedia(','  function gxt229VisibleRow(').includes('全片预览'));});
}
if(is235){
 await test('API empty does not suppress known public listing; resource name preferred',async()=>{
  const uri='magnet:?xt=urn:btih:'+'d'.repeat(40)+'&dn='+encodeURIComponent('TEST-123 2160p');
  ctx.avsoxPost=async()=>({ok:true,status:200,data:{data:[]}});
  ctx.fetchHtml=async url=>({url,doc:{querySelectorAll:()=>[{getAttribute:()=>uri,closest:()=>null,textContent:'Download'}],querySelector:()=>null,body:{textContent:'found'}}});
  ctx.sameScanPage=()=>true;const rows=await call('gxt228Search','btsow','TEST-123');
  assert.equal(rows.length,1);assert.equal(rows[0].title,'TEST-123 2160p');assert.equal(rows[0].url,uri);
 });
 await test('unknown quality not described as complete; network and permission errors separated',async()=>{
  const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123',url:'https://example.invalid/a'};
  const q=await call('gxt228Lookup',av,'magnet',()=>true,()=>{},async source=>source==='btsow'?[{source,title:'TEST-123',url:'magnet:?xt=urn:btih:'+'a'.repeat(40)}]:[],async row=>row.url);
  assert.equal(q.res,0);assert(q.incomplete);assert.equal(call('gxt235RequestStage',{code:'NETWORK',message:'permission denied'}),'跨域授权被拒绝');assert.equal(call('gxt235RequestStage',{code:'TIMEOUT'}),'请求超时');
 });
 await test('separator differences accepted, nearby number rejected',()=>{
  const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123'};
  assert(call('gxt228Match',av,{source:'btsow',title:'TEST . 123 2160p'},'magnet'));
  assert(!call('gxt228Match',av,{source:'btsow',title:'TEST . 1234 2160p'},'magnet'));
 });
}

if(is236){
 const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123',url:'https://avsox.shop/cn/movies/cache'};
 const key=call('gxt228Key',av,'magnet'),magnet='magnet:?xt=urn:btih:'+'c'.repeat(40);
 const good={status:'ready',res:1080,source:'btsow',value:magnet,incomplete:true};
 await test('successful partial result persists indefinitely, source preference changes do not invalidate',()=>{
  call('gxt228Save',key,good);time+=365*86400000;
  const before=writes;assert.equal(call('gxt228Read',key).value,magnet);assert.equal(writes,before);
  gm.set('gxt230-supplement-sources',{knaben:false});assert.equal(call('gxt228Key',av,'magnet'),key);gm.delete('gxt230-supplement-sources');
  assert.notEqual(call('gxt228Key',{...av,code:'TEST-124',title:'TEST-124 Example'},'magnet'),key);
 });
 await test('manual failure or downgrade preserves cached best; upgrade replaces it',()=>{
  assert.equal(call('gxt228Save',key,{status:'fail'}).value,magnet);
  assert.equal(call('gxt228Save',key,{...good,res:720,value:'magnet:?xt=urn:btih:'+'d'.repeat(40)}).res,1080);
  assert.equal(call('gxt228Save',key,{...good,res:2160}).res,2160);
 });
 await test('negative cache expires after 24 hours and old exact valid result migrates',()=>{
  const x={...av,url:av.url+'2'},k=call('gxt228Key',x,'magnet');
  call('gxt228Save',k,{status:'none'});time+=86399999;assert.equal(call('gxt228Read',k).status,'none');time+=1;assert.equal(call('gxt228Read',k),null);
  const y={...av,url:av.url+'3'},ky=call('gxt228Key',y,'magnet'),old=JSON.parse(ky);old[0]='235';old[8]='btsow,sukebei,bt4g,knaben';
  gm.set('gxt-supplement-v1',{[JSON.stringify(old)]:{...good,until:1}});assert.equal(call('gxt228Read',ky).value,magnet);
 });
 await test('size fallback is exact-unit only; never outranks verified resolution',async()=>{
  assert.equal(call('gxt236Size','2 GiB'),2147483648);assert.equal(call('gxt236Size','file 3 GB'),0);
  const found=await call('gxt228Lookup',is237?{...av,gxt236Force:true}:av,'magnet',()=>true,()=>{},async source=>source==='btsow'||source==='sukebei'?[{source,title:'TEST-123 Example 1080p',size:source==='btsow'?'2 GB':'4 GB',url:magnet}]:[],async r=>r.url);
  assert.equal(found.source,'sukebei');assert.equal(found.sizeBytes,4000000000);
  assert(call('gxt236Compare',{res:1080,sizeBytes:1},{res:720,sizeBytes:999})>0);
  const unknown=await call('gxt228Lookup',av,'magnet',()=>true,()=>{},async source=>source==='btsow'?[{source,title:'TEST-123 Example',size:'1 GB',url:magnet},{source,title:'TEST-123 Example alternative',size:'3 GB',url:'magnet:?xt=urn:btih:'+'e'.repeat(40)}]:[],async r=>r.url);
  assert.equal(unknown.res,0);assert.equal(unknown.sizeBytes,3000000000);assert(unknown.incomplete);
 });
 await test('two consecutive source failures cool down without issuing another network request',async()=>{
  let requests=0;ctx.avsoxPost=async()=>{requests++;throw new RequestError('network','','NETWORK')};ctx.fetchHtml=async()=>{requests++;throw new RequestError('network','','NETWORK')};
  for(const q of ['COOL-1','COOL-2'])await assert.rejects(call('gxt228Search','btsow',q),e=>e.code==='NETWORK');
  const before=requests;await assert.rejects(call('gxt228Search','btsow','COOL-3'),e=>e.code==='COOLDOWN');assert.equal(requests,before);
  time+=120001;await assert.rejects(call('gxt228Search','btsow','COOL-4'),e=>e.code==='NETWORK');assert(requests>before);
 });
}
if(is237){
 const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123',url:'https://avsox.shop/cn/movies/237'};
 const mk=(source,title,hash,size)=>({source,title,url:'magnet:?xt=urn:btih:'+hash.repeat(40),size});
 const run=(rows,manual=false)=>call('gxt228Lookup',{...av,gxt236Force:manual},'magnet',()=>true,()=>{},rows,async r=>r.url);
 await test('automatic goal compares all current-source direct candidates before stopping later sites',async()=>{
  const seen=[];const r=await run(async source=>{seen.push(source);return [mk(source,'TEST-123 1080p','a','0.6 GB'),mk(source,'TEST-123 1080p','b','2.5 GB'),mk(source,'TEST-124 2160p','c','9 GB')]});
  assert.equal(r.source,'btsow');assert.equal(r.sizeBytes,2500000000);assert(r.goalReached);assert.deepEqual([...new Set(seen)],['btsow']);assert.equal(r.attempts[0].count,2);assert(!r.rationale.includes('最高'));
 });
 await test('below target continues to backup; manual recheck compares all enabled sources',async()=>{
  const seen=[];const r=await run(async source=>{seen.push(source);return [mk(source,'TEST-123 '+(source==='btsow'?'720p':'1080p'),'a','2 GB')]});
  assert.equal(r.source,'sukebei');assert(r.goalReached);assert.deepEqual([...new Set(seen)],['btsow','sukebei']);
  const full=await run(async source=>[mk(source,'TEST-123 '+(source==='knaben'?'2160p':'1080p'),'a','2 GB')],true);
  assert.equal(full.source,'knaben');assert(!full.goalReached);assert.equal(full.res,2160);
 });
 await test('unknown resolutions use largest reliable file across sources; q priority overrides size',async()=>{
  const r=await run(async source=>source==='btsow'?[mk(source,'TEST-123 unknown','a','2.5 GB')]:source==='sukebei'?[mk(source,'TEST-123 unknown','b','0.6 GB')]:[]);
  assert.equal(r.source,'btsow');assert.equal(r.res,0);assert(r.rationale.includes('实际画质未确认'));
  assert(call('gxt236Compare',{res:1080,sizeBytes:600000000},{res:0,sizeBytes:2500000000})>0);
 });
 await test('explicit public zero does not invoke unrelated secondary API; exact query boundaries',async()=>{
  time+=120001;let calls=0;ctx.sameScanPage=()=>true;ctx.avsoxPost=async()=>{calls++;return {ok:true,status:200,data:{data:[{name:'TEST-999',hash:'f'.repeat(40)}]}}};
  ctx.fetchHtml=async url=>({url,doc:{querySelectorAll:()=>[],querySelector:()=>null,body:{textContent:'No results found'}}});
  const rows=await call('gxt228Search','btsow','ZERO-123');assert.equal(rows.length,0);assert.equal(calls,0);
  assert(call('gxt237QueryHit','ki261206','H0930-ki261206 1080p'));assert(!call('gxt237QueryHit','ki261206','H0930-ki2612067'));assert(!call('gxt237QueryHit','ki261206','H0930-ki230527'));
 });
 await test('unrelated API rows do not count as valid matches or definitive empty search',async()=>{
  ctx.fetchHtml=async url=>({url,doc:{querySelectorAll:()=>[],querySelector:()=>null,body:{textContent:'Unexpected layout'}}});
  ctx.avsoxPost=async()=>({ok:true,status:200,data:{data:[{name:'TEST-999',hash:'f'.repeat(40),size:'12345'}]}});
  const rows=await call('gxt228Search','btsow','OTHER-123');assert.equal(rows.length,0);assert(rows.partial&&rows.unrelatedOnly);
  ctx.avsoxPost=async()=>({ok:true,status:200,data:{data:[{name:'OTHER-124 1080p',hash:'f'.repeat(40),size:'2500000000'}]}});
  const good=await call('gxt228Search','btsow','OTHER-124');assert.equal(good.length,1);assert.equal(good[0].sizeBytes,2500000000);assert.equal(good[0].searchProvider,'BTSOW API');
 });
 await test('duplicate alias metadata merged, conflicts do not fabricate resolution',()=>{
  const a=mk('btsow','TEST-123 1080p','a',''),b=mk('btsow','TEST-123 1080p','a','2.5 GB');
  const merged=call('gxt237MergeRows',[a,b]);assert.equal(merged.length,1);assert.equal(merged[0].sizeBytes,2500000000);
  const conflict=call('gxt237MergeRows',[b,mk('btsow','TEST-123 2160p','a','2.5 GB')])[0];assert.equal(call('gxt237RowResolution',conflict),0);
  assert.equal(call('gxt237LabeledSize','File Size: 2.5 GB'),2500000000);assert.equal(call('gxt237LabeledSize','unknown 3 GB'),0);
  assert.equal(call('gxt237MagnetSize','magnet:?xt=urn:btih:'+'a'.repeat(40)+'&xl=2500000000'),2500000000);
 });
 await test('low-resolution cached result reused after 24h but previous good result preserved on failure',()=>{
  const key=call('gxt228Key',av,'magnet'),low={status:'ready',source:'btsow',res:720,value:'magnet:?xt=urn:btih:'+'a'.repeat(40),sizeBytes:999};
  call('gxt228Save',key,low);time+=86399999;assert.equal(call('gxt228Read',key).res,720);time++;assert.equal(call('gxt228Read',key).res,720);
  assert.equal(call('gxt236Stored',key).res,720);assert.equal(call('gxt228Save',key,{status:'fail'}).res,720);assert.equal(call('gxt228Read',key).res,720);
  call('gxt228Save',key,{...low,res:1080});time+=3*86400000;assert.equal(call('gxt228Read',key).res,1080);
 });
}
if(is238){
 const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123',url:'https://avsox.shop/cn/movies/238'};
 const key=call('gxt228Key',av,'magnet');
 const mk=(source,title,hash,size,seeds)=>({source,title,siteTitle:title+' display',url:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn='+encodeURIComponent(title),size,seeds});
 await test('candidate diagnostics preserve every matched candidate, same-code rejected and selected, without extra fetch',async()=>{
  let fetches=0,queries=0;
  const r=await call('gxt228Lookup',{...av,gxt236Force:true},'magnet',()=>true,()=>{},async source=>{
    queries++;
    if(source==='btsow')return [mk(source,'TEST-123 1080p','a','2.5 GB','23'),mk(source,'TEST-123 720p','b','1 GB','0'),mk(source,'TEST-123 trailer','c','9 GB','4'),mk(source,'TEST-999 2160p','d','8 GB','5')];
    if(source==='sukebei')return [mk(source,'TEST-123 1080p','e','1 GB','15')];return [];
  },async row=>{fetches++;return row.url});
  assert.equal(r.source,'btsow');assert.equal(r.candidateResults.length,4);assert.equal(fetches,3);assert.equal(queries,/@version\s+(?:1\.9\.(?:24[3456789]|250|251|252)|2\.0\.\d+)\b/.test(src)?6:8);
  const current=r.candidateResults[0];assert.equal(current.res,1080);assert.equal(current.sizeBytes,2500000000);assert.equal(current.seeds,23);assert.equal(current.siteTitle,'TEST-123 1080p display');assert.equal(current.resourceTitle,'TEST-123 1080p');
  const pending=r.candidateResults.find(x=>x.state==='review');assert(pending);assert(pending.reason.includes('版本'));
  assert(!r.candidateResults.some(x=>x.targetTitle.includes('TEST-999')));
  const low=r.candidateResults.find(x=>x.res===720);assert.equal(low.seeds,0);assert(call('gxt238CandidateReason',low,r).includes('分辨率低'));
  const before=fetches;assert.equal(call('gxt238CandidateRows',r).length,4);assert.equal(fetches,before);
  call('gxt228Save',key,r);
 });
 await test('manual selection persists, automatic and manual rechecks do not overwrite until explicit unlock',()=>{
  const r=call('gxt236Stored',key),low=r.candidateResults.find(x=>x.res===720),higher=r.candidateResults.find(x=>x.res===1080);
  const locked=call('gxt238Lock',key,r,low);assert(locked.manualLocked);assert.equal(locked.value,low.value);
  time+=365*86400000;assert.equal(call('gxt228Read',key).value,low.value);
  const saved=call('gxt228Save',key,{...r,...higher,status:'ready',candidateResults:[higher],candidateCount:1,goalReached:false});
  assert(saved.manualLocked);assert.equal(saved.value,low.value);assert.equal(saved.candidateResults.length,2);
  const variant=JSON.parse(key);variant[7]+=' 1080p';const alias=JSON.stringify(variant);
  assert.equal(call('gxt228Read',alias).value,low.value);
  assert.equal(call('gxt228Save',alias,{...r,...higher,status:'ready'}).value,low.value);
  assert(!call('gxt238Unlock',alias,higher.value),'old dialog must not unlock another choice');
  assert(call('gxt238Unlock',alias,low.value));assert(!call('gxt236Stored',key).manualLocked);
  const upgraded=call('gxt228Save',key,{...r,...higher,status:'ready'});assert.equal(upgraded.res,1080);
 });
 await test('legacy cache shows only current item rather than fabricated alternatives; rejected invalid candidate cannot lock',()=>{
  const old={status:'ready',source:'btsow',value:'magnet:?xt=urn:btih:'+'a'.repeat(40),res:1080,targetTitle:'TEST-123'};
  assert.equal(call('gxt238CandidateRows',old).length,1);
  assert.equal(call('gxt238Lock',key,old,{state:'ready',source:'btsow',value:'magnet:?xt=urn:btih:invalid'}),null);
 });
 await test('automatic goal shows which sources were skipped; manual full comparison records all queried sources',async()=>{
  const get=async source=>[mk(source,'TEST-123 1080p','a','2 GB','')];
  const first=await call('gxt228Lookup',av,'magnet',()=>true,()=>{},get,async row=>row.url);
  assert.deepEqual(plain(first.unqueriedSources),(src.includes('function gxt244EnTitle')?['sukebei','bt4g','knaben','bitsearch','btdig']:['sukebei','bt4g','knaben']));assert.equal(first.candidateResults.length,1);
  const full=await call('gxt228Lookup',{...av,gxt236Force:true},'magnet',()=>true,()=>{},get,async row=>row.url);
  assert.equal(full.unqueriedSources.length,src.includes('function gxt244EnTitle')?2:0);assert.equal(full.candidateResults.length,4);
 });
 await test('candidate UI uses existing buttons, provides explicit lock/unlock, original titles and no automatic request',()=>{
  const dialog=take('  function gxt238CandidateDialog(','  function gxt230SourceSettings(');
  for(const label of ['候选版本','搜索记录标题','资源名称','做种','大小未知','采用并锁定','恢复自动选择并重新核对','完整重新核对','查看更多'])assert((is239?dialog+take(src.includes('function gxt242CompareTitles(')?'  function gxt242CompareTitles(':'  function gxt239CandidateMeta(','  function gxt230ReviewDialog('):dialog).includes(label));
  assert(!/fetchHtml\(|fetchWithTimeout\(|gxt228Lookup\(|GM_xmlhttpRequest\(/.test(dialog));
  assert(src.includes("gxt228Button(note,'候选版本（'"));
 });
}
if(is239){
 const original={source:'avsox',region:'jp',title:'122824_100 同じ作品の長い日本語タイトル 2024-12-28',url:'https://avsox.shop/cn/movies/239'};
 const make=(title,source='sukebei',extra={})=>({source,title,...extra});
 await test('PACO screenshot pattern now matches exact normalized subject across sites',()=>{
  const cand=make('+++ 122824_100-PACO パコパコママ 同じ作品の長い日本語タイトル');
  const a=call('gxt228Identity',original),b=call('gxt228Identity',{...cand,region:'jp'});
  assert.equal(a.id,b.id);assert.equal(b.brand,'pacopacomama');assert.equal(a.meaning,b.meaning);assert(call('gxt228Match',original,cand,'magnet'));
  assert.equal(call('gxt239MatchEvidence',original,cand,'magnet').reason,'完整编号及标准化主体标题一致');
 });
 await test('known alias spelling, repeated publisher, different separators and technical tags normalize',()=>{
  for(const title of ['[H.265 1080p] 122824-100-PACO パコパコママ 同じ作品の長い日本語タイトル','PACO-122824.100 同じ作品の長い日本語タイトル','122824 100 PACOPACOMAMA パコパコママ 同じ作品の長い日本語タイトル 2024/12/28']){
    assert(call('gxt228Match',original,make(title),'magnet'),title);
  }
  assert(!call('gxt228Match',original,make('122824_100 同じ作品の長い日本語タイトル PACO other'), 'magnet'));
 });
 await test('known conflicting publisher, duplicate catalog numbers and different complete serial never pass',()=>{
  const paco={...original,title:'PACO-122824_100 パコパコママ 同じ作品の長い日本語タイトル'};
  for(const title of ['122824_100-CARIB カリビアンコム 同じ作品の長い日本語タイトル','122824_101-PACO 同じ作品の長い日本語タイトル','122824_100-PACO 122824_101 同じ作品の長い日本語タイトル','122824_100-PACO カリビアンコム 同じ作品の長い日本語タイトル','122824_100-PACO 同じ作品の長い日本語タイトル trailer']){
    assert(!call('gxt228Match',paco,make(title),'magnet'),title);
  }
  assert(!call('gxt228Match',original,make('122824_100-PACO 全然異なる別の長いタイトル'),'magnet'));
  assert(!call('gxt228Match',original,make('122824_100-UNKNOWN 同じ作品の長い日本語タイトル'),'magnet'));
  assert.notEqual(call('gxt229PairTitle','122824_100 Paco やや異なる作品') ,call('gxt229PairTitle','122824_100 Paco Really Different'));
 });
 await test('date/person evidence requires corroborating title and cannot override identifier conflict',()=>{
  const a={...original,performers:['架空人物名'],releaseDate:'2024-12-28',title:'122824_100 長い架空の物語の日本語タイトル本文部分'};
  const b=make('122824_100 長い架空の物語の日本語タイトル本文部分別表記','sukebei',{performers:['架空人物名'],releaseDate:'2024-12-28'});
  assert(call('gxt239CrossEvidence',a,b).samePerson);assert(call('gxt239CrossEvidence',a,b).sameDate);
  // Match is strong only when minor variation is within the threshold.
  const c={...b,title:'122824_100 長い架空の物語の日本語タイトル本文部分表記'};
  assert(call('gxt228Match',a,c,'magnet'));
  assert(!call('gxt228Match',a,{...c,title:c.title.replace('122824_100','122824_101')},'magnet'));
  assert(!call('gxt228Match',a,{...c,performers:['別の架空人物']},'magnet'));
  assert(!call('gxt228Match',a,{...c,releaseDate:'2024-12-29'},'magnet'));
  assert(!call('gxt228Match',a,{...c,title:'122824_100 全く違う別作品の長いタイトル'},'magnet'));
  assert.equal(call('gxt239ReleaseDate',{source:'sukebei',date:'2024-12-28',title:'No release date'}),'');
 });
 await test('title-only matches never infer a person from arbitrary text or reuse torrent upload date',()=>{
  const a={source:'avsox',region:'jp',title:'長い架空の物語の日本語タイトル本文部分 2024-12-28',performers:['架空人物名']};
  const b={source:'sukebei',title:'長い架空の物語の日本語タイトル本文部分表記 2024-12-28',performers:['架空人物名']};
  assert(call('gxt228Match',a,b,'magnet'));
  assert(!call('gxt228Match',a,{...b,performers:[]},'magnet'));
  assert(!call('gxt228Match',a,{...b,title:'別作品の全然異なる長い日本語タイトル 2024-12-28'},'magnet'));
 });
 await test('automatic comparison now accepts PACO candidate and ranks 1080 above 720',async()=>{
  const rows=[make('122824_100-PACO パコパコママ 同じ作品の長い日本語タイトル 720p','btsow',{url:'magnet:?xt=urn:btih:'+'a'.repeat(40),size:'2.4 GB'}),make('122824_100-PACO パコパコママ 同じ作品の長い日本語タイトル 1080p','btsow',{url:'magnet:?xt=urn:btih:'+'b'.repeat(40),size:'1.5 GB'})];
  const r=await call('gxt228Lookup',original,'magnet',()=>true,()=>{},async source=>source==='btsow'?rows:[],async row=>row.url);
  assert.equal(r.status,'ready');assert.equal(r.res,1080);assert.equal(r.candidateResults.length,2);assert(r.match.includes('主体标题'));assert(r.goalReached);
 });
 await test('equivalent edition labels are normalized but opposite or preview labels stay rejected',()=>{
  const a={...original,title:'[無修正] '+original.title};
  assert(call('gxt228Match',a,make('[无码] 122824_100-PACO 同じ作品の長い日本語タイトル'),'magnet'));
  assert(call('gxt228Match',original,make('[无码] 122824_100-PACO 同じ作品の長い日本語タイトル'),'magnet'));
  assert(!call('gxt228Match',a,make('[有码] 122824_100-PACO 同じ作品の長い日本語タイトル'),'magnet'));
  assert(!call('gxt228Match',original,make('122824_100-PACO 同じ作品の長い日本語タイトル 予告編'),'magnet'));
 });
 await test('manual candidate and legacy review share colored resolution badge and size metadata',()=>{
  const meta=take('  function gxt239CandidateMeta(','  function gxt230ReviewDialog('),review=take('  function gxt230ReviewDialog(','  function gxt230SourceSettings(');
  assert(meta.includes('19px')&&meta.includes('分辨率未知')&&meta.includes('大小未知')&&meta.includes('res>=2160')&&meta.includes('res>=1080'));assert(review.includes('gxt239CandidateMeta(card,row.res,row.sizeBytes,row.seeds,row.inferred239)'));assert(review.includes('gxt239CandidateMeta(card,gxt237RowResolution(row)'));
 });
}
if(/@version\s+(?:1\.9\.(?:24[0123456789]|250|251|252)|2\.0\.\d+)\b/.test(src)){
 const av={source:'avsox',region:'jp',title:'TEST-123 Example',code:'TEST-123',url:'https://avsox.shop/cn/movies/240'};
 const make=(source,quality,size,hash)=>({source,title:'TEST-123 Example '+quality,size,url:'magnet:?xt=urn:btih:'+hash.repeat(40)});
 const run=(get,manual=false)=>call('gxt228Lookup',{...av,gxt236Force:manual},'magnet',()=>true,()=>{},get,async r=>r.url);
 await test('240 garden route, old source inspection link and AVSOX resource routes',()=>{
  vm.runInContext(take('  function btsowPageUrl(','  function javdbSearchUrl('),ctx);
  assert.equal(call('gxt228SiteUrl','btsow','TEST 123'),'https://btsow.garden/search/TEST%20123');
  assert.equal(call('btsowPageUrl','TEST 123',2),'https://btsow.garden/search/TEST%20123?page=2');
  assert.equal(call('gxt240SourceLink',{source:'btsow',url:'https://so2.btsow.top/search?key=TEST-123&page=1&ap=1'},av),'https://btsow.garden/search/TEST-123');
  assert(src.includes('direct(\'BTSOW\',\'https://btsow.garden/search/{keyword}\')'));assert(!src.includes('https://so2.btsow.top/'));
  assert(src.includes('ext.migrationVersion=11'));
 });
 await test('239 identity precedes 1.5x quality and excludes packs and conflicts',async()=>{
  for(const region of ['en','jp']){
   const pick=(q,size,extra={})=>call('gxt244Pick',[{source:'btsow',res:720,sizeBytes:400000000},{source:'bt4g',res:q,sizeBytes:size,...extra}],[],{region});
   assert.equal(pick(0,599999999).res,720);
   const large=pick(0,600000000);assert.equal(large.res,1080);assert(large.inferred239);
   assert.equal(pick(0,600000000,{targetTitle:'Demo pack'}).res,720);
   assert.equal(pick(0,600000000,{qualityConflict:true}).res,720);
   assert.equal(pick(1080,600000000).inferred239,undefined);
  }
  const rows=[make('btsow','720p','400 MB','a'),make('btsow','','600 MB','b')];
  const x=await run(async src=>src==='btsow'?rows:[]);
  assert(x.inferred239&&x.goalReached&&x.value===rows[1].url);
  const key=call('gxt228Key',av,'magnet');
  const low={status:'ready',res:480,value:rows[0].url,checkedAt:time-86400001};
  assert(call('gxt237Due',key,low));assert(!call('gxt237Due',key,{...low,res:1080}));assert(!call('gxt237Due',key,{...low,manualLocked:true}));
 });
 await test('239 timestamp-less successful records wait one interval without repeated writes',()=>{
  const key=call('gxt228Key',{...av,url:'https://avsox.shop/cn/movie/legacy239'},'magnet');
  const slot='gxt236-resource:'+key;
  gm.set(slot,{status:'ready',res:720,source:'btsow',value:'magnet:?xt=urn:btih:'+'2'.repeat(40)});
  const current=call('gxt228Read',key),n=writes;
  assert.equal(current.checkedAt,time);
  assert(!call('gxt237Due',key,current));
  assert(call('gxt237Due',key,call('gxt228Read',key),time+86400000));
  assert.equal(writes,n);gm.delete(slot);
 });
 await test('239 consecutive timeout cooling, probe, manual bypass, shared flight and parse failure',async()=>{
  const saved=ctx.fetchWithTimeout;let calls=0,ok=false;
  ctx.fetchWithTimeout=async url=>{calls++;if(!ok)throw new RequestError('timeout',url,'TIMEOUT');return {ok:true,text:JSON.stringify({success:true,results:[]})}};
  try{
    for(let i=0;i<2;i++)await assert.rejects(call('gxt228Search','bitsearch','TIME-'+i),e=>e.code==='TIMEOUT');
    time+=599999;await assert.rejects(call('gxt228Search','bitsearch','TIME-3'),e=>e.code==='COOLDOWN');assert.equal(calls,2);
    ok=true;time++;await Promise.all([call('gxt228Search','bitsearch','TIME-3'),call('gxt228Search','bitsearch','TIME-3')]);assert.equal(calls,3);
    ok=false;for(let i=0;i<2;i++)await assert.rejects(call('gxt228Search','bitsearch','ERR-'+i),e=>e.code==='TIMEOUT');
    ok=true;await call('gxt228Search','bitsearch','ERR-2',null,true);assert.equal(calls,6);
    ctx.fetchWithTimeout=async()=>({ok:true,text:'invalid'});await assert.rejects(call('gxt228Search','bitsearch','PARSE-1'),e=>e.code==='PARSE');
    await call('gxt228Search','bitsearch','PARSE-2').catch(e=>assert.equal(e.code,'PARSE'));time+=120001;
  }finally{ctx.fetchWithTimeout=saved;}
 });
 await test('239 large unknown at 1.5x is estimated 1080 and stops',async()=>{
  const seen=[];const a=make('btsow','720p','0.7 GB','a'),b=make('sukebei','','2.4 GB','b');
  const r=await run(async source=>{seen.push(source);return source==='btsow'?[a]:source==='sukebei'?[b]:[]});
  assert.equal(r.source,'sukebei');assert.equal(r.res,1080);assert.equal(r.sizeBytes,2400000000);assert(r.goalReached&&r.inferred239);assert(r.rationale.includes('推定1080'));assert(!seen.includes('knaben'));
 });
 await test('240 confirmed 1080 overrides a much larger unmarked file and stops',async()=>{
  const seen=[];const r=await run(async source=>{seen.push(source);return source==='btsow'?[make(source,'','5 GB','a')]:source==='sukebei'?[make(source,'720p','0.6 GB','b'),make(source,'1080p','0.8 GB','c')]:[]});
  assert.equal(r.source,'sukebei');assert.equal(r.res,1080);assert(r.goalReached);assert(!seen.includes('bt4g'));
 });
 await test('240 unknown filesize threshold and whole-set choice are deterministic',()=>{
  const low={res:720,sizeBytes:1000000000,source:'btsow'},large={res:0,sizeBytes:2000000000,source:'sukebei'},tiny={res:0,sizeBytes:1100000000,source:'sukebei'},hd={res:1080,sizeBytes:1,source:'bt4g'};
  assert.equal(call('gxt240Pick',[large,low]).source,'sukebei');
  assert.equal(call('gxt240Pick',[tiny,low]).source,'btsow');
  assert.equal(call('gxt240Pick',[large,{...low,sizeBytes:0}]).source,/@version\s+(?:1\.9\.(?:24[123456789]|250|251|252)|2\.0\.\d+)\b/.test(src)?'sukebei':'btsow');
  for(const list of [[large,low,hd],[hd,large,low],[low,hd,large]])assert.equal(call('gxt240Pick',list).res,1080);
 });
 await test('240 old BTSOW cache is reused, manual lock and prior valid result retained',()=>{
  const key=call('gxt228Key',av,'magnet'),prior={status:'ready',source:'btsow',res:1080,value:'magnet:?xt=urn:btih:'+'a'.repeat(40),url:'https://so2.btsow.top/search?key=TEST-123'};
  gm.set('gxt236-resource:'+key,prior);assert.equal(call('gxt228Read',key).value,prior.value);
  const saved=call('gxt228Save',key,{status:'fail'});assert.equal(saved.value,prior.value);assert(saved.gxt240BtsowMigrated);assert.equal(call('gxt228Read',key).value,prior.value);
  gm.set('gxt236-resource:'+key,{...prior,manualLocked:true});assert(call('gxt228Read',key).manualLocked);
  assert(call('gxt228Save',key,{...prior,source:'sukebei',res:2160}).manualLocked);
 });
 await test('240 correct domain API and redirect failure do not invent search hits',async()=>{
  time+=120001;ctx.sameScanPage=(a,b)=>a===b;let requested='',api='';
  ctx.fetchHtml=async url=>{requested=url;return {url:'https://example.invalid/',doc:{}}};
  ctx.avsoxPost=async url=>{api=url;return {ok:true,status:200,data:{data:[{name:'OTHER-999',hash:'f'.repeat(40)}]}}};
  const hits=await call('gxt228Search','btsow','VERIFY-123');
  assert.equal(requested,'https://btsow.garden/search/VERIFY-123');assert.equal(api,'https://btsow.garden/bts/data/api/search');assert.equal(hits.length,0);assert(hits.unrelatedOnly);
 });
}
if(/@version\s+(?:1\.9\.(?:24[123456789]|250|251|252)|2\.0\.\d+)\b/.test(src)){
 const av={source:'avsox',region:'jp',title:'DEMO-456 Example',code:'DEMO-456',url:'https://avsox.shop/cn/movies/241'},key=call('gxt228Key',av,'magnet');
 const wrong='magnet:?xt=urn:btih:'+'a'.repeat(40),right='magnet:?xt=urn:btih:'+'b'.repeat(40);
 const row=(source,value,res,sizeBytes)=>({state:'ready',status:'ready',source,value,res,sizeBytes,targetTitle:'DEMO-456 Example',siteTitle:'DEMO-456 Example'});
 await test('241 clear confirmed selection persistently, retain other candidates and block same hash on all sources',()=>{
  const selected=row('btsow',wrong,1080,1000000000),alternate=row('sukebei',right,720,700000000);
  call('gxt228Save',key,{...selected,candidateResults:[selected,alternate]});
  const locked=call('gxt238Lock',key,selected,selected);assert(locked.manualLocked);
  const cleared=call('gxt241Clear',key,locked);assert.equal(cleared.status,'cleared');assert(!cleared.value&&!cleared.manualLocked);
  assert.equal(cleared.candidateResults.length,2);assert.equal(cleared.candidateResults.find(x=>x.value===wrong).state,'rejected');
  assert.equal(call('gxt228Read',key).status,'cleared');
  const alias=call('gxt228Key',{...av,title:'DEMO-456 Example alternate'},'magnet');assert.equal(call('gxt228Read',alias).status,'cleared');
  assert.equal(call('gxt238Lock',key,cleared,{...selected,source:'bt4g'}),null);
  assert.equal(call('gxt228Save',key,{status:'fail'}).status,'cleared');
 });
 await test('241 explicit retry skips rejected hash and accepts a different proven result',async()=>{
  const res=await call('gxt228Lookup',{...av,gxt236Force:true},'magnet',()=>true,()=>{},async source=>source==='btsow'?[{source,title:'DEMO-456 Example 1080p',url:wrong}]:source==='sukebei'?[{source,title:'DEMO-456 Example 1080p',url:right}]:[],async r=>r.url);
  assert.equal(res.value,right);assert(res.candidateResults.some(x=>x.value===wrong&&x.state==='rejected'));
  const saved=call('gxt228Save',key,res);assert.equal(saved.value,right);assert.equal(call('gxt228Read',key).value,right);assert(call('gxt241Rejected',key,wrong));
 });
 await test('239 known 720 size supersedes old absolute 2GB shortcut, absence keeps existing fallback',()=>{
  const large={source:'sukebei',res:0,sizeBytes:2000000000};for(const sizeBytes of [0,1800000000,2300000000])assert.equal(call('gxt240Pick',[large,{source:'btsow',res:720,sizeBytes}]).source,sizeBytes?'btsow':'sukebei');
  assert.equal(call('gxt240Pick',[large,{source:'btsow',res:1080,sizeBytes:800000000}]).res,1080);
 });
}
if(/@version\s+(?:1\.9\.(?:24[23456789]|250|251|252)|2\.0\.\d+)\b/.test(src)){
 await test('242 BT4G RSS extracts explicit bytes, enclosure and description, rejects conflicting sizes',()=>{
  const node=(name,text='',attrs={})=>({localName:name,textContent:text,getAttribute:k=>attrs[k]||null});
  const item=(children,desc='')=>({children,querySelector:()=>({textContent:desc})});
  assert.equal(call('gxt242RssSize',item([node('size','2500000000')])),2500000000);
  assert.equal(call('gxt242RssSize',item([node('enclosure','',{length:'2147483648'})])),2147483648);
  assert.equal(call('gxt242RssSize',item([],'File size: 2.5 GB')),2500000000);
  assert.equal(call('gxt242RssSize',item([node('size','2500000000'),node('bytes','500000000')])),0);
 });
 await test('242 Knaben API reads size/hash and distinguishes malformed response from zero hits',()=>{
  const raw={title:'ABC-123 Example title',hash:'a'.repeat(40),bytes:2500000000,seeders:3};
  const rows=call('gxt242KnabenRows',{hits:[raw],total:1},'https://api.knaben.org/v2/search');
  assert.equal(rows.length,1);assert.equal(rows[0].sizeBytes,2500000000);assert.equal(rows[0].seeds,3);
  assert.equal(call('gxt242KnabenRows',{hits:[],total:0},'https://api.knaben.org/v2/search').length,0);
  assert.throws(()=>call('gxt242KnabenRows',{html:'challenge'},'https://api.knaben.org/v2/search'));
 });
 await test('242 list badges distinguish known, empty, partial and explicitly cleared',()=>{
  assert.equal(call('gxt242Status',null,true),/@version\s+(?:1\.9\.(?:24[3456789]|250|251|252)|2\.0\.\d+)\b/.test(src)?'含磁力':'有磁力');
  assert.equal(call('gxt242Status',{status:'none',attempts:[{status:'none'}]}),'暂无磁力');
  assert.equal(call('gxt242Status',{status:'none',attempts:[{status:'fail'}]}),/@version\s+(?:1\.9\.(?:24[3456789]|250|251|252)|2\.0\.\d+)\b/.test(src)?'搜索异常':'待核实');
  assert.equal(call('gxt242Status',{status:'cleared'},true),'已清除');
  assert.equal(call('gxt242Status',null),'待查');
 });
 await test('242 preprocessing is manual, serialized, pauses for active foreground and does not mark read or download',()=>{
  const tick=take('  async function gxt242Tick(){','  function gxt242Attach(');
  assert(tick.includes('gxt228Turn.then'));assert(tick.includes('gxt242Foreground'));assert(tick.includes('document.hidden'));assert(tick.includes('gxt228Save'));assert(!/markRead|openMagnet\(|location.href\s*=/.test(tick));
  const attach=take('  function gxt242Attach(entries','  function gxt242AttachAvsox');assert(attach.includes("addEventListener('click'"));assert(attach.includes('running:false'));
 });
}
if(/@version\s+(?:1\.9\.(?:24[3456789]|250|251|252)|2\.0\.\d+)\b/.test(src)){
 const item243={source:'avsox',region:'jp',url:'https://avsox.shop/cn/movies/test243',title:'121526_001 架空作品の長い日本語タイトル前半。後半の長い物語 架空人物名 Vol.2 2026-12-15',performers:['架空人物名']};
 const candidate243={source:'sukebei',title:'架空作品の長い日本語タイトル前半。後半の長い物語 架空人物名 Vol.2 1080p',performers:['架空人物名'],url:'magnet:?xt=urn:btih:'+'f'.repeat(40)+'&dn='+encodeURIComponent('架空作品の長い日本語タイトル前半 1080p'),sizeBytes:2500000000};
 await test('212 missing fields, strong secondary evidence and explicit contradictions',async()=>{
  const title='長い架空の青い海岸を歩く物語の特別な一日';
  const ref={source:'javdb',region:'jp',title:'ABC-123 '+title,releaseDate:'2024-02-10',url:'https://javdb.com/v/new'};
  const r={source:'btsow',title:title+' 1080p',releaseDate:'2024-02-10',url:'magnet:?xt=urn:btih:'+'a'.repeat(40)};
  const match=(a,b)=>call('gxt228Match',a,b,'magnet');
  assert(match({...ref,title:'ABC-123 Vol.02'},{...r,title:'ABC-123 Vol 2'}));
  assert(!match({...ref,title:'ABC-123 Vol.02'},{...r,title:'ABC-123 Disc 2'}));
  assert(!match({...ref,title:'ABC-123 Vol.02'},{...r,title:'ABC-123 Disc.02'}));
  assert(match(ref,r));assert(!match(ref,{...r,releaseDate:''}));
  assert(!match(ref,{...r,releaseDate:'2024-02-11'}));assert(!match(ref,{...r,title:'ABC-124 '+title}));
  assert(!match(ref,{...r,title:title+' trailer'}));
  const pair={...ref,title:'121526-001 '+title};
  assert(match(pair,{...r,title:'121526-001 '+title+'篇'}));
  assert(!match(pair,{...r,title:'121526_001 '+title+'篇'}));
  assert(!match(pair,{...r,title:'121526_001 違う話'}));
  const generic={...r,title:'file.mp4',siteTitle:'ABC-123 '+title+' 1080p'};
  assert(match(ref,generic));assert(!match(ref,{...generic,title:'ABC-999 1080p'}));
  assert(!match(ref,{...generic,title:'sample.mp4'}));
  const v=await call('gxt228Lookup',ref,'magnet',()=>true,()=>{},async source=>[{...generic,source}],async r=>r.url);
  assert.equal(v.status,'ready');assert.equal(v.value,generic.url);
  assert.equal(v.attempts[0].count,1);assert.equal(v.attempts[0].rejectedCount,0);
  const en={region:'en',source:'1337x',title:'Example Series 26 11 10 Exploring a Beautiful Winter Landscape 720p'};
  const hit={source:'bt4g',title:'Example.Series.2026.11.10.Exploring.a.Beautiful.Winter.Landscape.HQ.1080p'};
  assert(match(en,hit));assert(!match(en,{...hit,title:hit.title.replace('11.10','11.11')}));
  assert(!match(en,{...hit,title:hit.title.replace('.HQ','.2')}));
  assert(!match(en,{...hit,title:hit.title.replace('Landscape','Festival')}));
 });
 await test('211 unambiguous ID punctuation, hash aliases, conflicting volume and review-only reissue',async()=>{
  const query=call('gxt243Queries',item243,call('gxt228Identity',item243),'magnet')[2];
  const variant={...candidate243,title:'121526_002 '+candidate243.title};
  const queryRows=rows=>call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async(source,q)=>q===query?rows.map(r=>({...r,source})):[],async r=>r.url);
  const reissue=await queryRows([variant]);
  assert.equal(reissue.status,'uncertain');assert(reissue.candidateResults.some(x=>x.state==='review'&&x.reissueReview));
  assert(!(await queryRows([{...variant,title:variant.title.replace('Vol.2','Vol.3')}])).candidateResults.length);
  const exact={...variant,title:variant.title.replace('_002','_001')};
  const result=await queryRows([variant,exact]);
  assert.equal(result.status,'ready');assert.equal(result.targetTitle,exact.title);
  assert(call('gxt237QueryHit','121526-001','121526–001 720p'));
  assert(call('gxt228Match',{...item243,title:item243.title.replace('_001','-001')},{...exact,title:exact.title.replace('_001','–001')},'magnet'));
  assert(!call('gxt228Match',item243,{...exact,title:exact.title.replace('_001','–001')},'magnet'));
  assert.equal(call('gxt238Seeds','0'),0);assert.equal(call('gxt238Seeds',''),null);
 });
 await test('221 multi-person aliases and missing fields, exact hit ahead of review-only large version',async()=>{
  const aliases=[{name:'Alice Smith',aliases:['Alice Smith','Alice Jones']}];
  const named=call('gxt243Enrich',{...item243,performers:'Alice Jones、Bella Brown'},aliases);
  assert(call('gxt239CrossEvidence',named,{performers:['Cathy Stone','Alice Smith']}).samePerson);
  const uncertain={...candidate243,title:candidate243.title.replace('架空人物名',''),performers:[]};
  const out=await call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async source=>[{...uncertain,source}],async()=>{throw Error('not auto')});
  assert.equal(out.status,'uncertain');assert(out.candidateResults.some(x=>x.identityChecked221&&x.state==='review'));
  const variant={...candidate243,title:'121526_002 '+candidate243.title,size:'15 GB'};
  const result=await call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async source=>[{...variant,source}],async()=>{throw Error('not auto')});
  const pending=result.candidateResults.find(x=>x.reissueReview);
  assert(pending&&pending.identityChecked221&&pending.value);
  const key=call('gxt228Key',{...item243,url:'https://avsox.shop/cn/movies/221'},'magnet');
  assert(call('gxt238Lock',key,result,pending).manualLocked);
  assert.equal(call('gxt228Read',key).value,pending.value);
  const exact={...variant,title:variant.title.replace('_002','_001'),size:'1 GB',url:'magnet:?xt=urn:btih:'+'7'.repeat(40)};
  const best=await call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async source=>[{...variant,source},{...exact,source}],async r=>r.url);
  assert.equal(best.value,exact.url);
 });
 await test('243 query order: code, variant, full, core, person/date, person/date/code',()=>{
  const id=call('gxt228Identity',item243),q=plain(call('gxt243Queries',item243,id,'magnet'));
  assert.equal(q.length,6);assert.deepEqual(q.slice(0,2),['121526-001','121526_001']);
  assert(q[2].includes('後半の長い物語'));assert(!q[2].includes('Vol.2'));assert(!q[2].includes('2026-12-15'));
  assert.equal(q[3],'架空作品の長い日本語タイトル前半');assert.equal(q[4],'架空人物名 2026-12-15');assert.equal(q[5],'架空人物名 2026-12-15 121526-001');
 });
 await test('243 exact title + known person accepts absent code, rejects person, date, serial and volume conflicts',()=>{
  assert(call('gxt228Match',item243,candidate243,'magnet'));
  assert(call('gxt228Match',item243,{...candidate243,performers:[]},'magnet'));
  assert(!call('gxt228Match',item243,{...candidate243,performers:['別の人物名']},'magnet'));
  assert(!call('gxt228Match',item243,{...candidate243,title:'121526_002 '+candidate243.title},'magnet'));
  assert(!call('gxt228Match',item243,{...candidate243,title:candidate243.title.replace('Vol.2','Vol.1')},'magnet'));
  assert(!call('gxt228Match',item243,{...candidate243,title:candidate243.title.replace('Vol.2','')},'magnet'));
  assert(!call('gxt228Match',item243,{...candidate243,title:candidate243.title.replace('架空人物名',''),performers:[]},'magnet'));
 });
 await test('243 title fallback stops later keyword groups on reliable hit and records actual query',async()=>{
  const seen=[],id=call('gxt228Identity',item243),q=plain(call('gxt243Queries',item243,id,'magnet'));
  const r=await call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async(source,word)=>{seen.push([source,word]);return word===q[2]?[{...candidate243,source}]:[]},async row=>row.url);
  assert.equal(r.status,'ready');assert.equal(r.res,1080);assert.deepEqual(seen.map(x=>x[1]),q.slice(0,3));assert.equal(r.candidateResults[0].query,q[2]);
 });
 await test('243 conflicting name never appears in review candidates',async()=>{
  const wrong={...candidate243,title:item243.title,performers:['別の名称']};const r=await call('gxt228Lookup',item243,'magnet',()=>true,()=>{},async source=>[{...wrong,source}],async()=>{throw Error('must not fetch')});
  assert.notEqual(r.status,'ready');assert.equal(r.candidateResults.length,0);assert.equal(r.reviewCandidates.length,0);
 });
 await test('243 manual validated link persists existing cache and clear prevents silent reacceptance',()=>{
  const key=call('gxt228Key',item243,'magnet'),row={state:'ready',source:'manual',value:'magnet:?xt=urn:btih:'+'9'.repeat(40),targetTitle:item243.title,siteTitle:item243.title};
  const saved=call('gxt238Lock',key,{},row);assert(saved.manualLocked);assert.equal(call('gxt228Read',key).source,'manual');
  const cleared=call('gxt241Clear',key,saved);assert.equal(cleared.status,'cleared');assert.equal(call('gxt238Lock',key,{},row),null);
 });
 await test('243 API nested wrapper and JSON request; unknown layouts not classified as empty',()=>{
  const api='https://api.knaben.org/v2/search',raw={title:'Test Example',info_hash:'a'.repeat(40),bytes:2000000000};
  assert.equal(call('gxt242KnabenRows',{data:{results:[raw]}},api)[0].sizeBytes,2000000000);
  assert.throws(()=>call('gxt242KnabenRows',{html:'challenge'},api));
  assert(src.includes("u.hostname==='api.knaben.org'?'application/json'")||src.includes("['api.knaben.org','bitsearch.eu'].includes(u.hostname)?'application/json'"));
 });
 await test('243 visible list status separates verification and failure, direct result updates, foreground aborts background search',()=>{
  assert.equal(call('gxt242Status',{status:'verify'}),'需验证');assert.equal(call('gxt242Status',{status:'fail'}),'搜索异常');assert.equal(call('gxt242Status',{status:'uncertain'}),'待核实');
  assert.equal(call('gxt242Status',{status:'ready',value:'magnet:?xt=urn:btih:'+'a'.repeat(40)}),'含磁力');
  const tick=take('  async function gxt242Tick(){','  function gxt242Attach(');assert(tick.includes('controller.signal'));assert(src.includes('gxt242Foreground++;gxt243BackgroundController?.abort()'));assert(src.includes('gxt243SyncRows(key,locked)'));
 });
 await test('243 navigation click writes independent lightweight stats, no full state commit',()=>{
  const record=take('  function recordWatchClick(key){','  function readAutoBackups(){');assert(record.includes('gxt243-click-stats'));assert(!record.includes('saveState('));
 });
}

if(src.includes('function gxt244EnTitle')){
 const a={source:'1337x',region:'en',url:'https://1337x.to/torrent/1/',title:'DemoSeries 26 11 10 Jane Doe Story XXX 720p MP4-WRB [XC]'};
 const b={source:'bt4g',title:'DemoSeries.2026.11.10.Jane.Doe.Story.1080p.WEB-DL',url:'magnet:?xt=urn:btih:'+'a'.repeat(40),sizeBytes:2000000000};
 const original='magnet:?xt=urn:btih:'+'b'.repeat(40);
 await test('244 exact title normalizes format and technical tags but preserves works and parts',()=>{
  assert(call('gxt228Match',a,b,'magnet'));assert(!call('gxt228Match',a,{...b,title:b.title.replace('Story','Other')},'magnet'));assert(!call('gxt228Match',a,{...b,title:b.title.replace('Story','Story.Part.2')},'magnet'));
  assert.deepEqual(plain(call('gxt244EnTitle',a.title).id),plain(call('gxt244EnTitle',b.title).id));
 });
 await test('244 target locks only on valid sample and monotonically upgrades',()=>{
  gm.delete('gxt244-quality-targets');const entry={name:'DemoSeries'},rows=Array.from({length:12},(_,i)=>({title:'DemoSeries 26 11 '+String(i+1).padStart(2,'0')+' Different Work '+i+' 1080p'}));
  call('gxt244RememberTarget',entry,rows,9,true);assert.equal(call('gxt244Goal',a),2160);
  call('gxt244RememberTarget',entry,rows,10,true);assert.equal(call('gxt244Goal',a),1080);
  call('gxt244RememberTarget',entry,[{title:b.title.replace('1080p','2160p')}],1,false);assert.equal(call('gxt244Goal',a),2160);
  call('gxt244RememberTarget',entry,rows,10,true);assert.equal(call('gxt244Goal',a),2160);gm.delete('gxt244-quality-targets');
 });
 await test('244 below-target original retains best, continues until series goal',async()=>{
  let seen=[];let x=await call('gxt228Lookup',{...a,magnet:original},'magnet',()=>true,()=>{},async source=>{seen.push(source);return source==='bt4g'?[b]:[]},async row=>row.magnet||row.url);
  assert.equal(x.res,1080);assert.equal(x.source,'bt4g');assert(seen.includes('bitsearch')&&seen.includes('btdig'));
  seen=[];x=await call('gxt228Lookup',{...a,magnet:original},'magnet',()=>true,()=>{},async source=>{seen.push(source);return []},async row=>row.magnet||row.url);
  assert.equal(x.value,original);assert(seen.includes('bitsearch')&&seen.includes('btdig'));
 });
 await test('239 Western sources share 1.5x inference',()=>{assert.equal(call('gxt244Pick',[{res:720,sizeBytes:100000000,source:'1337x'},{res:0,sizeBytes:9000000000,source:'bt4g'}],['bt4g'],a).source,'bt4g');});
 await test('244 AVSOX detail links accept same-site classified URLs only',()=>{
  const c=vm.createContext({URL});vm.runInContext(take('  function gxt244ExtractAvsoxLinks','  async function gxt244AvsoxLinks'),c);
  c.doc={querySelectorAll:()=>[['/cn/studios/a','Studio'],['/cn/series/b','Series'],['/cn/stars/c','Person'],['https://example.invalid/cn/studios/d','Bad'],['/cn/search/x','Search']].map(([href,textContent])=>({textContent,getAttribute:()=>href}))};
  assert.deepEqual(plain(vm.runInContext("gxt244ExtractAvsoxLinks(doc,'https://avsox.shop/cn/movies/test').map(x=>x.kind)",c)),['片商','系列','人物']);
 });
}
if(src.includes('function gxt245WorkId')){
 const low={source:'1337x',region:'en',url:'https://1337x.to/torrent/101/demo/',id:'101',title:'DemoSeries 26 11 10 Jane Doe Story 480p',size:'500 MB'};
 const high={...low,id:'102',url:'https://1337x.to/torrent/102/demo/',title:low.title.replace('480p','2160p'),size:'3 GB'};
 await test('245 best native persists across pages and smaller rerelease cannot downgrade',()=>{
  call('gxt245RecordNative',low);call('gxt245RecordNative',high);call('gxt245RecordNative',low);
  assert.equal(call('gxt245Best',low).native.id,'102');assert.equal(call('gxt245Best',low).res,2160);assert.equal(low.title.endsWith('480p'),true);
  const bigger={...high,id:'103',url:'https://1337x.to/torrent/103/demo/',size:'5 GB'};call('gxt245RecordNative',bigger);assert.equal(call('gxt245Best',low).native.id,'103');
  assert.notEqual(call('gxt245WorkId',low),call('gxt245WorkId',{...low,title:low.title.replace('10 Jane','11 Jane')}));
  assert.notEqual(call('gxt245WorkId',low),call('gxt245WorkId',{...low,title:low.title+' Part 2'}));
 });
 await test('245 shared supplemental cache is removed immediately when revoked',()=>{
  const key=call('gxt228Key',low,'magnet'),magnet='magnet:?xt=urn:btih:'+'d'.repeat(40);
  call('gxt228Save',key,{status:'ready',value:magnet,source:'bt4g',res:2160,sizeBytes:8000000000});
  assert.equal(call('gxt245Best',high).value,magnet);
  assert(call('gxt241Clear',key,call('gxt236Stored',key)));
  assert.equal(call('gxt245Best',high).native.id,'103');assert(!call('gxt245Best',high).value);
 });
 await test('245 later occurrence hidden only for complete matching work identity',()=>{
  const other={...high,title:high.title.replace('Jane Doe','Other Name')},page1=[call('gxt245WorkId',low)];
  assert.deepEqual(plain(call('gxt245PagePlan',{1:page1},2,[high,other]).map(p=>p.hidden)),[true,false]);
  assert.deepEqual(plain(call('gxt245PagePlan',{},1,[low,high,other]).map(p=>p.hidden)),[false,true,false]);
 });
 await test('245 page scope is isolated; changed page one invalidates only positions, not completion',()=>{
  const c=vm.createContext({URL,GM_getValue:(k,v)=>gm.get(k)??v,GM_setValue:(k,v)=>gm.set(k,v),gxt245WorkId:r=>call('gxt245WorkId',r),gxt245RecordNative:r=>call('gxt245RecordNative',r)});
  vm.runInContext(take('  function gxt245PageIdentity','  function gxt245NativeRows'),c);
  const run=(n,...a)=>{c.args=a;return vm.runInContext(n+'(...args)',c)};
  const u='https://1337x.to/search/demo/1/',u2='https://1337x.to/search/demo/2/',other='https://1337x.to/search/other/2/';
  const scope=run('gxt245PageIdentity',u).scope;assert.notEqual(scope,run('gxt245PageIdentity',other).scope);
  assert.equal(run('gxt245Next',{querySelectorAll:()=>[other,u2].map(href=>({getAttribute:()=>href}))},u),u2);
  run('gxt245IndexScanPage',u,[low],true,u2);run('gxt245IndexScanPage',u2,[high],true,'');
  const k=run('gxt245PageStore',scope);gm.set(k,{...gm.get(k),done:true});run('gxt245IndexScanPage',u,[high],false,u2);
  assert.equal(gm.get(k).done,true);assert(!gm.get(k).pages[2]);assert.equal(gm.get(k).nextByPage[1],u2);
 });
}
if(src.includes('function gxt247WorkTitle')){
 await test('247 old supplementary lock cache key remains unchanged and migrates as a pointer across release groups',()=>{
  const a={source:'1337x',region:'en',url:'https://1337x.to/torrent/980/fixture/',id:'980',title:'LegacySeries 26 12 19 Example Person Unique Movie 480p MP4-P2P [XC]',size:'500 MB'};
  const b={...a,url:'https://1337x.to/torrent/981/fixture/',id:'981',title:a.title.replace('480p MP4-P2P','1080p MP4-XXX')};
  const key=call('gxt228Key',a,'magnet'),oldId=call('gxt244EnTitle',a.title).id,newId=call('gxt245WorkId',a),value='magnet:?xt=urn:btih:'+'e'.repeat(40);
  assert.notEqual(oldId,newId);assert.equal(JSON.parse(key)[5],oldId);
  gm.set('gxt245-best:'+oldId,{native:call('gxt245NativeRecord',a),supplements:[key]});gm.set('gxt236-resource:'+key,{status:'ready',value,source:'bt4g',res:2160,sizeBytes:5000000000,manualLocked:true,until:Number.MAX_SAFE_INTEGER});
  call('gxt247AdoptLegacy',oldId);assert.equal(call('gxt245Best',b).value,value);assert.equal(call('gxt236Stored',key).manualLocked,true);assert(gm.has('gxt245-best:'+oldId));
  call('gxt241Clear',key,call('gxt236Stored',key));assert(!call('gxt245Best',b).value);
 });
}
console.log('PASS '+total+' supplementary source regression scenarios');
})().catch(e=>{console.error(e);process.exitCode=1});

