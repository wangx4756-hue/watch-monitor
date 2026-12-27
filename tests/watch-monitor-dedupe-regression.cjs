/* 246: execute actual native list grouping/replacement/visibility code with synthetic DOM.
   The companion Chromium regression additionally checks computed CSS when browser installed. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
const store=new Map(),u='https://1337x.to/search/demo/1/',gm=(k,v)=>store.get(k)??v;
let rows=[],walks=0;const location=new URL(u),document={querySelectorAll:q=>q==='table.table-list tbody tr'?rows:[],createElement:()=>new El()};
class El{
 constructor(text=''){this.textContent=text;this.dataset={};this.attrs=new Map();this.values=new Map();this.classList={values:new Set(),contains:k=>this.classList.values.has(k),add:k=>this.classList.values.add(k)};this.style={setProperty:(k,v,p='')=>this.values.set(k,[v,p]),getPropertyValue:k=>this.values.get(k)?.[0]||'',getPropertyPriority:k=>this.values.get(k)?.[1]||'',removeProperty:k=>this.values.delete(k)};}
 setAttribute(k,v){this.attrs.set(k,String(v))}getAttribute(k){return this.attrs.get(k)??null}hasAttribute(k){return this.attrs.has(k)}removeAttribute(k){this.attrs.delete(k)}remove(){}insertAdjacentElement(){}
}
function row(id,title,size='1 GB'){
 const tr=new El(),a=new El(title),cell=new El(),sz=new El(size),date=new El('Dec. 25th'),seeds=new El('5');
 a.setAttribute('href','/torrent/'+id+'/fixture/');a.closest=()=>cell;
 tr.querySelector=(q)=>q.includes('a:')||q.includes('a[')||q.includes('gxt-readable-title')?a:q==='td.name'?cell:q==='td.size'?sz:q==='td.coll-date'?date:q==='td.seeds'?seeds:null;
 tr.querySelectorAll=()=>[];tr.nextElementSibling=null;tr.a=a;tr.sz=sz;return tr;
}
const ctx=vm.createContext({URL,Date,document,location,console,GM_getValue:gm,GM_setValue:(k,v)=>store.set(k,v),gxt236RowSize:r=>r.sizeBytes||Number.parseFloat(r.size||0)*(/GB/i.test(r.size||'')?1e9:1e6),gxt228Key:()=>'',GXT236_PREFIX:'gxt236-resource:',gxt236Valid:r=>r?.status==='ready',gxt241Rejected:()=>false,loadState:()=>({items:{}}),previewUploader:()=>'',previewSession:null,nativeRows:new WeakMap(),listRowInfo:new WeakMap(),initNativeListBatches:()=>{},gxt245StartWalk:()=>walks++});
vm.runInContext(take('  function gxt244EnTitle','  function qualityTitleKey')+take('  function resolutionValues','  function filmCodeKey')+take('  function previewDetail','  // One row per result')+take('  function isOwnPreviewRow','  function dedupePreviewRows')+take('  const gxt245OriginalRows','  function gxt245StartWalk'),ctx);
const run=(fn,...a)=>{ctx.args=a;return vm.runInContext(fn+'(...args)',ctx)};
const t=(day,name,q='')=>'DemoSeries 26 12 '+day+' '+name+' '+q+' MP4-WRB [XC]';
const shown=()=>rows.filter(r=>r.style.getPropertyValue('display')!=='none');
const actual=r=>r.a.getAttribute('data-gxt-href')||r.a.getAttribute('href');
const paint=()=>{vm.runInContext('gxt245LastPaint=0;gxt245PaintNative()',ctx)};
let total=0;function test(n,f){f();console.log('PASS',n);total++}
test('same page actual hidden style, exact version winner, distinct parts, unknown and only low retained',()=>{
 rows=[row(101,t('19','Alice Example Adventure','480p'),'500 MB'),row(102,t('19','Alice Example Adventure','2160p'),'3 GB'),row(103,t('19','Alice Example Adventure','1080p'),'2 GB'),row(104,t('19','Alice Example Adventure','2160p'),'4 GB'),row(105,t('19','Alice Example Adventure'),'8 GB'),row(106,t('21','Bob Example Museum 2','2160p')),row(107,t('21','Bob Example Museum 2','1080p')),row(108,t('22','Unique Unlabeled Story')),row(109,t('23','Two Unknown Versions'),'1 GB'),row(110,t('23','Two Unknown Versions'),'2 GB'),row(111,t('24','Only Low Version','480p')),row(112,t('19','Alice Example Adventure Part 2','1080p')),row(115,'Undated Distinct Story'),row(115,'Undated Distinct Story')];
 paint();
 assert.equal(shown().length,7);
 assert(actual(shown()[0]).includes('/104/'));assert(shown()[0].a.textContent.includes('2160p'));
 assert(actual(shown().find(r=>r.a.textContent.includes('Two Unknown'))).includes('/110/'));
 assert(shown().some(r=>r.a.textContent.includes('Unique Unlabeled')));
 assert(shown().some(r=>r.a.textContent.includes('Only Low Version')));
 assert(shown().some(r=>r.a.textContent.includes('Part 2')));
 for(const r of rows.filter(r=>!shown().includes(r))){assert.equal(r.getAttribute('data-gxt-res-hidden'),'1');assert.equal(r.style.getPropertyPriority('display'),'important');}
 paint();assert.equal(shown().length,7);
});
test('visibility wins mobile force-display and previous inline display is restored',()=>{
 const r=new El();r.style.setProperty('display','block','important');r.className='gxt-preview-row';
 run('gxt246SetHidden',r,true);assert.equal(r.style.getPropertyValue('display'),'none');assert.equal(r.style.getPropertyPriority('display'),'important');
 run('gxt246SetHidden',r,true);run('gxt246SetHidden',r,false);assert.equal(r.style.getPropertyValue('display'),'block');assert.equal(r.style.getPropertyPriority('display'),'important');
 assert(!r.hasAttribute('data-gxt-res-hidden'));
 assert(src.includes('html.gxt-list-mode body table.table-list tbody tr[data-gxt-res-hidden="1"][data-gxt-res-hidden="1"]'));
});
test('replacement deferral keeps actual high row rather than hiding it',()=>{
 rows=[row(301,t('20','Pending Preview Story','480p'),'400 MB'),row(302,t('20','Pending Preview Story','2160p'),'4 GB')];ctx.previewSession={running:true};paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/302/'));ctx.previewSession=null;paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/302/'));
});
test('cross-page high result upgrades earliest visible row and later copy is hidden; unique unknown survives',()=>{
 rows=[row(401,t('27','Later Page Winner','480p'),'400 MB')];paint();
 const high={source:'1337x',region:'en',id:'402',url:'https://1337x.to/torrent/402/fixture/',title:t('27','Later Page Winner','2160p'),size:'5 GB'};
 run('gxt245IndexScanPage','https://1337x.to/search/demo/2/',[high],true,'');paint();assert(actual(rows[0]).includes('/402/'));assert(rows[0].a.textContent.includes('2160p'));
 ctx.location=new URL('https://1337x.to/search/demo/2/');rows=[row(402,high.title,'5 GB'),row(403,t('28','Second Page Unique'))];paint();assert.equal(shown().length,1);assert(actual(shown()[0]).includes('/403/'));
});
test('isolated later page does not hide unique-to-view work using incomplete earlier scope',()=>{
 const rec={source:'1337x',region:'en',url:'https://1337x.to/torrent/501/fixture/',title:t('27','Later Page Winner','2160p')};
 const id=run('gxt245WorkId',rec),p=run('gxt245PagePlan',{2:[id]},3,[rec]);assert.equal(p[0].hidden,false);
});
test('adjacent pages with identical work but different release IDs are not a repeated response',()=>{
 const p1='https://1337x.to/search/repeat/1/',p2='https://1337x.to/search/repeat/2/',a={source:'1337x',region:'en',id:'601',url:'https://1337x.to/torrent/601/fixture/',title:t('29','Same Work Different Release','480p')},b={...a,id:'602',url:'https://1337x.to/torrent/602/fixture/',title:t('29','Same Work Different Release','2160p')};
 run('gxt245IndexScanPage',p1,[a],true,p2);run('gxt245IndexScanPage',p2,[b],true,'');
 const state=run('gxt245ReadPages',run('gxt245PageIdentity',p1).scope);
 assert.equal(state.pages[1][0],state.pages[2][0]);assert.notEqual(state.releaseIds[1][0],state.releaseIds[2][0]);
 assert(src.includes('same=before.releaseIds?.[current.page-1]'));
});
console.log('PASS '+total+' dedupe DOM-integration scenarios');
