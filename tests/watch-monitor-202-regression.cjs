const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
const noop=()=>{},yes=()=>true,zero=()=>0;
const el=()=>({style:{setProperty(k,v){this[k]=v}},dataset:{},isConnected:true,children:[],textContent:'',innerHTML:'',scrollTop:0,append(...x){this.children.push(...x)},querySelector(){return null},querySelectorAll(){return []},addEventListener(k,fn){this[k]=fn},removeAttribute(){},closest(){return null},getBoundingClientRect(){return {width:300,height:180}},remove(){this.isConnected=false}});
let n=0;const test=async(name,fn)=>{await fn();n++;console.log('PASS',name)};
(async()=>{
await test('execute actual home render twice, using isolated DOM and storage fixture',()=>{
 const bodyEl=el(),topEl=el(),root=el(),decl=src.match(/\blet heldPictures\s*=\s*new Map\(\);/);assert(decl,'shared state must be declared');
 const c=vm.createContext({bodyEl,topEl,root,ensureUI:noop,gxt226PanelViewport:noop,applyTitleMode:noop,liftShownPictures:()=>new Map(),renderedViewKey:'',scrollPositions:new Map(),loadState:()=>({watchlist:[],keywordItems:{},items:{}}),gxt243RenderStats:()=>({total:0,en:0,jp:0,unread:0}),entryStats:()=>({total:0}),view:{type:'home'},isEnSite:yes,esc:String,fmtTime:()=>'',CATS:[],scanOverview:()=>({}),scanLockHtml:()=>'',searchField:()=>'',watchQuery:'',stateStorageWarning:'',stateWriteIssue:'',gxt226ReadIssue:'',pendingReads:new Map(),scanning:false,refreshSearch:noop,restoreShownPictures:noop,unreadPreviewToken:0,siteFeedToken:0,gxt251QueueHydration:noop,renderNav:noop,gxt231NavMagnetFlags:noop,forceScrollTop:false,paintNavTitles:noop,rememberHomePanel:noop,gxt222UpdateHistory:noop,gxt226SavePanel:noop,gxt226RenderedSignature:'',gxt226StateSignature:()=>'',gxt251UnreadRender:null});
 vm.runInContext(decl[0]+take('  function render(){','  function renderNav(state,g){')+'\nrender();render();',c);
 assert.match(topEl.innerHTML,/关注更新库/);assert.match(bodyEl.innerHTML,/近期更新/);assert.match(bodyEl.innerHTML,/未读更新/);
});
const storage=new Map(),base={URL,location:{href:'https://example.test/'},PREVIEW_MAX_IMAGES:48,previewSafeUrl:v=>typeof v==='string'?v:'',choosePreview:e=>e[0]?.value,FULL_SHEET_HINT:/sheet/i,sourceFromUrl:()=> '1337x',unreadPreviewSpec:()=>null,GM_getValue:(k,d)=>storage.get(k)??d,GM_setValue:(k,v)=>storage.set(k,JSON.parse(JSON.stringify(v))),document:{createElement:el},gxt201PictureTask:fn=>fn(),loadDisplayedImage:async(img,url)=>{img.src=url;return {ok:true}},previewItemCurrent:yes,toast:()=>{},gxt200Calibrate:()=>{throw Error('calibration must not be called')},setTimeout};
const c=vm.createContext(base);
vm.runInContext(take('  function gxt200PreviewList(','  function gxt200ManualPreview(')+take('  function gxt200PreviewChoices(','  async function gxt201ImageCandidates(')+take('  function gxt202LockPreviewFrame(','  async function gxt200Calibrate('),c);
const call=(name,...args)=>{c.args=args;return vm.runInContext(name+'(...args)',c)};
const images=Array.from({length:4},(_,i)=>({src:'https://example.test/'+i+'.jpg',hint:i===0?'sheet':''})),item={url:'https://1337x.test/torrent/123/a',source:'1337x'};
await test('unmarked independent images are retained automatically',()=>{assert.equal(call('gxt200PreviewChoices',images.map(value=>({value})),'',[]).length,4)});
await test('old partial cache is invalidated once; selecting the first image keeps all others',()=>{const key='gxt201-preview:1337x:123';storage.set(key,{images:[images[0]],at:Date.now()});assert(!call('gxt201PreviewData',item).complete);call('gxt201PreviewData',item,images,undefined,true);call('gxt201PreviewData',item,[],images[2].src);const result=call('gxt201PreviewData',item);assert(result.complete);assert.equal(result.images.length,4);assert.equal(result.images[0].src,images[2].src)});
await test('real flip handler is available without calibration and holds frame dimensions',async()=>{
 const host=el(),img=el();img.src=images[0].src;let changed=null;call('gxt200PreviewControls',item,images,host,img,v=>changed=v);
 const bar=host.children[0],next=bar.children.find(x=>x.textContent==='下一张');assert(next);assert.equal(img.style.height,'180px');
 next.click({preventDefault:noop,stopPropagation:noop});await new Promise(r=>setImmediate(r));assert.equal(img.src,images[1].src);assert.equal(changed.src,images[1].src);assert.equal(img.style.height,'180px');assert.equal(img.style['object-fit'],'contain');assert.equal(bar.children[0].textContent,'2 / 4');
});
await test('single picture has no pagination buttons',()=>{const host=el();call('gxt200PreviewControls',item,[images[0]],host,el());assert(!host.children[0].children.some(x=>x.textContent==='下一张'));});
await test('saved valid result wins over stale pending status; explicit clear stays clear',()=>{const row={},valid={status:'ready',value:'fixture'},data=new Map([[row,{source:'1337x'}]]),keys=new Map([[row,'k']]);let stored={status:'none'};const ctx=vm.createContext({gxt243RowItems:data,gxt242RowKeys:keys,gxt236Stored:()=>stored,gxt236Valid:r=>r?.status==='ready'&&!!r.value,gxt245Best:()=>valid,row});vm.runInContext(take('  function gxt202KnownRowResult(','  function gxt243SyncRows('),ctx);assert.equal(vm.runInContext('gxt202KnownRowResult(row).value',ctx),'fixture');stored={status:'cleared'};assert.equal(vm.runInContext('gxt202KnownRowResult(row)',ctx),null);});
console.log('PASS '+n+' 2.0.2 runtime fixture checks');
})().catch(e=>{console.error(e);process.exitCode=1});
