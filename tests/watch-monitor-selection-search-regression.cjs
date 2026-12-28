// Offline checks for 1.9.225. Never accesses a live website.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{let i=code.indexOf(a),j=code.indexOf(b,i+1);assert(i>=0&&j>i,a);return code.slice(i,j)};
class El{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.textContent='';this.value='';this.dataset={};}
 append(e){this.children.push(e)}
 addEventListener(t,fn){this.events[t]=fn}
 fire(t='click'){this.events[t]?.({preventDefault(){},key:'Enter'})}
}
let dialog,source='1337x',native=true,en=true;
const ctx=vm.createContext({document:{createElement:t=>new El(t)},gxt221Modal:(title,onClose)=>{dialog=new El('card');return {card:dialog,dismiss:()=>onClose()}},gxt221KeywordInput:name=>Object.assign(new El('input'),{value:name}),toast:()=>{},isEnSite:()=>en,nativeListPage:()=>native,sourceFromUrl:()=>source});
vm.runInContext(take('  // 1337 native in-site series/person search only.','  function paintNavTitles(){')+take('  function gxt225SelectionPosition(','  function initSelectionWatchShortcut(){'),ctx);
function run(name,...args){ctx.args=args;return vm.runInContext(name+'(...args)',ctx)}
const words=(title,watch=[])=>JSON.parse(JSON.stringify(run('gxt225NativeWords',title,watch)));
const person=name=>({name,catId:'en_actress'}),series=name=>({name,catId:'en_series'});
const tests=[];const test=(name,fn)=>tests.push([name,fn]);
test('series excludes date with spaced numeric format',()=>assert.equal(words('ExampleSeries 26 11 10 Bridgett Is Back In Bedroom 1080p').series,'ExampleSeries'));
test('single name stops at sentence word',()=>assert.deepEqual(words('ExampleSeries 26 11 10 Bridgett Is Back In Bedroom 1080p').people,['Bridgett']));
test('single name stops at title descriptors',()=>assert.deepEqual(words('ExampleSeries 26 11 01 Juliet Busty Redhead Audition 1080p').people,['Juliet']));
test('hyphenated names and one-letter surname initial',()=>{assert.deepEqual(words('ExampleSeries 26 10 20 Alice-Upton Bedroom Fun 1080p').people,['Alice Upton']);assert.deepEqual(words('ExampleSeries 26 10 07 Katie S 1080p').people,['Katie S'])});
test('dot-separated release uses exact series and ignores metadata',()=>{const result=words('Example.Series.2026.11.10.Jane.Doe.Bedroom.1080p.MP4');assert.equal(result.series,'Example Series');assert.deepEqual(result.people,['Jane Doe'])});
test('two distinct people and one name per candidate',()=>assert.deepEqual(words('ExampleSeries 26-11-10 Jane Doe & Alice Brown - Morning Story 720p').people,['Jane Doe','Alice Brown']));
test('three names cycle in source order, no duplicate candidate',()=>assert.deepEqual(words('ExampleSeries 26_11_10 Jane Doe, Alice Brown and Mary Stone 1080p').people,['Jane Doe','Alice Brown','Mary Stone']));
test('known names take precedence over generic inference',()=>{const watch=[person('Jane Doe Smith'),person('Alice Brown')];assert.deepEqual(words('ExampleSeries 26 11 10 Jane Doe Smith and Alice Brown Morning 1080p',watch).people,['Jane Doe Smith','Alice Brown'])});
test('known name aliases resolve to canonical name, with boundary check',()=>{const a={...person('Jane Doe'),sourceKeywords:{1337:'Janie D'}};assert.deepEqual(words('ExampleSeries 26 11 10 Janie D Is Back 1080p',[a]).people,['Jane Doe']);assert.deepEqual(words('Unstructured title Janie Dazzle',[a]).people,[])});
test('known series is canonical; unknown unstructured release does not invent names',()=>{assert.equal(words('ExampleSeries 26 11 10 Jane Doe 720p',[series('Example Series')]).series,'Example Series');assert.deepEqual(words('Unstructured title with no date or known person'),{series:'',people:[]})});
test('do not turn scene conjunction into another name',()=>assert.deepEqual(words('ExampleSeries 26 11 10 Jane Doe Is Back and Alice Story 720p').people,['Jane Doe']));
test('scope covers 1337 and avsox series and person buttons',()=>{const item={url:'https://example.invalid/torrent/1',row:{closest:()=>null}};assert(run('gxt225NativeScope',item,'series'));assert(run('gxt225NativeScope',item,'person'));assert(!run('gxt225NativeScope',item,'default'));source='avsox';assert(run('gxt225NativeScope',item,'person'));source='1337x';native=false;assert(run('gxt225NativeScope',item,'person'));native=true;source='javdb';assert(!run('gxt225NativeScope',item,'person'));source='1337x';assert(run('gxt225NativeScope',{...item,row:{closest:()=>({})}},'person'))});
test('person dialog rotates candidates and returns edited value',async()=>{const host={dataset:{}};let pending=run('gxt225PersonDialog',['Jane Doe','Alice Brown','Mary Stone'],host);const input=dialog.children[0],line=dialog.children[2];assert.equal(input.value,'Jane Doe');line.children[1].fire();assert.equal(input.value,'Alice Brown');line.children[2].fire();assert.equal(input.value,'Mary Stone');line.children[0].fire();assert.equal(input.value,'Jane Doe');input.value='Jane Corrected';line.children[3].fire();assert.equal(await pending,'Jane Corrected');pending=run('gxt225PersonDialog',['Jane Doe','Alice Brown','Mary Stone'],host);assert.equal(dialog.children[0].value,'Alice Brown');dialog.children[2].children[3].fire();assert.equal(await pending,'Alice Brown')});
test('single candidate is used directly with no next-person button',async()=>{const promise=run('gxt225PersonDialog',['Katie S'],{dataset:{}});assert.equal(dialog.children[0].value,'Katie S');assert.equal(dialog.children[2].children.length,1);dialog.children[2].children[0].fire();assert.equal(await promise,'Katie S')});
test('selection toolbar near title with 56px clearance and edge fallback',()=>{const p=run('gxt225SelectionPosition',{left:20,top:60,bottom:100},null,360,640,200,54);assert.equal(p.left,20);assert.equal(p.top,156);assert.equal(run('gxt225SelectionPosition',{top:560,bottom:600},null,360,640,200,54).top,450);const v=run('gxt225SelectionPosition',{left:310,top:80,bottom:120},{offsetLeft:20,offsetTop:30,width:320,height:500},360,640,200,54);assert.equal(v.left,132);assert.equal(v.top,176)});
test('native held links explicitly remove decoration, generic search stays unchanged',()=>{assert(code.includes("anchor.style.setProperty('text-decoration','none','important')"));assert(code.includes('if(!anchor||isBt4gSite()||isBtsowSite())return;'));assert(code.includes("const word=[series[0],dates[0]||''].filter(Boolean).join(' ');"));assert(code.includes("await gxt225PersonDialog(words.people,host)"));});
(async()=>{for(const [label,fn] of tests){await fn();console.log('PASS',label)}console.log('PASS '+tests.length+' selection and native search regression scenarios')})().catch(e=>{console.error(e);process.exitCode=1});
