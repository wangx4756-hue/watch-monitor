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
const listeners={},timers=new Map;let id=0,menus=[];
const context=vm.createContext({URL,root,document:{documentElement:html},window:{addEventListener:(t,f)=>(listeners[t]??=[]).push(f),getSelection:()=>({removeAllRanges(){}})},setTimeout:f=>(timers.set(++id,f),id),clearTimeout:i=>timers.delete(i),Date,cleanWatchKeyword:x=>String(x||'').trim(),watchKeyword:e=>e.keyword||e.name,sourceKeyword:(e,s)=>e.sourceKeywords?.[s]||e.keyword||e.name,entrySourceId:(s,e)=>s.choice,entrySiteLabel:()=> 'site'});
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
test('long press watch opens management and suppresses follow-up click only',()=>{fire('pointerdown',name);tick();assert.equal(menus.at(-1)[0],'watch');assert.equal(menus.at(-1)[1],name.dataset.key);assert(fire('click',name).stopped);assert(!fire('click',name).stopped)});
test('collection metadata long press manages but title selection remains native',()=>{const count=menus.length;fire('pointerdown',title);tick();assert.equal(menus.length,count);fire('pointerdown',meta);tick();assert.equal(menus.at(-1)[0],'saved');assert.equal(menus.at(-1)[1],'c1')});
test('second finger cancels pending long press',()=>{const count=menus.length;fire('pointerdown',name);fire('pointerdown',name,{pointerId:2,isPrimary:false});tick();assert.equal(menus.length,count)});
test('rename preserves fixed links and legacy page URL',()=>{const edit=take('  async function editWatch(key,directName){','  async function editExternal(action,index){');assert(edit.includes('updated.sourcePageUrls={...e.sourcePageUrls}'));assert(edit.includes('updated.pageUrl=e.pageUrl'))});
console.log('PASS '+n+' management regression scenarios');
