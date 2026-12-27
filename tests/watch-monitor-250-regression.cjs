const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
let tests=0;function test(name,fn){fn();console.log('PASS '+name);tests++;}
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs=new Map;this.parentElement=null;}
 setAttribute(n,v){this.attrs.set(n,v);}
 appendChild(el){el.remove();this.children.push(el);el.parentElement=this;return el;}
 remove(){if(this.parentElement){const p=this.parentElement;p.children=p.children.filter(x=>x!==this);this.parentElement=null;}}
 matches(s){return s==='tr'&&this.tag==='tr';}
 querySelectorAll(s){const direct=s.startsWith(':scope > ');s=s.replace(':scope > ','');const match=e=>s.split(',').some(q=>q.trim()===e.tag||/^\[([^\]]+)\]$/.test(q.trim())&&e.attrs.has(q.trim().slice(1,-1)));const found=[];for(const c of this.children){if(match(c))found.push(c);if(!direct)found.push(...c.querySelectorAll(s));}return found;}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
}
const ctx=vm.createContext({document:{createElement:t=>new El(t)},ensureRowStyle(){}});
vm.runInContext(take('  function gxt250ActionBar(host){','  function placeEnSave(c,host){'),ctx);
const barFor=vm.runInContext('gxt250ActionBar',ctx),keep=vm.runInContext('gxt250KeepActions',ctx);
const element=(tag,attr)=>{const e=new El(tag);if(attr)e.setAttribute(attr,'1');return e;};
test('legacy favorite and detail migrate out of download slot retaining exact nodes',()=>{
 const host=element('div'),slot=element('div','data-gxt-115-slot'),main=element('div','data-gxt-115-main'),save=element('button','data-gxt-en-save'),detail=element('button','data-gxt-detail');
 host.appendChild(slot);slot.appendChild(main);main.appendChild(save);main.appendChild(detail);const listener=()=>42;save.handler=listener;
 keep(host,slot);slot.remove();const replacement=element('div','data-gxt-115-slot');host.appendChild(replacement);
 const bar=barFor(host);assert.equal(bar.children.length,2);assert.equal(save.parentElement,bar);assert.equal(detail.parentElement,bar);assert.equal(save.handler,listener);assert.equal(barFor(host),bar);assert.equal(host.querySelectorAll('[data-gxt250-actions]').length,1);
});
test('table actions attach inside a valid cell, AVSOX controls survive close and reopen',()=>{
 const row=element('tr'),cell=element('td');row.appendChild(cell);assert.equal(barFor(row).parentElement,cell);
 const card=element('article'),slot=element('div','data-gxt-115-slot'),save=element('button','data-gxt-avsox-save');card.appendChild(slot);slot.appendChild(save);keep(card,slot);slot.remove();assert.equal(barFor(card).children[0],save);
 assert(src.includes('.gxt-avsox-row:not(.gxt-open) [data-gxt250-actions]'));
});
test('all independent controls use stable bar and replacement preserves legacy controls',()=>{
 for(const [a,b] of [['  function placeEnSave','  function placeList115'],['  function placeDetailButton','  function placeSukebeiDetail'],['  function avsoxPlainMagnet','  function ']]){if(b==='  function ')continue;assert(take(a,b).includes('gxt250ActionBar(host)'));}
 assert(take('  function avsoxPlainMagnet','  function avsoxPlain').includes('gxt250ActionBar(article)')||src.includes('const actions=gxt250ActionBar(article)'));
 assert(take('  function ensure115Control','  function existingMagnetControl').includes('gxt250KeepActions(item.row||item.cell,old)'));
});
test('title dates inherit font, status band wraps, toolbar update preserves download band',()=>{
 assert.match(src,/ :is\(\.gxt-title-date,\.gxt-avsox-date,\.gxt-sukebei-date\)\{[^}]*font-size:inherit!important/);
 assert.match(src,/\.gxt-rescue-card \[data-gxt-115-main\]\{[^}]*flex-flow:row wrap!important/);
 assert(take('  function addRowTools','  function moveRowToolsLast').includes('if(next)line.innerHTML=next.innerHTML'));
});
test('reference links are deferred until accessed and computed once per row',()=>{
 let calls=0;const context=vm.createContext({nativeIdentity:u=>({url:u,recognized:true}),rowIdentityKey:p=>p.url,collectionText:s=>s,rowScope:()=> 'en',sharedReferenceLinks:()=>{calls++;return ['link'];},keyOf:x=>x.key});
 vm.runInContext(take('  function rowLookup','  function nativeRowButton'),context);
 const lookup=vm.runInContext('rowLookup',context)({items:{},watchlist:[],keywordItems:{}},{items:{}});
 const r=lookup('https://example.test/1','Title',true);assert.equal(calls,0);assert.equal(r.links[0],'link');assert.equal(r.links[0],'link');assert.equal(calls,1);
});
test('picture toggle checks current mode once',()=>{const code=take('  function syncPicButton','  function showAll1337Images');assert.equal((code.match(/listPreviewOn\(\)/g)||[]).length,1);});
console.log('PASS '+tests+' new 250 regressions');
