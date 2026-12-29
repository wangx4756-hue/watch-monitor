
/* 2.0.18-grok focused regressions. Synthetic only. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
assert.match(src,/\/\/ @name\s+1337x & JAVDB 本地新种监控导航$/m);
assert.match(src,/\/\/ @version\s+2\.0\.21-review/);
assert.match(src,/\/\/ @updateURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.21-review\/watch-monitor\.user\.js/);
assert.match(src,/\/\/ @downloadURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.21-review\/watch-monitor\.user\.js/);
assert(!/\/\/ @name\s+.*\(Grok\)/.test(src));
const gm=new Map();
class RequestError extends Error{}
const ctx=vm.createContext({URL,Date,console,RequestError,location:{href:'https://javstore.net/search?q=HEYZO',hostname:'javstore.net',pathname:'/search'},GM_getValue:(k,v)=>gm.get(k)??v,GM_setValue:(k,v)=>gm.set(k,v),sourceFromUrl:()=>'',resolutionValues:t=>new Set([...String(t).matchAll(/\b(480|720|1080|1440|2160|4320)p\b/g)].map(m=>Number(m[1]))),btsowPageUrl:q=>q});
vm.runInContext(take('  // JVS2017_START','  // JVS2017_END'),ctx);
vm.runInContext(take('  function partMarker(title)','  function duplicateTitleKey')+take('  function validMagnetUri(value){','  function downloadAvailability(')+take('  function gxt244EnTitle','  function qualityTitleKey')+take('  // 1.9.228: a supplemental lookup','  function gxt228Visible(node){'),ctx);
const call=(n,...a)=>{ctx.args=a;return vm.runInContext(n+'(...args)',ctx)};
let n=0;const test=(name,fn)=>{fn();n++;console.log('PASS',name)};
const jp=(title,extra={})=>({source:'avsox',region:'jp',title,...extra});
const mag=(title,extra={})=>({source:'sukebei',title,...extra});
test('flags 4/5 on since 2.0.19, cover replace stays off',()=>{
  const flags=vm.runInContext('JVS2018_FLAGS',ctx);
  assert.equal(flags.jvs4Slot,true);assert.equal(flags.avsoxExtraStills,true);assert.equal(flags.avsoxCoverReplace,false);
});
test('minimal uncensored filename passes when studio agrees',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('122726-001 Caribbeancom Example Title Here'),mag('122726-001.mp4'),'magnet').ok,true);
  assert.equal(call('gxt239MatchEvidence',jp('122626_001 一本道 Example'),mag('122626_001.mp4'),'magnet').ok,true);
});
test('1pondo underscore vs caribbean hyphen still hard-drops',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('122626_001 一本道 Example'),mag('122626-001 caribbeancom'),'magnet').ok,false);
  assert.equal(call('gxt239MatchEvidence',jp('122626_001'),mag('122626-001'),'magnet').ok,false);
});
test('siteTitle merges when dn is minimal code',()=>{
  const r=call('gxt239MatchEvidence',jp('Caribbeancom 122726-001 長いタイトルです'),mag('122726-001.mp4',{siteTitle:'Caribbeancom 122726-001 長いタイトルです'}),'magnet');
  assert.equal(r.ok,true);
});
test('single-side omitted volume or part is not a segment conflict',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('HEYZO-4010 アジハメ！！Vol.34'),mag('HEYZO-4010.mp4'),'magnet').ok,true);
  assert.equal(call('gxt239MatchEvidence',jp('ABC-123 Title Part 1'),mag('ABC-123 Title'),'magnet').ok,true);
});
test('Vol spacing and part label variants normalize',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('HEYZO-0233 スカイエンジェルVol.128 後編'),mag('HEYZO-0233 スカイエンジェル Vol.128 後编'),'magnet').ok,true);
  assert.equal(call('gxt239MatchEvidence',jp('HEYZO-0233 スカイエンジェルVol.128 後編'),mag('HEYZO-0233 スカイエンジェル Vol.128 第 2 部分'),'magnet').ok,true);
});
test('harmless edition tags do not reject matching codes',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('HEYZO-1000 title uncut'),mag('HEYZO-1000 title remastered'),'magnet').ok,true);
  assert.equal(call('gxt239MatchEvidence',jp('ABC-123 title'),mag('ABC-123 trailer'),'magnet').ok,false);
});
test('MASSAGE 18歳 is not a second catalog code',()=>{
  assert.equal(call('gxt228Identity',jp('HEYZO-4033 JAPANESE STYLE MASSAGE 18歳の')).id,'heyzo:4033');
  assert.equal(call('gxt239MatchEvidence',jp('HEYZO-4033 JAPANESE STYLE MASSAGE 18歳の'),mag('HEYZO-4033 JAPANESE STYLE MASSAGE 18歳の'),'magnet').ok,true);
});
test('disc conflict stays rejected',()=>{
  assert.equal(call('gxt239MatchEvidence',jp('ABC-123 Disc 1'),mag('ABC-123 Disc 2'),'magnet').ok,false);
});
test('JVS unknown release preserves order despite listing dates',()=>{
  const rows=[{id:'a',date:'2020-01-01'},{id:'b',date:'2026-12-01'},{id:'c',date:'2026-12-01'},{id:'d',date:''}];
  const out=call('jvs2018SortDateDesc',rows).map(r=>r.id);
  assert.equal(out.join(','),'a,b,c,d');
});
test('JVS page urls pin series query on pages 1-5',()=>{
  for(let p=1;p<=5;p++){
    const u=new URL(call('jvs2018PinSeries','https://javstore.net/search?page='+p,'HEYZO','jvsunc'));
    assert.equal(u.searchParams.get('q'),'HEYZO');
    assert.equal(u.searchParams.get('query'),'HEYZO');
    assert.equal(u.searchParams.get('gxtjvs'),'jvsunc');
    if(p>1)assert.equal(u.searchParams.get('page'),String(p));
  }
});
test('HEYZO pixhost collage host is accepted by detail parser',()=>{
  const block=take('  function jvs2017DetailInfo','  function jvs2017Parse');
  assert(block.includes('pixhost'));
  assert(src.includes('blogjav.net'));
});
test('lightbox and master toggle hooks exist',()=>{
  assert(src.includes('japanLightbox'));
  assert(!src.includes('function jvs2018Lightbox'));
  assert(src.includes('jvs2018LockTitleWidth'));
});
test('JVS sources stay on AVSOX magnet pipeline',()=>{
  assert(src.includes("['avsox','jvsunc','jvscen','javdb']"));
});
test('JVS pager has first last and jump and pins series',()=>{
  assert(src.includes("mk('首页',1,"));
  assert(src.includes("mk('末页',total,"));
  assert(src.includes('data-jvs2018-jump')||src.includes('jvs2018Jump'));
  assert(src.includes('gotoAvsoxPlainPage'));
  assert(src.includes('jvs2017PageUrl(page)'));
});
test('JVS uncensored and censored series lists are separated',()=>{
  assert(src.includes("jvsChoice==='jvsunc'||jvsChoice==='jvscen'"));
});
console.log('FOCUSED',n);
