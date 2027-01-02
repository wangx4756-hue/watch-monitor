/* Offline regression for 1.9.227. Fake list rows, no live sites or requests. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
const callbacks={};let previews=0,magnets=0,handled=0,selected=false,clicks=0;
class Element{
 constructor(tag='title'){this.isConnected=true;this.kind=tag;this.nodeType=1;this.parentElement=null;this.dataset={};this.classes=new Set();this.classList={contains:k=>this.classes.has(k),toggle:(k,v)=>v?this.classes.add(k):this.classes.delete(k)};}
 querySelectorAll(q){assert.equal(q,'[data-gxt1337-deferred]');return [];}
 closest(q){
  if(q==='#gxt-root'&&this.kind==='review')return root;
  if(this.kind==='title'||this.kind==='nested'){
   if(q==='#gxt-root')return root;
   if(q==='.gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title'||q.includes('a[data-gxt-selection-link]'))return title;
   if(q==='.gxt-unread-list-row')return article;
  }
  return null;
 }
 hasAttribute(k){return this.kind==='review'&&k==='data-review-row';}
 getAttribute(k){return k==='data-open-key'?'review:r':null;}
 contains(t){return t===this||(this.kind==='title'&&t.kind==='nested');}
}
const root=new Element('root'),article=new Element('review'),title=new Element(),nested=new Element('nested'),other=new Element('other');
const ctx=vm.createContext({URL,console,Element,document:{documentElement:{dataset:{},classList:{contains:()=>false}},addEventListener:(n,f)=>callbacks[n]=f},window:{getSelection:()=>({isCollapsed:!selected,toString:()=>selected?'example':'',containsNode:()=>selected})},root,titleOpenIds:new Set(),syncPicButton:()=>{},startUnreadPreviews:()=>previews++,queueVisibleMagnets:()=>magnets++,sourcePageUrl:(s,e)=>e.sourcePageUrls?.[s.scanSources.jp]||'',sourceKeyword:e=>e.name,sukebeiSearchUrl:w=>'https://sukebei.nyaa.si/?q='+encodeURIComponent(w),japanScanUrl:(s,e)=>s.scanSources.jp==='javdb'?'https://javdb.com/search?q='+encodeURIComponent(e.name):'https://avsox.shop/cn/search/'+encodeURIComponent(e.name),watchPageMatchesSource:(u,s)=>({javdb:'javdb.com',sukebei:'sukebei.nyaa.si',avsox:'avsox.shop'})[s]===new URL(u).hostname,bareListHome:u=>new URL(u).pathname==='/'&&!new URL(u).search,esc:String,keyOf:e=>e.name});
vm.runInContext([take('  function resume1337(area){','  function jvs2018LockTitleWidth('),take('  function toggleTitleRow(row){','  function openAvsoxCard(card){'),take('  function bindTitleExpand(){','  function ensureTitleMode(){'),take('  function onRootClick(event){','  // Automatic image previews for 1337x search pages.'),take('  const GXT221_TITLE=','  function gxt221EnableZoom(){'),take('  const GXT227_BROWSE_SOURCES=','  let gxt227NativeBrowseHref='),take('  function searchPageIdentity(value,source){','  function sameScanPage(')].join('\n'),ctx);
const call=(n,...a)=>{ctx.args=a;return vm.runInContext(n+'(...args)',ctx)};
let n=0;function test(label,f){f();console.log('PASS',label);n++}
const event=(target)=>({target,preventDefault(){this.prevented=true},stopPropagation(){},stopImmediatePropagation(){this.stopped=true}});
const opened=[];article.dataset.reviewRow='r';ctx.gxt241OpenedRecord=id=>opened.push(id);ctx.view={type:'monitor-review'};ctx.gxt249AfterPaint=fn=>fn();
call('bindTitleExpand');
test('capture forwards review title without requiring a data-action button',()=>{const e=event(nested);callbacks.click(e);assert(e.prevented&&e.stopped);assert(article.classList.contains('gxt-row-open'));assert.equal(previews,1);assert.equal(magnets,0);assert.deepEqual(opened,['r']);callbacks.click(event(nested));assert(!article.classList.contains('gxt-row-open'));});
test('selection prevents opening review title',()=>{selected=true;callbacks.click(event(title));assert(!article.classList.contains('gxt-row-open'));assert.equal(previews,1);selected=false;});
test('short tap is not a long press; long press and dragged selection block matching synthetic tap',()=>{const ticket={title,at:1000,until:2500,long:false,selected:false,moved:false};assert(!call('gxt227TouchBlocksClick',ticket,title,1100));assert(call('gxt227TouchBlocksClick',ticket,nested,1500));assert(call('gxt227TouchBlocksClick',{...ticket,selected:true},title,1100));assert(call('gxt227TouchBlocksClick',{...ticket,moved:true},title,1100));assert(!call('gxt227TouchBlocksClick',ticket,other,1500));assert(!call('gxt227TouchBlocksClick',ticket,title,2600));});
test('per-site saved page wins and browse never modifies the scan setting',()=>{const e={name:'Demo',region:'jp',sourcePageUrls:{javdb:'https://javdb.com/custom/demo'}},s={watchlist:[e],scanSources:{jp:'sukebei'}};assert.equal(call('gxt227BrowseUrl',s,e,'javdb'),e.sourcePageUrls.javdb);assert.equal(call('gxt227BrowseUrl',s,e,'avsox'),'https://avsox.shop/cn/search/Demo');assert.equal(s.scanSources.jp,'sukebei');assert.equal(call('gxt227BrowseUrl',s,e,'unknown'),'');});
test('native source switch appears only on exact unambiguous watched listing, ignoring page index',()=>{const e={name:'Demo',region:'jp'},s={watchlist:[e],scanSources:{jp:'javdb'}};assert.equal(call('gxt227BrowseEntry',s,'https://sukebei.nyaa.si/?q=Demo&p=2','sukebei'),e);assert.equal(call('gxt227BrowseEntry',s,'https://sukebei.nyaa.si/?q=Other','sukebei'),null);assert.equal(call('gxt227BrowseEntry',{...s,watchlist:[e,{...e}]},'https://sukebei.nyaa.si/?q=Demo','sukebei'),null);});
test('pinch zoom enabled and scroll throttle flushes before unload, no new storage key',()=>{assert(src.includes('maximum-scale=5, user-scalable=yes'));assert(src.includes('touch-action:pan-x pan-y pinch-zoom!important'));assert(src.includes('if(!gxt222Leaving)gxt227FlushScrollPass();'));assert(src.includes('if(!ids.some(id=>id&&!visit.passed.has(id)))return 0;'))});
console.log('PASS '+n+' stability regression scenarios');
