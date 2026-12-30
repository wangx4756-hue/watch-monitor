/* 2.0.19-grok focused regressions for the 8 approved items. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
let n=0;const test=(name,fn)=>{fn();n++;console.log('PASS',name)};

test('header: name unchanged, version and update URLs on v2.0.22-review',()=>{
  assert.match(src,/\/\/ @name\s+1337x & JAVDB 本地新种监控导航$/m);
  assert(!/\/\/ @name\s+.*\(Grok\)/.test(src));
  assert.match(src,/\/\/ @version\s+2\.0\.34-grok\b/);
  assert.match(src,/\/\/ @updateURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.34-grok\/watch-monitor\.user\.js/);
  assert.match(src,/\/\/ @downloadURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.34-grok\/watch-monitor\.user\.js/);
});

const gm=new Map();
class RequestError extends Error{}
const ctx=vm.createContext({URL,Date,console,RequestError,location:{href:'https://javstore.net/search?q=HEYZO',hostname:'javstore.net',pathname:'/search'},GM_getValue:(k,v)=>gm.get(k)??v,GM_setValue:(k,v)=>gm.set(k,v),sourceFromUrl:()=>'',previewSafeUrl:(v)=>/^https?:/i.test(String(v||''))?String(v):''});
vm.runInContext(take('  // JVS2017_START','  // JVS2017_END'),ctx);
vm.runInContext(take('  const FULL_SHEET_HINT=','  function sheetTag206'),ctx);
vm.runInContext(take('  function gxt229ImageType','  function gxt229MediaEntry'),ctx);
vm.runInContext(take('  function seriesTitleHit','  function filterSeriesPage'),ctx);
vm.runInContext(take('  function gxt2019PageWindow','  function gxt2019BuildPager'),ctx);
vm.runInContext('var JVS2018_FLAGS='+src.match(/JVS2018_FLAGS=({[^}]*})/)[1],ctx);
const call=(code,...a)=>{ctx.args=a;return vm.runInContext(code,ctx)};

test('4: four-slot flags on for JVS and AVSOX, cover replace stays off',()=>{
  const f=eval('('+src.match(/JVS2018_FLAGS=({[^}]*})/)[1]+')');
  assert.equal(f.jvs4Slot,true);assert.equal(f.avsoxExtraStills,true);assert.equal(f.avsoxCoverReplace,false);
});

test('1: series filter always runs on JVS search pages and keeps aliases',()=>{
  const load=take('  async function jvs2017Load','  function jvs2017Fetch');
  assert(load.includes('if(word)rows=jvs2018KeepKeyword(rows,word);'));
  assert(!load.includes('landed!==word'));
  const browse=take('  function jvs2017BrowseRows','  function jvs2017Mount');
  assert(browse.includes("jvs2017Route()==='search'&&keyword"));
  const rows=[{title:'1Pondo 一本道 090421_001'},{title:'カリビアンコム 092117-503'},{title:'DVDMS-230 一般'},{title:'Caribbeancom 100117-001'},{title:'加勒比 111117-536'}];
  assert.equal(call('jvs2018KeepKeyword(args[0],args[1])',rows,'Caribbeancom').map(r=>r.title).join('|'),'カリビアンコム 092117-503|Caribbeancom 100117-001|加勒比 111117-536');
  assert.equal(call('jvs2018KeepKeyword(args[0],args[1])',rows,'一本道').map(r=>r.title).join('|'),'1Pondo 一本道 090421_001');
});

test('2: collage cache key bumped',()=>{
  assert(src.includes("const JVS2017_CACHE='gxt-jvs2019-collage'"));
  const d=take('  function jvs2019CollageUrl','  function jvs2017Parse');
  for(const s of ['mp4','wmv','mkv','avi','_l','pixhost'])assert(d.includes(s),s);
});

test('3: sort prefers release date from catalog code, newest first, stable',()=>{
  const rows=[
    {id:'old',title:'Caribbeancom 092117-503',date:'2026-12-29'},
    {id:'new',title:'1Pondo 122626_001',date:'2017-01-01'},
    {id:'mid',title:'HEYZO 4000',date:'2024-05-05'},
    {id:'iso',title:'ABC-1 2025-01-02',date:''},
    {id:'tie',title:'HEYZO 4001',date:'2024-05-05'}
  ];
  assert.equal(call('jvs2018SortDateDesc(args[0])',rows).map(r=>r.id).join(','),'new,iso,old,mid,tie');
});

test('4: four slots = cover, up to 2 stills, collage marked full',()=>{
  const img=(s,type)=>({src:s,...(type?{type}:{})});
  for(const source of ['jvsunc','jvscen','avsox']){
    const out=call('jvs2018FourSlot(args[0],args[1])',[img('cover'),img('s1'),img('s2'),img('s3'),img('sheet','full')],source);
    assert.equal(out.slice(0,4).map(x=>x.src).join(','),'cover,s1,s2,sheet',source);
    assert.equal(out[3].type,'full');
    const few=call('jvs2018FourSlot(args[0],args[1])',[img('cover'),img('sheet','full')],source);
    assert.equal(few.map(x=>x.src).join(','),'cover,sheet');
  }
});

test('5: JetM four-slot builder and new cache store',()=>{
  assert(src.includes("const FB2012_STORE='gxt-preview-fallback-2019'"));
  const b=take('  async function fb2018WithCollage','  async function fb2015FastLookup');
  assert(b.includes('fb2019OfficialStills'));assert(b.includes('fb2019PostImages'));
  assert(b.includes("type:'full'"));assert(b.includes('fb2019Four:true'));
  assert(b.includes('fb2019IsVideo'));
});

test('6: unified pager helper used by JVS/AVSOX and panel lists',()=>{
  assert(src.includes('function gxt2019BuildPager('));
  assert(src.includes('gxt2019BuildPager({page,totalPages:total,hasNext'));
  assert(src.includes("mk('首页',1,"));assert(src.includes("mk('末页',total,"));
  assert(!src.includes('← 上一页</button><span>'),'old panel pager removed');
  assert(src.includes('jvs2017PageUrl(page)'),'JVS page jumps still pin series');
  const w=(p,t)=>call('gxt2019PageWindow(args[0],args[1])',p,t).join(',');
  assert.equal(w(1,50),'1,2,3,4,5');
  assert.equal(w(7,50),'5,6,7,8,9');
  assert.equal(w(50,50),'46,47,48,49,50');
  assert.equal(w(2,3),'1,2,3');
  assert.equal((src.match(/gxt2019PanelPagerHtml\(/g)||[]).length>=3,true);
});

test('7: middle button reuses #gxt-1337-mode and switches every bar',()=>{
  assert(!src.includes("master.id='gxt-preview-master2018'"));
  assert(!/id=['"]gxt-preview-master2018['"]/.test(src),'old master button element is never created');
  const set=take('  function setMode1337','  function index1337');
  assert(set.includes('[data-gxt1337-numbers],[data-jvs2017-numbers],[data-gxt200-preview-controls]'));
  assert(set.includes('bar.selectDefault(mode)'));
  assert(src.includes('mode.hidden&&!button.hidden&&japan2019'));
  const jvsBar=take('    if(numbered2017)bar.dataset.jvs2017Numbers','    // Extra source images');
  assert(jvsBar.includes('bar.selectDefault=mode=>'));
});

test('8: duplicate lightbox removed; Japan images use unified viewer',()=>{
  assert(!src.includes('function jvs2018Lightbox'));
  assert(src.includes('gxt221ImageViewer(image,jvs2018JapanImage(image))'));
  const sel=src.match(/const GXT221_IMAGES='([^']+)'/)[1];
  for(const s of ['#gxt-avsox-plain img','#gxt-avsox-own img','[data-jvs2017-native] img','a.movie-card img','.gxt-jp-card img'])assert(sel.includes(s),s);
});

test('13: panel viewport allows pinch zoom',()=>{
  assert(src.includes("meta.content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover'"));
});
console.log('FOCUSED',n);
