/* 1.9.221 offline UI/configuration regression suite. Run: node tests/watch-monitor-ui-regression.cjs watch-monitor.user.js */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
function take(a,b){let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)}
let state={watchlist:[],items:{review:{monitorReview:{kind:'review',foundAt:1},seen:false,isNew:false,monitorBaseline:true},old:{seen:true,isNew:false}},external:{entries:{},categories:{}}},archive={referenceLinks:{en:[],jp:[]},searchSites:{}};
let writes=0,renders=0,messages=[],confirmed=true,opened='',lease=false,selectedText='',selectionElement=null;
class Element{
 prepend(e){e.parentElement=this;this.children.unshift(e)}
 constructor(tag){this.tagName=tag.toUpperCase();this.nodeType=1;this.attrs={};this.dataset={};this.children=[];this.style={};this.events={};this.parentElement=null;this.textContent='';this.value='';this.id='';this.clientWidth=320;this.clientHeight=320;this.naturalWidth=100;this.offsetWidth=160;this.offsetHeight=44;this.isConnected=true;}
 append(...args){for(const e of args){e.parentElement=this;this.children.push(e)}}
 appendChild(e){this.append(e);return e}
 remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(e=>e!==this);this.isConnected=false}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 hasAttribute(k){return k in this.attrs}
 removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,v){(this.events[k]??=[]).push(v)}
 removeEventListener(k,v){if(this.events[k])this.events[k]=this.events[k].filter(x=>x!==v)}
 fire(k,args={}){for(const f of this.events[k]||[])f({target:this,preventDefault(){},stopPropagation(){},stopImmediatePropagation(){},...args})}
 click(){this.fire('click')}
 closest(sel){if(sel.includes('#gxt-root')&&this.id==='gxt-root')return this;return null}
 contains(el){return el===this||this.children.some(e=>e.contains(el))}
 querySelector(){return null}
 setPointerCapture(){}
 getBoundingClientRect(){return {left:0,top:0,width:320,height:320,bottom:320}}
}
const body=new Element('body'),head=new Element('head'),html=new Element('html'),viewport=new Element('meta');viewport.content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';html.append(head,body);
function find(e,id){return e.id===id?e:e.children.map(c=>find(c,id)).find(Boolean)}
const doc={body,head,documentElement:html,createElement:t=>new Element(t),getElementById:id=>find(html,id)||null,querySelector:sel=>sel.includes('viewport')?viewport:null,querySelectorAll:sel=>sel.includes('viewport')?[viewport]:[],addEventListener(){},removeEventListener(){}};
const sel={get isCollapsed(){return !selectedText},toString:()=>selectedText,rangeCount:1,get anchorNode(){return selectionElement},getRangeAt:()=>({getBoundingClientRect:()=>({left:20,top:20,bottom:40,width:80,height:20})}),removeAllRanges(){selectedText=''}};
const cats=[{id:'en_series',region:'en',label:'欧美系列'},{id:'en_actress',region:'en',label:'欧美人物'},{id:'jp_series',region:'jp',label:'日本系列'},{id:'jp_actress',region:'jp',label:'日本人物'}];
const context=vm.createContext({gxt230ArmBack(){},gxt200BindLookup(){},gxt249BindSearchHold(){},console,URL,Element,document:doc,window:{getSelection:()=>sel,addEventListener(){},removeEventListener(){}},location:{href:'https://example.invalid/',hostname:'example.invalid',origin:'https://example.invalid'},innerWidth:360,innerHeight:640,setTimeout,clearTimeout,root:null,view:{type:'home'},scanning:false,foreignLease:()=>lease,requireWritable(){if(lease)throw Error('lease')},loadState:()=>state,saveState:()=>writes++,render:()=>renders++,toast:m=>messages.push(m),confirm:()=>confirmed,loadCollection:()=>archive,listedIds:s=>Object.keys(s.items),CATS:cats,isEnSite:()=>false,isJpSite:()=>false,isSukebeiSite:()=>false,isAvsoxSite:()=>false,isFc2dbSite:()=>false,sourceFromUrl:()=>'',entryByKey:()=>null,categoryOf:id=>cats.find(c=>c.id===id),sameWatchName:(a,b)=>a.toLowerCase()===b.toLowerCase(),isRecord:x=>x&&typeof x==='object',collectionText:(x,n)=>typeof x==='string'?x.trim().slice(0,n):'',openUrl:u=>opened=u,esc:x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;'),validMagnetUri:x=>typeof x==='string'&&x.startsWith('magnet:?')?x:''});
if(src.includes('  // JVS2017_START'))vm.runInContext(take('  // JVS2017_START','  // JVS2017_END'),context);
vm.runInContext([take('  function gxt200NormalizeSites(','  function gxt200Manage('),take('  function validNavigationEntry(value){','  function openReference(link,title){'),take('  function sharedReferenceLinks(state,archive,context){','  function referenceForRecord(state,archive,x){'),take('  function rescueGroups(item){','  function placeRescueSearch(item,slot){'),take('  function pendingReviewIds(state){','  function scanQualityReportHtml(state){'),take('  function applyMonitorReview(it,isNew){','  // Repair only unread flags'),take('  function cloud115Url(magnet){','  function sourceFromUrl(url){'),take('  function cloud115Link(magnet){','  function autoMagnetKey(job){'),take('  // Shared interaction layer:','  function foreignTitleAnchors()')].join('\n'),context);
function run(name,...args){context.args=args;return vm.runInContext(name+'(...args)',context)}
let n=0;
function test(name,fn){fn();console.log('PASS',name);n++}
test('legacy custom sites and defaults combined without duplicates',()=>{archive.referenceLinks.en=[{name:'Custom',url:'https://example.invalid/?q={keyword}'}];const a=run('configuredSearchSites',state,archive,'en');assert.deepEqual(Array.from(a,x=>x.name),['Custom','BTSOW','BT4G','Knaben','Bitsearch','BTDig']);assert.equal(run('rescueGroups',{region:'en'}).flat().find(x=>x[0]==='Custom')[2](encodeURIComponent('A & B')),'https://example.invalid/?q=A%20%26%20B')});
test('explicit ordering, removal and independent Japanese settings',()=>{archive.searchSites249={en:true};archive.searchSites.en=[{name:'Custom',url:'https://example.invalid/?q={keyword}'}];assert.deepEqual(Array.from(run('configuredSearchSites',state,archive,'en'),x=>x.name),['Custom']);assert(run('configuredSearchSites',state,archive,'jp').some(x=>x.name==='JavDB'));archive.searchSites.en=[];assert.equal(run('configuredSearchSites',state,archive,'en').length,0);archive.searchSites.en=[{name:'Custom',url:'https://example.invalid/?q={keyword}'}]});
test('bulk confirmation cancellation, lease safety and one state write',()=>{confirmed=false;run('confirmAllMonitorReview');assert.equal(writes,0);confirmed=true;lease=true;run('confirmAllMonitorReview');assert.equal(writes,0);lease=false;run('confirmAllMonitorReview');assert.equal(writes,1);assert(state.items.review.isNew&&state.items.review.monitorUserConfirmed&&!state.items.review.seen);assert(!state.items.review.monitorReview);assert(state.items.old.seen)});
test('editable selection follow and duplicate protection',()=>{run('gxt221OpenSelection','original','follow','','en');let card=doc.getElementById('gxt-221-modal').children[0];card.children[1].value='Corrected';card.children[2].children[0].click();assert.equal(state.watchlist[0].name,'Corrected');assert(!doc.getElementById('gxt-221-modal'));run('gxt221OpenSelection','Corrected','follow','','en');card=doc.getElementById('gxt-221-modal').children[0];card.children[2].children[0].click();assert.equal(state.watchlist.length,1);card.children[0].children[0].click()});
test('selection search exact edited keyword uses same site configuration',()=>{run('gxt221OpenSelection','chosen','search','','en');const card=doc.getElementById('gxt-221-modal').children[0];card.children[1].value='Exact & Words';card.children[2].children.find(x=>x.textContent==='Custom').click();assert.equal(opened,'https://example.invalid/?q=Exact%20%26%20Words')});
test('navigation viewport scoped to panel; site viewport restored and viewer pinch remains independent',()=>{run('gxt221EnableZoom');const original=viewport.content;assert(original.includes('user-scalable=yes')&&original.includes('maximum-scale=5'));run('gxt226PanelViewport',true);assert(viewport.content.includes('width=device-width'));assert(viewport.content.includes('maximum-scale=5'));assert(viewport.content.includes('user-scalable=yes'));run('gxt226PanelViewport',false);assert.equal(viewport.content,original)});
test('preview opens, zooms, resets and closes without replacing its row',()=>{const img=new Element('img');img.src='data:image/png;base64,fixture';body.append(img);run('gxt221ImageViewer',img);const viewer=doc.getElementById('gxt-221-viewer'),stage=viewer.children[0],bar=viewer.children[1],copy=stage.children[0];bar.children[2].click();assert(copy.style.transform.includes('scale(1.4)'));bar.children[1].click();assert(copy.style.transform.includes('scale(1)'));stage.fire('pointerdown',{pointerId:1,clientX:100,clientY:100});stage.fire('pointerdown',{pointerId:2,clientX:200,clientY:100});stage.fire('pointermove',{pointerId:2,clientX:220,clientY:100});stage.fire('pointermove',{pointerId:2,clientX:280,clientY:100});assert(!copy.style.transform.includes('scale(1)'));viewer.children[2].click();assert(!doc.getElementById('gxt-221-viewer'));assert(body.contains(img))});
test('no magnet is disabled; valid magnet is a red download link',()=>{assert(run('seedSlotHtml','',{missing:true}).includes('disabled>无磁力'));assert(run('cloud115Link','magnet:?xt=urn:btih:abc').includes('115下载'))});
console.log('PASS '+n+' interaction and configuration scenarios (simulated DOM)');


