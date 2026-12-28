/* 1.9.231 title and local magnet flags, offline synthetic fixtures. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'watch-monitor.user.js','utf8');
const take=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
class Anchor{
  constructor(href,title,classes=[]){this.attrs={href,title};this.textContent=title;this.dataset={};this.classes=new Set(classes);this.classList={add:n=>this.classes.add(n)};this.style={setProperty:(k,v)=>{this[k]=v}};this.events={};this.clicks=0;this.parentElement={};this.nextElementSibling=null}
  getAttribute(k){return this.attrs[k]??null} setAttribute(k,v){this.attrs[k]=String(v)} removeAttribute(k){delete this.attrs[k]}
  matches(sel){return sel.includes('.comments')&&(this.classes.has('comments')||this.classes.has('comment-count'))}
  querySelector(){return null}
  addEventListener(k,f){this.events[k]=f}
  click(){this.clicks++}
  insertAdjacentElement(_,el){this.nextElementSibling=el;el.remove=()=>{this.nextElementSibling=null}}
}
const location={href:'https://sukebei.nyaa.si/?q=example'};
const mag='magnet:?xt=urn:btih:'+'a'.repeat(40),invalid='magnet:?xt=urn:btih:abc';
const ctx=vm.createContext({URL,location,document:{createElement:()=>({dataset:{},setAttribute(){},matches:()=>true})},rowIdentityKey:p=>p?.id||'',nativeIdentity:u=>u?{id:u}:null,rowMagnet:row=>row?.magnet||'',magnetFromPageUrl:()=>'',gxt228StrictMagnet:v=>v===mag?v:''});
vm.runInContext(take('  function gxt231TitleHref(','  function holdListLink(')+take('  function gxt231KnownMagnet(','  function gxt231MarkMagnetRow('),ctx);
const call=(name,...args)=>{ctx.args=args;return vm.runInContext(name+'(...args)',ctx)};
let n=0;const test=(name,f)=>{f();console.log('PASS',name);n++};
const row=a=>({querySelectorAll:()=>a});
test('Sukebei actual title wins over comment URL and wrong origin',()=>{const comment=new Anchor('/view/42#comments','12 comments'),wrong=new Anchor('https://example.invalid/view/42','wrong origin'),title=new Anchor('/view/42','Example real title');assert.equal(call('gxt231SukebeiTitle',row([comment,wrong,title])),title)});
test('comment class and fragment never become a selectable record title',()=>{const comment=new Anchor('/view/42','comment',['comments']),link=new Anchor('/view/42#comments','comment');assert.equal(call('gxt231SukebeiTitle',row([comment,link])),null)});
test('Sukebei permanent no-href title remains identifiable and accessible',()=>{const a=new Anchor('/view/42','Example title');assert(call('gxt231PlainTitle',a,a.getAttribute('href')));assert.equal(a.getAttribute('href'),null);assert.equal(call('gxt231TitleHref',a),'/view/42');assert.equal(call('gxt231SukebeiTitle',row([a])),a);assert.equal(a.dataset.gxt231Key,'1');assert.equal(a['user-select'],'text');assert.equal(a['text-decoration'],'none');assert.equal(a.getAttribute('role'),'button');a.events.keydown({key:'Enter',preventDefault(){}});assert.equal(a.clicks,1)});
test('repeated initialization keeps href removed and keyboard listener single',()=>{const a=new Anchor('/view/42','Example title');call('gxt231PlainTitle',a,'/view/42');const original=a.events.keydown;call('gxt231PlainTitle',a,'/view/42');assert.equal(a.events.keydown,original);assert.equal(a.getAttribute('href'),null)});
test('valid local magnet or exact cached magnet only; unknown or malformed hidden',()=>{assert(call('gxt231KnownMagnet',{magnet:mag},''));assert(!call('gxt231KnownMagnet',{magnet:invalid},''));assert(call('gxt231KnownMagnet',{},'/view/42',new Map([['/view/42',mag]])));assert(!call('gxt231KnownMagnet',{},'/view/43',new Map([['/view/42',mag]])))});
test('known magnet flag is idempotent, separate from title, removable',()=>{const a=new Anchor('/view/42','Example title');call('gxt231MagnetBadge',a,true);const badge=a.nextElementSibling;if(/@version\s+(?:1\.9\.(?:23[3456789]|(?:24[0123456789]|250|251|252))|2\.0\.\d+)\b/.test(src)){assert.equal(badge,null);return;}assert.equal(badge.textContent,'有磁力');assert.equal(a.textContent,'Example title');call('gxt231MagnetBadge',a,true);assert.equal(a.nextElementSibling,badge);call('gxt231MagnetBadge',a,false);assert.equal(a.nextElementSibling,null)});
test('page changes force title rebind and watcher is event driven',()=>{assert(src.includes("batch.index+=delta;applyNativeBatch(batch);nativeRowsDone=''"));assert(src.includes('gxt231TitleObserver.observe'));assert(src.includes("heldLink.dataset.gxt231Key!=='1'"));assert(src.includes("gxt231SukebeiTitle(tr)"));});
test('magnet badge path does not fetch; collapsed native records not queued',()=>{const section=take('  function gxt231MagnetIndex(','  function placeSharedFunctionButtons(');assert(!/fetchHtml\(|fetchWithTimeout\(|fetchDetailShared\(|GM_xmlhttpRequest\(/.test(section));const gate=take('  function visibleMagnetNodes(){','  async function startVisibleMagnets(){');assert(gate.includes("!native.classList.contains('gxt-func-open')"));});
console.log('PASS '+n+' title and local magnet regressions');

