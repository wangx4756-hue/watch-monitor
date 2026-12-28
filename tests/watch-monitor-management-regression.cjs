// Offline regression for overlay, per-site entry settings and row gestures.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=code.indexOf(a),j=code.indexOf(b,i+1);assert(i>=0&&j>i,a);return code.slice(i,j)};
class Node{
  constructor(type,parent=null){this.type=type;this.parentElement=parent;this.children=[];this.style={};this.dataset={};this.isConnected=true;if(parent)parent.append(this)}
  append(n){if(n.parentElement)n.remove();this.children.push(n);n.parentElement=this;n.isConnected=true}
  remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this);this.parentElement=null;this.isConnected=false}
  get lastElementChild(){return this.children.at(-1)}
  contains(n){return n===this||this.children.some(x=>x.contains(n))}
  closest(q){if(q.includes('button,a,input')&&this.type==='button')return this;if(q==='.gxt-name-row'&&this.type==='watch')return this;if(q==='[data-manage-collection]'&&this.type==='saved')return this;if(q.includes('.gxt-item-title')&&this.type==='title')return this;return this.parentElement?.closest(q)||null}
  querySelector(q){return this.children.find(x=>x.type==='title')||null}
}
const html=new Node('html'),root=new Node('root',html),bar=new Node('bar',html);root.style.display='flex';const watch=new Node('watch',root),name=new Node('title',watch);name.dataset.key='jp_series:Example';const button=new Node('button',watch);const saved=new Node('saved',root);saved.dataset.manageCollection='c1';saved.dataset.manageKey='k';const title=new Node('title',saved),meta=new Node('meta',saved);
const modern=/@version\s+(?:1\.9\.(?:23[3456789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(code);
const listeners={},timers=new Map;let id=0,menus=[];
const context=vm.createContext({URL,root,view:{type:'home'},document:{documentElement:html},window:{addEventListener:(t,f)=>(listeners[t]??=[]).push(f),getSelection:()=>({removeAllRanges(){}})},setTimeout:f=>(timers.set(++id,f),id),clearTimeout:i=>timers.delete(i),Date,cleanWatchKeyword:x=>String(x||'').trim(),watchKeyword:e=>e.keyword||e.name,sourceKeyword:(e,s)=>e.sourceKeywords?.[s]||e.keyword||e.name,entrySourceId:(s,e)=>s.choice,entrySiteLabel:()=> 'site'});
vm.runInContext([take('  function validNavigationEntry(value){','  function openReference(link,title){'),take('  function bareListHome(url){','  function sourceChoice(scope){'),take('  function sourceFromUrl(url){','  function cloud115Link(magnet){'),take('  function fixedWatchFeed(state,entry){','  function personFeed(entry){'),take('  function gxt223TopLayer(node){','  function gxt221Modal(title,onClose){')].join('\n'),context);
context.menus=menus;
vm.runInContext('gxt223WatchMenu=k=>menus.push(["watch",k]);gxt223CollectionMenu=(id,k)=>menus.push(["saved",id,k]);gxt223BindManagement(()=>{});',context);
const run=(fn,...args)=>{context.args=args;return vm.runInContext(fn+'(...args)',context)};
const fire=(t,target,extra={})=>{const e={target,button:0,pointerId:1,isPrimary:true,clientX:0,clientY:0,preventDefault(){this.prevented=true},stopImmediatePropagation(){this.stopped=true},...extra};for(const fn of listeners[t]||[])fn(e);return e};
const tick=()=>{for(const f of [...timers.values()])f();timers.clear()};
let n=0;const test=(label,f)=>{f();console.log('PASS',label);n++};
test('layer moves above navigation even if root opened after selection toolbar',()=>{html.append(root);run('gxt223TopLayer',bar);assert.equal(html.lastElementChild,bar);assert.equal(html.children.filter(x=>x===bar).length,1)});
test('site settings independent; fixed URL beats keyword, clearing restores fallback',()=>{let e={region:'jp',name:'Example',keyword:'common',sourceKeywords:{javdb:'old'},sourcePageUrls:{javdb:'https://javdb.com/actors/A'}};let s={choice:'sukebei'};run('gxt223ApplySite',e,s,'sukebei','own','https://sukebei.nyaa.si/?q=own');assert.equal(e.sourceKeywords.javdb,'old');assert.equal(e.sourcePageUrls.javdb,'https://javdb.com/actors/A');assert.equal(run('sourcePageUrl',s,e),'https://sukebei.nyaa.si/?q=own');assert.equal(run('fixedWatchFeed',s,e).kind,'sukebei');run('gxt223ApplySite',e,s,'sukebei','','');assert.equal(e.sourceKeywords.sukebei,undefined);assert.equal(run('sourcePageUrl',s,e),'');assert.equal(run('sourcePageUrl',{choice:'javdb'},e),'https://javdb.com/actors/A')});
test('wrong host or bare homepage rejected without mutation; stale wrong source ignored',()=>{const e={region:'jp',name:'Example',sourcePageUrls:{javdb:'https://sukebei.nyaa.si/?q=x'}};const s={choice:'javdb'};assert.equal(run('sourcePageUrl',s,e),'');const before=JSON.stringify(e);assert.throws(()=>run('gxt223ApplySite',e,s,'javdb','new','https://sukebei.nyaa.si/?q=x'));assert.throws(()=>run('gxt223ApplySite',e,s,'javdb','new','https://javdb.com/'));assert.equal(JSON.stringify(e),before)});
test('unsupported parser respects fixed page and offers direct open rather than unrelated search',()=>{const e={region:'jp',name:'Example',sourcePageUrls:{avsox:'https://avsox.shop/cn/studios/abc'}};const feed=run('fixedWatchFeed',{choice:'avsox'},e);assert.equal(feed.kind,'open');assert.equal(feed.url,'');assert.equal(feed.open,e.sourcePageUrls.avsox)});
test('tap and scroll do not trigger management',()=>{fire('pointerdown',name);fire('pointerup',name);tick();assert.equal(menus.length,0);fire('pointerdown',name);fire('pointermove',name,{clientY:25});tick();assert.equal(menus.length,0);fire('pointerdown',button);tick();assert.equal(menus.length,0)});
test('long press watch opens management and suppresses follow-up click only',()=>{fire('pointerdown',name);tick();if(modern)fire('pointerup',name);assert.equal(menus.at(-1)[0],'watch');assert.equal(menus.at(-1)[1],name.dataset.key);assert(fire('click',name).stopped);assert(!fire('click',name).stopped)});
test('collection metadata long press manages but title selection remains native',()=>{const count=menus.length;fire('pointerdown',title);tick();assert.equal(menus.length,count);fire('pointerdown',meta);tick();if(modern)fire('pointerup',meta);assert.equal(menus.at(-1)[0],'saved');assert.equal(menus.at(-1)[1],'c1')});
test('second finger cancels pending long press',()=>{const count=menus.length;fire('pointerdown',name);fire('pointerdown',name,{pointerId:2,isPrimary:false});tick();assert.equal(menus.length,count)});
test('rename preserves fixed links and legacy page URL',()=>{const edit=take('  async function editWatch(key,directName){','  async function editExternal(action,index){');assert(edit.includes('updated.sourcePageUrls={...e.sourcePageUrls}'));assert(edit.includes('updated.pageUrl=e.pageUrl'))});
// 1.9.224: only follow-list navigation changes; collection list behavior is untouched.
Object.assign(context,{entryStats:(s,e)=>e.stats,keyOf:e=>e.key,esc:x=>String(x),categoryOf:()=>({label:'test'}),view:{type:'cat'},catQuery:'',detailManage:true,onlyNew:false,showExt:true,forceScrollTop:false,recordWatchClick:()=>{},render:()=>{},loadState:()=>({}),entryByKey:()=>({name:'Example'})});
vm.runInContext(take('  function watchRow(state,e,withCategory=false){','  function refreshSearch(')+take('  function openWatchDetail(key,tab){','  function onRootClick(event){'),context);
test('follow title uses selected-site navigation while unread number uses local unread',()=>{let row=run('watchRow',{scanInfo:{}},{name:'Example',key:'en_series::Example',stats:{fresh:3,total:10}});assert(/class="gxt-item-title"[^>]*data-action="go-search"/.test(row));assert(/gxt-unread-count"[^>]*data-action="open-detail"[^>]*data-tab="new">未读 3/.test(row));assert(/class="gxt-btn" data-action="open-detail"[^>]*data-tab="all">本地库/.test(row))});
test('zero unread never changes title back to full local library',()=>{let row=run('watchRow',{scanInfo:{}},{name:'Example',key:'en_series::Example',stats:{fresh:0,total:10}});assert(/class="gxt-item-title"[^>]*data-action="go-search"/.test(row));assert(!row.includes('gxt-unread-count'))});
test('common detail helper switches all and new correctly, resets paging',()=>{run('openWatchDetail','k','new');assert.equal(context.view.siteTab,'new');assert.equal(context.onlyNew,true);assert.equal(context.view.listPage,0);run('openWatchDetail','k','all');assert.equal(context.view.siteTab,'all');assert.equal(context.onlyNew,false);assert.equal(context.view.feedPage,0)});
test('long press menu has separate explicit full library entry',()=>{assert(take('  function gxt223WatchMenu(key){','  function gxt223CollectionMenu(id,key){').includes("['查看本地库',()=>openWatchDetail(key,'all')"));assert(take("      if(action==='go-search'){","      if(action==='toggle-list-preview'){").includes('watchNavigationUrl(state,entry)'))});
if(modern){
 const data={watchlist:[{key:'a',catId:'c',name:'A',stats:{fresh:1}},{key:'b',catId:'c',name:'B',stats:{fresh:0}},{key:'c',catId:'c',name:'C',stats:{fresh:0}},{key:'d',catId:'other',name:'D',stats:{fresh:1}}]},store={};
 Object.assign(context,{GM_getValue:(key,fallback)=>store[key]??fallback,GM_setValue:(key,value)=>store[key]=value,watchNewest:()=>0,loadState:()=>data});
 vm.runInContext(take('  function sortedWatches(state,catId){','  function visibleWatches(state,catId){'),context);
 test('manual order persists, filtered reorder preserves hidden items and other categories',()=>{assert.deepEqual(Array.from(run('sortedWatches',data,'c'),x=>x.key),['a','b','c']);assert(run('gxt233OrderSave','c',['c','a']));assert.deepEqual(Array.from(run('sortedWatches',data,'c'),x=>x.key),['c','b','a']);assert.deepEqual(Array.from(run('sortedWatches',data,'other'),x=>x.key),['d']);assert(!run('gxt233OrderSave','c',['a','a']));assert.equal(data.watchlist.length,4);});
 test('navigation-specific back button does not call history.back or close browser',()=>{const section=take('  function gxt233NativeBack(){','  function injectFab() {');assert(!/history\.back|window\.close/.test(section));if(/@version\s+(?:1\.9\.(?:23[56789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(code)){assert(section.includes('gxt235PanelBack()'));assert(section.includes('gxt235NativePrevious()'));}else{assert(section.includes('gxt230BackParent(view)'));assert(section.includes('openNavPanel()'));}});
}
if(/@version\s+(?:1\.9\.(?:23[56789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(code)){
 test('route ticket requires the exact target and returns to original snapshot',()=>{
  const store={},loc={href:'https://example.invalid/list',hash:'',assign(h){this.href=h;this.hash=new URL(h).hash}},hist={state:{},replaceState(st,_,url){this.state=st;loc.href=url;loc.hash=new URL(url).hash}};
  const routeCtx=vm.createContext({URL,Date,location:loc,history:hist,document:{referrer:''},root:{style:{display:'flex'}},view:{type:'cat'},scanning:false,handoffBusy:false,foreignLease:()=>false,pendingReads:new Set(),gxt227FlushScrollPass(){},flushPendingReads(){},gxt226SavePanel(){},gxt222Snapshot:()=>({view:{type:'cat',catId:'c'},scroll:123}),leaseToken:()=> 'fixture-token',sourceFromUrl:()=> 'example',GM_getValue:(k,d)=>store[k]??d,GM_setValue:(k,v)=>store[k]=v});
  vm.runInContext(take('  const GXT235_RETURN=','  function gxt233NativeBack(){'),routeCtx);
  assert(vm.runInContext("gxt235StartBrowse('https://other.invalid/results')",routeCtx));
  assert.equal(loc.hash,'#gxt235-return-fixture-token');vm.runInContext('gxt235ReadRoute()',routeCtx);
  assert.equal(hist.state.gxt235Return,'fixture-token');
  if(/@version\s+(?:1\.9\.(?:23[6789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(code)){let resumed;routeCtx.sourceFromUrl=()=> 'avsox';routeCtx.gxt222ResumeSnapshot=x=>resumed=x;const before=loc.href;assert(vm.runInContext('gxt236RestoreNavigation()',routeCtx));assert.equal(resumed.scroll,123);assert.equal(loc.href,before);routeCtx.sourceFromUrl=()=> 'example';}
  const back=vm.runInContext('gxt235NativePrevious()',routeCtx);assert.equal(back,'https://example.invalid/list#gxt235-return-resume-fixture-token');
  loc.assign(back);const restored=vm.runInContext('gxt235ReadRoute()',routeCtx);assert.equal(restored.scroll,123);assert.equal(restored.view.catId,'c');
  loc.assign('https://unrelated.invalid/list#gxt235-return-resume-fixture-token');assert.equal(vm.runInContext('gxt235ReadRoute()',routeCtx),null);
 });
 test('category drag pointer path saves actual DOM order, no menu on drag, normal scroll on short swipe',()=>{
  const rows=[],handlers={},timers=new Map(),saved=[],menu=[],opened=[];let next=0;
  const parent={querySelectorAll(q){return q.includes('data-key')?rows.map(r=>r.name):[...rows]},insertBefore(row,before){const i=rows.indexOf(row);if(i>=0)rows.splice(i,1);rows.splice(before?rows.indexOf(before):rows.length,0,row)}};
  for(const key of ['a','b','c']){
   const row={parentElement:parent,isConnected:true,classList:{add(){},remove(){}},getBoundingClientRect(){return {top:rows.indexOf(row)*60,height:60}},after(other){parent.insertBefore(other,row.nextElementSibling)},get nextElementSibling(){return rows[rows.indexOf(row)+1]||null},get nextSibling(){return this.nextElementSibling}};
   row.name={isConnected:true,contains(n){return n===this},dataset:{key},closest(q){return q==='.gxt235-sort-title'?this:q==='.gxt-name-row'?row:null},setPointerCapture(){},releasePointerCapture(){}};rows.push(row);
  }
  const body={scrollTop:100,getBoundingClientRect:()=>({top:0,bottom:400})};
  const gest=vm.createContext({Date,Math,view:{type:'cat',catId:'c'},bodyEl:body,window:{addEventListener:(k,f)=>(handlers[k]??=[]).push(f)},setTimeout:f=>(timers.set(++next,f),next),clearTimeout:i=>timers.delete(i),requestAnimationFrame:()=>++next,cancelAnimationFrame(){},gxt233OrderSave:(c,keys)=>(saved.push([c,Array.from(keys)]),true),toast(){},gxt223WatchMenu:k=>menu.push(k),gxt223ManagementTarget:()=>null,navigator:{},PointerEvent:function(){},onRootClick:e=>opened.push(e.target.dataset.key)});
  vm.runInContext(take('  function gxt223BindManagement(hide){','  function gxt221Modal(')+'\ngxt223BindManagement(()=>{});',gest);
  const name=rows[0].name,fire=(k,y)=>{const e={target:name,pointerType:'touch',pointerId:1,isPrimary:true,button:0,clientX:10,clientY:y,cancelable:true,preventDefault(){},stopPropagation(){},stopImmediatePropagation(){this.stopped=true}};for(const fn of handlers[k]||[])fn(e);return e};
  fire('pointerdown',20);for(const fn of [...timers.values()])fn();fire('pointermove',165);fire('pointerup',165);
  assert.deepEqual(rows.map(r=>r.name.dataset.key),['b','c','a']);assert.deepEqual(saved,[['c',['b','c','a']]]);assert.equal(menu.length,0);assert(fire('click',165).stopped);
  fire('pointerdown',165);fire('pointermove',125);fire('pointerup',125);assert(body.scrollTop>100);assert.equal(saved.length,1);
  fire('pointerdown',165);for(const fn of [...timers.values()])fn();fire('pointerup',165);assert.deepEqual(menu,['a']);
  if(code.includes('shortTap={name:')){fire('pointerdown',165);fire('pointerup',165);assert.deepEqual(opened,['a']);assert(fire('click',165).stopped);fire('pointerdown',165);fire('pointerup',165);assert.deepEqual(opened,['a','a']);}
 });
}
console.log('PASS '+n+' management regression scenarios');

