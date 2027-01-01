/* 2.0.20-grok: JetM.TV first image must not wait for four-slot enrichment. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
let n=0;const test=(name,fn)=>Promise.resolve().then(fn).then(()=>{n++;console.log('PASS',name)});

(async()=>{
await test('header stays original name and points at v2.0.22-review',()=>{
  assert.match(src,/\/\/ @name\s+1337x & JAVDB 本地新种监控导航$/m);
  assert.match(src,/\/\/ @version\s+2\.0\.55-grok\b/);
  assert.match(src,/\/\/ @updateURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.55-grok\/watch-monitor\.user\.js/);
  assert.match(src,/\/\/ @downloadURL\s+https:\/\/raw\.githubusercontent\.com\/wangx4756-hue\/watch-monitor\/v2\.0\.55-grok\/watch-monitor\.user\.js/);
});

await test('lookups return slot 1 without awaiting four-slot enrichment',()=>{
  const fast=take('  async function fb2015FastLookup','  const fb2015FastFlights');
  const look=take('  async function fb2012Lookup','  function fb2012Eligible');
  const pref=take('  async function fb2019PreferOfficial','  async function fb2015FastLookup');
  assert(!fast.includes('await fb2018WithCollage'),'fast lookup still waits for collage');
  assert(!look.includes('await fb2018WithCollage'),'lookup still waits for collage');
  assert(!pref.includes('await fb2018WithCollage'),'prefer official still waits for collage');
  assert(fast.includes('fb2020FirstOnly'));
  assert(look.includes('fb2020FirstOnly'));
  const bg=take('  async function fb2020EnrichKey','  function fb2020Schedule');
  assert(bg.includes('await fb2018WithCollage'));
  assert(src.includes('if(fb2020EnrichActive<2)'));
  assert(src.includes('fb2020ScheduleCell(item,extra)'));
  assert(src.includes("fb2020Schedule({kind:'slot'"));
});

await test('cold lookup returns official cover before slow collage finishes',async()=>{
  const block=take('  // 2.0.20: first paint returns slot 1 only.','  async function fb2019PreferOfficial')+'\n'+take('  async function fb2019PreferOfficial','  function fb2015Shown');
  const lookup=take('  async function fb2012Lookup','  function fb2012Eligible');
  let collageCalls=0, release, enabled=true;
  const gate=new Promise(r=>release=r);
  const official={src:'https://t1.jacquieetmicheltv.net/media/cover.jpg',fallback2012:true,fb2016Source:'official',link:'https://www.jacquieetmicheltv.net/fr/content/abc/x'};
  const store=new Map();
  const ctx=vm.createContext({
    console,Date,Promise,setTimeout,Map,Set,
    FB2012_CONFIG:{enabled:true},
    fb2012Normalize:()=>({key:'k1',yy:'26',mm:'12',dd:'21',series:'JacquieEtMichelTV'}),
    fb2012TitleText:item=>item.title,
    fb2016IsPack:()=>false,
    fb2012CacheRead:key=>store.has(key)?store.get(key):null,
    fb2012CacheWrite:(key,images)=>{store.set(key,images.map(x=>({...x})));},
    fb2016LocalIndex:()=>[],
    fb2016OfficialFast:async()=>({images:[{...official}]}),
    fb2015Enrich:async(_item,info)=>info,
    fb2012Flights:new Map(),
    fb2019IsVideo:src=>/\.(?:mp4|webm|m3u8)(?:$|\?)/i.test(String(src||'')),
    fb2018WithCollage:async(_info,base)=>{collageCalls++;await gate;return [{...base[0],fb2019Four:true},{src:'https://xx0day.com/still.jpg',type:'sample',fb2019Four:true},{src:'https://xx0day.com/sheet.jpg',type:'full',fb2018Collage:true,fb2019Four:true}];},
    fb2016OffWaiting:[],
    window:{innerHeight:800},
    fb2012Eligible:()=>true,
    gxt2029CanAutoBackfill:()=>enabled,
    gxt200PreviewList:x=>x,
    gxt201PreviewIdentity:()=> '1337x:1',
    gxt201PreviewData:()=>({preferred:''}),
    mode1337:()=> 'single',
    isSheet206:x=>x&&x.type==='full',
    index1337:()=>0,
    gxt200PreviewControls:()=>{}
  });
  vm.runInContext(block+'\n'+lookup+'\nthis.fb2015FastLookup=fb2015FastLookup;this.fb2012Lookup=fb2012Lookup;this.fb2020EnrichKey=fb2020EnrichKey;',ctx);
  const item={title:'JacquieEtMichelTV 26 12 21 Chouquette',scope:'en',source:'1337x'};
  const t0=Date.now();
  const first=await Promise.race([
    ctx.fb2015FastLookup(item),
    new Promise((_,rej)=>setTimeout(()=>rej(new Error('first image blocked')),800))
  ]);
  const dt=Date.now()-t0;
  assert.equal(first.length,1);
  assert.equal(first[0].src,official.src);
  assert(!first[0].fb2019Four);
  assert.equal(collageCalls,0,'collage started before first image returned');
  assert(dt<800);
  store.clear();
  enabled=false;
  assert.equal((await ctx.fb2012Lookup(item)).length,0);
  enabled=true;
  const second=await Promise.race([
    ctx.fb2012Lookup(item),
    new Promise((_,rej)=>setTimeout(()=>rej(new Error('lookup blocked')),800))
  ]);
  assert.equal(second.length,1);
  assert.equal(collageCalls,0);
  const enrich=ctx.fb2020EnrichKey({key:'k1',yy:'26',mm:'12',dd:'21'},second,0);
  await new Promise(r=>setTimeout(r,30));
  assert.equal(collageCalls,1);
  release();
  const full=await enrich;
  assert.equal(full.length,3);
  assert(full.every(x=>x.fb2019Four));
  assert(full.some(x=>x.fb2018Collage));
  const cached=store.get('k1');
  assert(cached.some(x=>x.fb2019Four));
});
console.log('FOCUSED',n);
})().catch(e=>{console.error(e);process.exit(1);});
