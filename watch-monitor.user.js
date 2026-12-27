// ==UserScript==
// @name         1337x & JAVDB 本地新种监控导航
// @namespace    local.gxt.monitor
// @version      1.9.247
// 1.9.247 1337统一作品身份、旧索引无损迁移、逐页更新与去重状态。
// 1.9.246 修复1337列表实际隐藏、未知画质保留、跨页代表条目与回归验证。
// 1.9.245 1337 跨页最佳版本索引、补全画质状态、触控与布局优化。
// 1.9.242 手动低负载预处理、候选对照及跨源大小解析。
// 1.9.238 候选诊断、明确选用原因、手动版本锁定。
// 1.9.237 有效结果统计、画质达标停止、大小证据与低清复查。
// 1.9.236 长期结果缓存、画质与大小比较、导航返回边界。
// 1.9.233 精简媒体查询、按已核实清晰度选择资源、手动验证、关注排序和返回入口。
// 1.9.231 原生标题永久解除链接、Sukebei 精确标题与分页补绑定、已知磁力轻量标记；不增加联网请求。
// 1.9.230 跨站补全修复：来源图片地址、站外列表接入、候选人工核实、分阶段诊断、备用源配置及返回层级。
// 1.9.229 跨站补全修复：日期编号与厂牌身份核对、最高分辨率、本站/补全来源、封面优先与按需全片预览。
// 1.9.228 按需跨站补图与补磁力：严格匹配、来源反馈、独立缓存、单任务队列、手动验证与回原页续查。
// 1.9.227 稳定性：区分触摸选字与短点、待确认展开、导航缩放、重复缺口止损、已读滑动合并与独立浏览来源。
// 1.9.226 已读提交凭证与跨站同步、刷新原位恢复、导航 viewport 隔离、选字近标题避让。
// 1.9.225 选字操作条与系统菜单分离，展开标题去下划线，1337 站内系列和人物搜索独立取词及多人切换。
// 1.9.224 关注名称直接去所选站点，未读数字打开未读；右侧及长按菜单保留完整本地库。
// 1.9.223 导航选字层级修复、长按关注/收藏管理、逐站独立入口与编辑保留。
// 1.9.222 跨站读取自动接续、保留导航位置、单次防循环、待确认记录展开核对。
// 1.9.221 选择文字快捷关注及搜索、图片查看、批量确认、统一搜索站点设置、按钮与扫描状态显示。
// 1.9.220 扫描质量：历史锚点保护、逐级补查、保守去重、待确认复核及质量报告。保留 1.9.219 UI 与原存储结构。
// 1.9.219 UI trial: cross-page shared styling; pale mint actions, consistent spacing and type; preserve storage and behavior.
// 1.9.218 搜索展开后的按钮改紧凑配色。115 大小不动。BTSOW / BT4G / Knaben 浅蓝，系列浅绿，人物浅紫。点法不变。
// 1.9.217 导航顶部直接显示当前站已保存的网址，不再只写「已保存的页面」。
// 1.9.216 导航里的列表不再按 10 条分页。关注、未读、最近浏览和站内结果一次列完。
// 1.9.215 整页只要还有没显示图的条目，按钮就是「显示图」，点一下预览图全开。全部都在显示图时才是「显示列表」。
// 1.9.214 有条目点开时按钮是「显示列表」，点一下全部收回标题。全是标题时按钮是「显示图」，点一下打开全部预览。
// 1.9.213 导航预览跟去站上用同一张图：先抄页面上已经显示的，没有再打开同一条详情页。不去改网站本身。
// 1.9.212 导航抓图改走网站搜索结果里的那张图。用番号对上条目，不再拿整页第一张图。
// 1.9.211 导航预览改用网站同一张图：页面上已有的封面，或 AVSOX 接口封面。不再自己判成没有预览图。
// 1.9.210 显示图和点开一条都会抓预览。BT4G、AVSOX 不再因为不是 1337 就直接显示没有图。
// 1.9.209 显示图给所有条目出预览图，显示列表只留标题。点开一条才抓这一条的图，并自动查磁力，有磁力变红。
// 1.9.208 显示图 / 显示列表是库列表的总开关。点开一条不取图，115 不自动查磁力。
// 1.9.207 显示图恢复成网站那个：只切换页面上已有的图，导航里不取图。
// 1.9.206 人物库默认只有标题。不点标题不出现任何按钮，没有图也不写「没有可用预览图」。显示图只切换图片，和网站一样。
// 1.9.205 AVSOX 上导航不点标题，查磁力、搜索、检索站不再露在外面。
// 1.9.204 115 和搜索跟网站一样，点开标题才出现。搜索是 BTSOW / BT4G / 系列 / 人物，不是站外链接。
// 1.9.203 115 旁边是搜索，不是检索站。检索站仍在展开后的那一排。
// 1.9.202 没点显示图不抓预览。115 跟详情页放一排，不用展开也能点。
// 1.9.201 点「去某某站」直接打开那个站的导航，不用再点一次导航。
// 1.9.200 导航里的红 115 被面板把点击吃掉了，现在和站上一样交给磁力。
// 1.9.199 红的 115 就是有磁力，旁边不再写「有磁力」。去站上改成和 115 一样的绿色圆钮。
// 1.9.198 能点的 115 一律红底。去别的站改成和 115 一样的圆钮，绿色。
// 1.9.197 人物列表能滑动。超过一页时，「上一页 / 下一页」固定在底部导航上方，不用滚到底。
// 1.9.196 面板打开时，悬浮「显示图」被页面点击拦掉，点了没反应。现在这个按钮自己处理。
// 1.9.194 只改入口：首页只浏览，备份和设置进「更多」；点名字进本地库，去站上才离开；搜索站收成一排。扫描和数据库没动。
// 1.9.193 以 1.9.192 为基线，只修已读：确认写入后才算已读，队列存油猴不进 sessionStorage，失败不丢，旧的已读不能盖过后来的撤销。
// 1.9.192 以 1.9.190 为基线，只收起详情里的管理项、去掉和点名字重复的「去看」、翻页和换页签时回到顶部、面板开着时扫描结束不再弹窗。不含 1.9.191。
// @updateURL    https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/main/watch-monitor.user.js
// @downloadURL  https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/main/watch-monitor.user.js
// 1.9.161 AVSOX 点开一条就开始抓磁力。抓到只变红，再点才下载。显示图不抓。
// @description  AVSOX 用站点搜索接口出列表。某个站可以单独改关键字。
// @match        *://1337x.to/*
// @match        *://*.1337x.to/*
// @match        *://1337x.st/*
// @match        *://*.1337x.st/*
// @match        *://x1337x.ws/*
// @match        *://*.x1337x.ws/*
// @match        *://x1337x.eu/*
// @match        *://*.x1337x.eu/*
// @match        *://x1337x.se/*
// @match        *://*.x1337x.se/*
// @match        *://x1337x.cc/*
// @match        *://*.x1337x.cc/*
// @match        *://1337x.pro/*
// @match        *://*.1337x.pro/*
// @match        *://javdb.com/*
// @match        *://*.javdb.com/*
// @match        *://sukebei.nyaa.si/*
// @match        *://fc2db.com/*
// @match        *://*.fc2db.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @connect      btsow.garden
// @connect      btsow.top
// @connect      btsow.me
// @connect      bt4gprx.com
// @connect      knaben.org
// @connect      api.knaben.org
// @connect      bitsearch.eu
// @connect      btdig.com
// @connect      en.btdig.com
// @connect      sukebei.nyaa.si
// @connect      fc2db.com
// @connect      imgtraffic.com
// @connect      javdb.com
// @connect      *
// @match        *://bt4gprx.com/*
// @match        *://*.bt4gprx.com/*
// @match        *://bt4g.org/*
// @match        *://*.bt4g.org/*
// @match        *://bt4g.com/*
// @match        *://*.bt4g.com/*
// @match        *://btsow.com/*
// @match        *://*.btsow.com/*
// @match        *://*.btsow.top/*
// @match        *://*.btsow.me/*
// @match        *://btsow.garden/*
// @match        *://*.btsow.garden/*
// @match        *://knaben.org/*
// @match        *://*.knaben.org/*
// @match        *://avsox.click/*
// @match        *://*.avsox.click/*
// @match        *://avsox.shop/*
// @match        *://*.avsox.shop/*
// @match        *://javbus.com/*
// @match        *://*.javbus.com/*
// @match        *://theporndb.net/*
// @match        *://*.theporndb.net/*
// @match        *://iafd.com/*
// @match        *://*.iafd.com/*
// @match        *://data18.com/*
// @match        *://*.data18.com/*
// @match        *://babepedia.com/*
// @match        *://*.babepedia.com/*
// @match        *://freeones.com/*
// @match        *://*.freeones.com/*
// @run-at       document-end
// @noframes
// ==/UserScript==

(function () {
  'use strict';
  const avsoxResourceLinks=new Map();
  const avsoxReleaseKeys=new Map();
  const avsoxCovers=new Map();
  function avsoxResourceHref(movie){
    const raw=String(movie?.btsSearchUrl||'').trim();
    const code=avsoxWordFromHref(raw)||String(movie?.movieFanHao||movie?.code||'').trim();
    return code?'https://btsow.garden/search/'+encodeURIComponent(code):'';
  }
  function rememberAvsoxResources(list){
    for(const movie of Array.isArray(list)?list:[]){
      const id=String(movie?.movieId||'').trim();
      const href=avsoxResourceHref(movie);
      const when=avsoxTimeKey(movie);
      if(id&&href)avsoxResourceLinks.set(id,href);
      if(id&&when)avsoxReleaseKeys.set(id,when);
      if(id&&!avsoxCovers.get(id)){
        const cover=avsoxCover(movie);
        if(cover)avsoxCovers.set(id,cover);
      }
    }
  }
  function gxtSortJson(text,kind){
    try{
      const data=JSON.parse(text);
      if(!gxtSortPayload(data,kind))return text;
      return JSON.stringify(data);
    }catch{return text;}
  }
  function gxtSortPayload(data,kind){
    const list=Array.isArray(data?.data)?data.data:Array.isArray(data?.data?.list)?data.data.list:null;
    if(!list||!list.length)return false;
    if(kind==='avsox'){rememberAvsoxResources(list);return false;}
    else list.sort((a,b)=>Number(b.lastUpdateTime||0)-Number(a.lastUpdateTime||0));
    return true;
  }
  function avsoxTimeKey(movie){
    const raw=movie?.releaseDate??movie?.release_date??movie?.publishTime??movie?.createTime??'';
    const text=String(raw);
    const iso=text.match(/(19|20)\d{2}\D?(\d{1,2})\D?(\d{1,2})/);
    if(iso)return iso[0].replace(/\D/g,'').slice(0,8).padEnd(8,'0');
    const num=Number(raw)||0;
    if(num>100000000000)return String(num);
    if(num>1000000000)return String(num*1000);
    return '';
  }
  function avsoxDateText(movie){
    const raw=movie?.releaseDate??movie?.release_date??movie?.publishTime??'';
    const text=String(raw).trim();
    const iso=text.match(/((?:19|20)\d{2})\D(\d{1,2})\D(\d{1,2})/);
    if(iso)return iso[1]+'-'+iso[2].padStart(2,'0')+'-'+iso[3].padStart(2,'0');
    const key=avsoxTimeKey(movie);
    if(/^(?:19|20)\d{6}/.test(key))return key.slice(0,4)+'-'+key.slice(4,6)+'-'+key.slice(6,8);
    const code=String(movie?.movieFanHao||'');
    const m=code.match(/^(\d{2})(\d{2})(\d{2})(?:-|$)/);
    if(m&&+m[1]>=1&&+m[1]<=12&&+m[2]>=1&&+m[2]<=31)return '20'+m[3]+'-'+m[1]+'-'+m[2];
    return '';
  }
  let avsoxNotedHref='';
  function noteAvsoxText(text){
    if(location.href===avsoxNotedHref&&document.querySelector('#gxt-avsox-plain .gxt-avsox-row'))return;
    if(typeof text!=='string'||text.charCodeAt(0)!==123||text.indexOf('movieId')<0)return;
    let data=null;
    try{data=JSON.parse(text);}catch{return;}
    try{gxtSortPayload(data,'avsox');}catch{}
    const list=Array.isArray(data?.data)?data.data:null;
    if(list&&list.length)offerAvsoxMovies(list);
  }
  if(!window.__gxtTimeSort){
    const host=location.hostname.toLowerCase();
    const kind=/(^|\.)avsox\./.test(host)?'avsox':'';
    if(kind){
      window.__gxtTimeSort=1;
      const textDesc=Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype,'responseText');
      const bodyDesc=Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype,'response');
      const send=XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send=function(body){try{this.__gxtBody=typeof body==='string'?body:'';}catch{}try{this.addEventListener('load',()=>{try{noteAvsoxText(textDesc?textDesc.get.call(this):this.responseText);}catch{}},{once:true});}catch{}return send.apply(this,arguments);};
      const open=XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open=function(method,url,...rest){this.__gxtUrl=String(url||'');return open.call(this,method,url,...rest);};
      const rawFetch=window.fetch;
      if(typeof rawFetch==='function'){
        window.fetch=function(input){const pending=rawFetch.apply(this,arguments);const url=typeof input==='string'?input:(input&&input.url)||'';if(!/search|movie|list|api/i.test(url))return pending;return pending.then(res=>{try{res.clone().text().then(noteAvsoxText).catch(()=>{});}catch{}return res;});};
      }
      if(!document.getElementById('gxt-avsox-early')){
        const early=document.createElement('style');
        early.id='gxt-avsox-early';
        const listPage=!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)&&/\/(?:search|studios|actresses|series|directors|labels|genres)(?:\/|$)/i.test(location.pathname);
        if(listPage)document.documentElement.classList.add('gxt-avsox-plain');
        early.textContent=listPage?'html.gxt-avsox-plain,html.gxt-avsox-plain body{height:100%!important;overflow:hidden!important}html.gxt-avsox-plain #javu-site-index{display:none!important}html.gxt-avsox-plain .movie-wall,html.gxt-avsox-plain .masonry,html.gxt-avsox-plain .masonry-column{display:none!important}html.gxt-avsox-plain img{display:none!important}html.gxt-avsox-plain #gxt-avsox-plain{overflow-x:hidden}html.gxt-avsox-plain #gxt-avsox-plain .gxt-avsox-row{overflow:hidden;max-width:100%}html.gxt-avsox-plain #gxt-avsox-plain img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}':'';
        document.documentElement.appendChild(early);
      }
    }
  }

  const STORE_KEY = 'gxt_watch_state_v2';
  const STATE_RECEIPT_KEY=STORE_KEY+'_write_receipt_v1';
  const GXT226_READ_LEDGER_KEY=STORE_KEY+'_read_receipt_v1';
  let gxt226LedgerHint=null,gxt226RenderedSignature='',gxt226ReadIssue='';
  let latestStateHint=null,pendingStateWrite=null,stateStorageWarning='',stateWriteIssue='';
  const COLLECTION_KEY=STORE_KEY+'_personal_collection_v1';
  const NATIVE_RETURN_KEY=STORE_KEY+'_native_return_v1';
  const COVER_LIMIT=240000, COLLECTION_COVER_LIMIT=12000000;
  const LOCK_KEY = STORE_KEY + '_scan_lease';
  const STOP_REQUEST_KEY = STORE_KEY + '_scan_stop_request';
  const LEGACY_UPGRADE_BACKUP_KEY = STORE_KEY + '_upgrade_1_6_0';
  const PRIOR_UPGRADE_BACKUP_KEY = STORE_KEY + '_upgrade_1_8_20';
  const UPGRADE_BACKUP_KEY = STORE_KEY + '_upgrade_1_8_22';
  let upgradeBackupIssue='';
  const ENTRY_HASH = '#gxt-nav';
  const SCAN_LAUNCH_KEY = STORE_KEY + '_scan_launch_v1';
  const SCAN_LAUNCH_PREFIX = '#gxt-scan=';
  const SCAN_LAUNCH_MS=120000;
  const BEFORE_RESTORE_KEY = STORE_KEY + '_before_restore';
  const JP_NEW_REPAIR_KEY = STORE_KEY + '_jp_new_repair_v1';
  const AUTO_BACKUP_KEYS = [0,1,2].map(i=>STORE_KEY+'_auto_backup_'+i);
  const AUTO_BACKUP_ERROR = STORE_KEY + '_auto_backup_error';
  const TAB_ID = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const LEASE_MS = 180000;
  let leaseTimer = null, failureDecision = null, activeScope = null, extScope = 'entry';
  let activeLeaseId=null,handoffLeaseId=null,handoffOp='',handoffBusy=false,handoffStatus='',remoteStop=false;
  const HANDOFF_WAIT_MS=3500, HANDOFF_RESERVE_MS=20000;
  const JP_KEYWORD_MAP = {
    'Caribbeancom': 'カリビアンコム',
    '1pondo': '一本道',
    'Pacopacomama': 'パコパコママ',
    '10musume': '天然むすめ',
    '10musume (天然むすめ)': '天然むすめ',
    'H0930': 'エッチな0930',
    'H4610': 'エッチな4610',
    'Madonna': 'Madonna',
    '熟女俱乐部': '熟女倶楽部'
  };
  const CATS = [
    {id:'jp_actress',label:'日本女优',region:'jp',unit:'位',names:[]},
    {id:'jp_series',label:'日本系列',region:'jp',unit:'个',names:[]},
    {id:'en_actress',label:'欧美女优',region:'en',unit:'位',names:[]},
    {id:'en_series',label:'欧美系列',region:'en',unit:'个',names:[]}
  ];

  const JP_EXT = [
    ['JavDB', q => `https://javdb.com/search?q=${q}&f=all&sort_type=1`],
    ['Sukebei', q => `https://sukebei.nyaa.si/?f=0&c=0_0&q=${q}&s=time&o=desc`],
    ['AVSOX', q => `https://avsox.shop/cn/search/${q}`],
    ['JavBus', q => `https://www.javbus.com/search/${q}`],
    ['BTSOW', q => `https://btsow.garden/search/${q}`],
    ['BT4G', q => `https://bt4g.org/search/${q}`],
    ['Knaben', q => `https://knaben.org/search/${q}/0/1/date`]
  ];
  const EN_EXT = [
    ['1337x', q => `https://1337x.to/sort-search/${q}/time/desc/1/`],
    ['BTSOW', q => `https://btsow.garden/search/${q}`],
    ['BT4G', q => `https://bt4g.org/search/${q}`],
    ['Knaben', q => `https://knaben.org/search/${q}/0/1/date`],
    ['ThePornDB', q => `https://theporndb.net/search?q=${q}`],
    ['IAFD', q => `https://www.iafd.com/results.asp?searchtype=comprehensive&searchstring=${q}`],
    ['Data18', q => `https://www.data18.com/search/?q=${q}`],
    ['Babepedia', q => `https://www.babepedia.com/search/${q}`],
    ['FreeOnes', q => `https://www.freeones.com/search/?q=${q}`]
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const keyOf = e => `${e.catId}::${e.name}`;
  // Compare names without changing stored names or existing scan identifiers.
  const sameWatchName = (a,b) => String(a||'').normalize('NFKC').replace(/\s+/g,'').toLocaleLowerCase()===String(b||'').normalize('NFKC').replace(/\s+/g,'').toLocaleLowerCase();
  // Public distribution contains no personal watchlist. Existing installations retain their local data.
  const defaultWatchlist = () => [];
  const has = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const isRecord = o => !!o && typeof o === 'object' && !Array.isArray(o);
  const isFc2 = e => /fc2/i.test(e.name);
  const FC2_URL = 'https://fc2db.com/new';
  const FC2_BACKUP_URL = 'https://sukebei.nyaa.si/?q=fc2&f=0&c=0_0';
  const SUKEBEI_TEMPLATE = 'https://sukebei.nyaa.si/?q={keyword}&f=0&c=0_0&s=id&o=desc';
  const LIST_ENTRY_DEFAULTS={
    en:'https://1337x.to/sort-search/{keyword}/time/desc/1/',
    jp:SUKEBEI_TEMPLATE,
    fc2:SUKEBEI_TEMPLATE
  };
  let root, topEl, bodyEl, navEl, progressEl, pauseEl;
  let view = {type:'home'};
  let gxt230BackId='',gxt230BackNative=null,gxt230ClosingGuard=false;
  let watchQuery = '', catQuery = '';
  let showExt = true, onlyNew = false, scanning = false, stopScan = false, detailManage = false, forceScrollTop = false, sourceBarOpen = false;
  let unreadPreviewToken = 0;
  let collectionBusy=false;
  let collectionQuery='',collectionSort='recent',collectionStatus='all',collectionBatch=false,collectionPage=0,catPage=0;
  const collectionSelected=new Set(),scrollPositions=new Map();let renderedViewKey='';
  let activeAbort = null, waitCancel = null, gettingMagnet = new Set();

  function getSearchKeyword(name,region) {
    return region === 'jp' && has(JP_KEYWORD_MAP,name) ? JP_KEYWORD_MAP[name] : name;
  }
  function categoryOf(catId) { return CATS.find(c => c.id === catId); }
  function record(o) {
    const result=Object.create(null);
    if (isRecord(o)) for (const [k,v] of Object.entries(o)) if (!['__proto__','constructor','prototype'].includes(k)) result[k]=v;
    return result;
  }
  function emptyState() {
    return {watchlist:defaultWatchlist(), baselineKeys:{}, fc2SourceBaselines:{}, jpScanSnapshots:{}, counts:{}, keywordItems:{}, items:{}, scanInfo:{}, jobs:{}, scanHistory:[], clickStats:{}, navigationEntries:{}, listEntries:{}, scanSources:{}, supplementalChecks:[], external:{entries:{},categories:{},migrationVersion:8}, updatedAt:null,lastError:'',enUpdatedAt:null,jpUpdatedAt:null};
  }
  function normalizeState(s) {
    if (!isRecord(s)) return emptyState();
    const raw=Array.isArray(s.watchlist) ? s.watchlist : defaultWatchlist();
    const seen=new Set();
    s.watchlist=raw.filter(e => isRecord(e) && categoryOf(e.catId) && typeof e.name==='string' && e.name.trim()).map(e=>{const item={catId:e.catId,region:categoryOf(e.catId).region,name:e.name.trim()};const keyword=cleanWatchKeyword(e.keyword);if(keyword)item.keyword=keyword;const words=cleanSourceKeywords(e.sourceKeywords,keyword);if(Object.keys(words).length)item.sourceKeywords=words;const pageUrl=validNavigationEntry(e.pageUrl);if(pageUrl)item.pageUrl=pageUrl;const pages={};if(isRecord(e.sourcePageUrls)){for(const [k,v] of Object.entries(e.sourcePageUrls)){const u=validNavigationEntry(v);if(u)pages[k]=u;}}if(Object.keys(pages).length)item.sourcePageUrls=pages;return item;}).filter(e=>{const k=keyOf(e);if(seen.has(k))return false;seen.add(k);return true;});
    s.seeds=isRecord(s.seeds)?s.seeds:{};
    if(!s.seeds.jukujoClub){
      if(!s.watchlist.some(e=>e.catId==='jp_series'&&sameWatchName(e.name,'熟女俱乐部')))s.watchlist.push({catId:'jp_series',region:'jp',name:'熟女俱乐部'});
      s.seeds.jukujoClub=true;
    }
    s.baselineKeys=record(s.baselineKeys);
    s.fc2SourceBaselines=record(s.fc2SourceBaselines);
    s.jpScanSnapshots=record(s.jpScanSnapshots);
    s.counts=record(s.counts);
    s.keywordItems=record(s.keywordItems);
    s.items=record(s.items);
    s.scanInfo=record(s.scanInfo);
    s.jobs=record(s.jobs);
    s.scanHistory=Array.isArray(s.scanHistory)?s.scanHistory.filter(x=>isRecord(x)&&['en','jp','fc2'].includes(x.scope)&&Number.isFinite(x.endedAt)).slice(0,30):[];
    s.clickStats=record(s.clickStats);
    // A manual entrance is a local bookmark, never a parser or a scan endpoint.
    const entrances=record(s.navigationEntries);s.navigationEntries={};
    for(const scope of ['en','jp','fc2','en2','jp2']){const url=validNavigationEntry(entrances[scope]);if(url)s.navigationEntries[scope]=url;}
    s.listEntries=normalizeListEntries(s.listEntries);
    s.scanSources=normalizeScanSources(s.scanSources);
    s.jpCut=['censored','uncensored','cracked'].includes(s.jpCut)?s.jpCut:'all';
    s.supplementalChecks=normalizeSupplementalChecks(s.supplementalChecks);
    for(const [k,v] of Object.entries(s.clickStats)){
      const n=Number(isRecord(v)?v.count:v);
      if(!Number.isFinite(n)||n<0)delete s.clickStats[k];
      else s.clickStats[k]={count:Math.min(Number.MAX_SAFE_INTEGER,Math.floor(n)),lastClick:isRecord(v)?Number(v.lastClick)||0:0};
    }
    s.external=isRecord(s.external)?s.external:{};
    s.external.entries=record(s.external.entries);
    s.external.categories=record(s.external.categories);
    migrateExternal(s);
    for(const scope of ['en','jp','fc2']){
      const job=s.jobs[scope];
      if(!isRecord(job)||!Array.isArray(job.keys)||!Number.isInteger(job.cursor)||job.cursor<0||job.cursor>job.keys.length)delete s.jobs[scope];
    }
    for(const k of Object.keys(s.scanInfo))if(!isRecord(s.scanInfo[k]))delete s.scanInfo[k];
    for (const [id,it] of Object.entries(s.items)) {
      if (!isRecord(it)) {delete s.items[id];continue;}
      it.fullId=id;
      // An explicit read state always takes precedence over a stale NEW flag.
      if(it.seen===true)it.isNew=false;
    }
    for (const [k,ids] of Object.entries(s.keywordItems)) s.keywordItems[k]=Array.isArray(ids)?[...new Set(ids.filter(id=>typeof id==='string'&&has(s.items,id)))]:[];
    if(!s.seeds.jpSeriesCut1){
      const dropped=new Set();
      const kept=[];
      for(const e of s.watchlist){
        if(e.catId!=='jp_series'){kept.push(e);continue;}
        const n=String(e.name||'').normalize('NFKC').trim();
        const oldKey=keyOf(e);
        if(/^venus$/i.test(n)||/center\s*village/i.test(n)||/センタービレッジ/.test(n)){dropped.add(oldKey);continue;}
        if((/舞ワイフ|mywife/i.test(n)&&!/破解/.test(n))||(/madonna|マドンナ/i.test(n)&&!/破解/.test(n))){
          e.name=/madonna|マドンナ/i.test(n)?'Madonna（破解）':'舞ワイフ（破解）';
          const newKey=keyOf(e);
          if(oldKey!==newKey){
            if(Array.isArray(s.keywordItems[oldKey])){s.keywordItems[newKey]=[...new Set([...(s.keywordItems[newKey]||[]),...s.keywordItems[oldKey]])];delete s.keywordItems[oldKey];}
            for(const bag of ['scanInfo','clickStats','counts'])if(s[bag]&&s[bag][oldKey]!=null){s[bag][newKey]=s[bag][oldKey];delete s[bag][oldKey];}
          }
        }
        kept.push(e);
      }
      s.watchlist=kept;
      for(const job of Object.values(s.jobs))if(Array.isArray(job?.keys))job.keys=job.keys.filter(k=>!dropped.has(k));
      s.seeds.jpSeriesCut1=true;
    }
    if(!s.seeds.jpSeriesCut2){
      const has=s.watchlist.some(e=>e.catId==='jp_series'&&/madonna|マドンナ/i.test(String(e.name||'')));
      if(!has){
        const entry={catId:'jp_series',region:'jp',name:'Madonna（破解）'};
        s.watchlist.push(entry);
        const newKey=keyOf(entry);
        const oldKeys=Object.keys(s.keywordItems).filter(k=>/^jp_series::/i.test(k)&&/madonna|マドンナ/i.test(k)&&k!==newKey);
        const ids=[];
        for(const oldKey of oldKeys){
          if(Array.isArray(s.keywordItems[oldKey]))ids.push(...s.keywordItems[oldKey]);
          delete s.keywordItems[oldKey];
          for(const bag of ['scanInfo','clickStats','counts'])if(s[bag]&&s[bag][oldKey]!=null){if(s[bag][newKey]==null)s[bag][newKey]=s[bag][oldKey];delete s[bag][oldKey];}
        }
        if(ids.length)s.keywordItems[newKey]=[...new Set([...(s.keywordItems[newKey]||[]),...ids])];
      }else{
        for(const e of s.watchlist){
          if(e.catId!=='jp_series'||!/madonna|マドンナ/i.test(e.name)||/破解/.test(e.name))continue;
          const oldKey=keyOf(e);
          e.name='Madonna（破解）';
          const newKey=keyOf(e);
          if(oldKey!==newKey&&Array.isArray(s.keywordItems[oldKey])){s.keywordItems[newKey]=[...new Set([...(s.keywordItems[newKey]||[]),...s.keywordItems[oldKey]])];delete s.keywordItems[oldKey];}
        }
      }
      s.seeds.jpSeriesCut2=true;
    }
    if(!s.seeds.jukujoKey1){
      for(const e of s.watchlist){
        if(e.catId!=='jp_series'||!/熟女俱乐部|熟女倶楽部|^jukujo/i.test(String(e.name||'')))continue;
        const bad=/^(?:jukujo club|熟女俱乐部|熟女倶楽部|jukujo)$/i;
        if(e.keyword&&bad.test(String(e.keyword).trim()))delete e.keyword;
        if(e.sourceKeywords&&bad.test(String(e.sourceKeywords.javdb||'').trim()))delete e.sourceKeywords.javdb;
      }
      s.seeds.jukujoKey1=true;
    }
    return s;
  }
  // Use the actual new value delivered by the storage notification: some
  // managers may return an older value from a page's synchronous read cache.
  function decodeStoredState(raw){
    let s=raw;
    if(typeof s==='string'){try{s=JSON.parse(s);}catch{return null;}}
    return isRecord(s)&&Array.isArray(s.watchlist)
      &&(s.items===undefined||isRecord(s.items))
      &&(s.keywordItems===undefined||isRecord(s.keywordItems))?s:null;
  }
  function localCommit(s){
    const x=s?.localCommit;
    return isRecord(x)&&Number.isSafeInteger(x.rev)&&x.rev>0&&Number.isFinite(x.at)&&typeof x.id==='string'&&x.id?x:null;
  }
  function compareCommits(a,b){
    if(!a||!b)return a?1:b?-1:0;
    return a.rev-b.rev||a.at-b.at||a.id.localeCompare(b.id);
  }
  function compareStoredStates(a,b){
    if(!a||!b)return a?1:b?-1:0;
    return compareCommits(localCommit(a),localCommit(b))||((Number(a.updatedAt)||0)-(Number(b.updatedAt)||0));
  }
  function rememberStoredState(raw,replaceEqual=false){
    const s=decodeStoredState(raw),order=compareStoredStates(s,latestStateHint);
    if(s&&(order>0||replaceEqual&&order===0))latestStateHint=JSON.parse(JSON.stringify(s));
  }
  function stateReceipt(){
    let v=GM_getValue(STATE_RECEIPT_KEY,null);
    if(typeof v==='string'){try{v=JSON.parse(v);}catch{return null;}}
    return localCommit(v);
  }
  function gxt226RememberLedger(raw){
    if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch{return;}}
    if(!isRecord(raw)||!localCommit(raw)||!isRecord(raw.entries))return;
    if(compareCommits(localCommit(raw),localCommit(gxt226LedgerHint))>=0)gxt226LedgerHint=raw;
  }
  function gxt226Ledger(){
    try{gxt226RememberLedger(GM_getValue(GXT226_READ_LEDGER_KEY,null));}catch{}
    return gxt226LedgerHint;
  }
  function gxt226ApplyReadLedger(state,ledger){
    const base=localCommit(state),rev=base?.rev||0;
    if(!ledger||compareCommits(localCommit(ledger),base)<=0)return state;
    // Only overlay confirmed status for the exact same record on an old read-only snapshot.
    // The newer receipt blocks saving that snapshot until the actual full database arrives.
    for(const [id,mark] of Object.entries(ledger.entries||{})){
      const it=state.items[id];
      if(!it||it.monitorReview||!Array.isArray(mark)||!Number.isSafeInteger(mark[3])||![0,1].includes(mark[1])||![0,1].includes(mark[2])||Number(it.addedAt||0)!==mark[0])continue;
      const newer=mark[3]>rev||(mark[3]===rev&&Number.isFinite(mark[4])&&typeof mark[5]==='string'&&compareCommits({rev:mark[3],at:mark[4],id:mark[5]},base)>0);
      if(!newer)continue;
      it.seen=mark[1]===1;it.isNew=mark[2]===1&&!it.seen;
    }
    return state;
  }
  function gxt226RecordReadLedger(state,ids,reset=false){
    const commit=localCommit(state);if(!commit)return;
    const prior=gxt226Ledger();
    if(!reset&&compareCommits(localCommit(prior),commit)>0)return;
    const entries=Object.assign(Object.create(null),reset?{}:prior?.entries||{});
    for(const id of new Set(ids||[])){
      const it=state.items[id];if(!it||it.monitorReview)continue;
      entries[id]=[Number(it.addedAt||0),it.seen?1:0,it.isNew&&!it.seen?1:0,commit.rev,commit.at,commit.id];
    }
    const keys=Object.keys(entries);
    if(keys.length>12000)for(const id of keys.sort((a,b)=>entries[b][3]-entries[a][3]).slice(12000))delete entries[id];
    const payload={localCommit:commit,entries};
    try{
      GM_setValue(GXT226_READ_LEDGER_KEY,payload);gxt226RememberLedger(payload);
      const check=GM_getValue(GXT226_READ_LEDGER_KEY,null);
      if(compareCommits(localCommit(check),commit)<0)throw Error('已读确认记录尚未同步');
    }
    catch(err){gxt226ReadIssue='已读主库已保存，跨站确认记录写入失败，请勿清理油猴数据。';console.warn('[gxt] read receipt',err);}
  }
  function readStateSnapshot(){
    const raw=GM_getValue(STORE_KEY,null),stored=decodeStoredState(raw),ledger=gxt226Ledger();
    const primaryReceipt=stateReceipt(),readReceipt=localCommit(ledger);
    const receipt=compareCommits(primaryReceipt,readReceipt)>=0?primaryReceipt:readReceipt;
    const useHint=latestStateHint&&compareStoredStates(latestStateHint,stored)>0;
    const selected=useHint?latestStateHint:stored;
    let blocked=false,warning='';
    if(!selected&&raw!==null&&raw!==undefined){blocked=true;warning='本地数据格式异常，已阻止自动覆盖。请检查备份。';}
    else if(receipt&&compareCommits(receipt,localCommit(selected))>0){blocked=true;warning='检测到较新的保存记录，但当前页面未读取到对应数据。已阻止旧数据覆盖，请回原扫描标签页或检查备份。';}
    else if(useHint){warning='本页读取的存储版本较旧，正在使用已收到的较新数据。';}
    if(pendingStateWrite){
      if(compareCommits(localCommit(selected),pendingStateWrite)<0){blocked=true;warning='有一笔本地写入尚未确认，已停止后续保存，避免覆盖可能尚未同步的数据。';}
      else{pendingStateWrite=null;stateWriteIssue='';}
    }
    if(selected)rememberStoredState(selected);
    stateStorageWarning=warning;
    return {state:selected,receipt,blocked};
  }
  let stateTurn=null;
  function loadState() {
    if(stateTurn)return stateTurn;
    const selected=readStateSnapshot().state;
    const state=gxt226ApplyReadLedger(normalizeState(selected?JSON.parse(JSON.stringify(selected)):null),gxt226LedgerHint);
    gxt243MergeClicks(state);
    gxt243PersonNames.memo=(state.watchlist||[]).filter(e=>e.catId==='jp_actress').map(e=>({name:e.name,aliases:[e.name,e.keyword,...Object.values(e.sourceKeywords||{})].filter(Boolean)}));
    // Read-only load: reconcile only newly discovered records during scanning.
    stateTurn=state;
    queueMicrotask(()=>{stateTurn=null;});
    return state;
  }
  function latestUpgradeBackup(){
    for(const [version,key] of [['1.8.22',UPGRADE_BACKUP_KEY],['1.8.20',PRIOR_UPGRADE_BACKUP_KEY],['1.6.0',LEGACY_UPGRADE_BACKUP_KEY]]){
      const snapshot=GM_getValue(key,null);
      if(isRecord(snapshot?.state)&&Array.isArray(snapshot.state.watchlist))return {version,snapshot};
    }
    return null;
  }
  function captureUpgradeBackup(){
    try{
      const existing=GM_getValue(UPGRADE_BACKUP_KEY,null);
      if(isRecord(existing?.state)&&Array.isArray(existing.state.watchlist)){
        upgradeBackupIssue='';
        return;
      }
      if(foreignLease()){upgradeBackupIssue='其他标签页正在扫描，结束后重新打开面板以保存升级快照。';return;}
      let old=GM_getValue(STORE_KEY,null);
      if(typeof old==='string')old=JSON.parse(old);
      if(old==null)return;
      if(!isRecord(old)||!Array.isArray(old.watchlist))throw new Error('旧数据格式不正确');
      GM_setValue(UPGRADE_BACKUP_KEY,{createdAt:Date.now(),state:{...JSON.parse(JSON.stringify(old)),personalCollection:loadCollection()}});
      upgradeBackupIssue='';
    }catch(err){upgradeBackupIssue='本次升级快照未能保存，请保留手机备份。';console.warn('[gxt] upgrade backup',err);}
  }
  function readLease(){const l=GM_getValue(LOCK_KEY,null);return isRecord(l)&&typeof l.owner==='string'&&Number(l.expires)>Date.now()?l:null;}
  function foreignLease(){const l=readLease();return l&&l.owner!==TAB_ID?l:null;}
  function sameLease(a,b){return !!a&&!!b&&a.owner===b.owner&&(a.leaseId||'')===(b.leaseId||'');}
  function leaseToken(){return TAB_ID+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
  function requireWritable(){
    if(handoffBusy)throw new Error('正在停止其他扫描，请稍候');
    if((scanning||activeLeaseId)&&!ownsLease())throw new Error('扫描锁已失效，已保存的进度保留');
    if(foreignLease())throw new Error('另一个标签页正在扫描，请使用“停止其他标签页扫描”');
  }
  function saveState(s,{forceRestore=false}={}){
    stateTurn=null;
    requireWritable();
    const current=readStateSnapshot(),known=localCommit(current.state),draft=localCommit(s);
    if(!forceRestore&&(current.blocked||compareCommits(known,draft)>0)){
      stateWriteIssue='检测到旧页面数据，已阻止覆盖；请重新打开导航后再操作。';
      throw new Error(stateWriteIssue);
    }
    const rev=Math.max(known?.rev||0,draft?.rev||0,current.receipt?.rev||0)+1;
    const commit={rev,at:Date.now(),id:leaseToken()};
    const payload=JSON.parse(JSON.stringify(s));payload.localCommit=commit;
    pendingStateWrite=commit;
    try{GM_setValue(STORE_KEY,payload);}catch(err){pendingStateWrite=null;stateWriteIssue='本地写入失败：'+(err.message||String(err));throw new Error(stateWriteIssue);}
    const confirmed=decodeStoredState(GM_getValue(STORE_KEY,null)),actual=localCommit(confirmed);
    if(!actual||actual.id!==commit.id||actual.rev!==commit.rev){
      if(confirmed)rememberStoredState(confirmed);
      stateWriteIssue='本地写入未得到确认，已暂停保存。请勿重复扫描，检查浏览器存储与自动备份。';
      throw new Error(stateWriteIssue);
    }
    s.localCommit=commit;rememberStoredState(payload);pendingStateWrite=null;stateWriteIssue='';stateTurn=null;
    // The independent receipt contains no titles, links or personal records.
    try{
      if(compareCommits(stateReceipt(),commit)<=0)GM_setValue(STATE_RECEIPT_KEY,{localCommit:commit});
    }catch(err){console.warn('[gxt] state receipt',err);}
    if(forceRestore)gxt226RecordReadLedger(s,[],true);
  }
  // Frequency affects only the navigation order, never scanning order or baseline IDs.
  function clickCount(state,key){return Number(state.clickStats?.[key]?.count)||0;}
  function itemTime(it){
    if(!it)return 0;
    const raw=String(it.date||'').replace(/^(?:\d{1,2}:\d{2}\s*(?:am|pm)\s+)/i,'').trim();
    const day=monitorDay(raw)||datedTitleDay(it.title);
    if(day){const n=Date.parse(day+'T12:00:00+08:00');if(Number.isFinite(n))return n;}
    return Math.max(Number(it.addedAt)||0,Number(it.updatedAt)||0);
  }
  function byNewest(a,b){return itemTime(b)-itemTime(a)||(Number(b.addedAt)||Number(b.updatedAt)||0)-(Number(a.addedAt)||Number(a.updatedAt)||0)||String(a.fullId||a.id||'').localeCompare(String(b.fullId||b.id||''));}
  const LIST_PREVIEW_KEY='gxt-list-preview';
  const titleOpenIds=new Set();
  function listPreviewOn(){
    try{
      if(GM_getValue('gxt-list-preview-v2',null)===null){GM_setValue('gxt-list-preview-v2',1);GM_setValue(LIST_PREVIEW_KEY,false);return false;}
      return GM_getValue(LIST_PREVIEW_KEY,false)===true;
    }catch{return false;}
  }
  function applyTitleMode(){
    const on=listPreviewOn();
    const was=document.documentElement.classList.contains('gxt-titles-only');
    const avsoxList=isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname);
    document.documentElement.classList.toggle('gxt-titles-only',!avsoxList&&!on);
    document.documentElement.classList.toggle('gxt-avsox-pics',avsoxList&&on);
    document.documentElement.classList.toggle('gxt-pics-all',!!on);
    document.querySelectorAll('.gxt-force-pic,.gxt-force-list,.gxt-row-open'+(on?'':',.gxt-func-open')).forEach(el=>el.classList.remove('gxt-force-pic','gxt-force-list','gxt-row-open','gxt-func-open'));
    syncPicButton();
    if(on&&root?.style.display!=='flex'){try{showAll1337Images();initSukebeiPreviews();initJpLargeCards();}catch{}}
    enforce1337ListLook();
    placeTitleModeButton();
  }
  function anyPicOpen(){
    const master=document.documentElement.classList.contains('gxt-pics-all')||document.documentElement.classList.contains('gxt-avsox-pics');
    if(!master)return false;
    const rows=[...document.querySelectorAll('table.table-list tbody tr,table.torrent-list tbody tr,a.movie-card,.movie-list .item,[data-gxt-title-row]')].filter(el=>!el.closest('#gxt-root,[data-gxt-batch-hidden="1"]')&&(el.matches('a.movie-card,.item,[data-gxt-title-row]')||!!el.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"]),a:is([href*="/v/"],[data-gxt-href*="/v/"])')));
    return !rows.some(el=>el.classList.contains('gxt-force-list'));
  }
  function syncPicButton(){
    const panel=root?.style.display==='flex';
    if(panel)root.classList.toggle('gxt-nav-pics',listPreviewOn());
    const label=(panel?listPreviewOn():anyPicOpen())?'显示列表':'显示图';
    const button=document.getElementById('gxt-title-mode');
    if(button)button.textContent=label;
    const pics=document.getElementById('gxt-avsox-pics');
    if(pics){pics.disabled=false;pics.textContent=label;}
  }
  function showAll1337Images(){
    if(!isEnSite()||/^\/torrent\//i.test(location.pathname))return;
    const table=document.querySelector('table.table-list');
    if(!table)return;
    const rows=[...table.querySelectorAll('tbody tr')].filter(tr=>tr.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])')&&!tr.closest('[data-gxt-res-hidden="1"]'));
    const missing=rows.some(tr=>!tr.querySelector('.gxt-preview-gallery img,img.gxt-row-pic'));
    if(previewSession&&!previewSession.stopped&&previewSession.index<previewSession.items.length){
      previewSession.paused=false;previewSession.reason='';
      try{void runPreviewQueue(previewSession);}catch{}
      return;
    }
    if(!missing)return;
    table.removeAttribute('data-gxt-preview-controller');
    previewSession=null;
    try{init1337Previews();}catch{}
  }
  function placeTitleModeButton(){
    const button=document.getElementById('gxt-title-mode');
    if(!button)return;
    const open=!!(root&&root.style.display==='flex');
    const parent=open&&root?root:(document.body||document.documentElement);
    if(button.parentElement!==parent)parent.appendChild(button);
    button.hidden=!titleToggleNeeded();
  }
  function titleToggleNeeded(){
    const open=!!(root&&root.style.display==='flex');
    if(open)return ['unread','unread-record','detail','recent','collection-key'].includes(view?.type);
    if(onDetailDocument()||(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)))return false;
    if(is1337SearchPage()||(isSukebeiSite()&&!/^\/view\//i.test(location.pathname))||(isJpSite()&&!/^\/v\//i.test(location.pathname))||(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname))||isBt4gSite()||isBtsowSite()||(isFc2dbSite()&&/^\/new(?:\/|$)/i.test(location.pathname)))return true;
    if(document.querySelector('table.table-list tbody tr a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]), table.torrent-list tbody tr a:is([href*="/view/"],[data-gxt-href*="/view/"]), .movie-list .item, a.movie-card[href*="/movies/"], .gxt-jp-card'))return true;
    if((isBt4gSite()||isBtsowSite())&&document.querySelectorAll('[data-gxt-title-row]').length>1)return true;
    return false;
  }
  function onDetailDocument(){
    return /^\/torrent\//i.test(location.pathname)||/^\/v\//i.test(location.pathname)||/^\/view\//i.test(location.pathname)||/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname);
  }
  function toggleTitleRow(row){
    if(!row)return false;
    const inNav=!!row.closest?.('#gxt-root');
    const titlesOnly=inNav||document.documentElement.classList.contains('gxt-titles-only');
    const key=row.getAttribute('data-open-key');
    const shown=titlesOnly?row.classList.contains('gxt-row-open'):!row.classList.contains('gxt-row-shut');
    const next=!shown;
    if(titlesOnly){
      row.classList.toggle('gxt-row-open',next);
      if(key){if(next)titleOpenIds.add(key);else titleOpenIds.delete(key);}
    }else row.classList.toggle('gxt-row-shut',!next);
    if(inNav)syncPicButton();
    return next;
  }
  function openAvsoxCard(card){
    const open=!card.classList.contains('gxt-row-open');
    card.classList.toggle('gxt-row-open',open);
    if(open)gxt241OpenedRecord('',new URL(card.getAttribute('href')||'',location.href).href);
    if(!open||card.dataset.gxtReady==='1')return;
    card.dataset.gxtReady='1';
    let url='';
    try{url=new URL(card.getAttribute('href'),location.href).href;}catch{return;}
    const titleEl=card.querySelector('.movie-name')||card;
    const title=(titleEl.textContent||'').replace(/\s+/g,' ').trim();
    ensureRowStyle();
    const state=loadState(),archive=loadCollection();
    addRowTools(card,url,title,true,rowLookup(state,archive),archive);
    const id=(url.match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    existingMagnetControl({row:card,cell:card,title:titleEl,url,id,fullId:id?'avsox:'+id:'',source:'avsox'});
    placeAvsoxResource(card);
  }
  function tidyAvsoxList(){
    if(!document.querySelector('.movie-wall a.movie-card[href*="/movies/"]'))return;
    document.documentElement.classList.add('gxt-avsox-tidy');
  }
  function sortAvsoxList(){
    const cards=[...document.querySelectorAll('.movie-wall a.movie-card[href*="/movies/"]')];
    if(!cards.length)return;
    document.documentElement.classList.add('gxt-avsox-tidy');
    const ranked=cards.map((card,index)=>({card,key:avsoxCardKey(card),index})).sort((a,b)=>a.key===b.key?a.index-b.index:!a.key?1:!b.key?-1:b.key.localeCompare(a.key));
    if(!ranked.some(item=>item.key)){toast('这一页没有发行日期，排不了');return;}
    ranked.forEach((item,index)=>{item.card.style.order=String(index);});
    const button=document.getElementById('gxt-avsox-sort');
    if(button){button.disabled=true;button.textContent='已排序';}
  }
  let avsoxEntryToken=0;
  function scheduleAvsoxEntry(){
    if(document.documentElement.classList.contains('gxt-avsox-plain'))return;
    if(!isAvsoxSite()||/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname))return;
    const token=++avsoxEntryToken,href=location.href;
    let left=5;
    const tick=()=>{
      if(token!==avsoxEntryToken||location.href!==href)return;
      if(!document.documentElement.classList.contains('gxt-avsox-tidy'))tidyAvsoxList();
      if(document.documentElement.classList.contains('gxt-avsox-tidy'))placeAvsoxFunctions();
      if(--left<=0)return;
      setTimeout(tick,450);
    };
    setTimeout(tick,350);
  }
  function toggleAvsoxFunctions(card){
    const master=document.documentElement.classList.contains('gxt-avsox-pics');
    const hasButton=!!card.querySelector('[data-gxt-115-slot] a.gxt-115-control,[data-gxt-115-slot] button.gxt-magnet-button');
    const showing=hasButton&&(card.classList.contains('gxt-force-pic')||((master||card.classList.contains('gxt-func-open'))&&!card.classList.contains('gxt-force-list')));
    if(showing){
      card.classList.remove('gxt-force-pic','gxt-func-open','gxt-row-open');
      card.classList.add('gxt-force-list');
      syncPicButton();
      return;
    }
    card.classList.remove('gxt-force-list');
    card.classList.add('gxt-force-pic','gxt-func-open','gxt-row-open');
    let url='';
    try{url=new URL(card.getAttribute('href'),location.href).href;}catch{return;}
    gxt241OpenedRecord('',url);
    const titleEl=card.querySelector('.movie-name,.title,h1,h2')||card;
    const title=(titleEl.textContent||'').replace(/\s+/g,' ').trim();
    if(card.dataset.gxtReady!=='1'){
      card.dataset.gxtReady='1';
      ensureRowStyle();
      const state=loadState(),archive=loadCollection(),lookup=rowLookup(state,archive);
      addRowTools(card,url,title,true,lookup,archive);
    }
    const id=(url.match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    existingMagnetControl({row:card,cell:card,title:titleEl,url,id,fullId:id?'avsox:'+id:'',source:'avsox',magnet:rowMagnet(card)||''});
    placeAvsoxResource(card);
    arrangeAvsoxCard(card);
    syncPicButton();
  }
  function arrangeAvsoxCard(card){
    const name=card.querySelector('.movie-name');
    const img=card.querySelector('img');
    const info=name&&name.parentElement!==card&&!(img&&name.parentElement.contains(img))?name.parentElement:name;
    const poster=img&&img.parentElement!==card&&!(info&&img.parentElement.contains(info))?img.parentElement:img;
    const bar=card.querySelector(':scope > [data-gxt-row-tools]');
    const above=bar?.querySelector('[data-gxt-band="above"]');
    const below=bar?.querySelector('[data-gxt-band="below"]');
    const slot=card.querySelector('[data-gxt-115-slot]');
    const magnet=card.querySelector('[data-gxt-existing-magnet]');
    const resource=card.querySelector('[data-gxt-avsox-resource]');
    const func=card.querySelector('.gxt-avsox-func');
    if(info)card.insertBefore(info,card.firstChild);
    if(above&&info)info.insertAdjacentElement('afterend',above);
    const imageAfter=above||info;
    if(poster&&imageAfter&&poster!==imageAfter&&!imageAfter.contains(poster)&&!poster.contains(imageAfter))imageAfter.insertAdjacentElement('afterend',poster);
    let tail=card.querySelector(':scope > .gxt-avsox-below');
    if(!tail){tail=document.createElement('div');tail.className='gxt-avsox-below';}
    if(poster)poster.insertAdjacentElement('afterend',tail);else card.appendChild(tail);
    if(below)tail.appendChild(below);
    if(magnet)tail.appendChild(magnet);
    if(resource)tail.appendChild(resource);
    if(bar&&!bar.childElementCount)bar.remove();
    if(func)card.appendChild(func);
    pinMagnetOnImage(card);
  }
  function placeAvsoxFunctions(){
    ensureUnifiedList();
    const cards=[...document.querySelectorAll('.movie-wall a.movie-card[href*="/movies/"]')];
    paintListTitles(cards.map(card=>{
      const titleEl=card.querySelector('.movie-name')||card;
      const meta=titleEl.nextElementSibling;
      if(meta&&!meta.matches?.('img,button')&&!meta.querySelector?.('img'))paintListTitles([{titleEl:meta}],'jp');
      return {titleEl};
    }),'jp');
  }
  function showAvsoxPics(){
    try{GM_setValue(LIST_PREVIEW_KEY,!anyPicOpen());}catch{}
    applyTitleMode();
  }
  function resetAvsoxTidy(){
    document.documentElement.classList.remove('gxt-avsox-tidy','gxt-avsox-tools','gxt-avsox-pics');
    for(const [id,label] of [['gxt-avsox-sort','排序'],['gxt-avsox-pics','显示图']]){
      const button=document.getElementById(id);
      if(!button)continue;
      button.disabled=false;
      button.hidden=/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname);
      button.textContent=label;
    }
    scheduleAvsoxEntry();
  }
  let avsoxPlainToken=0,avsoxPlainKey='',avsoxPlainSig='',avsoxPlainBusy='',avsoxListHref='',avsoxHSwipe=false;
  function avsoxSameList(next){
    try{
      const a=new URL(avsoxListHref||location.href);
      const b=new URL(next||location.href,location.href);
      return a.origin===b.origin&&a.pathname===b.pathname;
    }catch{return false;}
  }
  function avsoxArmHistory(){
    const keep=avsoxListHref||location.href;
    try{history.pushState({gxtList:true,gxtHomeOpen:true},'',keep);}catch{}
    try{history.pushState({gxtList:true,gxtHomeOpen:true},'',keep);}catch{}
  }
  function avsoxBackToNav(){
    avsoxHSwipe=false;
    avsoxArmHistory();
    const root=document.getElementById('gxt-root');
    if(!(root&&root.style.display==='flex'&&view.type==='home')){
      try{view={type:'home'};watchQuery='';openPanel();}catch{}
    }
  }
  function avsoxPlainWanted(){
    return isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)&&(!!avsoxWordOf()||!!avsoxFilterOf());
  }
  function avsoxFilterOf(){
    const map={studios:'studio',actresses:'star',series:'series',directors:'director',labels:'label',genres:'genre'};
    const parts=location.pathname.split('/').filter(Boolean);
    for(let i=0;i<parts.length-1;i++){
      const type=map[parts[i].toLowerCase()];
      const id=parts[i+1]||'';
      if(type&&/^[a-z0-9]+$/i.test(id))return {type,id};
    }
    return null;
  }
  function avsoxWordOf(){
    const parts=location.pathname.split('/').filter(Boolean);
    const at=parts.findIndex(part=>part.toLowerCase()==='search');
    if(at<0||!parts[at+1])return '';
    try{return decodeURIComponent(parts[at+1]);}catch{return parts[at+1];}
  }
  function avsoxPageOf(){
    try{
      const query=Number(new URL(location.href).searchParams.get('page'))||0;
      if(query>0)return query;
    }catch{}
    const match=location.pathname.match(/\/page\/(\d+)/i);
    return Math.max(1,match?Number(match[1]):1);
  }
  function avsoxMoviesSorted(list){
    return [...(Array.isArray(list)?list:[])].sort((a,b)=>{
      const ka=avsoxTimeKey(a),kb=avsoxTimeKey(b);
      if(ka===kb)return 0;
      if(!ka)return 1;
      if(!kb)return -1;
      return kb.localeCompare(ka);
    });
  }
  function ensureAvsoxPlainStyle(){
    if(document.getElementById('gxt-avsox-plain-style'))return;
    const style=document.createElement('style');
    style.id='gxt-avsox-plain-style';
    style.textContent='#gxt-avsox-plain{position:fixed;z-index:2147483000;left:0;right:0;top:0;bottom:0;overflow:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;background:#f4f6f8;padding:8px 0 150px;touch-action:pan-y pinch-zoom;overscroll-behavior:contain}#gxt-avsox-plain .gxt-avsox-row{box-sizing:border-box;width:calc(100% - 16px);max-width:calc(100% - 16px);margin:8px;padding:12px;overflow:hidden;border:2px solid #14944f;border-radius:12px;background:#fff;cursor:pointer}#gxt-avsox-plain .gxt-avsox-title{display:block;width:100%;margin:0;padding:0;border:0;background:transparent;color:#172033;font:650 15px/1.35 system-ui,sans-serif;text-align:left;cursor:pointer}#gxt-avsox-plain .gxt-avsox-date{font:inherit;font-weight:650;color:#a5520a;white-space:nowrap}#gxt-avsox-plain img{display:block;width:100%;max-width:100%;height:auto}#gxt-avsox-plain .gxt-avsox-loading{margin-top:8px;color:#14944f;font:700 14px/1.3 system-ui,sans-serif}#gxt-avsox-plain .gxt-avsox-status{margin:16px;color:#333;font:700 16px/1.4 system-ui,sans-serif}#gxt-avsox-plain .gxt-avsox-pager{display:flex;gap:8px;align-items:center;margin:12px}#gxt-avsox-plain .gxt-avsox-pager button{min-width:76px;height:40px;border:0;border-radius:999px;background:#22c55e;color:#fff;font:700 15px/40px system-ui,sans-serif}#gxt-avsox-plain .gxt-avsox-pager button:disabled{background:#d7e8df;color:#5d7f70}#gxt-avsox-plain .gxt-115-slot{display:flex!important;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}#gxt-avsox-plain .gxt-115-control,#gxt-avsox-plain .gxt-magnet-button,#gxt-avsox-plain .gxt-magnet-state{text-decoration:none;border-bottom:0}#gxt-avsox-plain .gxt-115-control.is-on{display:inline-flex;align-items:center;min-height:36px;padding:0 16px;border:0;border-radius:999px;background:linear-gradient(180deg,#ff6b86,#e11d48);color:#fff;font:800 14px/1 system-ui,sans-serif}#gxt-avsox-plain .gxt-magnet-button.is-off{display:inline-flex;align-items:center;min-height:36px;padding:0 16px;border-radius:999px;border:1px solid #d7e0ea;background:#eef2f6;color:#8b97a8;font:800 14px/1 system-ui,sans-serif}#gxt-avsox-plain .gxt-magnet-state{font:700 13px/1.2 system-ui,sans-serif;color:#5d7f70}#gxt-avsox-plain-toggle{position:fixed;right:14px;bottom:calc(162px + env(safe-area-inset-bottom));z-index:2147483646;width:120px;height:44px;padding:0 12px;border-radius:999px;border:1px solid rgba(20,148,79,.28);background:rgba(255,255,255,.92);color:#14944f;font:700 15px/44px system-ui,sans-serif;text-align:center;box-shadow:none}#gxt-avsox-plain [data-gxt-115-slot],#gxt-avsox-plain .gxt-pic-wrap [data-gxt-115-slot]{position:static!important;left:auto!important;right:auto!important;bottom:auto!important;z-index:auto!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important;width:100%!important;margin:8px 0 0!important}#gxt-avsox-plain [data-gxt-115-main]{display:flex!important;flex-flow:row wrap!important;align-items:center!important;gap:8px!important;width:100%!important}#gxt-avsox-plain .gxt-115-control,#gxt-avsox-plain .gxt-magnet-button,#gxt-avsox-plain [data-gxt-rescue-toggle]{position:static!important;flex:0 0 auto!important}#gxt-avsox-plain-toggle[hidden]{display:none!important}';
    document.documentElement.appendChild(style);
  }
  function ensureAvsoxPlainBox(){
    let box=document.getElementById('gxt-avsox-plain');
    if(box)return box;
    box=document.createElement('div');
    box.id='gxt-avsox-plain';
    (document.body||document.documentElement).appendChild(box);
    return box;
  }
  function holdAvsoxNativeImages(){}
  function holdAvsoxSwipe(){}
  function clearAvsoxPlain(){
    document.documentElement.classList.remove('gxt-avsox-plain');
    document.getElementById('gxt-avsox-plain')?.remove();
    const toggle=document.getElementById('gxt-avsox-plain-toggle');
    if(toggle)toggle.hidden=true;
    const back=document.getElementById('gxt-avsox-back');
    if(back)back.hidden=true;
  }
  function avsoxPlainAnyOpen(){
    return !!document.querySelector('#gxt-avsox-plain .gxt-avsox-row.gxt-open');
  }
  function syncAvsoxPlainToggle(){
    const button=document.getElementById('gxt-avsox-plain-toggle');
    if(!button)return;
    const rows=document.querySelectorAll('#gxt-avsox-plain .gxt-avsox-row').length;
    button.hidden=!avsoxPlainWanted()||!rows;
    button.textContent=avsoxPlainAnyOpen()?'显示列表':'显示图';
  }
  function ensureAvsoxBack(){
    document.getElementById('gxt-avsox-back')?.remove();
  }
  function closeAvsoxPlainRow(article){
    article.classList.remove('gxt-open');
    article.querySelector('[data-gxt244-links]')?.remove();
    article.querySelector('img')?.remove();
    article.querySelector('[data-gxt-115-slot]')?.remove();
    article.querySelector('[data-gxt-row-tools]')?.remove();
    article.querySelector('.gxt-avsox-loading')?.remove();
    article.querySelector('[data-gxt228-native-preview]')?.remove();
    article.querySelector('[data-gxt229-native]')?.remove();
    article.classList.remove('gxt229-controlled-media');
    article._gxtMag=null;
    nativeRows.delete(article);
  }
  function avsoxPlainCover(article){
    if(!article?.isConnected)return;
    const src=avsoxCovers.get(article.dataset.id)||article.dataset.cover||'';
    const item={source:'avsox',region:'jp',url:article.dataset.url,code:article.dataset.code,title:article.querySelector('.gxt-avsox-title')?.textContent||'',cell:article};
    const seed=src?[gxt229MediaEntry(src,'cover','avsox',item.url)].filter(Boolean):[];
    gxt229NativeMedia(article,item,seed);
    article.querySelector('.gxt-avsox-loading')?.remove();
  }
  function avsoxPlainNote(article,text){
    let note=article.querySelector('.gxt-avsox-loading');
    if(!note){note=document.createElement('div');note.className='gxt-avsox-loading';article.appendChild(note);}
    note.textContent=text;
  }
  async function avsoxFillCover(article){
    return avsoxSerial(()=>avsoxLoadCover(article));
  }
  async function avsoxLoadCover(article){
    const id=article.dataset.id||'';
    if(!id||!article.classList.contains('gxt-open'))return;
    if(avsoxCovers.get(id)){avsoxPlainCover(article);return;}
    avsoxPlainNote(article,'封面加载中');
    const pageUrl=article.dataset.url||'';
    let origin=location.origin;
    try{origin=new URL(pageUrl,location.href).origin;}catch{}
    const token=document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')||'';
    try{
      const posted=await avsoxPost(origin+'/javu/data/api/getMovie',JSON.stringify([id,'cn']),token,null,8000);
      const movie=posted?.data?.code===200?posted.data.data:null;
      const cover=avsoxCover(movie);
      if(cover)avsoxCovers.set(id,cover);
    }catch{}
    if(!article.classList.contains('gxt-open'))return;
    if(avsoxCovers.get(id))avsoxPlainCover(article);
    else {avsoxPlainNote(article,'原站没有图');gxt228NativePreview(article,{url:article.dataset.url,source:'avsox',code:article.dataset.code,title:article.querySelector('.gxt-avsox-title')?.textContent||'',region:'jp'});}
  }
  function placeAvsoxPlainTools(article){
    const url=article.dataset.url||'';
    const titleEl=article.querySelector('.gxt-avsox-title');
    const title=String(titleEl?.textContent||'').replace(/\s+/g,' ').trim();
    if(!url)return;
    ensureRowStyle();
    const state=loadState(),archive=loadCollection();
    addRowTools(article,url,title,true,rowLookup(state,archive),archive);
    const bar=article.querySelector('[data-gxt-row-tools]');
    const slot=article.querySelector('[data-gxt-115-slot]');
    const line=bar?.querySelector('[data-gxt-line="3"]');
    if(slot&&line)line.insertBefore(slot,line.firstChild);
    if(bar)article.appendChild(bar);
  }
  let avsoxTurn=Promise.resolve();
  const avsoxMagnetReady=new Map();
  const avsoxMagnetJob=new Map();
  function avsoxSerial(task){
    const run=avsoxTurn.then(task,task);
    avsoxTurn=run.then(()=>{},()=>{});
    return run;
  }
  function avsoxRememberMagnet(url,magnet){
    const clean=looseMagnet(magnet)||'';
    if(!url||!clean)return '';
    avsoxMagnetReady.set(url,clean);
    feedMagnetCache.set(url,clean);
    detailMemo.set(url,clean);
    feedMagnetMiss.delete(url);
    return clean;
  }
  function avsoxMagnetForUrl(url,title,node){
    const known=looseMagnet(avsoxMagnetReady.get(url)||feedMagnetCache.get(url)||'');
    if(known)return Promise.resolve(known);
    if(avsoxMagnetJob.has(url))return avsoxMagnetJob.get(url);
    const job=avsoxSerial(()=>avsoxResourceMagnet(url,document,title||'',node)).then(magnet=>avsoxRememberMagnet(url,magnet)||'').finally(()=>avsoxMagnetJob.delete(url));
    avsoxMagnetJob.set(url,job);
    return job;
  }
  function avsoxPlainMagnet(article){
    if(article.querySelector('a.gxt-115-control.is-on,button.gxt-magnet-button'))return Promise.resolve();
    const titleEl=article.querySelector('.gxt-avsox-title');
    const item={row:article,cell:article,title:titleEl,url:article.dataset.url||'',id:article.dataset.id||'',fullId:article.dataset.id?'avsox:'+article.dataset.id:'',source:'avsox'};
    try{existingMagnetControl(item);}catch{}
    try{const slot=article.querySelector('[data-gxt-115-slot]');if(slot)placeRescueSearch(item,slot);}catch{}
    if(!article.querySelector('[data-gxt-avsox-detail]')){
      const detail=document.createElement('button');
      detail.type='button';
      detail.dataset.gxtAvsoxDetail='1';
      detail.textContent='详情';
      detail.style.cssText='box-sizing:border-box;min-height:36px;margin:0;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;font:700 13px/1.2 system-ui,sans-serif';
      detail.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        const href=article.dataset.url||'';
        if(href)openUrl(href);
      });
      const main=article.querySelector('[data-gxt-115-main]')||article.querySelector('[data-gxt-115-slot]')||article;
      main.appendChild(detail);
    }
    if(!article.querySelector('[data-gxt-avsox-save]')){
      const button=document.createElement('button');
      button.type='button';
      button.dataset.gxtAvsoxSave='1';
      button.textContent='☆ 收藏';
      button.style.cssText='box-sizing:border-box;min-height:36px;margin:0;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;font:700 13px/1.2 system-ui,sans-serif';
      button.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        if(button.dataset.gxtBusy==='1')return;
        button.dataset.gxtBusy='1';
        button.textContent='收藏中';
        setTimeout(()=>{
          try{
            placeAvsoxPlainTools(article);
            const real=article.querySelector('[data-row-action="save"]');
            const entry=nativeRows.get(article);
            if(real&&entry)rowToolbarAction({target:real,preventDefault(){},stopPropagation(){}},entry);
          }catch{}
          button.remove();
        },30);
      });
      const slot=article.querySelector('[data-gxt-115-main]')||article;
      slot.appendChild(button);
    }
    return Promise.resolve();
  }
  function avsoxKickMagnet(article){
    const mark=article?.querySelector?.('button.gxt-magnet-button');
    if(!mark||mark.dataset.gxtFlight==='1'||article.querySelector('a.gxt-115-control.is-on'))return;
    const url=article.dataset.url||mark.dataset.url||'';
    if(!url)return;
    mark.dataset.gxtFlight='1';
    magnetStatus(mark,'正在查磁力','is-wait');
    if(!gxt228MagnetMissing(mark,{code:'PRIMARY_PENDING',url})){mark.dataset.gxtFlight='';mark.textContent='暂无可查来源';}

  }
  const gxt244AvsoxLinkCache=new Map();
  function gxt244ExtractAvsoxLinks(doc,base){
    const out=[],seen=new Set(),origin=new URL(base).origin;
    for(const a of doc.querySelectorAll('a[href]')){
      let u;try{u=new URL(a.getAttribute('href'),base);}catch{continue;}
      if(u.origin!==origin)continue;
      const m=u.pathname.match(/^\/(?:cn\/)?(studios?|companies?|makers?|series|seriess|stars?|actresses?|actors?|performers?)\/([^/]+)\/?$/i);if(!m||seen.has(u.href))continue;
      const name=String(a.textContent||'').replace(/\s+/g,' ').trim();if(!name||name.length>100)continue;
      const kind=/^series/i.test(m[1])?'系列':/^(?:studios?|companies?|makers?)$/i.test(m[1])?'片商':'人物';
      seen.add(u.href);out.push({name,kind,url:u.href});
    }return out.slice(0,40);
  }
  async function gxt244AvsoxLinks(article,url){
    if(!url||article.querySelector('[data-gxt244-links]')||article.dataset.gxt244LinksBusy)return;
    article.dataset.gxt244LinksBusy='1';
    try{
      let rows=gxt244AvsoxLinkCache.get(url);if(!rows){const page=await fetchDetailShared(url);if(!samePreviewPage(url,page.url))return;rows=gxt244ExtractAvsoxLinks(page.doc,page.url);gxt244AvsoxLinkCache.set(url,rows);if(gxt244AvsoxLinkCache.size>100)gxt244AvsoxLinkCache.delete(gxt244AvsoxLinkCache.keys().next().value);}
      if(!article.isConnected||!article.classList.contains('gxt-open')||!rows.length)return;
      const box=document.createElement('div');box.dataset.gxt244Links='1';box.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0';
      for(const row of rows){const b=gxt228Button(box,row.kind+' · '+row.name,()=>openUrl(row.url));b.style.touchAction='manipulation';let timer=0,x=0,y=0,held=false,moved=false,tapAt=0;
        const cancel=()=>clearTimeout(timer),menu=()=>{held=true;const d=gxt230Dialog(row.kind+' · '+row.name);gxt228Button(d.box,'复制链接',()=>{copyText(row.url);d.close();});gxt228Button(d.box,'设置关注入口',async()=>{d.close();if(scanning||foreignLease())return toast('请先停止扫描');const catId=row.kind==='人物'?'jp_actress':'jp_series';const name=await askFrosted({title:'设置 AVSOX 独立入口',placeholder:'关注名称',value:row.name,ok:'保存'});if(!name||scanning||foreignLease())return;try{requireWritable();const state=loadState();let e=state.watchlist.find(w=>w.catId===catId&&sameWatchName(w.name,name));if(!e){e={catId,region:'jp',name:String(name).trim()};state.watchlist.push(e);}if(e.sourcePageUrls?.avsox&&e.sourcePageUrls.avsox!==row.url&&!confirm('替换现有 AVSOX 入口？'))return;e.sourcePageUrls={...(e.sourcePageUrls||{}),avsox:row.url};saveState(state);toast('已保存 AVSOX 入口');}catch(err){toast(err.message);}});};
        b.addEventListener('pointerdown',e=>{held=false;moved=false;x=e.clientX;y=e.clientY;timer=setTimeout(menu,550);});b.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10){moved=true;cancel();}});b.addEventListener('pointerup',e=>{cancel();if(e.pointerType==='touch'&&!held&&!moved){tapAt=Date.now();e.preventDefault();e.stopPropagation();openUrl(row.url);}});for(const k of ['pointercancel','pointerleave'])b.addEventListener(k,()=>{moved=true;cancel();});
        b.addEventListener('contextmenu',e=>{e.preventDefault();cancel();if(!held)menu();});
        const click=b._gxt228Action;b._gxt228Action=()=>{if(held||moved||Date.now()-tapAt<500){held=false;return;}click();};b.addEventListener('click',e=>{if(held){e.preventDefault();e.stopImmediatePropagation();held=false;}},true);
      }
      article.append(box);
    }catch{}finally{delete article.dataset.gxt244LinksBusy;}
  }
  function toggleAvsoxPlainRow(article){
    if(!article)return;
    const open=article.classList.contains('gxt-open');
    const hasMagnet=!!article.querySelector('[data-gxt-115-slot]');
    if(open&&hasMagnet){closeAvsoxPlainRow(article);syncAvsoxPlainToggle();return;}
    gxt241OpenedRecord('',article.dataset.url);
    article.classList.add('gxt-open');gxt230BackNative=article;gxt230ArmBack();
    avsoxPlainCover(article);
    avsoxPlainMagnet(article);
    if(!article.querySelector('[data-gxt229-native]'))void avsoxFillCover(article);
    avsoxKickMagnet(article);
    void gxt244AvsoxLinks(article,article.dataset.url);
    syncAvsoxPlainToggle();
  }
  function ensureAvsoxPlainToggle(){
    let button=document.getElementById('gxt-avsox-plain-toggle');
    if(button)return button;
    button=document.createElement('button');
    button.id='gxt-avsox-plain-toggle';
    button.type='button';
    button.hidden=true;
    button.textContent='显示图';
    button.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      const rows=document.querySelectorAll('#gxt-avsox-plain .gxt-avsox-row');
      if(avsoxPlainAnyOpen()){
        delete document.documentElement.dataset.gxtAvsoxAll;
        for(const row of rows)closeAvsoxPlainRow(row);
      }else{
        document.documentElement.dataset.gxtAvsoxAll='1';
        const list=[...rows];
        const step=index=>{
          if(document.documentElement.dataset.gxtAvsoxAll!=='1')return;
          const row=list[index];
          if(!row)return;
          if(!row.isConnected){step(index+1);return;}
          const go=()=>{
            const img=row.querySelector('img');
            if(!img){step(index+1);return;}
            row.classList.add('gxt-open');
            let moved=false;
            const next=()=>{
              if(moved||document.documentElement.dataset.gxtAvsoxAll!=='1')return;
              moved=true;
              setTimeout(()=>step(index+1),120);
            };
            if(img.complete)next();
            else{
              const timer=setTimeout(next,4000);
              img.addEventListener('load',()=>{clearTimeout(timer);next();},{once:true});
              img.addEventListener('error',()=>{clearTimeout(timer);next();},{once:true});
            }
          };
          row.classList.add('gxt-open');
          avsoxPlainCover(row);
          if(row.querySelector('[data-gxt229-native]')){step(index+1);return;}
          if(row.querySelector('img')){go();return;}
          void avsoxLoadCover(row).then(()=>{
            if(document.documentElement.dataset.gxtAvsoxAll!=='1'||!row.isConnected)return;
            if(!row.querySelector('img'))row.classList.remove('gxt-open');
            go();
          });
        };
        step(0);
      }
      syncAvsoxPlainToggle();
    });
    (document.body||document.documentElement).appendChild(button);
    return button;
  }
  function showAvsoxPlainStatus(text){
    const box=ensureAvsoxPlainBox();
    box.replaceChildren();
    const note=document.createElement('div');
    note.className='gxt-avsox-status';
    note.textContent=text;
    box.appendChild(note);
    syncAvsoxPlainToggle();
  }
  function gotoAvsoxPlainPage(page){
    const url=new URL(location.href);
    if(page<=1)url.searchParams.delete('page');
    else url.searchParams.set('page',String(page));
    avsoxPlainKey='';
    avsoxPlainSig='';
    history.pushState({},'',url.href);
    setTimeout(()=>{if(avsoxPlainWanted())mountAvsoxPlain();},0);
  }
  function paintAvsoxPlainRows(rows,page,word){
    avsoxNotedHref=location.href;
    const box=ensureAvsoxPlainBox();
    box.replaceChildren();
    gxt227NativeBrowseBar(box);
    if(!rows.length){showAvsoxPlainStatus('这一页没有');return;}
    let patterns=[];
    try{
      const watch=readStateSnapshot().state?.watchlist;
      patterns=titleMatchers(Array.isArray(watch)?watch:[]);
    }catch{}
    
    for(const row of rows){
      const article=document.createElement('article');
      article.className='gxt-avsox-row';
      article.dataset.id=row.id;
      article.dataset.url=row.url;
      article.dataset.code=row.code||'';
      article.dataset.cover=row.cover||'';
      const title=document.createElement('div');
      title.className='gxt-avsox-title';
      title.textContent=row.title;
      try{decorateTitle(title,patterns,'jp');}catch{}
      if(row.date){
        const date=document.createElement('span');
        date.className='gxt-avsox-date';
        date.textContent=' '+row.date;
        title.appendChild(date);
      }
      article.appendChild(title);
      
      box.appendChild(article);
    }
    if(word){
      const pager=document.createElement('div');
      pager.className='gxt-avsox-pager';
      const prev=document.createElement('button');
      prev.type='button';
      prev.textContent='上一页';
      prev.disabled=page<=1;
      prev.addEventListener('click',()=>{if(page>1)gotoAvsoxPlainPage(page-1);});
      const note=document.createElement('span');
      note.textContent='第 '+page+' 页';
      const next=document.createElement('button');
      next.type='button';
      next.textContent='下一页';
      next.disabled=(Number(rows.rawCount)||rows.length)<AVSOX_PAGE_SIZE;
      next.addEventListener('click',()=>gotoAvsoxPlainPage(page+1));
      pager.append(prev,note,next);
      box.appendChild(pager);
    }
    syncAvsoxPlainToggle();gxt242AttachAvsox(box);
  }
  function offerAvsoxMovies(list){
    if(!avsoxPlainWanted()||avsoxWordOf()||avsoxFilterOf())return;
    let rows=[];
    try{rows=avsoxRows(avsoxMoviesSorted(list));}catch{return;}
    if(!rows.length)return;
    const sig=rows.map(row=>row.id).join(',');
    if(sig===avsoxPlainSig)return;
    avsoxPlainSig=sig;
    document.documentElement.classList.add('gxt-avsox-plain');
    ensureAvsoxPlainStyle();
    holdAvsoxNativeImages();
    holdAvsoxSwipe();
    ensureAvsoxPlainBox();
    ensureAvsoxPlainToggle();
    paintAvsoxPlainRows(rows,avsoxPageOf(),'');
  }
  function mountAvsoxPlain(){
    if(!avsoxPlainWanted()){clearAvsoxPlain();return;}
    document.documentElement.classList.add('gxt-avsox-plain');
    ensureAvsoxPlainStyle();
    holdAvsoxNativeImages();
    holdAvsoxSwipe();
    ensureAvsoxPlainBox();
    ensureAvsoxPlainToggle();
    const word=avsoxWordOf();
    const filter=avsoxFilterOf();
    const page=avsoxPageOf();
    const key=(filter?filter.type+':'+filter.id:(word||location.pathname))+'|'+page;
    if(key===avsoxPlainKey&&(avsoxPlainBusy===key||document.querySelector('#gxt-avsox-plain .gxt-avsox-row')))return;
    avsoxPlainKey=key;
    if(!word&&!filter){
      if(!document.querySelector('#gxt-avsox-plain .gxt-avsox-row'))showAvsoxPlainStatus('正在读取列表');
      return;
    }
    const token=++avsoxPlainToken;
    avsoxPlainBusy=key;
    showAvsoxPlainStatus('正在读取列表');
    const job=filter?loadAvsoxFilter(filter.type,filter.id,page):loadAvsoxPage(word,page);
    job.then(rows=>{
      if(token!==avsoxPlainToken)return;
      avsoxPlainBusy='';
      paintAvsoxPlainRows(rows,page,word||filter.id);
    }).catch(err=>{
      if(token!==avsoxPlainToken)return;
      avsoxPlainBusy='';
      showAvsoxPlainStatus(String(err?.message||'列表没读出来'));
    });
  }
  function watchAvsoxPlainNav(){
    if(document.documentElement.dataset.gxtAvsoxPlainNav==='1')return;
    document.documentElement.dataset.gxtAvsoxPlainNav='1';
    let href=location.href;
    const check=()=>{
      if(location.href===href)return;
      href=location.href;
      avsoxPlainKey='';
      avsoxPlainSig='';
      armAvsoxDetailMagnet();
      if(avsoxPlainWanted())mountAvsoxPlain();
      else clearAvsoxPlain();
    };
    const wrap=fn=>function(){const result=fn.apply(this,arguments);check();return result;};
    history.pushState=wrap(history.pushState);
    history.replaceState=wrap(history.replaceState);
    window.addEventListener('popstate',check);
  }
  function placeAvsoxTidyButton(){
    if(!isAvsoxSite())return;
    watchAvsoxPlainNav();
    armAvsoxDetailMagnet();
    if(avsoxPlainWanted())mountAvsoxPlain();
    else clearAvsoxPlain();
  }
  function avsoxWordFromHref(href){
    try{
      const u=new URL(String(href||''),'https://btsow.garden');
      const part=u.searchParams.get('key')||u.searchParams.get('q')||decodeURIComponent((u.pathname.match(/^\/search\/(.+?)\/?$/i)||u.hash.match(/^#\/search\/(.+?)\/?$/i)||[])[1]||'');
      if(part&&!/^search$/i.test(part))return part;
    }catch{}
    return '';
  }
  function placeAvsoxDetailMagnet(){
    const id=(location.pathname.match(/\/movies\/([a-z0-9]+)\/?$/i)||[])[1]||'';
    const on=isAvsoxSite()&&!!id;
    const old=document.getElementById('gxt-avsox-detail-115');
    if(!on){old?.remove();return;}
    if(old&&old.dataset.id===id&&(old.dataset.loading==='1'||old.dataset.done==='1'||old.querySelector('a.gxt-115-control')))return;
    old?.remove();
    const box=document.createElement('div');
    box.id='gxt-avsox-detail-115';
    box.dataset.id=id;
    box.dataset.loading='1';
    box.className='gxt-115-slot';
    box.setAttribute('data-gxt-115-slot','1');
    box.style.cssText='position:fixed;left:12px;right:12px;bottom:78px;z-index:2147483646;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.94);box-shadow:0 8px 28px rgba(0,0,0,.2)';
    const main=document.createElement('div');
    main.setAttribute('data-gxt-115-main','1');
    main.style.cssText='display:flex;align-items:center;gap:8px;width:100%';
    const mark=document.createElement('button');
    mark.type='button';
    mark.className='gxt-magnet-button is-off';
    mark.textContent='115下载';
    mark.dataset.url=location.href;
    mark.dataset.source='avsox';
    const buttonWord=avsoxWordFromHref(document.querySelector('a.resource-button[href],a[href*="btsow."][href*="/search/"]')?.getAttribute('href'));
    mark.dataset.title=buttonWord||avsoxSearchWord(location.href,document.title)||document.title;
    main.appendChild(mark);
    box.appendChild(main);
    (document.body||document.documentElement).appendChild(box);
    magnetStatus(mark,buttonWord?'正在查 '+buttonWord:'正在查红按钮的番号','is-wait');
    mark.dataset.code=buttonWord||avsoxSearchWord(location.href,document.title);mark.dataset.region='jp';
    box.dataset.loading='';box.dataset.done='1';
    if(!gxt228MagnetMissing(mark,{code:'PRIMARY_PENDING',url:location.href}))magnetStatus(mark,'暂无可查来源','is-none');

  }
  function armAvsoxDetailMagnet(){
    document.getElementById('gxt-avsox-detail-115')?.remove();
  }
  function bindTitleExpand(){
    if(document.documentElement.dataset.gxtTitleExpand)return;
    document.documentElement.dataset.gxtTitleExpand='1';
    document.addEventListener('click',event=>{
      const raw=event.target;
      const t=raw instanceof Element?raw:raw?.parentElement;
      if(!(t instanceof Element))return;
      if(gxt221HasTitleSelection(t))return;
      const followBtn=t.closest('[data-action="follow-title"]');
      if(followBtn&&!followBtn.closest('#gxt-root')){
        event.preventDefault();event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        void confirmFollowTitle(followBtn);
        return;
      }
      if(t.closest('#gxt-title-mode'))return;
      if(t.closest('#gxt-root')){
        const cloud=t.closest('a.gxt-115-link,a.gxt-found-link,a.gxt-115-control');
        const magnet=cloud&&(cloud.dataset.magnet||cloud.getAttribute('href')||'');
        if(magnet&&/^magnet:\?/i.test(magnet)){
          event.preventDefault();
          event.stopPropagation();
          if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
          openMagnet(magnet,null);
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        const hit=t.closest('[data-action]');
        const title=t.closest('.gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title');
        if(title||(hit&&!hit.disabled))onRootClick(event);
        return;
      }
      const magnetBtn=t.closest('a.gxt-115-control');
      if(magnetBtn||t.closest('[data-gxt-115-slot]')){
        if(magnetBtn){
          const uri=magnetBtn.dataset.magnet||magnetBtn.getAttribute('data-magnet')||'';
          if(uri){event.preventDefault();event.stopPropagation();if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();openMagnet(uri,null);}
        }else{
          const mark=t.closest('button.gxt-magnet-button');
          if(mark&&mark.dataset.gxtFlight!=='1'&&!mark.disabled){
            event.preventDefault();event.stopPropagation();
            if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
            const row=mark.closest('#gxt-avsox-plain .gxt-avsox-row');
            if(row){avsoxKickMagnet(row);return;}
            void fetchOneMagnet(mark);
          }
        }
        return;
      }
      if(t.closest('[data-gxt-row-tools],[data-row-action],[data-gxt-rescue],[data-gxt-rescue-toggle]'))return;
      if(t.closest('[data-gxt244-links]'))return;
      const plainRow=t.closest('#gxt-avsox-plain .gxt-avsox-row');
      if(plainRow){
        event.preventDefault();event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        toggleAvsoxPlainRow(plainRow);
        return;
      }
      if(t.closest('button,a.gxt-115-link,[data-row-action],input,textarea,select,#gxt-title-mode,#gxt-fab,#gxt-native-toolbar,#gxt-avsox-plain-toggle,#gxt-avsox-back'))return;
      if(t.closest('[data-gxt-row-tools]')&&!t.closest('img,.gxt-preview-gallery,.poster,.gxt-cover'))return;
      if(t.closest('#gxt-root')||onDetailDocument())return;
      if(isBt4gSite()||isBtsowSite())return;
      if(nativeListPage()){
        const link=t.closest('a:is([href*="/v/"],[data-gxt-href*="/v/"]),a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"]),a[data-gxt-href]');
        const host=t.closest('tr,.movie-list .item,.gxt-jp-card')||link?.closest('.movie-list .item,tr');
        if(!host&&!link)return;
        let info=host&&(listRowInfo.get(host)||listRowInfo.get(t.closest('td')||host)||(link&&listRowInfo.get(link)));
        if(!info){
          const a=link||host?.querySelector('a:is([href*="/v/"],[data-gxt-href*="/v/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"]),a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a[data-gxt-href]');
          const raw=a?.getAttribute('data-gxt-href')||a?.getAttribute('href')||'';
          if(!raw)return;
          let url='';
          try{url=new URL(raw,location.href).href;}catch{return;}
          const titleEl=host?.querySelector('.video-title,.gxt-readable-title')||a;
          info={card:a?.closest('td')||host||a,url,title:(titleEl?.getAttribute?.('title')||titleEl?.textContent||'').replace(/\s+/g,' ').trim(),known:true,titleEl:titleEl||a};
          if(host)listRowInfo.set(host,info);
        }
        event.preventDefault();event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        openSharedRow(info);
        return;
      }
      if(isAvsoxSite()){
        if(document.documentElement.classList.contains('gxt-avsox-plain')){
          const card=t.closest('a.movie-card[href*="/movies/"], .movie-wall a[href*="/movies/"], .movie-list a[href*="/movies/"]');
          const id=(card?.getAttribute('href')||'').match(/\/movies\/([a-z0-9]+)/i)?.[1]||'';
          const row=id?document.querySelector('#gxt-avsox-plain .gxt-avsox-row[data-id="'+id+'"]'):null;
          if(row){event.preventDefault();event.stopPropagation();if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();row.scrollIntoView({block:'nearest'});toggleAvsoxPlainRow(row);}
          return;
        }
        const card=t.closest('a.movie-card[href*="/movies/"], .movie-wall a[href*="/movies/"], .movie-list a[href*="/movies/"]');
        if(!card)return;
        event.preventDefault();event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
        document.documentElement.classList.add('gxt-avsox-tidy');
        toggleAvsoxFunctions(card);
        return;
      }
      const row=t.closest('[data-gxt-title-row]');
      if(!row)return;
      const title=t.closest('.gxt-row-title');
      const link=t.closest('a[href]');
      const resultLink=row.matches('a[href]')||!!(link&&row.contains(link)&&(link.classList.contains('gxt-row-title')||link.classList.contains('gxt-readable-title')||link.matches('a.box,a.movie-card')||/\/(?:torrent|view|v|movies)\//i.test(link.getAttribute('href')||'')));
      if(!(title&&row.contains(title))&&!resultLink)return;
      event.preventDefault();event.stopPropagation();
      if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      if(title&&row.contains(title))toggleTitleRow(row);
    },true);
  }
  function ensureTitleMode(){
    bindTitleExpand();
    applyTitleMode();
    if(!document.getElementById('gxt-title-mode-style')){
      const style=document.createElement('style');style.id='gxt-title-mode-style';
      style.textContent=`
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) [data-gxt-row-tools],
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) [data-gxt-inline-preview],
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) .gxt-preview-gallery,
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) .gxt-watch-quick,
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) button,
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) a[href^="magnet:"],
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) a[href*="magnet:?"],
        html.gxt-titles-only tr.gxt-preview-row,
        html.gxt-titles-only #gxt-root .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) .gxt-unread-preview,
        html.gxt-titles-only #gxt-root .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) .gxt-unread-tools:not(.gxt-row-primary),
        html.gxt-titles-only #gxt-root .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) .gxt-go-site-wrap,
        #gxt-root .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) .gxt-unread-tools,
        #gxt-root:not(.gxt-nav-pics) .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) .gxt-unread-preview{display:none!important}
        #gxt-root.gxt-nav-pics .gxt-unread-preview,#gxt-root .gxt-unread-list-row.gxt-row-open .gxt-unread-preview{display:block!important}
        #gxt-root .gxt-unread-preview img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}
        html.gxt-titles-only tr.gxt-row-open + tr.gxt-preview-row{display:table-row!important}
        html.gxt-titles-only a.movie-card:not(.gxt-row-open) img,
        html.gxt-titles-only a.movie-card:not(.gxt-row-open) [data-gxt-row-tools],
        html.gxt-titles-only a.movie-card:not(.gxt-row-open) [data-gxt-avsox-resource],
        html.gxt-titles-only .movie-list .item:not(.gxt-row-open) img,
        html.gxt-titles-only .movie-list .item:not(.gxt-row-open) [data-gxt-row-tools],
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) img,
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) .cover,
        html.gxt-titles-only a.movie-card[data-gxt-title-row]:not(.gxt-row-open) img.poster,
        html.gxt-titles-only #gxt-root .gxt-unread-list-row:not(.gxt-name-row):not(.gxt-row-open) img{display:none!important}
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) a.box:not(:has(.video-title)){display:none!important}
        html.gxt-titles-only [data-gxt-title-row]:not(.gxt-row-open) a.box{height:auto!important;min-height:0!important;padding-top:0!important;padding-bottom:0!important;background-image:none!important}
        html.gxt-titles-only a.movie-card[data-gxt-title-row].gxt-row-open [data-gxt-row-tools]{display:contents!important}
        html.gxt-titles-only #gxt-native-toolbar button{display:inline-block!important}
        [data-gxt-title-row].gxt-row-shut [data-gxt-row-tools],[data-gxt-title-row].gxt-row-shut [data-gxt-inline-preview],[data-gxt-title-row].gxt-row-shut .gxt-preview-gallery,[data-gxt-title-row].gxt-row-shut .gxt-watch-quick,[data-gxt-title-row].gxt-row-shut button,[data-gxt-title-row].gxt-row-shut a[href^="magnet:"],[data-gxt-title-row].gxt-row-shut a[href*="magnet:?"],[data-gxt-title-row].gxt-row-shut img,[data-gxt-title-row].gxt-row-shut .cover,#gxt-root .gxt-unread-list-row.gxt-row-shut:not(.gxt-name-row) .gxt-unread-preview,#gxt-root .gxt-unread-list-row.gxt-row-shut:not(.gxt-name-row) .gxt-unread-tools:not(.gxt-row-primary),#gxt-root .gxt-unread-list-row.gxt-row-shut:not(.gxt-name-row) .gxt-go-site-wrap{display:none!important}
        #gxt-root .gxt-search-pop{display:none}
        #gxt-root .gxt-unread-list-row.gxt-search-open .gxt-search-pop{display:block;margin-top:6px}
        #gxt-root .gxt-search-pop .gxt-btn-line{display:flex;flex-wrap:wrap;gap:6px}
        #gxt-root .gxt-rescue-pop{display:none;margin-top:8px}
        #gxt-root .gxt-unread-list-row.gxt-rescue-open .gxt-rescue-pop{display:block}
        [data-gxt-title-row].gxt-row-shut a.box{height:auto!important;min-height:0!important;padding-top:0!important;padding-bottom:0!important;background-image:none!important}
        [data-gxt-title-row].gxt-row-shut #gxt-native-toolbar button{display:inline-block!important}
        #gxt-root button.gxt-detail-btn{background:#22c55e!important;border-color:#22c55e!important;color:#fff!important;box-shadow:0 8px 18px rgba(34,197,94,.28)!important}
        [data-gxt-row-tools] button:not([data-gxt-javdb-115]),a.movie-card [data-gxt-avsox-resource]{background:rgba(255,255,255,.62)!important;border:1px solid rgba(255,255,255,.85)!important;color:#14944f!important;box-shadow:0 6px 16px rgba(18,70,51,.08)!important;backdrop-filter:blur(16px) saturate(1.45)!important;-webkit-backdrop-filter:blur(16px) saturate(1.45)!important}
        a.gxt-115-link,a.gxt-115-control.is-on,button.gxt-115-link,.gxt-magnet-button.is-on,#gxt-javdb-fixed-115,[data-gxt-javdb-115]{background:#e11d48!important;background-image:none!important;border:1px solid #e11d48!important;color:#fff!important;border-radius:999px!important;box-shadow:none!important}
        #gxt-title-mode,#gxt-fab{position:fixed!important;right:14px!important;left:auto!important;z-index:2147483646!important;width:108px!important;height:44px!important;padding:0 12px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.85)!important;background:rgba(255,255,255,.62)!important;color:#14944f!important;font:700 15px/44px system-ui,sans-serif!important;letter-spacing:.2px!important;text-align:center!important;box-shadow:0 8px 24px rgba(18,70,51,.12)!important;backdrop-filter:blur(18px) saturate(1.5)!important;-webkit-backdrop-filter:blur(18px) saturate(1.5)!important;cursor:pointer!important}
        #gxt-fab{bottom:calc(108px + env(safe-area-inset-bottom))!important}
        #gxt-title-mode{bottom:calc(162px + env(safe-area-inset-bottom))!important}
        html.gxt-titles-only tr.gxt-preview-row,html.gxt-titles-only tr.gxt-row-open + tr.gxt-preview-row,html.gxt-titles-only .movie-list img,html.gxt-titles-only table.table-list img,html.gxt-titles-only table.torrent-list img{display:none!important}
        html.gxt-pics-all table.torrent-list .gxt-preview-gallery,html.gxt-pics-all table.torrent-list .gxt-preview-gallery img,html.gxt-pics-all table.torrent-list img.gxt-row-pic,html.gxt-titles-only table.torrent-list tr.gxt-func-open .gxt-preview-gallery,html.gxt-titles-only table.torrent-list tr.gxt-func-open .gxt-preview-gallery img,html.gxt-titles-only table.torrent-list tr.gxt-row-open .gxt-preview-gallery,html.gxt-titles-only table.torrent-list tr.gxt-row-open .gxt-preview-gallery img{display:block!important;visibility:visible!important;width:100%!important;max-width:100%!important;height:auto!important;opacity:1!important}
        table.torrent-list tr:not(.gxt-func-open):not(.gxt-row-open) [data-gxt-sukebei-detail]{display:none!important}
        #gxt-root .gxt-unread-list-row:not(.gxt-row-open) [data-action="follow-title"],.gxt-func-host:not(.gxt-func-open) [data-gxt-follow-bar]{display:none!important}
        html.gxt-titles-only button.gxt-list-func,html.gxt-titles-only button.gxt-avsox-func{display:inline-flex!important}
        .gxt-pic-wrap [data-gxt-115-slot],.movie-list [data-gxt-115-slot]{position:absolute!important;left:8px!important;bottom:8px!important;z-index:5!important;display:flex!important;flex-flow:row wrap!important;gap:6px!important;align-items:center!important;width:auto!important;margin:0!important}
        .gxt-pic-wrap{position:relative!important;display:block!important;width:100%!important}
        [data-gxt-115-slot] .is-on{background:#e11d48!important;border-color:#e11d48!important;color:#fff!important}
        [data-gxt-115-slot] .is-off{background:#9ca3af!important;border-color:#9ca3af!important;color:#fff!important}
        [data-gxt-115-slot] .gxt-magnet-state{display:inline-flex!important;align-items:center!important;min-height:28px!important;padding:0 10px!important;border-radius:999px!important;background:rgba(255,255,255,.9)!important;font:700 12px/1 system-ui,sans-serif!important}
        [data-gxt-115-slot] .gxt-magnet-state.is-wait{color:#a16207!important}
        [data-gxt-115-slot] .gxt-magnet-state.is-ready{color:#047857!important}
        [data-gxt-115-slot] .gxt-magnet-state.is-none{color:#6b7280!important;font-size:12px!important}
        .gxt-rescue-card{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;width:100%!important;height:auto!important;gap:8px!important;margin:8px 0 0!important}
        .gxt-rescue-card [data-gxt-115-main]{display:flex!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;width:auto!important;max-width:100%!important;margin:0!important}
        .gxt-rescue-card [data-gxt-115-main] > .gxt-115-control,.gxt-rescue-card [data-gxt-115-main] > .gxt-magnet-button{flex:0 0 auto!important;width:auto!important;margin:0!important}
        [data-gxt-row-tools] [data-gxt-rescue-toggle],[data-gxt-rescue-toggle]{flex:0 0 auto!important;box-sizing:border-box!important;min-height:36px!important;margin:0!important;padding:6px 16px!important;border:0!important;border-radius:16px!important;background:#eceff1!important;color:#111827!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;font:700 15px/1.2 system-ui,sans-serif!important}
        [data-gxt-rescue]{flex-direction:column!important;gap:8px!important;width:100%!important;margin:0!important}
        [data-gxt-rescue] > div{display:grid!important;gap:8px!important;width:100%!important;margin:0!important}
        [data-gxt-row-tools] [data-gxt-rescue] button,[data-gxt-rescue] button{box-sizing:border-box!important;width:100%!important;min-height:42px!important;margin:0!important;padding:8px 10px!important;border:0!important;border-radius:16px!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;font:700 16px/1.2 system-ui,sans-serif!important;text-align:center!important}
        [data-gxt-rescue] button[data-gxt-kind="default"]{background:#e7f0ff!important;color:#2563eb!important}
        [data-gxt-rescue] button[data-gxt-kind="series"]{background:#e7f6ec!important;color:#17803d!important}
        [data-gxt-rescue] button[data-gxt-kind="person"]{background:#f3e8ff!important;color:#7c3aed!important}
        #gxt-title-mode[hidden]{display:none!important}
        #gxt-root > #gxt-title-mode{position:absolute!important;right:12px!important;left:auto!important;bottom:calc(108px + env(safe-area-inset-bottom))!important;z-index:40!important}
      `;
      document.documentElement.appendChild(style);
    }
    if(document.getElementById('gxt-title-mode'))return;
    const button=document.createElement('button');
    button.id='gxt-title-mode';button.type='button';
    button.addEventListener('click',()=>{
      if(root?.style.display==='flex'){
        const allOn=listPreviewOn();
        try{GM_setValue(LIST_PREVIEW_KEY,!allOn);}catch{}
        if(allOn){
          titleOpenIds.clear();
          root.classList.remove('gxt-nav-pics');
          root.querySelectorAll('.gxt-row-open').forEach(el=>el.classList.remove('gxt-row-open'));
        }else root.classList.add('gxt-nav-pics');
        syncPicButton();
        render();
        return;
      }
      try{GM_setValue(LIST_PREVIEW_KEY,!anyPicOpen());}catch{}
      applyTitleMode();try{refreshNativeRows();}catch{}
    });
    (document.body||document.documentElement).appendChild(button);
    applyTitleMode();
  }
  function byStoredNewest(a,b){return (Number(b.addedAt)||0)-(Number(a.addedAt)||0)||byNewest(a,b);}
  function watchNewest(state,e){
    let best=0;
    for(const id of state.keywordItems[keyOf(e)]||[]){const it=state.items[id];if(it)best=Math.max(best,itemTime(it));}
    return best||Number(state.scanInfo[keyOf(e)]?.lastSuccess)||0;
  }
  function sortedWatches(state,catId){
    const list=state.watchlist.filter(e=>e.catId===catId).sort((a,b)=>entryStats(state,b).fresh-entryStats(state,a).fresh||watchNewest(state,b)-watchNewest(state,a)||String(a.name).localeCompare(String(b.name),'zh-CN'));
    const ranks=new Map(gxt233OrderRead(catId).map((key,i)=>[key,i]));
    return list.sort((a,b)=>(ranks.get(keyOf(a))??Infinity)-(ranks.get(keyOf(b))??Infinity)||0);
  }
  function gxt233OrderRead(catId){try{const x=GM_getValue('gxt233-watch-order',{})?.[catId];return Array.isArray(x)?x:[];}catch{return [];}}
  function gxt233OrderSave(catId,visible){
    const all=sortedWatches(loadState(),catId).map(keyOf),selected=new Set(visible);
    if(visible.length<2||selected.size!==visible.length||visible.some(key=>!all.includes(key)))return false;
    let i=0;const order=all.map(key=>selected.has(key)?visible[i++]:key);
    try{const old=GM_getValue('gxt233-watch-order',{})||{};GM_setValue('gxt233-watch-order',{...old,[catId]:order});return true;}catch{return false;}
  }
  function visibleWatches(state,catId){
    const list=sortedWatches(state,catId);
    if(catId!=='jp_series')return list;
    const mode=jpCutMode(state);
    if(mode==='all')return list;
    return list.filter(e=>entryCut(e)===mode);
  }
  function gxt243MergeClicks(state){
    try{
      const bag=GM_getValue('gxt243-click-stats',{})||{};
      for(const e of state.watchlist||[]){const key=keyOf(e),x=bag[key],old=state.clickStats[key];if(x&&Number.isSafeInteger(x.count)&&x.count>=0&&Number(x.lastClick)>=(old?.lastClick||0)&&x.count>=(old?.count||0))state.clickStats[key]=x;}
    }catch{}
    return state;
  }
  function recordWatchClick(key){
    try{
      const state=arguments[1]||loadState();if(!entryByKey(state,key))return false;
      const old=GM_getValue('gxt243-click-stats',{})||{},previous=state.clickStats[key];
      const count=Math.min(Number.MAX_SAFE_INTEGER,Math.max(Number(old[key]?.count)||0,Number(previous?.count)||0)+1);
      const entry={count,lastClick:Date.now()};state.clickStats[key]=entry;
      // Write only the small click counter, never the thousands of records.
      const keep=new Set(state.watchlist.map(keyOf));
      GM_setValue('gxt243-click-stats',Object.fromEntries(Object.entries({...old,[key]:entry}).filter(([k])=>keep.has(k))));
      return true;
    }catch(err){console.warn('[gxt] click counter',err);return false;}
  }
  function readAutoBackups(){
    const snapshots=[];
    for(let slot=0;slot<AUTO_BACKUP_KEYS.length;slot++){
      const x=GM_getValue(AUTO_BACKUP_KEYS[slot],null);
      if(isRecord(x)&&typeof x.id==='string'&&Number.isFinite(x.createdAt)&&isRecord(x.state)&&Array.isArray(x.state.watchlist)){
        snapshots.push({...x,slot});
      }
    }
    return snapshots.sort((a,b)=>b.createdAt-a.createdAt||b.slot-a.slot);
  }
  function autoBackup(state,id,label='扫描自动备份'){
    const list=readAutoBackups();
    const old=list.find(x=>x.id===id);
    const used=new Set(list.map(x=>x.slot));
    const free=AUTO_BACKUP_KEYS.findIndex((k,i)=>!used.has(i));
    const slot=old?old.slot:free>=0?free:list[list.length-1].slot;
    const snapshot={id,createdAt:Date.now(),label,watchCount:state.watchlist.length,total:globalStats(state).total,state:JSON.parse(JSON.stringify(state))};
    // One independent slot write: existing newer backups are not rewritten.
    GM_setValue(AUTO_BACKUP_KEYS[slot],snapshot);
    try{GM_setValue(AUTO_BACKUP_ERROR,'');}catch{}
    return snapshot;
  }
  function safeAutoBackup(state,id,label){
    try{autoBackup(state,id,label);return true;}
    catch(err){
      console.warn('[gxt] automatic backup failed',err);
      try{GM_setValue(AUTO_BACKUP_ERROR,err.message||String(err));}catch{}
      return false;
    }
  }
  function ownsLease(){const l=readLease();return !!activeLeaseId&&l?.owner===TAB_ID&&l.leaseId===activeLeaseId;}
  function checkRemoteStop(){
    const req=GM_getValue(STOP_REQUEST_KEY,null);
    if(!activeLeaseId||!isRecord(req)||!(Number(req.expires)>Date.now())||req.owner!==TAB_ID||req.leaseId!==activeLeaseId)return false;
    requestStop(true);return true;
  }
  function leaseHeartbeat(){
    if(!ownsLease()){if(scanning)requestStop(true);return;}
    if(checkRemoteStop()||stopScan)return;
    const lease=readLease();
    if(lease?.owner===TAB_ID&&lease.leaseId===activeLeaseId&&Number(lease.expires)-Date.now()<=LEASE_MS-15000){
      GM_setValue(LOCK_KEY,{owner:TAB_ID,leaseId:activeLeaseId,expires:Date.now()+LEASE_MS});
    }
  }
  function acquireLease(){
    if(handoffBusy||foreignLease()||activeLeaseId)return false;
    const leaseId=leaseToken();
    GM_setValue(LOCK_KEY,{owner:TAB_ID,leaseId,expires:Date.now()+LEASE_MS});
    const l=readLease();if(l?.owner!==TAB_ID||l.leaseId!==leaseId)return false;
    activeLeaseId=leaseId;handoffLeaseId=null;handoffStatus='';
    // Poll only while scanning; no additional extension permissions required.
    leaseTimer=setInterval(leaseHeartbeat,1000);
    return true;
  }
  function releaseLease(){
    if(leaseTimer!==null){clearInterval(leaseTimer);leaseTimer=null;}
    if(ownsLease())GM_setValue(LOCK_KEY,null);
    activeLeaseId=null;
  }
  function releaseHandoffReservation(){
    const l=readLease();
    if(handoffLeaseId&&l?.owner===TAB_ID&&l.leaseId===handoffLeaseId)GM_setValue(LOCK_KEY,null);
    handoffLeaseId=null;
  }
  function handoffDelay(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
  function scanLockHtml(){
    if(handoffBusy)return '<div class="gxt-note">正在停止其他标签页扫描… 已保存的进度不会删除。</div>';
    if(foreignLease())return '<div class="gxt-note"><b>其他标签页占用了扫描</b><div>可在这里停止旧扫描并保留断点。</div><div class="gxt-btn-row"><button class="gxt-btn red" data-action="stop-other-scan">停止其他标签页扫描</button></div></div>';
    return handoffStatus?'<div class="gxt-status"><span>'+esc(handoffStatus)+'</span></div>':'';
  }
  function refreshLeaseView(){
    if(!root||root.style.display!=='flex'||scanning)return;
    try{
      const box=root.querySelector('#gxt-scan-lock-state');if(box)box.innerHTML=scanLockHtml();
      const state=loadState();renderNav(state,globalStats(state));
    }catch(err){console.warn('[gxt] scan lock status',err);}
  }
  async function stopOtherScan(){
    if(scanning)return toast('本标签页正在扫描，请点停止');
    if(handoffBusy)return;
    const target=foreignLease();
    if(!target){handoffStatus='没有其他扫描占用，可继续扫描';refreshLeaseView();return toast(handoffStatus);}
    const op=leaseToken();handoffOp=op;handoffBusy=true;handoffStatus='';refreshLeaseView();
    let status='';
    try{
      // Target the exact old scan, not every scan that tab may start in future.
      GM_setValue(STOP_REQUEST_KEY,{owner:target.owner,leaseId:target.leaseId||'',requestId:op,expires:Date.now()+LEASE_MS});
      const start=Date.now();
      for(let i=0;i<7;i++){
        await handoffDelay(500);if(handoffOp!==op)return;
        const current=foreignLease();
        if(!current){status='其他扫描已停止，可继续扫描';return;}
        if(!sameLease(target,current)){status='扫描占用已变化，请再次确认';return;}
        if(Date.now()-start>=HANDOFF_WAIT_MS)break;
      }
      // An unrefreshed older script may not understand STOP_REQUEST_KEY. Do not
      // clear the lock: reserve it for this tab, so legacy ownership checks fail
      // and an in-flight legacy scan cannot proceed into its next write.
      const current=foreignLease();
      if(!current){status='其他扫描已停止，可继续扫描';return;}
      if(!sameLease(target,current)){status='扫描占用已变化，请再次确认';return;}
      const reservation={owner:TAB_ID,leaseId:leaseToken(),expires:Date.now()+HANDOFF_RESERVE_MS,kind:'handoff'};
      handoffLeaseId=reservation.leaseId;GM_setValue(LOCK_KEY,reservation);
      await handoffDelay(1500);if(handoffOp!==op)return;
      if(sameLease(readLease(),reservation))status='旧扫描锁已接管，可继续扫描；原进度已保留';
      else if(!foreignLease())status='扫描锁已释放，可继续扫描';
      else status='仍有其他扫描占用，请再试一次';
    }catch(err){status='停止其他扫描失败：'+(err.message||String(err));console.warn('[gxt] scan handoff',err);}
    finally{
      if(handoffOp===op){handoffOp='';handoffBusy=false;handoffStatus=status;refreshLeaseView();if(status)toast(status);}
    }
  }
  function scopeHere(){
    if(isEnSite())return 'en';
    if(isFc2dbSite())return 'fc2';
    if(isSukebeiSite()||isJpSite())return 'jp';
    return null;
  }
  function canContinueHere(scope){
    const onScript=isEnSite()||isSukebeiSite()||isJpSite()||isFc2dbSite();
    if(scope==='en')return isEnSite();
    if(scope==='jp'||scope==='fc2')return onScript;
    return false;
  }
  function scanLaunchUrl(scope){
    if(scope==='en')return scopeUrl('en');
    if(scope==='fc2')return 'https://fc2db.com/';
    return 'https://sukebei.nyaa.si/';
  }
  function scopeFor(e){return e.region==='en'?'en':'jp';}
  function scopeEntries(state,scope){return state.watchlist.filter(e=>scope==='en'?e.region==='en':scope==='jp'?e.region==='jp':scope==='fc2'?e.region==='jp'&&isFc2(e):false);}
  function scopeLabel(scope){return scope==='en'?'欧美':scope==='en2'?'欧美二':scope==='jp'?'日本':scope==='jp2'?'日本副站':'FC2';}
  function scopeUrl(scope){return scope==='en'?(isEnSite()?location.origin+'/':'https://1337x.to/'):scope==='jp'?(isJpSite()?location.origin+'/':'https://javdb.com/'):FC2_URL;}
  function validNavigationEntry(value){
    if(typeof value!=='string')return '';
    const raw=value.trim();if(!raw||raw.length>2048||/[\x00-\x20\x7f]/.test(raw)||!/^https?:\/\//i.test(raw))return '';
    try{const u=new URL(raw);return ['https:','http:'].includes(u.protocol)&&u.hostname&&!u.username&&!u.password?u.href:'';}catch{return '';}
  }
  const REFERENCE_TOKEN='{keyword}';
  function validReferenceTemplate(value){
    if(typeof value!=='string')return '';
    const raw=value.trim().replace(/%7bkeyword%7d/ig,REFERENCE_TOKEN);
    if(!raw.includes(REFERENCE_TOKEN))return validNavigationEntry(raw);
    const marker='gxtkeywordplaceholder97531';
    if(raw.toLowerCase().includes(marker))return '';
    const normalized=validNavigationEntry(raw.split(REFERENCE_TOKEN).join(marker));
    if(!normalized)return '';
    const u=new URL(normalized);
    // Only a query value or path can hold a keyword, not the domain, credentials or fragment.
    if(u.origin.includes(marker)||u.hash.includes(marker)||!u.pathname.includes(marker)&&![...u.searchParams.values()].some(x=>x.includes(marker))||[...u.searchParams.keys()].some(x=>x.includes(marker)))return '';
    return normalized.split(marker).join(REFERENCE_TOKEN);
  }
  function referenceDestination(link,title){
    const template=validReferenceTemplate(link?.url);if(!template)return '';
    if(!template.includes(REFERENCE_TOKEN))return template;
    const term=collectionText(title,500);if(!term)return '';
    try{
      const encoded=encodeURIComponent(term);
      const built=validNavigationEntry(template.split(REFERENCE_TOKEN).join(encoded));
      return built&&new URL(built).origin===new URL(template.split(REFERENCE_TOKEN).join('example')).origin?built:'';
    }catch{return '';}
  }
  function openReference(link,title){
    const url=referenceDestination(link,title);
    if(!url){toast('检索地址无效，或没有识别到当前标题');return;}
    openUrl(url);
  }
  function referenceLabel(link){return link.url.includes(REFERENCE_TOKEN)?(/(?:搜索|检索|下载)$/.test(link.name)?link.name:link.name+' 检索'):link.name+' ↗';}
  function customNavigationEntry(state,scope){
    return ['en','jp','fc2','en2','jp2'].includes(scope)?validNavigationEntry(state.navigationEntries?.[scope]):'';
  }
  // Keep manual navigation defaults separate from the scanner's fixed routes.
  function defaultManualEntry(scope){return scope==='fc2'?FC2_BACKUP_URL:isSupplementalScope(scope)?'':scopeUrl(scope);}
  function manualNavigationEntry(state,scope){return customNavigationEntry(state,scope)||(['en','jp','fc2'].includes(scope)?defaultManualEntry(scope)+ENTRY_HASH:'');}
  function normalizeListEntries(value){
    const raw=record(value),out={};
    for(const scope of ['en','jp','fc2']){
      const url=validReferenceTemplate(raw[scope]||'');
      if(url&&url!==LIST_ENTRY_DEFAULTS[scope])out[scope]=url;
    }
    return out;
  }
  function normalizeScanSources(value){
    const raw=record(value);
    const custom=validReferenceTemplate(raw.jpCustom||'');
    const mode=['javdb','btsow','bt4g','avsox'].includes(raw.jp)?raw.jp:raw.jp==='custom'&&custom?'custom':'sukebei';
    const en=['btsow','bt4g'].includes(raw.en)?raw.en:'1337';
    const out={jp:mode,en};
    if(custom)out.jpCustom=custom;
    return out;
  }
  function japanScanChoice(state){
    const mode=state?.scanSources?.jp;
    if(mode==='javdb'||mode==='btsow'||mode==='bt4g'||mode==='avsox')return mode;
    if(mode==='custom'&&validReferenceTemplate(state.scanSources.jpCustom||''))return 'custom';
    return 'sukebei';
  }
  function japanScanTemplate(state){
    const choice=japanScanChoice(state);
    if(choice==='avsox')return 'https://avsox.shop/cn/search/{keyword}';
    if(choice==='javdb')return 'https://javdb.com/search?f=all&q={keyword}&sb=1';
    if(choice==='bt4g')return 'https://bt4gprx.com/search?q={keyword}&orderby=time&page=rss';
    if(choice==='btsow')return 'https://btsow.garden/search/{keyword}';
    if(choice==='custom')return validReferenceTemplate(state.scanSources.jpCustom);
    return SUKEBEI_TEMPLATE;
  }
  function japanScanLabel(state){
    const choice=japanScanChoice(state);
    return choice==='javdb'?'JavDB':choice==='avsox'?'AVSOX无码':choice==='btsow'?'BTSOW':choice==='bt4g'?'BT4G':choice==='custom'?'自定义':'Sukebei';
  }
  function japanScanHost(state){
    try{return new URL(japanScanTemplate(state).split('{keyword}').join('x')).hostname.toLowerCase();}catch{return 'sukebei.nyaa.si';}
  }
  function japanScanHome(state){
    if(japanScanChoice(state)==='avsox')return 'https://avsox.shop/cn';
    try{return new URL(japanScanTemplate(state).split('{keyword}').join('x')).origin+'/';}catch{return 'https://sukebei.nyaa.si/';}
  }
  function japanScanUrl(state,entry){
    if(japanScanChoice(state)==='javdb')return javdbSearchUrl(entry);
    const template=japanScanTemplate(state);
    const keyword=sourceKeyword(entry,japanScanChoice(state));
    if(!keyword)return '';
    if(template.includes('{keyword}'))return referenceDestination({url:template},keyword);
    try{
      const u=new URL(template);
      if(!u.searchParams.has('q'))u.searchParams.set('q',keyword);
      return u.href;
    }catch{return '';}
  }
  function seriesSearchKeyword(name){
    const raw=String(name||'').trim();
    const code=raw.match(/^[A-Za-z]{1,12}-?\d{2,6}/);
    return code?code[0].replace(/-+$/,''):raw;
  }
  function japanSeriesKeyword(name){
    const raw=String(name||'').trim();
    if(has(JP_KEYWORD_MAP,raw))return JP_KEYWORD_MAP[raw];
    return seriesSearchKeyword(raw);
  }
  function japanSeriesNeedles(name){
    const raw=String(name||'').trim();
    const out=[];
    for(const word of [japanSeriesKeyword(raw),seriesSearchKeyword(raw),has(JP_KEYWORD_MAP,raw)?JP_KEYWORD_MAP[raw]:'',raw]){
      if(word&&!out.includes(word))out.push(word);
    }
    if(raw==='熟女俱乐部'){
      for(const word of ['Jukujo_club','熟女倶楽部'])if(!out.includes(word))out.push(word);
    }
    return out;
  }
  function japanWatchKeyword(entry){
    const name=String(entry?.name||'').trim();
    if(entry?.catId==='jp_series')return japanSeriesKeyword(name);
    return getSearchKeyword(name,'jp');
  }
  function cleanWatchKeyword(value){
    const text=String(value||'').replace(/[\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim();
    return text.length>80?text.slice(0,80):text;
  }
  function automaticKeyword(entry){
    if(!entry)return '';
    if(entry.region==='jp'||String(entry.catId||'').startsWith('jp'))return japanWatchKeyword(entry);
    return getSearchKeyword(entry.name||'',entry.region||'en');
  }
  function watchKeyword(entry){
    return cleanWatchKeyword(entry?.keyword)||automaticKeyword(entry);
  }
  function cleanSourceKeywords(raw,base){
    const out={};
    if(!isRecord(raw))return out;
    const skip=cleanWatchKeyword(base);
    for(const key of ['sukebei','javdb','avsox','btsow','bt4g','custom','1337']){
      const word=cleanWatchKeyword(raw[key]);
      if(word&&word!==skip)out[key]=word;
    }
    return out;
  }
  function sourceKeyword(entry,source){
    return cleanWatchKeyword(entry?.sourceKeywords?.[source])||watchKeyword(entry);
  }
  function entrySourceId(state,entry){
    return entry?.region==='jp'?japanScanChoice(state):enScanChoice(state);
  }
  function seriesNeedles(entry,extra){
    const names=entry?.catId==='jp_series'?japanSeriesNeedles(entry.name):[];
    for(const word of [watchKeyword(entry),extra]){
      const clean=cleanWatchKeyword(word);
      if(clean&&!names.includes(clean))names.push(clean);
    }
    return names;
  }
  function sukebeiSearchUrl(keyword){
    if(!keyword)return '';
    return 'https://sukebei.nyaa.si/?q='+encodeURIComponent(keyword)+'&f=0&c=0_0&s=id&o=desc';
  }
  function sukebeiSeriesUrl(name){
    const keyword=japanSeriesKeyword(name);
    if(!keyword)return '';
    return 'https://sukebei.nyaa.si/?q='+encodeURIComponent(keyword)+'&f=0&c=0_0&s=id&o=desc';
  }
  function btsowPageUrl(name,page){
    return 'https://btsow.garden/search/'+encodeURIComponent(name)+(Number(page)>1?'?page='+Number(page):'');
  }
  function javdbSearchUrl(entry){
    const keyword=sourceKeyword(entry,'javdb');
    if(!keyword)return '';
    const base=isJpSite()?location.origin:'https://javdb.com';
    return base+'/search?f=all&q='+encodeURIComponent(keyword)+'&sb=1';
  }
  function seriesTitleHit(title,name){
    const text=String(title||'').normalize('NFKC').toLowerCase();
    const key=String(name||'').normalize('NFKC').trim().toLowerCase();
    if(key.length<2)return false;
    const parts=key.split(/\s+/).filter(Boolean).map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    if(!parts.length)return false;
    const found=new RegExp(parts.join('\\s+'),'u').exec(text);
    if(!found)return false;
    if(/^[a-z0-9 ._-]+$/i.test(key)){
      const before=text[found.index-1]||'',after=text[found.index+found[0].length]||'';
      if(/[a-z0-9]/i.test(before)||(/[a-z0-9]/i.test(after)&&key!=='jukujo'))return false;
    }
    return true;
  }
  function filterSeriesPage(page,name){
    const names=(Array.isArray(name)?name:[name]).filter(Boolean);
    const out=(page||[]).filter(row=>names.some(n=>seriesTitleHit(row.title,n)));
    out.unparsedRows=Number(page?.unparsedRows)||0;
    out.filteredRows=(page||[]).length-out.length;out.duplicateRows=Number(page?.duplicateRows)||0;
    out.rawCount=Number(page?.rawCount)||((page||[]).length+out.unparsedRows);
    return out;
  }
  function setJapanScan(mode){
    if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再换源');
    const state=loadState();
    state.scanSources=normalizeScanSources(state.scanSources);
    if(mode==='custom'){
      const previous=state.scanSources.jpCustom||japanScanTemplate(state);
      void (async()=>{
        const value=await askFrosted({title:'日本和 FC2 的扫描地址',value:previous,placeholder:'用 {keyword} 表示名称。留空恢复 Sukebei',ok:'保存'});
        if(value===null)return;
        const url=value.trim()?validReferenceTemplate(value):'';
        if(value.trim()&&!url)return alert('请输入完整的 http/https 地址，名称位置写成 {keyword}。');
        const next=loadState();
        next.scanSources=normalizeScanSources(next.scanSources);
        if(url){next.scanSources.jpCustom=url;next.scanSources.jp='custom';}
        else next.scanSources.jp='sukebei';
        requireWritable();
        saveState(next);
        if(gxt222FollowSelectedSource('jp'))return;
        render();toast('日本和 FC2 现在用 '+japanScanLabel(loadState()));
      })();
      return;
    }else if(mode==='javdb'||mode==='sukebei'||mode==='btsow'||mode==='bt4g'||mode==='avsox'){
      state.scanSources.jp=mode;
    }else return;
    requireWritable();
    saveState(state);
    if(gxt222FollowSelectedSource('jp'))return;
    render();toast('日本和 FC2 现在用 '+japanScanLabel(loadState()));
  }
  function enScanChoice(state){
    const mode=state?.scanSources?.en;
    return mode==='btsow'||mode==='bt4g'?mode:'1337';
  }
  function enScanLabel(state){
    const choice=enScanChoice(state);
    return choice==='btsow'?'BTSOW':choice==='bt4g'?'BT4G':'1337';
  }
  function setEnScan(mode){
    if(!['1337','btsow','bt4g'].includes(mode))return;
    if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再换源');
    const state=loadState();
    state.scanSources=normalizeScanSources(state.scanSources);
    state.scanSources.en=mode;
    requireWritable();
    saveState(state);
    if(gxt222FollowSelectedSource('en'))return;
    render();toast('欧美现在用 '+enScanLabel(loadState()));
  }
  function enScanSwitchHtml(state){
    const choice=enScanChoice(state);
    const button=(mode,label)=>`<button type="button" class="gxt-btn ${choice===mode?'blue':''}" data-action="scan-source" data-scope="en" data-source="${mode}">${label}</button>`;
    return `<div class="gxt-btn-row gxt-source-switch">${button('1337','1337')}${button('btsow','BTSOW')}${button('bt4g','BT4G')}</div><div class="gxt-sub">换来源会记住；必要时自动切换网站，保留导航位置。</div>`;
  }
  const UNCENSORED_CODES=new Set(['heyzo','1pondo','carib','caribbean','caribpr','tokyohot','c0930','h0930','h4610','kin8','xxxav','10musume','pacopacomama','muramura','fc2','fc2ppv','gachi','gachinco','mesubuta','1000giri','nyoshin','laforet','jukujo']);
  const CENSORED_CODES=new Set(['ssis','sone','midv','mida','ipx','ipzz','ipz','jul','juq','juy','jux','pred','meyd','stars','start','fsdss','cawd','mide','ssni','snis','abw','abf','fns','dass','roe','venx','jur','adn','atid','same','miab','waaa','pppe','pppd','ebwh','dldss','hmn','hnd','kbi','nkkd','ngod','wanz','ebod','vec','sprd','gvg','ofje','sspd','huntb','mida','ssis']);
  const UNCENSORED_WORDS=['一本道','加勒比','カリビアン','東京熱','东京热','天然むすめ','パコパコママ','ムラムラ','金8天国','エッチな0930'];
  function jpCutMode(state){return ['censored','uncensored','cracked'].includes(state?.jpCut)?state.jpCut:'all';}
  function seriesToken(text){
    const raw=String(text||'').normalize('NFKC');
    if(/fc2(?:\s*-?\s*ppv)?\s*-?\s*\d{3,8}/i.test(raw))return 'fc2';
    const code=raw.match(/(?:^|[^A-Za-z0-9])([A-Za-z]{2,12})-?\d{2,6}(?![A-Za-z0-9])/);
    return code?code[1].toLowerCase():'';
  }
  function codeCut(token){
    const t=String(token||'').toLowerCase().replace(/[^a-z0-9]/g,'');
    if(!t)return '';
    if(UNCENSORED_CODES.has(t))return 'uncensored';
    if(CENSORED_CODES.has(t))return 'censored';
    return '';
  }
  function nameCut(name){
    const text=String(name||'').normalize('NFKC');
    if(/破解|无码流出|無碼流出|无修正流出|無修正流出|解密版/.test(text)||/舞ワイフ|mywife|madonna|マドンナ/i.test(text))return 'cracked';
    if(/fc2/i.test(text)||/熟女俱乐部|熟女倶楽部|jukujo|マンコ図鑑|人妻斬/i.test(text)||UNCENSORED_WORDS.some(word=>text.includes(word)))return 'uncensored';
    const compact=text.toLowerCase().replace(/[^a-z0-9]/g,'');
    if([...UNCENSORED_CODES].some(code=>compact===code||compact.startsWith(code)))return 'uncensored';
    if(/center\s*village|センタービレッジ/i.test(text))return 'censored';
    return codeCut(seriesToken(text)||text);
  }
  function entryCut(entry){
    if(!entry||entry.region!=='jp')return '';
    if(isFc2(entry))return 'uncensored';
    return nameCut(entry.name);
  }
  function itemCut(title, entry){
    const text=String(title||'').normalize('NFKC');
    const cracked=/破解|无码流出|無碼流出|无修正流出|無修正流出|解密版/.test(text);
    let base='';
    if(/fc2/i.test(text)||UNCENSORED_WORDS.some(word=>text.includes(word)))base='uncensored';
    if(!base){
      const token=seriesToken(text);
      if(token)base=codeCut(token);
    }
    if(!base)base=entryCut(entry);
    if(cracked&&base!=='uncensored')return 'cracked';
    return base;
  }
  function passJpCut(title, mode, entry){
    if(mode==='all')return true;
    return itemCut(title, entry)===mode;
  }
  function setJpCut(mode){
    if(!['all','censored','uncensored','cracked'].includes(mode))return;
    const state=loadState();
    state.jpCut=mode;
    requireWritable();
    saveState(state);
    if(view.type==='detail')view.feedPage=0;
    forceScrollTop=true;
    render();
  }
  function jpCutSwitchHtml(state){
    const mode=jpCutMode(state);
    const button=(id,label)=>`<button type="button" class="gxt-btn ${mode===id?'blue':''}" data-action="jp-cut" data-cut="${id}">${label}</button>`;
    return `<div class="gxt-btn-row gxt-source-switch">${button('all','全部')}${button('censored','有码')}${button('uncensored','无码')}${button('cracked','破解')}</div><div class="gxt-source-note">按系列番号分。认不出的只在「全部」。扫描数量不变。</div>`;
  }
  function japanScanSwitchHtml(state){
    const choice=japanScanChoice(state);
    const button=(mode,label)=>`<button type="button" class="gxt-btn ${choice===mode?'blue':''}" data-action="scan-source" data-source="${mode}">${label}</button>`;
    return `<div class="gxt-btn-row gxt-source-switch">${button('sukebei','Sukebei')}${button('javdb','JavDB')}${button('avsox','AVSOX无码')}${button('btsow','BTSOW')}${button('bt4g','BT4G')}<button type="button" class="gxt-btn ${choice==='custom'?'blue':''}" data-action="scan-source" data-source="custom">改地址</button></div><div class="gxt-sub">换来源会记住，日本和 FC2 一起变；必要时自动切换网站并保留导航位置。</div>`;
  }
  function scanSourceHome(scope,state){
    state=state||loadState();
    if(scope==='en'){
      const choice=enScanChoice(state);
      if(choice==='bt4g')return 'https://bt4gprx.com/';
      if(choice==='btsow')return 'https://btsow.garden/';
      return 'https://1337x.to/';
    }
    return japanScanHome(state);
  }
  function onScanSource(scope,state){
    state=state||loadState();
    const host=location.hostname.toLowerCase();
    if(scope==='en'){
      const choice=enScanChoice(state);
      if(choice==='1337')return isEnSite();
      if(choice==='bt4g')return /bt4g/i.test(host);
      if(choice==='btsow')return host.toLowerCase()==='btsow.garden';
      return false;
    }
    const choice=japanScanChoice(state);
    if(choice==='sukebei')return isSukebeiSite();
    if(choice==='javdb')return isJpSite();
    if(choice==='avsox')return isAvsoxSite();
    if(choice==='bt4g')return /bt4g/i.test(host);
    if(choice==='btsow')return host.toLowerCase()==='btsow.garden';
    try{return new URL(japanScanHome(state)).hostname.toLowerCase()===host;}catch{return false;}
  }
  function scanJumpButton(state,scope){
    if(scope!=='en'&&scope!=='jp')return '';
    if(onScanSource(scope,state))return '';
    const label=scope==='en'?enScanLabel(state):japanScanLabel(state);
    return `<button type="button" class="gxt-go-site" data-action="open-scan-home" data-scope="${scope}">去 ${esc(label)}</button>`;
  }
  function scanJumpHtml(state,scope){
    const html=scanJumpButton(state,scope);
    return html?`<div class="gxt-go-site-wrap">${html}</div>`:'';
  }
  function rowSiteJumpHtml(source){
    const host=location.hostname.toLowerCase();
    let site='',label='';
    if(source==='1337x'){if(isEnSite())return '';site='1337';label='1337';}
    else if(source==='javdb'){if(isJpSite())return '';site='javdb';label='JavDB';}
    else if(source==='sukebei'){if(isSukebeiSite())return '';site='sukebei';label='Sukebei';}
    else if(source==='bt4g'){if(/bt4g/i.test(host))return '';site='bt4g';label='BT4G';}
    else if(source==='btsow'){if(/btsow/i.test(host))return '';site='btsow';label='BTSOW';}
    else return '';
    return `<div class="gxt-go-site-wrap"><button type="button" class="gxt-go-site" data-action="open-row-site" data-site="${site}">去 ${esc(label)}</button></div>`;
  }
  function scanSourceOutside(state,region){
    const label=region==='jp'?japanScanLabel(state):enScanLabel(state);
    const cut=region==='jp'?' · '+({censored:'有码',uncensored:'无码',cracked:'破解'}[jpCutMode(state)]||'全部'):'';
    const jump=scanJumpButton(state,region==='jp'?'jp':'en');
    const head=`<div class="gxt-btn-row"><button type="button" class="gxt-btn blue" data-action="toggle-source-bar">扫描来源 · ${esc(label)}${esc(cut)}</button>${jump}</div>`;
    if(!sourceBarOpen)return head+'<div class="gxt-sub">点「扫描来源」展开设置，换站后自动返回本页。</div>';
    if(region==='jp')return `${head}${japanScanSwitchHtml(state)}${jpCutSwitchHtml(state)}`;
    return `${head}${enScanSwitchHtml(state)}`;
  }
  function scanSourceBar(state,entry){
    const editor=sourceKeywordBar(state,entry);
    if(entry.region!=='jp')return `${enScanSwitchHtml(state)}${editor}<div id="gxt-feed-pager"></div>`;
    return `${japanScanSwitchHtml(state)}${jpCutSwitchHtml(state)}${editor}<div id="gxt-feed-pager"></div>`;
  }
  function listEntryTemplate(state,scope){
    return validReferenceTemplate(state.listEntries?.[scope]||'')||LIST_ENTRY_DEFAULTS[scope]||'';
  }
  function listEntryCustom(state,scope){
    const url=validReferenceTemplate(state.listEntries?.[scope]||'');
    return !!(url&&url!==LIST_ENTRY_DEFAULTS[scope]);
  }
  function activeListScope(entry){
    if(['en','jp','fc2'].includes(view.listEntry))return view.listEntry;
    if(entry?.region==='en')return 'en';
    if(entry&&isFc2(entry))return 'fc2';
    return 'jp';
  }
  function listEntryUrl(state,entry,scope){
    const template=listEntryTemplate(state,scope);
    const keyword=watchKeyword(entry);
    if(!keyword)return '';
    if(template.includes('{keyword}'))return referenceDestination({url:template},keyword);
    try{
      const u=new URL(template);
      if(/nyaa\.si$/i.test(u.hostname))return u.origin+'/?q='+encodeURIComponent(keyword)+'&f=0&c=0_0&s=id&o=desc';
      if(/1337x\./i.test(u.hostname))return u.origin+'/sort-search/'+encodeURIComponent(keyword)+'/time/desc/1/';
      if(/javdb\.com$/i.test(u.hostname))return u.origin+'/search?f=all&q='+encodeURIComponent(keyword)+'&sb=1';
      if(/bt4g/i.test(u.hostname))return u.origin+'/search?q='+encodeURIComponent(keyword)+'&orderby=time';
      if(!u.searchParams.has('q')&&!u.searchParams.has('keyword'))u.searchParams.set('q',keyword);
      return u.href;
    }catch{return '';}
  }
  function listEntryKind(url){
    try{
      const host=new URL(url).hostname;
      if(/1337x\./i.test(host))return '1337';
      if(/javdb\.com$/i.test(host))return 'javdb';
      if(/nyaa\.si$/i.test(host))return 'sukebei';
      if(/bt4g/i.test(host))return 'bt4g';
    }catch{}
    return 'open';
  }
  function listEntryHost(state,scope){
    try{return new URL(listEntryTemplate(state,scope).split('{keyword}').join('x')).hostname.replace(/^www\./,'');}catch{return '';}
  }
  function listEntryBar(state,entry){
    const active=activeListScope(entry);
    const buttons=['en','jp','fc2'].map(scope=>`<button type="button" class="gxt-btn ${scope===active?'blue':''}" data-action="use-list-entry" data-scope="${scope}">${esc(scopeLabel(scope))} · ${esc(listEntryHost(state,scope))}</button>`).join('');
    return `<div class="gxt-btn-row">${buttons}<button type="button" class="gxt-btn" data-action="edit-list-entry" data-scope="${active}">改入口</button></div><div class="gxt-sub">当前是${esc(scopeLabel(active))}${listEntryCustom(state,active)?'，已自定义':'，默认'}。不改的话欧美是 1337，日本和 FC2 都是 Sukebei。点另一个就换，扫描来源不变。</div>`;
  }
  async function editListEntry(scope){
    if(!['en','jp','fc2'].includes(scope))return;
    if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再修改入口');
    const state=loadState();
    const previous=listEntryTemplate(state,scope);
    const value=await askFrosted({title:scopeLabel(scope)+' 搜索入口',value:previous,placeholder:'用 {keyword} 表示名称。留空恢复默认',ok:'保存'});
    if(value===null)return;
    const url=value.trim()?validReferenceTemplate(value):'';
    if(value.trim()&&!url)return alert('请输入完整的 http/https 地址。名称的位置写成 {keyword}。');
    requireWritable();
    const next=loadState();next.listEntries=normalizeListEntries(next.listEntries);
    if(url&&url!==LIST_ENTRY_DEFAULTS[scope])next.listEntries[scope]=url;else delete next.listEntries[scope];
    saveState(next);render();toast(url&&url!==LIST_ENTRY_DEFAULTS[scope]?'入口已保存':'已恢复默认入口');
  }
  function isJukujoSeries(entry){
    return entry?.catId==='jp_series'&&/熟女俱乐部|熟女倶楽部|jukujo/i.test(String(entry.name||''));
  }
  function entrySiteUrl(state,entry){
    if(!entry)return '';
    if(entry.region==='jp'&&isFc2(entry)){
      const custom=customNavigationEntry(state,'fc2');
      if(custom)return custom;
    }
    if(entry.region!=='jp'){
      const choice=enScanChoice(state);
      const keyword=sourceKeyword(entry,choice);
      if(!keyword)return '';
      if(choice==='bt4g')return 'https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time';
      if(choice==='btsow')return btsowPageUrl(keyword,1);
      const base=isEnSite()?location.origin:'https://1337x.to';
      return base+'/sort-search/'+encodeURIComponent(keyword)+'/time/desc/1/';
    }
    const choice=japanScanChoice(state);
    const keyword=sourceKeyword(entry,choice);
    if(choice==='bt4g')return keyword?'https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time':'';
    if(choice==='sukebei'&&entry.catId==='jp_series')return sukebeiSearchUrl(keyword);
    return japanScanUrl(state,entry);
  }
  function entrySiteLabel(state,entry){
    if(entry?.region==='jp'&&isFc2(entry)&&customNavigationEntry(state,'fc2'))return 'FC2';
    return entry?.region==='jp'?japanScanLabel(state):enScanLabel(state);
  }
  function bareListHome(url){
    try{
      const u=new URL(url),path=u.pathname.replace(/\/+$/,'')||'/';
      return (path==='/'||path==='/cn'||path==='/cn/search'||path==='/search')&&!['q','query','key','keyword','search','searchword'].some(k=>u.searchParams.get(k)?.trim());
    }catch{return false;}
  }
  function pageUrlFits(entry,url){
    let host='';
    try{host=new URL(url).hostname.toLowerCase();}catch{return false;}
    const jp=entry?.region==='jp'||String(entry?.catId||'').startsWith('jp');
    if(jp)return /avsox\.|javdb\.com$|nyaa\.si$|bt4g|btsow/i.test(host);
    return /1337x\.|bt4g|btsow/i.test(host);
  }
  function watchPageMatchesSource(url,source,state){
    if(source==='custom'){
      const template=validReferenceTemplate(state?.scanSources?.jpCustom||'');
      try{return !!template&&new URL(url).hostname===new URL(template.replaceAll('{keyword}','x')).hostname;}catch{return false;}
    }
    return sourceFromUrl(url)===(source==='1337'?'1337x':source);
  }
  function sourcePageUrl(state,entry){
    const source=entrySourceId(state,entry);
    const own=validNavigationEntry(entry?.sourcePageUrls?.[source]);
    if(own&&!bareListHome(own)&&watchPageMatchesSource(own,source,state))return source==='btsow'&&gxt240OldBtsowUrl(own)?btsowPageUrl(avsoxWordFromHref(own)||sourceKeyword(entry,source),1):own;
    return '';
  }
  function watchNavigationUrl(state,entry){
    return sourcePageUrl(state,entry)||entrySiteUrl(state,entry)||mainSearchUrl(entry);
  }
  const GXT227_BROWSE_SOURCES=[['sukebei','Sukebei'],['javdb','JavDB'],['avsox','AVSOX']];
  function gxt227BrowseUrl(state,entry,source){
    if(entry?.region!=='jp'||!GXT227_BROWSE_SOURCES.some(([id])=>id===source))return '';
    const scoped={...state,scanSources:{...state.scanSources,jp:source}};
    // No fallback to a different site's global FC2 entry.
    const own=sourcePageUrl(scoped,entry);
    const generated=source==='sukebei'?sukebeiSearchUrl(sourceKeyword(entry,source)):japanScanUrl(scoped,entry);
    const url=own||generated;
    return url&&watchPageMatchesSource(url,source,scoped)&&!bareListHome(url)?url:'';
  }
  function gxt227BrowseBar(state,entry){
    if(entry?.region!=='jp')return '';
    const buttons=GXT227_BROWSE_SOURCES.map(([source,label])=>{
      const url=gxt227BrowseUrl(state,entry,source);
      return url?`<button type="button" class="gxt-btn blue" data-action="go-browse-source" data-key="${esc(keyOf(entry))}" data-site="${esc(source)}">${esc(label)}</button>`:'';
    }).join('');
    return buttons?`<div class="gxt-sub">浏览来源（不改变扫描设置）</div><div class="gxt-btn-row">${buttons}</div>`:'';
  }
  function gxt227BrowseEntry(state,raw,source){
    if(!GXT227_BROWSE_SOURCES.some(([id])=>id===source))return null;
    const current=searchPageIdentity(raw,source);
    if(!current)return null;
    const hits=(state.watchlist||[]).filter(entry=>{
      if(entry.region!=='jp')return false;
      const url=gxt227BrowseUrl(state,entry,source);
      const candidate=url&&searchPageIdentity(url,source);
      // The site is already verified by sourceFromUrl. Ignore pagination only.
      return candidate&&candidate.signature===current.signature;
    });
    return hits.length===1?hits[0]:null;
  }
  let gxt227NativeBrowseHref='',gxt227NativeBrowseEntry=null;
  function gxt227NativeBrowseBar(container=null){
    const source=sourceFromUrl(location.href);
    if(!GXT227_BROWSE_SOURCES.some(([id])=>id===source)||onDetailDocument())return;
    const href=location.href.split('#')[0];
    if(href!==gxt227NativeBrowseHref){
      gxt227NativeBrowseHref=href;
      gxt227NativeBrowseEntry=gxt227BrowseEntry(loadState(),href,source);
    }
    const old=document.getElementById('gxt-227-browse');
    if(!gxt227NativeBrowseEntry){old?.remove();return;}
    const list=container||document.querySelector('table.torrent-list,.movie-list,.movie-wall');
    if(!list||!list.isConnected)return;
    if(old&&old.dataset.href===href&&(container?old.parentElement===container:old.nextElementSibling===list))return;
    old?.remove();
    const state=loadState(),entry=entryByKey(state,keyOf(gxt227NativeBrowseEntry));
    if(!entry)return;
    const bar=document.createElement('div');bar.id='gxt-227-browse';bar.dataset.href=href;
    bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px;margin:6px 8px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;font:600 14px/1.35 system-ui,sans-serif;color:#475569';
    const label=document.createElement('span');label.textContent='浏览来源';label.style.flexBasis='100%';bar.append(label);
    for(const [id,name] of GXT227_BROWSE_SOURCES){
      const url=gxt227BrowseUrl(state,entry,id);if(!url)continue;
      const b=document.createElement('button');b.type='button';b.textContent=name;b.disabled=id===source;
      b.style.cssText='flex:1;min-height:36px;border:0;border-radius:8px;background:'+(id===source?'#6ee7b7':'#dbeafe')+';color:'+(id===source?'#14532d':'#1d4ed8')+';font:650 14px system-ui,sans-serif';
      b.addEventListener('click',()=>location.assign(url));bar.append(b);
    }
    if(container)container.prepend(bar);else list.before(bar);
  }
  // 1.9.228: a supplemental lookup never changes the monitored record, its unread
  // flag, or the configured scanning source. The cache and in-flight jobs are separate.
  const GXT228_SOURCES={javdb:'JavDB',sukebei:'Sukebei',avsox:'AVSOX',bt4g:'BT4G',btsow:'BTSOW',knaben:'Knaben',bitsearch:'Bitsearch',btdig:'BTDig',manual:'手动添加'};
  const GXT228_STORE='gxt-supplement-v1';
  const gxt228Listings=new Map(),gxt228Targets=new WeakMap(),gxt228OriginMemo=new Map();
  let gxt228Turn=Promise.resolve(),gxt228Observer=null;
  const gxt228Label=source=>GXT228_SOURCES[source]||source||'原站';
  function gxt228Region(item){
    return item?.region==='jp'||['javdb','sukebei','avsox','fc2db'].includes(item?.source||sourceFromUrl(item?.url||''))?'jp':'en';
  }
  function gxt229NormalizedTitle(title){
    return String(title||'').normalize('NFKC').toLowerCase()
      .replace(/\b(?:1920\s*[x×]\s*1080|1280\s*[x×]\s*720|3840\s*[x×]\s*2160|720\s*[x×]\s*480)\b/gi,' ')
      .replace(/\b(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi]\b|\b(?:8k|4k|uhd|fhd|hd|sd|mp4|mkv|avi|wmv|x264|x265|h264|h265|hevc|web[-_. ]?dl|web[-_. ]?rip)\b/gi,' ')
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
  }
  const GXT239_PAIR='\\d{6}[-_.\\s]+\\d{2,4}';
  const GXT239_SUFFIX='pacopacomama|pacopaco|paco|caribbeancom|caribbean|carib|1pondo|10musume';
  function gxt239PairIds(text){
    const t=String(text||'').normalize('NFKC');
    return [...new Set([...t.matchAll(/(?:^|[^a-z0-9])(\d{6})[-_.\s]+(\d{2,4})(?![a-z0-9])/gi)].map(m=>m[1]+'-'+m[2]))];
  }
  function gxt239PublisherInfo(title){
    const t=String(title||'').normalize('NFKC').toLowerCase(),found=new Set();
    if(/\b(?:caribbeancom|carib|caribbean)\b|カリビアン/.test(t))found.add('caribbeancom');
    if(/\b(?:pacopacomama|pacopaco)\b|パコパコ/.test(t))found.add('pacopacomama');
    if(/\b1pondo\b|一本道/.test(t))found.add('1pondo');
    if(/\b10musume\b|天然むすめ/.test(t))found.add('10musume');
    // The short alias PACO is meaningful only next to a complete catalog pair.
    // Never strip an arbitrary word or infer a publisher from a bare date.
    const suffix=new RegExp('(?:^|[^a-z0-9])'+GXT239_PAIR+'[-_.\\s]+paco(?![a-z0-9])','i');
    const prefix=new RegExp('(?:^|[^a-z0-9])paco[-_.\\s]+'+GXT239_PAIR+'(?![a-z0-9])','i');
    if(suffix.test(t)||prefix.test(t))found.add('pacopacomama');
    return {brand:found.size===1?[...found][0]:'',conflict:found.size>1};
  }
  function gxt229Publisher(title){return gxt239PublisherInfo(title).brand;}
  function gxt239EvidenceTitle(title,stripPairs=false){
    let t=String(title||'').normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/g,'');
    t=t.replace(/[\[【(](?:uncensored|censored|cracked|無修正|无码|無碼|有碼|有码|破解)[\]】)]/gi,' ');
    if(stripPairs){
      // Preserve any non-ASCII character before the number. Short aliases are
      // removed only as exact adjacent catalog decorations, not elsewhere.
      t=t.replace(new RegExp('(^|[^a-z0-9])(?:'+GXT239_SUFFIX+')[-_.\\s]+'+GXT239_PAIR+'(?![a-z0-9])','gi'),'$1 ');
      t=t.replace(new RegExp('(^|[^a-z0-9])'+GXT239_PAIR+'(?![a-z0-9])(?:[-_.\\s]+(?:'+GXT239_SUFFIX+')(?![a-z0-9]))?','gi'),'$1 ');
      t=t.replace(/\b(?:caribbeancom|carib|caribbean|pacopacomama|pacopaco|1pondo|10musume)\b|カリビアンコム|カリビアン|パコパコママ|パコパコ|一本道|天然むすめ/gi,' ');
    }
    t=t.replace(/\b(?:19|20)\d{2}[-/.]\d{1,2}[-/.]\d{1,2}\b/g,' ')
      .replace(/(?:^|[^a-z0-9])(?:h[. _-]?26[45]|x[. _-]?26[45]|full[ ._-]*hd|hdr10|hdr|10[ ._-]*bit|8[ ._-]*bit|avc|aac|hevc|web[ ._-]*(?:dl|rip))(?=$|[^a-z0-9])/gi,m=>/^\w/i.test(m)?' ':m[0]+' ')
      .replace(/(?:19|20)\d{2}年\s*\d{1,2}月\s*\d{1,2}日/g,' ');
    return gxt229NormalizedTitle(t).replace(/\s+/g,'');
  }
  function gxt229PairTitle(title){return gxt239EvidenceTitle(title,true);}
  function gxt239ReleaseDate(item){
    // Torrent upload dates are not the publication date. Use explicit release
    // metadata or a date actually written in the title; never infer from age.
    const values=[item?.releaseDate,item?.release_date,...(['avsox','javdb'].includes(item?.source)?[item?.date]:[]),item?.title];
    for(const value of values){
      const hits=new Set();
      for(const m of String(value||'').normalize('NFKC').matchAll(/(?:^|\D)((?:19|20)\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})(?:日)?(?!\d)/g)){
        const y=Number(m[1]),month=Number(m[2]),day=Number(m[3]),date=new Date(Date.UTC(y,month-1,day));
        if(date.getUTCFullYear()===y&&date.getUTCMonth()===month-1&&date.getUTCDate()===day)hits.add(m[1]+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0'));
      }
      if(hits.size===1)return [...hits][0];
      if(hits.size>1)return '';
    }
    return '';
  }
  function gxt239People(item){
    const out=new Set();
    const fields=[item?.performers,item?.actors,item?.actresses,item?.cast,item?.person,item?.actor,item?.actress];
    if(item?.catId==='jp_actress'&&item?.keyword)fields.push(item.keyword);
    for(const field of fields){
      for(const raw of Array.isArray(field)?field:[field]){
        const name=String(typeof raw==='object'&&raw?raw.name||'':raw||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
        if(!name||name.length>80||/[,、;；|/]/.test(name))continue;
        if(/^[a-z .'-]+$/i.test(name)){if(name.replace(/[^a-z]/g,'').length<6||!name.includes(' '))continue;}
        else if([...name.replace(/\s/g,'')].length<3)continue;
        out.add(name);
      }
    }
    return [...out];
  }
  function gxt239NameInTitle(name,title){
    const t=String(title||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
    if(/^[a-z .'-]+$/i.test(name)){
      const escaped=name.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&').replace(/ +/g,'[ ._-]+');
      return new RegExp('(?:^|[^a-z0-9])'+escaped+'(?![a-z0-9])','i').test(t);
    }
    return t.replace(/\s+/g,'').includes(name.replace(/\s+/g,''));
  }
  function gxt239CrossEvidence(a,b){
    const da=gxt239ReleaseDate(a),db=gxt239ReleaseDate(b),pa=gxt239People(a),pb=gxt239People(b);
    const commonPerson=pa.some(n=>pb.includes(n));
    const personConflict=pa.length>0&&pb.length>0&&!commonPerson;
    const samePerson=commonPerson||!personConflict&&(pa.some(n=>gxt239NameInTitle(n,b.title))||pb.some(n=>gxt239NameInTitle(n,a.title)));
    return {sameDate:!!(da&&db&&da===db),dateConflict:!!(da&&db&&da!==db),samePerson,personConflict};
  }
  function gxt239StrongTitle(a,b,allowMinor=false){
    if(!a||!b)return false;
    if(a===b)return a.length>=8;
    // Only allow near-identical titles when independently corroborated by
    // explicit person and date. Restrict containment to substantial overlap.
    const x=[...a],y=[...b],small=Math.min(x.length,y.length),large=Math.max(x.length,y.length);
    if(small<12||small/large<0.85)return false;
    if(a.includes(b)||b.includes(a))return true;
    if(!allowMinor)return false;
    const pairs=new Map();
    for(let i=0;i<x.length-1;i++){const k=x[i]+x[i+1];pairs.set(k,(pairs.get(k)||0)+1);}
    let common=0;
    for(let i=0;i<y.length-1;i++){const k=y[i]+y[i+1],n=pairs.get(k)||0;if(n){common++;pairs.set(k,n-1);}}
    return 2*common/(x.length+y.length-2)>=0.90;
  }
  function gxt229Resolution(title){
    const values=resolutionValues(title);
    return values.size===1?[...values][0]:0;
  }
  function gxt229ResolvedQuality(value,title){
    let name='';try{name=new URL(value).searchParams.get('dn')||'';}catch{}
    const a=gxt229Resolution(name),b=gxt229Resolution(title);
    return a&&b&&a!==b?0:a||b||0;
  }
  function gxt228Identity(item){
    const title=String(item?.title||'').normalize('NFKC').trim(),code=String(item?.code||'').normalize('NFKC').trim();
    const raw=code||title,part=partMarker(title);
    const dated=/\b(?:19|20)?\d{2}[ ._-]\d{2}[ ._-]\d{2}\b/.test(title);
    const exact=gxt229NormalizedTitle(title);
    if(gxt228Region(item)==='en'){const m=gxt244EnTitle(title);return m?{kind:'title',id:m.id,query:m.query.slice(0,160),part}:null;}
    // Avoid bare date-like numbers, uploader tags, series names, resolution and
    // genuine ambiguous codes. An explicit FC2 identity and an explicit code
    // with letters + serial are stronger than fuzzy title similarity.
    const fc=[...raw.matchAll(/\bFC2[\s_-]*(?:PPV[\s_-]*)?(\d{5,12})\b/gi)].map(m=>m[1]);
    if(new Set(fc).size===1)return {kind:'code',id:'fc2:'+fc[0],query:'FC2-PPV-'+fc[0],part};
    if(fc.length)return null;
    // Numeric date/serial pairs must be recognized before uploader/studio suffixes.
    const pairs=gxt239PairIds(raw),titlePairs=gxt239PairIds(title);
    if(pairs.length){
      const all=[...new Set([...pairs,...titlePairs])];if(all.length!==1)return null;
      const info=gxt239PublisherInfo(title+' '+code),meaning=gxt229PairTitle(title);
      return {kind:'pair',id:all[0],query:all[0],brand:info.brand,brandConflict:info.conflict,meaning,part};
    }
    const candidates=[];
    for(const m of raw.matchAll(/(?:^|[^a-z0-9])([a-z]{2,12})[ ._-]+(\d{2,7})(?![a-z0-9])/gi)){
      const pre=m[1].toLowerCase(),num=m[2];
      if(!code&&/^(?:19|20)\d{2}$/.test(num)&&/\s/.test(m[0]))continue;
      if(/^(?:mp|h|x|hevc|web|hdrip|fhd|uhd|part|disc|dvd|vol|episode|scene|cd|ppv|avc|aac|rar|size|date|hhd|xxx|hd|full)$/i.test(pre)||/^(?:360|480|540|576|720|1080|1440|2160|4320)$/.test(num))continue;
      const id=pre+':'+num;
      if(!candidates.some(x=>x.id===id))candidates.push({kind:'code',id,query:pre.toUpperCase()+'-'+num,part});
    }
    if(candidates.length===1)return candidates[0];
    if(candidates.length>1)return null;
    // Compact catalog IDs may appear after a quality or release prefix.
    // Preserve their actual spelling for the first search, not an invented hyphen.
    const compact=[];
    for(const m of raw.matchAll(/(?:^|[^a-z0-9])([a-z]{2,10})([0-9]{3,7})(?![a-z0-9])/gi)){
      const pre=m[1].toLowerCase(),num=m[2];
      if(/^(?:web|hd|fhd|uhd|hdrip|mp|hhd|xxx|part|disc|dvd|vol|scene|episode|avc|aac|h|x|hevc|cd|ppv|rar|size|date|hdr|fps)$/i.test(pre)||/^(?:19|20)\d{2}$|^(?:360|480|540|576|720|1080|1440|2160|4320)$/.test(num))continue;
      const id=pre+':'+num;if(!compact.some(x=>x.id===id))compact.push({kind:'code',id,query:m[1]+num,part});
    }
    if(compact.length===1)return compact[0];
    if(compact.length>1)return null;
    if((dated||gxt239ReleaseDate(item)||gxt239People(item).length&&exact.length>=18)&&exact.length>=18)return {kind:'title',id:exact,query:title.slice(0,160),part};
    return null;
  }
  function gxt232Queries(id){
    if(!id)return [];
    if(id.kind==='pair')return [id.query,id.query.replace('-','_')];
    if(id.kind==='code'&&!id.id.startsWith('fc2:')){
      const [prefix,serial]=id.id.split(':');
      return [...new Set([id.query,id.query.includes('-')?prefix.toUpperCase()+serial:prefix.toUpperCase()+'-'+serial])];
    }
    return [id.query];
  }
  function gxt243Volume(title){
    const hits=[...String(title||'').normalize('NFKC').matchAll(/(?:^|[^a-z0-9])(?:vol(?:ume)?|part|episode|disc|cd)[. _-]*(\d{1,4})(?![a-z0-9])|第\s*(\d{1,4})\s*[巻話部]/gi)];
    return [...new Set(hits.map(x=>String(Number(x[1]||x[2]))))].sort().join(',');
  }
  function gxt243QueryTitle(item){
    let t=String(item?.title||'').normalize('NFKC').trim();
    const id=gxt228Identity(item);
    if(id&&id.kind!=='title'){
      const parts=id.query.match(/[a-z]+|\d+/gi)||[];
      if(parts.length)t=t.replace(new RegExp('(^|[^a-z0-9])'+parts.join('[\\s._-]*')+'(?![a-z0-9])','gi'),'$1 ');
    }
    t=t.replace(/(?:^|[^a-z0-9])(?:vol(?:ume)?|part|episode|disc|cd)[. _-]*\d{1,4}(?![a-z0-9])|第\s*\d{1,4}\s*[巻話部]/gi,' ')
      .replace(/(?:19|20)\d{2}[-/.年]\d{1,2}[-/.月]\d{1,2}日?/g,' ')
      .replace(/\b(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi]\b|\b(?:8k|4k|uhd|fhd|hd|sd|mp4|mkv|avi|wmv|x264|x265|h264|h265|hevc|web[-_. ]?dl|web[-_. ]?rip)\b/gi,' ')
      .replace(/^[+\s_.,\-:：]+|[。.!！?？,，\s]+$/g,'').replace(/\s+/g,' ').trim();
    return t.slice(0,160);
  }
  function gxt243CoreTitle(title){
    const t=String(title||'').trim();
    const phrases=t.split(/[。！？!?：:、，,・|／/]+/).map(x=>x.trim()).filter(Boolean);
    if(phrases.length>1&&[...phrases[0]].length>=8&&phrases[0].length<t.length)return phrases[0].slice(0,80);
    const words=t.split(/\s+/).filter(Boolean);
    if(words.length>=4)return words.slice(0,Math.max(2,Math.ceil(words.length/2))).join(' ').slice(0,80);
    const chars=[...t];if(chars.length<16)return '';
    // Japanese titles without separators: retain a sufficiently long prefix,
    // preferably ending at a natural particle; do not search tiny fragments.
    const limit=Math.ceil(chars.length/2),prefix=chars.slice(0,Math.max(12,limit)).join('');
    const end=prefix.search(/[。！？、]$/);return (end>=0?prefix.slice(0,end):prefix).trim();
  }
  function gxt243Queries(item,id,kind){
    if(kind==='magnet'&&gxt228Region(item)==='en'){const m=gxt244EnTitle(item.title);if(!m)return [];const d=m.day.slice(2).replace(/-/g,' '),p=gxt239People(item)[0];return [...new Set([m.series+' '+d,p?m.series+' '+d+' '+p:'',m.query,p?p+' '+m.day:''].filter(Boolean))];}
    if(kind!=='magnet'||gxt228Region(item)!=='jp')return gxt232Queries(id);
    const numbered=id?.kind!=='title'?gxt232Queries(id):[],title=gxt243QueryTitle(item),core=gxt243CoreTitle(title);
    const date=gxt239ReleaseDate(item),person=gxt239People(item)[0]||'';
    const useful=t=>String(t||'').replace(/[^\p{L}\p{N}]/gu,'').length>=8;
    return [...new Set([...numbered,useful(title)?title:'',useful(core)?core:'',person&&date?person+' '+date:'',person&&date&&numbered[0]?person+' '+date+' '+numbered[0]:''].filter(Boolean))];
  }
  function gxt243Subject(item,names=gxt239People(item)){
    let t=gxt243QueryTitle(item);
    for(const name of names){
      const pattern=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ +/g,'[ ._-]+');
      try{t=t.replace(new RegExp(pattern,'gi'),' ');}catch{}
    }
    const brand=gxt239PublisherInfo(item.title).brand;
    if(brand)t=t.replace(/\b(?:caribbeancom|carib|caribbean|pacopacomama|pacopaco|paco|1pondo|10musume)\b|カリビアンコム|カリビアン|パコパコママ|パコパコ|一本道|天然むすめ/gi,' ');
    return gxt239EvidenceTitle(t);
  }
  function gxt243Fallback(item,row,cross){
    const names=[...new Set([...gxt239People(item),...gxt239People(row)])];
    const a=gxt243Subject(item,names),b=gxt243Subject({...row,region:'jp'},names);
    if(!a||!b||!cross.samePerson)return false;
    const va=gxt243Volume(item.title),vb=gxt243Volume(row.title);
    if(va!==vb)return false; // missing part information is not proof of the same edition
    if(a.length>=8&&a===b)return true;
    return cross.sameDate&&gxt239StrongTitle(a,b,true);
  }
  function gxt243HardConflict(item,row){
    if(gxt239CrossEvidence(item,row).personConflict||gxt239CrossEvidence(item,row).dateConflict)return true;
    const a=gxt228Identity(item),b=gxt228Identity({...row,region:gxt228Region(item)});
    if(a&&b&&a.kind!=='title'&&b.kind!=='title'&&(a.kind!==b.kind||a.id!==b.id))return true;
    const pa=gxt239PublisherInfo(item.title),pb=gxt239PublisherInfo(row.title);
    return !!(pa.conflict||pb.conflict||pa.brand&&pb.brand&&pa.brand!==pb.brand||gxt243Volume(item.title)&&gxt243Volume(row.title)&&gxt243Volume(item.title)!==gxt243Volume(row.title));
  }
  function gxt242SharedPhrases(a,b){
    const left=String(a||'').slice(0,500).normalize('NFKC').toLowerCase(),right=String(b||'').slice(0,500).normalize('NFKC').toLowerCase();
    const ignored=/^(?:example|title|video|full|movie|release|series|sample|trailer|download|official|1080p|720p|2160p|uncensored|censored)$/i;
    const tokens=[...new Set(left.match(/[a-z][a-z'-]{4,}|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]{4,}/gu)||[])];
    // For languages without spaces use contiguous phrases, not isolated glyphs.
    const phrases=tokens.filter(t=>!ignored.test(t)&&right.includes(t));
    const cjk=left.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]{5,}/gu)||[];
    for(const run of cjk){let best='';for(let i=0;i<run.length;i++)for(let j=Math.min(run.length,i+20);j>=i+5;j--){const q=run.slice(i,j);if(q.length>best.length&&right.includes(q)){best=q;break;}}if(best)phrases.push(best);}
    return [...new Set(phrases)].sort((x,y)=>y.length-x.length).slice(0,4);
  }
  function gxt242MeaningOverlap(a,b){
    if(!a||!b)return false;
    if(gxt239StrongTitle(a,b,true))return true;
    const words=gxt242SharedPhrases(a,b);
    return words.some(w=>w.length>=8)||words.length>=2;
  }
  function gxt239MatchEvidence(item,row,kind){
    const a=gxt228Identity(item),b=gxt228Identity({...row,region:gxt228Region(item)});
    const bad=reason=>({ok:false,reason}),good=reason=>({ok:true,reason});
    const fallback=kind==='magnet'&&gxt228Region(item)==='jp';
    if((!a||!b)&&!fallback)return bad('编号无法识别或有多个编号');
    if((a?.part||'')!==(b?.part||'')||gxt243Volume(item.title)&&gxt243Volume(row.title)&&gxt243Volume(item.title)!==gxt243Volume(row.title))return bad('分段不一致');
    const edition=t=>String(t||'').normalize('NFKC').toLowerCase().match(/\b(?:remastered|remaster|extended|uncut|uncensored|censored|cracked|compilation|collection|complete|sample|trailer|demo|vr)\b|(?:合集|総集編|破解|無修正|无码|無碼|有碼|有码|予告編|预告片|預告片|サンプル|试看|試看)/g)||[];
    const alias={remastered:'remaster',無修正:'uncensored',无码:'uncensored',無碼:'uncensored',有碼:'censored',有码:'censored',破解:'cracked',合集:'collection',総集編:'collection',compilation:'collection',予告編:'trailer',预告片:'trailer',預告片:'trailer',サンプル:'sample',试看:'sample',試看:'sample'};
    const editions=t=>[...new Set(edition(t).map(e=>alias[e]||e))].sort().join('|');
    const ea=editions(item.title),eb=editions(row.title);
    if([ea,eb].some(e=>e.split('|').includes('uncensored')&&e.split('|').includes('censored')))return bad('版本标记存在冲突');
    // Explicit conflicting versions and sample/collection/part markers never
    // pass solely because the title or person appears similar.
    if(ea!==eb&&(ea&&eb||/sample|trailer|demo|collection|compilation|合集|総集編|vr/i.test(ea+' '+eb)))return bad('版本标记不一致，需核实');
    if(gxt228Region(item)!=='jp'){
      return a.kind===b.kind&&a.id===b.id?good(a.kind==='code'?'编号一致':'完整标题一致'):bad('编号不一致');
    }
    // Never use date/person to override a distinct explicit catalog number.
    const cross=gxt239CrossEvidence(item,row);
    if(cross.personConflict||cross.dateConflict)return bad('明确人物或发行日期冲突');
    if(gxt243HardConflict(item,row))return bad('明确编号、厂牌或版本冲突');
    if(!a||!b||a.kind!==b.kind||a.kind!=='title'&&a.id!==b.id){
      // A missing identifier is not a conflicting identifier. Ambiguous multiple
      // explicit identifiers remain unsafe, even with matching words.
      if(!fallback||a&&b&&a.kind!=='title'&&b.kind!=='title')return bad('编号不一致');
      const strip=t=>String(t||'').normalize('NFKC');
      const ambiguous=x=>gxt239PairIds(strip(x.title)).length>1||new Set([...strip(x.title).matchAll(/\b([a-z]{2,12})[-_](\d{2,7})\b/gi)].filter(m=>!/^(?:mp|h|x|hevc|web|hdrip|fhd|uhd|part|disc|dvd|vol|episode|scene|cd|ppv|avc|aac|rar|size|date|hhd|xxx|hd|full)$/i.test(m[1])).map(m=>m[1].toLowerCase()+':'+m[2])).size>1;
      if(ambiguous(item)||ambiguous(row))return bad('编号无法识别或有多个编号');
      return gxt243Fallback(item,row,cross)?good('原标题及人物交叉一致'):bad('编号缺失，主体标题或人物证据不足');
    }
    if(a.kind==='code')return good(cross.samePerson?'完整编号及人物一致':'编号一致');
    if(a.kind==='pair'){
      if(a.brandConflict||b.brandConflict||a.brand&&b.brand&&a.brand!==b.brand)return bad('厂牌明确冲突，需核实');
      const exact=!!(a.meaning&&b.meaning&&a.meaning.length>=8&&a.meaning===b.meaning);
      if(a.brand&&b.brand&&a.brand===b.brand)return good('完整编号及厂牌一致');
      if(exact)return good('完整编号及标准化主体标题一致');
      if(cross.samePerson&&a.brand&&b.brand&&a.brand===b.brand)return good('完整编号、厂牌及人物一致');
      if(cross.samePerson&&gxt242MeaningOverlap(a.meaning,b.meaning))return good('完整编号、人物及有效标题词一致');
      if(cross.sameDate&&cross.samePerson&&!cross.dateConflict&&!cross.personConflict&&gxt239StrongTitle(a.meaning,b.meaning,true))return good('完整编号、日期、人物及主体标题交叉一致');
      return bad('编号一致，版本或主体标题证据不足');
    }
    if(a.id===b.id)return good('完整标题一致');
    if(fallback&&gxt243Fallback(item,row,cross))return good('原标题及人物交叉一致');
    const ap=gxt239PublisherInfo(item.title),bp=gxt239PublisherInfo(row.title);
    if(ap.conflict||bp.conflict||ap.brand&&bp.brand&&ap.brand!==bp.brand)return bad('厂牌明确冲突，需核实');
    if(cross.sameDate&&cross.samePerson&&(gxt239StrongTitle(gxt239EvidenceTitle(item.title),gxt239EvidenceTitle(row.title))||ap.brand&&ap.brand===bp.brand&&gxt242MeaningOverlap(gxt239EvidenceTitle(item.title),gxt239EvidenceTitle(row.title))))return good('日期、人物及主体标题交叉一致');
    return bad('日期、人物或主体标题证据不足');
  }
  function gxt235Mismatch(item,row,kind){const r=gxt239MatchEvidence(item,row,kind);return r.ok?'一致':r.reason;}
  function gxt228Match(item,row,kind){return gxt239MatchEvidence(item,row,kind).ok;}
  function gxt236Size(value){
    if(typeof value==='number')return Number.isSafeInteger(value)&&value>0?value:0;
    const raw=String(value||'').normalize('NFKC').trim().replace(/(?<=\d),(?=\d{3}(?:\D|$))/g,'').replace(/\b(bytes?|octets?)$/i,'B');
    if(/^\d+$/.test(raw))return gxt236Size(Number(raw));
    const m=raw.match(/^([\d]+(?:\.\d+)?)\s*(B|[KMGT]i?B|[KMGT])$/i);
    if(!m)return 0;
    const u=m[2].toUpperCase(),power='BKMGT'.indexOf(u[0]);
    const n=Number(m[1])*(u.includes('I')?1024:1000)**power;
    return Number.isFinite(n)&&n>0?Math.round(n):0;
  }
  function gxt237MagnetSize(value){
    try{const p=new URL(value).searchParams.getAll('xl');if(p.length===1&&/^\d+$/.test(p[0]))return gxt236Size(Number(p[0]));}catch{}return 0;
  }
  function gxt236RowSize(row){
    const field=gxt236Size(row?.sizeBytes)||gxt236Size(row?.size),xl=gxt237MagnetSize(row?.magnet||row?.url);
    if(row?.sizeConflict)return xl||0;
    // Rounded display values and exact byte counts can differ slightly.
    if(field&&xl&&Math.abs(field-xl)>Math.max(field,xl)*0.08)return 0;
    return xl||field;
  }
  function gxt242RssSize(item){
    const values=[];
    for(const el of Array.from(item?.children||[])){
      const name=String(el.localName||el.tagName||'').split(':').pop().toLowerCase();
      if(['size','contentlength','length','bytes'].includes(name))values.push(el.textContent);
      if(name==='enclosure')values.push(el.getAttribute('length'));
      if(name==='attr'&&String(el.getAttribute('name')||'').toLowerCase()==='size')values.push(el.getAttribute('value'));
      if(name==='content')values.push(el.getAttribute('fileSize'),el.getAttribute('length'));
    }
    const explicit=values.map(gxt236Size).filter(Boolean);
    if(explicit.length)return explicit.every(n=>Math.abs(n-explicit[0])<=Math.max(n,explicit[0])*0.08)?explicit[0]:0;
    const desc=String(item?.querySelector?.('description')?.textContent||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/gi,' ');
    const labeled=gxt237LabeledSize(desc);if(labeled)return labeled;
    const hits=[...new Set((desc.match(/\b\d+(?:\.\d+)?\s*[KMGT]i?B\b/gi)||[]).map(gxt236Size).filter(Boolean))];
    return hits.length===1?hits[0]:0;
  }
  function gxt237LabeledSize(text){
    const m=String(text||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/gi,' ').match(/(?:^|\s)(?:size|file size|total size|大小|文件大小)\s*[:：]\s*(\d+(?:\.\d+)?\s*(?:[KMGT]i?B|B|[KMGT]))\b/i);
    return m?gxt236Size(m[1]):0;
  }
  function gxt237ElementSize(row){
    if(!row)return 0;
    const hashes=new Set(Array.from(row.querySelectorAll?.('a[href^="magnet:?"]')||[]).map(a=>{try{return new URL(a.getAttribute('href')).searchParams.getAll('xt').map(x=>x.toLowerCase()).sort().join('|');}catch{return '';}}).filter(Boolean));
    if(hashes.size>1)return 0;
    const el=row.querySelector?.('[data-size],[data-bytes],.size,.file-size,td[data-title="Size"],td[data-label="Size"]');
    const explicit=gxt236Size(el?.getAttribute?.('data-bytes'))||gxt236Size(el?.getAttribute?.('data-size'))||gxt236Size(el?.textContent);
    if(explicit)return explicit;
    const values=[...new Set(Array.from(row.querySelectorAll?.('td,span')||[]).map(n=>String(n.textContent||'').trim()).filter(t=>/^\d+(?:\.\d+)?\s*[KMGT]i?B$/i.test(t)).map(gxt236Size).filter(Boolean))];
    return values.length===1?values[0]:gxt237LabeledSize(row.textContent);
  }
  function gxt237QueryHit(query,title){
    const q=String(query||'').normalize('NFKC').trim(),t=String(title||'').normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/g,'');
    const groups=q.match(/[a-z]+|\d+/gi)||[];
    if(groups.length>=2&&/^[a-z0-9\s._-]+$/i.test(q)){
      return new RegExp('(?:^|[^a-z0-9])'+groups.join('[\\s._-]*')+'(?![a-z0-9])','i').test(t);
    }
    const exact=gxt229NormalizedTitle(q),text=gxt229NormalizedTitle(t);
    if(text.includes(exact))return true;
    const terms=exact.split(' ').filter(Boolean);return terms.length>1&&terms.every(term=>text.includes(term));
  }
  function gxt237MergeRows(rows){
    const map=new Map();
    for(const row of rows||[]){
      if(!row)continue;
      let key=row.url||row.id||row.title;
      try{const uri=gxt228StrictMagnet(row.magnet||row.url);if(uri)key=new URL(uri).searchParams.getAll('xt').map(x=>x.toLowerCase()).sort().join('|');}catch{}
      if(!key)continue;
      const old=map.get(key);
      if(!old){map.set(key,row);continue;}
      const a=gxt236RowSize(old),b=gxt236RowSize(row);
      const sizeConflict=!!(old.sizeConflict||row.sizeConflict||a&&b&&Math.abs(a-b)>Math.max(a,b)*0.08);
      const size=sizeConflict?0:a||b;
      const oldQuality=gxt229ResolvedQuality(old.magnet||old.url,old.title),newQuality=gxt229ResolvedQuality(row.magnet||row.url,row.title);
      const best=oldQuality>=newQuality?old:row;
      map.set(key,{...best,size:'',sizeBytes:size,sizeConflict,qualityConflict:!!(old.qualityConflict||row.qualityConflict||oldQuality&&newQuality&&oldQuality!==newQuality)});
    }
    return [...map.values()];
  }
  function gxt237RowResolution(row){return row?.qualityConflict?0:gxt229ResolvedQuality(row?.magnet||row?.url,row?.title);}
  function gxt244SeriesKey(value){return String(value||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
  function gxt244TargetRecord(item){
    const m=gxt244EnTitle(item?.title),key=gxt244SeriesKey(m?.series||item?.name||item?.keyword);
    try{return key?(GM_getValue('gxt244-quality-targets',{})||{})[key]||null:null;}catch{return null;}
  }
  function gxt244Goal(item){return gxt228Region(item)==='en'?(gxt244TargetRecord(item)?.resolution||2160):1080;}
  function gxt244NeedsUpgrade(item){const q=gxt229Resolution(item?.title);return q<gxt244Goal(item);}
  function gxt244RememberTarget(entry,rows,pages,complete=false){
    const key=gxt244SeriesKey(entry.name),alias=gxt244SeriesKey(entry.keyword),samples=new Map();
    for(const row of rows||[]){const m=gxt244EnTitle(row.title);if(!m||![key,alias].includes(gxt244SeriesKey(m.series)))continue;const q=gxt229Resolution(row.title);samples.set(m.id,Math.max(q,samples.get(m.id)||0));}
    const values=[...samples.values()],high=Math.max(0,...values),known=values.filter(Boolean).length;
    if(!key||!high)return;
    try{const all=GM_getValue('gxt244-quality-targets',{})||{},old=all[key]?.resolution||0;
      const qualify=high>=2160||old&&high>old||high===1080&&complete&&pages>=10&&values.length>=10&&known/values.length>=0.7;
      if(qualify&&high>old){const rec={resolution:high,at:Date.now(),pages,samples:values.length};all[key]=rec;if(alias)all[alias]=rec;GM_setValue('gxt244-quality-targets',all);}
    }catch{}
  }
  function gxt244Pick(rows,order,item){return gxt228Region(item)==='en'?(rows||[]).filter(Boolean).reduce((a,b)=>gxt236Compare(b,a,order)>0?b:a,null):gxt240Pick(rows,order);}
  function gxt237JapanKey(key){try{return JSON.parse(key)[2]==='jp';}catch{return false;}}
  function gxt237Due(key,r,now=Date.now()){
    try{const k=JSON.parse(key),goal=gxt244Goal({region:k[2],title:k[7]});return ['jp','en'].includes(k[2])&&gxt236Valid(r)&&!r.manualLocked&&r.res<goal&&(r.targetResolution&&r.targetResolution<goal||now-Number(r.checkedAt||r.at||0)>=86400000);}catch{return false;}
  }
  function gxt237Reason(r){
    if(r.goalReached)return '达到'+(r.targetResolution||1080)+'P目标，已停止后续自动查询';
    if(r.res)return '按已知分辨率优先，同画质按已知文件大小比较';
    if(r.sizeBytes)return '分辨率未知，大文件优先；实际画质未确认';
    return '分辨率与大小未确认，仅按匹配及来源优先选择';
  }
  function gxt236Compare(a,b,order=[]){
    if(!b)return a?1:0;if(!a)return -1;
    const q=(a.res||0)-(b.res||0);if(q)return q;
    const size=(a.sizeBytes||0)-(b.sizeBytes||0);if(size)return size;
    const x=order.indexOf(a.source),y=order.indexOf(b.source);
    return x>=0&&y>=0?y-x:0;
  }
  // A large unknown is a quality estimate, never a claimed 1080P.
  function gxt240Pick(rows,order=[]){
    const candidates=(rows||[]).filter(Boolean);
    const best=list=>list.reduce((a,b)=>gxt236Compare(b,a,order)>0?b:a,null);
    const known=best(candidates.filter(x=>x.res>0)),unknown=best(candidates.filter(x=>!x.res));
    if(!known)return unknown;
    if(known.res>=1080||!unknown)return known;
    if(unknown.sizeBytes>=2000000000||unknown.sizeBytes>=1000000000&&known.sizeBytes>0&&unknown.sizeBytes>=known.sizeBytes*1.5)return unknown;
    return known;
  }
  function gxt240OldBtsowUrl(url){
    try{const u=new URL(url);return /(^|\.)btsow\.[a-z.]+$/i.test(u.hostname)&&u.hostname!=='btsow.garden';}catch{return false;}
  }
  function gxt240SourceLink(row,item){
    const url=row.detailUrl||row.url||'';
    if(row.source!=='btsow'||!gxt240OldBtsowUrl(url))return url;
    const u=new URL(url),word=u.searchParams.get('key')||u.searchParams.get('q')||decodeURIComponent((u.pathname.match(/^\/search\/(.+?)\/?$/i)||[])[1]||'');
    const id=gxt228Identity(item||{title:row.targetTitle||row.siteTitle||'',region:'jp'});
    return gxt228SiteUrl('btsow',word||id?.query||row.targetTitle||row.siteTitle||'');
  }
  const GXT238_CANDIDATE_LIMIT=160;
  function gxt238Hash(value){
    try{const uri=gxt228StrictMagnet(value);return uri?new URL(uri).searchParams.getAll('xt').map(x=>x.toLowerCase()).sort().join('|'):'';}catch{return '';}
  }
  function gxt241RejectKey(key){
    try{const t=JSON.parse(key);return t[0]==='durable'&&t[1]==='magnet'?'gxt241-rejected:'+JSON.stringify([t[1],t[3],t[4],t[5],t[6]]):'';}catch{return '';}
  }
  function gxt241RejectInfo(key){
    try{const k=gxt241RejectKey(key),v=k?GM_getValue(k,null):null;return v&&Array.isArray(v.hashes)?v:{hashes:[],hold:false};}catch{return {hashes:[],hold:false};}
  }
  function gxt241Rejected(key,value){
    const hash=gxt238Hash(value);return !!hash&&gxt241RejectInfo(key).hashes.includes(hash);
  }
  function gxt241Clear(key,result){
    const k=gxt241RejectKey(key),prior=gxt236Stored(key)||result,hash=gxt238Hash(prior?.value);
    if(!k||!hash||!gxt236Valid(prior)||hash!==gxt238Hash(result?.value))return null;
    const old=gxt241RejectInfo(key),hashes=[...new Set([...old.hashes,hash])];
    const candidates=gxt238CandidateRows(prior).map(r=>hashes.includes(gxt238Hash(r.value))?{...r,state:'rejected',reason:'已撤销，不再自动采用'}:r);
    const cleared={status:'cleared',manualLocked:false,goalReached:false,candidateResults:candidates,candidateCount:candidates.length,attempts:prior.attempts||[],rejectedHashes:hashes,gxt240BtsowMigrated:true,at:Date.now(),until:Number.MAX_SAFE_INTEGER};
    try{
      GM_setValue(k,{hashes,hold:true,key});
      GM_setValue(GXT236_PREFIX+key,cleared);gxt245RecordSupplement.revision=(gxt245RecordSupplement.revision||0)+1;
      const url=JSON.parse(key)[4];
      if(url){gxt228Forget('origin:'+url);gxt228OriginMemo.delete(url);}
      return cleared;
    }catch{return null;}
  }
  function gxt241ReleaseHold(key){
    const k=gxt241RejectKey(key),old=gxt241RejectInfo(key);
    if(k&&old.hold)GM_setValue(k,{...old,hold:false});
  }
  function gxt241ClearedResult(key,r){
    const o=gxt241RejectInfo(key);
    if(!o.hold&&!o.hashes.includes(gxt238Hash(r?.value)))return null;
    const saved=r?.status==='cleared'?r:o.key?gxt236Stored(o.key):null;
    const rows=(saved?.candidateResults||r?.candidateResults||[]).map(x=>o.hashes.includes(gxt238Hash(x.value))?{...x,state:'rejected',reason:'已撤销，不再自动采用'}:x);
    return {status:'cleared',candidateResults:rows,candidateCount:rows.length,attempts:saved?.attempts||[],until:Number.MAX_SAFE_INTEGER};
  }
  function gxt238CandidateKey(r){return String(r?.source||'')+'|'+(gxt238Hash(r?.value||r?.magnet||r?.url)||String(r?.url||r?.targetTitle||r?.title||''));}
  function gxt238SameIdentity(item,row){
    const a=gxt228Identity(item),b=gxt228Identity({...row,region:gxt228Region(item)});
    return !!(a&&b&&a.kind===b.kind&&a.id===b.id&&a.part===b.part);
  }
  function gxt238Seeds(value){
    const text=String(value??'').trim().replace(/,/g,'');
    return /^\d+$/.test(text)&&Number.isSafeInteger(Number(text))?Number(text):null;
  }
  function gxt238Candidate(row,result=null,state='review',reason=''){
    const value=gxt228StrictMagnet(result?.value||row?.magnet||row?.url);
    const siteTitle=String(row?.siteTitle??row?.title??result?.siteTitle??result?.targetTitle??'').trim();
    const targetTitle=String(row?.title||result?.targetTitle||siteTitle||'').trim();
    const resourceTitle=String(result?.resourceTitle||gxt235ResourceName(value,'')||'');
    return {state,source:result?.source||row?.source||'',url:String(result?.url||row?.url||'').slice(0,3000),
      detailUrl:/^https?:/i.test(row?.url||'')?row.url:'',
      value:value||'',targetTitle,siteTitle,resourceTitle,
      res:result?Number(result.res)||0:row?.qualityConflict?0:gxt229ResolvedQuality(value||row?.url,row?.title),
      sizeBytes:result?Number(result.sizeBytes)||0:gxt236RowSize(row),
      seeds:result?.seeds??gxt238Seeds(row?.seeds??row?.seeders),
      match:result?.match||'',reason,searchProvider:result?.searchProvider||row?.searchProvider||'',releaseDate:gxt239ReleaseDate(row)||result?.releaseDate||'',uploadDate:!['avsox','javdb'].includes(row?.source)?String(row?.uploadDate||row?.date||result?.uploadDate||''):'',performers:gxt239People(row),query:row?.gxt243Query||result?.query||'',
      qualityConflict:!!row?.qualityConflict,sizeConflict:!!row?.sizeConflict};
  }
  function gxt238CandidateRows(result){
    // Current selected item must always be visible, including legacy cache.
    const rows=new Map();
    for(const r of result?.candidateResults||[])if(r?.source)rows.set(gxt238CandidateKey(r),r);
    if(!Array.isArray(result?.candidateResults))for(const row of result?.reviewCandidates||[]){const r=gxt238Candidate(row,null,'review','旧缓存中的待核实候选');if(r.source)rows.set(gxt238CandidateKey(r),r);}
    if(gxt236Valid(result)){
      const current=gxt238Candidate({source:result.source,title:result.targetTitle,siteTitle:result.siteTitle,url:result.url},result,'ready','当前采用');
      const key=gxt238CandidateKey(current),old=rows.get(key);
      rows.set(key,{...current,...old,state:'ready',res:result.res||0,sizeBytes:result.sizeBytes||0,value:result.value,match:result.match||old?.match||''});
    }
    const selected=gxt236Valid(result)?gxt238CandidateKey(result):'';
    const order=['btsow','sukebei','bt4g','knaben'],all=[...rows.values()],preferred=gxt240Pick(all.filter(r=>r.state==='ready'),order);
    return all.sort((a,b)=>Number(gxt238CandidateKey(b)===selected)-Number(gxt238CandidateKey(a)===selected)||Number(b===preferred)-Number(a===preferred)||Number(b.state==='ready')-Number(a.state==='ready')||gxt236Compare(b,a,order));
  }
  function gxt238CandidateReason(r,result){
    if(gxt236Valid(result)&&gxt238CandidateKey(r)===gxt238CandidateKey(result))return result.manualLocked?'人工锁定，当前采用':'当前自动采用';
    if(r.state!=='ready')return r.reason||'尚未通过自动核实';
    if(!gxt236Valid(result))return '有效资源，未自动采用';
    if(result.manualLocked)return '已有人工锁定版本';
    if(!result.res&&r.res>0&&r.res<1080)return '当前未标画质文件符合大小优先条件；实际画质未确认';
    if(!r.res&&result.res>0&&result.res<1080)return '未知画质文件未达到大文件优先条件';
    if((r.res||0)<(result.res||0))return r.res?'分辨率低于当前版本':'分辨率未知，优先已知画质';
    if((r.res||0)>(result.res||0))return '分辨率高于当前版本，请核对缓存或选用原因';
    if((r.sizeBytes||0)<(result.sizeBytes||0))return r.sizeBytes?'同画质，文件较小':'文件大小未知，优先有大小信息的版本';
    if((r.sizeBytes||0)>(result.sizeBytes||0))return '同画质且文件更大，请核对缓存或选用原因';
    return '条件相近，按来源顺序或保留已有结果';
  }
  function gxt238Lock(key,result,row){
    if(!gxt236Durable(key)||gxt241Rejected(key,row?.value)||!gxt228StrictMagnet(row?.value)||!row?.source||!['ready','review','unexamined'].includes(row.state))return null;
    const base=gxt236Stored(key)||result||{},now=Date.now();
    const locked={...base,status:'ready',source:row.source,url:row.url,value:row.value,targetTitle:row.targetTitle,siteTitle:row.siteTitle,resourceTitle:row.resourceTitle,
      res:row.res||0,sizeBytes:row.sizeBytes||0,seeds:row.seeds??null,searchProvider:row.searchProvider||'',releaseDate:row.releaseDate||'',uploadDate:row.uploadDate||'',performers:row.performers||[],query:row.query||'',
      nativeDefault:gxt237JapanKey(key)&&JSON.parse(key)[3]==='avsox'&&row.source==='btsow',
      match:'人工选定',rationale:'人工锁定，自动查询不会覆盖',manualLocked:true,goalReached:false,at:now,checkedAt:now,until:Number.MAX_SAFE_INTEGER,recheckNote:''};
    locked.candidateResults=gxt238CandidateRows(locked).slice(0,GXT238_CANDIDATE_LIMIT);
    try{GM_setValue(GXT236_PREFIX+key,locked);gxt241ReleaseHold(key);gxt245RecordSupplement(key,locked);return locked;}catch{return null;}
  }
  function gxt238Unlock(key){
    const prior=gxt236Stored(key);if(!prior?.manualLocked)return false;
    try{const next={...prior,manualLocked:false,match:'人工核实一致',rationale:gxt237Reason(prior),recheckNote:''};GM_setValue(GXT236_PREFIX+key,next);return true;}catch{return false;}
  }
  function gxt228Choose(item,rows,kind){
    const hits=(rows||[]).filter(r=>r&&gxt228Match(item,r,kind));
    const norm=t=>String(t||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
    const exact=hits.filter(r=>norm(r.title)===norm(item.title));
    // Multiple editions/records for one number may be different releases.
    const choices=kind==='magnet'?hits:exact.length?exact:hits;
    const unique=kind==='magnet'?gxt237MergeRows(choices):[...new Map(choices.map(r=>[r.url||r.id||r.magnet,r])).values()];
    if(kind==='magnet'&&unique.length){
      unique.sort((a,b)=>gxt237RowResolution(b)-gxt237RowResolution(a)||gxt236RowSize(b)-gxt236RowSize(a)||Number(norm(b.title)===norm(item.title))-Number(norm(a.title)===norm(item.title))||(parseInt(b.seeds)||0)-(parseInt(a.seeds)||0));
      const selected=gxt244Pick(unique.map(row=>({row,res:gxt237RowResolution(row),sizeBytes:gxt236RowSize(row),source:row.source})),[],item);
      if(selected&&selected.row!==unique[0])unique.splice(0,0,...unique.splice(unique.indexOf(selected.row),1));
      const rank=gxt237RowResolution(unique[0]);
      if(!rank&&unique.length>1&&exact.length!==1&&!unique.some(r=>gxt236RowSize(r)>0))return {row:null,ambiguous:true,rows:[]};
      // Direct, already-validated candidates do not cost additional requests.
      // Only cap detail-page fetches. Unknown metadata never outranks known size.
      const eligible=rank||unique.some(r=>gxt236RowSize(r)>0)?unique:exact.length===1?exact:unique;
      let detailCount=0;
      const top=eligible.filter(r=>gxt228StrictMagnet(r.magnet||r.url)||++detailCount<=12);
      return {row:top[0],ambiguous:false,rows:top,partial:top.length<unique.length};
    }
    // Duplicate rows for the same verified cover may safely share an image.
    if(unique.length>1&&unique.every(r=>r.cover&&r.cover===unique[0].cover))return {row:unique[0],ambiguous:false,rows:[unique[0]]};
    // With a catalog/brand match, releases of the same work may differ in
    // formatting and resolution. Only images can use the first such variant.
    if(kind!=='magnet'&&unique.length>1&&gxt228Identity(item)?.kind==='pair'&&gxt228Identity(item)?.brand&&unique.every(r=>gxt229Publisher(r.title||r.code)===gxt228Identity(item).brand))return {row:unique[0],ambiguous:false,rows:[unique[0]]};
    return {row:unique.length===1?unique[0]:null,ambiguous:unique.length>1,rows:unique};
  }
  const GXT230_SOURCE_PREFS='gxt230-supplement-sources';
  function gxt230SourceEnabled(source){
    try{return GM_getValue(GXT230_SOURCE_PREFS,{})?.[source]!==false;}catch{return true;}
  }
  function gxt228Order(item,kind){
    const source=item?.source||sourceFromUrl(item?.url||'');
    if(kind==='magnet'&&source==='sukebei')return [];
    if(kind==='magnet'&&source==='1337x')return ['bt4g','btsow','knaben','bitsearch','btdig'].filter(gxt230SourceEnabled);
    if(kind==='magnet'&&['avsox','javdb'].includes(source))return ['btsow','sukebei','bt4g','knaben','bitsearch','btdig'].filter(gxt230SourceEnabled);
    const all=gxt228Region(item)!=='jp'?(kind==='magnet'?['bt4g','btsow','knaben']:[]):kind==='magnet'?['sukebei','javdb','avsox','bt4g','btsow','knaben']:['javdb','avsox','sukebei'];
    return all.filter(x=>x!==source&&gxt230SourceEnabled(x));
  }
  const GXT230_MANUAL='gxt230-confirmed-match';
  function gxt230ManualKey(item,kind){
    const id=gxt228Identity(item);return id?JSON.stringify([kind,item.source||sourceFromUrl(item.url||''),item.url||'',id.id,id.part]):'';
  }
  function gxt230ManualRead(item,kind){
    try{return GM_getValue(GXT230_MANUAL,{})[gxt230ManualKey(item,kind)]?.row||null;}catch{return null;}
  }
  function gxt230ManualSave(item,kind,row){
    const key=gxt230ManualKey(item,kind);if(!key||!row?.source||!row?.title)return false;
    try{const old=GM_getValue(GXT230_MANUAL,{})||{};old[key]={row,at:Date.now()};GM_setValue(GXT230_MANUAL,Object.fromEntries(Object.entries(old).sort((a,b)=>b[1].at-a[1].at).slice(0,500)));return true;}catch{return false;}
  }
  function gxt230ReviewRows(item,rows,kind){
    const a=gxt228Identity(item);if(!a)return [];
    return rows.filter(row=>{if(gxt243HardConflict(item,row))return false;const b=gxt228Identity({...row,region:gxt228Region(item)});return b&&b.kind===a.kind&&b.id===a.id&&b.part===a.part;}).slice(0,6);
  }
  function gxt228Key(item,kind){
    const id=gxt228Identity(item);
    return id?JSON.stringify([kind==='magnet'?'durable':'235',kind,gxt228Region(item),item?.source||sourceFromUrl(item?.url||''),String(item?.url||''),id.id,id.part,String(item?.title||'').normalize('NFKC').trim(),kind==='magnet'?'':gxt228Order(item,kind).join(',')]):'';
  }
  const GXT236_PREFIX='gxt236-resource:';
  function gxt236Durable(key){return key.startsWith('["durable","magnet",');}
  function gxt236Valid(r){return r?.status==='ready'&&!!gxt228StrictMagnet(r.value);}
  function gxt236Stored(key){
    try{
      const r=GM_getValue(GXT236_PREFIX+key,null);
      if(gxt236Valid(r)||r?.status!=='ready'&&r?.until>Date.now())return r;
      if(r)return null;
      // Only migrate an exact old identity, never a merely similar title.
      const tuple=JSON.parse(key),old=GM_getValue(GXT228_STORE,{})||{};
      for(const [k,v] of Object.entries(old)){
        if(!gxt236Valid(v)||!k.startsWith('["235","magnet",'))continue;
        const a=JSON.parse(k);
        if(tuple.slice(1,8).every((x,i)=>x===a[i+1])){
          const entry={...v,until:Number.MAX_SAFE_INTEGER};
          GM_setValue(GXT236_PREFIX+key,entry);return entry;
        }
      }
    }catch{}
    return null;
  }
  function gxt228Read(key){
    if(!key)return null;
    if(gxt236Durable(key)){const r=gxt236Stored(key),cleared=gxt241ClearedResult(key,r);if(cleared)return cleared;if(r&&!r.manualLocked&&(!r.gxt240BtsowMigrated&&(!gxt236Valid(r)||r.source==='btsow'&&gxt240OldBtsowUrl(r.url))||!gxt236Valid(r)&&!r.gxt243Checked))return null;return gxt237Due(key,r)?null:r;}
    try{
      const rows=GM_getValue(GXT228_STORE,{}),r=rows?.[key];
      return r&&Number(r.until)>Date.now()?r:null;
    }catch{return null;}
  }
  function gxt228Save(key,result){
    if(!key||result.status==='cancelled'||result.status==='paused')return result;
    if(gxt236Durable(key)){
      const stored=gxt236Stored(key),prior=gxt241Rejected(key,stored?.value)?null:stored,now=Date.now();
      if(gxt241Rejected(key,result.value))result={...result,status:'none',value:'',goalReached:false};
      const held=gxt241ClearedResult(key,stored);if(held&&!gxt236Valid(result)){const rows=Array.isArray(result.candidateResults)&&result.candidateResults.length?result.candidateResults:held.candidateResults;const entry={...held,candidateResults:rows,candidateCount:rows.length,attempts:result.attempts||held.attempts,until:Number.MAX_SAFE_INTEGER,gxt240BtsowMigrated:true};try{GM_setValue(GXT236_PREFIX+key,entry);}catch{}return entry;}
      const order=['btsow','sukebei','bt4g','knaben'];
      let entry={...result,gxt237VerifiedCounts:true,gxt240BtsowMigrated:true,gxt243Checked:true,at:now,checkedAt:now,until:gxt236Valid(result)?Number.MAX_SAFE_INTEGER:now+86400000};
      const preferred=gxt244Pick([result,prior].filter(gxt236Valid),order,{region:gxt237JapanKey(key)?'jp':'en'});
      if(gxt236Valid(prior)&&(prior.manualLocked||!gxt236Valid(result)||preferred===prior||gxt236Compare(result,prior,order)===0&&((prior.sizeBytes&&!result.sizeBytes)||(!prior.incomplete&&result.incomplete)))){
        entry={...prior,gxt240BtsowMigrated:true,targetResolution:result.targetResolution||prior.targetResolution,checkedAt:now,recheckNote:prior.manualLocked?'已更新候选，保留人工锁定版本':'本次复查未发现更优的有效结果，保留已有结果'};
        if(Array.isArray(result.candidateResults)){
          entry.candidateResults=gxt238CandidateRows({...entry,candidateResults:result.candidateResults}).slice(0,GXT238_CANDIDATE_LIMIT);
          entry.candidateCount=Math.max(entry.candidateResults.length,result.candidateCount||0);
          entry.attempts=result.attempts||[];entry.gxt237VerifiedCounts=true;
          entry.goalReached=!!result.goalReached&&!prior.manualLocked;entry.unqueriedSources=result.unqueriedSources||[];
          entry.verifyUrl=result.verifyUrl||'';entry.verifySource=result.verifySource||'';
          entry.incomplete=!!result.incomplete;
        }
      }
      try{GM_setValue(GXT236_PREFIX+key,entry);if(gxt236Valid(entry)){gxt241ReleaseHold(key);gxt245RecordSupplement(key,entry);}}catch{}
      return entry;
    }
    const now=Date.now(),age=result.status==='ready'?(result.incomplete?5*60000:7*86400000):result.status==='none'?15*60000:2*60000;
    const entry={...result,at:key.startsWith('origin:')?(result.at||now):now,until:now+age};
    try{
      const raw=GM_getValue(GXT228_STORE,{}),rows=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
      rows[key]=entry;
      const kept=Object.fromEntries(Object.entries(rows).filter(([,r])=>r?.until>now).sort((a,b)=>b[1].at-a[1].at).slice(0,180));
      GM_setValue(GXT228_STORE,kept);
    }catch{}
    return entry;
  }
  function gxt228Origin(url,magnet){
    if(!url||!magnet)return null;
    if(!gxt228OriginMemo.has(url))gxt228OriginMemo.set(url,gxt228Read('origin:'+url));
    const rec=gxt228OriginMemo.get(url);
    return rec?.value===magnet&&rec.until>Date.now()?rec:null;
  }
  function gxt228Forget(key){
    if(!key)return;
    try{const rows=GM_getValue(GXT228_STORE,{});if(rows&&Object.prototype.hasOwnProperty.call(rows,key)){delete rows[key];GM_setValue(GXT228_STORE,rows);}}catch{}
  }
  function gxt228SiteUrl(source,query){
    if(source==='javdb')return 'https://javdb.com/search?f=all&q='+encodeURIComponent(query)+'&sb=1';
    if(source==='sukebei')return 'https://sukebei.nyaa.si/?q='+encodeURIComponent(query)+'&f=0&c=0_0&s=id&o=desc';
    if(source==='avsox')return 'https://avsox.shop/cn/search/'+encodeURIComponent(query);
    if(source==='bt4g')return 'https://bt4gprx.com/search?q='+encodeURIComponent(query)+'&orderby=time&page=rss';
    if(source==='btsow')return btsowPageUrl(query,1);
    if(source==='bitsearch')return 'https://bitsearch.eu/api/v1/search?q='+encodeURIComponent(query)+'&limit=20';
    if(source==='btdig')return 'https://btdig.com/search?q='+encodeURIComponent(query);
    if(source==='knaben')return 'https://knaben.org/search/'+encodeURIComponent(query)+'/0/1/date';
    return '';
  }
  function gxt235ResourceName(uri,fallback=''){
    let name='';try{name=new URL(uri).searchParams.get('dn')||'';}catch{}
    return String(name||fallback||'').replace(/\s+/g,' ').trim();
  }
  function gxt235RequestStage(err){
    if(err?.code==='PERMISSION'||/permission|not allowed|denied|whitelist|blacklist|权限|不允许|拒绝/i.test(String(err?.message||'')))return '跨域授权被拒绝';
    return ({TIMEOUT:'请求超时',CROSS_ORIGIN:'跨域访问不可用',NETWORK:'网络请求失败',HTTP:'HTTP 请求失败',IMAGE:'图片加载失败',PARSE:'解析失败',SEARCH_REDIRECT:'搜索地址变化',COOLDOWN:'连续失败，暂时冷却'})[err?.code]||'读取失败';
  }
  const gxt236SourceCooldown=new Map();
  async function gxt228Search(source,query,signal=null){
    const prior=gxt236SourceCooldown.get(source);
    if(prior?.until>Date.now())throw new RequestError('来源暂时冷却，请稍后手动重试',gxt228SiteUrl(source,query),'COOLDOWN');
    try{const rows=await gxt236SearchOnce(source,query,signal);gxt236SourceCooldown.delete(source);return rows;}
    catch(err){if(['NETWORK','TIMEOUT','HTTP','PARSE','VERIFY','SEARCH_REDIRECT'].includes(err?.code)){
      const n=(prior?.n||0)+1;gxt236SourceCooldown.set(source,{n,until:n>=2?Date.now()+(source==='knaben'?30*60000:120000):0});
    }throw err;}
  }
  function gxt242HtmlSizes(doc){
    const out=new Map(),conflicts=new Set();
    for(const a of doc?.querySelectorAll?.('a[href^="magnet:?"],a[data-magnet],button[data-magnet]')||[]){
      const key=gxt238Hash(a.getAttribute('href')||a.getAttribute('data-magnet'));
      const row=a.closest('tr,.card,.list-group-item,article,li,.result,.torrent-item');
      const size=gxt237ElementSize(row);if(!key||!size)continue;
      if(out.has(key)&&Math.abs(out.get(key)-size)>Math.max(size,out.get(key))*0.08)conflicts.add(key);
      else out.set(key,size);
    }
    for(const key of conflicts)out.delete(key);
    return out;
  }
  function gxt242KnabenRows(payload,url){
    const bags=[payload,payload?.data,payload?.result,payload?.response];const list=bags.flatMap(b=>[b,b?.hits,b?.results,b?.hits?.hits,b?.items,b?.torrents]).find(Array.isArray)||null;
    if(!list)throw new RequestError('Knaben API 响应结构未识别（字段 '+Object.keys(payload&&typeof payload==='object'?payload:{}).slice(0,6).join(',')+'）',url,'PARSE');
    const rows=[];let invalid=0;
    for(const raw of list){
      const h=raw?._source||raw,siteTitle=String(h?.title||h?.name||'').trim();
      const hash=String(h?.hash||h?.infoHash||h?.info_hash||'').replace(/^urn:btih:/i,'');
      const uri=gxt228StrictMagnet(h?.magnetUrl||h?.magnet_url||h?.magnet||h?.link)||(/^(?:[a-f0-9]{40}|[a-z2-7]{32})$/i.test(hash)&&siteTitle?gxt228StrictMagnet('magnet:?xt=urn:btih:'+hash+'&dn='+encodeURIComponent(siteTitle)):'');
      if(!uri||!siteTitle){invalid++;continue;}
      rows.push({source:'knaben',title:gxt235ResourceName(uri,siteTitle),siteTitle,url:uri,sizeBytes:gxt236Size(h.bytes)||gxt236Size(h.size),seeds:h.seeders??h.seeds,searchProvider:'Knaben API v2'});
    }
    if(list.length&&!rows.length)throw new RequestError('Knaben API 记录无法解析',url,'PARSE');
    const totals=bags.map(b=>b?.total?.value??b?.total??b?.count).filter(v=>v!=null);const total=Number(totals[0]);
    rows.partial=!!invalid||list.length>=40||Number.isFinite(total)&&total>list.length;
    return rows;
  }
  async function gxt236SearchOnce(source,query,signal=null){
    const key=source+'|'+query,old=gxt228Listings.get(key);
    if(old&&old.until>Date.now())return old.promise;
    const url=gxt228SiteUrl(source,query);
    const task=(async()=>{
      if(signal?.aborted)throw cancelled();
      if(source==='bitsearch'){
        const response=await fetchWithTimeout(url,15000,false,false,signal);
        if([401,403,429].includes(response.status))throw new RequestError('来源需要授权或限流',url,'VERIFY');
        if(!response.ok)throw new RequestError('搜索失败',url,'HTTP');
        let data;try{data=JSON.parse(response.text);}catch{}
        if(data?.success!==true||!Array.isArray(data.results)||data.query&&String(data.query)!==query)throw new RequestError('搜索结构未识别',url,'PARSE');
        const rows=[];for(const x of data.results){const hash=String(x.infohash||x.info_hash||'');if(!/^[a-f0-9]{40}$/i.test(hash)||!x.title)continue;
          rows.push({source,title:String(x.title),url:'magnet:?xt=urn:btih:'+hash+'&dn='+encodeURIComponent(x.title),sizeBytes:typeof x.size==='number'?x.size:gxt236Size(x.size),seeds:x.seeders});}
        if(data.results.length&&!rows.length)throw new RequestError('搜索结果未解析',url,'PARSE');
        rows.partial=rows.length!==data.results.length||data.results.length>=20;return rows;
      }
      if(source==='btdig'){
        const page=await fetchHtml(url,false,false,signal),u=new URL(page.url);
        if(!/^(?:en\.)?btdig\.com$/i.test(u.hostname)||u.searchParams.get('q')!==query)throw new RequestError('搜索地址变化',url,'SEARCH_REDIRECT');
        const result=[];const nodes=[...page.doc.querySelectorAll('.one_result')];
        for(const n of nodes){const a=n.querySelector('.torrent_magnet a[href^="magnet:"]'),name=n.querySelector('.torrent_name');const magnet=gxt228StrictMagnet(a?.getAttribute('href'));
          if(magnet&&name?.textContent.trim())result.push({source,title:name.textContent.trim(),url:magnet,size:n.querySelector('.torrent_size')?.textContent||''});}
        if(!result.length&&!/no (?:search )?results|nothing found|not found/i.test(page.doc.body?.textContent||''))throw new RequestError('搜索结构未识别',url,'PARSE');
        result.partial=nodes.length!==result.length;return result;
      }
      if(source==='avsox'){const rows=await loadAvsoxPage(query,1);if(rows.unparsedRows&&!rows.length)throw new RequestError('部分搜索结果未解析',url,'PARSE');return rows;}
      if(source==='bt4g'){
        const res=await fetchWithTimeout(url,15000,false,false,signal);
        if([401,403,429].includes(res.status))throw new RequestError('网站需要验证',url,'VERIFY');
        if(!res.ok||!res.text)throw new RequestError('搜索失败',url,'HTTP');
        const rows=parseBt4gRss(res.text,true);
        if(!Array.isArray(rows))throw new RequestError('搜索结果不能解析',url,'PARSE');
        const out=rows.map(row=>({...row,source:'bt4g'}));
        const needs=out.filter(r=>!gxt236RowSize(r)&&gxt237QueryHit(query,r.title));
        if(needs.length){
          // Only one extra search page, and merge by exact infohash, never row order/title.
          try{
            const htmlUrl='https://bt4gprx.com/search?q='+encodeURIComponent(query)+'&orderby=time';
            const page=await fetchHtml(htmlUrl,false,false,signal);
            if(sameScanPage(htmlUrl,page.url,'bt4g')){
              const sizes=gxt242HtmlSizes(page.doc);
              for(const r of needs){const size=sizes.get(gxt238Hash(r.url));if(size)r.sizeBytes=size;}
            }
          }catch{}
        }
        out.partial=!!rows.unparsedRows||rows.length>=15;return out;
      }
      let page,knabenApiError=null;
      if(source==='knaben'){
        const api='https://api.knaben.org/v2/search?q='+encodeURIComponent(query)+'&sf=title&o=seeders&s=40&xxx&dead';
        try{
          const res=await fetchWithTimeout(api,12000,false,true,signal);
          if([401,403,429].includes(res.status))throw new RequestError('Knaben 需要验证或限速',url,'VERIFY');
          if(!res.ok||!res.text)throw new RequestError('Knaben API 请求失败',url,'HTTP');
          let data;try{data=JSON.parse(res.text);}catch{throw new RequestError('Knaben API 返回非 JSON',url,'PARSE');}
          return gxt242KnabenRows(data,url);
        }catch(err){if(err?.code!=='PARSE')throw err;knabenApiError=err;}
        // If the API structure changed, try the existing public page once.
      }
      if(source==='btsow'){
        let publicError=null;
        try{
          page=await fetchHtml(url,false,false,signal);
          if(!sameScanPage(url,page.url,source))throw new RequestError('搜索结果地址已变化',url,'SEARCH_REDIRECT');
          const raw=[];let partial=false,empty=false;
          for(let index=1;index<=3;index++){if(signal?.aborted)throw cancelled();
            for(const a of page.doc.querySelectorAll('a[href*="magnet:?"]')){
              const uri=gxt228StrictMagnet(a.getAttribute('href'));if(!uri)continue;
              const card=a.closest('div.card,article,li,tr')||a.parentElement;
              const siteTitle=String(card?.querySelector?.('h5 a,h4 a,h3 a,.card-title a,.title')?.textContent||'').trim();
              const title=gxt235ResourceName(uri,siteTitle||a.textContent);
              if(title)raw.push({title,siteTitle,url:uri,source,sizeBytes:gxt237ElementSize(card)});
            }
            if(index===1)empty=/没有(?:搜索)?结果|無(?:搜尋)?結果|no (?:search )?results|no records|nothing found|0\s+(?:results|records)/i.test(page.doc.body?.textContent||'');
            const next=page.doc.querySelector?.('li.next:not(.disabled) a[href],a[rel=next][href]');
            if(!next||!raw.some(r=>gxt237QueryHit(query,r.title)))break;
            if(index===3){partial=true;break;}
            try{
              const href=new URL(next.getAttribute('href'),page.url).href,expected=btsowPageUrl(query,index+1);
              if(!sameScanPage(expected,href,source)){partial=true;break;}
              const loaded=await fetchHtml(href,false,false,signal);
              if(!sameScanPage(expected,loaded.url,source)){partial=true;break;}
              page=loaded;
            }catch{if(signal?.aborted)throw cancelled();partial=true;break;}
          }
          const hits=gxt237MergeRows(raw.filter(r=>gxt237QueryHit(query,r.title)));
          if(hits.length){hits.partial=partial;return hits;}
          if(empty&&!raw.length)return [];
          publicError=new RequestError('公开搜索未识别到该编号的结果',url,'PARSE');
        }catch(err){if(signal?.aborted)throw cancelled();publicError=err;}
        try{
          const rows=[];let partial=false,unrelated=0;
          for(let index=1;index<=3;index++){if(signal?.aborted)throw cancelled();
            const res=await avsoxPost('https://btsow.garden/bts/data/api/search',JSON.stringify([{search:query},30,index]),'',null,8000,signal);
            if([401,403,429].includes(res.status))throw new RequestError('BTSOW 需要验证','https://btsow.garden/','VERIFY');
            const payload=res?.data,batch=Array.isArray(payload)?payload:Array.isArray(payload?.data)?payload.data:Array.isArray(payload?.data?.data)?payload.data.data:null;
            if(!res.ok||!batch)throw new RequestError('搜索列表不能识别',url,'PARSE');
            let parsed=0,matched=0;
            for(const item of batch){
              const title=String(item.name||'').replace(/<[^>]+>/g,'').trim(),hash=String(item.hash||'');
              if(!title||!/^(?:[a-f0-9]{40}|[a-z2-7]{32})$/i.test(hash))continue;
              parsed++;if(!gxt237QueryHit(query,title)){unrelated++;continue;}
              matched++;rows.push({source,title,siteTitle:title,seeds:item.seeds??item.seeders,sizeBytes:gxt236Size(item.sizeBytes)||gxt236Size(item.size),url:'magnet:?xt=urn:btih:'+hash+'&dn='+encodeURIComponent(title),searchProvider:'BTSOW API'});
            }
            partial=partial||parsed<batch.length||index===3&&batch.length>=30;
            // An unrelated default list is not evidence of search coverage.
            if(batch.length&&matched===0){partial=true;break;}
            if(batch.length<30)break;
          }
          const hits=gxt237MergeRows(rows);
          hits.partial=partial||!!publicError;hits.unrelated=unrelated;
          if(!hits.length&&publicError?.code==='VERIFY')throw publicError;
          if(!hits.length&&unrelated)hits.unrelatedOnly=true;
          return hits;
        }catch(err){throw publicError?.code==='VERIFY'?publicError:err;}
      }
      page=await fetchHtml(url,false,false,signal);
      if(!sameScanPage(url,page.url,source))throw new RequestError('搜索结果地址已变化',url,'SEARCH_REDIRECT');
      if(source==='javdb'){
        const rows=parseJavdb(page.doc,page.url),covers=new Map();
        for(const node of page.doc.querySelectorAll('.movie-list .item')){
          const link=node.querySelector('a.box,a:is([href*="/v/"],[data-gxt-href*="/v/"])'),img=node.querySelector('.cover img,.video-cover img,img');
          if(!link)continue;
          try{
            const href=new URL(link.getAttribute('href'),page.url).href;
            const code=node.querySelector('.video-title strong')?.textContent?.trim()||'';
            const src=img?previewSafeUrl(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src'),page.url):'';
            covers.set(href,{...(code?{code}:{}),...(src&&gxt229MediaEntry(src,'cover','javdb',href)?{cover:src}:{})});
          }catch{}
        }
        if(rows.unparsedRows&&!rows.length)throw new RequestError('部分搜索结果未解析',url,'PARSE');
        const enriched=rows.map(r=>covers.has(r.url)?{...r,...covers.get(r.url)}:r);
        enriched.unparsedRows=rows.unparsedRows;return enriched;
      }
      if(source==='sukebei'){
        const rows=parseSukebei(page.doc,page.url);
        if(rows.unparsedRows&&!rows.length)throw new RequestError('部分搜索结果未解析',url,'PARSE');
        const byId=new Map(rows.map(r=>[String(r.id),r]));
        for(const tr of page.doc.querySelectorAll('table.torrent-list tbody tr')){
          const a=gxt231SukebeiTitle(tr,page.url);if(!a)continue;
          let id;try{id=new URL(gxt231TitleHref(a),page.url).pathname.match(/^\/view\/(\d+)\/?$/)?.[1];}catch{continue;}
          const record=byId.get(id);if(!record)continue;
          try{const magnet=gxt228StrictMagnet(rowMagnet(tr))||gxt228StrictMagnet(tr.querySelector?.('a[href^="magnet:?"]')?.getAttribute('href'));if(magnet)record.magnet=magnet;}catch{}
        }
        rows.partial=!!rows.unparsedRows||!!page.doc.querySelector?.('li.next:not(.disabled) a[href],a[rel=next][href]');return rows;
      }
      if(source==='knaben'){
        const rows=[],seen=new Set();
        for(const a of page.doc.querySelectorAll('a[href^="magnet:?"],table td.text-wrap > a[title]')){
          const row=a.closest('tr,.list-group-item,.card'),uri=gxt228StrictMagnet(a.getAttribute('href'))||gxt228StrictMagnet(row?.querySelector('a[href^="magnet:?"]')?.getAttribute('href'));
          if(!uri||seen.has(uri))continue;
          const heading=row?.querySelector('td.text-wrap > a[title],.title,.name');
          const siteTitle=String(heading?.getAttribute('title')||heading?.textContent||'').trim();
          const title=gxt235ResourceName(uri,siteTitle||a.getAttribute('title')||a.textContent);
          if(title){seen.add(uri);rows.push({source,title,siteTitle,url:uri,sizeBytes:gxt237ElementSize(row)});}
        }
        if(!rows.length&&!/no (?:search )?results|no torrents|nothing found|没有结果/i.test(page.doc.body?.textContent||''))throw new RequestError('Knaben API：'+(knabenApiError?.message||'未返回可解析数据')+'；网页：搜索结构未识别',url,'PARSE');
        rows.partial=!!page.doc.querySelector?.('li.next:not(.disabled) a[href],a[rel=next][href]');return rows;
      }
      return [];
    })();
    gxt228Listings.set(key,{promise:task,until:Date.now()+5*60000});
    while(gxt228Listings.size>32)gxt228Listings.delete(gxt228Listings.keys().next().value);
    task.catch(()=>{if(gxt228Listings.get(key)?.promise===task)gxt228Listings.delete(key);});
    return task;
  }
  // Keep the two image categories separate. A sample still is not silently
  // described as a whole-film contact sheet.
  function gxt229ImageType(src,hint=''){
    const h=(String(src||'')+' '+String(hint||'')).toLowerCase();
    if(/contact[\s_.-]?sheet|(?:^|[\/_.-])(?:thumbsheet|montage|sheet)(?:[\/_.-]|$)|全片预览|全片預覽|全片截图|サムネイル一覧/.test(h))return 'full';
    if(/(?:\/|\b)(?:covers?|poster|jacket)(?:\/|[_.-]|\b)|video-cover|cover-frame|photo-frame|\/key\.jpg|\/l_l\.jpg|封面|ジャケット/.test(h))return 'cover';
    if(/\/samples?\/|sample[\s_.-]?(?:image|gallery)|preview[\s_.-]?gallery|screenshots?|サンプル|样图|樣圖/.test(h))return 'sample';
    return 'unknown';
  }
  function gxt229MediaEntry(src,type,source,url){
    const clean=previewSafeUrl(src,url||location.href);
    if(!clean||imagetwistViewerUrl(clean)||/favicon|\/ads\/|\/avatars?\/|logo[_./-]|captcha|spacer|pixel|emoji|banner|placeholder/i.test(clean))return null;
    return {src:clean,type:type||gxt229ImageType(clean),source,url};
  }
  function gxt229MediaList(entries){
    const rank={cover:0,full:1,sample:2,unknown:3},map=new Map();
    for(const entry of entries||[]){if(!entry?.src)continue;const old=map.get(entry.src);if(!old||rank[entry.type]<rank[old.type])map.set(entry.src,entry);}
    return [...map.values()].sort((a,b)=>rank[a.type]-rank[b.type]);
  }
  const gxt229MediaMemo=new Map();
  async function gxt229ReadMedia(item,kind='preview',alive=()=>true,page=null){
    const source=item.source||sourceFromUrl(item.url||''),url=item.url||'',entries=[];
    const push=(raw,type,hint='')=>{const entry=gxt229MediaEntry(raw,type||gxt229ImageType(raw,hint),source,url);if(entry)entries.push(entry);};
    if(item.cover)push(item.cover,'cover');
    if(source==='avsox'){
      const id=(url.match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
      if(id&&avsoxCovers.get(id))push(avsoxCovers.get(id),'cover');
    }
    // An actual verified list cover is sufficient for the first display. Fetch
    // metadata/detail only when the user asks for the other image category.
    if(kind==='preview'&&entries.some(x=>x.type==='cover')&&!page)return gxt229MediaList(entries);
    const key=source+'|'+url;
    const memo=gxt229MediaMemo.get(key);
    if(!page&&memo&&memo.until>Date.now())return gxt229MediaList([...entries,...memo.entries]);
    if(!alive())return [];
    if(source==='avsox'&&kind==='preview'&&!entries.length){
      const cover=await avsoxCoverForItem(item);if(cover)push(cover,'cover');
      if(entries.length)return gxt229MediaList(entries);
    }
    if(!/^https?:/i.test(url)||!alive())return gxt229MediaList(entries);
    const actual=page||await fetchDetailShared(url);
    if(!samePreviewPage(url,actual.url))throw new RequestError('详情页地址不一致',url,'PARSE');
    if(!alive())return [];
    const doc=actual.doc,base=actual.url;
    const addEl=(el,type)=>{
      const raw=el.getAttribute('data-src')||el.getAttribute('data-original')||el.getAttribute('data-lazy-src')||el.getAttribute('src')||'';
      const hint=(el.getAttribute('alt')||'')+' '+(el.getAttribute('class')||'');
      const src=previewSafeUrl(raw,base);if(src)push(src,type,hint);
    };
    if(source==='javdb'||source==='avsox'||source==='fc2db'){
      for(const el of doc.querySelectorAll('img.video-cover,.column-video-cover img,.video-cover img,.movie-cover img,.photo-frame img,#video_jacket_img,img.poster,img.cover'))addEl(el,'cover');
      for(const el of doc.querySelectorAll('.contact-sheet img,.screenshots img,.video-screenshots img,.movie-screenshots img'))addEl(el,el.closest('.contact-sheet')||gxt229ImageType(el.getAttribute('src'),'screenshots')==='full'?'full':'sample');
      for(const el of doc.querySelectorAll('.preview-images img,.sample-images img,.sample-gallery img,.preview-gallery img,.video-preview img'))addEl(el,null);
      if(!entries.length||kind==='full'){
        for(const x of jpPreviewCandidates(doc,base,source))push(x.src,null,x.hint||'');
      }
    }else if(source==='sukebei'){
      const section=doc.querySelector('#torrent-description');
      if(section)for(const el of section.querySelectorAll('img[src],img[data-src]'))addEl(el,null);
      // Reuse the calibrated original-host resolver; the old native quick-path
      // missed some of the very same images this parser already handles.
      if(!entries.some(x=>x.type==='cover')||kind==='full'){
        const found=await sukebeiPreviewCandidates(doc,base);
        for(const x of found)push(x.src,null,(x.hint||'')+' '+(x.alt||''));
      }
    }
    const result=gxt229MediaList(entries);
    gxt229MediaMemo.set(key,{entries:result,until:Date.now()+10*60000});
    while(gxt229MediaMemo.size>40)gxt229MediaMemo.delete(gxt229MediaMemo.keys().next().value);
    return result;
  }
  function gxt229ChooseMedia(entries,kind){
    const list=gxt229MediaList(entries);
    if(kind==='full')return list.find(x=>x.type==='full')||list.find(x=>x.type==='sample')||null;
    return list[0]||null;
  }
  function gxt229ImageLabel(type){
    return ({cover:'封面图',full:'全片预览图',sample:'样图',unknown:'预览图（类型未确认）'})[type]||'预览图';
  }
  function gxt229TextBadge(text,source,remote){
    const span=document.createElement('span');span.dataset.gxt229Origin='1';span.textContent=text+(source?' · '+gxt228Label(source):'');
    span.style.cssText='display:inline-block;font:600 12px/1.45 system-ui,sans-serif;color:'+(remote?'#166534':'#52606d')+';background:'+(remote?'#e7f6ec':'#f1f5f9')+';padding:3px 7px;border-radius:6px;max-width:100%;overflow-wrap:anywhere';
    return span;
  }
  function gxt229DisplayImage(area,entry,current,loaded=null){
    if(!area?.isConnected||!entry?.src)return false;
    area.querySelector(':scope > img')?.remove();
    area.querySelector(':scope > [data-gxt229-origin]')?.remove();
    const img=loaded||document.createElement('img');img.className='gxt-row-pic gxt-229-image';img.alt=gxt229ImageLabel(entry.type);img.decoding='async';img.referrerPolicy='no-referrer';
    img.style.cssText='display:block;width:100%;max-width:100%;height:auto;object-fit:contain';
    if(!loaded)img.src=entry.src;
    const remote=entry.source!==current;
    const note=gxt229TextBadge((remote?'补全':'本站')+gxt229ImageLabel(entry.type),entry.source,remote);
    area.prepend(img);area.append(note);
    return true;
  }
  const gxt229Mounted=new WeakMap();
  function gxt229MountMedia(container,item,primary=[]){
    if(!container?.isConnected||!item?.title||gxt228Region(item)!=='jp')return false;
    if(gxt229Mounted.has(container))return true;
    const source=item.source||sourceFromUrl(item.url||''),state={entries:gxt229MediaList(primary),started:false,shown:null};
    gxt229Mounted.set(container,state);
    container.replaceChildren();container.dataset.gxt229Media='1';
    const main=document.createElement('div');main.dataset.gxt229Main='1';main.style.minHeight='22px';main.textContent='图片待查';
    container.append(main);
    const alive=()=>container.isConnected&&gxt228Opened(container,'preview')&&!document.hidden&&!scanning&&!foreignLease();
    const show=(entry,img)=>{
      state.shown=entry;
      gxt229DisplayImage(main,entry,source,img);
      const host=container.closest('tr,.movie-list .item,.gxt-jp-card,#gxt-avsox-plain .gxt-avsox-row');
      if(host)host.classList.add('gxt229-controlled-media');
      return true;
    };
    const verify=async entry=>{
      const img=document.createElement('img');img.referrerPolicy='no-referrer';
      const result=await loadDisplayedImage(img,entry.src,'',null,[entry.url].filter(Boolean));
      return result.ok&&alive()?img:null;
    };
    const run=()=>{
      if(state.started||!alive()||!gxt229VisibleRow(container))return;
      state.started=true;main.textContent='正在读取本站图片…';
      const queued=gxt228Turn.then(async()=>{
        if(!alive()){state.started=false;return;}
        let list=state.entries;
        if(!list.length)try{list=await gxt229ReadMedia(item,'preview',alive);state.entries=list;}catch(err){item={...item,primaryError:{code:err.code||'NETWORK',url:err.url||item.url}};}
        for(const entry of gxt229MediaList(list)){
          const img=await verify(entry);
          if(img){main.textContent='';show(entry,img);return;}
          if(!alive()){state.started=false;return;}
        }
        if(alive())main.textContent='本站暂无可用图片';else state.started=false;
      });
      gxt228Turn=queued.catch(()=>{state.started=false;if(main.isConnected)main.textContent='图片读取失败，重新展开重试';});
    };
    gxt229ObserveRow(container,run);
    return true;
  }
  function gxt229VisibleRow(node){
    const row=node?.closest?.('.gxt-unread-list-row,tr,.movie-list .item,.gxt-jp-card,.gxt-avsox-row')||node;
    return gxt228Visible(row);
  }
  function gxt229ObserveRow(node,fn){
    const row=node.closest?.('.gxt-unread-list-row,tr,.movie-list .item,.gxt-jp-card,.gxt-avsox-row')||node;
    if(typeof IntersectionObserver==='function'){
      // One observer for all controllers; multiple media jobs may share a row.
      if(!gxt229ObserveRow.observer)gxt229ObserveRow.observer=new IntersectionObserver(entries=>{
        for(const entry of entries){const target=entry.target;if(!target.isConnected){gxt229ObserveRow.observer.unobserve(target);continue;}if(entry.isIntersecting)for(const callback of target._gxt229Observe||[]){if(!callback._gxt229Node?.isConnected)target._gxt229Observe.delete(callback);else callback();}if(!target._gxt229Observe?.size)gxt229ObserveRow.observer.unobserve(target);}
      });
      fn._gxt229Node=node;(row._gxt229Observe||=new Set()).add(fn);gxt229ObserveRow.observer.observe(row);
    }
    if(gxt229VisibleRow(node))fn();
  }
  function gxt229NativeMedia(host,item,seed=[]){
    const source=item.source||sourceFromUrl(item.url||'');
    if(!host?.isConnected||!['javdb','sukebei','avsox'].includes(source))return false;
    const title=String(item.title?.textContent||item.title||host.querySelector('.gxt-readable-title,.video-title,.gxt-avsox-title')?.textContent||'').trim();
    const cell=item.cell||host.querySelector('td.name,td:nth-child(2)')||host;
    let box=cell.querySelector('[data-gxt229-native]');
    if(!box){
      box=document.createElement('div');box.dataset.gxt229Native='1';box.className='gxt-229-native';box.style.cssText='display:block;width:100%;margin:6px 0';
      const heading=item.title?.nodeType===1?item.title:(item.titleEl||cell.querySelector('.gxt-readable-title,.video-title,.gxt-avsox-title'));
      if(heading&&cell.contains(heading))heading.insertAdjacentElement('afterend',box);else cell.prepend(box);
    }
    if(source==='javdb'&&!seed.length){
      const img=host.querySelector('.gxt-jp-cover-frame img,img.gxt-jp-cover,.cover img,.video-cover img,.column-video-cover img');
      const raw=img?.currentSrc||img?.getAttribute('data-src')||img?.getAttribute('src')||'';
      if(raw&&!host.hasAttribute('data-gxt-jp-preview')){const entry=gxt229MediaEntry(raw,'cover',source,item.url);if(entry)seed.push(entry);}
    }
    return gxt229MountMedia(box,{...item,title,source,region:'jp'},seed);
  }

  function gxt228PreviewSrc(row,page){
    if(row.source==='avsox'&&row.cover)return [row.cover];
    if(!page)return [];
    // Use the existing site-specific calibrated extractors, never the first
    // arbitrary image in  a search result.
    return (row.source==='javdb'?jpPreviewCandidates(page.doc,page.url,'javdb'):row.source==='avsox'?jpPreviewCandidates(page.doc,page.url,'avsox'):[]).map(x=>x.src);
  }
  function gxt228StrictMagnet(value){
    const uri=validMagnetUri(value);
    if(!uri)return '';
    try{
      const xt=new URL(uri).searchParams.getAll('xt');
      if(!xt.length||xt.some(v=>!/^urn:(?:btih:(?:[a-f0-9]{40}|[a-z2-7]{32})|btmh:1220[a-f0-9]{64})$/i.test(v)))return '';
      const groups=new Map();
      for(const v of xt){const kind=v.toLowerCase().split(':')[1];if(groups.has(kind)&&groups.get(kind)!==v.toLowerCase())return '';groups.set(kind,v.toLowerCase());}
      return uri;
    }catch{return '';}
  }
  function gxt228DetailMagnet(doc,row){
    const panel=doc?.querySelector?.('#magnets-content,.magnet-links,#magnet-links,.panel-footer');
    const entries=collectMagnets(panel||doc).map(x=>gxt228StrictMagnet(x.uri)).filter(Boolean);
    const unique=[...new Map(entries.map(uri=>[(new URL(uri)).searchParams.getAll('xt').sort().join('|').toLowerCase(),uri])).values()];
    const candidates=unique.map(uri=>({url:uri,source:row.source,title:new URL(uri).searchParams.get('dn')||''}));
    const named=candidates.filter(x=>x.title&&gxt228Match(row,x,'magnet'));
    if(named.length){
      const selected=gxt228Choose(row,named,'magnet');
      if(selected.row)return selected.row.url;
      throw Object.assign(new RequestError('有多个匹配资源，需核对',row.url,'AMBIGUOUS'),{candidates:named});
    }
    // A single unnamed link inside a recognised resource panel can belong to
    // the exact detail page. Never take the first link from an arbitrary page.
    if(panel&&candidates.length===1&&!candidates[0].title)return candidates[0].url;
    if(candidates.length)throw Object.assign(new RequestError('资源名称或版本无法可靠核对',row.url,'AMBIGUOUS'),{candidates:candidates.map(c=>({...c,title:c.title||'未命名资源 · '+row.title}))});
    return '';
  }
  async function gxt228Resource(row,kind,alive){
    if(!alive())return '';
    if(kind==='magnet'){
      const direct=gxt228StrictMagnet(row.magnet||row.url);if(direct)return direct;
      if(!/^https?:/i.test(row.url||'')||sourceFromUrl(row.url)!==row.source)return '';
      const page=await fetchDetailShared(row.url);
      if(!samePreviewPage(row.url,page.url))throw new RequestError('详情页不匹配',row.url,'PARSE');
      if(!alive())return '';
      return gxt228DetailMagnet(page.doc,row);
    }
    const media=await gxt229ReadMedia(row,kind,alive);
    const matches=kind==='full'?media.filter(x=>x.type==='full'||x.type==='sample'):media;
    return matches.length?{value:matches[0].src,imageType:matches[0].type,alternatives:matches.slice(1,5).map(x=>({value:x.src,imageType:x.type}))}:'';
  }
  function gxt243PersonNames(){
    if(gxt243PersonNames.memo)return gxt243PersonNames.memo;
    if(typeof loadState!=='function')return [];
    try{return (loadState().watchlist||[]).filter(e=>e.catId==='jp_actress').map(e=>({name:e.name,aliases:[e.name,e.keyword,...Object.values(e.sourceKeywords||{})].filter(Boolean)}));}catch{return [];}
  }
  function gxt243Enrich(item,names){
    const explicit=gxt239People(item);if(explicit.length)return item;
    const title=String(item?.title||'');
    const matched=names.filter(e=>e.aliases.some(n=>String(n).trim().length>=3&&gxt239NameInTitle(String(n).normalize('NFKC').toLowerCase(),title))).map(e=>e.name);
    return matched.length?{...item,performers:matched}:item;
  }
  async function gxt228Lookup(item,kind,alive=()=>true,notify=()=>{},fetchRows=gxt228Search,fetchResource=gxt228Resource,verifyImage=async()=>true){
    const names=kind==='magnet'&&gxt228Region(item)==='jp'?gxt243PersonNames():[];
    // Keep durable key identity stable even when name metadata is enriched.
    const originalKey=kind==='magnet'?gxt228Key(item,kind):'';
    item=gxt243Enrich(item,names);
    const id=gxt228Identity(item),order=gxt228Order(item,kind),attempts=[];
    if(!id||!order.length)return {status:'uncertain',attempts,reason:'没有可靠的编号或完整标题'};
    const isMagnet=kind==='magnet',primary=item.source||sourceFromUrl(item.url||'');
    const rejectKey=isMagnet?originalKey:'',rejectHashes=new Set(isMagnet?gxt241RejectInfo(rejectKey).hashes:[]);
    const goal=gxt244Goal(item),autoGoal=isMagnet&&!item.gxt236Force;
    let goalReached=false;
    let verifyUrl='',verifySource='',uncertain=false,failed=false,best=null;const reviewCandidates=[],candidateMap=new Map(),queried=new Set(),resolvedMagnets=[];
    const capture=(row,result,state,reason)=>{
      if(!isMagnet||!row||gxt243HardConflict(item,row))return;
      const entry=gxt238Candidate(row,result,state,reason);
      if(!entry.source)return;
      const key=gxt238CandidateKey(entry),old=candidateMap.get(key);
      if(!old||old.state!=='ready'&&old.state!=='rejected'||entry.state==='ready'||entry.state==='rejected')candidateMap.set(key,entry);
    };
    const diagnostics=selected=>{
      if(!isMagnet)return {};
      const all=gxt238CandidateRows({...selected,candidateResults:[...candidateMap.values()]});
      return {candidateResults:all.slice(0,GXT238_CANDIDATE_LIMIT),candidateCount:all.length,unqueriedSources:order.filter(source=>!queried.has(source)),reviewCandidates:reviewCandidates.slice(0,12)};
    };
    const recordError=(source,err,url)=>{
      if(err?.code==='VERIFY'){attempts.push({source,status:'verify'});if(!verifyUrl){verifyUrl=err.url||url;verifySource=source;}}
      else if(err?.code==='AMBIGUOUS'){uncertain=true;attempts.push({source,status:'uncertain',stage:'资源候选待核实'});if(Array.isArray(err.candidates)){reviewCandidates.push(...err.candidates.slice(0,6));for(const row of err.candidates)if(gxt238SameIdentity(item,row))capture(row,null,'review','资源名称或版本待核实');}}
      else {failed=true;attempts.push({source,status:'fail',stage:gxt235RequestStage(err),errorCode:err?.code||'',errorText:String(err?.message||'').slice(0,120)});}
    };
    const candidate=async(row,source,original=false)=>{
      const raw=await fetchResource(row,kind,alive);
      if(!alive())return null;
      let value=typeof raw==='string'?raw:raw?.value;
      if(!value)return null;
      if(isMagnet&&rejectHashes.has(gxt238Hash(value))){capture({...row,magnet:value},null,'rejected','已撤销，不再自动采用');return null;}
      let imageType=typeof raw==='object'?raw.imageType||'unknown':'unknown';
      if(isMagnet&&!gxt228StrictMagnet(value))throw new RequestError('磁力格式无效',row.url,'AMBIGUOUS');
      if(!isMagnet&&!await verifyImage(value,row)){
        let found=false;
        for(const alt of raw?.alternatives||[]){if(!alive())return null;if(await verifyImage(alt.value,row)){value=alt.value;imageType=alt.imageType;found=true;break;}}
        // List thumbnails can be expired or restricted. Try the verified record's
        // actual detail image once before marking the source as failed.
        if(!found&&row.cover&&/^https?:/i.test(row.url||'')&&alive())try{
          const page=await fetchDetailShared(row.url);
          const media=await gxt229ReadMedia({...row,cover:''},kind,alive,page);
          for(const x of media.filter(x=>x.src!==value&&(kind!=='full'||['full','sample'].includes(x.type))).slice(0,4)){if(await verifyImage(x.src,row)){value=x.src;imageType=x.type;found=true;break;}}
        }catch(e){if(e?.code==='VERIFY')throw e;}
        if(!found)throw new RequestError('图片加载失败',row.url,'IMAGE');
      }
      const res=isMagnet&&!row.qualityConflict?gxt229ResolvedQuality(value,row.title):0;
      const sizeBytes=isMagnet?(gxt228StrictMagnet(row.magnet||row.url)===value?gxt236RowSize(row):gxt237MagnetSize(value)):0;
      const resolved={status:'ready',source,url:/^https?:/i.test(row.url||'')?row.url:gxt228SiteUrl(source,id.query),value,imageType,res,sizeBytes,siteTitle:row.siteTitle??row.title,resourceTitle:isMagnet?gxt235ResourceName(value,''):'',seeds:gxt238Seeds(row.seeds??row.seeders),match:original?'原页一致':gxt239MatchEvidence(item,row,kind).reason,targetTitle:row.title,searchProvider:row.searchProvider||'',releaseDate:gxt239ReleaseDate(row),uploadDate:!['avsox','javdb'].includes(row.source)?String(row.uploadDate||row.date||''):'',performers:gxt239People(row),query:row.gxt243Query||'',attempts};
      capture(row,resolved,'ready','');if(isMagnet)resolvedMagnets.push(resolved);return resolved;
    };
    const rank=r=>!r?-1:isMagnet?r.res:({cover:4,full:3,sample:2,unknown:1}[r.imageType]||1);
    const better=(a,b)=>isMagnet?gxt244Pick([b,a],order,item)===a:rank(a)>rank(b);
    const finish=r=>({...r,...diagnostics(r),goalReached,targetResolution:goal,rationale:isMagnet?gxt237Reason({...r,goalReached,targetResolution:goal}):'',nativeDefault:primary==='avsox'&&r.source==='btsow',attempts,verifyUrl,verifySource,incomplete:(!r.res&&isMagnet)||attempts.some(a=>['fail','verify','uncertain'].includes(a.status)||isMagnet&&a.status==='ready'&&!a.res)});
    const confirmed=gxt230ManualRead(item,kind);
    if(confirmed&&order.includes(confirmed.source)&&alive()){
      try{notify(confirmed.source);const ready=await candidate(confirmed,confirmed.source);if(ready){ready.match='人工核实一致';attempts.push({source:confirmed.source,status:'ready',res:ready.res});best=ready;if(!isMagnet)return finish(ready);}}catch(err){recordError(confirmed.source,err,confirmed.url);}
    }
    if(isMagnet&&primary==='1337x'&&gxt228StrictMagnet(item.magnet)){const ready=await candidate({...item,source:primary},primary,true);if(ready){best=ready;attempts.push({source:primary,status:'ready',res:ready.res});if(autoGoal&&ready.res>=goal){goalReached=true;return finish(best);}}}
    if(item.primaryError){
      let err=item.primaryError;
      if(item.recheckPrimary&&primary&&item.url&&alive()){
        try{
          notify(primary);const ready=await candidate({...item,source:primary},primary,true);
          if(!alive())return {status:'cancelled',attempts};
          if(ready){attempts.push({source:primary,status:'ready',res:ready.res});if(better(ready,best))best=ready;if((!isMagnet&&ready.imageType===(kind==='full'?'full':'cover'))||(autoGoal&&ready.res>=goal&&primary!=='avsox')){goalReached=!!(autoGoal&&ready.res>=goal);return finish(best);}}
          else attempts.push({source:primary,status:'none'});
          err=null;
        }catch(e){err=e;}
      }
      if(err&&err.code!=='PRIMARY_PENDING')recordError(primary,err,item.url);
    }
    for(const source of order){
      if(['bitsearch','btdig'].includes(source)&&resolvedMagnets.some(r=>r.source!==primary))break;
      if(!alive())return {status:'cancelled',attempts};
      notify(source);queried.add(source);
      try{
        let siteRows=[],chosen={row:null,ambiguous:false},partial=false,unrelatedOnly=false;
        const queries=[];
        for(const query of gxt243Queries(item,id,kind)){
          if(!alive())return {status:'cancelled',attempts};
          let rows;try{rows=await fetchRows(source,query);}catch(err){if(!alive())return {status:'cancelled',attempts};if(!siteRows.length)throw err;recordError(source,err,gxt228SiteUrl(source,query));partial=true;break;}
          if(!alive())return {status:'cancelled',attempts};
          const enrichedRows=(rows||[]).map(row=>gxt243Enrich(row,names));
          queries.push({query,count:enrichedRows.filter(row=>row.source===source&&gxt228Match(item,row,kind)).length});
          unrelatedOnly=unrelatedOnly||!!rows?.unrelatedOnly;
          partial=partial||!!rows?.unparsedRows||!!rows?.partial;
          siteRows=kind==='magnet'?gxt237MergeRows([...siteRows,...enrichedRows.filter(row=>row.source===source).map(row=>({...row,gxt243Query:query}))]):[...new Map([...siteRows,...(rows||[]).filter(row=>row.source===source)].map(r=>[r.url||r.id||r.title,r])).values()];
          chosen=gxt228Choose(item,siteRows,kind);
          if(chosen.row&&!chosen.ambiguous&&(!isMagnet||gxt228Region(item)==='jp'))break;
        }
        partial=partial||!!chosen.partial;
        const diagnostic={queries,count:siteRows.filter(row=>gxt228Match(item,row,kind)).length,rejectedCount:siteRows.filter(row=>!gxt228Match(item,row,kind)).length};
        if(isMagnet){
          const selectedRows=new Set((chosen.rows||[]).map(row=>gxt238CandidateKey(gxt238Candidate(row))));
          for(const row of siteRows){
            if(gxt243HardConflict(item,row)||!gxt238SameIdentity(item,row)&&!gxt228Match(item,row,kind))continue;
            if(!gxt228Match(item,row,kind)){capture(row,null,'review',gxt235Mismatch(item,row,kind));reviewCandidates.push(row);}
            else if(!selectedRows.has(gxt238CandidateKey(gxt238Candidate(row))))capture(row,null,chosen.ambiguous?'review':'unexamined',chosen.ambiguous?'多个版本缺少可靠区分信息':'达到详情读取上限，未进一步读取');
          }
        }
        if(chosen.ambiguous||!chosen.row){
          const possible=gxt230ReviewRows(item,siteRows,kind);
          if(possible.length){uncertain=true;reviewCandidates.push(...possible);attempts.push({source,status:'uncertain',stage:'候选待核实',...diagnostic});}
          else if(partial){failed=true;attempts.push({source,status:'fail',stage:unrelatedOnly?'接口返回无关列表，未确认搜索覆盖':'部分搜索结果未解析',...diagnostic});}
          else if(siteRows.length){if(kind==='magnet')attempts.push({source,status:'none',stage:'无有效匹配记录',...diagnostic});else{uncertain=true;attempts.push({source,status:'uncertain',stage:'有结果但编号或版本核对未通过',...diagnostic});}}
          else attempts.push({source,status:'none',stage:'无匹配记录',...diagnostic});
          continue;
        }
        const choices=isMagnet?(chosen.rows||[chosen.row]):[chosen.row];
        let siteBest=null,hadError=false;const siteResolved=[];
        for(const row of choices){
          if(!alive())return {status:'cancelled',attempts};
          try{
            const result=await candidate(row,source);
            if(result){if(isMagnet){siteResolved.push(result);siteBest=gxt244Pick(siteResolved,order,item);}else if(better(result,siteBest))siteBest=result;}
            if(!result)capture(row,null,'unavailable','未提取到有效资源');
            if(siteBest&&!isMagnet&&siteBest.imageType==='cover')break;
          }catch(err){hadError=true;capture(row,null,'unavailable',gxt235RequestStage(err));recordError(source,err,row.url);}
        }
        if(!alive())return {status:'cancelled',attempts};
        if(siteBest){attempts.push({source,status:'ready',res:siteBest.res,sizeBytes:siteBest.sizeBytes,...diagnostic});if(isMagnet&&choices.some(row=>!gxt237RowResolution(row)))attempts.push({source,status:'uncertain',stage:'有候选分辨率未知',...diagnostic});if(partial)attempts.push({source,status:'fail',stage:'搜索覆盖不完整',...diagnostic});if(isMagnet)best=gxt244Pick(resolvedMagnets,order,item);else if(better(siteBest,best))best=siteBest;}
        else if(!hadError)attempts.push({source,status:'none',stage:isMagnet?'匹配记录无有效磁力':'匹配记录未提取到图片',...diagnostic});
        if(autoGoal&&best?.res>=goal){goalReached=true;break;}
        if(best&&!isMagnet&&(kind==='full'?best.imageType==='full':best.imageType==='cover'))break;
      }catch(err){recordError(source,err,gxt228SiteUrl(source,id.query));}
    }
    if(best)return finish(best);
    return {status:verifyUrl?'verify':uncertain?'uncertain':failed?'fail':'none',verifyUrl,verifySource,attempts,reviewCandidates:reviewCandidates.slice(0,12),...diagnostics(null)};
  }
  function gxt242Status(result,direct=false){
    if(result?.status==='cleared')return '待查';
    if(direct||gxt236Valid(result))return '含磁力';
    if(result?.status==='none'&&result.attempts?.length&&result.attempts.every(a=>a.status==='none')&&!result.incomplete)return '暂无磁力';
    if(result?.status==='verify')return '需验证';
    if(result?.status==='fail'||result?.status==='none')return '查询失败';
    if(result?.status==='uncertain')return '待核实';
    return '待查';
  }
  function gxt228Visible(node){
    if(!node?.isConnected||document.hidden||scanning||foreignLease())return false;
    const nav=node.closest('#gxt-root');
    if(nav?root?.style.display!=='flex':root?.style.display==='flex')return false;
    const rect=node.getBoundingClientRect();
    return rect.width>0&&rect.height>0&&rect.bottom>0&&rect.top<(window.visualViewport?.height||innerHeight);
  }
  function gxt228Opened(node,kind){
    if(!node?.isConnected||node.closest('[data-gxt229-full][hidden]'))return false;
    const nav=node.closest('.gxt-unread-list-row');
    if(nav)return kind!=='magnet'?rowWantsPreview(node):nav.classList.contains('gxt-row-open');
    const plain=node.closest('#gxt-avsox-plain .gxt-avsox-row');
    if(plain)return plain.classList.contains('gxt-open');
    const host=node.closest('tr,.movie-list .item,.gxt-jp-card,[data-gxt-title-row]');
    if(!host)return true;
    return host.classList.contains('gxt-func-open')||host.classList.contains('gxt-force-pic')||host.classList.contains('gxt-row-open')||document.documentElement.classList.contains('gxt-pics-all');
  }
  function gxt228Status(container){
    let note=container.querySelector(':scope > [data-gxt228-note]');
    if(!note){
      note=document.createElement('div');note.dataset.gxt228Note='1';note.className='gxt-source-note';
      note.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:6px;font:600 12px/1.4 system-ui,sans-serif;color:#52606d;margin:6px 0;overflow-wrap:anywhere;width:100%;min-width:0;max-width:100%;box-sizing:border-box;flex:0 0 100%';
      container.style.setProperty('flex-wrap','wrap','important');container.style.setProperty('width','100%','important');container.style.setProperty('min-width','0','important');
      container.append(note);
    }
    return note;
  }
  function gxt228Button(note,label,callback){
    const b=document.createElement('button');b.type='button';b.className='gxt-btn';b.textContent=label;
    b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();callback();});
    // The navigation capture layer delegates every button; use a dedicated
    // local capture handler on window for these short-lived controls instead.
    b._gxt228Action=callback;note.append(b);return b;
  }
  function gxt230Dialog(title){
    document.getElementById('gxt230-dialog')?.remove();
    const overlay=document.createElement('div');overlay.id='gxt230-dialog';overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0007;display:flex;align-items:center;justify-content:center;padding:12px';
    const box=document.createElement('div');box.style.cssText='background:white;color:#172033;border-radius:16px;max-width:600px;width:100%;max-height:85vh;overflow:auto;padding:16px;box-sizing:border-box;font:15px/1.5 system-ui';
    const heading=document.createElement('h3');heading.textContent=title;box.append(heading);
    const close=()=>overlay.remove();gxt228Button(box,'关闭',close);overlay.append(box);gxt223TopLayer(overlay);gxt230ArmBack();return {box,close};
  }
  function gxt242EvidencePatterns(item,row){
    const a=gxt228Identity(item),b=gxt228Identity({...row,region:gxt228Region(item)}),p=[];
    const escRegex=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    if(a&&b&&a.kind===b.kind&&a.id===b.id&&a.kind!=='title'){
      const parts=String(a.query).match(/[a-z]+|\d+/gi)||[];
      if(parts.length)p.push('(?<![a-z0-9])'+parts.map(escRegex).join('[\\s._-]*')+'(?![a-z0-9])');
    }
    const cross=gxt239CrossEvidence(item,row);
    if(cross.sameDate){const [y,m,d]=gxt239ReleaseDate(item).split('-');p.push(y+'[-/.年]0?'+Number(m)+'[-/.月]0?'+Number(d)+'(?:日)?');}
    if(cross.samePerson){for(const name of [...new Set([...gxt239People(item),...gxt239People(row)])])if(gxt239NameInTitle(name,item.title)&&gxt239NameInTitle(name,row.title))p.push(escRegex(name).replace(/ +/g,'[ ._-]+'));}
    const pa=gxt239PublisherInfo(item.title),pb=gxt239PublisherInfo(row.title);
    if(pa.brand&&pa.brand===pb.brand&&!pa.conflict&&!pb.conflict){
      const patterns={caribbeancom:'caribbeancom|carib|caribbean|カリビアンコム|カリビアン',pacopacomama:'pacopacomama|pacopaco|パコパコママ|パコパコ', '1pondo':'1pondo|一本道','10musume':'10musume|天然むすめ'};
      if(patterns[pa.brand])p.push(patterns[pa.brand]);
    }
    for(const term of gxt242SharedPhrases(item.title,row.title))p.push(escRegex(term));
    return p;
  }
  function gxt242Highlight(el,title,patterns){
    const raw=String(title||''),norm=raw.normalize('NFKC');
    if(!patterns.length||norm.length!==raw.length){el.textContent=raw;return;}
    let matches=[];try{matches=[...norm.matchAll(new RegExp(patterns.map(p=>'(?:'+p+')').join('|'),'giu'))];}catch{el.textContent=raw;return;}
    let pos=0;
    for(const m of matches){if(!m[0].length)continue;el.append(document.createTextNode(raw.slice(pos,m.index)));const red=document.createElement('span');red.style.cssText='color:#dc2626;font-weight:750';red.textContent=raw.slice(m.index,m.index+m[0].length);el.append(red);pos=m.index+m[0].length;}
    el.append(document.createTextNode(raw.slice(pos)));
  }
  function gxt242CompareTitles(card,item,row){
    const target={...row,title:row.siteTitle||row.targetTitle||row.title||''};
    const patterns=gxt242EvidencePatterns(item||{},target);
    for(const [label,title] of [['原标题',item?.title||''],['搜索记录标题',target.title||'未读取']]){
      const cap=document.createElement('div');cap.textContent=label+'：';cap.style.cssText='font:500 12px/1.4 system-ui;color:#64748b;margin-top:6px';card.append(cap);
      const line=document.createElement('div');line.style.cssText='font:650 15px/1.5 system-ui;overflow-wrap:anywhere';gxt242Highlight(line,title,patterns);card.append(line);
    }
  }
  function gxt239CandidateMeta(parent,res,sizeBytes,seeds){
    const line=document.createElement('div');line.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0';
    const quality=document.createElement('span'),size=document.createElement('span');
    quality.textContent=res?res+'P':'分辨率未知';
    quality.style.cssText='font:750 19px/1.4 system-ui;padding:3px 8px;border-radius:8px;background:'+(res>=2160?'#e0edff':res>=1080?'#def8ec':res>0?'#fff0db':'#edf0f3')+';color:'+(res>=2160?'#174bad':res>=1080?'#14643e':res>0?'#9a4d08':'#52606d');
    size.textContent=sizeBytes?(sizeBytes/1000000000).toFixed(2)+' GB':'大小未知';
    size.style.cssText='font:750 19px/1.4 system-ui;color:'+(sizeBytes?'#dc2626':'#64748b')+';padding:3px 0';
    if(res)quality.style.color='#dc2626';
    line.append(quality,size);
    const count=document.createElement('span');count.textContent='做种 '+(seeds==null?'未知':seeds);count.style.cssText='font:500 13px/1.4 system-ui;color:#52606d';line.append(count);
    parent.append(line);return line;
  }
  function gxt230ReviewDialog(item,kind,rows,confirmRow){
    const {box,close}=gxt230Dialog('人工核实');
    const original=document.createElement('p');original.textContent='原条目：'+item.title;box.append(original);
    for(const row of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #dce3eb;border-radius:10px;padding:12px;margin:10px 0';
      const text=document.createElement('div');text.textContent=gxt228Label(row.source);text.style.fontWeight='700';card.append(text);
      gxt239CandidateMeta(card,gxt237RowResolution(row),gxt236RowSize(row),gxt238Seeds(row.seeds??row.seeders));
      gxt242CompareTitles(card,item,row);
      if(/^https?:/i.test(row.url||''))gxt228Button(card,'查看来源',()=>openUrl(row.url));
      gxt228Button(card,'确认同一作品',()=>{close();confirmRow(row);});box.append(card);
    }
  }
  function gxt238CandidateDialog(item,result,onPick,retry,onUnlock,onClear,onManual){
    const {box,close}=gxt230Dialog('候选版本');
    const add=(parent,tag,text,css='')=>{const el=document.createElement(tag);el.textContent=text;el.style.cssText=css;parent.append(el);return el;};
    const rows=gxt238CandidateRows(result).filter(row=>!item||gxt238CandidateKey(row)===gxt238CandidateKey(result)||!gxt243HardConflict(item,{...row,title:row.siteTitle||row.targetTitle})),selected=gxt236Valid(result)?gxt238CandidateKey(result):'';
    const preferred=gxt240Pick(rows.filter(r=>r.state==='ready'),['btsow','sukebei','bt4g','knaben']),recommended=preferred?gxt238CandidateKey(preferred):'';
    add(box,'p',item?.title||result.targetTitle||'','font-weight:650;overflow-wrap:anywhere');
    add(box,'p','已保存 '+rows.length+' 个候选'+((result.candidateCount||0)>rows.length?'（本次共 '+result.candidateCount+' 个，已达到诊断保存上限）':'')+'。打开列表不重新搜索。','color:#64748b;font-size:13px');
    if(!Array.isArray(result.candidateResults))add(box,'p','这是旧版缓存，只保存了最终结果。点击重新核对可取得完整候选。','color:#92400e;font-size:13px');
    if(result.unqueriedSources?.length)add(box,'p','本次未查询：'+result.unqueriedSources.map(gxt228Label).join('、')+'。可完整重新核对。','color:#92400e;font-size:13px');
    if(result.attempts?.length){const summary=result.attempts.map(a=>gxt228Label(a.source)+'：'+({ready:'成功',none:'未找到',verify:'需验证',uncertain:'待核实',fail:'失败'}[a.status]||a.status)+(a.stage?'（'+a.stage+'）':'')).join(' · ');add(box,'p',summary,'color:#64748b;font-size:13px;overflow-wrap:anywhere');}
    if(result.manualLocked&&onUnlock)gxt228Button(box,'恢复自动选择并重新核对',()=>{close();onUnlock();});
    if(gxt236Valid(result)&&onClear)gxt228Button(box,'撤销并清除',()=>{if(confirm('清除当前错误结果？保留其他候选，不会自动重搜。')&&onClear())close();});
    if(retry)gxt228Button(box,'完整重新核对',()=>{close();retry();});
    if(onManual)gxt228Button(box,'手动添加磁力',async()=>{const raw=prompt('粘贴已核实属于此条目的磁力链接：','');if(raw===null)return;const value=gxt228StrictMagnet(raw.trim());if(!value){toast('磁力格式无效');return;}if(!confirm('确认属于当前条目？保存后将人工锁定。'))return;if(await onManual(value))close();else toast('保存失败或该磁力已被明确撤销');});
    const list=document.createElement('div');box.append(list);let offset=0,more=null;
    const appendBatch=()=>{
      more?.remove();more=null;
      for(const row of rows.slice(offset,offset+12)){
        const chosen=gxt238CandidateKey(row)===selected;
        const card=document.createElement('div');card.style.cssText='border:1px solid '+(chosen?'#68d7ae':'#dce3eb')+';border-radius:12px;padding:12px;margin:10px 0;background:'+(chosen?'#edfdf4':'#fff')+';overflow-wrap:anywhere';
        add(card,'div',gxt228Label(row.source)+' · '+(chosen?(result.manualLocked?'当前锁定':'当前采用'):row.state==='ready'?(gxt238CandidateKey(row)===recommended?'自动比较优先':'有效候选'):row.state==='review'?'待核实':row.state==='rejected'?'已撤销':row.state==='unexamined'?'未读取详情':'读取失败'),'font-weight:700;color:#172033');
        gxt239CandidateMeta(card,row.res,row.sizeBytes,row.seeds);
        gxt242CompareTitles(card,item,row);
        const time=row.releaseDate||gxt239ReleaseDate({...row,title:row.siteTitle||row.targetTitle});
        add(card,'div','原作品日期：'+(gxt239ReleaseDate(item)||'未标注')+' · 候选作品日期：'+(time||'未标注'),'font-size:14px;color:'+(time&&time===gxt239ReleaseDate(item)?'#dc2626':'#52606d'));
        if(row.uploadDate)add(card,'div','种子上传时间：'+row.uploadDate,'font-size:13px;color:#52606d');
        if(row.query)add(card,'div','查询词：'+row.query,'font-size:13px;color:#52606d');
        add(card,'div','资源名称：'+(row.resourceTitle||'未提供'),'font:500 14px/1.5 system-ui;margin-top:3px;overflow-wrap:anywhere');
        add(card,'div','核对：'+(row.match||row.reason||'待确认'),'font-size:13px;color:#475569;margin:4px 0');
        add(card,'div','原因：'+gxt238CandidateReason(row,result),'font-size:13px;color:#475569;margin:5px 0');
        if(row.detailUrl||/^https?:/i.test(row.url||''))gxt228Button(card,'查看来源',()=>openUrl(gxt240SourceLink(row,item)));
        if(onPick&&!chosen&&['ready','review','unexamined'].includes(row.state)&&(row.value||row.detailUrl)){
          const button=gxt228Button(card,row.state==='ready'?'采用并锁定':'确认同一作品并采用',async()=>{
            if(button.disabled)return;button.disabled=true;button.textContent='处理中…';
            try{if(await onPick(row)){close();return;}}catch{}
            button.disabled=false;button.textContent='未采用，重试';add(card,'div','未取得有效资源或保存失败，原结果未改变。','color:#b91c1c;font-size:13px');
          });
        }
        list.append(card);
      }
      offset+=12;
      if(offset<rows.length)more=gxt228Button(list,'查看更多（剩余 '+(rows.length-offset)+'）',appendBatch);
    };
    appendBatch();
  }
  function gxt230SourceSettings(){
    const {box}=gxt230Dialog('补全备用来源');
    for(const [source,label] of Object.entries(GXT228_SOURCES).filter(([key])=>['btsow','sukebei','bt4g','knaben','bitsearch','btdig'].includes(key))){
      const line=document.createElement('p'),check=document.createElement('input');check.type='checkbox';check.checked=gxt230SourceEnabled(source);check.onchange=()=>{const p=GM_getValue(GXT230_SOURCE_PREFS,{})||{};p[source]=check.checked;GM_setValue(GXT230_SOURCE_PREFS,p);gxt228Listings.clear();};const l=document.createElement('label');l.append(check,document.createTextNode(' '+label));line.append(l);box.append(line);
    }
    const note=document.createElement('p');note.textContent='仅影响补全，不修改扫描来源。刷新后应用。';box.append(note);
  }
  function gxt228Report(note,result,kind,retry,review,candidateAction){
    note.replaceChildren();
    if(kind==='magnet'&&typeof gxt242ReportRow==='function')gxt242ReportRow(note,result);
    const label=result.status==='ready'&&(result.match==='原页一致'||result.nativeDefault)?(kind==='magnet'?'本站磁力':'本站图片'):kind==='magnet'?'补磁力':kind==='full'?'补全片预览':'补图',attempts=(result.attempts||[]).map(x=>gxt228Label(x.source)+' '+({ready:'成功'+(x.res?' '+x.res+'P':'')+(x.sizeBytes?' · '+(x.sizeBytes/1000000000).toFixed(2)+' GB':''),none:'未找到',verify:'需验证',uncertain:'匹配存疑',fail:'失败'}[x.status]||x.status)+(x.stage?'（'+x.stage+'）':'')+(x.queries?.length&&result.gxt237VerifiedCounts?'〔'+x.queries.map(q=>q.query+'：'+q.count+' 条有效匹配').join(' / ')+'〕':'')).join(' · ');
    const text=document.createElement('span');
    text.textContent=result.status==='ready'?label+'：'+gxt228Label(result.source)+' · '+(kind==='magnet'?(result.res?result.res+'P':'分辨率未知'):gxt229ImageLabel(result.imageType))+' · '+result.match+(result.goalReached?' · 已达'+(result.targetResolution||1080)+'P目标'+(result.incomplete?' · 部分结果待核对':''):result.incomplete?' · 部分站待核对':' · 已查询范围内')+(kind==='magnet'?' · '+(result.sizeBytes?(result.sizeBytes/1000000000).toFixed(2)+' GB':'大小未知'):'')+(result.manualLocked?' · 人工锁定':'')+(result.fromCache?' · 已缓存':'')+(result.recheckNote?' · '+result.recheckNote:''):result.status==='verify'?label+'：'+gxt228Label(result.verifySource)+' 需验证':result.status==='uncertain'?label+'：匹配存疑，未采用':result.status==='none'?label+'：'+((result.attempts||[]).some(a=>a.stage==='匹配记录未提取到图片')?'已匹配记录，但未提取到图片':(result.attempts||[]).some(a=>a.stage==='匹配记录无有效磁力')?'已匹配记录，但无有效磁力':'本次未找到匹配资源'):result.status==='cleared'?label+'：已清除，等待手动核对':result.status==='paused'?label+'：扫描中，稍后重试':label+'：查询或加载失败，请重试';
    text.style.cssText='grid-column:1/-1;min-width:0;white-space:normal';note.append(text);
    if(kind==='magnet'&&result.status==='ready'&&!result.goalReached){const why=document.createElement('span');why.style.cssText='grid-column:1/-1;color:#52606d';why.textContent=result.rationale||gxt237Reason(result);note.append(why);}
    if(result.status==='ready'&&result.url)gxt228Button(note,'来源',()=>openUrl(gxt240SourceLink(result,null)));
    if(result.verifyUrl)gxt228Button(note,'去验证',()=>{
      try{note.dataset.gxt228Verify=new URL(result.verifyUrl).origin;}catch{}
      note._gxt228Retry=retry;openMagnetVerify('',result.verifyUrl);
    });
    if(retry)gxt228Button(note,result.status==='ready'||result.status==='cleared'?'重新核对':'重试',retry);
    if(kind==='magnet'&&(candidateAction||result.status==='ready'||result.status==='cleared'||result.candidateResults?.length||result.reviewCandidates?.length)){
      const count=gxt238CandidateRows(result).length;
      gxt228Button(note,'候选版本（'+count+'）',()=>candidateAction?candidateAction(result):gxt238CandidateDialog(null,result,null,retry,null));
    }
    if(kind!=='magnet'&&review&&result.reviewCandidates?.length)gxt228Button(note,'人工核实',()=>review(result.reviewCandidates));
    if(attempts)gxt228Button(note,'详情',()=>{const extra=(result.attempts||[]).flatMap(a=>[...(a.errorText?[gxt228Label(a.source)+'：'+a.errorText]:[]),...(a.rejectedCount?[gxt228Label(a.source)+'：排除 '+a.rejectedCount+' 条无关记录']:[])]);alert(text.textContent+(kind==='magnet'&&result.status==='ready'?'\n选择原因：'+(result.rationale||gxt237Reason(result)):'')+(result.searchProvider?'\n查询方式：'+result.searchProvider:'')+'\n\n'+attempts.replaceAll(' · ','\n')+(extra.length?'\n\n'+extra.join('\n'):'')+(result.targetTitle?'\n\n匹配到：'+result.targetTitle:''));});
    for(const button of note.querySelectorAll('button'))button.style.cssText='width:100%;min-width:0;min-height:40px;white-space:normal;box-sizing:border-box';
  }
  let gxt242Job=null,gxt242Timer=0,gxt242Foreground=0,gxt242LastTouch=0,gxt242Listening=false,gxt243BackgroundController=null;
  const gxt242Jobs=new Map();
  const gxt242RowKeys=new WeakMap();
  const gxt243VisibleRows=new Map();
  const gxt243RowItems=new WeakMap();
  function gxt242Interaction(){gxt242LastTouch=Date.now();}
  function gxt242Badge(row,status){
    if(!row?.isConnected)return;
    if(isEnSite()&&row.closest('table.table-list')||gxt243RowItems.get(row)?.source==='1337x')return;
    let badge=row.querySelector('[data-gxt242-status]');
    if(!badge){
      const title=row.querySelector('.gxt-avsox-title,.gxt-item-title,.gxt-readable-title,.gxt-title-text,.title');
      const parent=title?.parentElement||row;
      if(parent.tagName==='TR'||parent.tagName==='TABLE')return;
      badge=document.createElement('span');badge.dataset.gxt242Status='1';badge.dataset.gxtTitleSkip='1';
      badge.style.cssText='display:inline-block;margin:5px 6px 3px 0;padding:3px 9px;border-radius:7px;font:650 12px/1.3 system-ui,sans-serif;pointer-events:none';
      if(title?.parentElement===parent)title.after(badge);else parent.append(badge);
    }
    if(badge.textContent!==status)badge.textContent=status;
    badge.style.background=status==='含磁力'?'#e0f5e8':status==='待核实'||status==='需验证'?'#fff2d8':status==='查询失败'?'#fee2e2':'#eef2f6';
    badge.style.color=status==='含磁力'?'#166534':status==='待核实'||status==='需验证'?'#92400e':status==='查询失败'?'#b91c1c':'#64748b';
  }
  function gxt242Entry(row,item,state,direct){
    const identity=nativeIdentity(item.url),stored=state?.items?.[item.fullId||identity?.id];
    const data={...item,...(stored||{}),region:(stored?.source||item.source||identity?.source)==='1337x'?'en':'jp',source:stored?.source||item.source||identity?.source};
    if(!['avsox','javdb','sukebei','fc2db','1337x'].includes(data.source))return null;
    const key=gxt228Key(data,'magnet'),cached=key?gxt228Read(key):null,result=cached||(key?gxt236Stored(key):null);
    const known=!!gxt228StrictMagnet(data.magnet||direct||'');
    const status=gxt242Status(result,known);
    gxt242RowKeys.set(row,key);gxt243RowItems.set(row,data);gxt242Badge(row,status);if(data.source==='1337x'){if(result)gxt245RecordSupplement(key,result);gxt245PaintBadge(row,data,result?.status==='cleared'?null:result?.manualLocked?result:gxt245Best(data));}
    if(key){let set=gxt243VisibleRows.get(key);if(!set)gxt243VisibleRows.set(key,set=new Set());for(const node of set)if(!node.isConnected)set.delete(node);set.add(row);if(gxt243VisibleRows.size>120){for(const [k,v] of gxt243VisibleRows){for(const node of v)if(!node.isConnected)v.delete(node);if(!v.size)gxt243VisibleRows.delete(k);}}}
    return {row,item:data,key,known,status,cached:!!cached,eligible:!!key&&(data.source==='1337x'?gxt244NeedsUpgrade(data):!known&&['avsox','javdb'].includes(data.source))&&downloadAvailability(data)!=='future'&&!!gxt228Order(data,'magnet').length};
  }
  function gxt243SyncRows(key,result){
    if(!key||!result||result.status==='paused'||result.status==='cancelled')return;
    const set=gxt243VisibleRows.get(key);if(!set)return;
    for(const row of set){if(row.isConnected){gxt242Badge(row,gxt242Status(result));const data=gxt243RowItems.get(row);if(data?.source==='1337x')gxt245PaintBadge(row,data,result?.status==='cleared'?null:result?.manualLocked?result:gxt245Best(data));}else set.delete(row);}
  }
  function gxt242ReportRow(note,result){
    if(result?.status==='paused'||result?.status==='cancelled')return;
    const row=note?.closest('.gxt-unread-list-row,.gxt-avsox-row,.movie-list .item,tr,.gxt-jp-card');
    if(row&&(gxt242RowKeys.has(row)||row.querySelector('[data-gxt242-status]'))){
      const live=result.status==='ready'&&!gxt236Valid(result)?gxt228StrictMagnet(rowMagnet(row)):'';
      gxt242Badge(row,gxt242Status(result,!!live));
      gxt243SyncRows(gxt242RowKeys.get(row),live?{...result,value:live}:result);
    }
  }
  function gxt242JobVisible(j){
    return j===gxt242Job&&j.bar?.isConnected&&!document.hidden&&
      (j.nav?root?.style.display==='flex':root?.style.display!=='flex')&&
      !!j.bar.getClientRects().length;
  }
  function gxt242PaintJob(j){
    if(!j.bar?.isConnected)return;
    const total=j.entries.length,done=j.done.size;
    j.button.textContent=j.running?'暂停预处理':done===total?'重新检查本页':done?'继续预处理':'预处理本页';
    j.note.textContent=(j.running?'处理中':j.reason|| (done===total?'已完成':'逐条处理，不自动下载'))+' · '+done+'/'+total;
    j.bar.style.background=j.running?'#fee2e2':j.reason&&done!==total?'#fff1dc':'#f0f8f4';
    j.button.style.background=j.running?'#fca5a5':j.reason&&done!==total?'#fed7aa':'#6ee2b5';
    j.button.style.color=j.running?'#991b1b':j.reason&&done!==total?'#92400e':'#14543c';
  }
  function gxt242Wake(ms=1500){
    clearTimeout(gxt242Timer);
    if(gxt242Job?.running)gxt242Timer=setTimeout(()=>void gxt242Tick(),ms);
  }
  async function gxt242Tick(){
    const j=gxt242Job;if(!j?.running||j.busy)return;
    if(!gxt242JobVisible(j)){
      if(!document.hidden){j.running=false;j.reason='已暂停';gxt242PaintJob(j);return;}
      gxt242Wake(2500);return;
    }
    if(scanning||foreignLease()||gxt242Foreground||detailFlight.size||Date.now()-gxt242LastTouch<1800){gxt242Wake();return;}
    const x=j.entries.find(e=>!j.done.has(e.key));
    if(!x){j.running=false;j.reason='已完成';gxt242PaintJob(j);return;}
    const cached=gxt228Read(x.key);
    // A negative result is also cached for this run, but only while its TTL is valid.
    if(cached){
      j.done.add(x.key);gxt242Badge(x.row,gxt242Status(cached));gxt242PaintJob(j);gxt242Wake(200);return;
    }
    j.busy=true;gxt242PaintJob(j);
    const controller=new AbortController();gxt243BackgroundController=controller;
    const alive=()=>!controller.signal.aborted&&j.running&&gxt242JobVisible(j)&&!scanning&&!foreignLease()&&!gxt242Foreground;
    const work=gxt228Turn.then(async()=>{
      if(!alive())return {status:'cancelled'};
      const item=['javdb','1337x'].includes(x.item.source)?{...x.item,primaryError:{code:'PRIMARY_PENDING',url:x.item.url},recheckPrimary:true}:x.item;
      let result;try{result=await gxt228Lookup(item,'magnet',alive,source=>{if(alive()&&j.note.isConnected)j.note.textContent='正在查 '+gxt228Label(source)+' · '+j.done.size+'/'+j.entries.length;},(source,query)=>gxt228Search(source,query,controller.signal));}
      catch{result={status:'fail',attempts:[]};}
      if(!alive()||result.status==='cancelled')return {status:'cancelled'};
      return gxt228Save(x.key,result);
    });
    gxt228Turn=work.catch(()=>{});
    try{
      const result=await work;
      if(result.status!=='cancelled'){
        j.done.add(x.key);gxt243SyncRows(x.key,result);const live=j.entries.find(e=>e.key===x.key);if(live)gxt242Badge(live.row,gxt242Status(result));
        if(result.status==='verify'||result.verifyUrl||result.attempts?.some(a=>a.status==='verify')){j.running=false;j.reason='遇到验证，请展开条目处理后继续';}
        else if(result.status==='fail'){j.failures=(j.failures||0)+1;if(j.failures>=2){j.running=false;j.reason='连续读取失败，已暂停';}}
        else j.failures=0;
      }
    }finally{if(gxt243BackgroundController===controller)gxt243BackgroundController=null;j.busy=false;if(j===gxt242Job){gxt242PaintJob(j);gxt242Wake(1800);}}
  }
  function gxt242Attach(entries,anchor,nav=false){
    const eligible=[...new Map(entries.filter(e=>e?.eligible).map(e=>[e.key,e])).values()];
    if(!eligible.length||!anchor?.parentElement)return;
    const scope=JSON.stringify([location.href,nav?'nav':'native',eligible.map(e=>e.key)]);
    let j=gxt242Jobs.get(scope);
    if(!j){j={scope,entries:eligible,done:new Set(),running:false,busy:false,nav};gxt242Jobs.set(scope,j);while(gxt242Jobs.size>6){const k=gxt242Jobs.keys().next().value;if(gxt242Jobs.get(k)===gxt242Job)break;gxt242Jobs.delete(k);}}
    else j.entries=eligible;
    for(const e of eligible)if(e.cached)j.done.add(e.key);
    let bar=j.bar;
    if(!bar?.isConnected){
      bar=document.createElement('div');bar.dataset.gxt242Preprocess='1';bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px;padding:8px;background:#f0f8f4;border-radius:10px';
      const button=document.createElement('button');button.type='button';button.className='gxt-btn green';button.style.cssText='border:0;border-radius:9px;background:#6ee2b5;color:#14543c;font:700 14px system-ui;padding:10px 12px';
      const note=document.createElement('span');note.style.cssText='font:13px system-ui;color:#52606d';
      bar.append(button,note);anchor.parentElement.insertBefore(bar,anchor);j.bar=bar;j.button=button;j.note=note;
      button.addEventListener('click',e=>{
        e.preventDefault();e.stopPropagation();if(j!==gxt242Job){if(gxt242Job){gxt242Job.running=false;gxt242Job.reason='已暂停';gxt242PaintJob(gxt242Job);}gxt242Job=j;clearTimeout(gxt242Timer);}
        if(j.running){j.running=false;j.reason='已暂停';gxt243BackgroundController?.abort();clearTimeout(gxt242Timer);}
        else{if(j.done.size===j.entries.length){j.done.clear();for(const x of j.entries)if(gxt228Read(x.key))j.done.add(x.key);}if(j.done.size===j.entries.length){j.reason='本页已有结果';gxt242PaintJob(j);return;}j.running=true;j.reason='';j.failures=0;gxt242Wake();}
        gxt242PaintJob(j);
      });
    }
    if(!gxt242Listening){gxt242Listening=true;for(const type of ['pointerdown','touchstart','wheel','scroll','keydown'])document.addEventListener(type,gxt242Interaction,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>gxt242Wake());}
    gxt242PaintJob(j);
  }
  function gxt242AttachAvsox(box){
    const state=loadState(),rows=[...box.querySelectorAll('.gxt-avsox-row')];
    const entries=rows.map(row=>gxt242Entry(row,{source:'avsox',fullId:'avsox:'+row.dataset.id,url:row.dataset.url,code:row.dataset.code,title:row.querySelector('.gxt-avsox-title')?.textContent.replace(/\s+/g,' ').trim().slice(0,180)||''},state,'')).filter(Boolean);
    gxt242Attach(entries,rows[0]);
  }
  function gxt242AttachNative(candidates){
    if(!isJpSite()&&!isSukebeiSite()&&!isEnSite())return;
    const state=loadState(),entries=[];
    for(const c of candidates){const row=c.card.closest('tr')||c.card;if(!row)continue;const id=nativeIdentity(c.url);if(!id)continue;
      if(row.hasAttribute('data-gxt-res-hidden'))continue;const entry=gxt242Entry(row,{source:id.source,fullId:id.id,url:c.url,title:String(c.title||'').replace(/\s+/g,' ').trim().slice(0,180)},state,rowMagnet(row));if(entry)entries.push(entry);}
    const first=entries[0]?.row;
    gxt242Attach(entries,first?.closest('table,.movie-list')||first);
  }
  function gxt242AttachNav(state){
    if(root?.style.display!=='flex'||!bodyEl)return;
    const entries=[];
    for(const row of bodyEl.querySelectorAll('.gxt-unread-list-row')){
      const id=row.dataset.unreadRow||row.dataset.gxt241ReadId,stored=state.items?.[id],url=stored?.url||row.dataset.gxt241ReadUrl;
      if(!url)continue;
      const source=stored?.source||sourceFromUrl(url);
      if(!['avsox','javdb','sukebei','fc2db','1337x'].includes(source))continue;
      const entry=gxt242Entry(row,{source,fullId:id,url,title:stored?.title||row.querySelector('.gxt-item-title')?.textContent.trim()||''},state,rowMagnet(row));if(entry)entries.push(entry);
    }
    gxt242Attach(entries,entries[0]?.row,true);
  }
  function gxt228Schedule(container,item,kind,apply){
    if(kind!=='magnet'||!container?.isConnected||!item?.title||!gxt228Order(item,kind).length)return false;
    const key=gxt228Key(item,kind),existing=gxt228Targets.get(container);
    if(existing&&existing.key===key&&existing.kind===kind){if(!existing.completed||existing.running||gxt228Read(key))return true;existing.observer?.disconnect();gxt228Targets.delete(container);}
    const task={key,kind,run:null,observer:null,images:new Map()};gxt228Targets.set(container,task);
    const note=gxt228Status(container);
    const retry=()=>{gxt233VerifyCooldown.clear();gxt236SourceCooldown.clear();gxt228Listings.clear();task.observer?.disconnect();gxt228Targets.delete(container);gxt228Schedule(container,{...item,gxt236Force:true,recheckPrimary:!!item.primaryError&&item.source!=='avsox'},kind,apply);};
    const review=rows=>gxt230ReviewDialog(item,kind,rows,row=>{if(gxt230ManualSave(item,kind,row))retry();});
    const openCandidates=result=>gxt238CandidateDialog(item,result,async row=>{
      if(!container.isConnected||gxt228Targets.get(container)!==task)return false;
      let picked=row;
      if(row.state!=='ready'){
        const input={source:row.source,title:row.targetTitle,url:row.detailUrl||row.url,magnet:row.value,sizeBytes:row.sizeBytes,seeds:row.seeds,siteTitle:row.siteTitle};
        if(gxt243HardConflict(item,input)||!gxt238SameIdentity(item,input)&&!gxt228Match(item,input,kind))return false;
        if(!gxt228StrictMagnet(row.value)){
          if(scanning||foreignLease()||!row.detailUrl)return false;
          const value=await gxt228Resource(input,kind,()=>container.isConnected&&gxt228Targets.get(container)===task);
          if(!gxt228StrictMagnet(value))return false;
          picked={...row,value,resourceTitle:gxt235ResourceName(value,''),res:gxt229ResolvedQuality(value,row.targetTitle),sizeBytes:gxt237MagnetSize(value)};
        }
      }
      if(!container.isConnected||gxt228Targets.get(container)!==task)return false;
      const locked=gxt238Lock(key,result,picked);if(!locked)return false;
      if(apply(locked,null)===false)return false;
      gxt243SyncRows(key,locked);gxt228Report(note.isConnected?note:gxt228Status(container),locked,kind,retry,review,openCandidates);return true;
    },retry,()=>{if(gxt238Unlock(key))retry();},()=>{
      if(!container.isConnected||gxt228Targets.get(container)!==task)return false;
      const cleared=gxt241Clear(key,result);if(!cleared)return false;
      task.observer?.disconnect();task.completed=true;
      apply(cleared,null);
      gxt243SyncRows(key,cleared);gxt228Report(note.isConnected?note:gxt228Status(container),cleared,kind,retry,review,openCandidates);return true;
    },value=>{
      if(!container.isConnected||gxt228Targets.get(container)!==task)return false;
      const row={state:'ready',source:'manual',url:'',value,targetTitle:item.title,siteTitle:item.title,resourceTitle:gxt235ResourceName(value,''),res:gxt229ResolvedQuality(value,''),sizeBytes:gxt237MagnetSize(value),seeds:null,searchProvider:'手动添加'};
      const locked=gxt238Lock(key,result,row);if(!locked)return false;task.observer?.disconnect();task.completed=true;
      if(apply(locked,null)===false)return false;gxt243SyncRows(key,locked);gxt228Report(note.isConnected?note:gxt228Status(container),locked,kind,retry,review,openCandidates);return true;
    });
    const alive=()=>gxt228Targets.get(container)===task&&gxt228Opened(container,kind)&&gxt229VisibleRow(container);
    const run=async()=>{
      if(task.run)return;
      if(!gxt228Opened(container,kind)||!note.isConnected)return;
      if(document.hidden){note._gxt228Resume=run;return;}
      if(!gxt229VisibleRow(container))return;
      const cached=!item.gxt236Force&&gxt228Read(key);
      if(cached&&(cached.status!=='ready'||gxt236Valid(cached))){
        if(['ready','cleared'].includes(cached.status)&&apply(cached,null)===false){note.remove();return;}
        gxt228Report(note.isConnected?note:gxt228Status(container),{...cached,fromCache:true},kind,retry,review,openCandidates);
        task.observer?.disconnect();task.completed=true;task.run=Promise.resolve();return;
      }
      if(scanning||foreignLease()){gxt228Report(note,{status:'paused'},kind,retry);return;}
      if(!gxt229VisibleRow(container))return;
      task.running=true;gxt242Foreground++;gxt243BackgroundController?.abort();
      task.run=gxt228Turn.then(async()=>{
        if(!alive()){task.run=null;task.running=false;return;}
        let result=item.gxt236Force?null:gxt228Read(key);
        const verifyImage=async (src,row)=>{
          const img=document.createElement('img');img.referrerPolicy='no-referrer';
          const loaded=await loadDisplayedImage(img,src,'',null,[row?.url].filter(Boolean));
          if(loaded.ok&&alive()){task.images.set(src,img);while(task.images.size>12)task.images.delete(task.images.keys().next().value);return true;}
          return false;
        };
        if(result?.status==='ready'&&((kind!=='magnet'&&!await verifyImage(result.value,{url:result.url}))||(kind==='magnet'&&!gxt228StrictMagnet(result.value)))){gxt228Forget(key);result=null;}
        if(!result){
          note.textContent=(kind==='magnet'?'补磁力':kind==='full'?'补全片预览':'补图')+'：正在核对';
          try{result=await gxt228Lookup(item,kind,alive,source=>{if(alive())note.textContent=(kind==='magnet'?'补磁力':kind==='full'?'补全片预览':'补图')+'：正在查 '+gxt228Label(source);},gxt228Search,gxt228Resource,verifyImage);}
          catch{result={status:'fail',attempts:[]};}
          if(result.status!=='cancelled'){result=gxt228Save(key,result);gxt243SyncRows(key,result);}
        }
        if(!alive()||result.status==='cancelled'){task.run=null;task.running=false;note._gxt228Resume=run;if(note.isConnected&&gxt228Opened(container,kind))gxt228Report(note,{status:'paused'},kind,retry);return;}
        if(['ready','cleared'].includes(result.status)&&apply(result,task.images.get(result.value)||null)===false){note.remove();task.observer?.disconnect();return;}
        if(item.source==='1337x'&&gxt236Valid(result)&&!result.manualLocked){const selected=gxt245Best(item);if(gxt236Valid(selected)&&gxt245Compare(selected,result)>0)result={...result,...selected};}
        if(note.isConnected)gxt228Report(note,result,kind,retry,review,openCandidates);
        else if(container.isConnected)gxt228Report(gxt228Status(container),result,kind,retry,review,openCandidates);
        task.observer?.disconnect();task.completed=true;task.images.clear();
      }).catch(()=>{if(note.isConnected)gxt228Report(note,{status:'fail'},kind,retry);}).finally(()=>{task.running=false;gxt242Foreground=Math.max(0,gxt242Foreground-1);});
      gxt228Turn=task.run.catch(()=>{});
    };
    if(!key){gxt228Report(note,{status:'uncertain'},kind,null);return true;}
    note.textContent=(kind==='magnet'?'补磁力':kind==='full'?'补全片预览':'补图')+'：待查';
    const observe=container.closest?.('.gxt-unread-list-row,tr,.movie-list .item,.gxt-jp-card,.gxt-avsox-row')||container;
    const onVisible=()=>{if(!task.running)void run();};
    task.observer={disconnect:()=>observe._gxt229Observe?.delete(onVisible)};
    gxt229ObserveRow(container,onVisible);
    if(document.hidden)note._gxt228Resume=run;
    return true;
  }
  function gxt228NodeItem(node){
    const row=node?.closest?.('.gxt-unread-list-row,tr,.movie-list .item,.gxt-avsox-row,.gxt-jp-card'),registered=row&&typeof gxt243RowItems!=='undefined'&&gxt243RowItems.get(row);
    if(registered&&registered.url===node?.dataset.url)return {...registered};
    const id=node?.dataset.id,stored=id&&!id.startsWith('feed:')&&!id.startsWith('saved:')?loadState().items[id]:null;
    return {...(stored||{}),title:stored?.title||node?.dataset.title||'',code:stored?.code||node?.dataset.code||node?.closest?.('.gxt-avsox-row')?.dataset.code||'',url:stored?.url||node?.dataset.url||'',source:stored?.source||node?.dataset.source||sourceFromUrl(node?.dataset.url||''),region:stored?.region||node?.dataset.region};
  }
  function gxt228MagnetMissing(node,err=null){
    const item=gxt228NodeItem(node),parent=node?.parentElement;
    if(err){item.primaryError={code:err.code||'NETWORK',url:err.url||item.url};if(err.code==='PRIMARY_PENDING'&&item.source!=='avsox')item.recheckPrimary=true;}
    if(!parent||!item.title||!gxt228Order(item,'magnet').length)return false;
    if(item.source==='fc2db'||downloadAvailability(item)==='future')return false;
    return gxt228Schedule(parent,item,'magnet',result=>{
      if(!parent.isConnected)return false;
      let live=node.isConnected?node:parent.querySelector('a.gxt-115-control,button.gxt-magnet-button,button.gxt-magnet-state');if(!live)return false;
      if(result.status==='cleared'){
        const blank=document.createElement('button');blank.type='button';blank.disabled=true;blank.className='gxt-magnet-button gxt-115-unavailable is-off';blank.textContent='未选择';blank.dataset.gxt241Cleared='1';
        for(const k of ['url','source','title','region','code','id'])if(live.dataset[k])blank.dataset[k]=live.dataset[k];
        live.replaceWith(blank);parent.querySelector('[data-gxt229-origin]')?.remove();
        const row=blank.closest('.gxt-unread-list-row,tr,.movie-list .item,.gxt-avsox-row,.gxt-jp-card');gxt231MarkMagnetRow(row,false);if(row&&gxt242RowKeys.has(row))gxt242Badge(row,'待查');gxt243SyncRows(gxt228Key(item,'magnet'),result);return true;
      }
      if(!gxt228StrictMagnet(result.value))return false;
      Object.assign(live.dataset,{gxt229Supplement:'1',url:item.url||'',source:item.source||'',title:item.title||'',region:item.region||''});
      if(item.url&&result.source!==item.source){
        const prior=gxt228Origin(item.url,result.value);
        const {candidateResults,reviewCandidates,...provenance}=result;
        const rec=prior&&prior.at===result.at?prior:gxt228Save('origin:'+item.url,provenance);gxt228OriginMemo.set(item.url,rec);
      }
      paintMagnetNode(live,result.value);return true;
    });
  }
  function gxt228PreviewMissing(){return false;}
  function gxt228NativePreview(host,item,err=null){
    if(err)item={...item,primaryError:{code:err.code||'IMAGE',url:err.url||item.url}};
    return gxt229NativeMedia(host,item);
  }
  function gxt228Install(){
    const mediaStyle=document.createElement('style');mediaStyle.textContent='html:has(#gxt-root[style*="display: flex"]) #gxt233-back,#gxt233-back[hidden],#gxt-avsox-back{display:none!important}.gxt235-panel-back{flex:none!important;margin-right:6px!important}#gxt-221-viewer .gxt235-viewback{position:absolute;top:calc(8px + env(safe-area-inset-top));left:10px;z-index:2;background:#f1f5f9;color:#475569;border:0;border-radius:10px;min-height:44px;padding:0 14px;font:650 14px system-ui}.gxt235-sort-title{touch-action:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}.gxt233-dragging{background:#e4f8ef!important}[data-gxt231-magnet]{display:none!important}.gxt233-dragging{outline:2px solid #58d8a3!important;opacity:.85;user-select:none!important}.gxt229-controlled-media :is(.gxt-preview-gallery,[data-gxt-inline-preview],[data-gxt-sukebei-pics],.gxt-jp-cover-frame){display:none!important}.gxt-229-native [hidden]{display:none!important}.gxt-229-image{cursor:zoom-in}';document.documentElement.append(mediaStyle);
    window.addEventListener('click',e=>{
      const b=e.target?.closest?.('button');
      if(typeof b?._gxt228Action!=='function')return;
      e.preventDefault();e.stopImmediatePropagation();b._gxt228Action();
    },true);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)return;for(const note of document.querySelectorAll('[data-gxt228-note]'))if(typeof note._gxt228Resume==='function'){const resume=note._gxt228Resume;delete note._gxt228Resume;void resume();}});

  }

  function sourceChoice(scope){
    return scope==='jp'?japanScanChoice(loadState()):enScanChoice(loadState());
  }
  function hostMatchesChoice(url,scope){
    let host='';
    try{host=new URL(String(url||'').replaceAll('{keyword}','x'),location.href).hostname.toLowerCase();}catch{return false;}
    const choice=sourceChoice(scope);
    if(scope!=='jp'){
      if(choice==='bt4g')return /bt4g/i.test(host);
      if(choice==='btsow')return host.toLowerCase()==='btsow.garden';
      return /1337x/i.test(host);
    }
    if(choice==='javdb')return /(^|\.)javdb\.com$/i.test(host);
    if(choice==='avsox')return /avsox\./i.test(host);
    if(choice==='bt4g')return /bt4g/i.test(host);
    if(choice==='btsow')return host.toLowerCase()==='btsow.garden';
    if(choice==='custom')return true;
    return /nyaa\.si$/i.test(host);
  }
  function linksForChoice(links,scope){
    return (links||[]).filter(link=>hostMatchesChoice(link.url||link.template||'',scope));
  }
  function titleSearchWord(title){
    const text=String(title||'').normalize('NFKC');
    const fc2=text.match(/\bfc2[\s_-]*(?:ppv[\s_-]*)?(\d{5,12})\b/i);
    if(fc2)return 'FC2-PPV-'+fc2[1];
    const split=text.match(/\b([A-Za-z]{2,12})[\s._-](\d{2,6})\b/);
    if(split)return split[1]+'-'+split[2];
    const glued=text.match(/\b([A-Za-z]{2,12})(\d{3,6})\b/);
    if(glued)return glued[1]+'-'+glued[2];
    return text.replace(/\s+/g,' ').trim().slice(0,80);
  }
  function currentSourceUrlForTitle(scope,title){
    const keyword=titleSearchWord(title);
    if(!keyword)return '';
    const state=loadState();
    if(scope!=='jp'){
      const choice=enScanChoice(state);
      if(choice==='bt4g')return 'https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time';
      if(choice==='btsow')return btsowPageUrl(keyword,1);
      return 'https://1337x.to/sort-search/'+encodeURIComponent(keyword)+'/time/desc/1/';
    }
    return japanScanUrl(state,{region:'jp',catId:'jp_series',name:keyword,keyword});
  }
  function itemDetailUrl(url){
    const clean=validNavigationEntry(url);
    if(!clean)return '';
    try{
      const path=new URL(clean).pathname;
      if(/\/(?:torrent|view|v|movies|movie)\//i.test(path))return clean;
    }catch{}
    return '';
  }
  function detailButtonHtml(url){
    const href=itemDetailUrl(url);
    return href?`<button type="button" class="gxt-detail-btn" data-action="open-url" data-url="${esc(href)}">详情页</button>`:'';
  }
  function detailUrlForSource(scope,storedUrl,title){
    if(storedUrl&&hostMatchesChoice(storedUrl,scope))return storedUrl;
    return currentSourceUrlForTitle(scope,title)||storedUrl||'';
  }
  async function changeNavigationEntry(scope){
    if(!['en','jp','fc2','en2','jp2'].includes(scope))return;
    if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再修改入口');
    const previous=customNavigationEntry(loadState(),scope),defaultUrl=defaultManualEntry(scope);
    const supplemental=isSupplementalScope(scope);
    const value=await askFrosted({title:scopeLabel(scope)+(supplemental?' 补充入口':' 主入口'),value:previous||defaultUrl,placeholder:'完整 http/https 网址。留空恢复默认',ok:'保存'});
    if(value===null)return;
    const url=value.trim()?validNavigationEntry(value):'';
    if(value.trim()&&!url)return alert('请输入有效的完整 http/https 网址，不要包含账号密码。');
    requireWritable();const state=loadState();state.navigationEntries||={};
    const custom=url&&url!==validNavigationEntry(defaultUrl);
    if(custom)state.navigationEntries[scope]=url;else delete state.navigationEntries[scope];
    saveState(state);render();toast(supplemental?(custom?scopeLabel(scope)+'入口已保存（手动核对）':'已清除'+scopeLabel(scope)+'入口'):(custom?'主入口已保存（仅导航）':'已恢复默认主入口'));
  }
  // A supplementary bookmark deliberately records manual checks separately from
  // verified scan jobs. A mere page opening is never counted as a successful scan.
  function isSupplementalScope(scope){return scope==='en2'||scope==='jp2';}
  function normalizeSupplementalChecks(value){
    if(!Array.isArray(value))return [];
    const counts={en2:0,jp2:0},out=[];
    for(const x of value){
      if(!isRecord(x)||typeof x.id!=='string'||!validNavigationEntry(x.url)||!Number.isFinite(x.openedAt)||x.openedAt<=0)continue;
      if(x.scope!=null&&!isSupplementalScope(x.scope))continue;
      const scope=x.scope||'en2';
      if(counts[scope]>=30)continue;counts[scope]++;
      const checked=Number.isFinite(x.checkedAt)&&x.checkedAt>=x.openedAt;
      out.push({id:x.id,scope,url:validNavigationEntry(x.url),openedAt:x.openedAt,checkedAt:checked?x.checkedAt:0,result:checked&&['update','same','failed'].includes(x.result)?x.result:''});
    }
    return out;
  }
  function swapNavigationEntries(scope){
    if(!isSupplementalScope(scope))return;
    if(scanning||handoffBusy||foreignLease())return toast('请等待当前扫描结束');
    const state=loadState(),primary=scope==='jp2'?'jp':'en',secondaryUrl=customNavigationEntry(state,scope);
    if(!secondaryUrl)return toast('请先设置副入口');
    const primaryUrl=customNavigationEntry(state,primary)||defaultManualEntry(primary);
    if(!primaryUrl||!confirm('互换主、副导航入口？不会改变自动扫描来源、底库或已读状态。'))return;
    requireWritable();
    if(secondaryUrl===validNavigationEntry(defaultManualEntry(primary)))delete state.navigationEntries[primary];
    else state.navigationEntries[primary]=secondaryUrl;
    state.navigationEntries[scope]=primaryUrl;
    saveState(state);render();toast('主、副导航入口已互换');
  }
  function supplementalChecksFor(state,scope='en2'){
    if(!isSupplementalScope(scope))return [];
    const url=customNavigationEntry(state,scope);return url?(state.supplementalChecks||[]).filter(x=>(x.scope||'en2')===scope&&x.url===url):[];
  }
  const SUPPLEMENTAL_RESULTS={update:'人工确认有更新',same:'人工确认无更新',failed:'访问失败'};
  function openSupplementalEntry(scope='en2'){
    if(!isSupplementalScope(scope))return;
    if(scanning||handoffBusy||foreignLease())return toast('请等待当前扫描结束');
    const state=loadState(),url=customNavigationEntry(state,scope);
    if(!url){changeNavigationEntry(scope);return;}
    requireWritable();state.supplementalChecks=normalizeSupplementalChecks([{id:leaseToken(),scope,url,openedAt:Date.now(),checkedAt:0,result:''},...(state.supplementalChecks||[])]);saveState(state);
    view={type:'scans'};render();openUrl(url);
  }
  function recordSupplementalResult(id,result,scope='en2'){
    if(!isSupplementalScope(scope)||!has(SUPPLEMENTAL_RESULTS,result))return;
    if(scanning||handoffBusy||foreignLease())return toast('请等待当前扫描结束');
    const state=loadState(),latest=supplementalChecksFor(state,scope)[0];
    if(!latest||latest.id!==id)return toast('请先打开'+scopeLabel(scope)+'入口，再记录人工核对结果');
    latest.checkedAt=Date.now();latest.result=result;saveState(state);render();toast('人工核对结果已保存');
  }
  function supplementalCheckHtml(state,scope='en2'){
    if(!isSupplementalScope(scope))return '';
    const url=customNavigationEntry(state,scope),checks=supplementalChecksFor(state,scope),latest=checks[0],label=scopeLabel(scope),primary=scope==='jp2'?'jp':'en';
    return `<div class="gxt-link-row"><div class="gxt-name">${esc(label)} · 手动补充入口</div><div class="gxt-sub">${url?esc(new URL(url).hostname):'尚未设置网址'} · 独立记录，不计入自动扫描和 NEW</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="open-supplemental" data-scope="${scope}">${url?'打开'+esc(label):'设置入口'}</button>${url?`<button class="gxt-btn" data-action="edit-nav-entry" data-scope="${scope}">修改入口</button>`:''}</div>${scope==='jp2'?`<div class="gxt-sub">主入口（仅导航） · ${esc(new URL(manualNavigationEntry(state,primary)).hostname)}</div><div class="gxt-btn-row"><button class="gxt-btn" data-action="open-nav-entry" data-scope="${primary}">打开主入口</button><button class="gxt-btn" data-action="edit-nav-entry" data-scope="${primary}">修改主入口</button>${url?`<button class="gxt-btn" data-action="swap-nav-entries" data-scope="${scope}">主副入口互换</button>`:''}</div>`:''}${latest?`<div class="gxt-sub">最近打开：${esc(fmtTime(latest.openedAt))}</div><div class="gxt-sub">${latest.result?esc(fmtTime(latest.checkedAt))+' · '+esc(SUPPLEMENTAL_RESULTS[latest.result]):'尚未记录人工核对结果'}</div><div class="gxt-btn-row">${Object.entries(SUPPLEMENTAL_RESULTS).map(([key,label])=>`<button class="gxt-btn" data-action="supplemental-result" data-scope="${scope}" data-id="${esc(latest.id)}" data-result="${key}">${esc(label)}</button>`).join('')}</div>`:''}${checks.length>1?`<div class="gxt-sub">此前人工记录</div>${checks.slice(1,6).map(x=>`<div class="gxt-sub">${esc(fmtTime(x.checkedAt||x.openedAt))} · ${esc(SUPPLEMENTAL_RESULTS[x.result]||'未核对')}</div>`).join('')}`:''}</div>`;
  }
  const COLLECTION_STATUS={pending:'待整理',saved:'已保存',broken:'链接失效'};
  function emptyCollection(){return {version:1,items:{},prefs:{},recent:[],referenceLinks:{en:[],jp:[]},searchSites:{}};}
  function collectionText(value,max){return typeof value==='string'?value.trim().slice(0,max):'';}
  function validLocalCover(value){return typeof value==='string'&&value.length<=COVER_LIMIT&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/=]+$/.test(value)?value:'';}
  function normalizeCollection(raw){
    const out=emptyCollection();if(!isRecord(raw))return out;
    let coverSize=0;
    for(const [id,x] of Object.entries(record(raw.items))){
      if(!isRecord(x)||!collectionText(x.title,500)||id.length>180)continue;
      let cover=validLocalCover(x.cover);if(coverSize+cover.length>COLLECTION_COVER_LIMIT)cover='';coverSize+=cover.length;
      const keys=Array.isArray(x.keys)?[...new Set(x.keys.filter(k=>typeof k==='string'&&k.length<=500))].slice(0,200):[];
      out.items[id]={id,title:collectionText(x.title,500),url:validNavigationEntry(x.url),date:collectionText(x.date,100),location:collectionText(x.location,1000),note:collectionText(x.note,3000),keys,sourceId:collectionText(x.sourceId,300),cover,status:has(COLLECTION_STATUS,x.status)?x.status:'pending',addedAt:Number(x.addedAt)||0,updatedAt:Number(x.updatedAt)||0};
    }
    for(const [k,v] of Object.entries(record(raw.prefs)))if(['all','saved','new','sites'].includes(v)&&k.length<=500)out.prefs[k]=v;
    for(const scope of ['en','jp'])if(Array.isArray(raw.referenceLinks?.[scope]))out.referenceLinks[scope]=raw.referenceLinks[scope].filter(x=>isRecord(x)&&collectionText(x.name,35)&&validReferenceTemplate(x.url)).slice(0,6).map(x=>({name:collectionText(x.name,35),url:validReferenceTemplate(x.url)}));
    for(const scope of ["en","jp"])if(Array.isArray(raw.searchSites?.[scope]))out.searchSites[scope]=normalizeSearchSites(raw.searchSites[scope]);
    if(Array.isArray(raw.recent))out.recent=raw.recent.filter(x=>isRecord(x)&&['scan','saved'].includes(x.kind)&&typeof x.id==='string'&&x.id.length<=300).slice(0,60).map(x=>({kind:x.kind,id:x.id,key:collectionText(x.key,500),at:Number(x.at)||0}));
    return out;
  }
  let collectionTurn=null;
  function loadCollection(){
    if(collectionTurn)return collectionTurn;
    collectionTurn=normalizeCollection(GM_getValue(COLLECTION_KEY,null));
    queueMicrotask(()=>{collectionTurn=null;});
    return collectionTurn;
  }
  function saveCollection(archive){
    const total=Object.values(archive.items).reduce((n,x)=>n+(x.cover?.length||0),0);
    if(total>COLLECTION_COVER_LIMIT)throw new Error('本地封面容量已达到上限，请移除部分封面。');
    const saved=normalizeCollection(archive);
    GM_setValue(COLLECTION_KEY,saved);
    collectionTurn=saved;
    queueMicrotask(()=>{collectionTurn=null;});
  }
  function collectionForKey(archive,key){return Object.values(archive.items).filter(x=>!key||x.keys.includes(key)).sort((a,b)=>b.updatedAt-a.updatedAt||b.addedAt-a.addedAt);}
  function findCollection(archive,item,except=''){
    const url=validNavigationEntry(item.url),source=collectionText(item.sourceId||item.fullId,300);
    return Object.values(archive.items).find(x=>x.id!==except&&(source&&x.sourceId===source||url&&x.url===url));
  }
  function setCollectionTab(key,tab){
    if(!['all','saved','new','sites'].includes(tab)||!entryByKey(loadState(),key))return;
    const archive=loadCollection();if(archive.prefs[key]!==tab){archive.prefs[key]=tab;saveCollection(archive);}if(view&&view.type==='detail'){view.siteTab=tab;view.listPage=0;delete view.gxt241ReadVisit;forceScrollTop=true;}render();
  }
  function saveScannedCollection(key,id){
    const state=loadState(),it=state.items[id];if(!it||!entryByKey(state,key)||!(state.keywordItems[key]||[]).includes(id))return;
    const archive=loadCollection(),existing=findCollection(archive,it),now=Date.now();
    if(existing){if(!existing.keys.includes(key)){existing.keys.push(key);existing.updatedAt=now;saveCollection(archive);}toast('已收藏，可在我的收藏查看');}
    else{const cid=leaseToken();archive.items[cid]={id:cid,title:collectionText(it.title,500)||'未命名资料',url:validNavigationEntry(it.url),date:collectionText(it.date,100),location:'',note:'',keys:[key],sourceId:id,cover:'',status:'pending',addedAt:now,updatedAt:now};saveCollection(archive);toast('已加入我的收藏');}
    render();
  }
  function collectionName(state,key){return entryByKey(state,key)?.name||key.split('::').slice(1).join('::')||key;}
  function savedPreviewHtml(x,state){
    if(x.cover)return `<div class="gxt-unread-preview"><img alt="预览图" src="${esc(x.cover)}"></div>`;
    const scan=x.sourceId&&state.items[x.sourceId];
    const direct=scan&&directPreviewHtml(scan);
    if(direct)return direct;
    return '';
  }
  function collectionCardHtml(x,state,key,detail=false){
    const names=x.keys.map(k=>collectionName(state,k));
    const scan=x.sourceId&&state.items[x.sourceId];
    const readState=scan?.seen?'read':scan?.isNew?'new':'normal';
    const titleOpen=detail?'style="cursor:default"':`role="button" tabindex="0" data-action="record-open" data-kind="saved" data-id="${esc(x.id)}" data-key="${esc(key||'')}"`;
    const select=!detail&&collectionBatch?`<button type="button" data-action="collection-select" data-id="${esc(x.id)}" data-active="${collectionSelected.has(x.id)?1:0}">${collectionSelected.has(x.id)?'✓ 已选':'选择'}</button>`:'';
    const extra=detail
      ?`${x.url?`<button type="button" data-action="open-url" data-url="${esc(x.url)}">打开资料 ↗</button>`:''}<button type="button" data-action="collection-edit" data-id="${esc(x.id)}" data-key="${esc(key||'')}">编辑 / 换封面</button><button type="button" data-action="collection-delete" data-id="${esc(x.id)}" data-key="${esc(key||'')}">删除收藏</button>`
      :`${select}<button type="button" data-action="record-open" data-kind="saved" data-id="${esc(x.id)}" data-key="${esc(key||'')}">单条查看 ›</button>`;
    const scope=(x.keys||[]).some(k=>String(k).startsWith('jp'))?'jp':'en';
    const links=sharedReferenceLinks(state,loadCollection(),{scope,keys:x.keys||[]});
    const magnet=scan?validMagnetUri(scan.magnet):'';
    const pageUrl=sourceFromUrl(x.url);
    const availability=scan?downloadAvailability(scan):'';
    const cloud=seedSlotHtml(magnet,{key:scan?.fullId||('saved:'+x.id),region:scope,title:x.title,url:scan?.url||x.url||'',source:scan?.source||pageUrl||'',missing:availability==='missing',skip:availability==='future'||availability==='info'});
    const magnetBtn=magnet?`<button type="button" data-action="copy" data-text="${esc(magnet)}">复制磁力</button>`:scan?`<button type="button" data-action="get-magnet" data-id="${esc(scan.fullId)}">复制磁力</button>`:pageUrl?`<button type="button" data-action="feed-copy-magnet" data-url="${esc(x.url)}" data-source="${esc(pageUrl)}">复制磁力</button>`:`<button type="button" data-action="feed-unavailable">复制磁力</button>`;
    const saveBtn=scan?`<button type="button" data-action="unread-save" data-id="${esc(scan.fullId)}">★ 已收藏</button>`:`<button type="button" data-action="collection-delete" data-id="${esc(x.id)}" data-key="${esc(key||'')}">★ 已收藏</button>`;
    const readBtn=scan?`<button type="button" data-action="seen-item" data-id="${esc(scan.fullId)}" data-seen="${scan.seen?1:0}">${scan.seen?'✓ 已读':'标为已读'}</button>`:`<button type="button" data-action="feed-unavailable">标为已读</button>`;
    const bands=buttonBandsHtml({
      detail:detailButtonHtml(scan?.url||x.url||''),
      save:saveBtn,
      read:readBtn,
      searches:searchButtonList(links,x.title),
      follow:followButtonsHtml(x.title,state),
      preview:`${detail&&x.location?`<div class="gxt-sub" style="overflow-wrap:anywhere;margin:8px 14px 0">位置：${esc(x.location)}</div>`:''}${detail&&x.note?`<div class="gxt-sub" style="white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 14px 0">${esc(x.note)}</div>`:''}`,
      cloud,
      source:scan?.source||pageUrl||'',scope,
      settings:'',
      local:'',
      extra,
    });
    const openKey='c:'+x.id;
    const opened=!!detail||titleOpenIds.has(openKey);
    return `<article class="gxt-unread-list-row${opened?' gxt-row-open':''}" data-open-key="${esc(openKey)}" data-read-state="${readState}" data-gxt241-read-id="${esc(scan?.fullId||x.sourceId||'')}" data-gxt241-read-url="${esc(scan?.url||x.url||'')}" data-manage-collection="${esc(x.id)}" data-manage-key="${esc(key||'')}">
      <div class="gxt-item-title" ${titleOpen}>${esc(x.title)}</div>
      <div class="gxt-item-meta"><span class="gxt-pill">${esc(COLLECTION_STATUS[x.status]||'待整理')}</span>${scan?.seen?'<span class="gxt-pill">✓ 已读</span>':scan?.isNew?'<span class="gxt-new">NEW</span>':''}${x.date?`<span class="gxt-pill">${esc(x.date)}</span>`:''}${names.length?`<span class="gxt-pill">${esc(names.join(' · '))}</span>`:''}</div>
      ${bands}
    </article>`;
  }
  function collectionFiltered(state,archive,key='',cat=''){
    const q=collectionQuery.normalize('NFKC').trim().toLowerCase();
    const list=collectionForKey(archive,key).filter(x=>(!cat||x.keys.some(k=>k.startsWith(cat+'::')))&&(collectionStatus==='all'||x.status===collectionStatus)&&(!q||[x.title,x.date,x.note,x.location,...x.keys.map(k=>collectionName(state,k))].some(v=>String(v||'').normalize('NFKC').toLowerCase().includes(q))));
    list.sort(byNewest);
    return list;
  }
  function collectionGroups(state,archive,cat){
    const groups=new Map();
    for(const x of Object.values(archive.items))for(const k of x.keys)if(k.startsWith(cat+'::')){
      const cur=groups.get(k)||{count:0,time:0};
      cur.count++;cur.time=Math.max(cur.time,itemTime(x));groups.set(k,cur);
    }
    return [...groups].sort((a,b)=>b[1].time-a[1].time||String(a[0]).localeCompare(String(b[0]),'zh-CN')).map(([k,v])=>({key:k,name:collectionName(state,k),count:v.count}));
  }
  function collectionListHtml(state,archive,key,cat=''){
    const list0=collectionFiltered(state,archive,key,cat);
    const watched=key&&entryByKey(state,key);
    const mode=watched?.region==='jp'?jpCutMode(state):'all';
    const list=mode==='all'?list0:list0.filter(x=>itemCut(x.title,watched)===mode);
    return `<div class="gxt-btn-row"><button class="gxt-btn green" data-action="collection-edit" data-key="${esc(key||'')}">＋ 手动入库</button><button class="gxt-btn ${collectionBatch?'blue':''}" data-action="collection-batch">${collectionBatch?'退出批量':'批量管理'}</button></div><div class="gxt-search"><input id="gxt-collection-search" type="search" placeholder="搜索标题、名称、备注" value="${esc(collectionQuery)}"></div><div class="gxt-btn-row">${[['all','全部'],...Object.entries(COLLECTION_STATUS)].map(([v,t])=>`<button class="gxt-btn ${collectionStatus===v?'blue':''}" data-action="collection-filter" data-status="${v}">${t}</button>`).join('')}</div>${collectionBatch?`<div class="gxt-btn-row"><button class="gxt-btn" data-action="collection-select-all">选择当前结果</button><button class="gxt-btn" data-action="collection-batch-link">批量归类</button><button class="gxt-btn" data-action="collection-batch-status">批量改状态 (${collectionSelected.size})</button><button class="gxt-btn red" data-action="collection-batch-delete">批量删除 (${collectionSelected.size})</button></div>`:''}<div id="gxt-collection-results">${collectionResultsHtml(state,list,key)}</div>`;
  }
  function collectionResultsHtml(state,list,key){
    const unique=keepHighestResolution(list);
    const info=librarySlice(unique,collectionPage);collectionPage=info.page;
    const pager=libraryPagerHtml(info,'collection-page');
    const cards=info.rows.map(x=>collectionCardHtml(x,state,key)).join('')||'<div class="gxt-empty">暂无匹配的收藏资料</div>';
    return pager+cards+(info.rows.length?pager:'');
  }
  function resetCollectionFilters(){collectionQuery='';collectionStatus='all';collectionBatch=false;collectionSelected.clear();}
  function collectionHomeHtml(state,archive){
    const rows=CATS.map(c=>{const groups=collectionGroups(state,archive,c.id),count=Object.values(archive.items).filter(x=>x.keys.some(k=>k.startsWith(c.id+'::'))).length;return `<button class="gxt-stat-card" data-action="collection-category" data-cat="${esc(c.id)}"><span class="big">${esc(c.label)}</span><span class="small">${groups.length} 项 · 收藏 ${count} 条</span></button>`;}).join('');
    return '<div class="gxt-stats-grid">'+rows+'</div><div class="gxt-section">全部收藏</div>'+collectionListHtml(state,archive,'');
  }
  function recordOpen(kind,id,key){
    const state=loadState(),archive=loadCollection();
    if(kind==='scan'?!has(state.items,id):!has(archive.items,id))return toast('该资料已不存在');
    if(kind==='scan'&&!recordKeys(state,id).includes(key))key=recordKeys(state,id)[0]||'';
    archive.recent=[{kind,id,key,at:Date.now()},...archive.recent.filter(x=>x.kind!==kind||x.id!==id)].slice(0,60);
    try{saveCollection(archive);}catch(err){console.warn('[gxt] recent history',err);}
    const single=kind==='scan'&&view.type==='unread';
    const groupSize=single?(view.unreadVisit?.rows.find(g=>g.ids.includes(id))?.ids.length||groupedUnreadRecords(state).find(g=>g.ids.includes(id))?.ids.length||1):1;
    const readId=kind==='scan'?id:archive.items[id]?.sourceId;
    if(readId){
      try{const result=markOpenedRead(readId);if(result==='queued')reportReadResult(result,true);}catch(err){console.warn('[gxt] auto-read',err);toast('已打开详情，已读未保存：'+err.message);}
    }
    view={type:single?'unread-record':'record',kind,id,key,parent:view,groupSize};
    if(single)try{
      history.pushState({...history.state,gxtSingleUnread:{id,key,groupSize,...unreadReturnPosition(view.parent,state)}},'',location.href);
    }catch{}
    render();
  }
  // Reuse the already existing list, carrying only a tab-local return marker.
  const LIST_RETURN_KEY=STORE_KEY+'_list_return_tab_v1';
  const WATCH_LIST_RETURN_KEY=STORE_KEY+'_watch_list_return_v1';
  function rememberWatchList(){
    if(view.type!=='cat'||!view.catId)return;
    const marker={catId:view.catId,page:Number(catPage)||0,query:catQuery||'',scroll:Math.max(0,Number(bodyEl?.scrollTop)||0),at:Date.now()};
    try{GM_setValue(WATCH_LIST_RETURN_KEY,marker);}catch{}
    try{sessionStorage.setItem(WATCH_LIST_RETURN_KEY,JSON.stringify(marker));}catch{}
  }
  function readWatchListReturn(){
    let x=null;
    try{x=GM_getValue(WATCH_LIST_RETURN_KEY,null);}catch{}
    if(!isRecord(x)){try{x=JSON.parse(sessionStorage.getItem(WATCH_LIST_RETURN_KEY)||'null');}catch{x=null;}}
    if(!isRecord(x)||!categoryOf(x.catId)||Date.now()-Number(x.at)>1800000)return null;
    return x;
  }
  function openNavPanel(){
    watchQuery='';
    view={type:'home'};
    renderedViewKey='';
    const plain=document.getElementById('gxt-avsox-plain');
    if(plain)plain.style.display='none';
    ensureUI();
    root.style.zIndex='2147483647';
    root.style.display='flex';gxt230ArmBack();
    if(topEl)topEl.innerHTML='<div class="gxt-title">关注更新库</div>';
    if(bodyEl)bodyEl.innerHTML='<div class="gxt-note">正在打开主页…</div>';
    setTimeout(()=>{try{render();}catch(err){if(bodyEl)bodyEl.innerHTML='<div class="gxt-note">'+esc(String(err&&err.message||err))+'</div>';}},0);
  }
  function listReturnTarget(){
    try{
      const x=JSON.parse(sessionStorage.getItem(LIST_RETURN_KEY)||'null');
      if(!x||Date.now()-Number(x.at)>1800000)return null;
      const u=new URL(location.href),v=new URL(x.target);u.hash='';v.hash='';
      return u.href===v.href?x:null;
    }catch{return null;}
  }
  function restoreListReturn(){
    const marker=history.state?.gxtUnreadReturn;if(!marker||marker.type!=='unread')return false;
    try{const next={...history.state};delete next.gxtUnreadReturn;delete next.gxtSingleUnread;history.replaceState(next,'',location.href);}catch{}
    view=unreadViewFromMarker(marker);renderedViewKey='';
    resetUnreadScroll();scrollPositions.set(unreadScrollKey(view.unreadPage),unreadRestoreScroll(marker,view));openPanel();return true;
  }
  function openExistingWatchList(id){
    const state=loadState(),item=state.items[id];
    if(!item||item.source!=='1337x')return toast('原列表不可用，请点击标题查看本地详情');
    const entries=recordKeys(state,id).map(key=>entryByKey(state,key)).filter(e=>e?.region==='en');
    const entry=entries.find(e=>e.catId===item.catId&&e.name===item.keyword)||entries[0];
    if(!entry)return toast('找不到所属关注，请点击标题查看本地详情');
    const url=validNavigationEntry(watchNavigationUrl(state,entry));
    if(!url)return toast('列表入口无效，请点击标题查看本地详情');
    if(scanning)return toast('请先停止或完成当前扫描');
    // Opening this entry is the user's explicit acknowledgement of the whole group.
    const result=markOpenedRead(id);
    if(result==='queued')flushPendingReads();
    if(pendingReads.has(id)&&pendingReads.get(id).desired===true){toast('已读正在等待同步，保存后再打开原列表');return;}
    const position=unreadReturnPosition(view.type==='unread-record'?view.parent:view,state);
    const unreadScroll=view.type==='unread-record'?scrollPositions.get(unreadScrollKey(position.page)):bodyEl?.scrollTop;
    const marker={type:'unread',...position,scroll:Math.max(0,Number(unreadScroll)||0),at:Date.now(),target:url,id};
    try{history.replaceState({...history.state,gxtUnreadReturn:marker},'',location.href);}catch{}
    try{sessionStorage.setItem(LIST_RETURN_KEY,JSON.stringify(marker));}catch{}
    const current=new URL(location.href),target=new URL(url);current.hash='';target.hash='';
    if(current.href===target.href){try{history.pushState({},'',location.href);}catch{}closePanel();refreshNativeRows();return;}
    location.assign(url);
  }
  function recordBack(){gxt235PanelBack();}
  function restoreSingleUnread(){
    const marker=history.state?.gxtSingleUnread;
    if(marker&&typeof marker.id==='string'&&loadState().items[marker.id]){
      if(view.type==='unread-record'&&view.id===marker.id)return true;
      view={type:'unread-record',kind:'scan',id:marker.id,key:marker.key||'',groupSize:Math.max(1,Number(marker.groupSize)||1),parent:unreadViewFromMarker(marker)};
      openPanel();return true;
    }
    if(view.type==='unread-record'){view=view.parent||{type:'unread'};render();return true;}
    return false;
  }
  function recordStatus(id,status){if(!has(COLLECTION_STATUS,status))return;const a=loadCollection();if(!has(a.items,id))return;a.items[id].status=status;a.items[id].updatedAt=Date.now();saveCollection(a);render();}
  function recordKeys(state,id){return state.watchlist.map(keyOf).filter(k=>(state.keywordItems[k]||[]).includes(id));}
  function collectionBulk(action){
    const a=loadCollection(),ids=[...collectionSelected].filter(id=>has(a.items,id));if(!ids.length)return toast('请先选择收藏');
    if(action==='collection-batch-delete'){if(!confirm('删除所选 '+ids.length+' 条收藏？不会删除扫描库或实际文件。'))return;for(const id of ids)delete a.items[id];saveCollection(a);collectionSelected.clear();collectionBatch=false;render();return;}
    void (async()=>{
      const choice=await askFrosted({title:'选择状态',choices:[{id:'1',label:'待整理'},{id:'2',label:'已保存'},{id:'3',label:'链接失效'}]});
      const status={1:'pending',2:'saved',3:'broken'}[choice];
      if(!status)return;
      const fresh=loadCollection();
      for(const id of ids)if(has(fresh.items,id)){fresh.items[id].status=status;fresh.items[id].updatedAt=Date.now();}
      saveCollection(fresh);collectionSelected.clear();collectionBatch=false;render();
    })();
  }
  function collectionEditHtml(state,x,key){
    const selected=new Set(x?.keys||[key].filter(Boolean));
    const field=(name,label,value,type='text')=>`<label class="gxt-collect-field">${label}<input id="gxt-collect-${name}" type="${type}" value="${esc(value||'')}" maxlength="${name==='url'?2048:name==='title'?500:1000}"></label>`;
    return `<div class="gxt-link-row">${field('title','标题（必填）',x?.title)}${field('url','资料网页链接（可选）',x?.url,'url')}${field('date','日期（可选）',x?.date)}${field('location','本地或网盘文件位置（可选）',x?.location)}<label class="gxt-collect-field">备注<textarea id="gxt-collect-note" rows="3" maxlength="3000">${esc(x?.note||'')}</textarea></label><label class="gxt-collect-field">本地非露骨封面（可选）<input type="file" id="gxt-collect-cover" accept="image/jpeg,image/png,image/webp"></label>${x?.cover?'<label class="gxt-sub"><input id="gxt-collect-remove-cover" type="checkbox"> 删除原有封面</label>':''}<details style="margin-top:12px" ${selected.size?'':'open'}><summary>关联关注（已选 ${selected.size} 项，可多选）</summary><div style="max-height:220px;overflow:auto;margin-top:8px">${state.watchlist.map(e=>`<label style="display:block;padding:5px 0"><input type="checkbox" name="gxt-collect-key" value="${esc(keyOf(e))}" ${selected.has(keyOf(e))?'checked':''}> ${esc(e.name)}</label>`).join('')}</div></details><div class="gxt-sub" style="margin-top:10px">封面在本机压缩保存；不上传，也不改变自动扫描底库。</div><div class="gxt-btn-row"><button class="gxt-btn blue" data-action="collection-save">保存到收藏</button></div></div>`;
  }
  async function localCoverFromFile(file){
    if(!file)return '';if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12000000)throw new Error('请选择不超过 12MB 的 JPG / PNG / WebP 资料封面');
    const url=URL.createObjectURL(file);
    try{
      const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('图片无法读取'));i.src=url;});
      if(!img.width||!img.height||img.width*img.height>60000000)throw new Error('封面尺寸过大');
      let scale=Math.min(1,1600/Math.max(img.width,img.height));const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)throw new Error('浏览器无法处理图片');
      for(let n=0;n<6;n++){canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',0.8);if(validLocalCover(data))return data;scale*=0.72;}
      throw new Error('封面压缩后仍过大，请选择较小图片');
    }finally{URL.revokeObjectURL(url);}
  }
  async function submitCollectionForm(){
    if(collectionBusy||view.type!=='collection-edit')return;
    const edit=view,rootView=root;
    const get=n=>rootView.querySelector('#gxt-collect-'+n)?.value||'',title=collectionText(get('title'),500),rawUrl=get('url').trim(),url=validNavigationEntry(rawUrl);
    if(!title)return toast('请输入标题');if(rawUrl&&!url)return toast('请输入有效的 http/https 网页地址');
    const keys=[...rootView.querySelectorAll('[name="gxt-collect-key"]:checked')].map(x=>x.value),date=collectionText(get('date'),100),location=collectionText(get('location'),1000),note=collectionText(get('note'),3000),file=rootView.querySelector('#gxt-collect-cover')?.files?.[0],remove=!!rootView.querySelector('#gxt-collect-remove-cover')?.checked;
    if(!keys.length)return toast('请选择至少一个关注项');
    collectionBusy=true;const button=rootView.querySelector('[data-action="collection-save"]');if(button){button.disabled=true;button.textContent='正在保存…';}
    try{
      const cover=file?await localCoverFromFile(file):null;if(view!==edit)return;
      const liveState=loadState(),archive=loadCollection(),existing=edit.id?archive.items[edit.id]:null;if(edit.id&&!existing)throw new Error('原收藏已不存在');
      const duplicate=findCollection(archive,{url,sourceId:existing?.sourceId},existing?.id||''),now=Date.now();
      if(duplicate){if(existing)throw new Error('已有相同资料链接，请修改链接或保留原记录');if(!confirm('已收藏相同网页，是否将它关联到所选关注？'))return;duplicate.keys=[...new Set([...duplicate.keys,...keys])];duplicate.updatedAt=now;}
      else{const id=existing?.id||leaseToken();archive.items[id]={id,title,url,date,location,note,keys:existing?[...new Set([...keys,...existing.keys.filter(k=>!entryByKey(liveState,k))])]:keys,sourceId:existing?.sourceId||'',cover:cover??(remove?'':existing?.cover||''),status:existing?.status||(has(COLLECTION_STATUS,edit.draft?.status)?edit.draft.status:'pending'),addedAt:existing?.addedAt||now,updatedAt:now};}
      if(edit.key)archive.prefs[edit.key]='saved';saveCollection(archive);if(edit.native){view={type:'collection'};closePanel();refreshNativeToolbar();refreshNativeRows();}else{view=edit.parent|| (edit.key?{type:'detail',key:edit.key}:{type:'collection'});render();}toast('已保存到我的收藏');
    }catch(err){alert('保存失败：'+err.message);}finally{collectionBusy=false;if(button?.isConnected){button.disabled=false;button.textContent='保存到收藏';}}
  }
  function deleteCollection(id,key){
    const archive=loadCollection(),x=archive.items[id];if(!x||!confirm('删除此收藏记录？原自动扫描资料和实际文件均不删除。'))return;
    if(key&&x.keys.length>1){x.keys=x.keys.filter(k=>k!==key);}else delete archive.items[id];saveCollection(archive);if(view.type==='record')view=view.parent||{type:'collection'};render();toast('收藏已移除');
  }
  function pendingCount(job){return job?Math.max(0,job.keys.length-job.cursor):0;}
  function failureKeys(state,scope){return scopeEntries(state,scope).map(keyOf).filter(k=>state.scanInfo[k]?.status==='failed');}
  function selectedCoverageSource(state,e){
    let source=entrySourceId(state,e);
    if(source==='custom')source=listEntryKind(japanScanUrl(state,e))||state.scanInfo[keyOf(e)]?.source;
    return source==='1337'?'1337x':source;
  }
  function entryCoverageGap(state,e){
    const key=keyOf(e),source=selectedCoverageSource(state,e);
    const snap=state.jpScanSnapshots?.[key+'::'+source],info=state.scanInfo[key];
    return !!(snap?.gap||Array.isArray(snap?.gapIds)&&snap.gapIds.length||
      info?.coverage?.gap&&(!info.source||!source||info.source===source));
  }
  function coverageKeys(state,scope){return scopeEntries(state,scope).filter(e=>entryCoverageGap(state,e)).map(keyOf);}
  function scanInfoHtml(state,e){
    const k=keyOf(e),info=state.scanInfo[k];
    if(!info)return '<div class="gxt-scan-info">尚无成功扫描时间</div>';
    if(info.status==='failed')return `<div class="gxt-scan-info failed">⚠ 扫描失败：${esc(info.error||'请求失败')} · 上次成功 ${esc(fmtTime(info.lastSuccess))}</div>`;
    const origin=info.source==='fc2db'?' · FC2DB':info.source==='sukebei'?' · Sukebei备用':'';
    return `<div class="gxt-scan-info">上次完整扫描：${esc(fmtTime(info.lastSuccess))}${origin}</div>${info.coverage?`<div class="gxt-scan-info ${info.coverage.gap?'failed':''}">本次 ${Number(info.coverage.pages)||0} 页 · ${Number(info.coverage.rows)||0} 条${info.coverage.gap?' · ⚠ 本次待补查':''}${info.coverage.queryChanged?' · 搜索条件变更':''}${info.diagnostics?' · NEW '+(Number(info.diagnostics.fresh)||0)+' · 待确认 '+(Number(info.diagnostics.review)||0):''}</div>${info.coverage.gap?`<div class="gxt-scan-info failed">${esc(info.coverage.reason||'历史结果未接上')}</div>`:''}`:''}${info.fallbackReason?`<div class="gxt-scan-info failed">主站未成功：${esc(info.fallbackReason)}</div>`:''}`;
  }
  function isEnSite() { return /(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(location.hostname); }
  function isJpSite() { return /(^|\.)javdb\.com$/i.test(location.hostname); }
  function isFc2dbSite(){return /(^|\.)fc2db\.com$/i.test(location.hostname);}
  function isSukebeiSite() { return location.hostname.toLowerCase()==='sukebei.nyaa.si'; }
  function isAvsoxSite(){return /(^|\.)avsox\.(?:shop|click)$/i.test(location.hostname);}
  function isBt4gSite(){return /(^|\.)bt4g(?:prx)?\.(?:com|org)$/i.test(location.hostname);}
  function isBtsowSite(){return /(^|\.)btsow\./i.test(location.hostname);}
  function rowScope(page,title){
    if(page?.source==='1337x')return 'en';
    if(page?.source==='bt4g'||page?.source==='btsow')return /[\u3040-\u30ff\u4e00-\u9fff]/.test(title||'')||/\b(?:fc2|heyzo|1pondo|caribbean|carib|jukujo|tokyo[\s-]?hot)\b/i.test(title||'')?'jp':'en';
    return 'jp';
  }
  function fileSearchResults(){
    const out=[],used=new Set();
    for(const link of document.querySelectorAll('a:is([href],[data-gxt-href])')){
      if(link.closest('#gxt-root,[data-gxt-row-tools],header,nav,footer'))continue;
      const href=gxt231TitleHref(link);
      if(!href||href.startsWith('#')||/^magnet:/i.test(href)||/^(?:javascript|mailto):/i.test(href))continue;
      const title=(link.textContent||'').replace(/\s+/g,' ').trim();
      if(title.length<8||title.length>300)continue;
      let node=link;
      for(let depth=0;depth<5&&node.parentElement&&node.parentElement!==document.body;depth++){
        node=node.parentElement;
        if(used.has(node)||node.closest('#gxt-root,[data-gxt-row-tools]'))continue;
        const magnetCount=node.querySelectorAll('a[href^="magnet:"],a[href*="magnet:?"]').length;
        const sized=/\b\d+(?:\.\d+)?\s*(?:GB|MB|GiB|MiB|KB)\b/i.test(node.textContent||'');
        if(!magnetCount&&!sized)continue;
        if(magnetCount>2)continue;
        const titles=[...node.querySelectorAll('a:is([href],[data-gxt-href])')].filter(a=>{
          const text=(a.textContent||'').replace(/\s+/g,' ').trim();
          return text.length>=8&&!/^magnet:/i.test(gxt231TitleHref(a));
        });
        if(titles.length>3||titles[0]!==link)continue;
        let u;try{u=new URL(href,location.href);}catch{break;}
        if(!['http:','https:'].includes(u.protocol))break;
        used.add(node);
        out.push({card:node,url:u.href,title,titleEl:link});
        break;
      }
      if(out.length>=80)break;
    }
    return out;
  }
  function newestListUrl(href){
    try{
      const u=new URL(href);
      if(!['http:','https:'].includes(u.protocol))return '';
      const host=u.hostname.toLowerCase().replace(/^www\./,'');
      const path=u.pathname.replace(/\/+$/,'')||'/';
      const hash=u.hash||'';
      if(/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(host)){
        let m=u.pathname.match(/^\/search\/(.+)\/(\d+)\/?$/);
        if(m)return `${u.origin}/sort-search/${m[1]}/time/desc/${m[2]}/${hash}`;
        m=u.pathname.match(/^\/sort-search\/(.+)\/([^/]+)\/([^/]+)\/(\d+)\/?$/);
        if(m&&!(m[2]==='time'&&m[3]==='desc'))return `${u.origin}/sort-search/${m[1]}/time/desc/${m[4]}/${hash}`;
        return '';
      }
      if(host==='sukebei.nyaa.si'){
        if(path!=='/'||!(u.searchParams.get('q')||'').trim())return '';
        if((u.searchParams.get('s')||'')==='id'&&(u.searchParams.get('o')||'').toLowerCase()==='desc')return '';
        u.searchParams.set('s','id');
        u.searchParams.set('o','desc');
        return u.href;
      }
      if(/(^|\.)javdb\.com$/i.test(host)){
        if(path!=='/search'||!(u.searchParams.get('q')||'').trim())return '';
        let changed=false;
        if(u.searchParams.get('sb')!=='1'){u.searchParams.set('sb','1');changed=true;}
        if(!u.searchParams.has('f')){u.searchParams.set('f','all');changed=true;}
        return changed?u.href:'';
      }
      if(/(^|\.)(?:bt4gprx\.com|bt4g\.org|bt4g\.com)$/i.test(host)){
        if(path==='/search'&&(u.searchParams.get('q')||u.searchParams.get('keyword')||'').trim()){
          if((u.searchParams.get('orderby')||'').toLowerCase()==='time')return '';
          u.searchParams.set('orderby','time');
          return u.href;
        }
        const m=u.pathname.match(/^\/search\/(.+?)(?:\/by[a-z]+)(?:\/\d+)?\/?$/i);
        if(!m)return '';
        const next=new URL('/search',u.origin);
        let q=m[1];try{q=decodeURIComponent(m[1]);}catch{}
        next.searchParams.set('q',q);
        next.searchParams.set('orderby','time');
        next.hash=hash;
        return next.href;
      }
      if(/(^|\.)knaben\.org$/i.test(host)){
        const m=u.pathname.match(/^\/search\/(.+)\/(\d+)\/(\d+)\/([^/]+)\/?$/);
        if(m&&m[4].toLowerCase()!=='date')return `${u.origin}/search/${m[1]}/${m[2]}/${m[3]}/date${u.search}${hash}`;
      }
      return '';
    }catch{return '';}
  }
  function ensureNewestList(){
    if(String(location.hash||'').startsWith(SCAN_LAUNCH_PREFIX))return false;
    const next=newestListUrl(location.href);
    if(!next)return false;
    try{
      const cur=new URL(location.href),dest=new URL(next);
      cur.hash='';dest.hash='';
      if(cur.href===dest.href)return false;
    }catch{return false;}
    try{
      if(sessionStorage.getItem('gxt-sort-hop')===next)return false;
      sessionStorage.setItem('gxt-sort-hop',next);
    }catch{}
    location.replace(next);
    return true;
  }
  function entryByKey(state,key) {return state.watchlist.find(e=>keyOf(e)===key);}
  function mainSearchUrl(e) {
    if(e.region==='jp'){
      if(isFc2(e))return FC2_URL;
      return javdbSearchUrl(e);
    }
    const base=isEnSite()?location.origin:'https://1337x.to';
    return `${base}/sort-search/${encodeURIComponent(sourceKeyword(e,'1337'))}/time/desc/1/`;
  }
  const TOKEN='{keyword}';
  // Legacy defaults retained solely for recognizing and migrating old saved presets.
  function legacyExternal(region){
    return (region==='jp'?JP_EXT:EN_EXT).map(([name,fn])=>({name,template:fn(TOKEN)}));
  }
  const direct=(name,template,kind='关键词')=>({name,template,kind});
  const indexed=(name,domain)=>({name,template:'https://www.google.com/search?q='+encodeURIComponent('site:'+domain+' ')+TOKEN,kind:'网页索引'});
  // Native paths with evidence are distinguished from unverified paths.
  // Web-index entries search only indexed pages, not a live native catalogue.
  const sharedFileSearch=[
    direct('BTSOW','https://btsow.garden/search/{keyword}'),
    direct('BT4G','https://bt4gprx.com/search?q={keyword}&orderby=time','关键词'),
    direct('Knaben','https://knaben.org/search/{keyword}/0/1/date','待验证')
  ];
  const javdbLink=direct('JavDB','https://javdb.com/search?f=all&q={keyword}&sb=1');
  const javdbSeriesLink=javdbLink;
  const avsoxLink=direct('AVSOX','https://avsox.shop/cn/search/{keyword}');
  const sukebeiLink=direct('Sukebei',SUKEBEI_TEMPLATE);
  const enMainLink=direct('1337x','https://1337x.to/sort-search/{keyword}/time/desc/1/');
  const iafdLink=direct('IAFD','https://www.iafd.com/results.asp?searchtype=comprehensive&searchstring={keyword}','人物/标题');
  const CATEGORY_EXTERNAL={
    jp_actress:[javdbLink,avsoxLink,direct('JavBus','https://www.javbus.com/searchstar/{keyword}','人物'),sukebeiLink,...sharedFileSearch],
    jp_series:[javdbSeriesLink,avsoxLink,direct('JavBus','https://www.javbus.com/search/{keyword}','待验证'),sukebeiLink,...sharedFileSearch],
    en_actress:[enMainLink,...sharedFileSearch,iafdLink,indexed('ThePornDB','theporndb.net'),indexed('Data18','data18.com'),indexed('Babepedia','babepedia.com'),indexed('FreeOnes','freeones.com')],
    en_series:[enMainLink,...sharedFileSearch,indexed('ThePornDB','theporndb.net'),indexed('Data18','data18.com'),indexed('IAFD','iafd.com')]
  };
  function defaultExternal(catId){
    return (CATEGORY_EXTERNAL[catId]||[]).map(x=>({...x}));
  }
  function validTemplate(value){
    if(typeof value!=='string'||!value.trim())return false;
    try{const u=new URL(value.replaceAll(TOKEN,'test'));return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password;}
    catch{return false;}
  }
  function cleanExternal(list){
    return Array.isArray(list)?list.filter(x=>isRecord(x)&&typeof x.name==='string'&&x.name.trim()&&validTemplate(x.template)).map(x=>({name:x.name.trim(),template:x.template.trim(),kind:typeof x.kind==='string'?x.kind:'自定义'})):null;
  }
  function migrateCategoryList(list,catId){
    const cat=categoryOf(catId);
    if(!cat||!Array.isArray(list))return list;
    const old=legacyExternal(cat.region);
    const next=defaultExternal(catId);
    const result=[];
    for(const x of list){
      if(!isRecord(x))continue;
      const isLegacy=old.some(y=>x.name===y.name&&(x.template===y.template||
        (x.name==='AVSOX'&&(x.template==='https://avsox.click/cn/search/{keyword}'||x.template==='https://avsox.shop/cn/search/{keyword}'))));
      if(isLegacy){
        // Change only unchanged built-in URLs. Respect custom URLs, order and deletions.
        const replacement=next.find(y=>y.name===x.name);
        if(replacement)result.push({...replacement});
      }else result.push({...x});
    }
    return result;
  }
  function migrateExternal(state){
    const ext=state.external;
    const oldAvsox=new Set(['https://avsox.click/cn/search/{keyword}','https://avsox.shop/cn/search/{keyword}']);
    const nextAvsox='https://avsox.shop/cn/search/{keyword}';
    for(const list of [ext.jp,ext.en,...Object.values(ext.categories||{}),...Object.values(ext.entries||{})]){
      if(!Array.isArray(list))continue;
      for(const link of list)if(isRecord(link)&&link.name==='AVSOX'&&oldAvsox.has(link.template)&&link.template!==nextAvsox)link.template=nextAvsox;
    }
    if(Number(ext.migrationVersion)>=11)return;
    if(Number(ext.migrationVersion)<9){
    if(Number(ext.migrationVersion)<4){
    if(Number(ext.migrationVersion)<2||!ext.migrationVersion){
      for(const cat of CATS){
        if(!has(ext.categories,cat.id)&&Array.isArray(ext[cat.region])){
          ext.categories[cat.id]=migrateCategoryList(ext[cat.region],cat.id);
        }
      }
      for(const [key,list] of Object.entries(ext.entries)){
        const catId=key.split('::')[0];
        ext.entries[key]=migrateCategoryList(list,catId);
      }
    }
    const oldTemplates={
      BTSOW:new Set(['https://btsow.com/search/{keyword}','https://btsow.lol/#/search/{keyword}','https://btsow.garden/#/search/{keyword}']),
      BT4G:new Set(['https://bt4g.org/search/{keyword}','https://bt4g.org/search/{keyword}/byseeders/1','https://bt4gprx.com/search?q={keyword}&orderby=seeders','https://bt4gprx.com/search?q={keyword}'])
    };
    const replacement=Object.fromEntries(sharedFileSearch.filter(x=>x.name==='BTSOW'||x.name==='BT4G').map(x=>[x.name,x]));
    for(const list of [ext.jp,ext.en,...Object.values(ext.categories),...Object.values(ext.entries)]){
      if(!Array.isArray(list))continue;
      for(const link of list){
        if(!isRecord(link))continue;
        const name=link.name;
        if(has(oldTemplates,name)&&oldTemplates[name].has(link.template)){
          Object.assign(link,replacement[name]);
        }
      }
    }
    // 1.6.1: use the time-sort parameter confirmed on the current website.
    // Replace only the exact old built-in link, not independently customized links.
    const previousJavdb='https://javdb.com/search?q={keyword}&f=all&sort_type=1';
    for(const list of [ext.jp,ext.en,...Object.values(ext.categories),...Object.values(ext.entries)]){
      if(!Array.isArray(list))continue;
      for(const link of list){
        if(isRecord(link)&&link.name==='JavDB'&&link.template===previousJavdb){
          link.template=javdbLink.template;
        }
      }
    }
    }
    // 1.6.2: migrate only exact built-in Sukebei templates.
    const oldSukebeiTemplates=new Set(['https://sukebei.nyaa.si/?f=0&c=0_0&q={keyword}&s=time&o=desc','https://sukebei.nyaa.si/?f=0&c=0_0&q={keyword}']);
    for(const list of [ext.jp,ext.en,...Object.values(ext.categories),...Object.values(ext.entries)]){
      if(!Array.isArray(list))continue;
      for(const link of list){
        if(isRecord(link)&&link.name==='Sukebei'&&oldSukebeiTemplates.has(link.template))link.template=SUKEBEI_TEMPLATE;
      }
    }
    // 1.8.63: only exact built-in links that are not newest-first. Custom URLs stay.
    const newestTemplates={
      Sukebei:SUKEBEI_TEMPLATE,
      BT4G:sharedFileSearch.find(x=>x.name==='BT4G').template,
      Knaben:sharedFileSearch.find(x=>x.name==='Knaben').template,
      JavDB:javdbLink.template,
      '1337x':enMainLink.template
    };
    const unsortedTemplates={
      Sukebei:new Set(['https://sukebei.nyaa.si/?q={keyword}&f=0&c=0_0','https://sukebei.nyaa.si/?f=0&c=0_0&q={keyword}','https://sukebei.nyaa.si/?f=0&c=0_0&q={keyword}&s=time&o=desc','https://sukebei.nyaa.si/?q={keyword}&f=0&c=0_0&s=time&o=desc']),
      BT4G:new Set(['https://bt4g.org/search/{keyword}','https://bt4g.org/search/{keyword}/byseeders/1','https://bt4gprx.com/search?q={keyword}&orderby=seeders','https://bt4gprx.com/search?q={keyword}','https://bt4g.com/search?q={keyword}','https://bt4g.com/search?q={keyword}&orderby=seeders','https://bt4gprx.com/search?q={keyword}&orderby=relevance']),
      Knaben:new Set(['https://knaben.org/search/{keyword}/0/1/seeders','https://knaben.org/search/{keyword}/0/1/bytes','https://knaben.org/search/{keyword}']),
      JavDB:new Set(['https://javdb.com/search?q={keyword}&f=all','https://javdb.com/search?f=all&q={keyword}','https://javdb.com/search?q={keyword}&f=all&sb=0','https://javdb.com/search?f=all&q={keyword}&sb=0','https://javdb.com/search?q={keyword}&f=all&sort_type=1','https://javdb.com/search?f=all&q={keyword}&sort_type=1']),
      '1337x':new Set(['https://1337x.to/search/{keyword}/1/','https://1337x.to/sort-search/{keyword}/seeders/desc/1/','https://1337x.to/sort-search/{keyword}/size/desc/1/','https://1337x.to/sort-search/{keyword}/time/asc/1/'])
    };
    for(const list of [ext.jp,ext.en,...Object.values(ext.categories),...Object.values(ext.entries)]){
      if(!Array.isArray(list))continue;
      for(const link of list){
        if(!isRecord(link)||!has(unsortedTemplates,link.name)||!unsortedTemplates[link.name].has(link.template))continue;
        link.template=newestTemplates[link.name];
      }
    }
    const deadBtsow=new Set(['https://btsow.com/search/{keyword}','https://btsow.lol/#/search/{keyword}','https://btsow.lol/search/{keyword}','https://btsow.garden/#/search/{keyword}','https://btsow.garden/search/{keyword}','https://btsow.icu/search/{keyword}']);
    const deadJavdb=new Set(['https://javdb.com/search?f=all&q={keyword}&sb=1','https://javdb.com/search?q={keyword}&f=all&sb=1','https://javdb.com/search?f=all&q={keyword}&sb=0','https://javdb.com/search?q={keyword}&f=all&sb=0','https://javdb.com/search?f=series&q={keyword}&sb=0','https://javdb.com/search?q={keyword}&f=series&sb=0','https://javdb.com/search?f=series&q={keyword}&sb=1','https://javdb.com/search?q={keyword}&f=series&sb=1','https://javdb.com/search?q={keyword}&f=all','https://javdb.com/search?f=all&q={keyword}','https://javdb.com/search?q={keyword}&f=all&sort_type=1','https://javdb.com/search?f=all&q={keyword}&sort_type=1']);
    const btsowNew=sharedFileSearch.find(x=>x.name==='BTSOW').template;
    const fixSaved=(list,catId)=>{
      if(!Array.isArray(list))return;
      for(const link of list){
        if(!isRecord(link))continue;
        if(link.name==='BTSOW'&&deadBtsow.has(link.template))link.template=btsowNew;
        if(link.name==='JavDB'&&deadJavdb.has(link.template))link.template=catId==='jp_series'?javdbSeriesLink.template:javdbLink.template;
      }
    };
    fixSaved(ext.jp,'');fixSaved(ext.en,'');
    for(const [catId,list] of Object.entries(ext.categories||{}))fixSaved(list,catId);
    for(const [key,list] of Object.entries(ext.entries||{}))fixSaved(list,String(key).split('::')[0]);
    ext.migrationVersion=9;
    }
    const deadBtsowHost=/(^|\.)btsow\.[a-z.]+$/i;
    const liveBtsow=sharedFileSearch.find(x=>x.name==='BTSOW').template;
    const swapDeadBtsow=list=>{
      if(!Array.isArray(list))return;
      for(const link of list){
        if(!isRecord(link)||link.name!=='BTSOW'||typeof link.template!=='string')continue;
        let host='';
        try{host=new URL(link.template.split('{keyword}').join('x')).hostname;}catch{continue;}
        if(deadBtsowHost.test(host))link.template=liveBtsow;
      }
    };
    swapDeadBtsow(ext.jp);swapDeadBtsow(ext.en);
    for(const list of Object.values(ext.categories||{}))swapDeadBtsow(list);
    for(const list of Object.values(ext.entries||{}))swapDeadBtsow(list);
    ext.migrationVersion=11;
  }
  function externalList(state,e,scope='effective'){
    const categoryList=cleanExternal(state.external.categories?.[e.catId])??defaultExternal(e.catId);
    if(scope==='global')return categoryList;
    return cleanExternal(state.external.entries[keyOf(e)])??categoryList;
  }
  function setExternal(state,e,scope,list){
    state.external.categories ||= {};
    if(scope==='global')state.external.categories[e.catId]=list;
    else state.external.entries[keyOf(e)]=list;
  }
  function extLinks(e,state=loadState()){
    const q=encodeURIComponent(watchKeyword(e));
    const list=externalList(state,e);
    const links=list.map(({name,template,kind})=>{
      const label=kind==='网页索引'?name+'·索引':kind==='待验证'?name+'·待测':name;
      return [label,template.replaceAll(TOKEN,q)];
    });
    // Primary and backup are explicit source entrances for FC2 only.
    // Preserve independently edited external search links and their order.
    if(e.region==='jp'&&isFc2(e)){
      const rest=links.filter((pair,i)=>!(list[i].name==='Sukebei'&&list[i].template===SUKEBEI_TEMPLATE));
      const custom=customNavigationEntry(state,'fc2');
      return [...(custom?[['自定义入口·仅导航',custom]]:[]),...(custom!==validNavigationEntry(defaultManualEntry('fc2'))?[['Sukebei·默认导航',defaultManualEntry('fc2')]]:[]),['FC2DB·扫描站',FC2_URL],...rest];
    }
    return links;
  }
  function entryStats(state,e) {
    const k=keyOf(e);
    const ids=state.keywordItems[k]||[];
    let total=0;
    for(const id of ids)if(state.items[id])total++;
    const fresh=groupedUnreadRecords(state,ids).length;
    return {total:Math.max(total,Number(state.counts[k])||0),fresh};
  }
  function listedIds(state) {
    return [...new Set(state.watchlist.flatMap(e=>state.keywordItems[keyOf(e)]||[]))].filter(id=>has(state.items,id));
  }
  // A display-only grouping of stored records. Do not scrape additional
  // metadata, use file size as resolution, or merge records with uncertain identity.
  // Use a complete date embedded in a title only when it is unambiguous.
  function datedTitleDay(title){
    const dates=new Set();
    for(const m of String(title||'').normalize('NFKC').matchAll(/(?:^|[^\p{L}\p{N}])((?:19|20)\d{2}|\d{2})[ ._-](\d{2})[ ._-](\d{2})(?![\p{L}\p{N}])/gu)){
      const day=calendarDay((m[1].length===2?'20'+m[1]:m[1])+'-'+m[2]+'-'+m[3]);if(day)dates.add(day);
    }
    return dates.size===1?[...dates][0]:'';
  }
  function clearlyOldDatedRecord(it,at=it?.addedAt){
    if(it?.region!=='en'||!Number.isFinite(Number(at))||Number(at)<=0)return false;
    const date=datedTitleDay(it.title)||monitorDay(it.date),found=scanDay(at);
    return !!date&&!!found&&Date.parse(found+'T00:00:00Z')-Date.parse(date+'T00:00:00Z')>365*86400000;
  }
  // Conservative identity: meaningful words, dates, brackets, editions and parts stay.
  function scanExactHash(record){
    const input=String(record?.magnet||record?.url||'');
    let raw=input.match(/(?:^|[?&:])btih:([a-f0-9]{40}|[a-z2-7]{32})(?=$|[^a-z0-9])/i)?.[1]||'';
    if(!raw&&['bt4g','btsow'].includes(record?.source))raw=String(record.id||'');
    if(/^[a-f0-9]{40}$/i.test(raw))return raw.toLowerCase();
    if(!/^[a-z2-7]{32}$/i.test(raw))return '';
    const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let bits=0,value=0,hex='';
    for(const ch of raw.toUpperCase()){
      value=(value<<5)|alphabet.indexOf(ch);bits+=5;
      if(bits>=8){bits-=8;hex+=((value>>bits)&255).toString(16).padStart(2,'0');}
    }
    return /^[a-f0-9]{40}$/.test(hex)?hex:'';
  }
  function gxt244EnTitle(title){
    let t=String(title||'').normalize('NFKC').toLowerCase();
    const dates=[...t.matchAll(/(?:^|[^\p{L}\p{N}])((?:19|20)?\d{2})[ ._-](\d{2})[ ._-](\d{2})(?![\p{L}\p{N}])/gu)];
    if(dates.length!==1)return null;
    const m=dates[0],day=(m[1].length===2?'20'+m[1]:m[1])+'-'+m[2]+'-'+m[3],time=new Date(day+'T00:00:00Z');
    if(!Number.isFinite(+time)||time.toISOString().slice(0,10)!==day)return null;
    const start=m.index+(m[0].length-m[1].length-m[2].length-m[3].length-2),end=m.index+m[0].length;
    const series=t.slice(0,start).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    let body=t.slice(end).replace(/\[(?:xc|tgx|rarbg|yts|ntb|flux|eztv)\]/gi,' ');
    body=body.replace(/\b(?:1920\s*[x×]\s*1080|1280\s*[x×]\s*720|3840\s*[x×]\s*2160|720\s*[x×]\s*480)\b/gi,' ')
      .replace(/\b(?:360|480|540|576|720|1080|1440|2160|4320)(?:\s*[pi](?:\d{2,3})?)?\b/gi,' ')
      .replace(/\b(?:8k|4k|uhd|fhd|full[ ._-]*hd|hd|sd|hdr10|hdr|10[ ._-]*bit|8[ ._-]*bit|x264|x265|h[.]?264|h[.]?265|hevc|avc|aac|mp4|mkv|avi|wmv|web[ ._-]*dl|web[ ._-]*rip|blu[ ._-]*ray|wrb|xxx)\b/gi,' ')
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    if(series.length<2||body.length<6)return null;
    return {series,day,body,id:JSON.stringify([series.replace(/\s+/g,''),day,body]),query:series+' '+day+' '+body};
  }
  function gxt247WorkTitle(title){
    const text=String(title||'').normalize('NFKC').toLowerCase();
    const dates=[...text.matchAll(/(?:^|[^\p{L}\p{N}])((?:19|20)?\d{2})[ ._\/-](\d{1,2})[ ._\/-](\d{1,2})(?![\p{L}\p{N}])/gu)];
    // Select the earliest valid date after a series name; further valid dates in the title
    // are preserved as semantic text, not interpreted as a release identity.
    let chosen=null;
    for(const m of dates){
      const day=(m[1].length===2?'20'+m[1]:m[1])+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0'),date=new Date(day+'T00:00:00Z');
      if(!Number.isFinite(+date)||date.toISOString().slice(0,10)!==day)continue;
      const start=m.index+m[0].length-m[1].length-m[2].length-m[3].length-2;
      const series=text.slice(0,start).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
      if(series.length>=2){chosen={m,day,series};break;}
    }
    if(!chosen)return null;
    const {m,day,series}=chosen;
    let body=text.slice(m.index+m[0].length).trim();
    // Parse a complete release tail, not a whitelist of uploader names. A suffix is
    // disposable only after an explicit technical marker and a structured group delimiter.
    const technical=/(?:\d{3,4}\s*[x×]\s*\d{3,4}|(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi](?:\s*\d{2,3})?|(?:720|1080|1440|2160|4320)|[248]\s*k|uhd|fhd|full[ ._-]*hd|hdr10\+?|hdr|dolby[ ._-]*vision|10[ ._-]*bit|8[ ._-]*bit|(?:x|h[.]?)26[45]|hevc|avc|av1|aac|ac3|eac3|ddp(?:[ ._-]*5[.]1)?|mp4|mkv|avi|wmv|web[ ._-]*(?:dl|rip)|blu[ ._-]*ray|bdrip|dvdrip|webrip|remux|xxx|sd|hd)/gi;
    const boundaries=new RegExp('(?:^|[^\\p{L}\\p{N}])('+technical.source+')(?=$|[^\\p{L}\\p{N}])','giu');
    const isPart=/^(?:part|scene|episode|ep|vol|disc|cd|chapter|chap|sample|trailer|teaser|preview|compilation)(?:\d*|$)/i;
    const explicitQuality=/(?:^|[^\p{L}\p{N}])(?:\d{3,4}\s*[x×]\s*\d{3,4}|(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi](?:\s*\d{2,3})?|[248]\s*k|uhd|fhd)(?=$|[^\p{L}\p{N}])/giu;
    const clean=(v)=>v.replace(explicitQuality,' ').replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\b(part|scene|episode|ep|vol|disc|cd|chapter|chap)\s*(\d{1,3})\b/gi,'$1 $2').trim();
    const complete=v=>!v.replace(boundaries,' ').replace(/\b(?:p2p|wrb|xc|tgx|rarbg|yts|ntb|flux|eztv)\b/gi,' ').replace(/[^\p{L}\p{N}]+/gu,'');
    for(const hit of body.matchAll(boundaries)){
      const index=hit.index+hit[0].length-hit[1].length;
      if(index<=0)continue;
      let tail=body.slice(index);
      // Do not mistake bracketed content parts for release groups.
      for(let i=0;i<4;i++){
        const tag=tail.match(/\s*\[([a-z0-9][a-z0-9._-]{0,24})\]\s*$/i);
        if(!tag||isPart.test(tag[1].replace(/[^a-z0-9]/gi,'')))break;
        tail=tail.slice(0,tag.index);
      }
      // Try the whole technical tail first (WEB-DL is a format, not group DL).
      // Then remove only explicit terminal group tags; never strip a semantic part.
      for(let i=0;i<4;i++){
        if(tail.trim()&&complete(tail)){
          const candidate=clean(body.slice(0,index).replace(/(?:^|[ ._-])xxx[ ._-]*$/i,''));
          if(candidate.length>=6)return {series,day,body:candidate,id:JSON.stringify([series.replace(/\s+/g,''),day,candidate])};
        }
        const g=tail.match(/-([a-z][a-z0-9]{0,23})\s*$/i);
        if(!g||isPart.test(g[1])||!/(?:\d[pi]|\b(?:mp4|mkv|avi|wmv|web|hevc|avc|av1|uhd|fhd|[248]k)\b)/i.test(tail.slice(0,g.index)))break;
        tail=tail.slice(0,g.index);
      }
    }
    // Untagged titles have no release tail; keep content qualifiers and numbers.
    // A trailing known marker alone can be removed without treating arbitrary words as groups.
    body=clean(body.replace(/(?:\s*\[(?:xc|p2p|wrb|tgx|rarbg|yts|ntb|flux|eztv)\]\s*)+$/i,'').replace(/(?:^|[ ._-])xxx[ ._-]*$/i,''));
    if(body.length<6)return null;
    return {series,day,body,id:JSON.stringify([series.replace(/\s+/g,''),day,body])};
  }
  // Best-version index is independent of unread flags and raw site records.
  // Each exact work gets its own small durable cell; no whole-library writes.
  function gxt245WorkId(item){
    if(item?.source!=='1337x'&&item?.region!=='en')return '';
    const title=gxt247WorkTitle(item.title);if(title)return title.id;
    // Undated/ambiguous titles: don't infer work equality; identical detail ID is still safe.
    if(item.source==='1337x')try{const u=new URL(item.url);const id=u.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1];if(id&&/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname))return 'native:'+id;}catch{}
    return '';
  }
  function gxt245NativeRecord(item){
    if(item?.source!=='1337x')return null;
    const work=gxt245WorkId(item);let u;
    try{u=new URL(item.url);}catch{return null;}
    const id=u.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1];
    if(!work||!id||!/^https?:$/.test(u.protocol)||!/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname))return null;
    const values=resolutionValues(item.title),res=values.size===1?[...values][0]:0;
    // Resolution unknown is still a real candidate; rank below labeled versions.
    return {source:'1337x',region:'en',id,title:String(item.title),url:u.href,date:String(item.date||''),size:String(item.size||''),sizeBytes:gxt236RowSize(item),seeds:Number(item.seeds)||0,res};
  }
  function gxt245Compare(a,b){
    if(!b)return a?1:0;if(!a)return -1;
    return (a.res||0)-(b.res||0)||(a.sizeBytes||0)-(b.sizeBytes||0)||Number(a.source==='1337x')-Number(b.source==='1337x')||(a.seeds||0)-(b.seeds||0);
  }
  function gxt245StoreKey(id){return 'gxt247-best:'+id;}
  function gxt247LegacyId(item){return gxt244EnTitle(item?.title)?.id||gxt245WorkId(item);}
  function gxt247MergeStored(id,native,key){
    if(!id)return;
    const old=gxt245ReadWork(id)||{},prior=old.supplements||[],best=gxt245Compare(native,old.native)>0?native:old.native;
    if(best===old.native&&(!key||prior.includes(key)))return;
    try{GM_setValue(gxt245StoreKey(id),{...old,native:best,supplements:key&&!prior.includes(key)?[...prior,key]:prior});}catch{}
  }
  function gxt247AdoptLegacy(oldId){
    if(!oldId)return '';
    const memo=gxt247AdoptLegacy.memo||(gxt247AdoptLegacy.memo=new Map());
    if(memo.has(oldId))return memo.get(oldId);
    const ids=new Set();try{
      const record=GM_getValue('gxt245-best:'+oldId,null)||{},native=gxt245NativeRecord(record.native);
      if(native){const id=gxt245WorkId(native);ids.add(id);gxt247MergeStored(id,native,'');}
      for(const key of record.supplements||[]){
        let f;try{f=JSON.parse(key);}catch{continue;}
        if(f[2]!=='en'||f[3]!=='1337x')continue;
        const id=gxt245WorkId({source:'1337x',url:f[4],title:f[7]});if(id){ids.add(id);gxt247MergeStored(id,null,key);}
      }
    }catch{}
    // An old ambiguous index must never hide a different new identity.
    const result=ids.size===1?[...ids][0]:oldId.startsWith('native:')?oldId:'';
    memo.set(oldId,result);return result;
  }
  function gxt247AdoptItem(item){
    const old=gxt247LegacyId(item),id=gxt245WorkId(item);if(old)gxt247AdoptLegacy(old);if(id&&id!==old)gxt247AdoptLegacy(id);
  }
  function gxt245ReadWork(id){
    if(!id)return null;try{return GM_getValue(gxt245StoreKey(id),null);}catch{return null;}
  }
  function gxt245RecordNative(item){
    const row=gxt245NativeRecord(item);if(!row)return null;
    gxt247AdoptItem(row);const id=gxt245WorkId(row),old=gxt245ReadWork(id)||{},native=gxt245Compare(row,old.native)>0?row:old.native;
    if(native!==old.native){try{GM_setValue(gxt245StoreKey(id),{...old,native});}catch{}}
    return native;
  }
  function gxt245RecordSupplement(key,result){
    if(!key||!gxt236Valid(result)||!result.res)return;
    let fields;try{fields=JSON.parse(key);}catch{return;}
    if(fields[2]!=='en'||fields[3]!=='1337x')return;
    gxt245RecordSupplement.revision=(gxt245RecordSupplement.revision||0)+1;
    const row={source:'1337x',region:'en',url:fields[4],title:fields[7]},id=gxt245WorkId(row);
    if(!id)return;
    // Store a pointer. Revoked or changed results are revalidated on every read.
    const old=gxt245ReadWork(id)||{},prior=old.supplements||[];
    if(prior.includes(key))return;
    try{GM_setValue(gxt245StoreKey(id),{...old,supplements:[...prior,key]});}catch{}
  }
  function gxt245Best(item,readCache=true){
    const id=gxt245WorkId(item);if(!id)return null;
    gxt247AdoptItem(item);const record=gxt245ReadWork(id)||{},local=gxt245NativeRecord({...item,source:item.source||'1337x'});
    let native=gxt245Compare(local,record.native)>0?local:record.native;
    if(!native)native=local;
    let best=native?{...native,native}:null;
    if(readCache&&typeof gxt228Key==='function'){
      const keys=new Set(record.supplements||[]),current=gxt228Key({...item,region:'en',source:'1337x'},'magnet');
      if(current)keys.add(current);
      if(native){const k=gxt228Key(native,'magnet');if(k)keys.add(k);}
      for(const key of keys){
        let rec;try{rec=GM_getValue(GXT236_PREFIX+key,null);}catch{continue;}
        if(!gxt236Valid(rec)||!rec.res||gxt241Rejected(key,rec.value))continue;
        let fields;try{fields=JSON.parse(key);}catch{continue;}
        if(fields[2]!=='en'||fields[3]!=='1337x'||gxt245WorkId({source:'1337x',url:fields[4],title:fields[7]})!==id)continue;
        const candidate={...rec,native,cacheKey:key,source:rec.source||'1337x'};
        if(gxt245Compare(candidate,best)>0||gxt245Compare(candidate,best)===0&&candidate.source==='1337x'&&!best?.value)best=candidate;
      }
    }
    return best;
  }
  function gxt247CacheOwner(key){try{return new URL(JSON.parse(key)[4]).pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1]||'';}catch{return '';}}
  function gxt245Own(item){
    if(item?.source!=='1337x'||typeof gxt228Key!=='function')return null;
    try{const key=gxt228Key(item,'magnet'),rec=key&&GM_getValue(GXT236_PREFIX+key,null);return gxt236Valid(rec)&&!gxt241Rejected(key,rec.value)?rec:null;}catch{return null;}
  }
  function gxt245Effective(item){
    const best=gxt245Best(item);
    if(!best)return null;
    const values=resolutionValues(item.title),original=values.size===1?[...values][0]:0;
    return {...best,original};
  }
  function gxt245PagePlan(pages,current,rows){
    const earlier=new Set();
    for(let p=1;p<current&&Array.isArray(pages?.[p]);p++)for(const id of pages[p])if(id)earlier.add(id);
    const seen=new Set(),out=[];
    for(const row of rows){const id=gxt245WorkId(row);const hidden=!!id&&(earlier.has(id)||seen.has(id));if(id)seen.add(id);out.push({row,id,hidden});}
    return out;
  }
  function qualityTitleKey(record){
    const en=record?.region==='en'||record?.source==='1337x';
    if(en){const meta=gxt247WorkTitle(record.title);if(meta)return meta.id;if(record?.source==='1337x'){const id=gxt245WorkId(record);if(id)return id;}}
    const raw=String(record?.title||'').normalize('NFKC').toLowerCase();
    if(!raw.trim())return '';
    let text=raw;
    // Remove only known technical tokens, not arbitrary bracket text or suffixes.
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:1920\s*[x×]\s*1080|1280\s*[x×]\s*720|3840\s*[x×]\s*2160|720\s*[x×]\s*480)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi](?:\s*\d{2,3})?(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:8\s*k|4\s*k|uhd|fhd|full[\s._-]*hd|hdr10|hdr|10\s*bit|8\s*bit|x264|x265|h\.?264|h\.?265|hevc|avc|aac|mp4|mkv|avi|wmv|web[\s._-]*dl|web[\s._-]*rip|blu[\s._-]*ray)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    const day=datedTitleDay(raw)||monitorDay(record?.date);
    const jp=record?.region==='jp'||['javdb','sukebei','avsox','fc2db'].includes(record?.source);
    const code=jp&&(raw.match(/\bfc2[\s_-]*(?:ppv[\s_-]*)?\d{5,12}\b/i)?.[0]||
      raw.match(/\b[a-z]{2,10}[-_]\d{3,6}\b/i)?.[0]||'');
    // A stable catalog code plus an unchanged normalized title, or a complete date.
    // Never infer sameness from a short generic title with no identity evidence.
    if(!day&&!code||!text||!/\p{L}/u.test(text)||text.length<6)return '';
    return JSON.stringify([code?'code':'day',code?code.replace(/[^a-z0-9]/gi,''):day,text]);
  }
  const unreadVersionCache=new WeakMap();
  function unreadVersionMeta(it){
    if(!it||typeof it!=='object')return {key:'',resolution:0,hash:'',titleKey:''};
    const prior=unreadVersionCache.get(it),review=!!it.monitorReview;
    if(prior&&prior.qualityRevision===(gxt245RecordSupplement.revision||0)&&prior.title===it.title&&prior.date===it.date&&prior.region===it.region&&prior.source===it.source&&prior.id===it.id&&prior.url===it.url&&prior.magnet===it.magnet&&prior.review===review)return prior.result;
    const result=computeUnreadVersionMeta(it);
    unreadVersionCache.set(it,{qualityRevision:gxt245RecordSupplement.revision||0,title:it.title,date:it.date,region:it.region,source:it.source,id:it.id,url:it.url,magnet:it.magnet,review,result});
    return result;
  }
  function computeUnreadVersionMeta(it,rawOnly=false){
    const found=resolutionValues(it?.title),original=found.size===1?Math.max(...found):0;
    const effective=!rawOnly&&it?.source==='1337x'&&typeof gxt245Own==='function'?gxt245Own(it):null,resolution=Math.max(original,effective?.res||0);
    const hash=scanExactHash(it),titleKey=qualityTitleKey(it);
    const enWork=it?.source==='1337x'&&gxt245WorkId(it);
    const key=!it?.monitorReview?(titleKey&&(resolution||enWork)?JSON.stringify([it?.region||'',titleKey]):hash?'hash:'+hash:''):'';
    return {key,resolution,hash,titleKey};
  }
  function reconcileUnreadVersions(state,freshIds=[]){
    const candidates=new Set(freshIds),stats={old:0,covered:0,exact:0,quality:0};
    if(!candidates.size)return stats;
    const knownByKey=new Map(),knownByHash=new Map(),freshByHash=new Map(),wanted=new Set([...candidates].map(id=>computeUnreadVersionMeta(state.items[id],true).key));
    for(const id of listedIds(state)){
      const it=state.items[id];if(!it||it.monitorReview||candidates.has(id))continue;
      const raw=computeUnreadVersionMeta(it,true),meta=wanted.has(raw.key)?unreadVersionMeta(it):raw;
      if(meta.hash&&!knownByHash.has(meta.hash))knownByHash.set(meta.hash,it);
      if(meta.key&&(meta.resolution||it.source==='1337x')&&(!knownByKey.has(meta.key)||knownByKey.get(meta.key).res<meta.resolution))
        knownByKey.set(meta.key,{it,res:meta.resolution});
    }
    const sorted=[...candidates].sort((a,b)=>computeUnreadVersionMeta(state.items[b],true).resolution-computeUnreadVersionMeta(state.items[a],true).resolution);
    for(const id of sorted){
      const it=state.items[id];if(!it?.isNew||it.seen||it.monitorReview||it.monitorUserConfirmed)continue;
      const meta=computeUnreadVersionMeta(it,true);
      const exact=meta.hash&&(knownByHash.get(meta.hash)||freshByHash.get(meta.hash));
      const possible=meta.key&&(meta.resolution||it.source==='1337x')?knownByKey.get(meta.key):null;
      const quality=possible&&possible.res>=meta.resolution?possible.it:null;
      const best=exact||quality;
      if(!best){if(meta.hash)freshByHash.set(meta.hash,it);if(meta.key&&(meta.resolution||it.source==='1337x')){if(possible&&possible.res<meta.resolution){it.variantUpgradeFrom=possible.it.fullId;it.variantUpgradeResolution=meta.resolution;}knownByKey.set(meta.key,{it,res:meta.resolution});}continue;}
      // No inference may overwrite the user's actual seen flag.
      it.isNew=false;it.variantCoveredBy=best.fullId;it.variantCoverageKind=exact?'exact':'quality';
      stats.covered++;if(exact)stats.exact++;else stats.quality++;
    }
    return stats;
  }
  function buildUnreadGroupIndex(state){
    const index=new Map();
    for(const id of listedIds(state)){
      const it=state.items[id];if(!it?.isNew||it.seen||it.monitorReview)continue;
      const k=unreadVersionMeta(it).key,key=k?'group:'+k:'single:'+id;
      if(!index.has(key))index.set(key,[]);index.get(key).push(id);
    }
    return index;
  }
  function unreadGroupFor(state,id,prepared=null){
    const it=state.items[id];if(!it||it.monitorReview)return [];
    const key=unreadVersionMeta(it).key;
    if(prepared)return (prepared.get(key?'group:'+key:'single:'+id)||[]).filter(x=>{const r=state.items[x];return r?.isNew&&!r.seen&&!r.monitorReview;});
    return listedIds(state).filter(x=>{const r=state.items[x];return r?.isNew&&!r.seen&&!r.monitorReview&&(x===id||key&&unreadVersionMeta(r).key===key);});
  }
  function gxt241DetailUnreadGroups(state,owner){
    const ids=state.keywordItems[owner.key]||[],allowed=new Set(ids);
    if(!owner.gxt241ReadVisit)owner.gxt241ReadVisit=groupedUnreadRecords(state,ids).map(g=>({primaryId:g.primaryId,ids:[...g.ids]}));
    return owner.gxt241ReadVisit.filter(g=>allowed.has(g.primaryId)&&state.items[g.primaryId]).map(g=>({primary:state.items[g.primaryId],primaryId:g.primaryId,ids:g.ids}));
  }
  function groupedUnreadRecords(state,ids=listedIds(state)){
    const groups=new Map();
    for(const id of new Set(ids)){
      const it=state.items[id];
      if(!it||!it.isNew||it.seen)continue;
      const meta=unreadVersionMeta(it),key=meta.key?'group:'+meta.key:'single:'+id;
      const at=Number(it.addedAt)||0,entry=groups.get(key);
      if(!entry){groups.set(key,{key,ids:[id],primary:it,primaryId:id,resolution:meta.resolution,latestAt:at,latestTime:itemTime(it)});continue;}
      entry.ids.push(id);entry.latestAt=Math.max(entry.latestAt,at);entry.latestTime=Math.max(entry.latestTime||0,itemTime(it));
      const sizeCompare=it.source==='1337x'&&entry.primary.source==='1337x'?(gxt245Own(it)?.sizeBytes||gxt236RowSize(it))-(gxt245Own(entry.primary)?.sizeBytes||gxt236RowSize(entry.primary)):0;
      if(meta.resolution>entry.resolution||meta.resolution===entry.resolution&&(sizeCompare>0||sizeCompare===0&&(at>(Number(entry.primary.addedAt)||0)||at===(Number(entry.primary.addedAt)||0)&&id<entry.primaryId))){
        entry.primary=it;entry.primaryId=id;entry.resolution=meta.resolution;
      }
    }
    return [...groups.values()].sort((a,b)=>(b.latestTime||0)-(a.latestTime||0)||b.latestAt-a.latestAt||a.primaryId.localeCompare(b.primaryId));
  }
  function globalStats(state) {
    const ids=listedIds(state);let en=0,jp=0;
    for(const id of ids){
      const it=state.items[id]; if(it.region==='en')en++;else jp++;
    }
    return {total:ids.length,en,jp,unread:groupedUnreadRecords(state,ids).length};
  }
  function fmtTime(ts) {
    if(!ts)return '尚未更新';
    try{return new Date(ts).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false});}catch{return new Date(ts).toLocaleString();}
  }
  function toast(msg) {
    const t=document.createElement('div');t.textContent=msg;
    Object.assign(t.style,{position:'fixed',left:'50%',bottom:'110px',transform:'translateX(-50%)',background:'rgba(0,0,0,.85)',color:'#fff',padding:'10px 16px',borderRadius:'999px',zIndex:2147483647,fontSize:'14px',maxWidth:'85vw',textAlign:'center'});
    (document.documentElement||document.body).appendChild(t);setTimeout(()=>t.remove(),2600);
  }
  async function copyText(text,label='已复制') {
    if(!text)return toast('没有可复制的内容');
    try{await navigator.clipboard.writeText(text);}
    catch{
      const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
      (document.body||document.documentElement).appendChild(ta);ta.select();
      let ok=false;try{ok=document.execCommand('copy');}catch{}finally{ta.remove();}
      if(!ok){alert('复制失败，请长按文本手动复制。');return;}
    }
    toast(label);
  }
  function validMagnetUri(value){
    if(typeof value!=='string'||value.length>32000||/[\u0000-\u001f\u007f]/.test(value))return '';
    const uri=value.trim();
    if(!/^magnet:\?/i.test(uri))return '';
    try{
      const u=new URL(uri);
      return u.protocol==='magnet:'&&u.searchParams.getAll('xt').some(x=>/^urn:(?:btih|btmh):[a-z0-9]+$/i.test(x))?uri:'';
    }catch{return '';}
  }
  function downloadAvailability(it,now=Date.now()){
    const day=calendarDay(it?.date),today=scanDay(now);
    if((it?.source==='javdb'||it?.source==='fc2db')&&day&&today&&day>today)return 'future';
    if(it?.source==='fc2db')return 'info';
    if(validMagnetUri(it?.magnet))return 'available';
    if(missingMagnetAt(it))return 'missing';
    return 'unknown';
  }
  function missingMagnetAt(it){
    const n=Number(it?.magnetMissingAt);
    return Number.isFinite(n)&&n>0?n:0;
  }
  const BROWSER_115_LABEL='115云下载';
  const BROWSER_115_HINT='打开115离线下载，并带上这条磁力。';
  function cloud115Url(magnet){
    return validMagnetUri(magnet);
  }
  function sourceFromUrl(url){
    try{
      const u=new URL(url);
      if(/1337x\./i.test(u.hostname))return '1337x';
      if(/javdb\.com$/i.test(u.hostname))return 'javdb';
      if(/nyaa\.si$/i.test(u.hostname))return 'sukebei';
      if(/bt4g/i.test(u.hostname))return 'bt4g';
      if(/btsow/i.test(u.hostname))return 'btsow';
      if(/(^|\.)knaben\.org$/i.test(u.hostname))return 'knaben';
      if(/avsox\./i.test(u.hostname))return 'avsox';
    }catch{}
    return '';
  }
  function cloud115Link(magnet){
    const href=cloud115Url(magnet);
    return href?`<a class="gxt-115-link" href="${esc(href)}">115下载</a>`:'';
  }
  function magnetStateHtml(text,kind){
    return `<button type="button" class="gxt-magnet-state gxt-115-unavailable ${kind}" disabled>${esc(text)}</button>`;
  }
  function seedSlotHtml(magnet,job){
    const source=job?.source||sourceFromUrl(job?.url||'');
    const key=source==='javdb'?gxt228Key(job,'magnet'):'';
    const known=source==='avsox'||key&&(gxt241Rejected(key,magnet)||gxt241RejectInfo(key).hold)?'':validMagnetUri(magnet);
    if(known&&source==='1337x')return '<a class="gxt-115-link" href="'+esc(cloud115Url(known))+'" data-gxt244-original="'+esc(known)+'" data-magnet="'+esc(known)+'" data-url="'+esc(job?.url||'')+'" data-title="'+esc(job?.title||'')+'">115下载</a>';
    if(known){const prov=gxt228Origin(job?.url,known);const res=gxt229ResolvedQuality(known,job?.title);const label=prov?'补全 · '+gxt228Label(prov.source):validMagnetUri(job?.url)?'本站 · '+gxt228Label(job?.source):'来源未记录';return cloud115Link(known)+`<span class="gxt-source-note">${esc(label)} · ${res?res+'P':'分辨率未知'}</span>`;}
    if(job?.skip)return magnetStateHtml('暂无磁力','is-none');
    if(job?.missing&&(!job?.title||!job?.url))return magnetStateHtml('无磁力','is-none');
    const url=String(job?.url||'');
    if(!url)return magnetStateHtml('无磁力','is-none');
    if(validMagnetUri(url)&&source==='1337x')return cloud115Link(url);
    if(validMagnetUri(url)){const res=gxt229ResolvedQuality(url,job?.title);return cloud115Link(url)+`<span class="gxt-source-note">本站 · ${esc(gxt228Label(job?.source))} · ${res?res+'P':'分辨率未知'}</span>`;}
    const title=String(job?.title||'').replace(/\s+/g,' ').trim().slice(0,180);
    return `<button type="button" class="gxt-magnet-state is-wait" data-action="lookup-magnet" data-magnet-wait="1" ${job?.missing?'data-gxt228-missing="1"':''} data-id="${esc(job?.key||'')}" data-url="${esc(url)}" data-source="${esc(job?.source||'')}" data-region="${esc(job?.region==='jp'?'jp':'en')}" data-title="${esc(title)}">查磁力</button>`;
  }
  function autoMagnetKey(job){
    const region=job?.region==='jp'?'jp':'en';
    const code=filmCodeKey(job?.title||'');
    if(code)return 'auto:'+region+':'+code;
    const title=String(job?.title||'').replace(/\s+/g,' ').trim().slice(0,80);
    return title?'auto:'+region+':t:'+title.toLowerCase():'';
  }
  function autoMagnetHtml(rec){
    const key=rec?.key||'';
    const title=String(rec?.title||'').replace(/\s+/g,' ').trim().slice(0,180);
    const region=key.split(':')[1]==='jp'?'jp':'en';
    const again=`<button type="button" class="gxt-search-magnet" data-action="search-magnet" data-key="${esc(key)}" data-region="${region}" data-title="${esc(title)}">再搜一遍</button>`;
    if(rec?.magnet){
      const href=cloud115Url(rec.magnet);
      const site=rec.site||(rec.sites&&rec.sites[0])||'其他站';
      const res=Number(rec.res)>0?rec.res+'p ':'';
      const label=site+' '+res+'收到了';
      return href?`<span class="gxt-auto-magnet">${esc(label)} <a class="gxt-found-link" href="${esc(href)}">用搜到的下载</a></span>`:`<span class="gxt-auto-magnet">${esc(label)}</span>`;
    }
    if(rec?.status==='none')return `<span class="gxt-auto-magnet gxt-hunt-none">没收到</span>`;
    if(rec?.status==='verify'&&rec.verifyUrl){
      const name=verifySiteName(rec.verifyUrl);
      return `<span class="gxt-auto-magnet">${esc(name+' 要验证')} <button type="button" data-action="foreground-verify" data-key="${esc(key)}" data-url="${esc(rec.verifyUrl)}" data-title="${esc(title)}">去验证</button></span>`;
    }
    if(rec?.status==='fail')return `<span class="gxt-auto-magnet">没查成 ${again}</span>`;
    return '';
  }
  function autoMagnetNote(job){
    const key=autoMagnetKey(job);
    if(!key)return '';
    const title=String(job?.title||'').replace(/\s+/g,' ').trim().slice(0,180);
    const rec=magnetProbeRead(key);
    if(rec?.status)return autoMagnetHtml({...rec,key,title});
    const region=job?.region==='jp'?'jp':'en';
    return `<button type="button" class="gxt-search-magnet" data-action="search-magnet" data-key="${esc(key)}" data-region="${region}" data-title="${esc(title)}">搜一遍</button>`;
  }
  let magnetHuntBusy=false;
  function huntProgress(text){
    if(scanning)return;
    setProgress(text||'');
  }
  function startMagnetSearch(button){
    if(!button||button.disabled)return;
    if(scanning)return toast('正在扫描，等扫描完再搜');
    if(magnetHuntBusy)return toast('正在搜上一条，等它完');
    const key=button.dataset.key||'';
    const job={key,region:button.dataset.region==='jp'?'jp':'en',title:button.dataset.title||''};
    magnetHuntBusy=true;
    button.disabled=true;
    button.textContent='正在搜';
    void (async()=>{
      let rec;
      try{rec=await findAutoMagnet(job,huntProgress);}catch{rec={magnet:'',status:'fail',sites:[],verifyUrl:''};}
      rec=magnetProbeWrite(key,rec);
      const html=autoMagnetHtml({...rec,key,title:job.title})||'<span class="gxt-auto-magnet">没查成</span>';
      if(button.isConnected)button.outerHTML=html;
      magnetHuntBusy=false;
    })();
  }
  function verifySiteName(url){
    try{
      const host=new URL(url,location.href).hostname;
      if(/1337x/i.test(host))return '1337';
      if(/javdb/i.test(host))return 'JavDB';
      if(/nyaa/i.test(host))return 'Sukebei';
      if(/btsow/i.test(host))return 'BTSOW';
      if(/bt4g/i.test(host))return 'BT4G';
    }catch{}
    return '这个站';
  }
  function open115(magnet){
    const link=validMagnetUri(magnet);
    if(!link){toast('这条没有磁力');return false;}
    try{location.href=link;}catch{toast('没能交给115');return false;}
    toast('已交给115，确认一下就开始下载');
    return true;
  }
  function install115Clicks(){
    if(install115Clicks.done)return;
    install115Clicks.done=true;
    document.addEventListener('click',event=>{
      const link=event.target.closest?.('a.gxt-115-link,a.gxt-115-control');
      if(!link)return;
      const href=link.getAttribute('href')||'';
      if(!/^magnet:\?/i.test(href))return;
      event.stopPropagation();
    },true);
  }
  async function ownPageMagnet(url,source){
    const direct=validMagnetUri(url);
    if(direct)return direct;
    try{return (source?await fetchFeedMagnet(url,source):await magnetFromDetail(url))||'';}
    catch(err){
      if(err?.code==='VERIFY')toast('这个站要验证，这条磁力还拿不到');
      else toast('这条磁力没抓到');
      return '';
    }
  }
  const MAGNET_PROBE_STORE='gxt-magnet-probe-v1';
  const magnetProbeCache=new Map();
  const magnetProbeJobs=new Map();
  let magnetProbeLoaded=false,magnetProbeRunning=false,magnetProbeWatching=false;
  function loadMagnetProbeCache(){
    if(magnetProbeLoaded)return;
    magnetProbeLoaded=true;
    const raw=GM_getValue(MAGNET_PROBE_STORE,[]);
    if(!Array.isArray(raw))return;
    for(const row of raw){
      if(!row||typeof row.key!=='string')continue;
      const age=Date.now()-Number(row.at||0);
      const keep=row.magnet?7*86400000:row.status==='verify'?30*60000:3*86400000;
      if(age>=0&&age<keep)magnetProbeCache.set(row.key,row);
    }
  }
  function magnetProbeRead(key){loadMagnetProbeCache();return key?magnetProbeCache.get(key)||null:null;}
  function magnetProbeWrite(key,rec){
    loadMagnetProbeCache();
    const row={key,magnet:rec.magnet||'',status:rec.status||'',sites:rec.sites||[],verifyUrl:rec.verifyUrl||'',site:rec.site||'',res:Number(rec.res)||0,at:Date.now()};
    magnetProbeCache.set(key,row);
    const rows=[...magnetProbeCache.values()].sort((a,b)=>a.at-b.at).slice(-160);
    try{GM_setValue(MAGNET_PROBE_STORE,rows);}catch{}
    return row;
  }
  function magnetQuery(title){
    const text=String(title||'').normalize('NFKC').replace(/\s+/g,' ').trim();
    const fc2=text.match(/\bfc2[\s_-]*(?:ppv[\s_-]*)?(\d{5,12})\b/i);
    if(fc2)return 'FC2-PPV-'+fc2[1];
    const coded=filmCodeKey(text);
    if(coded.startsWith('code ')){
      const raw=coded.slice(5),m=raw.match(/^([a-z]+)(\d+)$/i);
      return m?m[1].toUpperCase()+'-'+m[2]:raw;
    }
    return text.replace(/\[[^\]]*\]|\([^)]*\)|【[^】]*】/g,' ').replace(/\s+/g,' ').trim().slice(0,80);
  }
  function magnetRowHit(rowTitle,wanted){
    const code=filmCodeKey(wanted);
    if(code)return filmCodeKey(rowTitle)===code;
    const query=magnetQuery(wanted);
    return query?seriesTitleHit(rowTitle,query):false;
  }
  async function magnetFromDetail(url){
    const direct=validMagnetUri(url);
    if(direct)return direct;
    if(!url)return '';
    const {doc}=await fetchHtml(url,false);
    return magnetsIn(doc)||'';
  }
  async function magnetsFromBt4g(keyword,wanted){
    const url='https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time&page=rss';
    const res=await fetchWithTimeout(url,15000,false);
    if(!res.ok||!String(res.text||'').trim())throw new RequestError('HTTP '+(res.status||''),url,'HTTP');
    const rows=parseBt4gRss(res.text).filter(row=>magnetRowHit(row.title,wanted));
    return validMagnetUri(rows[0]?.url)||'';
  }
  async function magnetFrom1337(keyword,wanted){
    const url='https://1337x.to/sort-search/'+encodeURIComponent(keyword)+'/time/desc/1/';
    const {doc}=await fetchHtml(url,false);
    const row=(parse1337(doc,url)||[]).find(item=>magnetRowHit(item.title,wanted));
    return row?magnetFromDetail(row.url):'';
  }
  async function magnetFromSukebei(keyword,wanted){
    const url='https://sukebei.nyaa.si/?q='+encodeURIComponent(keyword)+'&f=0&c=0_0&s=id&o=desc';
    const {doc}=await fetchHtml(url,false);
    const row=(parseSukebei(doc,url)||[]).find(item=>magnetRowHit(item.title,wanted));
    return row?magnetFromDetail(row.url):'';
  }
  async function magnetFromBtsow(keyword,wanted){
    const url=btsowPageUrl(keyword,1);
    const {doc}=await fetchHtml(url,false);
    for(const a of doc.querySelectorAll('a[href*="magnet:?"]')){
      const magnet=validMagnetUri(a.getAttribute('href'));
      if(!magnet)continue;
      const card=a.closest('div.card,article,li,tr')||a.parentElement;
      let title=String(card?.querySelector('h5 a,h4 a,h3 a,.card-title a,.title')?.textContent||a.textContent||'').replace(/\s+/g,' ').trim();
      if(!title||/^magnet:?$/i.test(title)){
        try{title=decodeURIComponent((magnet.match(/[?&]dn=([^&]+)/i)||[])[1]||'');}catch{title='';}
        title=title.replace(/\+/g,' ').replace(/\s+/g,' ').trim();
      }
      if(magnetRowHit(title,wanted))return magnet;
    }
    return '';
  }
  async function runSiteProbe(label,fn){
    try{return {label,magnet:await fn(),ok:true};}
    catch(err){
      if(err?.code!=='VERIFY')return {label,magnet:'',ok:false};
      if(verifyNeedsPerson(err.url||''))return {label,magnet:'',ok:false,verify:err.url||''};
      backgroundVerify(err.url||'');
      await new Promise(r=>setTimeout(r,6000));
      try{return {label,magnet:await fn(),ok:true};}
      catch(err2){
        if(err2?.code==='VERIFY'){rememberVerifyNeedsPerson(err2.url||err.url||'');return {label,magnet:'',ok:false,verify:err2.url||err.url||''};}
        return {label,magnet:'',ok:false};
      }
    }
  }
  async function findMagnetForProbe(job){
    const wanted=job.title||'';
    const keyword=magnetQuery(wanted);
    const sites=[];
    let verify='';
    const take=async(label,fn)=>{
      const result=await runSiteProbe(label,fn);
      if(result.ok)sites.push(label);
      if(result.verify)verify=verify||result.verify;
      return result.magnet||'';
    };
    if(job.url&&!/javdb\.com$/i.test(job.url)&&!verifyNeedsPerson(job.url)){
      const own=job.source==='1337x'?'1337':job.source==='sukebei'?'Sukebei':job.source==='btsow'?'BTSOW':job.source==='bt4g'?'BT4G':'本条';
      const found=await take(own,()=>magnetFromDetail(job.url));
      if(found)return {magnet:found,status:'ready',sites,verifyUrl:''};
    }
    if(keyword){
      const bt4=await take('BT4G',()=>magnetsFromBt4g(keyword,wanted));
      if(bt4)return {magnet:bt4,status:'ready',sites,verifyUrl:''};
      const sow=await take('BTSOW',()=>magnetFromBtsow(keyword,wanted));
      if(sow)return {magnet:sow,status:'ready',sites,verifyUrl:''};
      const db=await take('JavDB',()=>magnetFromJavdb(keyword,wanted));
      if(db)return {magnet:db,status:'ready',sites,verifyUrl:''};
      if(job.region==='jp'){
        const sk=await take('Sukebei',()=>magnetFromSukebei(keyword,wanted));
        if(sk)return {magnet:sk,status:'ready',sites,verifyUrl:''};
      }else{
        const en=await take('1337',()=>magnetFrom1337(keyword,wanted));
        if(en)return {magnet:en,status:'ready',sites,verifyUrl:''};
      }
    }
    if(sites.length)return {magnet:'',status:'none',sites,verifyUrl:''};
    if(verify)return {magnet:'',status:'verify',sites,verifyUrl:verify};
    return {magnet:'',status:'fail',sites,verifyUrl:''};
  }
  function paintMagnetProbe(node,rec){
    if(!node?.isConnected)return;
    if(rec.magnet){
      const href=cloud115Url(rec.magnet);
      if(href)node.outerHTML=`<a class="gxt-115-link" href="${esc(href)}">115下载</a>`;
      return;
    }
    if(rec.status==='verify'&&rec.verifyUrl){
      const note=(rec.sites?.length?'已搜过 '+rec.sites.join('、')+'，':'')+'要验证后才能查完';
      node.outerHTML=`<span class="gxt-no-seed">${esc(note)}</span><button type="button" data-action="foreground-verify" data-key="${esc(rec.key||node.getAttribute('data-magnet-probe')||'')}" data-url="${esc(rec.verifyUrl)}">去验证</button>`;
      return;
    }
    if(rec.status==='none'&&rec.sites?.length){
      node.outerHTML=magnetStateHtml('无磁力','is-none');
      return;
    }
    node.outerHTML='<span class="gxt-no-seed">没查成</span>';
  }
  function openMagnetVerify(key,url){
    if(key)magnetProbeCache.delete(key);
    let href='';
    try{const u=new URL(url,location.href);if(!['http:','https:'].includes(u.protocol))throw new Error('bad');href=u.href;}
    catch{toast('网址无效');return;}
    try{GM_setValue(VERIFY_RETURN_KEY,null);gxt233VerifyCooldown.delete(new URL(href).origin);}catch{}
    toast('验证后切回原标签页，手动重试');
    try{
      if(typeof GM_openInTab==='function')GM_openInTab(href,{active:true,insert:true,setParent:true});
      else openUrl(href);
    }catch{openUrl(href);}
  }
  function bestHunt(rows,wanted){
    const hits=(rows||[]).filter(row=>row&&magnetRowHit(row.title,wanted)&&validMagnetUri(row.url||row.magnet));
    hits.sort((a,b)=>titleResolution(b.title)-titleResolution(a.title));
    const top=hits[0];
    if(!top)return null;
    return {magnet:validMagnetUri(top.url||top.magnet),title:top.title,res:titleResolution(top.title)};
  }
  async function bestDetailHunt(rows,wanted){
    const hits=(rows||[]).filter(row=>row&&row.url&&magnetRowHit(row.title,wanted));
    hits.sort((a,b)=>titleResolution(b.title)-titleResolution(a.title));
    for(const row of hits.slice(0,2)){
      const magnet=await magnetFromDetail(row.url);
      if(magnet)return {magnet,title:row.title,res:titleResolution(row.title)};
    }
    return null;
  }
  async function huntBt4g(keyword,wanted){
    const url='https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time&page=rss';
    const res=await fetchWithTimeout(url,15000,false);
    if(!res.ok||!String(res.text||'').trim())throw new RequestError('HTTP '+(res.status||''),url,'HTTP');
    return bestHunt(parseBt4gRss(res.text),wanted);
  }
  async function hunt1337(keyword,wanted){
    const url='https://1337x.to/sort-search/'+encodeURIComponent(keyword)+'/time/desc/1/';
    const {doc}=await fetchHtml(url,false);
    return bestDetailHunt(parse1337(doc,url)||[],wanted);
  }
  async function huntSukebei(keyword,wanted){
    const url='https://sukebei.nyaa.si/?q='+encodeURIComponent(keyword)+'&f=0&c=0_0&s=id&o=desc';
    const {doc}=await fetchHtml(url,false);
    return bestDetailHunt(parseSukebei(doc,url)||[],wanted);
  }
  async function huntJavdb(keyword,wanted){
    const url='https://javdb.com/search?f=all&q='+encodeURIComponent(keyword)+'&sb=1';
    const {doc}=await fetchHtml(url,false);
    return bestDetailHunt(parseJavdb(doc,url)||[],wanted);
  }
  async function magnetFromJavdb(keyword,wanted){
    const found=await huntJavdb(keyword,wanted);
    return found?.magnet||'';
  }
  async function huntBtsow(keyword,wanted){
    const url=btsowPageUrl(keyword,1);
    const {doc}=await fetchHtml(url,false);
    const rows=[];
    for(const a of doc.querySelectorAll('a[href*="magnet:?"]')){
      const magnet=validMagnetUri(a.getAttribute('href'));
      if(!magnet)continue;
      const card=a.closest('div.card,article,li,tr')||a.parentElement;
      let title=String(card?.querySelector('h5 a,h4 a,h3 a,.card-title a,.title')?.textContent||a.textContent||'').replace(/\s+/g,' ').trim();
      if(!title||/^magnet:?$/i.test(title)){
        try{title=decodeURIComponent((magnet.match(/[?&]dn=([^&]+)/i)||[])[1]||'');}catch{title='';}
        title=title.replace(/\+/g,' ').replace(/\s+/g,' ').trim();
      }
      if(title)rows.push({title,url:magnet});
    }
    return bestHunt(rows,wanted);
  }
  async function findAutoMagnet(job,onProgress){
    const note=text=>{try{onProgress&&onProgress(text);}catch{}};
    const wanted=job.title||'';
    const keyword=magnetQuery(wanted);
    if(!keyword){note('没有番号，没法搜');return {magnet:'',status:'fail',sites:[],verifyUrl:''};}
    const sites=[],failed=[];
    let best=null,verifyUrl='',verifyLabel='';
    const region=job.region==='jp'?'jp':'en';
    const steps=[['BT4G',()=>huntBt4g(keyword,wanted)],['BTSOW',()=>huntBtsow(keyword,wanted)],['JavDB',()=>huntJavdb(keyword,wanted)]];
    if(region==='jp')steps.push(['Sukebei',()=>huntSukebei(keyword,wanted)]);
    else steps.push(['1337',()=>hunt1337(keyword,wanted)]);
    for(const [label,fn] of steps){
      note('正在搜 '+label+'\n关键字：'+keyword);
      let found=null;
      try{found=await fn();}
      catch(err){
        if(err?.code==='VERIFY'){
          if(!verifyUrl){verifyUrl=err.url||'';verifyLabel=label;}
          failed.push(label+' 要验证');
          continue;
        }
        failed.push(label);
        continue;
      }
      sites.push(label);
      if(found?.magnet&&(!best||(found.res||0)>(best.res||0)))best={...found,site:label};
    }
    if(best?.magnet){
      const res=best.res?best.res+'p ':'';
      note(best.site+' '+res+'收到了\n关键字：'+keyword+(failed.length?'\n'+failed.join('、')+' 没查成':''));
      return {magnet:best.magnet,status:'ready',sites,verifyUrl:'',site:best.site,res:best.res||0};
    }
    if(sites.length){
      note('没收到\n关键字：'+keyword+'\n已搜过 '+sites.join('、')+(failed.length?'\n'+failed.join('、')+' 没查成':''));
      return {magnet:'',status:'none',sites,verifyUrl:'',site:'',res:0};
    }
    if(verifyUrl){
      note(verifyLabel+' 要验证\n关键字：'+keyword);
      return {magnet:'',status:'verify',sites,verifyUrl,site:'',res:0};
    }
    note('没查成\n关键字：'+keyword+(failed.length?'\n'+failed.join('、'):''));
    return {magnet:'',status:'fail',sites,verifyUrl:'',site:'',res:0};
  }
  function paintAutoMagnet(node,rec){
    if(!node?.isConnected)return;
    node.outerHTML=autoMagnetHtml({...rec,key:rec.key||node.getAttribute('data-auto-magnet')||'',title:node.dataset.title||rec.title||''});
  }
  function scheduleMagnetProbes(){
    if(!magnetProbeWatching){
      magnetProbeWatching=true;
      document.addEventListener('click',event=>{
        const found=event.target.closest?.('a.gxt-found-link');
        if(found&&/^magnet:\?/i.test(found.getAttribute('href')||''))event.stopPropagation();
      },true);
      document.addEventListener('click',event=>{
        const button=event.target.closest?.('[data-action="foreground-verify"]');
        if(!button||button.closest('#gxt-root'))return;
        event.preventDefault();event.stopPropagation();
        openMagnetVerify(button.dataset.key,button.dataset.url);
      });
    }
    if(magnetProbeRunning)return;
    const node=document.querySelector('[data-auto-magnet]');
    if(!node)return;
    magnetProbeRunning=true;
    void (async()=>{
      const key=node.getAttribute('data-auto-magnet')||'';
      try{
        const cached=magnetProbeRead(key);
        if(cached?.status){paintAutoMagnet(node,cached);return;}
        const job={key,region:node.dataset.region==='jp'?'jp':'en',title:node.dataset.title||''};
        let rec;
        try{rec=await findAutoMagnet(job,huntProgress);}catch{rec={magnet:'',status:'fail',sites:[],verifyUrl:''};}
        rec=magnetProbeWrite(key,rec);
        document.querySelectorAll('[data-auto-magnet]').forEach(el=>{if((el.getAttribute('data-auto-magnet')||'')===key)paintAutoMagnet(el,rec);});
      }finally{
        magnetProbeRunning=false;
        if(document.querySelector('[data-auto-magnet]'))setTimeout(scheduleMagnetProbes,700);
      }
    })();
  }
  async function resolveProbe(node,openWhenFound){
    if(!node)return;
    const key=node.getAttribute('data-magnet-probe')||'';
    const cached=magnetProbeRead(key);
    if(cached?.status&&!(openWhenFound&&cached.status==='fail')){
      paintMagnetProbe(node,cached);
      if(openWhenFound){
        if(cached.magnet)open115(cached.magnet);
        else if(cached.status==='none')toast('无磁力，已搜过 '+(cached.sites||[]).join('、'));
        else if(cached.status==='verify')toast('要验证后才能查完');
        else toast('没查成');
      }
      return;
    }
    const job={key,region:node.dataset.region==='jp'?'jp':'en',source:node.dataset.source||'',url:node.dataset.url||'',title:node.dataset.title||''};
    magnetProbeJobs.set(key,job);
    if(openWhenFound)node.disabled=true;
    let rec;
    try{rec=await findMagnetForProbe(job);}catch{rec={magnet:'',status:'fail',sites:[],verifyUrl:''};}
    rec=magnetProbeWrite(key,rec);
    document.querySelectorAll('[data-magnet-probe]').forEach(el=>{if((el.getAttribute('data-magnet-probe')||'')===key)paintMagnetProbe(el,rec);});
    if(!openWhenFound)return;
    if(rec.magnet)open115(rec.magnet);
    else if(rec.status==='none')toast('无磁力，已搜过 '+(rec.sites||[]).join('、'));
    else if(rec.status==='verify')toast('要验证后才能查完');
    else toast('没查成');
  }
  function openUrl(url) {
    try{
      const u=new URL(url,location.href);
      if(!['http:','https:'].includes(u.protocol))throw new Error('无效网址');
      let href=u.href;
      if(/(?:^|\.)imagetwist\.com$/i.test(u.hostname)){
        const full=imagetwistFullUrl(href);
        if(full)href=imageProxyUrl(full)||full;
        else {toast('imagetwist 网页在当前 VPN 下打不开，换个节点');return;}
      }
      href=newestListUrl(href)||href;if(gxt235StartBrowse(href))return;
      window.open(href,'_blank','noopener');
    }
    catch(e){toast('网址无效');}
  }
  function navOpenUrl(url){
    try{
      const u=new URL(url,location.href);
      u.hash=ENTRY_HASH;
      openUrl(u.href);
    }catch{openUrl(url);}
  }
  function makeScanLaunch(scope,job){
    if(!['en','jp','fc2'].includes(scope)||!pendingCount(job))throw new Error('没有可继续的扫描任务');
    const token=leaseToken();
    GM_setValue(SCAN_LAUNCH_KEY,{token,scope,jobAt:job.createdAt,expires:Date.now()+SCAN_LAUNCH_MS});
    const u=new URL(scanLaunchUrl(scope));u.hash=SCAN_LAUNCH_PREFIX+token;return u.href;
  }
  function consumeScanLaunch(hash,currentScope,state){
    if(typeof hash!=='string'||!hash.startsWith(SCAN_LAUNCH_PREFIX))return null;
    const token=hash.slice(SCAN_LAUNCH_PREFIX.length),ticket=GM_getValue(SCAN_LAUNCH_KEY,null);
    if(!/^[a-z0-9-]{15,180}$/i.test(token)||!isRecord(ticket)||ticket.token!==token||!(Number(ticket.expires)>Date.now())||ticket.scope!==currentScope||!['en','jp','fc2'].includes(currentScope))return null;
    const job=state.jobs[currentScope];if(!pendingCount(job)||job.createdAt!==ticket.jobAt)return null;
    // Consume the user-initiated local ticket once. A bookmarked or unrelated
    // page hash alone can never start scanning.
    GM_setValue(SCAN_LAUNCH_KEY,null);return currentScope;
  }
  // Local-only continuation ticket. No watch names, IDs or scroll state in the URL.
  const GXT222_READ_PREFIX='#gxt-read-';
  const GXT222_READ_KEY=STORE_KEY+'_read_resume_v1';
  const GXT222_READ_TTL=15*60*1000;
  const GXT222_VIEWS=new Set(['home','cat','detail','unread','unread-record','collection','collection-key','collection-cat','recent','record','monitor-review','scans']);
  const GXT226_PAGE_VIEWS=new Set([...GXT222_VIEWS,'more','backup','scan-picker','ext-settings','ext-edit']);
  let gxt226PageTimer=0,gxt226LastPageAt=0;
  let gxt222Leaving=false,gxt222Restored=false,gxt222WaitTimer=0,gxt222LastHistoryAt=0;
  function gxt222Target(raw){
    const valid=validNavigationEntry(raw);if(!valid)return '';
    const u=new URL(valid),host=u.hostname.toLowerCase();
    // Only pages already covered by the userscript's @match declarations.
    if(!/(?:^|\.)(?:1337x\.(?:to|st|pro)|x1337x\.(?:ws|eu|se|cc)|javdb\.com|fc2db\.com|avsox\.(?:shop|click)|bt4g(?:prx)?\.(?:com|org)|btsow\.(?:com|top|me|garden))$/.test(host)&&host!=='sukebei.nyaa.si')return '';
    if(u.port&&u.port!=='443'&&u.port!=='80')return '';
    u.hash='';return u.href;
  }
  function gxt222ViewCopy(v,depth=0){
    if(!v||!GXT226_PAGE_VIEWS.has(v.type)||depth>4)return null;
    const out={type:v.type};
    for(const k of ['key','catId','id','kind','siteTab','listEntry'])if(typeof v[k]==='string')out[k]=v[k].slice(0,500);
    for(const k of ['listPage','feedPage','unreadPage','groupSize'])if(Number.isFinite(Number(v[k])))out[k]=Math.max(0,Math.floor(Number(v[k])));
    if(v.gxt222AutoTried)out.gxt222AutoTried=true;
    if(v.gxt235Filters){const f=v.gxt235Filters;out.gxt235Filters={collectionQuery:String(f.collectionQuery||'').slice(0,500),collectionPage:Math.max(0,Number(f.collectionPage)||0),collectionStatus:String(f.collectionStatus||'all'),collectionSort:String(f.collectionSort||'recent')};}
    const parent=gxt222ViewCopy(v.parent,depth+1);if(parent)out.parent=parent;
    if(v.type==='unread'&&v.unreadVisit&&Array.isArray(v.unreadVisit.rows)){
      out.unreadVisit={rows:v.unreadVisit.rows.slice(0,10000).map(g=>({primaryId:g.primaryId,ids:Array.isArray(g.ids)?g.ids.slice(0,200):[]})),passed:[...(v.unreadVisit.passed||[])].slice(0,10000)};
    }
    return out;
  }
  function gxt222RestoreView(v,state){
    const out=gxt222ViewCopy(v);if(!out)return {type:'home'};
    if(out.type==='cat'&&!categoryOf(out.catId))return {type:'home'};
    if(['detail','collection-key'].includes(out.type)&&!entryByKey(state,out.key))return {type:'home'};
    if(['record','unread-record'].includes(out.type)&&out.kind!=='saved'&&!state.items[out.id])return out.parent?gxt222RestoreView(out.parent,state):{type:'home'};
    if(out.parent)out.parent=gxt222RestoreView(out.parent,state);
    if(out.type==='unread'&&out.unreadVisit){out.unreadVisit.rows=out.unreadVisit.rows.filter(g=>state.items[g.primaryId]).map(g=>({primaryId:g.primaryId,ids:g.ids.filter(id=>state.items[id])}));out.unreadVisit.passed=new Set(out.unreadVisit.passed);out.unreadVisit.lastTop=0;out.unreadVisit.armedUntil=0;}
    return out;
  }
  function gxt222ViewKey(v){
    return JSON.stringify([v?.type,v?.key||'',v?.catId||'',v?.id||'',v?.kind||'']);
  }
  function gxt222Snapshot(){
    const v=gxt222ViewCopy(view);if(!v)return null;
    const key=view.type==='unread'?unreadScrollKey(view.unreadPage):gxt222ViewKey(view);
    const scroll=Math.max(0,Number(bodyEl?.scrollTop)||0);
    const positions=[...scrollPositions.entries()].slice(-40).filter(x=>typeof x[0]==='string'&&Number.isFinite(Number(x[1])));
    positions.push([key,scroll]);
    let anchor=null;try{const box=bodyEl.getBoundingClientRect(),row=document.elementFromPoint?.(box.left+Math.min(50,box.width/2),box.top+12)?.closest?.('[data-open-key]');if(row&&bodyEl.contains(row))anchor={id:row.getAttribute('data-open-key'),delta:row.getBoundingClientRect().top-box.top};}catch{}
    return {view:v,key,scroll,anchor,positions,openIds:[...titleOpenIds].slice(0,1000),watchQuery,catQuery,catPage,collectionQuery,collectionPage,collectionStatus,collectionSort,showExt,detailManage,sourceBarOpen,extScope:view.type==='ext-edit'?extScope:undefined};
  }
  function gxt226ClearPanel(){
    clearTimeout(gxt226PageTimer);gxt226PageTimer=0;
    const old=history.state;if(!old?.gxt226Panel)return;
    try{const next={...old};delete next.gxt226Panel;history.replaceState(next,'',location.href);}catch{}
  }
  function gxt226SavePanel(force=false){
    if(gxt222Leaving||root?.style.display!=='flex')return;
    if(!GXT226_PAGE_VIEWS.has(view.type)){gxt226ClearPanel();return;}
    if(!force&&gxt222ViewKey(history.state?.gxt226Panel?.snapshot?.view)===gxt222ViewKey(view)&&Date.now()-gxt226LastPageAt<500){gxt226SchedulePanel();return;}
    const snapshot=gxt222Snapshot();if(!snapshot)return;
    try{const next={...history.state,gxt226Panel:{origin:location.origin,path:location.pathname+location.search,snapshot}};history.replaceState(next,'',location.href);gxt226LastPageAt=Date.now();}catch{}
  }
  function gxt226SchedulePanel(){
    clearTimeout(gxt226PageTimer);gxt226PageTimer=setTimeout(()=>{gxt226PageTimer=0;gxt226SavePanel(true);},280);
  }
  function gxt226RestorePanel(){
    const saved=history.state?.gxt226Panel;
    if(!saved||saved.origin!==location.origin||saved.path!==location.pathname+location.search||!GXT226_PAGE_VIEWS.has(saved.snapshot?.view?.type)||pageNeedsHands())return false;
    if(root?.style.display==='flex')return false;
    gxt222ResumeSnapshot(saved.snapshot);return true;
  }
  function gxt222ClearHistory(){
    const old=history.state;if(!old?.gxt222Read)return;
    try{const next={...old};delete next.gxt222Read;history.replaceState(next,'',location.href);}catch{}
  }
  function gxt222WriteHistory(snapshot,url=location.href){
    if(!snapshot)return;
    try{const next={...history.state,gxt222Read:{at:Date.now(),origin:location.origin,path:location.pathname+location.search,snapshot}};delete next.gxtHomeOpen;delete next.gxtSingleUnread;delete next.gxtUnreadReturn;history.replaceState(next,'',url);}catch{}
  }
  function gxt222UpdateHistory(force=false){
    if(!history.state?.gxt222Read||gxt222Leaving||root?.style.display!=='flex')return;
    const old=history.state.gxt222Read.snapshot;
    if(gxt222ViewKey(view)!==gxt222ViewKey(old?.view)){gxt222ClearHistory();return;}
    if(!force&&Date.now()-gxt222LastHistoryAt<800)return;gxt222LastHistoryAt=Date.now();gxt222WriteHistory(gxt222Snapshot());
  }
  function gxt222ResumeSnapshot(s){
    const state=loadState();view=gxt222RestoreView(s.view,state);
    watchQuery=typeof s.watchQuery==='string'?s.watchQuery:'';catQuery=typeof s.catQuery==='string'?s.catQuery:'';catPage=Math.max(0,Number(s.catPage)||0);
    collectionQuery=typeof s.collectionQuery==='string'?s.collectionQuery:'';collectionPage=Math.max(0,Number(s.collectionPage)||0);
    collectionStatus=typeof s.collectionStatus==='string'?s.collectionStatus:'all';collectionSort=typeof s.collectionSort==='string'?s.collectionSort:'recent';
    showExt=!!s.showExt;detailManage=!!s.detailManage;sourceBarOpen=!!s.sourceBarOpen;if(s.extScope==='entry'||s.extScope==='global')extScope=s.extScope;
    onlyNew=view.type==='detail'&&view.siteTab==='new';
    titleOpenIds.clear();for(const id of s.openIds||[])if(typeof id==='string')titleOpenIds.add(id);
    scrollPositions.clear();for(const pair of s.positions||[])if(Array.isArray(pair)&&typeof pair[0]==='string')scrollPositions.set(pair[0],Math.max(0,Number(pair[1])||0));
    const key=view.type==='unread'?unreadScrollKey(view.unreadPage):gxt222ViewKey(view);
    const offset=key===s.key?Math.max(0,Number(s.scroll)||0):0;
    scrollPositions.set(key,offset);renderedViewKey='';forceScrollTop=false;
    openPanel();
    if((offset||s.anchor)&&bodyEl){
      const target=view,element=bodyEl;
      // Restore a visible row anchor when the asynchronously loaded pictures
      // change heights. Stop as soon as the user touches or scrolls deliberately.
      let touched=false,restoredTimer=0;
      const cancel=()=>{touched=true;clearTimeout(restoredTimer);};
      for(const event of ['touchstart','pointerdown','wheel'])element.addEventListener(event,cancel,{once:true,passive:true});
      const retry=()=>{
        if(touched||view!==target||root?.style.display!=='flex')return;
        if(s.anchor?.id){try{const row=element.querySelector('[data-open-key="'+CSS.escape(s.anchor.id)+'"]');if(row){const delta=row.getBoundingClientRect().top-element.getBoundingClientRect().top-(Number(s.anchor.delta)||0);if(Math.abs(delta)>2)element.scrollTop+=delta;return;}}catch{}}
        if(element.scrollTop<offset)element.scrollTop=offset;
      };
      const imageLoaded=()=>{clearTimeout(restoredTimer);restoredTimer=setTimeout(retry,120);};
      element.addEventListener('load',imageLoaded,true);
      element.scrollTop=offset;retry();
      for(const ms of [450,1500,3500,7000,12000])setTimeout(retry,ms);
      setTimeout(()=>{retry();for(const event of ['touchstart','pointerdown','wheel'])element.removeEventListener(event,cancel);element.removeEventListener('load',imageLoaded,true);clearTimeout(restoredTimer);},15000);
    }
  }
  function gxt222TokenFromPage(){
    if(location.hash.startsWith(GXT222_READ_PREFIX))return location.hash.slice(GXT222_READ_PREFIX.length);
    try{return sessionStorage.getItem(GXT222_READ_KEY)||'';}catch{return '';}
  }
  function gxt222HasResume(){
    return !!gxt222TokenFromPage()||!!history.state?.gxt222Read;
  }
  function gxt222TicketValid(ticket,token,origin,now=Date.now()){
    let same=false;try{const a=new URL(ticket?.origin),b=new URL(origin);same=a.hostname.replace(/^www\./,'')===b.hostname.replace(/^www\./,'')&&a.port===b.port&&(a.protocol===b.protocol||a.protocol==='http:'&&b.protocol==='https:');}catch{}
    return !!(same&&ticket&&ticket.token===token&&/^[a-z0-9-]{15,180}$/i.test(token)&&ticket.expires>now&&ticket.snapshot?.view&&GXT222_VIEWS.has(ticket.snapshot.view.type));
  }
  function gxt222RestoreRead(force=false){
    const token=gxt222TokenFromPage();
    if(token){
      let ticket;try{ticket=GM_getValue(GXT222_READ_KEY,null);}catch{}
      if(!gxt222TicketValid(ticket,token,location.origin)){
        try{sessionStorage.removeItem(GXT222_READ_KEY);}catch{}
        if(location.hash.startsWith(GXT222_READ_PREFIX)){try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}toast('页面接续凭证已过期或目标站发生变化，请打开导航');}
        return false;
      }
      if(pageNeedsHands()){
        try{sessionStorage.setItem(GXT222_READ_KEY,token);}catch{}
        // Let the site's human verification remain visible, then resume.
        clearTimeout(gxt222WaitTimer);gxt222WaitTimer=setTimeout(()=>gxt222RestoreRead(true),1500);return true;
      }
      try{GM_setValue(GXT222_READ_KEY,null);}catch{}try{sessionStorage.removeItem(GXT222_READ_KEY);}catch{}
      gxt222Restored=true;
      gxt222WriteHistory(ticket.snapshot,location.pathname+location.search);
      gxt222ResumeSnapshot(ticket.snapshot);
      toast('已到 '+location.hostname+'，继续原页面');
      return true;
    }
    const saved=history.state?.gxt222Read;
    if((!gxt222Restored||force)&&saved&&Date.now()-Number(saved.at)<GXT222_READ_TTL&&saved.origin===location.origin&&saved.path===location.pathname+location.search&&saved.snapshot?.view){
      if(pageNeedsHands())return false;
      gxt222Restored=true;gxt222ResumeSnapshot(saved.snapshot);return true;
    }
    return false;
  }
  function gxt222Navigate(raw,operation,node,automatic=true){
    if(gxt222Leaving||root?.style.display!=='flex'||!GXT222_VIEWS.has(view.type)||scanning||handoffBusy||foreignLease())return false;
    const target=gxt222Target(raw);if(!target)return false;
    const u=new URL(target);
    if(u.origin===location.origin)return false;
    if(automatic&&(view.gxt222AutoTried||collectionBusy||collectionBatch||document.getElementById('gxt-221-modal')||document.getElementById('gxt-221-viewer')||document.activeElement?.matches?.('input,textarea,select,[contenteditable]')||window.getSelection()?.toString().trim()))return false;
    if(automatic&&node&&!gxt222Visible(node))return false;
    // Never hop while a user has unsaved read-state changes.
    try{flushPendingReads();if(pendingReads.size)return false;}catch{return false;}
    const previous=view.gxt222AutoTried;view.gxt222AutoTried=true;
    const snapshot=gxt222Snapshot();if(!snapshot){view.gxt222AutoTried=previous;return false;}
    const token=leaseToken();
    try{
      GM_setValue(GXT222_READ_KEY,{token,origin:u.origin,expires:Date.now()+GXT222_READ_TTL,snapshot});
      gxt222WriteHistory(snapshot);
      u.hash=GXT222_READ_PREFIX+token;
      gxt222Leaving=true;toast((operation==='manual'?'切换站点':'跨站'+operation+'失败，尝试切换')+' · '+u.hostname+' · 保留原页面');
      const before=location.href;location.assign(u.href);
      setTimeout(()=>{if(gxt222Leaving&&location.href===before&&root?.style.display==='flex'){gxt222Leaving=false;toast('未能自动跳转，可使用切换并继续');if(node?.isConnected)gxt222Failure(node,target,operation,{code:'NETWORK',message:'浏览器未执行跳转'});}},3500);return true;
    }catch{gxt222Leaving=false;view.gxt222AutoTried=previous;return false;}
  }
  function gxt222FollowSelectedSource(scope){
    // A user selecting a source is an explicit request, so enter it directly.
    if(!['cat','detail','scans','home'].includes(view.type))return;
    const state=loadState(),entry=view.type==='detail'&&entryByKey(state,view.key);
    if(entry&&entry.region!==scope)return;
    if(view.type==='cat'&&categoryOf(view.catId)?.region!==scope)return;
    const url=entry?entrySiteUrl(state,entry):scanSourceHome(scope,state);
    if(!url||onScanSource(scope,state))return;
    const saved=entry&&sourcePageUrl(state,entry);
    const origin=raw=>{try{return new URL(raw).origin;}catch{return '';}};
    return gxt222Navigate(saved&&origin(saved)===origin(url)?saved:url,'manual',null,false);
  }
  function gxt222Visible(node){
    if(!node?.isConnected||!bodyEl?.contains(node)||document.hidden)return false;
    const rect=node.getBoundingClientRect(),body=bodyEl.getBoundingClientRect();
    // A failed background/off-screen prefetch must not move the user's page.
    return rect.height>0&&rect.bottom>body.top&&rect.top<body.bottom;
  }
  function gxt222Actionable(err){
    const code=err?.code||'';
    return ['CROSS_ORIGIN','NETWORK','VERIFY','TIMEOUT','IMAGE'].includes(code)||code==='HTTP'&&/\b(?:401|403|429|5\d\d)\b/.test(err?.message||'');
  }
  function gxt222MaybeNavigate(url,operation,err,node){
    return err?.code!=='VERIFY'&&gxt222Actionable(err)&&gxt222Navigate(url,operation,node,true);
  }
  function gxt222SlotItem(slot){
    const row=slot?.closest?.('[data-unread-row],[data-review-row]');
    const id=slot?.getAttribute?.('data-unread-preview')||row?.dataset.unreadRow||row?.dataset.reviewRow;
    return id?loadState().items[id]:null;
  }
  function gxt222Reason(err){
    const code=err?.code||'';
    if(code==='VERIFY')return '网站需要验证、登录或暂时限流';
    if(code==='CROSS_ORIGIN')return '浏览器限制跨站请求';
    if(code==='NETWORK')return '跨站请求失败，网络或站点限制可能导致';
    if(code==='TIMEOUT')return '请求超时';
    if(code==='IMAGE')return '图片源加载失败，可能是网络或防盗链';
    if(code==='SEARCH_REDIRECT')return '网站返回了不同搜索页面';
    if(code==='PARSE')return '网站页面结构无法识别';
    return String(err?.message||'读取失败').slice(0,160);
  }
  function gxt222Failure(slot,url,operation,err){
    if(!slot?.isConnected)return;
    slot.dataset.gxt222Failed='1';
    const target=gxt222Target(url),different=target&&new URL(target).origin!==location.origin;
    const note=document.createElement('div');note.className='gxt-source-note';
    note.textContent=operation+'读取失败：'+gxt222Reason(err)+(different?' · 当前 '+location.hostname+'，目标 '+new URL(target).hostname:target?' · 已在目标站':'');
    const bar=document.createElement('div');bar.className='gxt-btn-row';
    const button=(label,action,href='')=>{const b=document.createElement('button');b.type='button';b.className='gxt-btn';b.textContent=label;b.dataset.action=action;if(href)b.dataset.url=href;bar.append(b);};
    button('重试','read-retry',target||url||'');
    if(different)button('切换并继续','read-handoff',target);
    if(target&&err?.code==='VERIFY')button('打开验证页','open-url',target);
    else if(target)button('查看原页','open-url',target);
    slot.replaceChildren(note,bar);
  }
  function gxt222ReadFailure(slot,url,operation,err){
    if(!gxt222MaybeNavigate(url,operation,err,slot))gxt222Failure(slot,url,operation,err);
  }
  function gxt222MagnetFailure(node,url,err){
    const parent=node?.parentElement;if(!parent||!node.isConnected)return;
    let note=parent.querySelector('[data-gxt222-magnet-fail]');if(!note){note=document.createElement('div');note.dataset.gxt222MagnetFail='1';parent.appendChild(note);}
    gxt222Failure(note,url,'磁力',err);
  }
  function gxt222Retry(button){
    const area=button.closest('[data-gxt222-magnet-fail]');
    if(area){
      const node=area.parentElement?.querySelector('button.gxt-magnet-button');
      if(node){area.remove();node.disabled=false;node.classList.remove('gxt-115-unavailable');node.dataset.magnetWait='1';node.textContent='查磁力';void fetchOneMagnet(node);return;}
    }
    const slot=button.closest('[data-unread-preview],.gxt-unread-preview,[data-feed-preview]');
    if(slot){
      const it=gxt222SlotItem(slot);
      if(it?.fullId){slot.setAttribute('data-unread-preview',it.fullId);previewSearchDocs.delete(titleKey(it.title));}
      delete slot.dataset.gxt222Failed;slot.textContent='预览加载中…';
      if(slot.hasAttribute('data-feed-preview'))void startFeedPreviews();else void startUnreadPreviews();
      return;
    }
    if(view.type==='detail'&&view.siteTab==='sites'){void fillSiteFeeds(entryByKey(loadState(),view.key));return;}
    render();
  }

  function openEntryIfRequested(){
    if(gxt222RestoreRead())return;
    if(location.hash.startsWith(SCAN_LAUNCH_PREFIX)){
      const scope=consumeScanLaunch(location.hash,scopeHere(),loadState());
      try{history.replaceState(history.state,'',location.pathname+location.search+ENTRY_HASH);}catch{}
      view={type:'scans'};watchQuery='';openPanel();
      if(scope)void scanRequested('resume',null,scope).catch(err=>{toast('自动接续失败：'+err.message);refreshLeaseView();});
      else toast('扫描启动凭证已失效，请手动选择区域继续');
      return;
    }
    if(restoreListReturn())return;
    if(gxt226RestorePanel())return;
    // Browser reload keeps this history entry, but destroys the injected panel.
    // Restore only an explicitly visible home, never open a panel on a fresh page.
    if(history.state?.gxtHomeOpen===true&&root?.style.display!=='flex'){
      view={type:'home'};watchQuery='';openPanel();return;
    }
    if(history.state?.gxtSingleUnread&&restoreSingleUnread())return;
    if(location.hash===ENTRY_HASH&&!(root?.style.display==='flex'&&view.type==='unread')){view={type:'home'};watchQuery='';openPanel();}
  }
  let nativeBar=null,nativeCollapsed=false,nativeMore=false,nativeSyncTimer=null,nativeFingerprint='';
  function nativeIdentity(raw){
    const url=validNavigationEntry(raw);if(!url)return null;
    const u=new URL(url),host=u.hostname.toLowerCase(),p=u.pathname;let source='',id='';
    if(/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/.test(host)){source='1337x';id=p.match(/^\/torrent\/(\d+)(?:\/[^/]+)?\/?$/)?.[1]||'';}
    else if(/(^|\.)javdb\.com$/.test(host)){source='javdb';id=p.match(/^\/v\/([A-Za-z0-9_-]+)\/?$/)?.[1]||'';}
    else if(host==='sukebei.nyaa.si'){source='sukebei';id=p.match(/^\/view\/(\d+)\/?$/)?.[1]||'';}
    else if(/(^|\.)fc2db\.com$/.test(host)){source='fc2db';}
    else if(/(^|\.)avsox\.(?:shop|click)$/.test(host)){source='avsox';id=p.match(/\/movies\/([a-z0-9]+)\/?$/i)?.[1]||'';}
    else if(/(^|\.)bt4g(?:prx)?\.(?:com|org)$/.test(host)){source='bt4g';id=(p.match(/[a-f0-9]{40}/i)||[])[0]?.toLowerCase()||'';}
    else if(/(^|\.)btsow\./.test(host)){source='btsow';id=(p.match(/[a-f0-9]{40}/i)||[])[0]?.toLowerCase()||'';}
    if(!source)return null;
    u.hash='';return {url:u.href,source,id:id?source+':'+id:'',recognized:!!id};
  }
  function sameNativeRecord(page,url){
    const other=nativeIdentity(url);if(!page||!other||other.source!==page.source)return false;
    return page.id&&other.id?page.id===other.id:page.url===other.url;
  }
  function nativeContext(state,archive,raw=location.href){
    const page=nativeIdentity(raw);if(!page)return null;
    const matches=Object.values(state.items).filter(x=>sameNativeRecord(page,x.url));
    if(matches.length>1)return null;const item=matches[0]||null;
    const matchesSaved=Object.values(archive.items).filter(x=>(item&&x.sourceId===item.fullId)||sameNativeRecord(page,x.url));
    if(matchesSaved.length>1)return null;const saved=matchesSaved[0]||null;
    if(!page.recognized&&!item&&!saved)return null;
    const keys=item?recordKeys(state,item.fullId):[];
    const context={page,item,saved,keys,title:item?.title||saved?.title||'',scope:page.source==='1337x'?'en':'jp'};context.links=sharedReferenceLinks(state,archive,context);return context;
  }
  // Read intents survive refresh, tab close and a move to another matched site.
  // sessionStorage is only a one-time import of the previous tab-local queue.
  const READ_PENDING_KEY=STORE_KEY+'_read_pending_v2';
  const OLD_READ_PENDING_KEY=STORE_KEY+'_read_pending_tab_v1';
  const pendingReads=new Map();let readRetryTimer=null,readRetryAttempts=0,readSeq=0;
  function readPendingRecord(raw){
    let seq=0;const ops=new Map(),tomb=new Map();
    const list=Array.isArray(raw)?raw:Array.isArray(raw?.ops)?raw.ops:[];
    const tombRaw=Array.isArray(raw?.tomb)?raw.tomb:isRecord(raw?.tomb)?Object.entries(raw.tomb).map(([id,n])=>({id,seq:n})):[];
    for(const x of tombRaw){
      if(typeof x?.id!=='string'||!x.id)continue;
      const n=Number(x.seq)||0;
      tomb.set(x.id,Math.max(tomb.get(x.id)||0,n));
      seq=Math.max(seq,n);
    }
    for(const x of list){
      if(typeof x?.id!=='string'||!x.id)continue;
      const at=Number(x.at)||0,opSeq=Number(x.seq)||at||0;
      if(opSeq<=(tomb.get(x.id)||0)){
        tomb.set(x.id,Math.max(tomb.get(x.id)||0,opSeq));
        seq=Math.max(seq,opSeq);
        continue;
      }
      const op={desired:x.desired!==false,seq:opSeq,at:at||Date.now()};
      const cur=ops.get(x.id);
      if(!cur||op.seq>cur.seq||(op.seq===cur.seq&&op.at>=cur.at))ops.set(x.id,op);
      seq=Math.max(seq,op.seq);
    }
    seq=Math.max(seq,Number(raw?.seq)||0);
    return {seq,ops,tomb};
  }
  function readPendingDisk(){
    let raw=null;
    try{raw=GM_getValue(READ_PENDING_KEY,null);}catch{raw=null;}
    if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch{raw=null;}}
    return readPendingRecord(raw);
  }
  function writePendingDisk(ops,seq,tomb){
    const tombList=[...(tomb||new Map())].map(([id,n])=>({id,seq:n})).sort((a,b)=>b.seq-a.seq).slice(0,500);
    const payload={seq,ops:[...ops].map(([id,op])=>({id,desired:!!op.desired,seq:op.seq,at:op.at})),tomb:tombList};
    GM_setValue(READ_PENDING_KEY,payload);
    const check=readPendingDisk();
    for(const [id,op] of ops){const actual=check.ops.get(id);if((!actual||actual.seq<op.seq||actual.seq===op.seq&&actual.desired!==op.desired)&&(check.tomb.get(id)||0)<op.seq)throw Error('已读队列尚未确认');}
    for(const item of tombList)if((check.tomb.get(item.id)||0)<item.seq&&(check.ops.get(item.id)?.seq||0)<=item.seq)throw Error('已读确认队列尚未同步');
    try{sessionStorage.removeItem(OLD_READ_PENDING_KEY);}catch{}
    return payload;
  }
  function mergePending(disk,memory){
    const tomb=new Map(disk.tomb||[]);
    const ops=new Map(disk.ops);
    for(const [id,op] of memory){
      if(!op||op.seq<=(tomb.get(id)||0))continue;
      const cur=ops.get(id);
      if(!cur||op.seq>cur.seq||(op.seq===cur.seq&&op.at>=cur.at))ops.set(id,op);
    }
    for(const [id,op] of ops)if(op.seq<=(tomb.get(id)||0))ops.delete(id);
    for(const [id,op] of ops){const n=tomb.get(id)||0;if(op.seq>=n)tomb.delete(id);}
    const seq=Math.max(disk.seq||0,...[...ops.values()].map(op=>op.seq),...tomb.values());
    return {ops,seq,tomb};
  }
  function replacePending(ops,seq){
    pendingReads.clear();
    for(const [id,op] of ops)pendingReads.set(id,op);
    readSeq=Math.max(readSeq,seq||0);
  }
  function reloadPending(){
    const disk=readPendingDisk();
    if(!disk.ops.size&&!disk.tomb.size){
      try{
        for(const x of JSON.parse(sessionStorage.getItem(OLD_READ_PENDING_KEY)||'[]')){
          if(typeof x?.id!=='string'||!x.id)continue;
          const op={desired:true,seq:Number(x.at)||Date.now(),at:Number(x.at)||Date.now()};
          const cur=disk.ops.get(x.id);
          if(!cur||op.seq>cur.seq)disk.ops.set(x.id,op);
          disk.seq=Math.max(disk.seq,op.seq);
        }
      }catch{}
      if(disk.ops.size)writePendingDisk(disk.ops,disk.seq,disk.tomb);
    }
    const merged=mergePending(disk,pendingReads);
    replacePending(merged.ops,merged.seq);
  }
  function persistPendingReads(){
    const merged=mergePending(readPendingDisk(),pendingReads);
    const seq=Math.max(merged.seq,readSeq);
    writePendingDisk(merged.ops,seq,merged.tomb);
    replacePending(merged.ops,seq);
  }
  function dropConfirmedReads(done){
    const merged=mergePending(readPendingDisk(),pendingReads);
    for(const op of done){
      const cur=merged.ops.get(op.id);
      if(cur&&cur.seq<=op.seq&&!!cur.desired===!!op.desired){
        merged.ops.delete(op.id);
        merged.tomb.set(op.id,Math.max(merged.tomb.get(op.id)||0,op.seq));
      }
    }
    if(merged.tomb.size>500)merged.tomb=new Map([...merged.tomb].sort((a,b)=>b[1]-a[1]).slice(0,500));
    const seq=Math.max(merged.seq,readSeq,...merged.tomb.values());
    writePendingDisk(merged.ops,seq,merged.tomb);
    replacePending(merged.ops,seq);
  }
  function enqueueRead(id,desired){
    if(!id)return null;
    reloadPending();
    if(pendingReads.size>=500&&!pendingReads.has(id))throw new Error('待保存已读过多，请先等待同步');
    const disk=readPendingDisk();
    const seq=Math.max(readSeq,disk.seq,disk.tomb.get(id)||0)+1;
    const op={desired:!!desired,seq,at:Date.now()};
    pendingReads.set(id,op);
    readSeq=seq;
    try{persistPendingReads();gxt226ReadIssue='';}catch(err){gxt226ReadIssue='已读进度正在等待保存，请先不要关闭页面。';scheduleReadRetry();toast(gxt226ReadIssue);}
    return pendingReads.get(id)||op;
  }
  try{reloadPending();}catch{}
  function gxt226StampRead(it,at,seq){
    if(!it)return;
    it.readStampAt=Number(at)||Date.now();it.readStampSeq=Number(seq)||0;
  }
  function gxt226ReadSuperseded(it,op){
    return !!it&&(Number(it.readStampAt)>Number(op.at)||Number(it.readStampAt)===Number(op.at)&&Number(it.readStampSeq)>=Number(op.seq));
  }
  function applyReadChange(state,id,desired,auto=false,prepared=null,op=null,changedIds=null){
    const it=state.items[id];if(!it)return false;
    if(it.monitorReview){if(auto)return false;throw new Error('此记录仍待确认，请先在监控待确认中处理');}
    if(desired){
      const group=unreadGroupFor(state,id,prepared);
      if(!auto&&!it.seen&&!group.includes(id))group.push(id);
      if(!group.length)return false;
      const token=group.length>1?leaseToken():'';
      for(const memberId of group){
        const member=state.items[memberId];member.nativeReadUndo=!!member.isNew;member.seen=true;member.isNew=false;
        if(op)gxt226StampRead(member,op.at,op.seq);changedIds?.add(memberId);
        delete member.nativeReadGroup;delete member.nativeReadBatch;if(token)member.nativeReadBatch=token;
      }
      if(token)state.items[group[0]].nativeReadGroup={token,ids:[...group]};
      return true;
    }
    if(!it.seen)return false;
    const token=it.nativeReadBatch,batch=token?Object.values(state.items).find(x=>x.nativeReadGroup?.token===token)?.nativeReadGroup:null;
    if(batch&&batch.token===token&&Array.isArray(batch.ids)){
      for(const memberId of batch.ids){
        const member=state.items[memberId];if(!member||member.monitorReview||!member.seen||member.nativeReadBatch!==token)continue;
        member.seen=false;member.isNew=member.nativeReadUndo===true;
        if(op)gxt226StampRead(member,op.at,op.seq);changedIds?.add(memberId);
        delete member.nativeReadUndo;delete member.nativeReadBatch;delete member.nativeReadGroup;
      }
    }else{it.seen=false;it.isNew=it.nativeReadUndo===true;delete it.nativeReadUndo;delete it.nativeReadBatch;delete it.nativeReadGroup;if(op)gxt226StampRead(it,op.at,op.seq);changedIds?.add(id);}
    return true;
  }
  function readBusy(){return scanning||!!activeLeaseId||handoffBusy||!!foreignLease()||readStateSnapshot().blocked;}
  function scheduleReadFlush(){
    readRetryAttempts=0;
    if(unreadScrollTimer!==null||!pendingReads.size)return;
    unreadScrollTimer=setTimeout(()=>{unreadScrollTimer=null;flushPendingReads();},450);
  }
  function scheduleReadRetry(){
    if(readRetryTimer!==null||!pendingReads.size||readRetryAttempts>=8)return;
    readRetryTimer=setTimeout(()=>{readRetryTimer=null;readRetryAttempts++;flushPendingReads();},1800);
  }
  function queueRead(id){
    const op=enqueueRead(id,true);
    scheduleReadFlush();
    return op?'queued':'unchanged';
  }
  function flushPendingReads(opts){
    const closing=!!opts?.closing;
    try{reloadPending();}catch(err){console.warn('[gxt] read queue',err);}
    if(!pendingReads.size)return;
    if(!closing&&document.hidden){scheduleReadRetry();return;}
    if(readBusy()){if(!closing)scheduleReadRetry();return;}
    const ops=[...pendingReads].map(([id,op])=>({id,desired:!!op.desired,seq:op.seq,at:op.at})).sort((a,b)=>a.seq-b.seq||a.at-b.at);
    let state=null;
    try{
      state=loadState();
      const prepared=buildUnreadGroupIndex(state);
      let changed=false;
      const applied=[],writing=[],changedIds=new Set();
      for(const op of ops){
        const current=pendingReads.get(op.id);
        if(!current||current.seq!==op.seq||!!current.desired!==op.desired)continue;
        const it=state.items[op.id];
        if(!it){applied.push(op);continue;}
        if(gxt226ReadSuperseded(it,op)||it.seen===op.desired&&(!op.desired||!unreadGroupFor(state,op.id,prepared).length)){applied.push(op);continue;}
        try{
          if(applyReadChange(state,op.id,op.desired,false,prepared,op,changedIds)){
            changed=true;
            if(state.items[op.id]&&state.items[op.id].seen===op.desired){applied.push(op);writing.push(op);}
          }
        }catch(err){console.warn('[gxt] read apply',err);}
      }
      if(changed){
        reloadPending();
        for(const op of writing){
          const current=pendingReads.get(op.id);
          if(!current||current.seq!==op.seq||!!current.desired!==op.desired){
            stateTurn=null;
            if(!closing)scheduleReadRetry();
            return;
          }
        }
        saveState(state);gxt226RecordReadLedger(state,changedIds);
      }
      const fresh=changed?loadState():state;
      reloadPending();
      const confirmed=applied.filter(op=>{
        const current=pendingReads.get(op.id);
        if(!current||current.seq!==op.seq||!!current.desired!==op.desired)return false;
        const it=fresh.items[op.id];
        return !it||it.seen===op.desired||gxt226ReadSuperseded(it,op);
      });
      if(!confirmed.length){if(!closing)scheduleReadRetry();return;}
      dropConfirmedReads(confirmed);
      if(!pendingReads.size){readRetryAttempts=0;if(!gxt226ReadIssue.startsWith('已读主库已保存'))gxt226ReadIssue='';}
      if(!closing&&changed)toast(confirmed.some(op=>op.desired)?'已标为已读':'已撤销已读');
      if(pendingReads.size&&!closing)scheduleReadRetry();
      if(root&&root.style.display==='flex'){try{render();}catch(err){console.warn('[gxt] read render',err);}}else if(!closing&&changed){try{nativeRowsDone='';refreshNativeRows();}catch{}}
    }catch(err){
      stateTurn=null;
      console.warn('[gxt] read retry',err);
      gxt226ReadIssue='已读保存尚未完成，正在等待同步；不要重复清空或重建底库。';
      if(!closing)scheduleReadRetry();
    }
  }
  function setRecordRead(id,desired,auto=false){
    const state=loadState(),it=state.items[id];if(!it)return 'unchanged';
    if(auto&&(it.monitorReview||!unreadGroupFor(state,id).length))return 'unchanged';
    if(it.monitorReview)throw new Error('此记录仍待确认，请先在监控待确认中处理');
    reloadPending();
    const pending=pendingReads.get(id);
    if(it.seen===!!desired&&(!desired||!unreadGroupFor(state,id).length)&&(!pending||pending.desired===!!desired))return 'unchanged';
    const queued=enqueueRead(id,!!desired);
    if(!queued)return 'unchanged';
    if(!readBusy())scheduleReadFlush();
    else scheduleReadRetry();
    return 'queued';
  }
  function markOpenedRead(id){return setRecordRead(id,true,true);}
  function gxt241OpenedRecord(id,url){
    try{
      const state=loadState();
      const page=url?nativeIdentity(url):null;
      const hash=validMagnetUri(url)?scanExactHash({url}):'';
      const matches=id&&state.items[id]?[id]:page&&page.recognized?Object.keys(state.items).filter(k=>sameNativeRecord(page,state.items[k].url)):hash?Object.keys(state.items).filter(k=>scanExactHash(state.items[k])===hash):[];
      for(const k of matches)if(!state.items[k]?.monitorReview)markOpenedRead(k);
    }catch(err){console.warn('[gxt] auto-read',err);}
  }
  let gxt241DetailVisit='';
  function gxt241NativeDetailRead(){
    if(document.hidden||root?.style.display==='flex')return;
    const page=nativeIdentity(location.href),key=page?.recognized?page.id:'';
    if(key===gxt241DetailVisit)return;
    gxt241DetailVisit=key;
    if(key)gxt241OpenedRecord('',page.url);
  }
  function nativeRead(id,desired){return setRecordRead(id,desired===undefined?!loadState().items[id]?.seen:desired);}
  function reportReadResult(result,desired){
    if(result==='queued'&&readBusy())toast(desired?'已记下已读，写入完成前仍显示未读':'已记下撤销，写入完成前不会改成未读');
    else if(result==='saved')toast(desired?'已标为已读':'已撤销已读');
  }
  function nativeBookmark(context,archive){
    if(context.saved)return context.saved;
    if(!context.item||!context.keys.length)return null;
    const now=Date.now(),id=leaseToken(),item=context.item;
    archive.items[id]={id,title:collectionText(item.title,500)||'未命名资料',url:validNavigationEntry(item.url),date:collectionText(item.date,100),location:'',note:'',keys:[...new Set(context.keys)].slice(0,200),sourceId:item.fullId,cover:'',status:'pending',addedAt:now,updatedAt:now};
    return archive.items[id];
  }
  function rememberNativeReturn(url){
    if(view.type!=='record')return;
    const page=nativeIdentity(url),p=view.parent;if(!page||!p||!['detail','collection','collection-key','unread','recent'].includes(p.type))return;
    const key=JSON.stringify([p.type,p.key||'',p.catId||'',p.id||'',p.kind||'']);
    const entry={url:page.url,id:page.id,type:p.type,key:p.key||'',catId:p.catId||'',scroll:Math.max(0,Number(scrollPositions.get(key))||0),at:Date.now()};
    const old=GM_getValue(NATIVE_RETURN_KEY,[]),list=Array.isArray(old)?old:[];
    GM_setValue(NATIVE_RETURN_KEY,[entry,...list.filter(x=>isRecord(x)&&x.url!==entry.url&&(!entry.id||x.id!==entry.id))].slice(0,50));
  }
  function nativeReturn(context,state){
    const list=GM_getValue(NATIVE_RETURN_KEY,[]),entry=Array.isArray(list)&&list.find(x=>isRecord(x)&&Date.now()-Number(x.at)<86400000&&sameNativeRecord(context.page,x.url));
    if(entry&&['detail','collection','collection-key','unread','recent'].includes(entry.type)&& (entry.type!=='detail'&&entry.type!=='collection-key'||entryByKey(state,entry.key))){
      view={type:entry.type,key:entry.key||'',catId:entry.catId||''};
      const k=JSON.stringify([view.type,view.key||'',view.catId||'','','']);
      scrollPositions.set(k,Math.max(0,Number(entry.scroll)||0));renderedViewKey='';openPanel();return;
    }
    view=context.keys.length?{type:'detail',key:context.keys[0]}:{type:'collection'};openPanel();
  }
  function nativeDraft(context,desiredStatus='pending'){
    if(scanning||collectionBusy)return toast('请等待当前操作结束');
    const draft={title:collectionText(context.title||document.title,500),url:context.page.url,date:collectionText(context.item?.date,100),keys:context.keys,status:desiredStatus};
    view={type:'collection-edit',key:'',id:'',native:true,draft};openPanel();
  }
  function sharedReferenceLinks(state,archive,context){
    const scope=context.scope==='jp'?'jp':'en',explicit=archive.referenceLinks?.[scope]||[];
    const out=[],names=new Set(),urls=new Set();
    function add(x){
      const url=validReferenceTemplate(x.url||x.template),name=collectionText(x.name,35),label=name.toLowerCase();
      if(!url||!name||names.has(label)||urls.has(url)||out.length>=6)return;
      names.add(label);urls.add(url);out.push({name,url});
    }
    // User-maintained templates only: do not repurpose built-in or person-only presets.
    const keys=(context.keys||[]).filter(k=>entryByKey(state,k)?.region===scope);
    const categories=[...new Set([...keys.map(k=>entryByKey(state,k)?.catId),...CATS.filter(c=>c.region===scope).map(c=>c.id)].filter(Boolean))];
    const inherited=[...keys.flatMap(k=>state.external.entries?.[k]||[]),...categories.flatMap(k=>state.external.categories?.[k]||[])].filter(x=>isRecord(x)&&x.kind==='自定义'&&validReferenceTemplate(x.template)?.includes(REFERENCE_TOKEN));
    for(const x of explicit.filter(x=>x.url.includes(REFERENCE_TOKEN)))add(x);
    for(const x of inherited)add(x);
    for(const x of explicit.filter(x=>!x.url.includes(REFERENCE_TOKEN)))add(x);
    return out;
  }
  function normalizeSearchSites(rows){
    const out=[],names=new Set(),urls=new Set();
    for(const x of rows||[]){
      const name=collectionText(x?.name,35),url=validReferenceTemplate(x?.url||x?.template);
      if(!name||!url||names.has(name.toLowerCase())||urls.has(url)||out.length>=30)continue;
      names.add(name.toLowerCase());urls.add(url);out.push({name,url});
    }
    return out;
  }
  function defaultSearchSites(scope){
    return [
      {name:'BTSOW',url:'https://btsow.garden/search/{keyword}'},
      {name:'BT4G',url:'https://bt4gprx.com/search?q={keyword}&orderby=time'},
      {name:'Knaben',url:'https://knaben.org/search/{keyword}/0/1/date'},
      ...(scope==='jp'?[{name:'Sukebei',url:'https://sukebei.nyaa.si/?f=0&c=0_0&q={keyword}&s=time&o=desc'},{name:'JavDB',url:'https://javdb.com/search?f=all&q={keyword}&sb=1'}]:[])
    ];
  }
  function configuredSearchSites(state,archive,scope,keys=[]){
    scope=scope==='jp'?'jp':'en';
    if(Array.isArray(archive.searchSites?.[scope]))return archive.searchSites[scope];
    // Existing custom sites are retained on upgrade and shown alongside presets.
    return normalizeSearchSites([...sharedReferenceLinks(state,archive,{scope,keys}),...defaultSearchSites(scope)]);
  }
  function searchScope(source,element){
    if(['javdb','sukebei','avsox','fc2db'].includes(source))return 'jp';
    if(source==='1337x')return 'en';
    const row=element?.closest?.('[data-unread-row]');
    const item=row&&loadState().items[row.dataset.unreadRow];
    if(item?.region)return item.region==='jp'?'jp':'en';
    const entry=view?.key&&entryByKey(loadState(),view.key);
    if(element?.closest?.('#gxt-root')){if(entry)return entry.region==='jp'?'jp':'en';if(view?.catId)return categoryOf(view.catId)?.region==='jp'?'jp':'en';}
    return isJpSite()||isSukebeiSite()||isAvsoxSite()||isFc2dbSite()?'jp':'en';
  }
  function referenceForRecord(state,archive,x){
    const keys=x.keys||recordKeys(state,x.fullId||x.sourceId||'');
    const region=x.region||entryByKey(state,keys[0])?.region||nativeIdentity(x.url)?.source;
    const watched=entryByKey(state,keys[0]);
    const scope=watched?.region||(region==='jp'||['javdb','fc2db','sukebei','avsox'].includes(region)?'jp':'en');
    return {scope,keys,title:x.title||'',links:configuredSearchSites(state,archive,scope,keys)};
  }
  function openReferenceSettings(scope,keys=[],native=false){
    const a=loadCollection(),region=scope==='jp'?'jp':'en',rows=configuredSearchSites(loadState(),a,region,keys).map(x=>({...x}));
    if(rows.length<30)rows.push({name:'',url:''});
    view={type:'reference-settings',scope:region,keys,native,parent:view,draft:rows};openPanel();
  }
  function referenceDraftFromUI(){
    return [...root.querySelectorAll('[data-gxt-ref-row]')].map(el=>({name:el.querySelector('[data-ref-name]')?.value||'',url:el.querySelector('[data-ref-url]')?.value||''}));
  }
  function referenceSettingsHtml(state,archive,v){
    return `<div class="gxt-note">自动搜索与手动选词共用此处站点。按地区配置，顺序即按钮顺序。{keyword} 代表搜索词；原有分类专用链接仍在关注管理中。</div>
    ${v.draft.map((x,i)=>`<div class="gxt-link-row" data-gxt-ref-row><label class="gxt-collect-field">站点名称<input data-ref-name value="${esc(x.name)}" maxlength="35"></label><label class="gxt-collect-field">搜索地址<input data-ref-url value="${esc(x.url)}" maxlength="2048" placeholder="https://example.org/search?q={keyword}"></label><div class="gxt-btn-row"><button class="gxt-btn" data-action="reference-row-up" data-index="${i}" ${i===0?'disabled':''}>上移</button><button class="gxt-btn" data-action="reference-row-down" data-index="${i}" ${i===v.draft.length-1?'disabled':''}>下移</button><button class="gxt-btn red" data-action="reference-row-delete" data-index="${i}">移除</button></div></div>`).join('')}
    <div class="gxt-btn-row">${v.draft.length<30?'<button class="gxt-btn green" data-action="reference-row-add">＋ 添加站点</button>':''}<button class="gxt-btn blue" data-action="reference-save">保存设置</button></div>`;
  }
  function leaveReferenceSettings(){const v=view;view=v.parent||{type:'home'};if(v.native){closePanel();refreshNativeToolbar();refreshNativeRows();}else render();}
  function recordReferencesHtml(state,archive,x){
    const c=referenceForRecord(state,archive,x);
    return `<div class="gxt-section">资料检索</div><div class="gxt-ext-wrap">${c.links.map((l,i)=>`<button class="gxt-ext" data-action="record-reference" data-index="${i}" data-ref-url="${esc(l.url)}">${esc(referenceLabel(l))}</button>`).join('')}</div>`;
  }
  function nativeAction(event){
    const button=event.target.closest('[data-native-action]');if(!button||button.disabled)return;const action=button.dataset.nativeAction;
    try{
      const state=loadState(),archive=loadCollection(),context=nativeContext(state,archive);if(!context)return refreshNativeToolbar();
      if(action==='collapse'){nativeCollapsed=!nativeCollapsed;nativeMore=false;}
      else if(action==='more'){nativeMore=!nativeMore;nativeCollapsed=false;}
      else if(action==='return'){nativeReturn(context,state);return;}
      else if(action==='external-settings'){view={type:'ext-settings'};openPanel();return;}
      else if(action==='reference-edit'){openReferenceSettings(context.scope,context.keys,true);return;}
      else if(action==='reference-open'){const link=button.dataset.refUrl?context.links.find(x=>x.url===button.dataset.refUrl):context.links[Number(button.dataset.index)];if(link)openReference(link,context.title||document.title);return;}
      else if(action==='copy'){void copyText(context.title||document.title,'已复制资料标题');return;}
      else if(action==='local-search'){resetCollectionFilters();collectionQuery=context.title||document.title;view={type:'collection'};openPanel();return;}
      else if(action==='read'){if(context.item){const desired=button.dataset.active!=='1';reportReadResult(nativeRead(context.item.fullId,desired),desired);}}
      else if(action==='save'){
        if(context.saved){if(!confirm('取消此条收藏？不会删除扫描库或实际文件。'))return;delete archive.items[context.saved.id];saveCollection(archive);toast('已取消收藏');}
        else{const x=nativeBookmark(context,archive);if(!x){nativeDraft(context);return;}saveCollection(archive);toast('已收藏，关联 '+x.keys.length+' 项关注');}
      }else if(action==='saved'||action==='broken'){
        const x=context.saved||nativeBookmark(context,archive);if(!x){nativeDraft(context,action);return;}x.status=action;x.updatedAt=Date.now();saveCollection(archive);toast(COLLECTION_STATUS[action]);
      }else if(action==='edit'){
        if(!context.saved){nativeDraft(context);return;}
        view={type:'collection-edit',key:'',id:context.saved.id,native:true};openPanel();return;
      }
      refreshNativeToolbar();refreshNativeRows();refreshNativePanel();
    }catch(err){toast(err.message||'操作失败');}
  }
  const nativeRows=new Map();
  function rowIdentityKey(page){return page?.id||page?.url||'';}
  function unreadTitleKey(title){
    return String(title||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
  }
  function markNativeUnread(candidates){
    let state;
    try{state=loadState();}catch{return;}
    const unread=new Set();
    for(const it of Object.values(state.items||{})){
      if(!it||it.seen||!it.isNew)continue;
      const page=nativeIdentity(it.url);
      const key=rowIdentityKey(page);
      if(key)unread.add(key);
      const title=unreadTitleKey(it.title);
      if(title.length>=8)unread.add('title:'+title);
    }
    for(const c of candidates||[]){
      const page=nativeIdentity(c.url);
      const key=rowIdentityKey(page);
      const title=unreadTitleKey(c.title);
      const on=!!((key&&unread.has(key))||(title.length>=8&&unread.has('title:'+title)));
      const row=c.titleEl?.closest?.('tr')||c.card;
      if(row){
        if(on)row.setAttribute('data-gxt-unread','1');
        else row.removeAttribute('data-gxt-unread');
        if(on){
          row.style.setProperty('border-color','#e11d48','important');
          row.style.setProperty('box-shadow','inset 4px 0 0 #e11d48','important');
        }else{
          row.style.removeProperty('border-color');
          row.style.removeProperty('box-shadow');
        }
      }
      const host=c.titleEl?.parentElement;
      if(!host)continue;
      let flag=host.querySelector(':scope > .gxt-unread-flag');
      if(!on){flag?.remove();continue;}
      if(!flag){
        flag=document.createElement('span');
        flag.className='gxt-unread-flag gxt-title-skip';
        if(c.titleEl&&host.contains(c.titleEl))c.titleEl.insertAdjacentElement('beforebegin',flag);
        else host.appendChild(flag);
      }
      flag.textContent='未读';
      flag.style.setProperty('display','inline-block','important');
      flag.style.setProperty('margin','0 6px 0 0','important');
      flag.style.setProperty('padding','0 7px','important');
      flag.style.setProperty('border-radius','999px','important');
      flag.style.setProperty('background','#e11d48','important');
      flag.style.setProperty('color','#fff','important');
      flag.style.setProperty('font','800 12px/1.7 system-ui,sans-serif','important');
      flag.style.setProperty('vertical-align','1px','important');
    }
  }
  function rowLookup(state,archive){
    const items=new Map(),savedByUrl=new Map(),savedBySource=new Map(),keys=new Map();
    function add(map,k,v){if(!k)return;const set=map.get(k)||new Set();set.add(v);map.set(k,set);}
    for(const x of Object.values(state.items))add(items,rowIdentityKey(nativeIdentity(x.url)),x);
    for(const x of Object.values(archive.items)){
      add(savedByUrl,rowIdentityKey(nativeIdentity(x.url)),x);if(x.sourceId)add(savedBySource,x.sourceId,x);
    }
    for(const e of state.watchlist){const k=keyOf(e);for(const id of state.keywordItems[k]||[])add(keys,id,k);}
    return (url,title,allowKnownCard=false)=>{
      const page=nativeIdentity(url);if(!page)return null;
      const key=rowIdentityKey(page),matches=items.get(key)||new Set();
      if(matches.size>1)return null;
      const item=[...matches][0]||null,archived=new Set([...(savedByUrl.get(key)||[]),...(item?savedBySource.get(item.fullId)||[]:[])]);
      if(archived.size>1)return null;
      const saved=[...archived][0]||null;
      if(!page.recognized&&!item&&!saved&&!allowKnownCard)return null;
      const context={page,item,saved,keys:item?[...(keys.get(item.fullId)||[])]:[],title:collectionText(title||item?.title||saved?.title,500),scope:rowScope(page,title||item?.title||saved?.title)};context.links=sharedReferenceLinks(state,archive,context);return context;
    };
  }
  function nativeRowButton(action,label,active=false,disabled=false){
    return `<button type="button" data-row-action="${action}" data-active="${active?'1':'0'}" ${disabled?'disabled':''}>${esc(label)}</button>`;
  }
  function rowToolbarHtml(context){
    if(!context)return '<span>资料无法准确匹配</span>';
    const saved=context.saved;
    const detail=itemDetailUrl(context.page?.url)?nativeRowButton('page','详情页'):'';
    return `<div class="gxt-btn-band" data-gxt-band="above"><div class="gxt-btn-line" data-gxt-line="1">${nativeRowButton('save',saved?'★ 已收藏':'☆ 收藏',!!saved)}${detail}</div></div><div class="gxt-btn-band" data-gxt-band="below"><div class="gxt-btn-line" data-gxt-line="3"></div></div>`;
  }
  function rowToolbarAction(event,entry){
    const b=event.target.closest('[data-row-action]');if(!b||b.disabled)return;
    event.preventDefault();event.stopPropagation();
    try{
      const action=b.dataset.rowAction;
      if(action==='page'){
        const direct=validNavigationEntry(entry.url);
        if(direct&&/\/(?:movies|torrent|v|view)\//i.test(direct)){openUrl(direct);return;}
        const scope=/1337x/i.test(entry.url||'')?'en':'jp';
        const url=detailUrlForSource(scope,entry.url,entry.title);
        if(!/^https?:/i.test(url))return toast('这条没有详情页');
        openUrl(url);return;
      }
      const state=loadState(),archive=loadCollection(),context=rowLookup(state,archive)(entry.url,entry.title,entry.known);
      if(!context)return toast('该条资料无法准确匹配，请刷新页面');
      if(action==='search'){entry.opened=!entry.opened;}
      else if(action==='copy'){if(context.title)void copyText(context.title,'已复制当前条目标题');else toast('未识别到标题');return;}
      else if(action==='reference'){const link=b.dataset.refUrl?context.links.find(x=>x.url===b.dataset.refUrl):context.links[Number(b.dataset.index)];if(link)openReference(link,context.title);return;}
      else if(action==='edit-reference'){openReferenceSettings(context.scope,context.keys,true);return;}
      else if(action==='local'){if(!context.title)return toast('未识别到标题');resetCollectionFilters();collectionQuery=context.title;view={type:'collection'};openPanel();return;}
      else if(action==='read'){if(context.item){const desired=b.dataset.active!=='1';reportReadResult(nativeRead(context.item.fullId,desired),desired);}}
      else if(action==='save'){
        if(context.saved){if(!confirm('取消这条收藏？原记录及文件不会删除。'))return;delete archive.items[context.saved.id];saveCollection(archive);toast('已取消收藏');}
        else{const saved=nativeBookmark(context,archive);if(!saved){nativeDraft(context);return;}saveCollection(archive);toast('已收藏');}
      }
      refreshNativeRows();refreshNativePanel();
    }catch(err){toast(err.message||'操作失败');}
  }
  function ensureRowStyle(){
    if(document.getElementById('gxt-native-row-style'))return;
    const style=document.createElement('style');style.id='gxt-native-row-style';style.textContent=`
      [data-gxt-row-tools]{display:block!important;box-sizing:border-box!important;clear:both!important;position:relative!important;max-width:100%!important;width:auto!important;margin:6px 0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#174e3d!important;font:13px/1.4 system-ui,sans-serif!important}
      [data-gxt-row-tools] .gxt-btn-band{display:flex!important;flex-direction:column!important;gap:8px!important;margin:8px 0!important}
      [data-gxt-row-tools] .gxt-btn-line{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important}
      [data-gxt-row-tools] [data-gxt-115-slot],[data-gxt-row-tools] [data-gxt-existing-magnet]{display:inline-flex!important;position:static!important;visibility:visible!important}
      [data-gxt-row-tools] .gxt-preview-gallery{display:block!important;width:100%!important;margin:8px 0!important}
      [data-gxt-row-tools] button{box-sizing:border-box!important;position:static!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;appearance:none!important;height:auto!important;width:auto!important;min-height:36px!important;min-width:0!important;padding:6px 12px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.85)!important;background:rgba(255,255,255,.78)!important;color:#14944f!important;font:700 13px/1.25 system-ui,sans-serif!important;white-space:normal!important;overflow-wrap:anywhere!important;cursor:pointer!important;touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important;box-shadow:none!important}
      [data-gxt-row-tools] button[data-row-action="reference"]{background:rgba(255,255,255,.62)!important;border-color:rgba(255,255,255,.85)!important;color:#14944f!important}
      [data-gxt-row-tools] button[data-row-action="save"][data-active="1"],[data-gxt-row-tools] button[data-row-action="read"][data-active="1"]{background:rgba(255,255,255,.78)!important;color:#0f7a3a!important;border-color:#86efac!important}
      [data-gxt-row-tools] button[data-row-action="edit-reference"],[data-gxt-row-tools] button[data-row-action="local"],[data-gxt-row-tools] button[data-row-action="copy"]{background:rgba(255,255,255,.62)!important;color:#14944f!important;border-color:rgba(255,255,255,.85)!important}
      /* Keep one copy-title action when the existing inline control is present. */
      [data-gxt-row-tools]:has(.gxt-copy-title-inline) button[data-row-action="copy"]{display:none!important}
      table.torrent-list .gxt-readable-title{display:block!important;box-sizing:border-box!important;position:static!important;left:auto!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0!important;font-size:17px!important;font-weight:750!important;line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:break-word!important}
      table.table-list i,table.table-list .icon,table.torrent-list i,table.torrent-list .fa,table.table-list td.coll-1 a::before,table.table-list td.name a::before{display:none!important;content:none!important}
      [data-gxt-row-tools] button:active:not(:disabled){opacity:.76!important}
      [data-gxt-row-tools] button:focus-visible{outline:2px solid #16805b!important;outline-offset:2px!important}
      [data-gxt-row-tools] button:disabled{opacity:.48!important;cursor:default!important}
      a.movie-card [data-gxt-avsox-resource]{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;align-self:flex-start!important;width:auto!important;max-width:100%!important;min-height:36px!important;margin:8px 0 0!important;padding:6px 12px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.85)!important;background:rgba(255,255,255,.78)!important;color:#14944f!important;font:700 13px/1.25 system-ui,sans-serif!important;box-shadow:none!important;cursor:pointer!important;z-index:2!important}
      html body a.movie-card[data-gxt-title-row].gxt-row-shut img,html body [data-gxt-title-row].gxt-row-shut img.gxt-cover,html body [data-gxt-title-row].gxt-row-shut [data-gxt-row-tools]{display:none!important}
      .movie-list .item{box-sizing:border-box!important;width:calc(100% - 20px)!important;max-width:none!important;float:none!important;margin:10px 10px!important;border:2px solid #2b6cff!important;border-radius:12px!important;background:#fff!important;overflow:hidden!important}
      a.box.gxt-cover-flat{display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;min-height:0!important;padding:12px 12px 0!important;background:none!important;background-image:none!important}
      [data-gxt-row-tools] img.gxt-cover,[data-gxt-row-tools] img.poster,[data-gxt-row-tools] img.gxt-jp-cover,[data-gxt-row-tools] .gxt-jp-cover-frame{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;margin:8px 0!important}
      tr[data-gxt-res-hidden="1"],[data-gxt-res-hidden="1"],html.gxt-list-mode body table.table-list tbody tr[data-gxt-res-hidden="1"][data-gxt-res-hidden="1"]{display:none!important}
      @media(max-width:480px){[data-gxt-row-tools] button{padding:6px 9px!important}}
    `;document.documentElement.appendChild(style);
  }
  function nativeCardTarget(card){
    if(!card)return null;
    if(card.matches?.('a.movie-card'))return {container:card,after:null};
    const anchor=card.closest('a[href]');
    if(anchor){const parent=anchor.parentElement;if(!parent||['TD','TR','TABLE','TBODY'].includes(anchor.tagName))return null;return {container:parent,after:anchor};}
    return {container:card,after:null};
  }
  function addRowTools(card,url,title,known,lookup,archive){
    const target=nativeCardTarget(card),context=lookup(url,title,known);
    if(!target||!context)return;
    const identity=rowIdentityKey(context.page);let entry=nativeRows.get(card);
    if(entry&&entry.identity!==identity){entry.bar.remove();nativeRows.delete(card);entry=null;}
    if(!entry||!entry.bar.isConnected){
      const prior=[...target.container.querySelectorAll('[data-gxt-row-tools]')].find(el=>el.getAttribute('data-gxt-row-tools')===identity);
      if(prior)return; // another initialized copy owns the same element
      const bar=document.createElement('div');bar.setAttribute('data-gxt-row-tools',identity);
      entry={bar,identity,url,title,known,opened:false};nativeRows.set(card,entry);
      bar.addEventListener('click',event=>rowToolbarAction(event,entry));
      if(target.after)target.after.insertAdjacentElement('afterend',bar);
      else target.container.appendChild(bar);
    }
    entry.url=url;entry.title=title;entry.known=known;
    if(!target.after&&entry.bar.parentElement===target.container&&target.container.lastElementChild!==entry.bar)target.container.appendChild(entry.bar);
    const html=rowToolbarHtml(context,archive,entry.opened);if(entry.html!==html){entry.bar.innerHTML=html;entry.html=html;}
    moveRowToolsLast(card);
  }
  function moveRowToolsLast(card){const entry=nativeRows.get(card);if(entry?.bar?.isConnected&&entry.bar.parentElement===card&&card.lastElementChild!==entry.bar)card.appendChild(entry.bar);}
  function placeNativeCover(cell,above){
    if(!cell||!above)return;
    const ready=cell.querySelector('img.gxt-cover');
    if(ready&&!above.contains(ready)){above.insertAdjacentElement('afterend',ready);return;}
    const frame=cell.querySelector('.gxt-jp-cover-frame');
    const img=cell.querySelector('img.gxt-jp-cover, img.poster');
    const node=frame&&!frame.contains(above)&&!above.contains(frame)?frame:(img&&!img.closest('[data-gxt-inline-preview]')&&!above.contains(img)?img:null);
    if(node){above.insertAdjacentElement('afterend',node);return;}
    const box=cell.querySelector('a.box');
    if(!box||box.querySelector('img.gxt-cover'))return;
    const raw=box.getAttribute('style')||'';
    const found=raw.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
    if(!found||!found[2]||found[2]==='none')return;
    const el=document.createElement('img');
    el.className='gxt-cover';el.alt='';el.decoding='async';el.referrerPolicy='no-referrer';
    el.src=found[2].replace(/&/g,'&');
    above.insertAdjacentElement('afterend',el);
    box.classList.add('gxt-cover-flat');
  }
  function arrangeNativeLayout(cell,titleEl){
    if(!cell)return;
    const bar=[...cell.querySelectorAll('[data-gxt-row-tools]')].find(el=>el.querySelector('[data-gxt-line]'));
    if(!bar)return;
    const line=n=>bar.querySelector(`[data-gxt-line="${n}"]`);
    const line2=line(2),line3=line(3);
    if(line2){
      const rank=el=>({'系列':0,'女名':1,'女名2':2}[String(el.textContent||'').trim()]??9);
      for(const el of [...cell.querySelectorAll('.gxt-watch-quick')].sort((a,b)=>rank(a)-rank(b)))line2.appendChild(el);
    }
    if(line3){
      const cloud=cell.querySelector('[data-gxt-115-slot]');
      const magnet=cell.querySelector('[data-gxt-existing-magnet]');
      if(magnet)line3.insertBefore(magnet,line3.firstChild);
      if(cloud)line3.insertBefore(cloud,magnet&&magnet.parentElement===line3?magnet:line3.firstChild);
      const inlineCopy=magnet?.querySelector('.gxt-copy-title-inline');
      const toolbarCopy=line3.querySelector('button[data-row-action="copy"]');
      if(toolbarCopy)toolbarCopy.hidden=!!inlineCopy;
    }
    const above=bar.querySelector('[data-gxt-band="above"]');
    const gallery=cell.querySelector('[data-gxt-inline-preview]');
    if(gallery&&above)above.insertAdjacentElement('afterend',gallery);
    else placeNativeCover(cell,above);
    placeAvsoxResource(cell);
    if(titleEl&&cell.contains(titleEl)&&!cell.matches?.('a.movie-card'))titleEl.insertAdjacentElement('afterend',bar);
  }
  // Display-only batching of rows already present in the current document.
  const NATIVE_BATCH_SIZE=10,AVSOX_PAGE_SIZE=20,PAGE_1337=30,PAGE_JAVDB=40,nativeBatchLists=new Map();
  function batchRowHidden(row){return !!row?.closest?.('[data-gxt-batch-hidden="1"]');}
  function nativeBatchStyle(){
    if(document.getElementById('gxt-native-batch-style'))return;
    const style=document.createElement('style');style.id='gxt-native-batch-style';
    style.textContent='html body [data-gxt-batch-hidden="1"][data-gxt-batch-hidden="1"]{display:none!important}.gxt-native-batch-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px;margin:8px 0;border:1px solid rgba(255,255,255,.85);border-radius:16px;background:rgba(255,255,255,.62);color:#14944f;font:700 13px/1.4 system-ui,sans-serif;backdrop-filter:blur(16px) saturate(1.45)}.gxt-native-batch-bar button{border:1px solid rgba(255,255,255,.85);border-radius:999px;background:rgba(255,255,255,.68);color:#14944f;min-height:38px;padding:6px 12px;font:700 13px system-ui,sans-serif}.gxt-native-batch-bar button:disabled{opacity:.45}.gxt-native-batch-bar[hidden]{display:none!important}';
    document.documentElement.appendChild(style);
  }
  function applyNativeBatch(batch){
    const size=batch.size||NATIVE_BATCH_SIZE;
    const total=batch.nodes.length,pages=Math.max(1,Math.ceil(total/size));
    batch.index=Math.max(0,Math.min(batch.index,pages-1));
    const begin=batch.index*size,end=Math.min(begin+size,total);
    for(let i=0;i<total;i++){
      const node=batch.nodes[i],hidden=i<begin||i>=end;
      if(hidden){node.setAttribute('data-gxt-batch-hidden','1');for(const img of node.querySelectorAll('img'))if(!img.complete&&img.loading!=='lazy')img.loading='lazy';}
      else node.removeAttribute('data-gxt-batch-hidden');
    }
    for(const bar of batch.bars){
      bar.root.hidden=pages<=1;bar.prev.disabled=batch.index===0;bar.next.disabled=batch.index>=pages-1;
      bar.label.textContent=(total?begin+1:0)+'–'+end+' / '+total+' 条 · '+(batch.index+1)+'/'+pages;
    }
  }
  function batchPreviewVisible(s){return !!s?.items?.slice(s.index).some(item=>!batchRowHidden(item.row));}
  function resumeVisibleBatch(){
    const s=previewSession;
    if(s&&!s.running&&s.paused&&s.reason==='等待当前显示批次'&&batchPreviewVisible(s)){
      s.paused=false;s.reason='';void runPreviewQueue(s);
    }
  }
  function makeNativeBatchBar(batch){
    const root=document.createElement('div'),prev=document.createElement('button'),next=document.createElement('button'),label=document.createElement('span');
    root.className='gxt-native-batch-bar';prev.type=next.type='button';prev.textContent='← 上一批';next.textContent='下一批 →';root.append(prev,label,next);
    function move(delta){
      batch.index+=delta;applyNativeBatch(batch);nativeRowsDone='';
      if(batchRowHidden(previewSession?.items?.[previewSession.index]?.row))previewSession?.imageAbort?.abort();
      if(isJpSite())initJpLargeCards();
      refreshNativeRows();resumeVisibleBatch();
      try{batch.bars[0].root.scrollIntoView({block:'start',behavior:'auto'});}catch{}
    }
    prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    return {root,prev,next,label};
  }
  function registerNativeBatch(container,nodes,size=NATIVE_BATCH_SIZE){
    nodes=[...new Set(nodes)];if(!nodes.length){const prior=nativeBatchLists.get(container);if(prior){for(const node of prior.nodes)node.removeAttribute('data-gxt-batch-hidden');for(const bar of prior.bars)bar.root.remove();nativeBatchLists.delete(container);}return;}
    const pageSize=Math.max(1,Number(size)||NATIVE_BATCH_SIZE);
    let batch=nativeBatchLists.get(container);
    if(!batch){
      if(nodes.length<=pageSize)return;
      nativeBatchStyle();batch={nodes:[],index:0,bars:[],size:pageSize};nativeBatchLists.set(container,batch);
      batch.bars=[makeNativeBatchBar(batch),makeNativeBatchBar(batch)];
      container.before(batch.bars[0].root);container.after(batch.bars[1].root);
    }
    batch.size=pageSize;
    if(nodes.length<=pageSize){
      for(const old of batch.nodes)old.removeAttribute('data-gxt-batch-hidden');
      for(const bar of batch.bars)bar.root.remove();
      nativeBatchLists.delete(container);
      return;
    }
    if(batch.nodes.length===nodes.length&&batch.nodes.every((node,i)=>node===nodes[i])){applyNativeBatch(batch);return;}
    for(const old of batch.nodes)if(!nodes.includes(old))old.removeAttribute('data-gxt-batch-hidden');
    batch.nodes=nodes;applyNativeBatch(batch);
  }
  let avsoxArranging=false,avsoxReadyUrl='',avsoxSortedUrl='';
  function avsoxCardDate(card){
    const text=String(card?.textContent||'');
    const iso=text.match(/(?:19|20)\d{2}\D\d{1,2}\D\d{1,2}/);
    const parts=iso?iso[0].match(/\d+/g):null;
    if(!parts||parts.length<3)return '';
    return parts[0]+parts[1].padStart(2,'0')+parts[2].padStart(2,'0');
  }
  function avsoxCardKey(card){
    const id=(String(card?.getAttribute('href')||'').match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    return (id&&avsoxReleaseKeys.get(id))||avsoxCardDate(card);
  }
  function flattenAvsoxWall(){
    if(!isAvsoxSite()||avsoxArranging||/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname))return;
    if(location.href===avsoxSortedUrl)return;
    const wall=document.querySelector('.movie-wall');
    if(!wall)return;
    const columns=[...wall.children].filter(el=>el.classList?.contains('masonry-column'));
    if(columns.length<2)return;
    const lists=columns.map(col=>[...col.children].filter(el=>el.matches?.('a.movie-card')));
    if(lists.reduce((sum,list)=>sum+list.length,0)<2)return;
    const host=columns[0];
    const max=Math.max(...lists.map(list=>list.length));
    const order=[];
    for(let i=0;i<max;i++)for(const list of lists)if(list[i])order.push(list[i]);
    avsoxArranging=true;
    try{for(const card of order)host.appendChild(card);}
    finally{avsoxArranging=false;}
    avsoxSortedUrl=location.href;
  }
  function layoutAvsoxWall(){flattenAvsoxWall();}
  let avsoxOwned=[],avsoxOwnedHref='';
  function avsoxSearchMeta(body){
    try{
      const data=JSON.parse(body||'');
      const query=Array.isArray(data)?data[0]:data;
      const page=Array.isArray(data)?Number(data[2])||1:1;
      return {page,word:String(query?.search||query?.keyword||'')};
    }catch{return {page:1,word:''};}
  }
  function avsoxOwnedTitle(movie){
    const code=String(movie?.movieFanHao||'').trim();
    const name=String(movie?.title_cn||movie?.title_ja||movie?.title_en||movie?.title||'').trim();
    return [code,name].filter(Boolean).join(' ')||'未命名';
  }
  function avsoxCover(movie){
    if(!movie||typeof movie!=='object')return '';
    const pick=value=>{
      const text=String(value||'').trim();
      if(!text||text.length>400)return '';
      if(/^https?:/i.test(text))return text;
      if(text.startsWith('//'))return 'https:'+text;
      if(text.startsWith('/'))return (/avsox\./i.test(location.hostname)?location.origin:'https://avsox.shop')+text;
      return '';
    };
    const imageLike=value=>/\.(?:jpe?g|png|webp|gif)(?:\?|$)|\/(?:cover|poster|thumb|image|img|pic|photo)/i.test(value);
    const imageKey=/cover|poster|thumb|image|img|pic|photo|banner/i;
    let left=60;
    const seen=new Set();
    const walk=(value,depth,key)=>{
      if(left<=0||value==null||depth>4)return '';
      if(typeof value==='string'){
        left--;
        const url=pick(value);
        return url&&(imageLike(url)||imageKey.test(key||''))?url:'';
      }
      if(typeof value!=='object'||seen.has(value))return '';
      seen.add(value);
      const keys=Object.keys(value);
      keys.sort((a,b)=>imageKey.test(a)===imageKey.test(b)?0:imageKey.test(a)?-1:1);
      for(const name of keys.slice(0,24)){
        const found=walk(value[name],depth+1,name);
        if(found)return found;
      }
      return '';
    };
    return walk(movie,0,'');
  }
  function packAvsox(movie){
    const id=String(movie?.movieId||'').trim();
    if(!/^[a-z0-9]+$/i.test(id))return null;
    return {id,title:avsoxOwnedTitle(movie),cover:avsoxCover(movie),href:avsoxResourceHref(movie),url:location.origin+'/cn/movies/'+encodeURIComponent(id)};
  }
  function noteAvsoxSearch(){}
  function avsoxOwnedStyle(){
    if(document.getElementById('gxt-avsox-own-style'))return;
    const style=document.createElement('style');
    style.id='gxt-avsox-own-style';
    style.textContent='#gxt-avsox-own{position:fixed;z-index:30;left:0;right:0;top:88px;bottom:0;overflow:auto;background:#f4f6f8;padding:8px 0 28px}#gxt-avsox-own .gxt-avsox-row{box-sizing:border-box;width:calc(100% - 20px);margin:10px;padding:12px;border:2px solid #2b6cff;border-radius:12px;background:#fff}#gxt-avsox-own .gxt-avsox-title{display:block;width:100%;margin:0;padding:0;border:0;background:transparent;color:#172033;font:750 17px/1.45 system-ui,sans-serif;text-align:left;cursor:pointer}#gxt-avsox-own img{display:block;width:100%;height:auto;margin:8px 0 0}html.gxt-titles-only #gxt-avsox-own .gxt-avsox-row:not(.gxt-row-open) img,html.gxt-titles-only #gxt-avsox-own .gxt-avsox-row:not(.gxt-row-open) [data-gxt-row-tools],html.gxt-titles-only #gxt-avsox-own .gxt-avsox-row:not(.gxt-row-open) .gxt-115-slot,html.gxt-titles-only #gxt-avsox-own .gxt-avsox-row:not(.gxt-row-open) [data-gxt-avsox-resource]{display:none!important}#gxt-avsox-own [data-gxt-avsox-resource],#gxt-avsox-own .gxt-magnet-button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:36px;margin:8px 8px 0 0;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.78);color:#14944f;font:700 13px/1.25 system-ui,sans-serif;cursor:pointer}';
    document.documentElement.appendChild(style);
  }
  function renderAvsoxOwned(){
    if(!isAvsoxSite()||/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)||!avsoxOwned.length)return;
    avsoxOwnedStyle();
    ensureRowStyle();
    document.documentElement.classList.add('gxt-avsox-own');
    let box=document.getElementById('gxt-avsox-own');
    if(!box){
      box=document.createElement('div');
      box.id='gxt-avsox-own';
      (document.body||document.documentElement).appendChild(box);
    }
    const have=new Set([...box.children].map(el=>el.getAttribute('data-id')));
    if(avsoxOwned.length<have.size||avsoxOwned.some((row,i)=>box.children[i]?.getAttribute('data-id')!==row.id)){box.replaceChildren();have.clear();}
    const state=loadState(),archive=loadCollection(),lookup=rowLookup(state,archive);
    for(const row of avsoxOwned){
      if(have.has(row.id))continue;
      const card=document.createElement('article');
      card.className='gxt-avsox-row';
      card.setAttribute('data-gxt-title-row','1');
      card.setAttribute('data-id',row.id);
      card.setAttribute('data-url',row.url);
      card.setAttribute('data-title',row.title);
      card.setAttribute('data-resource',row.href||'');
      const title=document.createElement('button');
      title.type='button';
      title.className='gxt-avsox-title gxt-row-title';
      title.textContent=row.title;
      title.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        if(card.classList.toggle('gxt-row-open'))gxt241OpenedRecord('',row.url);
      });
      card.appendChild(title);
      if(row.cover){
        const img=document.createElement('img');
        img.alt='';
        img.referrerPolicy='no-referrer';
        img.src=row.cover;
        card.appendChild(img);
      }
      box.appendChild(card);
      addRowTools(card,row.url,row.title,true,lookup,archive);
      ensureAvsoxResource(card);
      const host=card;
      host.setAttribute('data-gxt-title-row','1');
      existingMagnetControl({row:host,cell:host,title,url:row.url,id:row.id,fullId:'avsox:'+row.id,source:'avsox'});
    }
    placeTitleModeButton();
  }
  function ensureAvsoxResource(card){
    const href=card?.getAttribute('data-resource')||'';
    const bar=card?.querySelector('[data-gxt-row-tools]');
    if(!href||!bar||bar.querySelector('[data-gxt-avsox-resource]'))return;
    const link=document.createElement('button');
    link.type='button';
    link.setAttribute('data-gxt-avsox-resource','1');
    link.textContent='获取资源';
    link.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();location.assign(href);});
    (bar.querySelector('[data-gxt-line="1"]')||bar).appendChild(link);
  }
  function refreshAvsoxOwnedTools(){
    const box=document.getElementById('gxt-avsox-own');
    if(!box)return;
    const state=loadState(),archive=loadCollection(),lookup=rowLookup(state,archive);
    for(const card of box.querySelectorAll('.gxt-avsox-row')){
      addRowTools(card,card.getAttribute('data-url')||'',card.getAttribute('data-title')||'',true,lookup,archive);
      ensureAvsoxResource(card);
    }
  }
  function initNativeListBatches(){
    if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      for(const container of document.querySelectorAll('.movie-list')){
        const nodes=[];
        for(const card of container.querySelectorAll('.item')){
          const link=card.querySelector('a.box:is([href],[data-gxt-href]),a:is([href*="/v/"],[data-gxt-href*="/v/"])');if(!link)continue;
          let wrap=card;
          while(wrap.parentElement&&wrap.parentElement!==container)wrap=wrap.parentElement;
          if(wrap!==card&&wrap.querySelectorAll('.item').length!==1)wrap=card;
          nodes.push(wrap);
        }
        registerNativeBatch(container,nodes,PAGE_JAVDB);
      }
    }else if(isSukebeiSite()&&!/^\/view\//i.test(location.pathname)){
      for(const table of document.querySelectorAll('table.torrent-list')){
        const rows=[...table.querySelectorAll('tbody tr')].filter(tr=>tr.querySelector('a:is([href*="/view/"],[data-gxt-href*="/view/"])'));
        registerNativeBatch(table,rows);
      }
    }else if(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)){
      const cards=[...document.querySelectorAll('a.movie-card[href*="/movies/"]')];
      const wall=document.querySelector('.movie-wall')||cards[0]?.parentElement;
      if(wall&&cards.length)registerNativeBatch(wall,cards,AVSOX_PAGE_SIZE);
    }else if(isBt4gSite()||isBtsowSite()){
      const results=fileSearchResults().filter(x=>(x.card.textContent||'').length<2500);
      const parent=results[0]?.card.parentElement;
      if(parent&&results.length>10&&results.every(x=>x.card.parentElement===parent))registerNativeBatch(parent,results.map(x=>x.card));
    }else if(isEnSite()&&!/^\/torrent\//i.test(location.pathname)){
      for(const table of document.querySelectorAll('table.table-list')){
        const rows=[...table.querySelectorAll('tbody tr')].filter(tr=>!tr.hasAttribute('data-gxt-res-hidden')&&tr.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])'));
        registerNativeBatch(table,rows,PAGE_1337);
      }
    }
  }
  const listRowInfo=new WeakMap();
  function ensureUnifiedList(){
    const avsoxList=isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname);
    if(!avsoxList&&!nativeListPage())return;
    document.documentElement.classList.add('gxt-list-mode');
    enforce1337ListLook();
    if(document.getElementById('gxt-unified-list'))return;
    const style=document.createElement('style');
    style.id='gxt-unified-list';
    style.textContent='html.gxt-list-mode table.table-list,html.gxt-list-mode table.torrent-list{display:block!important;width:100%!important;background:transparent!important}html.gxt-list-mode table.table-list thead,html.gxt-list-mode table.torrent-list thead{display:none!important}html.gxt-list-mode table.table-list tbody,html.gxt-list-mode table.table-list tr,html.gxt-list-mode table.torrent-list tbody,html.gxt-list-mode table.torrent-list tr{display:block!important;width:100%!important}html.gxt-list-mode table.table-list td:not(.coll-1):not(.name),html.gxt-list-mode table.torrent-list td:not(:nth-child(2)){display:none!important}html.gxt-list-mode table.table-list td.coll-1,html.gxt-list-mode table.table-list td.name,html.gxt-list-mode table.torrent-list td:nth-child(2){display:block!important;width:100%!important;box-sizing:border-box!important;padding:14px 12px!important;background:#fff!important;border-bottom:8px solid #eef5f1!important}html.gxt-list-mode table.table-list i,html.gxt-list-mode table.table-list .icon,html.gxt-list-mode table.table-list [class*="icon"],html.gxt-list-mode table.torrent-list i,html.gxt-list-mode table.torrent-list .fa{display:none!important}html.gxt-list-mode .movie-list{display:flex!important;flex-direction:column!important;width:100%!important}html.gxt-list-mode .movie-list .item{width:100%!important;max-width:100%!important}html.gxt-list-mode:not(.gxt-pics-all) tr:not(.gxt-func-open) img,html.gxt-list-mode:not(.gxt-pics-all) .item:not(.gxt-func-open) img,html.gxt-list-mode:not(.gxt-pics-all) .item:not(.gxt-func-open) .cover{display:none!important}html.gxt-list-mode .gxt-func-open img,html.gxt-avsox-tidy a.movie-card.gxt-func-open img,html.gxt-titles-only .gxt-func-open img,html.gxt-titles-only tr.gxt-func-open img,img.gxt-row-pic{display:block!important;width:100%!important;height:auto!important}.gxt-func-host:not(.gxt-func-open) [data-gxt-row-tools],.gxt-func-host:not(.gxt-func-open) .gxt-115-slot,.gxt-func-host:not(.gxt-func-open) [data-gxt-rescue-toggle],.gxt-func-host:not(.gxt-func-open) [data-gxt-rescue]{display:none!important}.gxt-title-series,.gxt-title-date,.gxt-title-person{border-radius:4px;padding:0 3px}';
    document.documentElement.appendChild(style);
  }
  function enforce1337ListLook(){
    if(document.getElementById('gxt-1337-list-look')&&document.getElementById('gxt-mode-rules')){ensureShared1337Look();return;}
    let style=document.getElementById('gxt-1337-list-look');
    if(!style){style=document.createElement('style');style.id='gxt-1337-list-look';}
    style.textContent='html.gxt-list-mode table.table-list tbody>tr{box-sizing:border-box!important;width:calc(100% - 16px)!important;max-width:none!important;margin:8px!important;padding:0 0 8px!important;border:2px solid #14944f!important;border-radius:12px!important;background:#fff!important;overflow:visible!important}html.gxt-list-mode table.table-list .gxt-readable-title,html.gxt-list-mode table.table-list td.coll-1 a,html.gxt-list-mode table.table-list td.name a{font-size:15px!important;font-weight:650!important;line-height:1.35!important}html.gxt-list-mode:not(.gxt-pics-all) .gxt-preview-toolbar{display:none!important}html.gxt-list-mode table.table-list tr:not(.gxt-func-open) a[href^="magnet:"],html.gxt-list-mode table.table-list tr:not(.gxt-func-open) a[href*="magnet:?"],html.gxt-list-mode table.table-list tr:not(.gxt-func-open) [data-gxt-row-tools],html.gxt-list-mode table.table-list tr:not(.gxt-func-open) .gxt-115-slot,html.gxt-list-mode table.table-list tr:not(.gxt-func-open) .gxt-magnet-slot,html.gxt-list-mode table.table-list tr:not(.gxt-func-open) .gxt-watch-quick,html.gxt-list-mode table.table-list tr:not(.gxt-func-open) .gxt-magnet-button,html.gxt-list-mode table.table-list tr:not(.gxt-func-open) .gxt-preview-gallery{display:none!important}html.gxt-list-mode table.table-list tr.gxt-func-open [data-gxt-row-tools]{display:block!important}html.gxt-list-mode table.table-list tr.gxt-func-open [data-gxt-band]{display:flex!important;flex-direction:column!important;gap:8px!important}html.gxt-list-mode table.table-list tr.gxt-func-open [data-gxt-line]{display:flex!important;flex-wrap:wrap!important;gap:6px!important}html.gxt-list-mode table.table-list tr.gxt-func-open [data-gxt-115-slot],html.gxt-list-mode table.table-list tr.gxt-func-open .gxt-magnet-button,html.gxt-list-mode table.table-list tr.gxt-func-open .gxt-watch-quick{position:static!important;display:inline-flex!important}html.gxt-list-mode table.table-list tr.gxt-func-open .is-on{background:#e11d48!important;border-color:#e11d48!important;color:#fff!important}html.gxt-list-mode table.table-list tr.gxt-func-open img,html.gxt-list-mode table.table-list tr.gxt-func-open .gxt-preview-gallery{display:block!important;width:100%!important;height:auto!important}html.gxt-list-mode.gxt-pics-all table.table-list tr:not(.gxt-force-list) .gxt-preview-gallery,html.gxt-list-mode.gxt-pics-all table.table-list tr:not(.gxt-force-list) img.gxt-row-pic,html.gxt-list-mode.gxt-pics-all table.table-list tr:not(.gxt-force-list) .gxt-preview-gallery img{display:block!important;width:100%!important;height:auto!important}html.gxt-titles-only table.torrent-list tr.gxt-func-open img,html.gxt-list-mode table.torrent-list tr.gxt-func-open img,html.gxt-list-mode table.torrent-list tr.gxt-func-open .gxt-preview-gallery{display:block!important;width:100%!important;height:auto!important}html.gxt-list-mode table.torrent-list tr.gxt-func-open [data-gxt-115-slot]{position:static!important;display:flex!important}';
    document.documentElement.appendChild(style);
    let mode=document.getElementById('gxt-mode-rules');
    if(!mode){mode=document.createElement('style');mode.id='gxt-mode-rules';}
    mode.textContent='html.gxt-list-mode:not(.gxt-pics-all) tr:not(.gxt-force-pic) img.gxt-row-pic,html.gxt-list-mode:not(.gxt-pics-all) tr:not(.gxt-force-pic) .gxt-preview-gallery,html.gxt-list-mode:not(.gxt-pics-all) tr.gxt-preview-row{display:none!important}html.gxt-list-mode table.table-list tr.gxt-force-list img,html.gxt-list-mode table.table-list tr.gxt-force-list .gxt-preview-gallery,html.gxt-list-mode tr.gxt-force-list + tr.gxt-preview-row,html.gxt-avsox-tidy a.movie-card.gxt-force-list img{display:none!important}html.gxt-list-mode tr.gxt-force-pic img,html.gxt-list-mode tr.gxt-force-pic .gxt-preview-gallery,html.gxt-list-mode tr.gxt-force-pic + tr.gxt-preview-row,html.gxt-avsox-tidy a.movie-card.gxt-force-pic img,html.gxt-avsox-tidy.gxt-avsox-pics a.movie-card:not(.gxt-force-list) img{display:block!important;width:100%!important;height:auto!important}html.gxt-list-mode .gxt-115-control.is-on{background:#e11d48!important;background-image:none!important;border:1px solid #e11d48!important;color:#fff!important;border-radius:999px!important;min-height:36px!important;padding:6px 14px!important;font:700 14px/1.2 system-ui,sans-serif!important;box-shadow:none!important;letter-spacing:0!important;text-decoration:none!important}html.gxt-list-mode .gxt-115-slot .gxt-magnet-state.is-ready{background:#fff1f2!important;color:#e11d48!important;border-radius:999px!important;padding:6px 10px!important}html.gxt-list-mode .gxt-115-slot,html.gxt-list-mode .gxt-115-slot a,html.gxt-list-mode a.gxt-115-control,html.gxt-list-mode .gxt-115-control,html.gxt-list-mode .gxt-magnet-state{text-decoration:none!important;border-bottom:0!important}html.gxt-list-mode tr.gxt-func-open [data-gxt-115-slot],html.gxt-list-mode tr.gxt-force-pic [data-gxt-115-slot],html.gxt-titles-only tr.gxt-func-open [data-gxt-115-slot],html.gxt-titles-only tr.gxt-row-open [data-gxt-115-slot]{position:static!important;left:auto!important;bottom:auto!important;display:inline-flex!important;visibility:visible!important;opacity:1!important}html.gxt-list-mode tr.gxt-func-open a.gxt-115-control,html.gxt-list-mode tr.gxt-force-pic a.gxt-115-control,html.gxt-titles-only tr.gxt-func-open a.gxt-115-control,html.gxt-titles-only tr.gxt-row-open a.gxt-115-control{display:inline-flex!important;visibility:visible!important;position:static!important;text-decoration:none!important}';
    document.documentElement.appendChild(mode);
    ensureShared1337Look();
  }
  function ensureShared1337Look(){
    if(document.getElementById('gxt-shared-1337-look'))return;
    const style=document.createElement('style');
    style.id='gxt-shared-1337-look';
    style.textContent=`
      html.gxt-list-mode table.torrent-list tbody>tr,
      html.gxt-list-mode .movie-list .item,
      html.gxt-avsox-tidy a.movie-card,
      #gxt-root .gxt-unread-list-row:not(.gxt-name-row){
        box-sizing:border-box!important;
        border:2px solid #14944f!important;
        border-radius:12px!important;
        background:#fff!important;
      }
      html.gxt-list-mode table.torrent-list tbody>tr,
      html.gxt-list-mode .movie-list .item{
        width:calc(100% - 16px)!important;
        max-width:none!important;
        margin:8px!important;
        padding:12px!important;
      }
      html.gxt-list-mode tr[data-gxt-unread="1"],
      html.gxt-list-mode .movie-list .item[data-gxt-unread="1"]{
        border-color:#e11d48!important;
        box-shadow:inset 4px 0 0 #e11d48!important;
      }
      html.gxt-list-mode .movie-list{display:flex!important;flex-direction:column!important;width:100%!important;gap:0!important}
      html.gxt-avsox-tidy .movie-wall,html.gxt-avsox-tidy .movie-list{display:flex!important;flex-direction:column!important;width:100%!important}
      html.gxt-avsox-tidy a.movie-card{display:block!important;float:none!important;width:calc(100% - 16px)!important;max-width:none!important;margin:8px!important;padding:12px!important}
      html.gxt-list-mode table.torrent-list a:is([href*="/view/"],[data-gxt-href*="/view/"]),
      html.gxt-list-mode .movie-list .video-title,
      html.gxt-list-mode .movie-list .item .video-title,
      html.gxt-avsox-tidy a.movie-card .title,
      #gxt-root .gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title{
        font-size:15px!important;font-weight:650!important;line-height:1.35!important;color:#14382c!important;
      }
      html.gxt-list-mode table.torrent-list tr.gxt-func-open [data-gxt-115-slot],
      html.gxt-list-mode table.torrent-list tr.gxt-force-pic [data-gxt-115-slot],
      a.movie-card.gxt-func-open [data-gxt-115-slot],
      a.movie-card.gxt-row-open [data-gxt-115-slot]{
        display:flex!important;visibility:visible!important;opacity:1!important;position:static!important;width:100%!important;
      }
      html.gxt-list-mode table.torrent-list tr.gxt-func-open .gxt-115-control,
      html.gxt-list-mode table.torrent-list tr.gxt-func-open .gxt-magnet-button,
      a.movie-card.gxt-func-open .gxt-115-control,
      a.movie-card.gxt-func-open .gxt-magnet-button{
        display:inline-flex!important;visibility:visible!important;opacity:1!important;position:static!important;
      }
    `;
    document.documentElement.appendChild(style);
  }
  function mark115On(el){
    if(!el)return el;
    el.classList.remove('is-off');
    el.classList.add('gxt-magnet-button','gxt-115-control','is-on');
    el.style.setProperty('background','#e11d48','important');
    el.style.setProperty('background-image','none','important');
    el.style.setProperty('border-color','#e11d48','important');
    el.style.setProperty('color','#fff','important');
    return el;
  }
  function looseMagnet(value){
    const text=String(value||'').replace(/&amp;/gi,'&').replace(/&#38;/gi,'&').replace(/&#x26;/gi,'&');
    const hash=text.match(/urn:(?:btih|btmh):([a-z2-7]{32}|[a-f0-9]{40})/i);
    if(hash){
      const uri='magnet:?xt=urn:btih:'+hash[1].toLowerCase();
      return validMagnetUri(uri)||uri;
    }
    return validMagnetUri(text);
  }
  function rowMagnet(row){
    if(!row?.querySelectorAll)return '';
    for(const el of row.querySelectorAll('a[href*="magnet:"],a[href*="btih:"],[data-magnet],[data-clipboard-text],[data-href]')){
      const uri=looseMagnet(el.getAttribute('href')||el.getAttribute('data-magnet')||el.getAttribute('data-clipboard-text')||el.getAttribute('data-href')||'');
      if(uri)return uri;
    }
    return '';
  }
  function openMagnet(uri,native){
    const clean=looseMagnet(uri)||validMagnetUri(uri)||'';
    if(native?.isConnected&&/^magnet:\?/i.test(native.getAttribute('href')||'')){native.click();return;}
    if(!clean)return;
    location.href=clean;
  }
  
  function strip1337TitleColors(){
    if(!isEnSite())return;
    for(const el of document.querySelectorAll('[data-gxt-title-colors]')){
      el.removeAttribute('data-gxt-title-colors');
      for(const span of el.querySelectorAll('.gxt-title-series,.gxt-title-person,.gxt-title-date,.gxt-title-res')){
        const text=document.createTextNode(span.textContent||'');
        span.replaceWith(text);
      }
    }
  }
function paintListTitles(candidates,region){
    if(region==='en'){strip1337TitleColors();return;}
    let patterns=null;
    for(const c of candidates){
      if(!c?.titleEl||c.titleEl.getAttribute('data-gxt-title-colors'))continue;
      if(!patterns){try{patterns=titleMatchers(loadState().watchlist);}catch{patterns=[];}}
      try{decorateTitle(c.titleEl,patterns,region);}catch{}
    }
  }
  function openSharedRow(c){
    const host=c.card.closest?.('tr')||c.card;
    if(!host)return;
    const master=document.documentElement.classList.contains('gxt-pics-all')||document.documentElement.classList.contains('gxt-avsox-pics');
    const hasButton=!!host.querySelector('[data-gxt-115-slot] a.gxt-115-control,[data-gxt-115-slot] button.gxt-magnet-button');
    const showing=hasButton&&(host.classList.contains('gxt-force-pic')||((master||host.classList.contains('gxt-func-open'))&&!host.classList.contains('gxt-force-list')));
    host.classList.add('gxt-func-host');
    if(showing){
      host.classList.remove('gxt-force-pic','gxt-func-open','gxt-row-open');
      host.classList.add('gxt-force-list');
      syncPicButton();if(isEnSite()){gxt245LastPaint=0;gxt245PaintNative();}
      return;
    }
    host.classList.remove('gxt-force-list');
    gxt241OpenedRecord('',c.url);
    host.classList.add('gxt-force-pic','gxt-func-open','gxt-row-open');gxt230BackNative=host;gxt230ArmBack();
    const slot=host.querySelector('[data-gxt-115-slot]');
    const needButton=!slot||!!slot.querySelector('[data-magnet-wait]')||!slot.querySelector('a.gxt-115-control,button.gxt-magnet-button');
    if(host.dataset.gxtReady==='1'&&!needButton){if(isEnSite()){const control=slot?.querySelector('a.gxt-115-control');if(control)gxt244UpgradeControl(slot.querySelector('[data-gxt-115-main]')||slot,control,{url:c.url,title:c.title,source:'1337x',region:'en'},control.dataset.gxt244Original||control.dataset.magnet);}park115(c.card);syncPicButton();placeFollowOffers(host,c.title);placeDetailButton(host,c.url);if(isSukebeiSite())void loadSukebeiRow(host,{row:host,cell:c.card,title:c.titleEl,url:c.url,magnet:rowMagnet(host)});return;}
    const first=host.dataset.gxtReady!=='1';
    host.dataset.gxtReady='1';
    ensureRowStyle();
    const en=isEnSite();
    const state=en?null:loadState(),archive=en?null:loadCollection(),lookup=en?null:rowLookup(state,archive);
    if(first&&!en)addRowTools(c.card,c.url,c.title,c.known,lookup,archive);
    const page=nativeIdentity(c.url);
    const source=page?.source||(en?'1337x':isBt4gSite()?'bt4g':isBtsowSite()?'btsow':isFc2dbSite()?'fc2db':isJpSite()?'javdb':'sukebei');
    const item={row:host,cell:c.card,title:c.titleEl,url:page?.url||c.url,id:(page?.id||'').split(':').pop(),fullId:page?.id||'',source,magnet:rowMagnet(host)};
    existingMagnetControl(item);
    if(first&&!en)ensureInlineWatchButton({...item,region:rowScope({source},c.title)},state);
    if(en)placeEnSave(c,host);
    arrangeNativeLayout(item.cell,c.titleEl);
    park115(item.cell);
    watch115(host);
    if(isEnSite()&&(first||needButton))void loadOne1337(host);
    if(isJpSite()&&(first||needButton))void loadJavdbListMagnet(host,item);
    if(isJpSite())gxt228NativePreview(host,{...item,title:c.title,region:'jp'});
    if(isSukebeiSite()){void loadSukebeiRow(host,item);if(host.querySelector('[data-magnet-wait]'))queueVisibleMagnets();}
    placeDetailButton(host,item.url);
    placeFollowOffers(host,c.title);
    placeList115(host);
    syncPicButton();
  }
  function placeEnSave(c,host){
    if(!host||host.querySelector('[data-gxt-en-save],[data-row-action="save"]'))return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.gxtEnSave='1';
    button.textContent='☆ 收藏';
    button.style.cssText='box-sizing:border-box;min-height:36px;margin:8px 0 0;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.78);color:#14944f;font:700 13px/1.2 system-ui,sans-serif';
    button.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      if(button.dataset.gxtBusy==='1')return;
      button.dataset.gxtBusy='1';
      button.textContent='收藏中';
      setTimeout(()=>{
        try{
          const state=loadState(),archive=loadCollection();
          addRowTools(c.card,c.url,c.title,c.known,rowLookup(state,archive),archive);
          const real=(c.card.closest('tr')||c.card).querySelector('[data-row-action="save"]');
          const entry=nativeRows.get(c.card);
          if(real&&entry)rowToolbarAction({target:real,preventDefault(){},stopPropagation(){}},entry);
        }catch{}
        button.remove();
      },30);
    });
    const slot=host.querySelector('[data-gxt-115-main]')||host.querySelector('[data-gxt-115-slot]')||host;
    slot.appendChild(button);
  }
  function placeList115(host){
    if(!host?.closest?.('.movie-list')&&!host?.matches?.('.movie-list .item,.item'))return;
    const slot=host.querySelector('[data-gxt-115-slot]');
    if(!slot)return;
    const title=host.querySelector('.video-title,.gxt-readable-title');
    if(title)title.insertAdjacentElement('afterend',slot);
    else host.appendChild(slot);
    slot.style.setProperty('position','static','important');
    slot.style.setProperty('display','flex','important');
    slot.style.setProperty('left','auto','important');
    slot.style.setProperty('bottom','auto','important');
    slot.style.setProperty('width','100%','important');
    slot.style.setProperty('margin','8px 0 0','important');
    slot.style.setProperty('z-index','5','important');
  }
  async function loadJavdbListMagnet(host,item){
    const url=item?.url||'';
    if(!url||!host)return;
    const paint=(magnet,note,err=null)=>{
      if(!host.isConnected)return;
      const node=host.querySelector('[data-magnet-wait],button.gxt-magnet-button');
      if(node)paintMagnetNode(node,magnet||'',note||'',err);
      else existingMagnetControl({...item,row:host,magnet:magnet||''});
      placeList115(host);
    };
    try{
      const page=await fetchDetailShared(url);
      const magnet=javdbMagnetFromText(page.text)||javdbCopyMagnet(page.doc)||magnetsIn(page.doc)||rowMagnet(page.doc?.body)||'';
      paint(magnet,magnet?'':'这一条没有磁力');
    }catch(err){
      paint('',magnetFailText(err),err);
    }
  }
  function placeDetailButton(host,url){
    const href=itemDetailUrl(url);
    if(!host||!href||host.querySelector('[data-gxt-detail],[data-row-action="page"]'))return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.gxtDetail='1';
    button.textContent='详情页';
    button.style.cssText='box-sizing:border-box;display:inline-flex;align-items:center;min-height:36px;margin:8px 8px 0 0;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.78);color:#14944f;font:700 13px/1.2 system-ui,sans-serif';
    button.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      openUrl(href);
    });
    const slot=host.querySelector('[data-gxt-115-main]')||host.querySelector('[data-gxt-line]');
    if(slot)slot.prepend(button);
    else{
      const title=host.querySelector('a.gxt-readable-title,a:is([href*="/view/"],[data-gxt-href*="/view/"]),a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/v/"],[data-gxt-href*="/v/"])');
      if(title)title.insertAdjacentElement('afterend',button);
      else host.appendChild(button);
    }
  }
  function placeSukebeiDetail(host,url){placeDetailButton(host,url);}
  function sukebeiPicNote(host,text){
    let note=host.querySelector('[data-gxt-sukebei-note]');
    if(!note){
      note=document.createElement('div');
      note.setAttribute('data-gxt-sukebei-note','1');
      note.style.cssText='margin-top:6px;color:#14944f;font:700 13px/1.3 system-ui,sans-serif';
      const title=host.querySelector('a.gxt-readable-title,a:is([href*="/view/"],[data-gxt-href*="/view/"])');
      if(title)title.insertAdjacentElement('afterend',note);
      else host.appendChild(note);
    }
    note.textContent=text;
    return note;
  }
  async function loadSukebeiRow(host,item){
    if(!host?.isConnected||!item?.url)return;
    const keep=host.classList.contains('gxt-func-open')||host.classList.contains('gxt-force-pic')||document.documentElement.classList.contains('gxt-pics-all');
    if(!keep)return;
    const known=rowMagnet(host)||looseMagnet(item.magnet)||'';
    const ready=host.querySelector('a.gxt-115-control');
    if(known&&ready)ready.dataset.magnet=known;
    host.querySelector('[data-gxt-sukebei-note]')?.remove();
    host.querySelector('[data-gxt-sukebei-pics]')?.remove();
    gxt229NativeMedia(host,{...item,source:'sukebei',region:'jp'});
  }
  function park115(cell){
    if(!cell)return;
    const host=cell.closest?.('tr')||cell;
    const cloud=host.querySelector('[data-gxt-115-slot]');
    if(!cloud)return;
    if(isEnSite()){
      const pic=host.querySelector('.gxt-preview-gallery,img.gxt-row-pic');
      const name=host.querySelector('td.coll-1,td.name')||host;
      if(pic)pic.insertAdjacentElement('afterend',cloud);
      else name.appendChild(cloud);
      cloud.style.setProperty('position','static','important');
      cloud.style.removeProperty('display');
      cloud.style.setProperty('flex-direction','column','important');
      cloud.style.setProperty('align-items','flex-start','important');
      cloud.style.setProperty('width','100%','important');
      cloud.style.setProperty('margin','10px 0 0','important');
      cloud.style.setProperty('gap','8px','important');
      cloud.style.setProperty('visibility','visible','important');
      cloud.style.setProperty('opacity','1','important');
      return;
    }
    const name=host.querySelector?.('td.coll-1,td.name,td:nth-child(2)')||cell;
    const line=name.querySelector?.('[data-gxt-line="3"]')||host.querySelector('[data-gxt-line="3"]');
    const bar=name.querySelector?.('[data-gxt-row-tools]')||host.querySelector('[data-gxt-row-tools]');
    const title=name.querySelector?.('a.gxt-readable-title,a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"])');
    if(line){
      if(cloud.parentElement!==line)line.insertBefore(cloud,line.firstChild);
    }else if(bar){
      if(cloud.parentElement!==bar)bar.appendChild(cloud);
    }else if(name&&cloud.parentElement!==name){
      if(title&&name.contains(title))title.insertAdjacentElement('afterend',cloud);
      else name.appendChild(cloud);
    }
    if(title&&bar&&title.contains(bar))title.insertAdjacentElement('afterend',bar);
    if(cloud.closest('a,i,.icon,[class*="icon"]')){
      const jump=name.querySelector?.('[data-gxt-line="3"]')||bar||name;
      if(jump&&jump!==cloud)jump.appendChild(cloud);
    }
    cloud.style.setProperty('position','static','important');
    cloud.style.setProperty('left','auto','important');
    cloud.style.setProperty('bottom','auto','important');
    cloud.style.removeProperty('display');
    cloud.style.setProperty('flex-direction','column','important');
    cloud.style.setProperty('align-items','stretch','important');
    cloud.style.setProperty('width','100%','important');
    cloud.style.setProperty('gap','8px','important');
    cloud.style.setProperty('visibility','visible','important');
    cloud.style.setProperty('opacity','1','important');
    cloud.querySelectorAll('a,span,button').forEach(el=>{el.style.setProperty('text-decoration','none','important');el.style.setProperty('display','inline-flex','important');el.style.setProperty('visibility','visible','important');el.style.setProperty('opacity','1','important');});
  }
  function watch115(host){
    if(!host||host.dataset.gxt115Watch==='1')return;
    host.dataset.gxt115Watch='1';
    let n=0;
    const tick=()=>{
      if(!host.isConnected||!host.classList.contains('gxt-func-open')){host.dataset.gxt115Watch='';return;}
      const name=host.querySelector('td.coll-1,td.name,td:nth-child(2)')||host;
      const shown=name.querySelector('[data-gxt-115-slot] a.gxt-115-control,[data-gxt-115-slot] button.gxt-magnet-button');
      if(!shown){
        const detail=typeof previewDetail==='function'?previewDetail(host):null;
        if(detail?.cell){
          let magnet=rowMagnet(host)||'';
          if(!magnet&&!isEnSite()){
            const fullId='1337x:'+detail.id;
            magnet=validMagnetUri(loadState().items[fullId]?.magnet)||'';
          }
          existingMagnetControl({row:host,cell:detail.cell,title:detail.title,url:detail.url,id:detail.id,fullId:'1337x:'+detail.id,source:'1337x',magnet});
        }
      }
      park115(name);
      if(++n<6)setTimeout(tick,350);
      else host.dataset.gxt115Watch='';
    };
    setTimeout(tick,40);
  }
  async function loadOne1337(host){
    const detail=previewDetail(host);
    if(!detail?.cell)return;
    const fullId='1337x:'+detail.id;
    const paint=magnet=>{
      if(!host.isConnected)return;
      existingMagnetControl({row:host,cell:detail.cell,title:detail.title,url:detail.url,id:detail.id,fullId,source:'1337x',magnet:magnet||''});
      arrangeNativeLayout(detail.cell,detail.title);
      park115(detail.cell);
    };
    const known=rowMagnet(host)||'';
    if(known)paint(known);
    try{
      const scope='en';
      const revision=previewRules(scope).revision;
      let images=previewCacheRead(detail.key,scope);
      if(!known||images===null){
        const page=await fetchDetailShared(detail.url);
        if(!host.isConnected)return;
        const magnet=looseMagnet(page.doc?.documentElement?.innerHTML||'')||magnetsIn(page.doc)||known;
        if(magnet){try{storeSeenMagnet(fullId,magnet);}catch{}paint(magnet);}
        if(images===null){
          images=await resolvePreviewImages(previewCandidates(page.doc,page.url,detail.uploader));
          try{previewCacheWrite(detail.key,images,scope,revision);}catch{}
        }
      }
      if(!host.classList.contains('gxt-func-open'))return;
      await drawPreview(Object.assign(detail,{scope,fullId}),images||[],revision);
      arrangeNativeLayout(detail.cell,detail.title);
      park115(detail.cell);
    }catch(err){
      const note=host.querySelector('.gxt-magnet-state');
      if(note&&!known){note.className='gxt-magnet-state is-none';note.textContent=err?.code==='VERIFY'?'要验证':'没打开';}
    }
  }
  function showRowImage(node,doc){
    const base=node?.getAttribute?.('data-url')||location.href;
    const src=pageImageFromDoc(doc,base);
    const slot=node?.closest?.('.gxt-unread-list-row')?.querySelector('.gxt-unread-preview');
    if(slot&&src){void paintPreviewSlot(slot,src);return;}
    const host=node?.closest?.('tr,.item,a.movie-card,.gxt-jp-card');
    if(!host||!src||host.querySelector('img'))return;
    const img=document.createElement('img');
    img.className='gxt-row-pic';
    img.alt='';
    img.referrerPolicy='no-referrer';
    img.src=src;
    const cell=host.querySelector('td.coll-1,td.name,td:nth-child(2)')||host;
    cell.appendChild(img);
    pinMagnetOnImage(cell);
  }
  function nativeListPage(){
    if(isEnSite())return !/^\/torrent\//i.test(location.pathname);
    if(isJpSite())return !/^\/v\//i.test(location.pathname);
    if(isSukebeiSite())return !/^\/view\//i.test(location.pathname);
    if(isFc2dbSite())return /^\/new(?:\/|$)/i.test(location.pathname);
    if(isBt4gSite()||isBtsowSite())return true;
    return false;
  }
  function gxt231TitleHref(a){const live=a?.getAttribute?.('href')||'';return live&&live!=='#'&&!/^javascript:/i.test(live)?live:a?.getAttribute?.('data-gxt-href')||'';}
  function gxt231SukebeiTitle(row,base=location.href){
    if(!row?.querySelectorAll)return null;
    const links=[...row.querySelectorAll('td:nth-child(2) a:is([href],[data-gxt-href]),td.name a:is([href],[data-gxt-href])')];
    const candidates=links.filter(a=>{
      try{const u=new URL(gxt231TitleHref(a),base);return u.origin===new URL(base).origin&&/^\/view\/\d+\/?$/.test(u.pathname)&&!u.hash&&!a.matches('.comments,.comment-count,[aria-label*="comment" i]');}catch{return false;}
    });
    return candidates.sort((a,b)=>String(b.getAttribute('title')||b.textContent||'').trim().length-String(a.getAttribute('title')||a.textContent||'').trim().length)[0]||null;
  }
  function gxt231PlainTitle(anchor,raw){
    if(!anchor||!raw||!/^https?:$/.test(new URL(raw,location.href).protocol))return false;
    anchor.setAttribute('data-gxt-href',raw);
    if(!anchor.querySelector?.('.video-title'))anchor.classList.add('gxt-readable-title');
    anchor.removeAttribute('href');anchor.removeAttribute('target');anchor.removeAttribute('draggable');
    anchor.setAttribute('role','button');anchor.tabIndex=0;
    anchor.style.setProperty('user-select','text','important');
    anchor.style.setProperty('-webkit-user-select','text','important');
    anchor.style.setProperty('text-decoration','none','important');
    anchor.style.setProperty('text-decoration-line','none','important');
    if(anchor.dataset.gxt231Key!=='1'){
      anchor.dataset.gxt231Key='1';
      anchor.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();anchor.click();}});
    }
    return true;
  }
  function holdListLink(anchor,info){
    if(!anchor||isBt4gSite()||isBtsowSite())return;
    const raw=gxt231TitleHref(anchor);
    if(raw&&raw!=='#'&&!raw.startsWith('javascript:')){
      anchor.setAttribute('data-gxt-href',raw);
      if(anchor.getAttribute('href')==='#'||anchor.getAttribute('href')?.startsWith('javascript:'))anchor.setAttribute('href',raw);
    }
    anchor.removeAttribute('target');
    // Only links explicitly intercepted for in-place row expansion lose link decoration.
    anchor.style.setProperty('text-decoration','none','important');
    anchor.style.setProperty('text-decoration-line','none','important');
    if(raw&&/\/(?:torrent|view|v)\//i.test(raw)&&(isEnSite()||isSukebeiSite()||isJpSite())){try{gxt231PlainTitle(anchor,raw);}catch{}}
    if(anchor.dataset.gxtHold==='1')return;
    anchor.dataset.gxtHold='1';
    anchor.addEventListener('click',event=>{
      const el=event.target instanceof Element?event.target:event.target?.parentElement;
      if(el?.closest?.('button,[data-gxt-115-slot],[data-gxt-row-tools],a.gxt-115-control'))return;
      if(gxt221HasTitleSelection(el)){event.preventDefault();event.stopImmediatePropagation();return;}
      event.preventDefault();
      event.stopPropagation();
      if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      const host=anchor.closest('.movie-list .item,tr')||info?.card;
      const row=(host&&listRowInfo.get(host))||info;
      if(row)openSharedRow(row);
    },true);
  }
  function gxt231MagnetIndex(){
    const index=new Map(),put=(url,uri)=>{if(!url||!gxt228StrictMagnet(uri))return;index.set(url,uri);const id=rowIdentityKey(nativeIdentity(url));if(id)index.set(id,uri);};
    try{for(const item of Object.values(loadState().items||{}))put(item?.url,item?.magnet);}catch{}
    try{for(const [url,uri] of feedMagnetCache)put(url,uri);for(const [url,uri] of detailMemo)put(url,uri);}catch{}
    try{for(const [key,rec] of Object.entries(GM_getValue(GXT228_STORE,{})||{})){
      if(rec?.status!=='ready'||rec.until<=Date.now()||!gxt228StrictMagnet(rec.value))continue;
      if(key.startsWith('origin:')){put(key.slice(7),rec.value);continue;}
      try{const k=JSON.parse(key);if(k[1]==='magnet')put(k[4],rec.value);}catch{}
    }}catch{}
    return index;
  }
  function gxt231KnownMagnet(host,url,index=null){
    const key=rowIdentityKey(nativeIdentity(url)),local=index?.get(url)||index?.get(key)||'';
    if([rowMagnet(host),local,url?magnetFromPageUrl(url):''].some(v=>!!gxt228StrictMagnet(v)))return true;
    return [...(host?.querySelectorAll?.('[data-magnet],[data-clipboard-text],[data-href]')||[])].some(el=>['data-magnet','data-clipboard-text','data-href'].some(k=>!!gxt228StrictMagnet(el.getAttribute(k))));
  }
  function gxt231MagnetBadge(title){const badge=title?.nextElementSibling;if(badge?.matches('[data-gxt231-magnet]'))badge.remove();}
  function gxt231MarkMagnetRow(row,on=true){
    if(!row)return;
    if(typeof gxt242RowKeys!=='undefined'&&gxt242RowKeys.has(row))gxt242Badge(row,on?'含磁力':'待查');
    const title=row.matches?.('tr')&&isSukebeiSite()?gxt231SukebeiTitle(row):row.querySelector?.('.gxt-item-title,.gxt-avsox-title,.video-title,.gxt-readable-title');
    if(title)gxt231MagnetBadge(title,on);
  }
  function gxt231NavMagnetFlags(){for(const badge of bodyEl?.querySelectorAll('[data-gxt231-magnet]')||[])badge.remove();}
  function placeSharedFunctionButtons(candidates){
    ensureUnifiedList();
    markNativeUnread(candidates);
    paintListTitles(candidates,isEnSite()?'en':'jp');
    
    for(const c of candidates){
      const host=c.card.closest?.('tr')||c.card;
      if(!host)continue;
      host.classList.add('gxt-func-host');
      listRowInfo.set(host,c);
      listRowInfo.set(c.card,c);
      const link=c.titleEl?.closest?.('a:is([href],[data-gxt-href])')||(isSukebeiSite()?gxt231SukebeiTitle(host):host.querySelector('a:is([href*="/v/"],[data-gxt-href*="/v/"]),a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])'));
      if(link){listRowInfo.set(link,c);holdListLink(link,c);}
      
    }
    hideLowerResolutionDuplicates();
    gxt242AttachNative(candidates);
  }
  let nativeRowsDone='';
  function refreshNativeRows(){
    gxt227NativeBrowseBar(document.getElementById('gxt-avsox-plain'));
    const nodes=document.querySelectorAll('table.table-list tbody tr,table.torrent-list tbody tr,.movie-list .item,a.movie-card[href*="/movies/"]');
    const n=nodes.length;
    const sig=n?location.href+'|'+n+'|'+(nodes[0].getAttribute?.('href')||nodes[0].querySelector?.('a[href]')?.getAttribute('href')||'')+'|'+(nodes[n-1].getAttribute?.('href')||nodes[n-1].querySelector?.('a[href]')?.getAttribute('href')||''):'';
    if(isEnSite())gxt245PaintNative();
    if(n&&sig===nativeRowsDone&&![...nodes].some(node=>!batchRowHidden(node)&&(isSukebeiSite()?!!gxt231SukebeiTitle(node)&&(gxt231SukebeiTitle(node).dataset.gxt231Key!=='1'||gxt231SukebeiTitle(node).hasAttribute('href')):isJpSite()?!!node.querySelector('a.box[href],a[href*="/v/"]'):false))){placeTitleModeButton();return;}
    ensureUnifiedList();
    if(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)){placeTitleModeButton();if(n)nativeRowsDone=sig;return;}
    initNativeListBatches();
    // Apply cached replacements before binding detail and download handlers.
    if(isEnSite())gxt245PaintNative();
    const candidates=[];
    if(isEnSite()&&!/^\/torrent\//i.test(location.pathname)){
      for(const tr of document.querySelectorAll('table.table-list tbody tr')){
        if(batchRowHidden(tr)||tr.hasAttribute('data-gxt-res-hidden'))continue;
        const item=previewDetail(tr);if(item?.cell){item.title?.classList?.add('gxt-readable-title');candidates.push({card:item.cell,url:item.url,title:item.title.textContent||'',known:true,titleEl:item.title});}
      }
    }else if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      for(const card of document.querySelectorAll('.movie-list .item')){
        if(batchRowHidden(card))continue;
        const a=card.querySelector('a.box:is([href],[data-gxt-href])')||card.querySelector('a:is([href*="/v/"],[data-gxt-href*="/v/"])');if(!a)continue;
        let u;try{u=new URL(gxt231TitleHref(a),location.href);}catch{continue;}
        if(u.origin!==location.origin||!nativeIdentity(u.href)?.recognized)continue;
        const titleEl=card.querySelector('.video-title')||a;
        candidates.push({card,url:u.href,title:titleEl.textContent||a.getAttribute('title')||'',known:true,titleEl});
      }
    }else if(isSukebeiSite()&&!/^\/view\//i.test(location.pathname)){
      try{stampSukebeiDates();}catch{}
      for(const tr of document.querySelectorAll('table.torrent-list tbody tr')){
        if(batchRowHidden(tr))continue;
        const a=gxt231SukebeiTitle(tr);if(!a)continue;
        let u;try{u=new URL(gxt231TitleHref(a),location.href);}catch{continue;}
        if(u.origin!==location.origin||!nativeIdentity(u.href)?.recognized)continue;
        const card=a.closest('td');if(card){a.classList.add('gxt-readable-title');candidates.push({card,url:u.href,title:a.getAttribute('title')||a.textContent||'',known:true,titleEl:a});}
      }
    }else if(isAvsoxSite()&&/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)){
      const heading=document.querySelector('section.movie-detail h1, .movie-detail h1, .movie-info h1, h1');
      const card=heading?.closest('section,.movie-detail,article')||heading?.parentElement;
      if(heading&&card)candidates.push({card,url:location.href.split('#')[0],title:(heading.textContent||'').replace(/\s+/g,' ').trim(),known:true,titleEl:heading});
    }else if(isAvsoxSite()){
      for(const a of document.querySelectorAll('a.movie-card[href*="/movies/"]')){
        if(batchRowHidden(a))continue;
        let u;try{u=new URL(gxt231TitleHref(a),location.href);}catch{continue;}
        if(!/(^|\.)avsox\./i.test(u.hostname))continue;
        const titleEl=a.querySelector('.movie-name')||a;
        const title=(titleEl.textContent||a.getAttribute('title')||'').replace(/\s+/g,' ').trim();
        if(title)candidates.push({card:a,url:u.href,title,known:true,titleEl});
      }
    }else if(isBt4gSite()||isBtsowSite()){
      for(const row of fileSearchResults()){
        if(batchRowHidden(row.card))continue;
        candidates.push({card:row.card,url:row.url,title:row.title,known:true,titleEl:row.titleEl});
      }
    }else if(isFc2dbSite()&&/^\/new(?:\/|$)/i.test(location.pathname)){
      for(const card of document.querySelectorAll('.gxt-jp-card')){
        const a=[...card.querySelectorAll('a[href]')].find(el=>{try{const u=new URL(el.getAttribute('href'),location.href);return u.origin===location.origin&&!!jpRecordId(u.pathname,'fc2db');}catch{return false;}});
        if(!a)continue;const u=new URL(gxt231TitleHref(a),location.href);
        const titleEl=card.querySelector('.product__item__text h5,.title,.video-title')||a;
        candidates.push({card,url:u.href,title:titleEl.textContent||a.getAttribute('title')||'',known:true,titleEl});
      }
    }else{
      const page=nativeIdentity(location.href);
      let heading=null;
      if(page?.source==='1337x'&&/^\/torrent\//i.test(location.pathname))heading=document.querySelector('.box-info-heading h1, .box-info h1, h1');
      else if(page?.source==='javdb'&&/^\/v\//i.test(location.pathname))heading=document.querySelector('.video-detail h2, h2.title');
      else if(page?.source==='sukebei'&&/^\/view\//i.test(location.pathname))heading=document.querySelector('h3.panel-title, .panel-heading h3, .panel-title');
      const card=heading?.closest('.panel,section,.movie-detail,article')||heading?.parentElement;
      if(card){
        candidates.push({card,url:page.url,title:(heading.textContent||'').replace(/\s+/g,' ').trim(),known:true,titleEl:heading});
      }
    }
    for(const [card,entry] of nativeRows)if(!card.isConnected||!entry.bar.isConnected){nativeRows.delete(card);}
    if(!candidates.length){try{mountJavdbCopyButton();}catch{}hideLowerResolutionDuplicates();placeTitleModeButton();if(n)nativeRowsDone=sig;return;}
    markNativeUnread(candidates);
    if(nativeListPage()){placeSharedFunctionButtons(candidates);hideLowerResolutionDuplicates();placeTitleModeButton();if(n)nativeRowsDone=sig;return;}
    ensureRowStyle();
    const state=loadState(),archive=loadCollection(),lookup=rowLookup(state,archive);
    for(const c of candidates.slice(0,150))addRowTools(c.card,c.url,c.title,c.known,lookup,archive);
    for(const c of candidates){
      if(!c.titleEl?.isConnected)continue;
      const page=nativeIdentity(c.url);
      const host=c.card.closest?.('tr')||c.card;
      if(host&&host!==document.body)host.setAttribute('data-gxt-title-row','1');
      if(c.titleEl.classList)c.titleEl.classList.add('gxt-row-title');
      const source=page?.source||(isEnSite()?'1337x':isAvsoxSite()?'avsox':isBt4gSite()?'bt4g':isBtsowSite()?'btsow':'sukebei');
      const row=c.card.closest?.('.panel,section,article,tr')||c.card;
      const item={row,cell:c.card,title:c.titleEl,url:page?.url||c.url,id:(page?.id||'').split(':').pop(),fullId:page?.id||'',source,magnet:rowMagnet(row)||((source==='javdb'||source==='sukebei'||source==='avsox')?magnetsIn(document):'')||''};
      existingMagnetControl(item);
      ensureInlineWatchButton({...item,region:rowScope({source},c.title)},state);
      arrangeNativeLayout(item.cell,c.titleEl);
      if(source==='avsox')placeAvsoxResource(item.cell);
    }
    try{mountJavdbCopyButton();}catch{}
    if(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)&&candidates.length)avsoxReadyUrl=location.href;
    hideLowerResolutionDuplicates();
    placeTitleModeButton();
    if(n)nativeRowsDone=sig;
    // Prioritize only rows already rendered on this existing list. No additional
    // search, fetch, page traversal, or generated detail URLs are involved.
    const marker=listReturnTarget();
    if(marker){
      const byParent=new Map(),unread=new Set(groupedUnreadRecords(state).map(g=>g.primaryId));
      for(const candidate of candidates){
        const row=candidate.card.closest('tr'),parent=row?.parentElement,context=lookup(candidate.url,candidate.title,candidate.known),id=context?.item?.fullId;
        if(!parent||!id||(!unread.has(id)&&id!==marker.id))continue;
        const list=byParent.get(parent)||[];list.push({row,priority:id===marker.id?0:1});byParent.set(parent,list);
      }
      for(const [parent,list] of byParent){
        const desired=list.sort((a,b)=>a.priority-b.priority).map(x=>x.row);
        if(desired.every((row,i)=>parent.children[i]===row))continue;
        for(const row of desired.reverse())if(row.parentElement===parent)parent.insertBefore(row,parent.firstElementChild);
      }
    }
  }
  function nativeInlineAnchor(){
    const controls=[...document.querySelectorAll('button,a,[role="button"]')].filter(el=>!el.closest('#gxt-root,#gxt-native-toolbar,[data-gxt-row-tools]')&&el.getClientRects().length>0);
    const label=el=>String(el.textContent||'').trim().replace(/\s+/g,' ');
    const copy=controls.filter(el=>/^复制磁力(?:链接)?$/.test(label(el)));
    const cloud=controls.filter(el=>/^115(?:云|网盘)?(?:离线)?下载$|^115下载$|^115\s*\/\s*系统打开$/.test(label(el)));
    for(const c of copy)for(const d of cloud){
      let parent=c.parentElement;for(let i=0;i<3&&parent&&parent!==document.body;i++,parent=parent.parentElement){
        if(parent.contains(d)&&['DIV','SECTION','ARTICLE','P'].includes(parent.tagName)&&parent.children.length<=15&&parent.parentElement&&!['TABLE','TBODY','TR','UL','OL','FORM'].includes(parent.parentElement.tagName))return parent;
      }
    }
    return null;
  }
  function placeNativeToolbar(){
    if(!nativeBar?.isConnected)return;
    const anchor=nativeInlineAnchor();
    if(anchor){if(anchor.nextElementSibling!==nativeBar)anchor.insertAdjacentElement('afterend',nativeBar);nativeBar.dataset.inline='1';}
    else{nativeBar.dataset.inline='0';if(nativeBar.parentElement!==(document.body||document.documentElement))(document.body||document.documentElement).appendChild(nativeBar);}
    const fab=document.getElementById('gxt-fab');if(fab)fab.style.display=anchor?'':'none';
  }
  function refreshNativeToolbar(){
    if(nativeBar){nativeBar.remove();nativeBar=null;}
    nativeFingerprint='';
    gxt241NativeDetailRead();
    const fab=document.getElementById('gxt-fab');if(fab)fab.style.display='';
  }
  function refreshNativePanel(){}
  function gxt226StateSignature(state){
    return JSON.stringify([localCommit(state),Number(state?.updatedAt)||0,localCommit(gxt226LedgerHint),stateStorageWarning,stateWriteIssue,gxt226ReadIssue,pendingReads.size]);
  }
  let gxt226SyncForce=false;
  let gxt231TitleObserver=null;
  function gxt231WatchNativeTitles(){
    if(gxt231TitleObserver||typeof MutationObserver!=='function'||!(isSukebeiSite()||isJpSite()||isEnSite())||!nativeListPage())return;
    let timer=0;
    const selector='table.torrent-list tbody tr,table.table-list tbody tr,.movie-list .item';
    gxt231TitleObserver=new MutationObserver(changes=>{
      if(root?.style.display==='flex')return;
      if(!changes.some(m=>m.type==='attributes'?(m.target.dataset.gxt231Key==='1'&&m.target.hasAttribute('href')):[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches?.(selector)||n.querySelector?.(selector)||m.target.closest?.(selector)&&n.matches?.('a[href*="/view/"],a[href*="/v/"],a[href*="/torrent/"]')))))return;
      for(const change of changes)if(change.type==='attributes'&&change.target.dataset.gxt231Key==='1'&&change.target.hasAttribute('href')){const a=change.target,raw=a.getAttribute('href');try{if(raw&&!raw.startsWith('#'))gxt231PlainTitle(a,raw);}catch{}}
      clearTimeout(timer);timer=setTimeout(()=>{nativeRowsDone='';try{refreshNativeRows();}catch{}},100);
    });
    gxt231TitleObserver.observe(document.body||document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  }
  function nativeSync(force=false){
    if(force===true)gxt226SyncForce=true;
    if(document.hidden)return;
    try{reloadPending();}catch{}
    if(pendingReads.size){readRetryAttempts=0;if(readBusy())scheduleReadRetry();else scheduleReadFlush();}
    if(nativeSyncTimer!==null)clearTimeout(nativeSyncTimer);
    nativeSyncTimer=setTimeout(()=>{
      nativeSyncTimer=null;
      try{
        stateTurn=null;refreshNativeToolbar();
        if(root?.style.display==='flex'){
          const state=loadState(),next=gxt226StateSignature(state);
          const editing=root.contains(document.activeElement)&&document.activeElement?.matches?.('input,textarea,select,[contenteditable]');
          if((gxt226SyncForce||next!==gxt226RenderedSignature)&&!editing&&!collectionBusy){gxt226SyncForce=false;render();}
          return;
        }
        gxt226SyncForce=false;refreshNativeRows();
      }catch(err){console.warn('[gxt] sync',err);}
    },120);
  }
  function listButtonsMissing(){
    if(isAvsoxSite()&&!/\/movies\/[a-z0-9]+\/?$/i.test(location.pathname)){
      const cards=document.querySelectorAll('a.movie-card[href*="/movies/"]');
      if(!cards.length)return true;
      for(const card of cards){if(!batchRowHidden(card)&&!card.querySelector('[data-gxt-row-tools]'))return true;}
      return false;
    }
    if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      const cards=document.querySelectorAll('.movie-list .item');
      if(!cards.length)return true;
      for(const card of cards){if(!batchRowHidden(card)&&!card.querySelector('[data-gxt-title-colors]'))return true;}
      return false;
    }
    return false;
  }
  function initNativeToolbar(){
    gxt231WatchNativeTitles();
    try{refreshNativeToolbar();refreshNativeRows();}catch(err){console.warn('[gxt] native toolbar',err);}
    setTimeout(()=>{try{if(nativeBar)placeNativeToolbar();refreshNativeRows();}catch{}},1200);
    if((isAvsoxSite()||isJpSite())&&!document.documentElement.dataset.gxtButtonFill){
      document.documentElement.dataset.gxtButtonFill='1';
      let href=location.href;
      setInterval(()=>{
        if(document.hidden||location.href===href)return;
        href=location.href;
        gxt241NativeDetailRead();
        avsoxSortedUrl='';
        avsoxReadyUrl='';
        if(root?.style.display==='flex'||isAvsoxSite())return;
        try{refreshNativeRows();}catch{}
      },1000);
    }
    if((isBt4gSite()||isBtsowSite())&&typeof MutationObserver==='function'){
      let pending=false;
      new MutationObserver(mutations=>{
        if(pending||root?.style.display==='flex'||avsoxArranging)return;
        if(isAvsoxSite()&&location.href===avsoxReadyUrl)return;
        const relevant=mutations.some(change=>[...change.addedNodes].some(node=>{
          if(node.nodeType!==1||node.closest?.('[data-gxt-row-tools],[data-gxt-avsox-resource]'))return false;
        if(isAvsoxSite()){
          if(document.querySelector('a.movie-card [data-gxt-row-tools]'))return false;
          return node.matches?.('a.movie-card, h1, .movie-detail')||!!node.querySelector?.('a.movie-card, .movie-detail h1');
        }
          return node.matches?.('a[href^="magnet:"],a[href*="magnet:?"]')||!!node.querySelector?.('a[href^="magnet:"],a[href*="magnet:?"]');
        }));
        if(!relevant)return;
        pending=true;setTimeout(()=>{pending=false;try{refreshNativeRows();}catch{}},80);
      }).observe(document.documentElement,{childList:true,subtree:true});
    }
    if(typeof GM_addValueChangeListener==='function')for(const key of [STORE_KEY,COLLECTION_KEY,READ_PENDING_KEY,STATE_RECEIPT_KEY,GXT226_READ_LEDGER_KEY])GM_addValueChangeListener(key,(_name,_before,after,remote)=>{
      if(!remote)return;
      if(key===STORE_KEY)rememberStoredState(after,true);
      if(key===GXT226_READ_LEDGER_KEY)gxt226RememberLedger(after);
      stateTurn=null;nativeSync(key===COLLECTION_KEY);
    });
    window.addEventListener('focus',nativeSync);window.addEventListener('pageshow',nativeSync);window.addEventListener('popstate',nativeSync);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)nativeSync();});
  }
  const GXT235_RETURN='gxt235-return-tickets';
  const GXT235_PREFIX='#gxt235-return-';
  function gxt235Tickets(){try{const found=GM_getValue(GXT235_RETURN,{})||{};return Object.fromEntries(Object.entries(found).filter(([,x])=>x?.expires>Date.now()).slice(-18));}catch{return {};}}
  function gxt235Url(raw){try{const u=new URL(raw,location.href);if(!/^https?:$/.test(u.protocol))return '';u.hash='';return u.href;}catch{return '';}}
  function gxt235StartBrowse(raw){
    if(root?.style.display!=='flex'||scanning||handoffBusy||foreignLease())return false;
    const url=new URL(raw,location.href);if(url.hash||!sourceFromUrl(url.href)&&!/(^|\.)knaben\.org$/i.test(url.hostname))return false;
    if(gxt235Url(url.href)===gxt235Url(location.href))return false;
    try{
      gxt227FlushScrollPass();if(pendingReads.size)flushPendingReads();if(pendingReads.size)return false;
      const snapshot=gxt222Snapshot();if(!snapshot)return false;
      const token=leaseToken(),tickets=gxt235Tickets();
      tickets[token]={from:gxt235Url(location.href),to:gxt235Url(url.href),snapshot,expires:Date.now()+12*3600000};
      GM_setValue(GXT235_RETURN,tickets);url.hash=GXT235_PREFIX+token;location.assign(url.href);return true;
    }catch{return false;}
  }
  function gxt235ReadRoute(){
    const hash=location.hash;if(!hash.startsWith(GXT235_PREFIX))return null;
    const tokens=gxt235Tickets(),id=hash.slice(GXT235_PREFIX.length).replace(/^resume-/,'');const ticket=tokens[id],resume=hash.startsWith(GXT235_PREFIX+'resume-');
    if(!ticket||gxt235Url(location.href)!==(resume?ticket.from:ticket.to))return null;
    try{const next={...history.state};if(resume){delete next.gxt235Return;delete next.gxtSingleUnread;}else next.gxt235Return=id;history.replaceState(next,'',gxt235Url(location.href));}catch{}
    return resume?ticket.snapshot:null;
  }
  function gxt235PanelBack(){
    if(view.type==='home'){gxt230ArmBack();return;}
    gxt227FlushScrollPass();
    try{if(history.state?.gxtSingleUnread){const next={...history.state};delete next.gxtSingleUnread;delete next.gxtUnreadReturn;history.replaceState(next,'',location.href);}}catch{}
    view=gxt230BackParent(view);const f=view.gxt235Filters;if(f){({collectionQuery,collectionPage,collectionStatus,collectionSort}=f);delete view.gxt235Filters;}forceScrollTop=false;gxt230ArmBack();render();
  }
  function gxt236RestoreNavigation(){
    try{const id=history.state?.gxt235Return,ticket=id&&gxt235Tickets()[id];
      if(!ticket||ticket.to!==gxt235Url(location.href)||!ticket.snapshot||!['1337x','avsox','javdb','sukebei','fc2db','bt4g','btsow'].includes(sourceFromUrl(location.href)))return false;
      gxt222ResumeSnapshot(ticket.snapshot);return true;
    }catch{return false;}
  }
  function gxt235NativePrevious(){
    try{
      const id=history.state?.gxt235Return,ticket=id&&gxt235Tickets()[id];
      if(ticket&&ticket.to===gxt235Url(location.href))return ticket.from+GXT235_PREFIX+'resume-'+id;
      const u=new URL(document.referrer);if(u.origin===location.origin&&gxt235Url(u.href)!==gxt235Url(location.href)&&!/\/cdn-cgi\/|challenge/i.test(u.pathname)&&!/^\/(?:torrent|view|v)\//i.test(u.pathname)&&!/\/movies\/[a-z0-9]+\/?$/i.test(u.pathname))return u.href;
    }catch{}return '';
  }
  function gxt233NativeBack(){
    if(pageNeedsHands())return;
    let b=document.getElementById('gxt233-back');
    const route=gxt235NativePrevious();
    if(!b){b=document.createElement('button');b.id='gxt233-back';b.type='button';b.textContent='← 返回';
      b.style.cssText='position:fixed;left:10px;top:calc(8px + env(safe-area-inset-top));z-index:2147483645;border:1px solid #dce3eb;border-radius:10px;background:#f1f5f9;color:#475569;min-height:44px;padding:0 13px;font:650 14px system-ui';
      b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
        if(root?.style.display==='flex'){gxt235PanelBack();return;}
        const native=gxt230BackNative;
        if(native?.isConnected&&native.matches('.gxt-avsox-row.gxt-open,.gxt-func-open,.gxt-row-open')){if(native.matches('.gxt-avsox-row'))closeAvsoxPlainRow(native);else{native.classList.remove('gxt-force-pic','gxt-func-open','gxt-row-open');native.classList.add('gxt-force-list');syncPicButton();}gxt230BackNative=null;return;}
        if(gxt236RestoreNavigation())return;
        const previous=gxt235NativePrevious();if(previous){location.replace(previous);return;}
        openNavPanel();
      });
      (document.body||document.documentElement).append(b);
    }
    b.hidden=!route&&!onDetailDocument();
  }
  function injectFab() {
    gxt233NativeBack();
    placeAvsoxTidyButton();
    if(document.getElementById('gxt-fab'))return;
    const fab=document.createElement('button');fab.id='gxt-fab';fab.textContent='导航';
    Object.assign(fab.style,{position:'fixed',right:'14px',left:'auto',bottom:'calc(108px + env(safe-area-inset-bottom))',zIndex:2147483646,width:'108px',height:'44px',padding:'0 12px',background:'rgba(255,255,255,.62)',color:'#14944f',border:'1px solid rgba(255,255,255,.85)',borderRadius:'999px',font:'700 15px/44px system-ui',textAlign:'center',boxShadow:'0 8px 24px rgba(18,70,51,.12)',backdropFilter:'blur(18px) saturate(1.5)',webkitBackdropFilter:'blur(18px) saturate(1.5)',cursor:'pointer'});
    fab.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openNavPanel();});if(nativeBar?.isConnected&&nativeBar.dataset.inline!=='1')fab.style.display='none';(document.body||document.documentElement).appendChild(fab);
    if(!document.documentElement.dataset.gxtNavHome){
      document.documentElement.dataset.gxtNavHome='1';
      document.addEventListener('click',event=>{
        const raw=event.target;
        const t=raw instanceof Element?raw:raw?.parentElement;
        if(!(t instanceof Element)||!t.closest('#gxt-fab,#gxt-avsox-back'))return;
        event.preventDefault();
        event.stopPropagation();
        openNavPanel();
      },true);
    }
  }
  function ensureUI() {
    if(root)return;
    const style=document.createElement('style');
    style.textContent=`
      #gxt-root{position:fixed;inset:0;z-index:2147483647;background:#eff5f1;color:#111;font:15px/1.45 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;display:none;flex-direction:column;overflow:hidden}
      #gxt-root *{box-sizing:border-box}
      #gxt-root button{cursor:pointer;font-family:inherit}
      .gxt-top{padding:calc(12px + env(safe-area-inset-top)) 14px 10px;background:#fff;border-bottom:1px solid #eee;flex:0 0 auto}
      .gxt-title{font-size:20px;font-weight:800;letter-spacing:.2px}
      .gxt-sub{font-size:13px;color:#555;margin-top:4px}
      .gxt-source-note{font-size:20px;line-height:1.35;font-weight:800;color:#d00000;margin:8px 0}
      .gxt-source-switch .gxt-btn{font-size:16px;font-weight:800;padding:10px 14px}
      .gxt-bar{display:flex;align-items:center;gap:8px;margin-top:10px}
      .gxt-back{border:1px solid #d9d9d9;background:#fff;border-radius:999px;padding:7px 12px;font-size:14px}
      .gxt-bar-title{flex:1;text-align:center;font-weight:700;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .gxt-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 96px}
      .gxt-card{background:#fff;border:1px solid #dce7df;border-radius:16px;padding:14px;margin-bottom:10px;display:flex;align-items:center;gap:8px;min-height:64px;box-shadow:0 1px 2px rgba(0,0,0,.03)}
      .gxt-card.is-new{background:#fff3f5;border-color:#f1a5b0}
      .gxt-card.is-new .gxt-name{color:#bb2440}
      .gxt-row-main{flex:1;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer}
      .gxt-name{font-size:17px;font-weight:600;word-break:break-word}
      .gxt-info{display:flex;align-items:center;gap:6px;flex:0 0 auto}
      .gxt-count{background:#f1f3f5;color:#555;border-radius:999px;padding:3px 8px;font-size:13px;white-space:nowrap}
      .gxt-new{background:#ffe5ea;color:#bb2440;border:1px solid #f1a5b0;border-radius:999px;padding:2px 7px;font-size:12px;font-weight:700}
      .gxt-btbtn{border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;border-radius:999px;padding:8px 12px;font-size:13px;font-weight:700;flex:0 0 auto;box-shadow:0 6px 16px rgba(18,70,51,.08);backdrop-filter:blur(16px) saturate(1.45)}
      .gxt-arrow{border:0;background:transparent;color:#999;font-size:26px;padding:0 2px;line-height:1;flex:0 0 auto}
      .gxt-stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .gxt-stat-card{background:#fff;border:1px solid #dce7df;border-radius:16px;padding:16px 14px;min-height:92px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer}
      .gxt-stat-card .big{font-size:18px;font-weight:800}
      .gxt-stat-card .small{font-size:13px;color:#666}
      .gxt-badge{display:inline-block;background:#ffe5ea;color:#bb2440;border-radius:999px;padding:2px 7px;font-size:12px;font-weight:700;margin-left:4px}
      .gxt-btn-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
      .gxt-unread-pager{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:10px 0;padding:8px;border:1px solid #d2e8df;border-radius:12px;background:#e8f7ed;color:#126046;font-size:13px;font-weight:650;text-align:center}.gxt-unread-pager .gxt-btn{flex:0 0 auto;min-width:76px;padding:9px 12px;background:#22c55e;border-color:#22c55e;color:#fff;box-shadow:none}.gxt-unread-pager .gxt-btn:disabled{background:#d7e8df;border-color:#c5ddd2;color:#5d7f70;opacity:1}
      .gxt-btn{border:1px solid rgba(20,148,79,.28);background:rgba(255,255,255,.72);color:#14944f;border-radius:999px;padding:9px 12px;font-size:14px;font-weight:700;box-shadow:0 6px 16px rgba(18,70,51,.08);backdrop-filter:blur(16px) saturate(1.45)}
      .gxt-btn.blue{background:#15803d;border-color:#15803d;color:#fff;box-shadow:none}
      .gxt-go-site-wrap{display:flex;margin:8px 14px 4px}
      .gxt-go-site{display:inline-flex;width:auto;box-sizing:border-box;align-items:center;justify-content:center;min-height:40px;padding:7px 14px;border:1px solid #22c55e;border-radius:999px;background:#22c55e;color:#fff;font:700 13px/1.25 system-ui,sans-serif;cursor:pointer;box-shadow:none}
      .gxt-btn.green{background:#22c55e;border-color:#22c55e;color:#fff}
      .gxt-btn.red{background:#fff;border-color:#fecdd3;color:#e11d48}
      .gxt-ext-wrap{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
      .gxt-ext{border:1px solid #22c55e;background:#22c55e;color:#fff;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:700}
      .gxt-collect-field{display:block;font-size:14px;font-weight:600;margin-bottom:12px}
      .gxt-collect-field input,.gxt-collect-field textarea{display:block;width:100%;box-sizing:border-box;margin-top:5px;border:1px solid #dce7df;border-radius:8px;padding:9px;background:#fff;color:#172c20;font:inherit;font-weight:400}
      .gxt-item{background:#fff;border:1px solid #dce7df;border-radius:14px;padding:12px;margin-bottom:10px}
      .gxt-item.fresh{background:#fff8f8;border-color:#ffc2ca}
      .gxt-item-title{font-size:15px;font-weight:650;line-height:1.35;word-break:break-word}
      .gxt-item-meta{font-size:12.5px;color:#666;margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .gxt-pill{background:#f3f4f6;border-radius:999px;padding:2px 7px;font-size:12px;color:#555}
      /* Same compact, wrapping action layout as the existing list toolbar. */
      .gxt-unread-list-row{border:2px solid #14944f;border-radius:12px;background:#fff;padding:12px 0;margin:10px 12px;overflow:hidden;box-shadow:none}
      .gxt-unread-list-row[data-read-state="new"],.gxt-unread-list-row[data-read-state="read"],.gxt-unread-list-row[data-read-state="pending"]{box-shadow:none}
      #gxt-root .gxt-unread-list-row:not(.gxt-name-row)[data-read-state="new"]{background:#fff5f6;border-color:#e11d48;box-shadow:inset 4px 0 0 #e11d48}
      .gxt-unread-flag{display:inline-block;margin-right:6px;padding:1px 7px;border-radius:999px;background:#e11d48;color:#fff;font-size:12px;font-weight:800;vertical-align:1px}
      .gxt-unread-list-row .gxt-item-title{font-size:17px;font-weight:750;line-height:1.45;white-space:normal;overflow-wrap:anywhere;word-break:break-word;display:block;width:100%;max-width:100%;padding:0 14px;color:#14382c;cursor:pointer;box-sizing:border-box}
      .gxt-unread-list-row .gxt-item-meta{margin-top:8px;font-size:12px;padding:0 14px}
      .gxt-unread-list-row .gxt-pill{font-size:12px}
      .gxt-unread-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;padding:0 14px}
      .gxt-unread-tools.gxt-btn-band{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:8px}
      .gxt-btn-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
      .gxt-unread-tools button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;font:700 13px/1.25 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation;box-shadow:0 6px 16px rgba(18,70,51,.08);backdrop-filter:blur(16px) saturate(1.45);-webkit-backdrop-filter:blur(16px) saturate(1.45)}
      .gxt-unread-tools button.primary,.gxt-unread-tools button.gxt-detail-btn{background:#22c55e;color:#fff;border-color:#22c55e}
      .gxt-unread-tools button[data-action="unread-search"]{background:rgba(255,255,255,.68);border-color:rgba(255,255,255,.85);color:#14944f}
      .gxt-unread-tools button[data-active="1"],.gxt-unread-tools button[data-action="unread-save"][data-active="1"],.gxt-unread-tools button[data-action="seen-item"][data-seen="1"]{background:#22c55e;color:#fff;border-color:#22c55e}
      .gxt-unread-tools button[data-action="unread-copy-title"],.gxt-unread-tools button[data-action="feed-copy"],.gxt-unread-tools button[data-action="reference-settings"],.gxt-unread-tools button[data-action="unread-local"],.gxt-unread-tools button[data-action="feed-local"]{background:rgba(255,255,255,.68);color:#14944f;border-color:rgba(255,255,255,.85)}
      .gxt-unread-tools a.gxt-115-link,.gxt-no-seed{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:7px 12px;border-radius:999px;font:700 13px/1.25 system-ui,sans-serif;text-decoration:none}
      .gxt-unread-tools a.gxt-115-link,.gxt-unread-tools button.gxt-115-link,.gxt-115-slot button.gxt-115-link,.gxt-item-actions .gxt-115-link{border:1px solid #e11d48;background:#e11d48;color:#fff;box-shadow:none}
      .gxt-no-seed{border:1px solid #f0b4b4;background:#fff1f1;color:#b42318}
      .gxt-auto-magnet{display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;color:#8a5a00;font:600 12px/1.35 system-ui,sans-serif}
      .gxt-search-magnet,.gxt-auto-magnet .gxt-found-link,.gxt-auto-magnet button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;border:1px solid #e8c66f;background:#fff8e8;color:#79510e;border-radius:8px;padding:7px 11px;font:700 14px/1.2 system-ui,sans-serif;text-decoration:none}
      .gxt-hunt-none{color:#d01212;font-size:17px;font-weight:800}
      .gxt-magnet-wait{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:7px 11px;border-radius:8px;border:1px solid #e8c66f;background:#fff8e8;color:#8a5a00;font:700 13px/1.25 system-ui,sans-serif}
      .gxt-magnet-state{display:inline-flex;align-items:center;min-height:40px;padding:0 2px;font:800 16px/1.2 system-ui,sans-serif}
      .gxt-magnet-state.is-ready{color:#087747}
      .gxt-magnet-state.is-wait{color:#a15c00}
      .gxt-magnet-state.is-none{color:#d01212;font-size:18px}
      .gxt-unread-preview{box-sizing:border-box;width:100%;min-width:0;max-width:100%;margin:12px 0 0;padding:0;overflow:hidden}
      .gxt-unread-preview img{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;margin:0!important;border-radius:0;object-fit:contain!important}
      .gxt-unread-tools button:disabled{opacity:.48;cursor:default}
      .gxt-unread-tools button:focus-visible,.gxt-unread-list-row .gxt-item-title:focus-visible{outline:2px solid #16805b;outline-offset:2px}
      .gxt-magnet{font-size:12px;color:#444;word-break:break-all;margin-top:8px;background:#f8fafc;border-radius:8px;padding:8px;border:1px dashed #d7dee8}
      .gxt-item-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
      .gxt-item-actions button,.gxt-item-actions .gxt-115-link{border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;border-radius:999px;padding:7px 12px;font-size:13px}
      .gxt-item-actions .gxt-115-link{color:#fff;text-decoration:none;border-color:#e11d48;background:#e11d48;font-weight:700;display:inline-flex;align-items:center}
      .gxt-item-actions button.primary{background:#22c55e;border-color:#22c55e;color:#fff}
      .gxt-download-state{background:#edf3ee;color:#50745e;font-weight:600}
      .gxt-empty{text-align:center;color:#777;padding:36px 16px;font-size:14px}
      .gxt-nav{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #dce7df;display:flex;gap:6px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));z-index:5}
      .gxt-nav button{flex:1;min-width:0;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.68);color:#14944f;border-radius:999px;padding:10px 4px;font-size:13px;font-weight:700;box-shadow:0 6px 16px rgba(18,70,51,.08);backdrop-filter:blur(16px) saturate(1.45)}
      .gxt-nav button.primary{background:#04965b;border-color:#04965b;color:#fff}
      .gxt-nav button:disabled{opacity:.6}
      .gxt-progress{position:absolute;left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom));background:#111;color:#fff;border-radius:12px;padding:10px 12px;font-size:13px;z-index:8;white-space:pre-line;display:none;pointer-events:none}
      .gxt-backup-box{width:100%;min-height:180px;border:1px solid #d0d7de;border-radius:12px;padding:10px;font-size:12px;font-family:monospace;background:#fff;color:#111}
      .gxt-note{background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:12px;padding:10px 12px;font-size:13px;margin-bottom:10px}
      .gxt-section{font-size:14px;color:#555;margin:12px 4px 8px;font-weight:700}
      .gxt-scan-info{font-size:12px;color:#64748b;margin-top:4px;overflow-wrap:anywhere}
      .gxt-scan-info.failed{color:#b45309}
      .gxt-pause{position:absolute;inset:0;background:rgba(0,0,0,.48);display:none;align-items:center;justify-content:center;padding:16px;z-index:20}
      .gxt-pause-card{background:#fff;color:#111;border-radius:16px;max-width:440px;width:100%;padding:16px;box-shadow:0 8px 36px rgba(0,0,0,.28)}
      .gxt-pause-title{font-size:18px;font-weight:750;margin-bottom:8px}
      .gxt-pause-detail{font-size:14px;white-space:pre-line;overflow-wrap:anywhere}
      .gxt-link-row{background:#fff;border:1px solid #dce7df;border-radius:14px;margin-bottom:10px;padding:12px}
      .gxt-link-url{color:#64748b;font-size:12px;word-break:break-all;margin-top:4px}
      .gxt-card.failed{border-color:#fbbf24}
      .gxt-file-input{display:none}
      #gxt-root{color:#16352b;--gxt-green:#14944f;--gxt-deep:#126046;--gxt-border:#d2e8df;--gxt-muted:#506e61;background:#eef5f1}
      #gxt-root .gxt-top{background:#fff;color:#14382c;border-bottom:1px solid #d7eee4;padding:calc(14px + env(safe-area-inset-top)) 16px 13px}
      #gxt-root .gxt-top .gxt-sub{color:#5d7468}
      #gxt-root .gxt-top .gxt-bar span{color:#245d47!important}
      #gxt-root .gxt-back{border:1px solid rgba(20,148,79,.35);color:#14944f;background:rgba(255,255,255,.78);min-height:36px}
      .gxt-headline{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #gxt-root .gxt-title{font-size:22px;font-weight:800}
      .gxt-close{background:transparent;border:0;color:#124633;font-size:27px;width:40px;height:40px;line-height:1;border-radius:12px}
      .gxt-overview{background:#fff;border:1px solid var(--gxt-border);border-radius:18px;padding:14px 12px 10px;margin-bottom:12px;box-shadow:0 2px 5px rgba(15,65,34,.04)}
      .gxt-overview-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center}
      .gxt-overview-cell{min-width:0;padding:2px 4px 8px;border:0;background:transparent;color:var(--gxt-muted);font-size:14px}
      .gxt-overview-cell+ .gxt-overview-cell{border-left:1px solid var(--gxt-border)}
      .gxt-overview-number{display:block;color:var(--gxt-deep);font-size:30px;font-weight:800;line-height:1.18;word-break:break-all;font-variant-numeric:tabular-nums}
      .gxt-overview-number.has-new{color:#cb2943}
      .gxt-overview-foot{border-top:1px solid var(--gxt-border);padding-top:8px;text-align:center;font-size:12px;color:var(--gxt-muted)}
      #gxt-root .gxt-stat-card{padding:14px 11px;min-height:108px;gap:8px;box-shadow:0 2px 6px rgba(15,65,34,.055);text-align:left;width:100%;color:inherit}
      .gxt-stat-top{display:flex;align-items:center;flex-wrap:wrap;gap:5px}
      #gxt-root .gxt-stat-card .big{font-size:17px;font-weight:750}
      #gxt-root .gxt-stat-card .small{font-size:13px;color:var(--gxt-muted)}
      .gxt-stat-mark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9px;background:#e1f6e9;color:var(--gxt-deep);font-size:16px;font-weight:750}
      #gxt-root .gxt-badge{white-space:nowrap;margin:0;background:#cc2944;color:white;font-size:10px;padding:2px 6px}
      .gxt-quick-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .gxt-quick{background:white;border:1px solid var(--gxt-border);border-radius:13px;color:#214332;font-size:15px;font-weight:650;padding:12px 6px;min-height:48px}
      .gxt-quick i{font-style:normal;color:var(--gxt-green);margin-right:5px;font-size:17px}
      .gxt-status{background:#e2f6e9;color:var(--gxt-deep);border-radius:12px;padding:10px 12px;font-size:13px;margin:12px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;overflow-wrap:anywhere}
      .gxt-status.warn{background:#fff4df;color:#96550b}
      .gxt-status button{border:0;background:transparent;color:inherit;font-weight:700;white-space:nowrap;padding:5px}
      .gxt-keyword-box{margin:0 12px 8px}
      .gxt-keyword-row{display:flex;gap:8px;align-items:center}
      .gxt-keyword-row input{flex:1;min-width:0;border:1px solid var(--gxt-border);border-radius:12px;background:#fff;color:#172c20;font:16px/1.4 system-ui,sans-serif;min-height:44px;padding:8px 12px}
      .gxt-keyword-row .gxt-btn{min-height:44px;padding:8px 16px}
      .gxt-search{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--gxt-border);border-radius:13px;padding:2px 10px;margin-bottom:12px}
      #gxt-root .gxt-search input{flex:1;min-width:0;background:transparent;border:0;outline:none;color:#172c20;font-family:inherit;line-height:1.4;font-size:16px;min-height:44px;padding:8px 0}
      .gxt-search button{background:transparent;border:0;color:var(--gxt-muted);font-size:20px;padding:8px}
      .gxt-search-symbol{color:var(--gxt-deep);font-size:20px}
      .gxt-result-category{display:block;color:var(--gxt-deep);font-size:12px;margin-top:3px}
      .gxt-scan-totals{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:6px;margin:8px 0}
      .gxt-scan-totals div{background:#f2f8f4;border-radius:9px;padding:8px;font-size:12px;color:var(--gxt-muted)}
      .gxt-scan-totals b{display:block;font-size:20px;color:var(--gxt-deep)}
      .gxt-meter{height:6px;border-radius:8px;background:#e0ebe3;overflow:hidden;margin:9px 0}
      .gxt-meter span{display:block;background:var(--gxt-green);height:100%;border-radius:8px}
      .gxt-history-failure{font-size:12px;color:#9b4f14;overflow-wrap:anywhere;margin-top:5px}
      #gxt-root .gxt-nav{padding:7px 8px calc(8px + env(safe-area-inset-bottom));gap:4px}
      #gxt-root .gxt-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:57px;border:0;gap:2px;color:#526657;font-size:12px;background:#fff;padding:5px 2px}
      #gxt-root .gxt-nav button.active{color:var(--gxt-deep);background:#e8f7ed}
      #gxt-root .gxt-nav button.primary{background:var(--gxt-green);color:#fff}
      .gxt-nav-icon{display:block;font-size:21px;line-height:1.1;font-weight:700}
      #gxt-root .gxt-body{flex:1 1 0;height:0;min-height:0;overflow-x:hidden;overflow-y:auto;padding:8px 0 calc(98px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y pinch-zoom}
      #gxt-root .gxt-pager-sticky{position:sticky;top:0;z-index:6;margin:8px 12px}
      #gxt-root .gxt-unread-list-row{width:auto;max-width:none;margin:10px 12px}
      #gxt-root .gxt-name-row{display:flex;flex-direction:row;align-items:center;gap:6px;width:auto;margin:4px 8px;padding:5px 8px;border-width:1px;border-radius:8px;overflow:hidden}
      #gxt-root .gxt-name-row .gxt-item-title{flex:1 1 auto;min-width:0;width:auto;max-width:100%;font-size:15px;font-weight:650;line-height:1.25;padding:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #gxt-root .gxt-name-row .gxt-item-meta{margin:0;padding:0;flex:none;white-space:nowrap}
      #gxt-root .gxt-name-row .gxt-unread-count{flex:none;border:0;cursor:pointer}
      #gxt-root .gxt-name-row .gxt-unread-tools{margin:0;padding:0;gap:4px;flex:none}
      #gxt-root .gxt-name-row .gxt-unread-tools button,#gxt-root .gxt-name-row .gxt-unread-tools button[data-tab="all"]{background:#22c55e;color:#fff;border-color:#22c55e;box-shadow:none}
      #gxt-root .gxt-item-title[data-action]{cursor:pointer} #gxt-root .gxt-item-title{font-size:17px} #gxt-root .gxt-stat-card{background:#fff;border-color:var(--gxt-border)}
      #gxt-root [hidden]{display:none!important}
      #gxt-root.gxt-no-list-preview .gxt-unread-preview{display:none!important}
      @media(max-width:350px){#gxt-root .gxt-stat-card .big{font-size:15px}.gxt-stat-mark{display:none}#gxt-root .gxt-quick{font-size:14px}.gxt-card{padding:10px}}


    `;
    document.documentElement.appendChild(style);
    ensureShared1337Look();
    root=document.createElement('div');root.id='gxt-root';
    root.innerHTML='<div class="gxt-top"><div id="gxt-top-inner"></div></div><div class="gxt-body" id="gxt-body"></div><div class="gxt-progress" id="gxt-progress"></div><div class="gxt-nav" id="gxt-nav"></div><div id="gxt-pause" class="gxt-pause"></div><input type="file" id="gxt-file-input" class="gxt-file-input" accept=".json,application/json,text/plain">';
    document.documentElement.appendChild(root);
    topEl=root.querySelector('#gxt-top-inner');bodyEl=root.querySelector('#gxt-body');navEl=root.querySelector('#gxt-nav');progressEl=root.querySelector('#gxt-progress');pauseEl=root.querySelector('#gxt-pause');
    root.querySelector('#gxt-file-input').addEventListener('change',importBackupFile);
    root.addEventListener('click',onRootClick);
    root.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('.gxt-unread-list-row .gxt-item-title[role="button"]')){event.preventDefault();event.target.click();}});
    root.addEventListener('input',onSearchInput);
    root.addEventListener('input',gxt226SchedulePanel);bodyEl.addEventListener('scroll',gxt226SchedulePanel,{passive:true});
    root.addEventListener('focusout',e=>{if(gxt226SyncForce||e.target?.matches?.('input,textarea,select,[contenteditable]'))nativeSync();});
    bindUnreadScroll();
  }
  // Use history-entry state rather than a global preference, so unrelated
  // tabs, detail links, and newly opened pages do not inherit the panel.
  function rememberHomePanel(open){
    try{
      const prior=history.state;
      if(open?(prior?.gxtHomeOpen===true&&!prior?.gxtSingleUnread):prior?.gxtHomeOpen!==true)return;
      const next={...prior};
      if(open){next.gxtHomeOpen=true;delete next.gxtSingleUnread;}
      else delete next.gxtHomeOpen;
      history.replaceState(next,'',location.href);
    }catch{}
  }
  function gxt230ArmBack(){
    if(gxt222Leaving)return;
    try{
      if(history.state?.gxt230Back){gxt230BackId=history.state.gxt230Back;return;}
      gxt230BackId=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
      history.pushState({...history.state,gxt230Back:gxt230BackId},'',location.href);
    }catch{gxt230BackId='';}
  }
  function gxt230BackParent(v){
    if(v?.parent)return v.parent;
    if(v?.type==='scan-picker')return {type:'scans'};
    if(v?.type==='unread-record')return {type:'unread'};
    if(['record','collection-edit','collection-cat','collection-key','collection-link'].includes(v?.type))return {type:'collection'};
    if(v?.type==='ext-edit')return {type:'ext-settings'};
    if(v?.type==='detail'&&v.catId)return {type:'cat',catId:v.catId};
    if(v?.type==='detail'){const entry=entryByKey(loadState(),v.key);if(entry?.catId)return {type:'cat',catId:entry.catId};}
    return {type:'home'};
  }
  function gxt230HandleBack(){
    if(gxt230ClosingGuard){gxt230ClosingGuard=false;gxt230BackId='';return true;}
    if(!gxt230BackId||history.state?.gxt230Back===gxt230BackId)return false;
    gxt230BackId='';
    const dialog=document.getElementById('gxt230-dialog');
    if(dialog){dialog.remove();if(root?.style.display==='flex'||gxt230BackNative?.isConnected)gxt230ArmBack();return true;}
    const viewer=document.getElementById('gxt-221-viewer');
    if(viewer){viewer._gxt230Close?.();if(root?.style.display==='flex'||gxt230BackNative?.isConnected)gxt230ArmBack();return true;}
    if(root?.style.display==='flex'){
      const opened=[...root.querySelectorAll('.gxt-unread-list-row.gxt-row-open:not(.gxt-name-row)')];
      if(opened.length){toggleTitleRow(opened.at(-1));gxt230ArmBack();gxt226SavePanel(true);return true;}
      if(view.type!=='home'){gxt235PanelBack();return true;}
      gxt230ArmBack();return true;
    }
    const native=gxt230BackNative;gxt230BackNative=null;
    if(native?.isConnected){
      if(native.matches('.gxt-avsox-row.gxt-open'))closeAvsoxPlainRow(native);
      else if(native.classList.contains('gxt-func-open')||native.classList.contains('gxt-row-open')){native.classList.remove('gxt-force-pic','gxt-func-open','gxt-row-open');native.classList.add('gxt-force-list');syncPicButton();}
      return true;
    }
    return false;
  }
  function gxt230ReleaseBack(){
    if(!gxt230BackId||history.state?.gxt230Back!==gxt230BackId)return;
    try{const next={...history.state};delete next.gxt230Back;history.replaceState(next,'',location.href);}catch{}
    gxt230ClosingGuard=false;gxt230BackId='';
  }
  function openPanel(){captureUpgradeBackup();ensureUI();root.style.display='flex';gxt230ArmBack();render();}
  function closePanel(){
    gxt222ClearHistory();gxt226ClearPanel();gxt226PanelViewport(false);
    if(root)root.style.display='none';
    rememberHomePanel(false);gxt230ReleaseBack();
    if(view.type==='unread'){delete view.unreadVisit;view.unreadPage=0;resetUnreadScroll();renderedViewKey='';}
    try{refreshNativeToolbar();refreshNativeRows();}catch{}
    placeTitleModeButton();
    queueVisibleMagnets();
    if(location.hash===ENTRY_HASH)try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}
    const plain=document.getElementById('gxt-avsox-plain');
    if(plain)plain.style.display='';
  }

  // Keep a stable list for this visit: newly read cards must not move the
  // content under a user's finger. A new visit gets a new unread snapshot.
  const UNREAD_PAGE_SIZE=100000;
  let unreadScrollTimer=null;
  function unreadVisitGroups(state,owner=view){
    if(!owner.unreadVisit){
      owner.unreadVisit={rows:groupedUnreadRecords(state).map(g=>({primaryId:g.primaryId,ids:[...g.ids]})),passed:new Set(),lastTop:0,armedUntil:0};
    }
    return owner.unreadVisit.rows.map(g=>({primary:state.items[g.primaryId],primaryId:g.primaryId,ids:g.ids})).filter(g=>g.primary);
  }
  // Page the visit snapshot, not the changing live unread count.
  function unreadPageInfo(state,owner=view){
    const mode=jpCutMode(state);
    const groups=unreadVisitGroups(state,owner).filter(g=>{
      if(mode==='all'||g.primary?.region==='en')return true;
      const entry=recordKeys(state,g.primary.fullId).map(k=>entryByKey(state,k)).find(e=>e&&e.region==='jp')||null;
      return itemCut(g.primary?.title,entry)===mode;
    });
    const total=groups.length;
    const pages=Math.max(1,Math.ceil(total/UNREAD_PAGE_SIZE));
    const page=Math.max(0,Math.min(pages-1,Math.floor(Number(owner.unreadPage)||0)));
    owner.unreadPage=page;
    const begin=page*UNREAD_PAGE_SIZE,end=Math.min(total,begin+UNREAD_PAGE_SIZE);
    return {page,pages,total,begin,end,rows:groups.slice(begin,end)};
  }
  function unreadScrollKey(page=0){return JSON.stringify(['unread','','','','',Math.max(0,Math.floor(Number(page)||0))]);}
  function resetUnreadScroll(){
    const prefix='["unread","","","","",';
    for(const key of scrollPositions.keys())if(key.startsWith(prefix))scrollPositions.delete(key);
  }
  function unreadReturnPosition(owner,state){
    if(owner?.type!=='unread')return {page:0,pageIds:[]};
    const p=unreadPageInfo(state,owner);
    return {page:p.page,pageIds:p.rows.map(g=>g.primaryId)};
  }
  function unreadViewFromMarker(marker){
    const owner={type:'unread',unreadPage:Math.max(0,Math.floor(Number(marker?.page)||0))};
    const state=loadState(),groups=unreadVisitGroups(state,owner);
    if(Array.isArray(marker?.pageIds)&&marker.pageIds.length){
      const ids=new Set(marker.pageIds),index=groups.findIndex(g=>ids.has(g.primaryId));
      owner.unreadPage=index<0?0:Math.floor(index/UNREAD_PAGE_SIZE);
    }
    unreadPageInfo(state,owner);
    return owner;
  }
  function unreadRestoreScroll(marker,owner){
    if(owner.unreadPage!==Number(marker?.page||0))return 0;
    if(Array.isArray(marker?.pageIds)){
      const p=unreadPageInfo(loadState(),owner),current=p.rows.map(g=>g.primaryId);
      if(current.length!==marker.pageIds.length||current.some((id,i)=>id!==marker.pageIds[i]))return 0;
    }
    return Math.max(0,Number(marker?.scroll)||0);
  }
  function unreadPagerHtml(info){
    if(info.pages<=1)return '';
    return `<div class="gxt-unread-pager"><button type="button" class="gxt-btn" data-action="unread-page" data-delta="-1" ${info.page===0?'disabled':''}>← 上一页</button><span>${info.begin+1}–${info.end} / ${info.total} 条 · ${info.page+1}/${info.pages}</span><button type="button" class="gxt-btn" data-action="unread-page" data-delta="1" ${info.page>=info.pages-1?'disabled':''}>下一页 →</button></div>`;
  }
  function librarySlice(list,page){
    const total=list.length,pages=Math.max(1,Math.ceil(total/UNREAD_PAGE_SIZE));
    const current=Math.max(0,Math.min(pages-1,Math.floor(Number(page)||0)));
    const begin=current*UNREAD_PAGE_SIZE,end=Math.min(total,begin+UNREAD_PAGE_SIZE);
    return {page:current,pages,total,begin,end,rows:list.slice(begin,end)};
  }
  function libraryPagerHtml(info,action){
    if(!info||info.pages<=1)return '';
    return `<div class="gxt-unread-pager"><button type="button" class="gxt-btn" data-action="${action}" data-delta="-1" ${info.page===0?'disabled':''}>← 上一页</button><span>${info.begin+1}–${info.end} / ${info.total} 条 · ${info.page+1}/${info.pages}</span><button type="button" class="gxt-btn" data-action="${action}" data-delta="1" ${info.page>=info.pages-1?'disabled':''}>下一页 →</button></div>`;
  }
  function changeUnreadPage(delta){
    if(view.type!=='unread'||![-1,1].includes(delta))return;
    const info=unreadPageInfo(loadState(),view),next=info.page+delta;
    if(next<0||next>=info.pages)return;
    view.unreadVisit.armedUntil=0;
    view.unreadPage=next;
    // Always begin at the top of the selected page, without arming read-on-scroll.
    scrollPositions.set(unreadScrollKey(next),0);
    render();
  }
  function armUnreadScroll(){
    if(view.type==='unread'&&view.unreadVisit&&root?.style.display==='flex')view.unreadVisit.armedUntil=Date.now()+2500;
  }
  function queueScrolledReads(visit,ids){
    if(!ids.some(id=>id&&!visit.passed.has(id)))return 0;
    try{reloadPending();}catch{}
    let added=0,overflow=false,seq=Math.max(readSeq,readPendingDisk().seq);const candidateIds=[];
    for(const id of ids){
      if(!id||visit.passed.has(id))continue;
      const queued=pendingReads.get(id);
      if(queued&&queued.desired===true){candidateIds.push(id);added++;continue;}
      if(pendingReads.size>=500&&!pendingReads.has(id)){overflow=true;continue;}
      seq+=1;
      pendingReads.set(id,{desired:true,seq,at:Date.now()});
      candidateIds.push(id);added++;
    }
    readSeq=seq;
    if(added){
      try{persistPendingReads();for(const id of candidateIds)visit.passed.add(id);gxt226ReadIssue='';}
      catch(err){gxt226ReadIssue='滑动已读正在等待保存，请先不要关闭页面。';if(!visit.readWarned){visit.readWarned=true;toast(gxt226ReadIssue);}scheduleReadRetry();}
      readRetryAttempts=0;
    }
    if(overflow&&!visit.warned){visit.warned=true;toast('待同步记录较多，先保存已读进度，剩余条目可继续滑动或手动标记');}
    if(added)scheduleReadFlush();
    return added;
  }
  let gxt227ReadScrollTimer=0;
  function onUnreadScroll(){
    const visit=view.type==='unread'?view.unreadVisit:null;
    if(!visit||gxt227ReadScrollTimer||Date.now()>visit.armedUntil)return;
    gxt227ReadScrollTimer=setTimeout(()=>{
      gxt227ReadScrollTimer=0;
      if(view.type==='unread'&&view.unreadVisit===visit)gxt227ReadScrollPass();
    },100);
  }
  function gxt227FlushScrollPass(){
    if(gxt227ReadScrollTimer){clearTimeout(gxt227ReadScrollTimer);gxt227ReadScrollTimer=0;gxt227ReadScrollPass();}
  }
  function gxt227ReadScrollPass(){
    const visit=view.type==='unread'?view.unreadVisit:null;
    if(!visit||!bodyEl||root?.style.display!=='flex')return;
    const top=bodyEl.scrollTop,previous=visit.lastTop;visit.lastTop=top;
    // A restored scroll offset or a render must never mark records by itself.
    if(top<=previous+0.5||Date.now()>visit.armedUntil)return;
    visit.armedUntil=Date.now()+2500;
    const visibleBottom=bodyEl.getBoundingClientRect().bottom;
    const atEnd=bodyEl.scrollHeight-bodyEl.clientHeight>2&&top+bodyEl.clientHeight>=bodyEl.scrollHeight-2;
    const ids=[...bodyEl.querySelectorAll('[data-unread-row][data-read-state="new"]')]
      .filter(row=>!visit.passed.has(row.getAttribute('data-unread-row'))&&(atEnd||row.getBoundingClientRect().bottom<=visibleBottom+2))
      .map(row=>row.getAttribute('data-unread-row'));
    queueScrolledReads(visit,ids);
  }
  function bindUnreadScroll(){
    for(const event of ['touchmove','wheel','pointerdown'])bodyEl.addEventListener(event,armUnreadScroll,{passive:true});
    bodyEl.addEventListener('scroll',onUnreadScroll,{passive:true});
    root.addEventListener('keydown',event=>{
      if(['ArrowDown','PageDown','End',' '].includes(event.key)&&!event.target.closest('input,textarea,select,button,[role="button"]'))armUnreadScroll();
    });
  }
  // Render the already stored records only. Keep the unread list independent
  // of detail fetching and third-party media requests.
  function javdbCode(it){
    if(!it||it.source!=='javdb')return '';
    let code='';
    try{code=new URL(it.url).pathname.match(/\/v\/([^/?#]+)/i)?.[1]||'';}catch{}
    if(!code)code=String(it.id||'').replace(/^javdb:/i,'');
    return /^[A-Za-z0-9]{3,20}$/.test(code)?code:'';
  }
  function javdbStill(it){
    const code=javdbCode(it);
    if(!code)return null;
    const prefix=code.slice(0,2).toLowerCase();
    const base='https://c0.jdbstatic.com';
    return {sample:base+'/samples/'+prefix+'/'+code+'_l_0.jpg',cover:base+'/covers/'+prefix+'/'+code+'.jpg'};
  }
  function directPreviewHtml(it){
    const still=javdbStill(it);
    if(!still)return '';
    const extra=[still.cover,imageProxyUrl(still.sample),imageProxyUrl(still.cover)].filter(Boolean);
    return `<div class="gxt-unread-preview"><img alt="预览图" decoding="async" data-src="${esc(still.sample)}" data-fallback="${esc(extra.join('|'))}"></div>`;
  }
  function previewSlotHtml(it){
    return (gxt228Region(it)!=='jp'?directPreviewHtml(it):'')||(it?.fullId?`<div class="gxt-unread-preview" data-unread-preview="${esc(it.fullId)}">预览加载中…</div>`:`<div class="gxt-unread-preview">没有可用预览图</div>`);
  }
  function rowWantsPreview(node){
    const row=node?.closest?.('.gxt-unread-list-row');
    if(!row)return listPreviewOn();
    if(row.hasAttribute('data-review-row'))return row.classList.contains('gxt-row-open');
    return listPreviewOn()||row.classList.contains('gxt-row-open');
  }
  function bindDirectPreviews(scope){
    if(!scope)return;
    for(const img of scope.querySelectorAll('.gxt-unread-preview img')){
      if(!rowWantsPreview(img))continue;
      if(img.dataset.gxtBound)continue;
      const first=img.getAttribute('data-src')||img.getAttribute('src')||'';
      const rest=(img.getAttribute('data-fallback')||'').split('|').map(x=>x.trim()).filter(Boolean);
      const chain=[first,...rest].filter(Boolean);
      if(!chain.length)continue;
      img.dataset.gxtBound='1';
      img.removeAttribute('src');
      void (async()=>{
        for(const candidate of chain){
          if(!img.isConnected)return;
          const loaded=await loadDisplayedImage(img,candidate,'',null);
          if(loaded.ok)return;
        }
        const slot=img.closest('.gxt-unread-preview');
        if(slot&&img.isConnected){const it=gxt222SlotItem(slot);if(it&&gxt228PreviewMissing(slot,it,{code:'IMAGE',url:it.url}))return;if(it)gxt222ReadFailure(slot,it.url,'图片',{code:'IMAGE',message:'图片源未能加载，可能是网络或防盗链限制'});else slot.textContent='没有可用预览图';}
      })();
    }
  }
  function searchButtonList(links,title){
    return (links||[]).map(l=>{
      const url=l.url.includes(REFERENCE_TOKEN)?referenceDestination({url:l.url},title):l.url;
      return url?`<button type="button" data-action="unread-search" data-url="${esc(url)}">${esc(referenceLabel(l))}</button>`:'';
    }).filter(Boolean);
  }
  function titleWatchOffers(text,state){
    const title=String(text||'').replace(/\s+/g,' ').trim();
    if(title.length<4)return [];
    const region=/[\u3040-\u30ff\u4e00-\u9fff]/.test(title)?'jp':'en';
    let patterns=[];
    try{patterns=titleMatchers(state?.watchlist||[]);}catch{patterns=[];}
    const seen=new Set(),out=[];
    for(const part of titleSegments(title,patterns,region)){
      if(!part.inferred||(part.kind!=='series'&&part.kind!=='person'))continue;
      const name=String(part.text||'').replace(/[._]+/g,' ').replace(/\s+/g,' ').trim();
      if(name.length<2||name.length>80||/^(?:xxx|hd|fhd|uhd|4k|8k|web|mp4|mkv)$/i.test(name))continue;
      const catId=region==='jp'?(part.kind==='person'?'jp_actress':'jp_series'):(part.kind==='person'?'en_actress':'en_series');
      const id=catId+'\n'+name.toLocaleLowerCase();
      if(seen.has(id))continue;
      seen.add(id);
      if((state?.watchlist||[]).some(e=>e.catId===catId&&sameWatchName(e.name,name)))continue;
      out.push({kind:part.kind,name,catId,region,keyword:automaticKeyword({catId,region,name})});
    }
    return out.slice(0,2);
  }
  function followButtonsHtml(title,state){
    const offers=titleWatchOffers(title,state);
    const series=offers.find(o=>o.kind==='series');
    let person=offers.find(o=>o.kind==='person');
    if(series&&!person){
      const region=/[\u3040-\u30ff\u4e00-\u9fff]/.test(String(title||''))?'jp':'en';
      const catId=region==='jp'?'jp_actress':'en_actress';
      let name=personAfterSeries(title,series.name);
      if(name&&sameWatchName(name,series.name))name='';
      if(!(name&&(state?.watchlist||[]).some(e=>e.catId===catId&&sameWatchName(e.name,name))))person={kind:'person',name,catId,region,keyword:name?automaticKeyword({catId,region,name}):''};
    }
    return [series,person].filter(Boolean).map(o=>`<button type="button" data-action="follow-title" data-cat="${esc(o.catId)}" data-name="${esc(o.name)}" data-keyword="${esc(o.keyword)}">${esc(o.name?((o.kind==='person'?'关注人':'关注系列')+' · '+o.name):(o.kind==='person'?'关注人':'关注系列'))}</button>`).join('');
  }
  function personAfterSeries(title,seriesName){
    const raw=String(title||'');
    const series=String(seriesName||'').trim();
    let rest=raw;
    if(series){
      const at=rest.toLowerCase().indexOf(series.toLowerCase());
      if(at>=0)rest=rest.slice(at+series.length);
    }
    rest=rest.replace(/(?:\d{4}|\d{2})[.\/_\s-](?:1[0-2]|0?[1-9])[.\/_\s-](?:3[01]|[12]\d|0?[1-9])/,' ');
    const stop=new Set(['the','a','an','and','with','without','for','from','to','in','on','at','by','of','my','your','his','her','our','their','this','that','new','best','episode','season','part','chapter','official','full','video','clip','trailer','preview','scene','sample','exclusive','special','uncensored']);
    const junk=t=>/^(?:hd|sd|fhd|uhd|xxx|mp4|mkv|web|webrip|bluray|hevc|avc|h264|h265|x264|x265|hdr|dv|p2p|xc|aac|internal|repack|proper|srt|sub|subs|1080p|720p|2160p|480p|4k|8k|\d{3,4}p)$/i.test(t);
    const names=[];
    for(const tok of rest.split(/[^\p{L}'’]+/u)){
      if(!tok)continue;
      if(junk(tok)||stop.has(tok.toLowerCase())||tok.length<2){if(names.length)break;continue;}
      names.push(tok);
      if(names.length===3)break;
    }
    return names.join(' ');
  }
  function placeFollowOffers(host,title){
    if(!host||host.querySelector('[data-gxt-follow-bar]'))return;
    let html='';
    try{html=followButtonsHtml(title,loadState());}catch{return;}
    if(!html)return;
    const bar=document.createElement('div');
    bar.setAttribute('data-gxt-follow-bar','1');
    bar.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0';
    bar.innerHTML=html;
    const titleEl=host.querySelector('a.gxt-readable-title,a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"]),a:is([href*="/v/"],[data-gxt-href*="/v/"]),.video-title')||host.querySelector('a[href]');
    if(titleEl&&host.contains(titleEl))titleEl.insertAdjacentElement('afterend',bar);
    else host.appendChild(bar);
  }
  async function confirmFollowTitle(el){
    const cat=CATS.find(c=>c.id===el?.dataset?.cat);
    const guessed=String(el?.dataset?.name||'').trim();
    if(!cat)return;
    const typed=await askFrosted({title:(cat.id.endsWith('series')?'系列名':'人名')+' · 错了就改这里',value:guessed,placeholder:'识别和扫描都用这个',ok:'关注'});
    if(typed===null)return;
    const name=cleanWatchKeyword(typed)||guessed;
    if(!name)return toast('先写名字');
    try{
      const state=loadState();
      if(state.watchlist.some(e=>e.catId===cat.id&&sameWatchName(e.name,name))){toast('已经关注了');return;}
      const entry={catId:cat.id,region:cat.region,name};
      state.watchlist.push(entry);
      saveState(state);
      toast('已关注：'+name);
      if(el.isConnected){el.disabled=true;el.textContent='已关注';}
      if(root?.style.display==='flex')render();
    }catch(err){alert('添加失败：'+(err?.message||'未知错误'));}
  }
  function rescueToggleHtml(source,scope){
    const groups=rescueGroups({source:source||'',region:scope});
    const box=groups.map(row=>`<div class="gxt-btn-line">${row.map(([label,kind])=>`<button type="button" data-action="rescue-go" data-rescue-kind="${esc(kind)}" data-rescue-label="${esc(label)}" data-rescue-source="${esc(source||'')}" data-rescue-scope="${esc(scope||'')}">${esc(label)}</button>`).join('')}</div>`).join('');
    return {toggle:`<button type="button" data-action="toggle-rescue" data-rescue-source="${esc(source||'')}" data-rescue-scope="${esc(scope||'')}">搜索</button>`,box:`<div class="gxt-rescue-pop">${box}</div>`};
  }
  function buttonBandsHtml(parts){
    const line=html=>html?`<div class="gxt-btn-line">${html}</div>`:'';
    const rescue=rescueToggleHtml(parts.source||'',parts.scope);
    const above=`<div class="gxt-unread-tools gxt-btn-band gxt-row-primary">${line(`${parts.detail||''}${parts.save||''}${parts.read||''}`)}</div>`;
    const below=`<div class="gxt-unread-tools gxt-btn-band">${line(`${parts.cloud||''}${rescue.toggle}`)}${rescue.box}${line(`${parts.magnet||''}${parts.copyTitle||''}${parts.settings||''}`)}${line(`${parts.follow||''}${parts.local||''}${parts.extra||''}`)}</div>`;
    return `${above}${parts.preview||''}${below}`;
  }
  function monitorReviewRowHtml(it,state,archive){
    const id=it.fullId,scope=referenceForRecord(state,archive,it).scope,openKey='review:'+id,opened=titleOpenIds.has(openKey);
    const detail=detailButtonHtml(it.url)||(validNavigationEntry(it.url)?`<button type="button" class="gxt-detail-btn" data-action="open-url" data-url="${esc(it.url)}">打开原页</button>`:'');
    const bands=buttonBandsHtml({detail,preview:previewSlotHtml(it),source:it.source||'',scope,cloud:'',follow:'',settings:'',local:''});
    return `<article class="gxt-unread-list-row${opened?' gxt-row-open':''}" data-open-key="${esc(openKey)}" data-review-row="${esc(id)}" data-read-state="normal"><div class="gxt-item-title" role="button" tabindex="0">${esc(it.title)}</div><div class="gxt-item-meta"><span class="gxt-pill">${esc(it.keyword||'')}</span><span class="gxt-pill">${esc(it.date||'未知日期')}</span><span class="gxt-pill">${esc(it.source||'')}</span></div><div class="gxt-history-failure">${esc(it.monitorReview.reason||'需要核对')}</div>${bands}<div class="gxt-btn-row"><button class="gxt-btn green" data-action="monitor-confirm" data-id="${esc(id)}">确认新增</button><button class="gxt-btn" data-action="monitor-ignore" data-id="${esc(id)}">不是新增</button></div></article>`;
  }
  function unreadListRowHtml(group,state,archive,single=false){
    const it=group.primary,id=it.fullId,keys=recordKeys(state,id),saved=findCollection(archive,it);
    const key=keys.find(k=>{const e=entryByKey(state,k);return e?.catId===it.catId&&e.name===it.keyword;})||keys[0]||'';
    const source=({'1337x':'1337x','javdb':'JAVDB','sukebei':'Sukebei','fc2db':'FC2DB'})[it.source]||'';
    const btn=(action,label,classes='',active=false,disabled=false)=>`<button type="button" class="${classes}" data-action="${action}" data-id="${esc(id)}" data-key="${esc(key)}" data-active="${active?1:0}" ${disabled?'disabled':''}>${esc(label)}</button>`;
    const readState=it.seen?'read':it.isNew?'new':'normal';
    const readStatus=it.seen?'<span class="gxt-pill">✓ 已读</span>':it.isNew?'<span class="gxt-new">NEW</span>':'';
    const count=group.ids?.length||group.groupSize||1;
    const pill=value=>value?`<span class="gxt-pill">${esc(value)}</span>`:'';
    const title=String(it.title||'').trim();
    const refs=referenceForRecord(state,archive,it);
    const searches=searchButtonList(refs.links,title);
    const availability=downloadAvailability(it);
    const magnet=validMagnetUri(it.magnet)||'';
    const cloud=seedSlotHtml(magnet,{key:id,region:refs.scope,title,url:it.url,source:it.source,missing:availability==='missing',skip:availability==='future'||availability==='info'});
    const bands=buttonBandsHtml({
      detail:detailButtonHtml(it.url),
      save:btn('unread-save',saved?'★ 已收藏':'☆ 收藏','',!!saved,!saved&&!keys.length),
      read:`<button type="button" data-action="seen-item" data-id="${esc(id)}" data-seen="${it.seen?1:0}">${it.seen?'✓ 已读':'标为已读'}</button>`,
      searches,
      follow:followButtonsHtml(title,state),
      preview:previewSlotHtml(it),
      cloud,
      source:it.source||'',scope:refs.scope,
      settings:'',
      local:'',
      extra:''
    });
    const unreadFlag=!it.seen&&it.isNew?'<span class="gxt-unread-flag">未读</span>':'';
    const go=(view.type==='unread'||view.type==='unread-record')?rowSiteJumpHtml(it.source):'';
    const openKey='u:'+id;
    const opened=!!single||titleOpenIds.has(openKey);
    return `<article class="gxt-unread-list-row${opened?' gxt-row-open':''}" data-open-key="${esc(openKey)}" data-unread-row="${esc(id)}" data-read-state="${readState}">
      <div class="gxt-item-title" ${single?'style="cursor:default"':`role="button" tabindex="0" data-action="record-open" data-kind="scan" data-id="${esc(id)}" data-key="${esc(key)}"`}>${unreadFlag}${esc(it.title)}</div>
      <div class="gxt-item-meta">${readStatus}${it.variantUpgradeResolution?pill('画质升级 '+it.variantUpgradeResolution+'P'):''}${pill(it.date)}${pill(it.size)}${pill(source)}${count>1?pill('合并 '+count+' 条'):''}</div>
      ${go}
      ${bands}
    </article>`;
  }
  function unreadPreviewSpec(it){
    let u;
    try{u=new URL(it.url);}catch{return null;}
    if(it.source==='1337x'){
      const id=u.pathname.match(/\/torrent\/(\d+)/)?.[1];
      return id?{scope:'en',key:u.hostname+':'+id}:null;
    }
    if(it.source==='sukebei'){
      const id=u.pathname.match(/\/view\/(\d+)/)?.[1];
      return id?{scope:'sukebei',key:u.hostname+':'+id}:null;
    }
    if(it.source==='javdb'||it.source==='fc2db')return {scope:it.source,key:u.hostname+':'+u.pathname};
    return null;
  }
  function knownCoverUrl(title){
    const text=String(title||'');
    const pair=text.match(/\b(\d{6})[_-](\d{3})\b/);
    if(!pair)return '';
    const dash=pair[1]+'-'+pair[2],under=pair[1]+'_'+pair[2];
    if(/caribbean|carib|カリビアン/i.test(text))return 'https://www.caribbeancom.com/moviepages/'+dash+'/images/l_l.jpg';
    if(/pacopaco|パコパコ/i.test(text))return 'https://www.pacopacomama.com/moviepages/'+under+'/images/l_l.jpg';
    if(/1pondo|一本道/i.test(text))return 'https://www.1pondo.tv/assets/sample/'+under+'/key.jpg';
    return '';
  }
  function libraryPreviewUrl(it){
    const url=String(it?.url||'');
    if(/^https?:/i.test(url))return url;
    const hash=(url.match(/btih:([a-f0-9]{40})/i)||[])[1]||String(it?.id||it?.fullId||'').replace(/^bt4g:/i,'');
    if(!/^[a-f0-9]{40}$/i.test(hash))return '';
    const origin=isBt4gSite()?location.origin:'https://bt4gprx.com';
    return origin+'/magnet/detail?id='+hash.toLowerCase();
  }
  function pageImageFromDoc(doc,base){
    if(!doc)return '';
    const found=doc.querySelector('.photo-frame img,#video_jacket_img,img.poster,#description img,.torrent-image img,.movie img')||doc.querySelector('img');
    const raw=found?.getAttribute('data-src')||found?.getAttribute('src')||'';
    if(!raw||/^data:/i.test(raw)||/\/(?:blank|spacer|logo|icon)\b/i.test(raw))return '';
    try{return new URL(raw,base||location.href).href;}catch{return '';}
  }
  async function paintPreviewSlot(slot,src){
    if(!slot||!src)return false;
    slot.textContent='';
    const img=document.createElement('img');
    img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
    slot.appendChild(img);
    const loaded=await loadDisplayedImage(img,src,imageProxyUrl(src),null);
    return !!loaded?.ok;
  }
  function livePagePreview(it){
    const title=String(it?.title||'').replace(/\s+/g,' ').trim();
    const key=title.slice(0,36);
    if(key.length<8)return '';
    for(const img of document.querySelectorAll('img')){
      if(img.closest('#gxt-root'))continue;
      const src=img.currentSrc||img.getAttribute('src')||img.getAttribute('data-src')||'';
      if(!/^https?:/i.test(src)||/logo|icon|sprite|avatar|blank|spinner/i.test(src))continue;
      const host=img.closest('tr,a.movie-card,.movie-box,.item,.gxt-avsox-row,.gxt-jp-card,li')||img.parentElement;
      const text=String(host?.innerText||host?.textContent||'').replace(/\s+/g,' ');
      if(text.includes(key))return src;
    }
    return '';
  }
  async function avsoxCoverForItem(it){
    const url=String(it?.url||'');
    const id=(url.match(/\/movies\/([a-z0-9]+)/i)||[])[1]||(String(it?.id||it?.fullId||'').match(/(?:avsox:)?([a-z0-9]{6,})/i)||[])[1]||'';
    if(!id||!/avsox|\/movies\//i.test(url+' '+(it?.source||'')))return avsoxCovers.get(id)||'';
    if(avsoxCovers.get(id))return avsoxCovers.get(id);
    let origin=/avsox\./i.test(location.hostname)?location.origin:'https://avsox.shop';
    try{if(/avsox\./i.test(url))origin=new URL(url).origin;}catch{}
    let token=document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')||'';
    if(!token){
      try{const home=await fetchWithTimeout(origin+'/cn/',8000,false);token=(String(home.text||'').match(/name="csrf-token" content="([^"]+)"/)||[])[1]||'';}catch{}
    }
    try{
      const posted=await avsoxPost(origin+'/javu/data/api/getMovie',JSON.stringify([id,'cn']),token,null,8000);
      const movie=posted?.data?.code===200?posted.data.data:null;
      const cover=avsoxCover(movie);
      if(cover)avsoxCovers.set(id,cover);
      return cover||'';
    }catch{return '';}
  }
  function titleKey(title){
    const text=String(title||'');
    const pair=text.match(/\b(\d{6})[_-](\d{3})\b/);
    if(pair)return (pair[1]+'_'+pair[2]).toLowerCase();
    const code=text.match(/\b([A-Za-z]{2,12})-(\d{2,6})\b/);
    if(code)return (code[1]+'-'+code[2]).toLowerCase();
    return text.replace(/\s+/g,' ').trim().toLowerCase().slice(0,24);
  }
  function imageNearTitle(doc,title,base){
    const key=titleKey(title).replace(/-/g,'_');
    if(!doc||key.length<4)return '';
    for(const link of doc.querySelectorAll('a')){
      if(link.closest?.('#gxt-root'))continue;
      const text=(link.textContent||'').replace(/\s+/g,' ').trim().toLowerCase().replace(/-/g,'_');
      if(!text.includes(key))continue;
      let node=link;
      for(let depth=0;depth<7&&node;depth++){
        const img=node.querySelector?.('img');
        const raw=img?.getAttribute('data-src')||img?.getAttribute('data-original')||img?.getAttribute('src')||'';
        if(raw&&!/^data:/i.test(raw)&&!/logo|icon|sprite|avatar|blank|spinner/i.test(raw)){
          try{return new URL(raw,base||location.href).href;}catch{return '';}
        }
        node=node.parentElement;
      }
    }
    return '';
  }
  function detailLinkNear(doc,title,base){
    const key=titleKey(title).replace(/-/g,'_');
    if(!doc||key.length<4)return '';
    for(const link of doc.querySelectorAll('a[href]')){
      const text=(link.textContent||'').replace(/\s+/g,' ').trim().toLowerCase().replace(/-/g,'_');
      if(!text.includes(key))continue;
      try{
        const href=new URL(link.getAttribute('href'),base||location.href).href;
        if(/\/torrent\/|\/view\/|\/v\/|\/movies\/|\/magnet\//i.test(href))return href;
      }catch{}
    }
    return '';
  }
  const previewSearchDocs=new Map();
  async function searchPreviewDoc(it){
    const key=titleKey(it?.title||'');
    if(key.length<4)return null;
    if(previewSearchDocs.has(key))return previewSearchDocs.get(key);
    const origin=(isBt4gSite()||isBtsowSite())?location.origin:'https://bt4gprx.com';
    const url=origin+'/search?q='+encodeURIComponent(key)+'&orderby=time';
    try{
      const page=await fetchHtml(url,false);
      const found={doc:page.doc,url:page.url};
      previewSearchDocs.set(key,found);
      return found;
    }catch{
      previewSearchDocs.set(key,null);
      return null;
    }
  }
  function placePreview(slot,src){
    if(!slot||!src)return false;
    slot.textContent='';
    const img=document.createElement('img');
    img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
    img.addEventListener('error',()=>{if(img.isConnected){const it=gxt222SlotItem(slot);if(it)gxt222ReadFailure(slot,it.url,'图片',{code:'IMAGE',message:'图片源未能加载'});else slot.textContent='图片未能加载';}},{once:true});
    img.src=src;
    slot.appendChild(img);
    return true;
  }
  function siteRowForTitle(title){
    const key=titleKey(title).replace(/-/g,'_');
    if(key.length<4)return null;
    const rows=[];
    try{for(const row of fileSearchResults())rows.push(row);}catch{}
    for(const node of document.querySelectorAll('table.table-list tbody tr,table.torrent-list tbody tr,a.movie-card,.gxt-avsox-row')){
      if(node.closest('#gxt-root'))continue;
      const a=node.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a:is([href*="/view/"],[data-gxt-href*="/view/"]),a:is([href*="/v/"],[data-gxt-href*="/v/"]),a[href*="/movies/"]')||node;
      let url='';
      try{url=new URL(a.getAttribute?.('data-gxt-href')||a.getAttribute?.('href')||node.getAttribute?.('data-url')||'',location.href).href;}catch{}
      rows.push({card:node,title:(a.textContent||node.textContent||'').replace(/\s+/g,' ').trim(),url});
    }
    for(const row of rows){
      const text=String(row.title||'').toLowerCase().replace(/-/g,'_');
      if(text.includes(key))return row;
    }
    return null;
  }
  function shownSiteImage(row){
    const img=row?.card?.querySelector?.('.gxt-preview-gallery img,img.gxt-row-pic,img.poster,img');
    if(!img)return '';
    const src=img.currentSrc||img.getAttribute('src')||img.getAttribute('data-src')||'';
    if(!/^https?:|^blob:/i.test(src)||/logo|icon|sprite|avatar|blank|spinner/i.test(src))return '';
    return src;
  }
  async function previewFromDetail(url){
    if(!/^https?:/i.test(url||''))return '';
    const page=await fetchDetailShared(url);
    try{
      const images=await resolvePreviewImages(previewCandidates(page.doc,page.url,''));
      const picked=(images||[]).map(data=>!data?.buried&&previewSafeUrl(data.src,page.url)).find(Boolean);
      if(picked)return picked;
    }catch{}
    return pageImageFromDoc(page.doc,page.url)||'';
  }
  async function fillSlotFromPage(slot,it,token){
    if(!it){if(slot.isConnected)slot.textContent='没有可用预览图';return;}
    if(gxt228Region(it)==='jp'){
      if(token!==unreadPreviewToken||!slot.isConnected)return;
      if(it.source==='avsox'){
        const cover=await avsoxCoverForItem(it);
        if(token!==unreadPreviewToken||!slot.isConnected)return;
        if(cover&&await paintPreviewSlot(slot,cover))return;
      }
      if(!slot.querySelector('img'))slot.textContent='';
      if(gxt228PreviewMissing(slot,it))return;
    }
    const hit=siteRowForTitle(it?.title||'');
    const ready=shownSiteImage(hit);
    if(ready&&placePreview(slot,ready))return;
    if(token!==unreadPreviewToken)return;
    if(slot.isConnected)slot.textContent='预览加载中…';
    const detail=hit?.url||'';
    if(/^https?:/i.test(detail)&&!/^magnet:/i.test(detail)){
      try{
        const src=await previewFromDetail(detail);
        if(token!==unreadPreviewToken||!slot.isConnected)return;
        if(src&&placePreview(slot,src))return;
      }catch{}
    }
    const searched=await searchPreviewDoc(it);
    if(token!==unreadPreviewToken||!slot.isConnected)return;
    const linked=searched?detailLinkNear(searched.doc,it?.title||'',searched.url):'';
    if(linked){
      try{
        const src=await previewFromDetail(linked);
        if(token!==unreadPreviewToken||!slot.isConnected)return;
        if(src&&placePreview(slot,src))return;
      }catch{}
    }
    const avsox=await avsoxCoverForItem(it);
    if(token!==unreadPreviewToken)return;
    if(avsox&&placePreview(slot,avsox))return;
    const cover=knownCoverUrl(it?.title||'');
    if(cover&&placePreview(slot,cover))return;
    const pageUrl=libraryPreviewUrl(it);
    if(!pageUrl){if(slot.isConnected&&!slot.querySelector('img'))slot.textContent='没有可用预览图';return;}
    try{
      if(slot.isConnected&&!slot.querySelector('img'))slot.textContent='预览加载中…';
      const page=await fetchDetailShared(pageUrl);
      if(token!==unreadPreviewToken||!slot.isConnected)return;
      const src=pageImageFromDoc(page.doc,page.url);
      if(!src){if(!slot.querySelector('img'))slot.textContent='没有可用预览图';return;}
      const ok=await paintPreviewSlot(slot,src);
      if(!ok&&slot.isConnected)gxt222ReadFailure(slot,pageUrl,'图片',{code:'IMAGE',message:'图片源未能加载'});
    }catch(err){
      if(token===unreadPreviewToken&&slot.isConnected)gxt222ReadFailure(slot,pageUrl,'预览',err);
    }
  }
  async function startUnreadPreviews(){
    const token=++unreadPreviewToken;
    bindDirectPreviews(bodyEl);
    const rows=[...bodyEl.querySelectorAll('[data-unread-preview]')].filter(slot=>rowWantsPreview(slot)&&!slot.dataset.gxt222Failed&&!slot.querySelector('img')&&!slot.querySelector('[data-gxt228-note]'));
    const state=loadState();
    for(const slot of rows){
      if(token!==unreadPreviewToken||gxt222Leaving)return;
      const it=state.items[slot.getAttribute('data-unread-preview')];
      if(it&&gxt228Region(it)==='jp'){gxt229MountMedia(slot,it);continue;}
      const still=javdbStill(it);
      if(still){
        const extra=[still.cover,imageProxyUrl(still.sample),imageProxyUrl(still.cover)].filter(Boolean);
        slot.innerHTML=`<img alt="预览图" decoding="async" data-src="${esc(still.sample)}" data-fallback="${esc(extra.join('|'))}">`;
        bindDirectPreviews(slot);
        continue;
      }
      const spec=it&&unreadPreviewSpec(it);
      if(!spec){await fillSlotFromPage(slot,it,token);continue;}
      try{
        while(token===unreadPreviewToken&&(document.hidden||scanning||foreignLease()))await new Promise(r=>setTimeout(r,1600));
        if(token!==unreadPreviewToken)return;
        let images=previewCacheRead(spec.key,spec.scope);
        let usedNetwork=false;
        if(images===null){
          usedNetwork=true;
          const page=await fetchDetailShared(it.url);
          if(token!==unreadPreviewToken)return;
          if(!samePreviewPage(it.url,page.url))throw new Error('详情页不匹配');
          absorbDetailMagnet(it.url,it.fullId,page.doc);
          const doc=page.doc,url=page.url;
          const revision=previewRules(spec.scope).revision;
          images=spec.scope==='en'?await resolvePreviewImages(previewCandidates(doc,url,'')):spec.scope==='sukebei'?await sukebeiPreviewCandidates(doc,url):jpPreviewCandidates(doc,url,spec.scope);
          previewCacheWrite(spec.key,images||[],spec.scope,revision);
        }
        if(token!==unreadPreviewToken||!slot.isConnected)return;
        const picked=(images||[]).map(data=>!data?.buried&&previewSafeUrl(data.src,location.href)).find(Boolean);
        if(!picked){
          const buried=buriedLink(images);
          if(buried){feedPreviewNote(slot,'图在里面','打开详情',buried);continue;}
          await fillSlotFromPage(slot,it,token);continue;
        }
        slot.textContent='';
        const img=document.createElement('img');
        img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
        img.addEventListener('click',()=>openUrl((images.find(data=>previewSafeUrl(data.src,location.href)===picked)?.link)||picked));
        slot.appendChild(img);
        let fallback='';
        try{const host=new URL(picked).hostname;if(spec.scope==='sukebei'||/(?:^|\.)imagetwist\.com$/i.test(host)){const u=new URL(picked);fallback='https://i0.wp.com/'+u.host+u.pathname+'?ssl=1';}}catch{}
        const loaded=await loadDisplayedImage(img,picked,fallback,null);
        if(token!==unreadPreviewToken)return;
        if(!loaded.ok&&!loaded.cancelled&&slot.isConnected&&!gxt228PreviewMissing(slot,it,{code:'IMAGE',url:it.url}))gxt222ReadFailure(slot,it.url,'图片',{code:'IMAGE',message:'图片源未能加载，可能是网络或防盗链限制'});
        if(usedNetwork)await new Promise(r=>setTimeout(r,700));
      }catch(err){
        if(token===unreadPreviewToken&&slot.isConnected&&!gxt228PreviewMissing(slot,it,err))gxt222ReadFailure(slot,it?.url,'预览',err);
      }
    }
  }
  function imageProxyUrl(url){
    try{
      const u=new URL(url);
      if(!['http:','https:'].includes(u.protocol))return '';
      return 'https://i0.wp.com/'+u.host+u.pathname+(u.search?u.search+'&':'?')+'ssl=1';
    }catch{return '';}
  }
  function unreadSave(id){
    const state=loadState(),item=state.items[id];if(!item)return toast('该资料已不存在');
    const archive=loadCollection(),saved=findCollection(archive,item),keys=recordKeys(state,id);
    if(saved){
      if(!confirm('取消此条收藏？不会删除扫描库或实际文件。'))return;
      delete archive.items[saved.id];saveCollection(archive);toast('已取消收藏');
    }else{
      if(!nativeBookmark({item,keys,saved:null},archive))return toast('未找到所属关注，无法收藏');
      saveCollection(archive);toast('已收藏，关联 '+keys.length+' 项关注');
    }
    render();
  }
  function itemHtml(it,keyword,unread=false,collected=false,groupSize=1) {
    const fresh=it.isNew&&!it.seen;
    const availability=downloadAvailability(it);
    const magnet=validMagnetUri(it.magnet)||'';
    const label=availability==='future'?'尚未发行':availability==='missing'?'暂无可读取磁力':'';
    const seed=seedSlotHtml(magnet,{key:it.fullId,region:it.source==='1337x'?'en':'jp',title:it.title,url:it.url,source:it.source,missing:availability==='missing',skip:availability==='future'||availability==='info'});
    const downloadActions=availability==='available'?
      `<button data-action="copy" data-text="${esc(magnet)}">复制磁力</button>${seed}`:
      availability==='missing'?`${seed}<button data-action="retry-magnet" data-id="${esc(it.fullId)}">重新检查磁力</button>`:seed;

    if(view.type!=='record')return `<div class="gxt-item ${fresh?'fresh':''}"><div class="gxt-item-title" data-action="record-open" data-kind="scan" data-id="${esc(it.fullId)}" data-key="${esc(view.key||'')}">${esc(it.title)}</div><div class="gxt-item-meta">${fresh?'<span class="gxt-new">NEW</span>':it.seen?'<span class="gxt-pill">已读</span>':''}${unread&&groupSize>1?`<span class="gxt-pill">合并 ${groupSize} 条</span>`:''}${collected?'<span class="gxt-pill">☆ 已收藏</span>':''}${it.date?`<span class="gxt-pill">${esc(it.date)}</span>`:''}</div><div class="gxt-item-actions">${unread&&it.source==='1337x'?`<button class="primary" data-action="record-list" data-id="${esc(it.fullId)}">查看原列表 ›</button>`:`<button class="primary" data-action="record-open" data-kind="scan" data-id="${esc(it.fullId)}" data-key="${esc(view.key||'')}">查看详情 ›</button>`}${fresh?`<button data-action="seen-item" data-id="${esc(it.fullId)}" data-seen="0">标为已读</button>`:''}</div></div>`;
    return `<div class="gxt-item ${fresh?'fresh':''}">
      <div class="gxt-item-title">${fresh?'● ':''}${esc(it.title)}</div>
      <div class="gxt-item-meta">
        ${fresh?'<span class="gxt-new">NEW</span>':''}
        ${label?`<span class="gxt-pill gxt-download-state">${esc(label)}</span>`:''}
        ${it.size?`<span class="gxt-pill">${esc(it.size)}</span>`:''}
        ${it.date?`<span class="gxt-pill">${esc(it.date)}</span>`:''}
        ${it.seeds?`<span class="gxt-pill">做种 ${esc(it.seeds)}</span>`:''}
        <span class="gxt-pill">${esc(keyword||it.keyword||'')}</span>
        ${it.source==='fc2db'?'<span class="gxt-pill">FC2DB · 发布信息</span>':it.source==='sukebei'?'<span class="gxt-pill">Sukebei</span>':''}
      </div>
      ${magnet?`<div class="gxt-magnet">${esc(magnet.slice(0,140))}${magnet.length>140?'…':''}</div>`:''}
      ${availability==='missing'?'<div class="gxt-sub">原站暂未提供可读取的链接，也可能需要登录或展开；可打开详情查看。</div>':''}
      <div class="gxt-item-actions">
        <button class="primary" data-action="open-url" data-url="${esc(it.url)}">打开详情 ↗</button>
        ${downloadActions}
        ${availability==='missing'?autoMagnetNote({region:it.source==='1337x'?'en':'jp',title:it.title}):''}
        <button data-action="seen-item" data-id="${esc(it.fullId)}" data-seen="${it.seen?1:0}">${it.seen?'撤销已读':'标为已读'}</button>
        ${view.type==='record'&&view.key?`<button data-action="collection-from-scan" data-key="${esc(view.key)}" data-id="${esc(it.fullId)}">${collected?'已收藏':'＋ 收藏'}</button>`:''}
      </div>
    </div>`;
  }
  function searchMatches(e,query){
    const norm=x=>String(x||'').normalize('NFKC').toLowerCase().trim();
    const q=norm(query);
    return !q||[e.name,e.keyword,...Object.values(e.sourceKeywords||{}),watchKeyword(e),getSearchKeyword(e.name,e.region),categoryOf(e.catId)?.label].some(x=>norm(x).includes(q));
  }
  function searchField(query,placeholder){
    return `<div class="gxt-search"><span class="gxt-search-symbol" aria-hidden="true">⌕</span><input id="gxt-watch-search" type="search" aria-label="${esc(placeholder)}" autocomplete="off" placeholder="${esc(placeholder)}" value="${esc(query)}"><button data-action="clear-search" aria-label="清除搜索">×</button></div>`;
  }
  function latestWatchItem(state,e){
    let best=null;
    for(const id of state.keywordItems[keyOf(e)]||[]){
      const it=state.items[id];
      if(it&&(!best||(it.addedAt||0)>(best.addedAt||0)))best=it;
    }
    return best;
  }
  function watchRow(state,e,withCategory=false){
    const st=entryStats(state,e),fresh=st.fresh>0,k=keyOf(e);
    return `<article class="gxt-unread-list-row gxt-name-row ${state.scanInfo[k]?.status==='failed'?'failed':''}" data-read-state="${fresh?'new':'normal'}">
      ${fresh?`<button type="button" class="gxt-badge gxt-unread-count" data-action="open-detail" data-key="${esc(k)}" data-tab="new">未读 ${st.fresh}</button>`:''}
      <div class="gxt-item-title" role="button" tabindex="0" data-action="go-search" data-key="${esc(k)}" aria-label="${esc(e.name)} · 去站上，长按管理">${esc(e.name)}</div>
      <div class="gxt-item-meta"><span class="gxt-pill">${st.total} 部</span>${state.scanInfo[k]?.status==='failed'?'<span class="gxt-pill">失败</span>':''}${withCategory?`<span class="gxt-pill">${esc(categoryOf(e.catId)?.label||'')}</span>`:''}<button type="button" class="gxt-btn" data-action="open-detail" data-key="${esc(k)}" data-tab="all">本地库</button></div>
    </article>`;
  }
  function refreshSearch(state=loadState()){
    const listEl=root.querySelector('#gxt-search-results');
    if(!listEl)return;
    const home=view.type==='home',q=home?watchQuery:catQuery;
    const dashboard=root.querySelector('#gxt-home-dashboard');
    if(dashboard)dashboard.hidden=!!q.trim();
    listEl.hidden=home&&!q.trim();
    if(listEl.hidden){listEl.innerHTML='';return;}
    const list=(home?CATS.flatMap(c=>state.watchlist.filter(e=>e.catId===c.id)):visibleWatches(state,view.catId)).filter(e=>searchMatches(e,q));
    if(home)list.sort((a,b)=>entryStats(state,b).fresh-entryStats(state,a).fresh||watchNewest(state,b)-watchNewest(state,a)||String(a.name).localeCompare(String(b.name),'zh-CN'));
    const info=librarySlice(list,home?0:catPage);if(!home)catPage=info.page;
    const pager=libraryPagerHtml(info,'cat-page');
    listEl.innerHTML=(q.trim()?`<div class="gxt-sub" style="margin-bottom:8px">找到 ${list.length} 项关注</div>`:'')+pager+(info.rows.map(e=>watchRow(state,e,home)).join('')||'<div class="gxt-empty">没有匹配的关注项</div>')+(info.rows.length?pager:'');
    if(!home)for(const name of listEl.querySelectorAll('.gxt-name-row .gxt-item-title[data-key]'))name.classList.add('gxt235-sort-title');
  }
  function onSearchInput(event){
    if(event.target.id==='gxt-collection-search'){
      collectionQuery=event.target.value;collectionPage=0;const target=root.querySelector('#gxt-collection-results'),state=loadState();if(target)target.innerHTML=collectionResultsHtml(state,collectionFiltered(state,loadCollection(),view.key||'',view.catId||''),view.key||'');if(['collection','collection-key','detail'].includes(view.type))startUnreadPreviews();return;
    }
    if(event.target.id!=='gxt-watch-search')return;
    if(view.type==='home')watchQuery=event.target.value;
    else if(view.type==='cat'){catQuery=event.target.value;catPage=0;}
    else return;
    refreshSearch();
    if(view.type==='cat'||view.type==='home')startUnreadPreviews();
  }
  function scanOverview(state){
    const failed=state.watchlist.filter(e=>state.scanInfo[keyOf(e)]?.status==='failed').length;
    const pending=Object.values(state.jobs).reduce((n,j)=>n+pendingCount(j),0);
    const coverage=state.watchlist.filter(e=>entryCoverageGap(state,e)).length;
    return {failed,pending,coverage,review:pendingReviewIds(state).length};
  }
  function scanAreaHtml(state,scope){
    const list=scopeEntries(state,scope),job=state.jobs[scope],pending=pendingCount(job),failed=failureKeys(state,scope).length,
      coverage=coverageKeys(state,scope).length,done=list.filter(e=>state.baselineKeys[keyOf(e)]).length,latest=scope==='en'?state.enUpdatedAt:scope==='jp'?state.jpUpdatedAt:Math.max(0,...list.map(e=>state.scanInfo[keyOf(e)]?.lastSuccess||0));
    const label=scopeLabel(scope);
    const site=scope==='en'?enScanLabel(state):scope==='jp'?japanScanLabel(state):'跟日本源';
    if(scope==='fc2')return `<div class="gxt-link-row"><div class="gxt-name">FC2 · 跟日本源</div><div class="gxt-sub">不单独扫描。日本用哪个源，FC2 就用哪个。已经入库的保留。</div></div>`;
    const custom=customNavigationEntry(state,scope),hasSeparateEntry=!!custom;
    return `<div class="gxt-link-row"><div class="gxt-name">${label} · ${site}${scope===scopeHere()?' <span class="gxt-pill">本区</span>':''}</div>
      <div class="gxt-sub">最近成功：${esc(fmtTime(latest))}</div>
      <div class="gxt-scan-totals"><div><b>${done}/${list.length}</b>已建底库</div><div><b>${failed}</b>失败</div><div><b>${pending}</b>待继续</div></div>
      ${pending?`<div class="gxt-meter"><span style="width:${Math.round(job.cursor/job.keys.length*100)}%"></span></div><div class="gxt-sub"><span data-gxt-scan-count="${scope}">已完成 ${job.cursor}/${job.keys.length}</span></div>`:''}
      <div class="gxt-btn-row"><button class="gxt-btn blue" data-action="${pending?'scan-resume':'scan-current'}" data-scope="${scope}">${pending?'继续扫描':'扫描此区'}</button>
      ${failed?`<button class="gxt-btn" data-action="scan-failed" data-scope="${scope}">重扫失败 ${failed}</button>`:''}
      ${coverage?`<button class="gxt-btn" data-action="scan-coverage" data-scope="${scope}">补查覆盖不足 ${coverage}</button>`:''}
      <button class="gxt-btn" data-action="open-scope" data-scope="${scope}">${hasSeparateEntry?'打开扫描站':'打开站点'}</button></div>
      ${scope==='jp'?`${japanScanSwitchHtml(state)}<div class="gxt-source-note">当前扫描源：${esc(japanScanLabel(state))}。点上面切换。FC2 跟着日本。已入库的不删除。</div>`:''}
      ${scope==='en'?`${enScanSwitchHtml(state)}<div class="gxt-source-note">当前扫描源：${esc(enScanLabel(state))}。点上面切换。已入库的不删除。</div>`:''}
      ${hasSeparateEntry?`<div class="gxt-sub">${custom?'自定义':'默认'}主入口（仅导航）：${esc(new URL(custom||defaultManualEntry(scope)).hostname)}</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="open-nav-entry" data-scope="${scope}">打开主入口</button><button class="gxt-btn" data-action="edit-nav-entry" data-scope="${scope}">修改主入口</button></div><div class="gxt-sub">扫描仍使用上方已支持的来源。</div>`:`<div class="gxt-btn-row"><button class="gxt-btn" data-action="edit-nav-entry" data-scope="${scope}">自定义主入口</button></div>`}</div>`;
  }
  function scanPickerHtml(state){
    const here=scopeHere();
    return ['en','en2','jp','jp2'].map(scope=>{
      if(isSupplementalScope(scope)){const url=customNavigationEntry(state,scope);return `<button class="gxt-link-row" style="display:block;width:100%;text-align:left;color:inherit;cursor:pointer" data-action="open-supplemental" data-scope="${scope}" ${scanning||handoffBusy?'disabled':''}><div class="gxt-row-main"><div><div class="gxt-name">${esc(scopeLabel(scope))}</div><div class="gxt-sub">${url?esc(new URL(url).hostname):'自定义网址'} · 手动核对</div></div><span class="gxt-count">${url?'打开入口':'设置入口'} ›</span></div></button>`;}
      const list=scopeEntries(state,scope),pending=pendingCount(state.jobs[scope]);
      const title=scope==='en'?'欧美 · '+enScanLabel(state):'日本 · '+japanScanLabel(state)+'（含 FC2）';
      return `<button class="gxt-link-row" style="display:block;width:100%;text-align:left;color:inherit;cursor:pointer" data-action="scan-current" data-scope="${scope}" ${!list.length||scanning||handoffBusy?'disabled':''}><div class="gxt-row-main"><div><div class="gxt-name">${esc(title)}${scope===here?' <span class="gxt-pill">本区</span>':''}</div><div class="gxt-sub">${list.length} 项关注${pending?' · '+pending+' 项待继续':''}</div></div><span class="gxt-count">${pending?'继续扫描':'开始扫描'} ›</span></div></button>`;
    }).join('');
  }
  function scanHistoryHtml(state){
    return state.scanHistory.map(x=>`<div class="gxt-link-row"><div class="gxt-name">${esc(scopeLabel(x.scope))} · ${esc(x.status||'扫描记录')}</div><div class="gxt-sub">${esc(fmtTime(x.endedAt))}</div><div class="gxt-sub">完整 ${Number(x.ok)||0} · 待补查 ${Number(x.partial)||0} · 失败 ${Number(x.failed)||0} · 其他跳过 ${Number(x.skipped)||0} · 待继续 ${Number(x.pending)||0}</div>
      ${Number.isFinite(x.newItems)?`<div class="gxt-sub">实际 NEW ${x.newItems}${Number(x.pages)>0?'':' · 旧片或待确认 '+(Number(x.heldOld)||0)}</div>`:""}
      ${Number(x.pages)>0?`<div class="gxt-sub">共检查 ${Number(x.checkedRows)||0} 条（按关注计） · ${Number(x.pages)} 页 · 待确认 ${Number(x.reviewItems)||0} · 旧片 ${Number(x.oldItems)||0} · 尚未发行 ${Number(x.futureItems)||0}</div>`:''}
      ${Number(x.rawRows)>0?`<div class="gxt-sub">原始列表 ${Number(x.rawRows)||0} 条 · 已存在 ${Number(x.alreadyKnown)||0} · 同次重复 ${Number(x.duplicateRows)||0} · 已覆盖版本 ${Number(x.coveredVariants)||0} · 首次建库 ${Number(x.baselineRows)||0}</div><div class="gxt-sub">未解析 ${Number(x.unparsedRows)||0} · 关键词筛选排除 ${Number(x.filteredRows)||0}</div>`:''}
      ${Array.isArray(x.coverageWarnings)&&x.coverageWarnings.length?`<div class="gxt-history-failure">可能漏报：${esc(x.coverageWarnings.join('、'))}（未充分接上历史结果）</div>`:''}
      ${x.fc2Fallback?`<div class="gxt-sub">FC2 已使用备用站 ${Number(x.fc2Fallback)} 项</div>`:''}
      ${x.pendingFailure?`<div class="gxt-history-failure">待处理失败项：${esc(x.pendingFailure)}</div>`:''}
      ${Array.isArray(x.failedNames)&&x.failedNames.length?`<div class="gxt-history-failure">失败项：${esc(x.failedNames.join('、'))}</div>`:''}
      ${x.error?`<div class="gxt-history-failure">${esc(x.error)}</div>`:''}</div>`).join('')||'<div class="gxt-empty">新版首次扫描后会记录结果</div>';
  }
  function externalContext(state){
    if(view.catId){const c=categoryOf(view.catId);return c?{catId:c.id,region:c.region,name:''}:null;}
    return entryByKey(state,view.key);
  }
  let siteFeedToken=0;
  let feedPreviewToken=0;
  const feedMagnetCache=new Map();

  const detailMemo=new Map();
  const detailMagnetNote=new Map();
  const detailFlight=new Map();
  const feedMagnetMiss=new Set();
  function magnetFromPageUrl(url){
    const direct=looseMagnet(url);
    if(direct)return direct;
    try{
      const u=new URL(url,location.href);
      if(!/(bt4g|btsow|knaben)/i.test(u.hostname))return '';
      const hash=(u.pathname.match(/(?:^|\/)([a-f0-9]{40})(?:\/|$)/i)||[])[1];
      return hash?looseMagnet('magnet:?xt=urn:btih:'+hash):'';
    }catch{return '';}
  }
  function magnetPanelUrl(doc,pageUrl){
    const box=doc?.querySelector?.('#magnets-content,[data-magnets-url]');
    const raw=box?.getAttribute('data-url')||box?.getAttribute('data-src')||box?.getAttribute('data-magnets-url')||'';
    if(!raw||raw==='true'||raw==='#')return '';
    try{
      const u=new URL(raw,pageUrl||location.href);
      const base=new URL(pageUrl||location.href);
      if(u.origin!==base.origin||!/magnet/i.test(u.pathname+u.search))return '';
      return u.href;
    }catch{return '';}
  }
  function siteMagnetNote(doc){
    const box=doc?.querySelector?.('#magnets-content,.magnet-links,#magnet-links');
    if(!box)return '';
    const text=String(box.textContent||'').replace(/\s+/g,' ').trim();
    const hit=text.match(/目前尚無磁力連結資訊|目前尚无磁力链接信息|尚無磁力連結[^，。]{0,18}|尚无磁力链接[^，。]{0,18}|暫無磁力連結[^，。]{0,18}|暂无磁力链接[^，。]{0,18}|暫無磁力[^，。]{0,12}|暂无磁力[^，。]{0,12}|等待網友上傳[^，。]{0,12}|等待网友上传[^，。]{0,12}|網友尚未上傳[^，。]{0,16}|网友还没有上传[^，。]{0,16}|网友还没上传[^，。]{0,16}|尚未上傳磁力[^，。]{0,12}|尚未上传磁力[^，。]{0,12}|沒有磁力連結[^，。]{0,12}|没有磁力链接[^，。]{0,12}|no magnets?(?: links?)?(?: yet| available| found)?/i);
    return hit?hit[0].trim():'';
  }
  function collectMagnets(root){
    if(!root?.querySelectorAll)return [];
    const out=[],seen=new Set();
    const push=(raw,el)=>{
      const bare=String(raw||'').trim();
      const uri=looseMagnet(bare)||(/^(?:[a-f0-9]{40}|[a-z2-7]{32})$/i.test(bare)?looseMagnet('magnet:?xt=urn:btih:'+bare):'');
      if(!uri||seen.has(uri))return;
      seen.add(uri);
      const around=String((el?.closest?.('.item,tr,li,article,.magnet-name,.panel-block')||el)?.textContent||'');
      let score=0;
      if(/中文字幕|中字|字幕/.test(around))score+=40;
      if(/高清|1080|2160|4k|uhd/i.test(around))score+=8;
      out.push({uri,score});
    };
    for(const el of root.querySelectorAll('[data-clipboard-text],[data-magnet],[data-href],[data-btih],[data-hash],[data-infohash],a[href*="magnet:?"]')){
      push(el.getAttribute('data-clipboard-text')||'',el);
      push(el.getAttribute('data-magnet')||'',el);
      push(el.getAttribute('data-href')||'',el);
      push(el.getAttribute('href')||'',el);
      push(el.getAttribute('data-btih')||el.getAttribute('data-hash')||el.getAttribute('data-infohash')||'',el);
    }
    if(!out.length){
      const raw=String(root.documentElement?.innerHTML||root.innerHTML||'');
      const re=/magnet:\?[^"'\\\s<]+/gi;
      let m,n=0;
      while((m=re.exec(raw))&&n<12){push(m[0],null);n++;}
    }
    out.sort((a,b)=>b.score-a.score);
    return out;
  }
  function magnetsIn(doc){
    const box=doc?.querySelector?.('#magnets-content');
    const picked=box?collectMagnets(box):[];
    if(picked.length)return picked[0].uri;
    if(box&&siteMagnetNote(doc))return '';
    return collectMagnets(doc)[0]?.uri||'';
  }
  function avsoxCodeWords(code){
    const raw=String(code||'').trim();
    if(!raw)return [];
    const out=[];
    const push=value=>{const text=String(value||'').trim();if(text&&!out.some(item=>item.toLowerCase()===text.toLowerCase()))out.push(text);};
    push(raw);
    push(raw.replace(/_/g,'-'));
    push(raw.replace(/-/g,'_'));
    const fc2=raw.match(/fc2[\s_-]*ppv[\s_-]*(\d{4,8})/i);
    if(fc2){push('FC2-PPV-'+fc2[1]);push(fc2[1]);}
    return out.slice(0,4);
  }
  function avsoxButtonWord(movie, doc, pageUrl, title){
    const take=href=>{
      try{
        const part=decodeURIComponent(new URL(String(href||''),'https://btsow.garden').pathname.split('/').filter(Boolean).pop()||'');
        if(part&&!/^search$/i.test(part))return part;
      }catch{}
      return '';
    };
    const movieId=(String(pageUrl||'').match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    const onMovie=!!movieId&&new RegExp('/movies/'+movieId+'/?$','i').test(location.pathname);
    const link=onMovie?doc?.querySelector?.('a.resource-button[href*="/search/"],a[href*="btsow."][href*="/search/"]')?.getAttribute('href')||'':'';
    return take(link)||take(movie?.btsSearchUrl)||String(movie?.movieFanHao||'').trim()||avsoxCodeOf(null,title);
  }
  function avsoxCodeOf(movie,title){
    const fan=String(movie?.movieFanHao||'').trim();
    if(fan)return fan;
    const text=String(title||'');
    const dated=text.match(/\b(\d{6})[_-](\d{2,4})\b/);
    if(dated)return dated[1]+'_'+dated[2];
    const fc2=text.match(/\bfc2[\s_-]*ppv[\s_-]*(\d{4,8})\b/i);
    if(fc2)return 'FC2-PPV-'+fc2[1];
    const std=text.match(/\b([A-Za-z]{2,12})-(\d{2,5})\b/);
    if(std)return std[1].toUpperCase()+'-'+std[2];
    return '';
  }
  function magnetFromHash(hash,name){
    const clean=String(hash||'').trim().toLowerCase();
    if(!/^[a-f0-9]{32,40}$/.test(clean))return '';
    const uri='magnet:?xt=urn:btih:'+clean;
    return validMagnetUri(uri)||uri;
  }
  async function btsowMagnetFor(words){
    for(const word of words){
      try{
        const found=await fetchPost('https://btsow.garden/bts/data/api/search',JSON.stringify([{search:word},30,1]),8000);
        const payload=found?.data;
        const rows=Array.isArray(payload)?payload:Array.isArray(payload?.data)?payload.data:Array.isArray(payload?.data?.data)?payload.data.data:[];
        const key=word.toLowerCase().replace(/[\u200b\u200c\u200d\ufeff]/g,'').replace(/[-_\s.]+/g,'');
        let best=null,bestSize=-1;
        for(const row of rows){
          const hash=String(row?.hash||'');
          const name=String(row?.name||'').replace(/<[^>]+>/g,'').replace(/[\u200b\u200c\u200d\ufeff]/g,'');
          const compact=name.toLowerCase().replace(/[-_\s.]+/g,'');
          if(!/^[a-f0-9]{32,40}$/i.test(hash)||!key||!compact.includes(key))continue;
          const size=Number(row?.size)||0;
          if(!best||size>bestSize){best=row;bestSize=size;}
        }
        if(best)return magnetFromHash(best.hash,best.name);
      }catch{}
    }
    return '';
  }
  function btsowViaFrame(word){
    const clean=String(word||'').trim();
    if(!clean)return Promise.resolve('');
    const key='gxt-btsow-magnet:'+clean.toLowerCase();
    return new Promise(resolve=>{
      let done=false,poll=0,timer=0,listener=0;
      const finish=value=>{
        if(done)return;
        done=true;
        clearInterval(poll);
        clearTimeout(timer);
        try{GM_removeValueChangeListener(listener);}catch{}
        resolve(looseMagnet(value)||'');
      };
      try{listener=GM_addValueChangeListener(key,(name,oldValue,value)=>{if(value&&value!=='pending')finish(value);});}catch{}
      poll=setInterval(()=>{
        let value='';
        try{value=GM_getValue(key,'');}catch{}
        if(value&&value!=='pending')finish(value);
      },400);
      timer=setTimeout(()=>finish(''),18000);
      try{GM_setValue(key,'pending');}catch{finish('');return;}
      let frame=document.getElementById('gxt-btsow-frame');
      if(!frame){
        frame=document.createElement('iframe');
        frame.id='gxt-btsow-frame';
        frame.setAttribute('aria-hidden','true');
        frame.style.cssText='position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0;border:0;pointer-events:none';
        (document.body||document.documentElement).appendChild(frame);
      }
      frame.src='https://btsow.garden/search/'+encodeURIComponent(clean)+'?gxt='+Date.now();
    });
  }
  async function sukebeiMagnetFor(words){
    for(const word of words.slice(0,2)){
      try{
        const page=await fetchWithTimeout('https://sukebei.nyaa.si/?q='+encodeURIComponent(word)+'&f=0&c=0_0',12000,false);
        const html=String(page.text||'').split(String.fromCharCode(38)+'amp;').join(String.fromCharCode(38));
        const key=word.toLowerCase().replace(/[-_\s]/g,'');
        const re=/magnet:\?[^"'\s<]+/gi;
        let found,best='',score=-1;
        while((found=re.exec(html))){
          const uri=looseMagnet(found[0]);
          if(!uri)continue;
          let around=found[0];
          try{around=decodeURIComponent(html.slice(Math.max(0,found.index-40),found.index+320));}catch{}
          const compact=around.toLowerCase().replace(/[-_\s]/g,'');
          const rank=key&&compact.includes(key)?50:0;
          if(rank>score){score=rank;best=uri;}
        }
        if(score>0&&best)return best;
      }catch{}
    }
    return '';
  }
  function avsoxSearchWord(pageUrl,title){
    const movieId=(String(pageUrl||'').match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    const stored=movieId?avsoxResourceLinks.get(movieId)||'':'';
    try{
      const part=avsoxWordFromHref(stored);
      if(part&&!/^search$/i.test(part))return part;
    }catch{}
    const head=String(title||'').replace(/\s+/g,' ').trim().split(' ')[0]||'';
    if(/^(?:[A-Za-z]{1,12}-\d{2,6}|\d{6}[_-]\d{2,4}|FC2(?:[-_ ]?PPV)?[-_ ]?\d{4,8})$/i.test(head))return head;
    const box=movieId?document.querySelector('#gxt-avsox-plain .gxt-avsox-row[data-id="'+movieId+'"]'):null;
    const stamped=box?.dataset?.code||'';
    if(stamped)return stamped;
    return avsoxCodeOf(null,title);
  }
  async function avsoxResourceMagnet(pageUrl, doc, title, node){
    const movieId=(String(pageUrl||'').match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    const row=movieId?document.querySelector('#gxt-avsox-plain .gxt-avsox-row[data-id="'+movieId+'"]'):null;
    let keyword=String(row?.dataset?.code||'').trim()||avsoxSearchWord(pageUrl,title);
    let btsOrigin='https://btsow.garden';
    if(!keyword&&movieId){
      try{
        const origin=/avsox\./i.test(location.hostname)?location.origin:'https://avsox.shop';
        const token=document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')||'';
        const posted=await avsoxPost(origin+'/javu/data/api/getMovie',JSON.stringify([movieId,'cn']),token,null,8000);
        const movie=posted?.data?.code===200?posted.data.data:null;
        keyword=String(movie?.movieFanHao||'').trim()||avsoxWordFromHref(movie?.btsSearchUrl);
        // Always use the user-confirmed BTSOW origin, never the site's mirrored origin.
      }catch{}
    }
    if(!keyword)return '';
    // Keep the full title for exact identity and resolution checks.
    if(node?.isConnected)magnetStatus(node,'正在查 '+keyword,'is-wait');
    const take=async token=>{
      const found=await avsoxPost(btsOrigin+'/bts/data/api/search',JSON.stringify([{search:keyword},10,1]),token||'',null,8000);
      const rows=Array.isArray(found?.data?.data)?found.data.data:[];
      const candidates=rows.filter(item=>/^(?:[a-f0-9]{40}|[a-z2-7]{32})$/i.test(String(item?.hash||''))).map(item=>{
        const name=String(item.name||'').replace(/<[^>]+>/g,'').trim();
        return {title:name,url:'magnet:?xt=urn:btih:'+item.hash+'&dn='+encodeURIComponent(name),source:'btsow'};
      });
      const chosen=gxt228Choose({title:title||keyword,code:keyword,region:'jp',source:'avsox'},candidates,'magnet');
      if(!chosen.row)return '';
      const value=gxt228StrictMagnet(chosen.row.url);
      if(value){
        const rec=gxt228Save('origin:'+pageUrl,{status:'ready',source:'btsow',value,url:gxt228SiteUrl('btsow',keyword),match:'编号一致',targetTitle:chosen.row.title});
        gxt228OriginMemo.set(pageUrl,rec);
        if(node){node.dataset.gxt228Origin='btsow';node.dataset.gxt228Evidence='编号一致';}
      }
      return value;
    };
    try{
      const direct=await take('');
      if(direct)return direct;
      const home=await fetchWithTimeout(btsOrigin+'/',8000,false);
      const btsToken=(String(home.text||'').match(/name="csrf-token" content="([^"]+)"/)||[])[1]||'';
      return (await take(btsToken))||'';
    }catch{return '';}
  }
  function timed(promise,ms){
    return new Promise(resolve=>{
      let done=false;
      const finish=value=>{if(done)return;done=true;clearTimeout(timer);resolve(value||'');};
      const timer=setTimeout(()=>finish(''),ms);
      Promise.resolve(promise).then(finish,()=>finish(''));
    });
  }
  function javdbMagnetFromText(html){
    const raw=String(html||'');
    const re=/urn:(?:btih|btmh):([a-z2-7]{32}|[a-f0-9]{40})/gi;
    let best='',score=-1,found;
    while((found=re.exec(raw))){
      const uri='magnet:?xt=urn:btih:'+found[1].toLowerCase();
      const around=raw.slice(Math.max(0,found.index-220),found.index+220);
      let s=/字幕|中字|中文字幕/.test(around)?40:0;
      if(/高清|1080|2160|4k|uhd/i.test(around))s+=8;
      if(s>=score){score=s;best=uri;}
    }
    return best;
  }
  function javdbCopyMagnet(root){
    if(!root?.querySelectorAll)return javdbMagnetFromText(root);
    const scopes=[];
    const box=root.querySelector('#magnets-content');
    if(box)scopes.push(box);
    scopes.push(root);
    let best='',score=-1;
    const take=(uri,around)=>{
      if(!uri)return;
      let s=0;
      if(/中文字幕|中字|字幕/.test(around||''))s+=40;
      if(/高清|1080|2160|4k|uhd/i.test(around||''))s+=8;
      if(s>=score){score=s;best=uri;}
    };
    for(const scope of scopes){
      for(const el of scope.querySelectorAll('[data-clipboard-text],a[href*="magnet:"],a[href*="btih:"]')){
        const uri=looseMagnet(el.getAttribute('data-clipboard-text')||'')||looseMagnet(el.getAttribute('href')||'');
        if(!uri)continue;
        take(uri,String((el.closest('.item,tr,li,.magnet-name')||el).textContent||''));
      }
      if(best)return best;
    }
    return javdbMagnetFromText(root.documentElement?.innerHTML||root.innerHTML||'')||best;
  }
  function showJavdbFixed(uri){
    if(!uri)return;
    let btn=document.getElementById('gxt-javdb-fixed-115');
    if(!btn){
      btn=document.createElement('a');
      btn.id='gxt-javdb-fixed-115';
      btn.href='#';
      btn.textContent='115下载';
      btn.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        openMagnet(btn.dataset.magnet||'',null);
      });
      (document.body||document.documentElement).appendChild(btn);
    }
    btn.dataset.magnet=uri;
    btn.style.setProperty('position','fixed','important');
    btn.style.setProperty('right','14px','important');
    btn.style.setProperty('bottom','calc(220px + env(safe-area-inset-bottom))','important');
    btn.style.setProperty('z-index','2147483647','important');
    btn.style.setProperty('display','inline-flex','important');
    btn.style.setProperty('align-items','center','important');
    btn.style.setProperty('justify-content','center','important');
    btn.style.setProperty('min-width','108px','important');
    btn.style.setProperty('height','44px','important');
    btn.style.setProperty('padding','0 14px','important');
    btn.style.setProperty('border-radius','999px','important');
    btn.style.setProperty('background','#e11d48','important');
    btn.style.setProperty('color','#fff','important');
    btn.style.setProperty('font','800 16px/44px system-ui,sans-serif','important');
    btn.style.setProperty('text-decoration','none','important');
  }
  function mountJavdbCopyButton(){
    if(!isJpSite()||!/^\/v\//i.test(location.pathname))return '';
    const uri=javdbCopyMagnet(document)||javdbMagnetFromText(document.documentElement?.innerHTML||'');
    if(!uri)return '';
    showJavdbFixed(uri);
    const bar=document.querySelector('.magnet-toolbar')||document.getElementById('magnets')||document.getElementById('magnets-content');
    if(bar){
      let btn=bar.querySelector('[data-gxt-javdb-115]');
      if(!btn){
        btn=document.createElement('a');
        btn.href='#';
        btn.setAttribute('data-gxt-javdb-115','1');
        btn.textContent='115下载';
        btn.addEventListener('click',event=>{
          event.preventDefault();event.stopPropagation();
          openMagnet(btn.dataset.magnet||'',null);
        });
        bar.prepend(btn);
      }
      btn.dataset.magnet=uri;
      mark115On(btn);
    }
    for(const node of document.querySelectorAll('[data-gxt-115-slot] button.gxt-magnet-button,[data-gxt-115-slot] [data-magnet-wait]'))paintMagnetNode(node,uri,'');
    return uri;
  }
  function watchJavdbMagnet(){
    if(!isJpSite()||!/^\/v\//i.test(location.pathname)||document.documentElement.dataset.gxtJavdbWatch==='1')return;
    document.documentElement.dataset.gxtJavdbWatch='1';
    const pull=()=>{try{mountJavdbCopyButton();}catch{}};
    pull();
    let n=0;
    const timer=setInterval(()=>{pull();if(++n>24)clearInterval(timer);},700);
    document.addEventListener('click',event=>{
      const el=event.target.closest?.('[data-clipboard-text],.copy-to-clipboard,a[href*="magnet:"],a[href*="btih:"]');
      if(!el)return;
      const uri=looseMagnet(el.getAttribute('data-clipboard-text')||'')||looseMagnet(el.getAttribute('href')||'');
      if(uri)showJavdbFixed(uri);
    },true);
    if(typeof MutationObserver==='function'){
      const obs=new MutationObserver(()=>pull());
      obs.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-clipboard-text','href']});
      setTimeout(()=>obs.disconnect(),20000);
    }
  }
  function javdbHereMagnet(itemUrl){
    if(!isJpSite()||!/^\/v\//i.test(location.pathname))return '';
    if(itemUrl){
      try{
        const id=u=>(new URL(u,location.href).pathname.match(/\/v\/([^/]+)/i)||[])[1]||'';
        if(id(itemUrl)&&id(itemUrl)!==id(location.href))return '';
      }catch{return '';}
    }
    return javdbCopyMagnet(document)||magnetsIn(document)||rowMagnet(document.getElementById('magnets-content'))||'';
  }
  function fetchDetailShared(url){
    const existing=detailFlight.get(url);
    if(existing)return existing;
    const job=fetchHtml(url,false);
    detailFlight.set(url,job);
    const clear=()=>{if(detailFlight.get(url)===job)detailFlight.delete(url);};job.then(clear,clear);
    return job;
  }
  function storeSeenMagnet(id,magnet){
    if(!id||id.startsWith('saved:')||id.startsWith('feed:'))return;
    const state=loadState(),it=state.items[id];
    if(!it)return;
    const next=validMagnetUri(magnet)||'';
    if(next){
      if(validMagnetUri(it.magnet)===next&&!missingMagnetAt(it))return;
      it.magnet=next;delete it.magnetMissingAt;
    }else{
      if(!validMagnetUri(it.magnet)&&missingMagnetAt(it))return;
      it.magnet='';it.magnetMissingAt=Date.now();
    }
    saveState(state);
  }
  function magnetStatus(node,text,kind){
    if(kind==='is-ready'){node?.closest?.('[data-gxt-115-slot]')?.querySelectorAll('.gxt-magnet-state').forEach(el=>el.remove());return;}
    const slot=node?.closest?.('[data-gxt-115-main]')||node?.closest?.('[data-gxt-115-slot]')||node?.parentElement;
    if(!slot)return;
    if(node?.matches?.('button.gxt-magnet-button')){
      slot.querySelectorAll('.gxt-magnet-state').forEach(el=>{if(el!==node)el.remove();});
      node.textContent=kind==='is-wait'?'获取中':kind==='is-none'?'暂无磁力':text;node.title=text;node.classList.toggle('gxt-115-unavailable',kind==='is-none');return;
    }
    let state=slot.querySelector('.gxt-magnet-state');if(!state){state=document.createElement('span');slot.appendChild(state);}state.className='gxt-magnet-state '+(kind||'');state.textContent=text;
  }
  function pinMagnetOnImage(cell){
    if(cell?.closest?.('#gxt-avsox-plain,table.table-list,table.torrent-list,.movie-list'))return;
    const slot=cell?.querySelector?.('[data-gxt-115-slot]');
    const img=cell?.querySelector?.('img');
    if(!slot||!img)return;
    const parent=img.parentElement;
    if(parent&&parent!==cell&&parent!==document.body){parent.style.position='relative';if(slot.parentElement!==parent)parent.appendChild(slot);return;}
    let wrap=img.parentElement?.classList?.contains('gxt-pic-wrap')?img.parentElement:null;
    if(!wrap){wrap=document.createElement('div');wrap.className='gxt-pic-wrap';img.replaceWith(wrap);wrap.appendChild(img);}
    if(slot.parentElement!==wrap)wrap.appendChild(slot);
  }
  function paintMagnetNode(node,magnet,note,primaryError=null){
    if(!node)return;
    if(!node.isConnected){
      const url=node.getAttribute('data-url')||'';
      const id=node.getAttribute('data-id')||'';
      const esc=window.CSS&&CSS.escape?CSS.escape.bind(CSS):value=>String(value).replace(/["\\]/g,'\\$&');
      node=(url&&document.querySelector('[data-magnet-wait][data-url="'+esc(url)+'"]'))||(id&&document.querySelector('[data-magnet-wait][data-id="'+esc(id)+'"]'))||null;
    }
    if(!node?.isConnected)return;
    const parent=node.parentElement;
    const region=node.getAttribute('data-region')||'en';
    const title=node.getAttribute('data-title')||'';
    if(['avsox','javdb'].includes(node.dataset.source||sourceFromUrl(node.dataset.url||''))){const key=gxt228Key(gxt228NodeItem(node),'magnet');if(gxt241Rejected(key,magnet)||gxt241RejectInfo(key).hold){magnet='';if(gxt228MagnetMissing(node))return;}}
    const href=cloud115Url(magnet);
    const stored=detailMagnetNote.get(node.getAttribute('data-url')||'')||'';
    const why=href?'':String(note==null?stored:note).replace(/\s+/g,' ').trim();
    node.removeAttribute('data-magnet-wait');
    if(href){
      const link=document.createElement('a');
      link.className='gxt-magnet-button gxt-115-control is-on';
      for(const k of ['url','source','title','region','code','id','gxt229Supplement'])if(node.dataset[k])link.dataset[k]=node.dataset[k];link.dataset.magnet=href;
      link.href=node.closest('#gxt-root')?href:'#';link.textContent='115下载';
      link.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openMagnet(link.dataset.magnet||href,null);});
      mark115On(link);
      node.replaceWith(link);
      const listRow=link.closest('.gxt-unread-list-row,tr,.movie-list .item,.gxt-avsox-row,.gxt-jp-card');gxt231MarkMagnetRow(listRow);
      if(listRow&&gxt242RowKeys.has(listRow)){gxt242Badge(listRow,'含磁力');gxt243SyncRows(gxt242RowKeys.get(listRow),{status:'ready',value:href});}
      magnetStatus(link,'','is-ready');
      if(!node.dataset.gxt229Supplement&&(node.dataset.source==='1337x'||sourceFromUrl(node.dataset.url||'')==='1337x'))gxt244UpgradeControl(parent,link,{...gxt228NodeItem(link),source:'1337x',region:'en'},magnet);
      const provenance=gxt228Origin(node.dataset.url,magnet);
      if(parent&&sourceFromUrl(node.dataset.url||'')!=='1337x'&&node.dataset.source!=='1337x'&&!node.dataset.gxt229Supplement&&!provenance&&!node.dataset.gxt228Origin){
        const res=gxt229ResolvedQuality(magnet,title);
        parent.querySelector('[data-gxt229-origin]')?.remove();
        parent.append(gxt229TextBadge('本站磁力 · '+(res?res+'P':'分辨率未知'),node.dataset.source||sourceFromUrl(node.dataset.url||''),false));
      }
      if(sourceFromUrl(node.dataset.url||'')!=='1337x'&&node.dataset.source!=='1337x'&&!node.dataset.gxt229Supplement&&(node.dataset.gxt228Origin||provenance)&&parent){
        if(provenance){const item=gxt228NodeItem(link),key=gxt228Key(item,'magnet');if(key&&gxt236Valid(gxt236Stored(key))&&gxt228MagnetMissing(link))return;}
        const note=gxt228Status(parent);
        gxt228Report(note,provenance||{status:'ready',source:node.dataset.gxt228Origin,match:node.dataset.gxt228Evidence||'编号一致'},'magnet',null);
      }
      return;
    }
    node.className='gxt-magnet-button is-off';
    node.textContent=why?'暂无磁力':'无磁力';
    node.title=why||'没有检测到磁力';node.disabled=true;node.classList.add('gxt-115-unavailable');
    parent?.querySelectorAll('.gxt-magnet-state').forEach(el=>el.remove());
    if(gxt228MagnetMissing(node,primaryError))return;
    if(why)return;
    if(parent&&!['1337x','sukebei'].includes(node.dataset.source||sourceFromUrl(node.dataset.url||''))&&!parent.querySelector('[data-action="search-magnet"],.gxt-auto-magnet')){
      const html=autoMagnetNote({region,title});
      if(html)node.insertAdjacentHTML('afterend',html);
    }
  }
  function absorbDetailMagnet(url,id,doc,extra){
    const magnet=looseMagnet(extra)||magnetsIn(doc);
    const note=magnet?'':siteMagnetNote(doc);
    if(url){detailMemo.set(url,magnet);detailMagnetNote.set(url,note);}
    if(url){
      if(magnet){feedMagnetCache.set(url,magnet);feedMagnetMiss.delete(url);}
      else feedMagnetMiss.add(url);
    }
    storeSeenMagnet(id,magnet);
    for(const node of document.querySelectorAll('[data-magnet-wait]')){
      if(node.getAttribute('data-url')===url||(id&&node.getAttribute('data-id')===id))paintMagnetNode(node,magnet,note);
    }
  }
  let magnetWatchToken=0,magnetWatchTimer=0;
  function queueVisibleMagnets(){
    clearTimeout(magnetWatchTimer);
    magnetWatchTimer=setTimeout(()=>{void startVisibleMagnets();},120);
  }
  function magnetFailText(err){
    if(err?.code==='VERIFY')return '要验证';
    if(err?.code==='TIMEOUT')return '超时';
    if(err?.message==='详情页不匹配')return '页面对不上';
    return '没打开';
  }
  function settleMagnet(node,magnet,note,fail){
    const url=node?.getAttribute?.('data-url')||'';
    const nodes=[];
    const push=n=>{if(n&&!nodes.includes(n))nodes.push(n);};
    push(node);
    if(url)for(const n of document.querySelectorAll('[data-magnet-wait],[data-gxt-flight="1"]'))if(n.getAttribute('data-url')===url)push(n);
    for(const n of nodes){
      if(!n.isConnected)continue;
      n.dataset.gxtFlight='';
      if(fail&&!looseMagnet(magnet)){
        n.removeAttribute('data-magnet-wait');
        n.className='gxt-magnet-button is-off';
        n.disabled=true;
        n.textContent='115下载';
        magnetStatus(n,fail,'is-none');
        if(n.closest('#gxt-root')){n.textContent='读取失败';n.title=fail;}
        gxt228MagnetMissing(n);
        continue;
      }
      paintMagnetNode(n,magnet,note);
    }
  }
  async function fetchOneMagnet(node){
    if(!node?.isConnected)return;
    const url=node.getAttribute('data-url')||'';
    const id=node.getAttribute('data-id')||'';
    if(sourceFromUrl(url)==='avsox'||node.dataset.source==='avsox'){gxt228MagnetMissing(node,{code:'PRIMARY_PENDING',url});return;}
    const direct=magnetFromPageUrl(url);
    if(direct){paintMagnetNode(node,direct);return;}
    if(id&&!id.startsWith('feed:')&&!id.startsWith('saved:')){
      const it=loadState().items[id];
      const known=validMagnetUri(it?.magnet);
      if(known){paintMagnetNode(node,known);return;}
    }
    if(url&&detailMemo.has(url)){
      const live=javdbHereMagnet(url);
      const saved=detailMemo.get(url)||'';
      if(live||saved){paintMagnetNode(node,live||saved,detailMagnetNote.get(url)||'');return;}
      if(!/avsox\./i.test(url)){paintMagnetNode(node,'',detailMagnetNote.get(url)||'');return;}
      detailMemo.delete(url);
    }
    const cached=validMagnetUri(feedMagnetCache.get(url)||'');
    if(cached){paintMagnetNode(node,cached);return;}
    if(node.dataset.gxt228Missing==='1'){paintMagnetNode(node,'');return;}
    if(!url){if(node.isConnected){node.dataset.gxtFlight='';magnetStatus(node,'没地址','is-none');}return;}
    if(/avsox\./i.test(url)&&/\/movies\/[a-z0-9]+/i.test(url)){
      const known=looseMagnet(avsoxMagnetReady.get(url)||feedMagnetCache.get(url)||'');
      if(known){paintMagnetNode(node,known);return;}
      node.dataset.gxtFlight='1';
      magnetStatus(node,'正在查磁力','is-wait');
      try{
        const quick=await avsoxMagnetForUrl(url,node.getAttribute('data-title')||'',node);
        const movieId=(url.match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
        const row=movieId?document.querySelector('#gxt-avsox-plain .gxt-avsox-row[data-id="'+movieId+'"]'):null;
        const live=(row&&row.querySelector('button.gxt-magnet-button,a.gxt-115-control'))||(node.isConnected?node:null);
        if(looseMagnet(quick)){if(live)paintMagnetNode(live,quick);return;}
        if(live)settleMagnet(live,'','',(live.getAttribute('data-title')||'').split(' ')[0]+' 没抓到');
      }catch(err){
        if(node.isConnected){if(node.closest('#gxt-root')&&!gxt222MaybeNavigate(url,'磁力',err,node)){settleMagnet(node,'','',magnetFailText(err));gxt222MagnetFailure(node,url,err);}else if(!node.closest('#gxt-root'))settleMagnet(node,'','',magnetFailText(err));}
      }
      return;
    }
    const here=javdbHereMagnet(url);
    if(here){paintMagnetNode(node,here);return;}
    node.dataset.gxtFlight='1';
    let watchdog=0;
    try{
      if(node.closest('[data-gxt-115-slot]'))magnetStatus(node,'磁力加载中','is-wait');
      else node.textContent='磁力加载中';
      watchdog=setTimeout(()=>{if(node.dataset.gxtFlight==='1'){settleMagnet(node,'','','超时');if(node.closest('#gxt-root'))gxt222MagnetFailure(node,url,{code:'TIMEOUT',message:'磁力请求超时'});}},18000);
      const sameVideo=(actual)=>{
        if(samePreviewPage(url,actual))return true;
        try{
        const id=u=>(new URL(u,location.href).pathname.match(/\/(?:v|movies)\/([^/]+)/i)||[])[1]||'';
          return !!(id(url)&&id(url)===id(actual));
        }catch{return false;}
      };
      if(sameVideo(location.href)&&(magnetsIn(document)||siteMagnetNote(document))){
        absorbDetailMagnet(url,id,document,'');
        return;
      }
      const page=await fetchDetailShared(url);
      showRowImage(node,page.doc);
      if(!sameVideo(page.url)&&!magnetsIn(page.doc)&&!javdbMagnetFromText(page.text)&&!/avsox\./i.test(url))throw new Error('详情页不匹配');
      let doc=page.doc;
      const extra='';
      if(!looseMagnet(extra)&&!magnetsIn(doc)){
        const more=magnetPanelUrl(doc,page.url);
        if(more){
          try{
            const second=await fetchDetailShared(more);
            if(magnetsIn(second.doc)||siteMagnetNote(second.doc))doc=second.doc;
          }catch{}
        }
      }
      const copied=javdbMagnetFromText(page.text)||javdbCopyMagnet(page.doc)||(/javdb\.com$/i.test(url)?javdbCopyMagnet(doc):'');
      absorbDetailMagnet(url,id,doc,extra||copied||magnetsIn(doc)||rowMagnet(doc.body)||'');
      if(node.isConnected&&node.hasAttribute('data-magnet-wait'))settleMagnet(node,looseMagnet(extra)||copied||magnetsIn(doc)||rowMagnet(doc.body),'','');
    }catch(err){
      if(node.isConnected&&gxt228MagnetMissing(node,err)){node.removeAttribute('data-magnet-wait');node.disabled=true;node.textContent=err?.code==='VERIFY'?'原站需验证':'原站读取失败';}
      else if(node.isConnected&&node.closest('#gxt-root')){if(!gxt222MaybeNavigate(url,'磁力',err,node)){settleMagnet(node,'','',magnetFailText(err));gxt222MagnetFailure(node,url,err);}}
      else {if(err?.code==='VERIFY'){try{backgroundVerify(err.url||url);}catch{}}settleMagnet(node,'','',magnetFailText(err));}
    }finally{
      clearTimeout(watchdog);
      if(node.dataset.gxtFlight==='1')node.dataset.gxtFlight='';
    }
  }
  function visibleMagnetNodes(){
    const panelOpen=!!(root&&root.style.display==='flex'&&bodyEl);
    const scope=panelOpen?bodyEl:document;
    return [...scope.querySelectorAll('[data-magnet-wait]')].filter(node=>{
      if(!node.isConnected||batchRowHidden(node))return false;
      if(panelOpen&&!bodyEl.contains(node))return false;
      const row=node.closest('.gxt-unread-list-row');
      if(row&&!row.classList.contains('gxt-row-open'))return false;
      const native=node.closest('.gxt-func-host,.gxt-avsox-row,.gxt-jp-card');
      if(native&&!row&&!native.classList.contains('gxt-func-open')&&!native.classList.contains('gxt-row-open')&&!native.classList.contains('gxt-open'))return false;
      return true;
    }).slice(0,4);
  }
  async function startVisibleMagnets(){
    const token=++magnetWatchToken;
    if(root?.style.display==='flex')for(const link of bodyEl?.querySelectorAll('.gxt-row-open a[data-gxt244-original]')||[]){gxt244UpgradeControl(link.parentElement,link,{source:'1337x',region:'en',title:link.dataset.title,url:link.dataset.url},link.dataset.gxt244Original);}
    const nodes=visibleMagnetNodes();
    for(const node of nodes){
      if(token!==magnetWatchToken)return;
      if(!node.isConnected||node.dataset.gxtFlight==='1')continue;
      if(node.dataset.source==='avsox'&&!node.closest('#gxt-root'))continue;
      while(token===magnetWatchToken&&(document.hidden||scanning||foreignLease()))await new Promise(r=>setTimeout(r,1600));
      if(token!==magnetWatchToken||!node.isConnected)return;
      const url=node.getAttribute('data-url')||'';
      const id=node.getAttribute('data-id')||'';
      if(sourceFromUrl(url)==='avsox'||node.dataset.source==='avsox'||(sourceFromUrl(url)==='javdb'&&gxt228Read(gxt228Key(gxt228NodeItem(node),'magnet')))){gxt228MagnetMissing(node,{code:'PRIMARY_PENDING',url});continue;}
    const direct=magnetFromPageUrl(url);
      if(direct){paintMagnetNode(node,direct);continue;}
      if(id&&!id.startsWith('feed:')&&!id.startsWith('saved:')){
        const it=loadState().items[id];
        const known=validMagnetUri(it?.magnet);
        if(known){paintMagnetNode(node,known);continue;}
        if(it&&missingMagnetAt(it)){paintMagnetNode(node,'');continue;}
      }
      if(node.dataset.gxt228Missing==='1'){paintMagnetNode(node,'');continue;}
      if(url&&detailMemo.has(url)){paintMagnetNode(node,detailMemo.get(url)||'');continue;}
      const cached=validMagnetUri(feedMagnetCache.get(url)||'');
      if(cached){paintMagnetNode(node,cached);continue;}
      if(url&&feedMagnetMiss.has(url)){paintMagnetNode(node,'');continue;}
      if(!url)continue;
      try{
        while(token===magnetWatchToken&&detailFlight.size&&!detailFlight.has(url))await new Promise(r=>setTimeout(r,200));
        if(token!==magnetWatchToken||!node.isConnected)return;
        if(node.closest('[data-gxt-115-slot]'))magnetStatus(node,'磁力加载中','is-wait');
      else node.textContent='磁力加载中';
        if(samePreviewPage(url,location.href)&&(magnetsIn(document)||siteMagnetNote(document))){
          absorbDetailMagnet(url,id,document,'');
          continue;
        }
        const page=await fetchDetailShared(url);
        if(token!==magnetWatchToken)return;
        if(!samePreviewPage(url,page.url))throw new Error('详情页不匹配');
        let doc=page.doc;
        const extra='';
        if(!looseMagnet(extra)&&!magnetsIn(doc)){
          const more=magnetPanelUrl(doc,page.url);
          if(more){
            try{
              const second=await fetchDetailShared(more);
              if(magnetsIn(second.doc)||siteMagnetNote(second.doc))doc=second.doc;
            }catch{}
          }
        }
        absorbDetailMagnet(url,id,doc,extra);
      }catch(err){
        if(token!==magnetWatchToken||!node.isConnected)return;
        if(gxt228MagnetMissing(node,err)){node.removeAttribute('data-magnet-wait');node.disabled=true;node.textContent=err?.code==='VERIFY'?'原站需验证':'原站读取失败';}
        else if(err?.code==='VERIFY'){node.textContent='要验证';try{backgroundVerify(err.url||url);}catch{}}
        else node.textContent='没打开';
      }
      await new Promise(r=>setTimeout(r,400));
    }
  }
  const siteFeedCache=new Map();
  const FEED_PAGE_SIZE=100000;
  const FEED_SITE_PAGE_CAP=40;
  function feedPageSize(feed){
    return FEED_PAGE_SIZE;
  }
  function fixedWatchFeed(state,entry){
    const open=sourcePageUrl(state,entry);if(!open)return null;
    const source=sourceFromUrl(open),choice=entrySourceId(state,entry),keyword=sourceKeyword(entry,choice);
    const path=new URL(open).pathname,kind=source==='1337x'?'1337':source;
    const canRead=(source==='1337x'&&/^\/sort-search\/.+\/time\/desc\/\d+\/?$/.test(path))||
      (source==='javdb'&&/^\/(?:search|actors|makers|series|directors|publishers|tags)(?:\/|$)/.test(path))||
      (source==='sukebei'&&path==='/'&&new URL(open).searchParams.has('q'));
    return {name:entrySiteLabel(state,entry),source,kind:canRead?kind:'open',url:canRead?open:'',open,key:'fixed:'+choice+':'+open,keyword,seriesName:''};
  }
  function personFeed(entry){
    const state=loadState(),fixed=fixedWatchFeed(state,entry);
    if(fixed)return fixed;
    if(entry.region!=='jp'){
      const choice=enScanChoice(state);
      const keyword=sourceKeyword(entry,choice);
      const open=entrySiteUrl(state,entry);
      const fetchUrl=choice==='bt4g'?open+'&page=rss':open;
      const kind=choice==='bt4g'?'bt4g':choice==='btsow'?'btsow':'1337';
      const source=kind==='1337'?'1337x':kind;
      return {name:enScanLabel(state),source,kind,url:fetchUrl,open,key:'en:'+choice+':'+open,keyword,seriesName:''};
    }
    const choice=japanScanChoice(state);
    const keyword=sourceKeyword(entry,choice);
    const seriesName=entry.catId==='jp_series'?seriesNeedles(entry,keyword):'';
    const open=entrySiteUrl(state,entry)||'';
    const fetchUrl=choice==='bt4g'&&open?open+'&page=rss':open;
    const kind=choice==='javdb'?'javdb':choice==='avsox'?'avsox':choice==='sukebei'?'sukebei':choice==='bt4g'?'bt4g':choice==='btsow'?'btsow':listEntryKind(open);
    const source=kind==='javdb'?'javdb':kind==='avsox'?'avsox':kind==='1337'?'1337x':kind==='bt4g'?'bt4g':kind==='btsow'?'btsow':'sukebei';
    const parserKind=kind==='1337'?'1337':kind;
    return {name:japanScanLabel(state),source,kind:parserKind==='open'?'open':parserKind,url:fetchUrl,open,key:choice+':'+open,keyword,seriesName};
  }
  async function collectFeed(feed,need){
    let bag=siteFeedCache.get(feed.key);
    if(!bag||!Array.isArray(bag.rows)){
      bag=recallFeed(feed)||{rows:[],next:feed.url,done:!feed.url,error:'',pages:0};
      siteFeedCache.set(feed.key,bag);
    }
    const seen=new Set(bag.rows.map(r=>r.source+':'+r.id));
    while(!bag.done&&bag.rows.length<need&&bag.next&&bag.pages<FEED_SITE_PAGE_CAP){
      const requested=bag.next;
      let page,next='';
      if(feed.kind==='bt4g'||feed.kind==='btsow'){
        const rows=feed.kind==='bt4g'?await (async()=>{
          const res=await fetchWithTimeout(feed.url,15000,false);
          if(!res.ok||!String(res.text||'').trim())throw new RequestError('HTTP '+(res.status||''),feed.url,'HTTP');
          return parseBt4gRss(res.text);
        })():await loadBtsowPage(feed.keyword,Math.max(1,Number(new URL(requested).searchParams.get('page')||new URL(requested).searchParams.get('p'))||1));
        page=feed.seriesName?filterSeriesPage(rows,feed.seriesName):rows;
        const here=Math.max(1,Number(new URL(requested).searchParams.get('page')||new URL(requested).searchParams.get('p'))||1);
        next=feed.kind==='btsow'&&rows.length?btsowPageUrl(feed.keyword,here+1):'';
      }else if(feed.kind==='avsox'){
        const here=Math.max(1,Number(new URL(requested,'https://avsox.shop/').searchParams.get('page'))||1);
        const rows=await loadAvsoxPage(feed.keyword,here);
        page=rows;
        next=(Number(rows.rawCount)||rows.length)>=AVSOX_PAGE_SIZE?avsoxFeedNext(requested,here+1):'';
      }else{
        const {doc,url}=await fetchHtml(requested,false);
        if(!sameScanPage(requested,url,feed.source))throw new RequestError('搜索页发生变化',requested,'SEARCH_REDIRECT');
        page=feed.kind==='1337'?parse1337(doc,url):feed.kind==='javdb'?parseJavdb(doc,url):feed.kind==='sukebei'?parseSukebei(doc,url):null;
        if(page&&feed.seriesName)page=filterSeriesPage(page,feed.seriesName);
        next=page?nextScanPage(doc,url,feed.source):'';
      }
      if(!page){bag.done=true;bag.error='这个源不能列在这里';break;}
      bag.pages++;
      for(const row of page){const id=row.source+':'+row.id;if(!seen.has(id)){seen.add(id);bag.rows.push(row);}}
      if(!next||next===requested)bag.done=true;
      else bag.next=next;
    }
    if(!bag.done&&bag.pages>=FEED_SITE_PAGE_CAP)bag.capped=true;
    rememberFeed(feed,bag);
    return bag;
  }
  function feedPagerHtml(page,hasPrev,hasNext,size=FEED_PAGE_SIZE){
    return `<div class="gxt-btn-row gxt-source-switch"><button type="button" class="gxt-btn" data-action="feed-page" data-page="${page-1}" ${hasPrev?'':'disabled'}>上一页</button><button type="button" class="gxt-btn" data-action="feed-page" data-page="${page+1}" ${hasNext?'':'disabled'}>下一页</button></div><div class="gxt-source-note">第 ${page+1} 页 · 每页 ${size} 条${hasNext?'':' · 没有下一页'}</div>`;
  }
  function parseBt4gRss(text,withSize=false){
    const doc=new DOMParser().parseFromString(text,'text/xml');
    const items=[...doc.querySelectorAll('rss channel item')];
    if(doc.querySelector('parsererror')||!doc.querySelector('rss channel'))throw new RequestError('BT4G 结果无法识别','','PARSE');
    const out=[];let unparsed=0;
    for(const item of items){
      const title=(item.querySelector('title')?.textContent||'').replace(/\s+/g,' ').trim();
      const link=(item.querySelector('link')?.textContent||item.querySelector('guid')?.textContent||'').trim();
      const date=(item.querySelector('pubDate')?.textContent||'').trim();
      const magnet=validMagnetUri(link),hash=scanExactHash({url:magnet});
      const stamp=Date.parse(date);
      const day=Number.isFinite(stamp)?scanDay(stamp):'';
      if(title.length<2||!magnet||!hash){unparsed++;continue;}
      const size=withSize?gxt242RssSize(item):'';
      out.push({source:'bt4g',id:hash,title,url:magnet,date:day,size,seeds:''});
    }
    if(items.length&&!out.length)throw new RequestError('BT4G 列表条目无法解析，保留旧库','','PARSE');
    out.rawCount=items.length;out.unparsedRows=unparsed;
    return out;
  }
  async function readSiteFeed(feed){
    if(!feed.url)throw new RequestError('入口地址无效',feed.open||'','HTTP');
    if(feed.kind==='open')return {error:'这个入口不能列在这里，请点下面打开'};
    if(feed.kind==='bt4g'){
      const res=await fetchWithTimeout(feed.url,15000,false);
      if(!res.ok||!String(res.text||'').trim())throw new RequestError('HTTP '+(res.status||''),feed.url,'HTTP');
      return parseBt4gRss(res.text);
    }
    const {doc,url}=await fetchHtml(feed.url,false);
    if(feed.kind==='1337')return parse1337(doc,url);
    if(feed.kind==='javdb')return parseJavdb(doc,url);
    return parseSukebei(doc,url);
  }
  function siteFeedCard(row){
    const label={'1337x':'1337x',javdb:'JAVDB',avsox:'AVSOX',sukebei:'Sukebei',bt4g:'BT4G',btsow:'BTSOW'}[row.source]||row.source;
    const title=String(row.title||'').trim();
    const scope=searchScope(row.source);
    const links=sharedReferenceLinks(loadState(),loadCollection(),{scope,keys:[]});
    const searches=searchButtonList(links,title);
    const hit=(()=>{try{const page=nativeIdentity(row.url);if(!page)return null;return Object.values(loadState().items).find(x=>sameNativeRecord(page,x.url))||null;}catch{return null;}})();
    const known=feedMagnetCache.get(row.url)||validMagnetUri(row.url)||validMagnetUri(hit?.magnet)||'';
    const missed=!known&&(feedMagnetMiss.has(row.url)||(!!hit&&!!missingMagnetAt(hit)));
    const saved=hit&&findCollection(loadCollection(),hit);
    const save=hit?`<button type="button" data-action="unread-save" data-id="${esc(hit.fullId)}">${saved?'★ 已收藏':'☆ 收藏'}</button>`:`<button type="button" data-action="feed-unavailable">☆ 收藏</button>`;
    const read=hit?`<button type="button" data-action="seen-item" data-id="${esc(hit.fullId)}" data-seen="${hit.seen?1:0}">${hit.seen?'✓ 已读':'标为已读'}</button>`:`<button type="button" data-action="feed-unavailable">标为已读</button>`;
    const cloud=seedSlotHtml(known,{key:'feed:'+(row.source||'')+':'+(row.url||title),region:scope,title,url:row.url,source:row.source,missing:missed});
    const magnet=known?`<button type="button" data-action="copy" data-text="${esc(known)}">复制磁力</button>`:`<button type="button" data-action="feed-copy-magnet" data-url="${esc(row.url)}" data-source="${esc(row.source)}">复制磁力</button>`;
    const preview=gxt228Region(row)==='jp'?`<div class="gxt-unread-preview" data-feed-preview="1" data-feed-url="${esc(row.url)}" data-feed-source="${esc(row.source)}" data-feed-title="${esc(title)}" data-feed-code="${esc(row.code||'')}" data-feed-cover="${esc(row.cover||'')}">图片待查</div>`:'';
    const bands=buttonBandsHtml({
      detail:detailButtonHtml(row.url),
      save,read,searches,follow:followButtonsHtml(title,loadState()),preview,cloud,
      source:row.source||'',scope,
      settings:'',
      local:'',
      extra:''
    });
    const openKey='f:'+(row.url||title);
    return `<article class="gxt-unread-list-row${titleOpenIds.has(openKey)?' gxt-row-open':''}" data-open-key="${esc(openKey)}" data-gxt241-read-id="${esc(hit?.fullId||'')}" data-gxt241-read-url="${esc(row.url||'')}"><div class="gxt-item-title">${esc(row.title)}</div><div class="gxt-item-meta">${row.date?`<span class="gxt-pill">${esc(row.date)}</span>`:''}${row.size?`<span class="gxt-pill">${esc(row.size)}</span>`:''}<span class="gxt-pill">${esc(label)}</span></div>${bands}</article>`;
  }
  function siteFeedBlock(feed,rows){
    const open=`<div class="gxt-btn-row"><button class="gxt-btn" data-action="open-url" data-url="${esc(feed.open)}">打开 ${esc(feed.name)} ↗</button></div>`;
    const body=rows==null?'<div class="gxt-empty">正在读取…</div>':rows.error?`<div class="gxt-sub">${esc(rows.error)}</div>${open}`:!rows.length?`<div class="gxt-empty">没有结果</div>`:rows.map(siteFeedCard).join('');
    return `<section data-site-feed="${esc(feed.source)}"><div class="gxt-section">${esc(feed.name)} · 新的在前</div>${body}</section>`;
  }
  async function fetchFeedMagnet(url,source){
    const direct=validMagnetUri(url);
    if(direct)return direct;
    const u=new URL(url);
    if(source==='1337x'&&!/^\/torrent\//.test(u.pathname))throw new Error('地址不符');
    if(source==='javdb'&&(!/(^|\.)javdb\.com$/i.test(u.hostname)||!/^\/v\//.test(u.pathname)))throw new Error('地址不符');
    if(source==='sukebei'&&(u.hostname!=='sukebei.nyaa.si'||!/^\/view\//.test(u.pathname)))throw new Error('地址不符');
    if(!['1337x','javdb','sukebei','bt4g','btsow'].includes(source))throw new Error('未知来源');
    const {doc}=await fetchHtml(u.href);
    return magnetsIn(doc)||'';
  }
  function feedPreviewNote(slot,text,buttonLabel,buttonUrl){
    slot.replaceChildren();
    const note=document.createElement('div');
    note.className='gxt-sub';
    note.style.cssText='color:#b42318;font-weight:700;font-size:16px;line-height:1.45;margin:8px 0';
    note.textContent=text==='图在里面'?'图片没读到':text;
    slot.appendChild(note);
    if(text==='图在里面')return;
    const href=buttonUrl&&previewSafeUrl(buttonUrl,location.href);
    if(!buttonLabel||!href)return;
    const button=document.createElement('button');
    button.type='button';button.className=text==='图在里面'?'gxt-go-site':'gxt-btn';button.textContent=buttonLabel;
    button.addEventListener('click',()=>{if(buttonLabel==='手动验证')openMagnetVerify('',href);else openUrl(href);});
    slot.appendChild(button);
  }
  function buriedLink(images){
    for(const item of images||[]){
      if(!item?.buried)continue;
      const link=previewSafeUrl(item.link,location.href);
      if(link)return link;
    }
    return '';
  }
  async function startFeedPreviews(){
    const token=++feedPreviewToken;
    const slots=[...bodyEl.querySelectorAll('[data-feed-preview]')].filter(rowWantsPreview);
    for(const slot of slots){
      if(gxt222Leaving||token!==feedPreviewToken||view.type!=='detail'||view.siteTab!=='sites')return;
      if(slot.querySelector('img[src]')||slot.dataset.gxt222Failed)continue;
      const url=slot.getAttribute('data-feed-url')||'';
      const source=slot.getAttribute('data-feed-source')||'';
      if(['javdb','avsox','sukebei'].includes(source)){gxt229MountMedia(slot,{url,source,region:'jp',title:slot.dataset.feedTitle,code:slot.dataset.feedCode,cover:slot.dataset.feedCover});continue;}
      const spec=unreadPreviewSpec({url,source,fullId:source+':'+url});
      if(!spec){feedPreviewNote(slot,'无图','','');continue;}
      try{
        while(token===feedPreviewToken&&(document.hidden||scanning||foreignLease()))await new Promise(r=>setTimeout(r,1600));
        if(token!==feedPreviewToken)return;
        let images=previewCacheRead(spec.key,spec.scope);
        let usedNetwork=false;
        if(images===null){
          usedNetwork=true;slot.textContent='加载中';
          const page=await fetchDetailShared(url);
          if(token!==feedPreviewToken)return;
          if(!samePreviewPage(url,page.url))throw new Error('详情页不匹配');
          absorbDetailMagnet(url,slot.getAttribute('data-id')||'',page.doc);
          const revision=previewRules(spec.scope).revision;
          images=spec.scope==='en'?await resolvePreviewImages(previewCandidates(page.doc,page.url,'')):spec.scope==='sukebei'?await sukebeiPreviewCandidates(page.doc,page.url):jpPreviewCandidates(page.doc,page.url,spec.scope);
          previewCacheWrite(spec.key,images||[],spec.scope,revision);
        }
        if(token!==feedPreviewToken||!slot.isConnected)return;
        const chosen=(images||[]).find(data=>!data?.buried&&previewSafeUrl(data.src,location.href));
        const picked=chosen&&previewSafeUrl(chosen.src,location.href);
        if(!picked){
          const buried=buriedLink(images);
          if(buried){feedPreviewNote(slot,'图在里面','打开详情',buried);continue;}
          feedPreviewNote(slot,'无图','','');continue;
        }
        const show=async()=>{
          slot.replaceChildren();
          const img=document.createElement('img');
          img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
          slot.appendChild(img);
          let fallback='';
          try{const host=new URL(picked).hostname;if(spec.scope==='sukebei'||/(?:^|\.)imagetwist\.com$/i.test(host))fallback=imageProxyUrl(picked);}catch{}
          return loadDisplayedImage(img,picked,fallback,null);
        };
        let loaded=await show();
        if(!loaded.ok&&!loaded.cancelled&&token===feedPreviewToken&&slot.isConnected)loaded=await show();
        if(token!==feedPreviewToken)return;
        if(!loaded.ok&&!loaded.cancelled&&slot.isConnected)gxt222ReadFailure(slot,url,'图片',{code:'IMAGE',message:'图片源未能加载，可能是网络或防盗链限制'});
        if(usedNetwork)await new Promise(r=>setTimeout(r,700));
      }catch(err){
        if(token!==feedPreviewToken||!slot.isConnected)return;
        gxt222ReadFailure(slot,url,'预览',err);
      }
    }
  }
  const FEED_SESSION_KEY='gxt-feed-session';
  let heldPictures=new Map();
  function pictureKey(img){
    const slot=img.closest?.('[data-unread-preview],[data-feed-preview]');
    if(slot?.hasAttribute('data-unread-preview'))return 'u:'+slot.getAttribute('data-unread-preview');
    if(slot?.hasAttribute('data-feed-preview'))return 'f:'+(slot.getAttribute('data-feed-url')||'');
    const src=img.getAttribute('data-src')||img.currentSrc||img.getAttribute('src')||'';
    return src?'s:'+src:'';
  }
  function liftShownPictures(root){
    const kept=new Map();
    if(!root)return kept;
    for(const img of root.querySelectorAll('img')){
      const src=img.currentSrc||img.getAttribute('src')||'';
      if(!src)continue;
      const key=pictureKey(img);
      if(key&&!kept.has(key))kept.set(key,img);
    }
    return kept;
  }
  function restoreShownPictures(root,kept){
    if(!root||!kept?.size)return;
    for(const slot of root.querySelectorAll('[data-unread-preview],[data-feed-preview],.gxt-unread-preview')){
      let key='';
      if(slot.hasAttribute('data-unread-preview'))key='u:'+slot.getAttribute('data-unread-preview');
      else if(slot.hasAttribute('data-feed-preview'))key='f:'+(slot.getAttribute('data-feed-url')||'');
      else{const img=slot.querySelector('img');key=img?pictureKey(img):'';}
      const saved=key&&kept.get(key);
      if(!saved)continue;
      slot.replaceChildren(saved);
    }
  }
  function rememberFeed(feed,bag){
    try{
      const slim={key:feed.key,done:!!bag.done,error:bag.error||'',capped:!!bag.capped,pages:bag.pages||0,next:bag.next||'',rows:(bag.rows||[]).slice(0,600).map(r=>({source:r.source,id:r.id,title:r.title,url:r.url,date:r.date||'',size:r.size||'',seeds:r.seeds||''}))};
      sessionStorage.setItem(FEED_SESSION_KEY,JSON.stringify(slim));
    }catch{}
  }
  function recallFeed(feed){
    try{
      const slim=JSON.parse(sessionStorage.getItem(FEED_SESSION_KEY)||'null');
      if(!slim||slim.key!==feed.key||!Array.isArray(slim.rows)||!slim.rows.length)return null;
      return {rows:slim.rows,next:slim.next||'',done:!!slim.done,error:slim.error||'',pages:slim.pages||0,capped:!!slim.capped};
    }catch{return null;}
  }
  async function fillSiteFeeds(entry){
    const token=++siteFeedToken;
    const box=bodyEl?.querySelector('#gxt-site-feeds');
    if(!entry||!box)return;
    const feed=personFeed(entry);
    if(feed.kind==='open'&&!feed.url&&feed.open){
      const top=bodyEl?.querySelector('#gxt-feed-pager');if(top)top.innerHTML='';
      box.innerHTML='<div class="gxt-empty">此固定入口需在原网站查看。<div class="gxt-btn-row"><button class="gxt-btn green" data-action="open-url" data-url="'+esc(feed.open)+'">打开固定入口</button></div></div>';
      return;
    }
    const pageSize=feedPageSize(feed);
    const page=Math.max(0,Number(view.feedPage)||0);
    for(const [key,img] of liftShownPictures(box))heldPictures.set(key,img);
    const need=(page+1)*pageSize;
    let known=siteFeedCache.get(feed.key)||recallFeed(feed);
    const ready=!!(known&&Array.isArray(known.rows)&&(known.done||known.rows.length>=need));
    if(!ready){
      box.innerHTML=`<section><div class="gxt-empty">正在读取…</div></section>`;
      const loading=bodyEl?.querySelector('#gxt-feed-pager');
      if(loading)loading.innerHTML=`<div class="gxt-source-note">第 ${page+1} 页 · 正在读取…</div>`;
    }
    let bag;
    try{bag=await collectFeed(feed,(page+1)*pageSize);}
    catch(err){
      if(token!==siteFeedToken||!box.isConnected)return;
      const target=feed.open||feed.url||'';
      if(gxt222MaybeNavigate(target,'列表',err,box))return;
      const top=bodyEl?.querySelector('#gxt-feed-pager');
      if(top)top.innerHTML='';
      gxt222Failure(box,target,'列表',err);
      return;
    }
    if(token!==siteFeedToken||!box.isConnected)return;
    const uniqueAll=keepHighestResolution(bag.rows);
    const mode=entry.region==='jp'?jpCutMode(loadState()):'all';
    const unique=uniqueAll.filter(row=>entry.region!=='jp'||passJpCut(row.title,mode,entry));
    const start=page*pageSize;
    const rows=unique.slice(start,start+pageSize);
    if(!rows.length&&page>0){view.feedPage=page-1;return fillSiteFeeds(entry);}
    const hasPrev=page>0;
    const hasNext=unique.length>start+pageSize||(!bag.done&&!bag.error);
    const pager=feedPagerHtml(page,hasPrev,hasNext,pageSize);
    const top=bodyEl?.querySelector('#gxt-feed-pager');
    if(top)top.innerHTML=pager;
    const cards=rows.length?rows.map(siteFeedCard).join(''):`<div class="gxt-empty">${esc(entry.region==='jp'&&isFc2(entry)&&mode==='censored'?'FC2 是无码系列，当前选的是有码':uniqueAll.length&&!unique.length?'这一页没有符合当前分类的条目':bag.error||'没有结果')}</div>`;
    const note=bag.capped?'<div class="gxt-source-note">这次先读到 40 个网站页。</div>':'';
    box.innerHTML=`<section data-site-feed="${esc(feed.source)}">${cards}${note}${pager}</section>`;gxt242AttachNav(loadState());
    restoreShownPictures(box,heldPictures);
    bindDirectPreviews(bodyEl);
    void startFeedPreviews();
    queueVisibleMagnets();
  }
  function gxt243RenderStats(state){
    const signature=gxt226StateSignature(state),old=gxt243RenderStats.cached;
    if(!pendingReads.size&&old?.signature===signature&&Date.now()-old.at<2000)return old.value;
    const value=globalStats(state);gxt243RenderStats.cached={signature,at:Date.now(),value};return value;
  }
  function render(){
    ensureUI();
    if(root.style.display==='flex')gxt226PanelViewport(true);
    applyTitleMode();
    heldPictures=liftShownPictures(bodyEl);
    if(renderedViewKey&&bodyEl)scrollPositions.set(renderedViewKey,bodyEl.scrollTop||0);
    const state=loadState(),g=gxt243RenderStats(state);
    const unreadPage=view.type==='unread'?unreadPageInfo(state,view):null;
    const nextViewKey=unreadPage?unreadScrollKey(unreadPage.page):JSON.stringify([view.type,view.key||'',view.catId||'',view.id||'',view.kind||'']);
    const siteLabel=isEnSite()?'1337x 欧美':isJpSite()?'JAVDB 日本':isFc2dbSite()?'FC2DB':isSukebeiSite()?'Sukebei':isAvsoxSite()?'AVSOX 无码':'未匹配站点';
    const heading=`<div class="gxt-title">1337x & JAV 新种更新库</div>
      <div class="gxt-sub">共 ${g.total} 部（欧美 ${g.en} · 日本 ${g.jp}） · 更新于 ${esc(fmtTime(state.updatedAt))}</div>`;
    if(view.type==='home'){
      topEl.innerHTML=`<div class="gxt-headline"><div><div class="gxt-title">关注更新库</div><div class="gxt-sub">本地数据 · ${esc(siteLabel)}</div></div><button class="gxt-close" data-action="close" aria-label="关闭">×</button></div>`;
      const cards=CATS.map(c=>{
        const list=state.watchlist.filter(e=>e.catId===c.id);let total=0;
        const fresh=groupedUnreadRecords(state,list.flatMap(e=>state.keywordItems[keyOf(e)]||[])).length;
        for(const e of list)total+=entryStats(state,e).total;
        return `<button class="gxt-stat-card" data-action="open-cat" data-cat="${c.id}"><span class="gxt-stat-top"><span class="gxt-stat-mark" aria-hidden="true">${c.unit==='位'?'人':'▤'}</span><span class="big">${esc(c.label)}</span>${fresh?`<span class="gxt-badge">NEW ${fresh}</span>`:''}</span><span class="small">${list.length} ${c.unit} · 入库 ${total} 部</span></button>`;
      }).join('');
      const scan=scanOverview(state);
      bodyEl.innerHTML=`<div id="gxt-scan-lock-state">${scanLockHtml()}</div>${searchField(watchQuery,'搜索关注名称或系列')}<div id="gxt-search-results" hidden></div><div id="gxt-home-dashboard">
        ${stateStorageWarning||stateWriteIssue||gxt226ReadIssue?`<div class="gxt-note">${esc(stateStorageWarning||stateWriteIssue||gxt226ReadIssue)}</div>`:''}
        ${pendingReads.size?`<div class="gxt-note">已读操作 ${pendingReads.size} 条等待保存</div>`:''}
        <div class="gxt-overview"><div class="gxt-overview-grid"><div class="gxt-overview-cell">已入库<span class="gxt-overview-number">${g.total.toLocaleString('zh-CN')}</span></div><button class="gxt-overview-cell" data-action="go-unread">未读更新<span class="gxt-overview-number ${g.unread?'has-new':''}">${g.unread}</span></button></div><div class="gxt-overview-foot">最近成功扫描：${esc(fmtTime(state.updatedAt))}<br>欧美 ${g.en} · 日本 ${g.jp}</div></div>
        <div class="gxt-stats-grid">${cards}</div>
        ${!state.watchlist.length?'<div class="gxt-note">还没有关注项。到右下角「更多」里添加，或从备份恢复。</div>':''}
        <div class="gxt-status ${scan.failed||scan.pending||scan.coverage||scan.review?'warn':''}"><span>${scanning?'正在扫描…':scan.failed||scan.pending||scan.coverage||scan.review?`失败 ${scan.failed} · 待继续 ${scan.pending}${scan.coverage?' · 覆盖不足 '+scan.coverage:''}${scan.review?' · 待确认 '+scan.review:''}`:'首次静默建库，之后核对新增'}</span><button data-action="go-scans">扫描状态 ›</button>${scan.review?'<button data-action="go-monitor-review">待确认 '+scan.review+'</button>':''}</div>
        </div>`;
    }else if(view.type==='cat'){
      const c=categoryOf(view.catId);
      if(!c){view={type:'home'};return render();}
      const list=sortedWatches(state,view.catId);
      topEl.innerHTML=`<div class="gxt-bar" style="margin-top:0"><button class="gxt-back" data-action="back-home">← 首页</button><div class="gxt-bar-title">${esc(c.label)} · ${list.length} ${c.unit}</div></div>`;
      bodyEl.innerHTML=`${scanSourceOutside(state,c.region)}${searchField(catQuery,'在本分类中搜索')}<div class="gxt-sub" style="margin-bottom:8px">点名称去站上，点未读数字看新增，右侧查看本地库，长按名称管理，按住上下拖动排序。</div><div id="gxt-search-results"></div>`;
    }else if(view.type==='detail'){
      const e=entryByKey(state,view.key);
      if(!e){view={type:'home'};return render();}
      const st=entryStats(state,e);
      if(!view.siteTab)view.siteTab=st.fresh?'new':'all';
      const archive=loadCollection(),tab=view.siteTab,saved=collectionForKey(archive,view.key);
      onlyNew=tab==='new';
      let listHtml='';
      if(tab==='sites'){
        const site=entrySiteLabel(state,e);
        listHtml=`${scanSourceBar(state,e)}<div class="gxt-sub">这里不抓图。点下面去 ${esc(site)}，图和列表在那个站上看。</div><div class="gxt-btn-row"><button type="button" class="gxt-btn blue" data-action="go-search" data-key="${esc(view.key)}">去 ${esc(site)} 看</button></div>`;
      }else if(tab!=='saved'){
        let groups;
        if(onlyNew)groups=gxt241DetailUnreadGroups(state,view);
        else{
          const raw=(state.keywordItems[view.key]||[]).map(id=>state.items[id]).filter(Boolean);
          const fresh=raw.filter(it=>it.isNew&&!it.seen);
          const kept=keepHighestResolution(raw);
          const seen=new Set(kept.map(it=>it.fullId));
          for(const it of fresh)if(!seen.has(it.fullId)){kept.push(it);seen.add(it.fullId);}
          const items=kept.sort((a,b)=>Number(b.isNew&&!b.seen)-Number(a.isNew&&!a.seen)||byStoredNewest(a,b));
          groups=items.map(it=>({primary:it,primaryId:it.fullId,ids:[it.fullId]}));
        }
        if(e.region==='jp'){
          const mode=jpCutMode(state);
          groups=groups.filter(g=>passJpCut(g.primary?.title,mode,e)||(g.primary?.isNew&&!g.primary?.seen));
        }
        const pageInfo=librarySlice(groups,view.listPage);view.listPage=pageInfo.page;
        const listPager=libraryPagerHtml(pageInfo,'detail-page');
        const stickyPager=pageInfo.pages>1?libraryPagerHtml(pageInfo,'detail-page').replace('gxt-unread-pager','gxt-unread-pager gxt-pager-sticky'):'';
        const listCards=pageInfo.rows.map(g=>unreadListRowHtml(g,state,archive)).join('')||`<div class="gxt-empty">${e.region==='jp'&&isFc2(e)&&jpCutMode(state)==='censored'?'FC2 是无码系列，当前选的是有码':e.region==='jp'&&jpCutMode(state)!=='all'?'当前分类下没有条目':onlyNew?'当前没有未读新种':'还没有入库条目。点底部「扫描」建立底库。'}</div>`;
        const navUrl=watchNavigationUrl(state,e);
        const savedPage=sourcePageUrl(state,e);
        listHtml=`${e.region==='jp'?jpCutSwitchHtml(state):''}${scanInfoHtml(state,e)}
        <div class="gxt-sub" style="margin-bottom:8px"><a href="${esc(navUrl)}" target="_blank" rel="noopener" style="color:#087747;word-break:break-all">打开 ${esc(savedPage||navUrl)} ↗</a></div>
        ${listPager}${listCards}${stickyPager}`;
      }
      const extHtml=showExt?`<div class="gxt-sub">按当前分类匹配；“索引”为网页检索，“待测”为未实测直达链接。</div><div class="gxt-ext-wrap">${extLinks(e,state).map(([name,url])=>`<button class="gxt-ext" data-action="open-url" data-url="${esc(url)}">${esc(name)} ↗</button>`).join('')}</div>`:'';
      topEl.innerHTML=`<div class="gxt-bar" style="margin-top:0"><button class="gxt-back" data-action="back-cat" data-cat="${e.catId}">← 返回</button><div class="gxt-bar-title">${esc(e.name)}</div><span style="font-size:13px;color:#666">${st.total} 部</span></div>`;
      const tabs=`<div class="gxt-btn-row">${[['all','已入库'],['new','未读 '+st.fresh],['saved','收藏 '+saved.length],['sites','各站结果']].map(([value,label])=>`<button class="gxt-btn ${tab===value?'blue':''}" data-action="collection-tab" data-tab="${value}">${label}</button>`).join('')}<button type="button" class="gxt-btn ${listPreviewOn()?'':'blue'}" data-action="toggle-list-preview">${listPreviewOn()?'只看标题':'显示全部'}</button><button type="button" class="gxt-btn ${detailManage?'blue':''}" data-action="toggle-manage">${detailManage?'收起管理':'管理'}</button></div>`;
      const tools=`<div class="gxt-btn-row">
        <button class="gxt-btn blue" data-action="toggle-ext">${showExt?'收起站外搜索 ▴':'其他站 ▾'}</button>
        <button class="gxt-btn green" data-action="mark-seen" data-key="${esc(view.key)}">✓ 标为已看</button>
        <button class="gxt-btn green" data-action="collection-edit" data-key="${esc(view.key)}">＋ 手动入库</button>
        <button class="gxt-btn green" data-action="scan-one" data-key="${esc(view.key)}">单独扫描</button>
        <button class="gxt-btn" data-action="edit-watch" data-key="${esc(view.key)}">编辑关注</button>
        <button class="gxt-btn" data-action="ext-edit" data-key="${esc(view.key)}">编辑站外搜索</button>
        <button class="gxt-btn red" data-action="remove-watch" data-key="${esc(view.key)}">删除关注</button>
        </div>
        ${extHtml}`;
      const manageHtml=detailManage?keywordBar(e)+pageUrlBar(e)+tools:'';
      bodyEl.innerHTML=(tab==='saved'&&e.region==='jp'?jpCutSwitchHtml(state):'')+gxt227BrowseBar(state,e)+tabs+manageHtml+(tab==='saved'?collectionListHtml(state,archive,view.key):listHtml);
    }else if(view.type==='collection'){
      const archive=loadCollection();
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">我的收藏</div><div class="gxt-sub">'+Object.keys(archive.items).length+' 条个人资料</div></div>'+(['unread','unread-record'].includes(view.parent?.type)?'<button class="gxt-back" data-action="record-back">← 返回</button>':`<button class="gxt-back" data-action="${view.parent?.type==='more'?'go-more':'back-home'}">${view.parent?.type==='more'?'← 更多':'← 首页'}</button>`)+'</div>';
      bodyEl.innerHTML=collectionHomeHtml(state,archive);
    }else if(view.type==='collection-cat'){
      const archive=loadCollection(),c=categoryOf(view.catId),groups=collectionGroups(state,archive,view.catId);
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${esc(c?.label||'收藏分类')}</div><button class="gxt-back" data-action="go-collection">← 收藏</button></div>`;
      bodyEl.innerHTML=(c?.region==='jp'?scanSourceOutside(state,'jp'):scanSourceOutside(state,'en'))+groups.map(x=>{
        return `<article class="gxt-unread-list-row gxt-name-row"><div class="gxt-item-title" role="button" tabindex="0" data-action="open-detail" data-key="${esc(x.key)}" data-tab="saved">${esc(x.name)}</div><div class="gxt-item-meta"><span class="gxt-pill">${x.count}</span><button type="button" class="gxt-go-site" data-action="go-search" data-key="${esc(x.key)}">去站上</button></div><div class="gxt-unread-tools"><button type="button" data-action="collection-key" data-key="${esc(x.key)}" data-cat="${esc(view.catId)}">收藏</button></div></article>`;
      }).join('')||'<div class="gxt-empty">此分类暂无收藏</div>';
    }else if(view.type==='collection-key'){
      const watched=entryByKey(state,view.key);
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${esc(collectionName(state,view.key))}</div><button class="gxt-back" data-action="collection-category" data-cat="${esc(view.catId)}">← 返回</button></div>`;
      bodyEl.innerHTML=(watched?.region==='jp'?jpCutSwitchHtml(state):'')+collectionListHtml(state,loadCollection(),view.key);
    }else if(view.type==='recent'){
      const a=loadCollection();
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">最近浏览</div><button class="gxt-back" data-action="${view.parent?.type==='more'?'go-more':'back-home'}">${view.parent?.type==='more'?'← 更多':'← 首页'}</button></div>`;
      const scanRecent=a.recent.filter(x=>x.kind==='scan').map(x=>({...x,title:state.items[x.id]?.title||''}));
      const keptIds=new Set(keepHighestResolution(scanRecent).map(x=>x.id));
      const recentInfo=librarySlice(a.recent.filter(x=>x.kind!=='scan'||keptIds.has(x.id)),view.listPage);view.listPage=recentInfo.page;
      const recentPager=libraryPagerHtml(recentInfo,'recent-page');
      const recentCards=recentInfo.rows.map(x=>{
        const item=x.kind==='saved'?a.items[x.id]:state.items[x.id];
        if(!item)return '';
        if(x.kind==='scan')return unreadListRowHtml({primary:item,primaryId:item.fullId,ids:[item.fullId]},state,a);
        return collectionCardHtml(item,state,x.key);
      }).join('')||'<div class="gxt-empty">暂无浏览记录</div>';
      bodyEl.innerHTML='<div class="gxt-btn-row"><button class="gxt-btn" data-action="recent-clear">清空浏览记录</button></div>'+recentPager+recentCards+(recentInfo.rows.length?recentPager:'');
    }else if(view.type==='record'){
      const a=loadCollection(),x=view.kind==='saved'?a.items[view.id]:state.items[view.id];
      if(!x){view=view.parent||{type:'collection'};return render();}
      topEl.innerHTML='<div class="gxt-headline"><div class="gxt-title">资料详情</div><button class="gxt-back" data-action="record-back">← 返回</button></div>';
      const saved=view.kind==='saved'?x:findCollection(a,x),keys=view.kind==='scan'?recordKeys(state,view.id):[];
      if(view.kind==='scan'&&!keys.includes(view.key))view.key=keys[0]||'';
      const recordCard=view.kind==='saved'?collectionCardHtml(x,state,view.key,true):unreadListRowHtml({primary:x,primaryId:x.fullId,ids:[x.fullId],groupSize:view.groupSize||1},state,a,true);
      const recordEntry=view.key?entryByKey(state,view.key):null;
      bodyEl.innerHTML=(recordEntry?.region==='jp'||x.region==='jp'?jpCutSwitchHtml(state):'')+recordCard+(view.kind==='scan'&&view.key&&saved?`<div class="gxt-btn-row"><button class="gxt-btn" data-action="record-open" data-kind="saved" data-id="${esc(saved.id)}" data-key="${esc(view.key||'')}">查看收藏资料</button></div>`:'')+(saved?`<div class="gxt-section">收藏状态</div><div class="gxt-btn-row">${Object.entries(COLLECTION_STATUS).map(([v,t])=>`<button class="gxt-btn ${saved.status===v?'blue':''}" data-action="record-status" data-id="${esc(saved.id)}" data-status="${v}">${t}</button>`).join('')}</div>`:'');
      // The record card already uses the same centrally configured search buttons.
    }else if(view.type==='reference-settings'){
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${view.scope==='jp'?'日本':'欧美'} · 搜索站点设置</div><button class="gxt-back" data-action="reference-cancel">← 返回</button></div>`;
      bodyEl.innerHTML=referenceSettingsHtml(state,loadCollection(),view);
    }else if(view.type==='collection-link'){
      topEl.innerHTML='<div class="gxt-headline"><div class="gxt-title">批量归类</div><button class="gxt-back" data-action="record-back">← 返回</button></div>';
      bodyEl.innerHTML=`<div class="gxt-link-row"><div class="gxt-sub">为所选 ${collectionSelected.size} 条资料追加关联，不删除原来的分类。</div>${CATS.map(c=>`<div class="gxt-section">${esc(c.label)}</div>`+state.watchlist.filter(e=>e.catId===c.id).map(e=>`<label style="display:block;padding:8px 4px"><input type="checkbox" name="gxt-bulk-key" value="${esc(keyOf(e))}"> ${esc(e.name)}</label>`).join('')).join('')}<button class="gxt-btn blue" data-action="collection-link-save">保存分类</button></div>`;
    }else if(view.type==='collection-edit'){
      const archive=loadCollection(),item=view.id?archive.items[view.id]:null;
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${item?'编辑收藏':'手动入库'}</div><button class="gxt-back" data-action="collection-cancel">← 返回</button></div>`;
      bodyEl.innerHTML=collectionEditHtml(state,item||view.draft,view.key);
    }else if(view.type==='unread-record'){
      const item=state.items[view.id];
      if(!item){view=view.parent||{type:'unread'};return render();}
      topEl.innerHTML='<div class="gxt-headline"><div class="gxt-title">单条资料</div><button class="gxt-back" data-action="record-back">← 返回未读</button></div>';
      const singleEntry=recordKeys(state,view.id).map(k=>entryByKey(state,k)).find(e=>e?.region==='jp');
      bodyEl.innerHTML=(item.region==='jp'||singleEntry?jpCutSwitchHtml(state):'')+unreadListRowHtml({primary:item,groupSize:view.groupSize||1},state,loadCollection(),true);
    }else if(view.type==='unread'){
      const archive=loadCollection();
      const liveGroups=groupedUnreadRecords(state),groups=unreadPage.rows,pager=unreadPagerHtml(unreadPage);
      topEl.innerHTML=`<div class="gxt-headline"><div><div class="gxt-title">本次浏览 · ${unreadPage.total} 条</div><div class="gxt-sub">剩余未读 ${liveGroups.length} 条 · 滚动经过自动已读</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>`;
      bodyEl.innerHTML=`${jpCutSwitchHtml(state)}${stateStorageWarning||stateWriteIssue||gxt226ReadIssue?`<div class="gxt-note">${esc(stateStorageWarning||stateWriteIssue||gxt226ReadIssue)}</div>`:''}${pendingReads.size?`<div class="gxt-note">已读操作 ${pendingReads.size} 条等待保存</div>`:''}<div class="gxt-btn-row"><button class="gxt-btn green" data-action="mark-all-seen">全部标为已读</button></div>${pager}${groups.map(g=>unreadListRowHtml(g,state,archive)).join('')||'<div class="gxt-empty">没有未读新种</div>'}${pager}`;
    }else if(view.type==='scan-picker'){
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">选择扫描区域</div><div class="gxt-sub">当前网页：' + esc(location.hostname) + ' · 选择扫描区域</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>';
      bodyEl.innerHTML=`<div id="gxt-scan-lock-state">${scanLockHtml()}</div>${scanPickerHtml(state)}<div class="gxt-btn-row"><button class="gxt-btn" data-action="go-scans">扫描记录</button></div>`;
    }else if(view.type==='scans'){
      topEl.innerHTML=`<div class="gxt-headline"><div><div class="gxt-title">扫描记录</div><div class="gxt-sub">当前网页：${esc(location.hostname)} · 扫描来源单独设置</div></div><button class="gxt-back" data-action="${view.parent?.type==='more'?'go-more':'back-home'}">${view.parent?.type==='more'?'← 更多':'← 首页'}</button></div>`;
      bodyEl.innerHTML=`<div id="gxt-scan-lock-state">${scanLockHtml()}</div><div class="gxt-status"><span id="gxt-active-scan">${scanning&&activeScope?'正在扫描 '+scopeLabel(activeScope)+' · '+(activeScope==='en'?enScanLabel(state):japanScanLabel(state)):'请选择需要扫描的区域'}</span></div>
        ${['en','jp','fc2'].map(scope=>scanAreaHtml(state,scope)).join('')}
        ${supplementalCheckHtml(state,'en2')}
        ${supplementalCheckHtml(state,'jp2')}
        ${scanQualityReportHtml(state)}
        ${monitorReviewHtml(state)}
        ${jpRepairHtml(state)}
        ${state.lastError?`<div class="gxt-note">最近错误：${esc(state.lastError)}</div>`:''}
        <div class="gxt-section">最近扫描结果（最多 30 次）</div>${scanHistoryHtml(state)}`;
    }else if(view.type==='monitor-review'){
      const ids=pendingReviewIds(state);
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">监控待确认</div><div class="gxt-sub">'+ids.length+' 条未确认</div></div><button class="gxt-back" data-action="go-scans">← 返回</button></div>';
      const archive=loadCollection();
      bodyEl.innerHTML='<div class="gxt-note">点标题展开预览图、详情和搜索。查看不会改变待确认状态。</div>'+(ids.length?'<div class="gxt-btn-row"><button class="gxt-btn green" data-action="monitor-confirm-all">全部确认为新增 '+ids.length+' 条</button></div>':'')+ids.slice(0,100).map(id=>monitorReviewRowHtml(state.items[id],state,archive)).join('')+(ids.length>100?'<div class="gxt-sub">当前显示前 100 条，处理后会显示后续。</div>':ids.length?'':'<div class="gxt-empty">没有待确认条目</div>');
    }else if(view.type==='ext-settings'){
      topEl.innerHTML=`<div class="gxt-headline"><div><div class="gxt-title">搜索站点设置</div><div class="gxt-sub">搜索按钮按地区统一设置；分类专用链接单独管理。</div></div><button class="gxt-back" data-action="${view.parent?.type==='more'?'go-more':'back-home'}">${view.parent?.type==='more'?'← 更多':'← 首页'}</button></div>`;
      bodyEl.innerHTML=`<div class="gxt-btn-row"><button class="gxt-btn green" data-action="reference-settings" data-scope="en">欧美搜索站点</button><button class="gxt-btn green" data-action="reference-settings" data-scope="jp">日本搜索站点</button></div><div class="gxt-sub" style="margin-bottom:10px">这里修改分类通用链接；每个关注仍可在详情页单独设置。</div>${CATS.map(c=>`<button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="ext-cat" data-cat="${esc(c.id)}"><span class="gxt-row-main"><span class="gxt-name">${esc(c.label)}</span><span class="gxt-count">${externalList(state,{catId:c.id,region:c.region,name:''},'global').length} 个网站</span></span><span class="gxt-arrow">›</span></button>`).join('')}`;
    }else if(view.type==='ext-edit'){
      const e=externalContext(state);
      if(!e){view={type:'home'};return render();}
      const list=externalList(state,e,extScope);
      const isInherited=extScope==='entry'&&!has(state.external.entries,view.key);
      topEl.innerHTML=`<div class="gxt-title">编辑站外搜索</div><div class="gxt-bar"><button class="gxt-back" data-action="${view.catId?'go-ext-settings':'open-detail'}" data-key="${esc(view.key||'')}">← 返回</button><div class="gxt-bar-title">${esc(e.name||categoryOf(e.catId)?.label)}</div></div>`;
      bodyEl.innerHTML=`<div class="gxt-btn-row">
        ${view.catId?'':`<button class="gxt-btn ${extScope==='entry'?'blue':''}" data-action="ext-scope" data-scope="entry">仅当前关注</button>`}
        <button class="gxt-btn ${extScope==='global'?'blue':''}" data-action="ext-scope" data-scope="global">本分类通用</button>
        </div><div class="gxt-note">${isInherited?'当前继承本分类链接；编辑后将为此关注单独保存。':'链接修改后保存在本地。'}通用链接用 <b>{keyword}</b> 表示搜索词，也可以输入完整固定网址。<br>“索引”代表按该网站域名进行网页检索，并非直接站内搜索；“待测”代表尚未实测的直达格式。</div>
        <div class="gxt-btn-row"><button class="gxt-btn green" data-action="ext-add">+ 添加网站</button><button class="gxt-btn" data-action="ext-reset">${extScope==='entry'?'恢复分类默认':'恢复原始默认'}</button></div>
        ${list.map((x,i)=>`<div class="gxt-link-row"><div class="gxt-name">${esc(x.name)} <span class="gxt-pill">${esc(x.kind||'自定义')}</span></div><div class="gxt-link-url">${esc(x.template)}</div><div class="gxt-btn-row">
          <button class="gxt-btn" data-action="ext-change" data-index="${i}">修改</button>
          <button class="gxt-btn" data-action="ext-up" data-index="${i}" ${i===0?'disabled':''}>↑</button>
          <button class="gxt-btn" data-action="ext-down" data-index="${i}" ${i===list.length-1?'disabled':''}>↓</button>
          <button class="gxt-btn red" data-action="ext-delete" data-index="${i}">删除</button>
        </div></div>`).join('')||'<div class="gxt-empty">暂无站外搜索网站</div>'}`;
    }else if(view.type==='more'){
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">更多</div><div class="gxt-sub">收藏、记录和设置。首页只用来浏览。</div></div><button class="gxt-close" data-action="close" aria-label="关闭">×</button></div>';
      bodyEl.innerHTML=`<button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="go-collection"><span class="gxt-row-main"><span class="gxt-name">我的收藏</span><span class="gxt-count">看过想留的</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="go-recent"><span class="gxt-row-main"><span class="gxt-name">最近浏览</span><span class="gxt-count">只记打开过的</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="add-watch"><span class="gxt-row-main"><span class="gxt-name">添加关注</span><span class="gxt-count">不放在首页</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="mark-all-seen"><span class="gxt-row-main"><span class="gxt-name">全部标为已读</span><span class="gxt-count">只清未读，不删记录</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="go-scans"><span class="gxt-row-main"><span class="gxt-name">扫描记录</span><span class="gxt-count">失败、续扫、待确认</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="go-ext-settings"><span class="gxt-row-main"><span class="gxt-name">搜索站点设置</span><span class="gxt-count">搜索按钮与分类专用链接</span></span><span class="gxt-arrow">›</span></button>
        <button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="go-backup"><span class="gxt-row-main"><span class="gxt-name">备份与恢复</span><span class="gxt-count">整库，含已读和收藏</span></span><span class="gxt-arrow">›</span></button>`;
    }else if(view.type==='backup'){
      topEl.innerHTML=`<div class="gxt-title">备份 / 设置</div><div class="gxt-sub">整库备份。包含关注、已读、收藏。不参与每天浏览。</div><div class="gxt-bar"><button class="gxt-back" data-action="${view.parent?.type==='more'?'go-more':'back-home'}">${view.parent?.type==='more'?'← 更多':'← 返回首页'}</button><div class="gxt-bar-title">备份与恢复</div></div>`;
      const old=GM_getValue(BEFORE_RESTORE_KEY,null);
      const upgradeEntry=latestUpgradeBackup(),upgrade=upgradeEntry?.snapshot;
      const autos=readAutoBackups(),backupError=GM_getValue(AUTO_BACKUP_ERROR,'');
      bodyEl.innerHTML=`${stateStorageWarning||stateWriteIssue?`<div class="gxt-note">${esc(stateStorageWarning||stateWriteIssue)}</div>`:''}
        <div class="gxt-note">保存备份会在本机生成带日期的 JSON 文件。浏览器可能弹出“下载”提示，确认即可保存到手机，不是从网站下载。恢复时选择已保存的备份文件。</div>
        <div class="gxt-card"><div class="gxt-row-main"><div class="gxt-name">当前关注 ${state.watchlist.length} 项</div><div class="gxt-count">${g.total} 条入库</div></div></div>
        <div class="gxt-btn-row"><button class="gxt-btn blue" data-action="backup-download">保存备份到手机</button><button class="gxt-btn green" data-action="backup-import">从手机恢复</button></div>
        ${old?`<div class="gxt-section">恢复前自动保留的副本</div><div class="gxt-sub">${esc(fmtTime(old.createdAt))}</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="backup-before-restore">恢复上一份数据</button><button class="gxt-btn" data-action="backup-before">保存恢复前备份</button></div>`:''}
        ${upgradeBackupIssue?`<div class="gxt-note">${esc(upgradeBackupIssue)}</div>`:''}
        ${upgrade?.state?`<div class="gxt-section">${esc(upgradeEntry.version)} 升级前快照</div><div class="gxt-link-row"><div class="gxt-sub">${esc(fmtTime(upgrade.createdAt))} · 升级前的数据</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="backup-upgrade-restore">恢复升级前数据</button><button class="gxt-btn" data-action="backup-upgrade-export">保存快照</button></div></div>`:''}
        <div class="gxt-section">自动备份（最近 3 次扫描）</div>
        <div class="gxt-sub">扫描成功后自动保存到油猴内；中途停止也保留已完成部分。清除浏览器或卸载油猴可能同时清除此处副本，建议偶尔保存一份备份到手机。</div>
        ${backupError?`<div class="gxt-note">最近自动备份失败：${esc(backupError)}。现有关注库仍可手动保存。</div>`:''}
        ${autos.map(x=>`<div class="gxt-link-row"><div class="gxt-name">${esc(fmtTime(x.createdAt))}</div><div class="gxt-sub">${esc(x.label||'自动备份')} · ${x.watchCount||0} 项关注 · ${x.total||0} 条入库</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="backup-auto-restore" data-slot="${x.slot}" data-id="${esc(x.id)}">恢复此版本</button><button class="gxt-btn" data-action="backup-auto-export" data-slot="${x.slot}" data-id="${esc(x.id)}">保存到手机</button></div></div>`).join('')||'<div class="gxt-empty">首次成功扫描后会自动生成备份</div>'}
        <div class="gxt-sub">备份包含关注列表、点击次数、底库、已读 / NEW 状态、站外链接、自定义主入口、人工核对记录、失败项、断点和当前个人收藏（含本地封面）。旧版备份没有收藏时，恢复不会清除现有收藏。</div>`;
    }
    if(view.type!=='home'){
      for(const old of topEl.querySelectorAll('.gxt-back'))old.remove();
      const b=document.createElement('button');b.className='gxt-back gxt235-panel-back';b.type='button';b.textContent='← 返回';b.dataset.action='gxt233-back';
      const parent=topEl.querySelector('.gxt-bar,.gxt-headline');if(parent)parent.prepend(b);else topEl.prepend(b);
    }
    if(view.type==='home'||view.type==='cat')refreshSearch(state);
    restoreShownPictures(bodyEl,heldPictures);
    bindDirectPreviews(bodyEl);
    if(view.type==='detail'&&view.siteTab==='sites')void fillSiteFeeds(entryByKey(state,view.key));
    else siteFeedToken++;
    if(['unread','unread-record','detail','collection','collection-key','collection-cat','recent','record','cat','home','monitor-review'].includes(view.type))startUnreadPreviews();else unreadPreviewToken++;
    queueVisibleMagnets();
    renderNav(state,g);gxt231NavMagnetFlags();renderedViewKey=nextViewKey;if(bodyEl){if(forceScrollTop){scrollPositions.set(nextViewKey,0);bodyEl.scrollTop=0;forceScrollTop=false;}else bodyEl.scrollTop=scrollPositions.get(nextViewKey)||0;}paintNavTitles();gxt242AttachNav(state);
    if(view.type==='unread'&&view.unreadVisit)view.unreadVisit.lastTop=bodyEl.scrollTop;
    rememberHomePanel(root.style.display==='flex'&&view.type==='home');
    gxt222UpdateHistory();gxt226SavePanel();gxt226RenderedSignature=gxt226StateSignature(state);
    scheduleMagnetProbes();
  }
  function renderNav(state,g){
    const label='检查更新';
    const other=!!foreignLease(),scanAction=other&&!scanning?'stop-other-scan':'go-scan-picker';
    const moreOn=['more','backup','ext-settings','ext-edit','collection','collection-cat','collection-key','collection-edit','recent'].includes(view.type)||view.parent?.type==='more';
    navEl.innerHTML=`<button class="${view.type==='home'?'active':''}" data-action="back-home"><span class="gxt-nav-icon">⌂</span>首页</button><button class="${['unread','unread-record'].includes(view.type)?'active':''}" data-action="go-unread"><span class="gxt-nav-icon">◉</span>未读 ${g.unread}</button><button class="primary" data-action="${scanAction}" ${scanning||handoffBusy?'disabled':''}><span class="gxt-nav-icon">▣</span>${scanning?'扫描中…':handoffBusy?'正在停止…':other?'停止其他扫描':label}</button>${scanning?'<button data-action="stop-scan"><span class="gxt-nav-icon">■</span>停止</button>':''}<button class="${moreOn?'active':''}" data-action="go-more"><span class="gxt-nav-icon">▤</span>更多</button>`;
  }
  function setProgress(text){
    if(!progressEl)return;
    progressEl.style.display=text?'block':'none';
    progressEl.textContent=text||'';
    if(scanning&&activeScope&&root?.querySelector('#gxt-active-scan')){const state=loadState(),job=state.jobs[activeScope],label=activeScope==='en'?enScanLabel(state):japanScanLabel(state);const live=root.querySelector('#gxt-active-scan');if(live)live.textContent='正在扫描 '+scopeLabel(activeScope)+' · '+label+(job?' · 已完成 '+job.cursor+'/'+job.keys.length:'');const count=root?.querySelector('[data-gxt-scan-count="'+activeScope+'"]');if(count&&job){count.textContent='已完成 '+job.cursor+'/'+job.keys.length;const meter=count.parentElement?.previousElementSibling?.querySelector('span');if(meter&&job.keys.length)meter.style.width=Math.round(job.cursor/job.keys.length*100)+'%';}}
  }

  class RequestError extends Error {
    constructor(message,url,code){super(message);this.name='RequestError';this.url=url;this.code=code;}
  }
  function cancelled(){return new RequestError('已停止请求','','STOP');}
  // Fetch response body within the timeout; each scan request has an abort handle.
  function pageFetchHeaders(hostname){
    const host=String(hostname||'');
    if(/btsow/i.test(host))return {Referer:'https://btsow.garden/'};
    if(/(?:^|\.)imagetwist\.com$/i.test(host))return {Referer:'https://imagetwist.com/'};
    return {};
  }
  async function fetchWithTimeout(url,timeout=15000,scanRequest=false,forceGm=false,signal=null){
    if(signal?.aborted)throw cancelled();
    const u=new URL(url,location.href);
    if(!['https:','http:'].includes(u.protocol))throw new Error('无效请求地址');
    if(scanRequest&&(stopScan||scanning&&(checkRemoteStop()||!ownsLease()))){if(scanning&&!ownsLease())requestStop(true);throw cancelled();}
    if(forceGm||u.origin!==location.origin){
      if(typeof GM_xmlhttpRequest!=='function')throw new RequestError('浏览器不支持跨域请求，请打开目标网站后再试',u.href,'CROSS_ORIGIN');
      return await new Promise((resolve,reject)=>{
        let done=false,req,timer,abort;
        const finish=(err,result)=>{
          if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);
          if(scanRequest&&activeAbort===abort)activeAbort=null;
          err?reject(err):resolve(result);
        };
        abort=()=>{finish(cancelled());try{req?.abort();}catch{}};
        if(scanRequest)activeAbort=abort;signal?.addEventListener('abort',abort,{once:true});
        timer=setTimeout(()=>{finish(new RequestError('请求超时',u.href,'TIMEOUT'));try{req?.abort();}catch{}},timeout);
        try{
          req=GM_xmlhttpRequest({method:'GET',url:u.href,timeout,
            headers:{Accept:['api.knaben.org','bitsearch.eu'].includes(u.hostname)?'application/json':'text/html,application/xhtml+xml',...pageFetchHeaders(u.hostname),...(u.hostname==='r.jina.ai'?{'X-Return-Format':'html'}:{})},
            onload:r=>finish(null,{status:r.status,ok:r.status>=200&&r.status<300,text:r.responseText||'',url:r.finalUrl||u.href,headers:r.responseHeaders||''}),
            onerror:e=>{const reason=String(e?.error||e?.message||'');finish(new RequestError(reason||'跨站请求失败，请检查网络或授权',u.href,/permission|denied|not allowed|whitelist|blacklist|拒绝|权限/i.test(reason)?'PERMISSION':'NETWORK'));},
            ontimeout:()=>finish(new RequestError('请求超时',u.href,'TIMEOUT')),
            onabort:()=>finish(cancelled())
          });
        }catch(e){finish(e);}
      });
    }
    const controller=new AbortController();
    const abort=()=>controller.abort();
    if(scanRequest)activeAbort=abort;signal?.addEventListener('abort',abort,{once:true});
    let timedOut=false;
    const timer=setTimeout(()=>{timedOut=true;controller.abort();},timeout);
    try{
      const res=await fetch(u.href,{credentials:'include',headers:{Accept:'text/html,application/xhtml+xml',...pageFetchHeaders(u.hostname)},signal:controller.signal});
      const content=await res.text();
      return {status:res.status,ok:res.ok,text:content,url:res.url||u.href,headers:res.headers.get('cf-mitigated')||''};
    }catch(e){
      if(timedOut)throw new RequestError('请求超时',u.href,'TIMEOUT');
      if(signal?.aborted||controller.signal.aborted&&scanRequest&&stopScan)throw cancelled();
      throw e;
    }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);if(scanRequest&&activeAbort===abort)activeAbort=null;}
  }
  const backgroundVerifyAt=new Map();
  const VERIFY_RETURN_KEY='gxt-verify-return';
  const VERIFY_DONE_KEY='gxt-verify-done';
  const VERIFY_PERSON_KEY='gxt-verify-person';
  function verifyNeedsPerson(url){
    try{
      const u=new URL(url,location.href);
      if(/1337x\./i.test(u.hostname)||/(^|\.)x1337x\./i.test(u.hostname))return true;
      const saved=GM_getValue(VERIFY_PERSON_KEY,[]);
      return Array.isArray(saved)&&saved.includes(u.origin);
    }catch{return false;}
  }
  function rememberVerifyNeedsPerson(url){
    try{
      const origin=new URL(url,location.href).origin;
      const saved=GM_getValue(VERIFY_PERSON_KEY,[]);
      const list=Array.isArray(saved)?saved.filter(x=>x!==origin):[];
      list.push(origin);
      GM_setValue(VERIFY_PERSON_KEY,list.slice(-30));
    }catch{}
  }
  function pageNeedsHands(){
    const title=document.title||'';
    return /Just a moment|Checking your browser|Attention Required|Age Verification|年龄验证|年齢確認/i.test(title)
      ||!!document.querySelector('#challenge-form,#cf-challenge-running,#challenge-stage,form[action*="/cdn-cgi/challenge"]');
  }
  function finishVerifyReturn(){return false;}
  function watchVerifyReturn(){try{GM_setValue(VERIFY_RETURN_KEY,null);}catch{}}
  function backgroundVerify(){return '';}
  function manualVerification(err){if(err?.code==='VERIFY')toast('站点需要验证，完成后请手动重试');}
  const gxt233VerifyCooldown=new Map();
  async function fetchHtml(url,scanRequest=false,forceGm=false,signal=null){
    let origin='';try{origin=new URL(url,location.href).origin;}catch{}
    if((gxt233VerifyCooldown.get(origin)||0)>Date.now())throw new RequestError('站点需要手动验证后重试',url,'VERIFY');
    const res=await fetchWithTimeout(url,15000,scanRequest,forceGm,signal);
    const doc=new DOMParser().parseFromString(res.text,'text/html');
    const title=doc.title||'';
    const blocked=/cf-mitigated:\s*challenge/i.test(res.headers)||res.headers==='challenge'||/Just a moment|Checking your browser|Attention Required|Age Verification|年龄验证|年齢確認/i.test(title)
      ||!!doc.querySelector('#challenge-form,#cf-challenge-running,#challenge-stage,form[action*="/cdn-cgi/challenge"]');
    if(blocked||res.status===401||res.status===403||res.status===429){if(origin)gxt233VerifyCooldown.set(origin,Date.now()+120000);throw new RequestError('站点需要手动验证、登录或暂时限流',url,'VERIFY');}
    if(!res.ok)throw new RequestError('HTTP '+res.status,res.url||url,'HTTP');
    if(!res.text.trim())throw new RequestError('返回空网页',url,'PARSE');
    return {doc,url:res.url||url,text:res.text||''};
  }
  function parseList(doc,selector,rowParser,site){
    const rows=[...doc.querySelectorAll(selector)];
    const out=[];
    for(const row of rows){
      const item=rowParser(row);
      if(item&&item.title&&item.id)out.push(item);
    }
    // Recognize a genuine empty result, not a login page or an unexpected layout.
    if(!out.length){
      const t=(doc.body?.textContent||'').replace(/\s+/g,' ').trim();
      if(!rows.length&&/no (?:search )?results(?: found)?|no torrents found|nothing found|没有(?:搜索)?结果|沒有(?:搜尋)?結果|沒有找到|未找到|搜索结果为空|搜尋結果為空|該当する.*ありません/i.test(t))return [];
      throw new RequestError(site+' 结果结构无法识别，旧库已保留','','PARSE');
    }
    if(rows.length-out.length>Math.max(2,Math.floor(rows.length/4)))throw new RequestError(site+' 部分结果无法识别，旧库已保留','','PARSE');
    out.unparsedRows=rows.length-out.length;
    return out;
  }
  function parse1337(doc,base){
    return parseList(doc,'table.table-list tbody tr',row=>{
      const a=row.querySelector('td.name a[href*="/torrent/"]')||row.querySelector('a[href*="/torrent/"]');
      if(!a)return null;
      let u;try{u=new URL(a.getAttribute('href'),base);}catch{return null;}
      const id=u.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1];
      if(!id||u.hostname!==new URL(base).hostname||!/^https?:$/.test(u.protocol))return null;
      return {source:'1337x',id,title:(a.textContent||'').trim(),url:u.href,
        seeds:(row.querySelector('td.seeds')?.textContent||'').trim(),size:(row.querySelector('td.size')?.textContent||'').trim(),date:(row.querySelector('td.coll-date')?.textContent||'').trim()};
    },'1337x');
  }
  function avsoxFeedNext(url,page){
    const u=new URL(url,'https://avsox.shop/');
    u.searchParams.set('page',String(page));
    return u.href;
  }
  function avsoxRows(list){
    const out=[],seenId=new Set();let unparsed=0,duplicates=0;
    const source=Array.isArray(list)?list:[];
    for(const movie of source){
      const id=String(movie?.movieId||'').trim();
      if(!/^[a-z0-9]+$/i.test(id)){unparsed++;continue;}
      if(seenId.has(id)){duplicates++;continue;}
      seenId.add(id);
      const code=String(movie.movieFanHao||'').trim();
      const title=avsoxOwnedTitle(movie);
      if(title.length<2){unparsed++;continue;}
      out.push({source:'avsox',id,code,title,url:'https://avsox.shop/cn/movies/'+encodeURIComponent(id),date:avsoxDateText(movie),cover:avsoxCover(movie),size:'',seeds:''});
    }
    out.rawCount=source.length;out.unparsedRows=unparsed;out.duplicateRows=duplicates;
    return out;
  }
  function avsoxPost(url,body,token,extra,timeout=15000,signal=null){
    if(signal?.aborted)return Promise.reject(cancelled());
    return new Promise((resolve,reject)=>{
      if(typeof GM_xmlhttpRequest!=='function'){reject(new RequestError('浏览器不支持跨域请求',url,'CROSS_ORIGIN'));return;}
      let done=false,req;
      const finish=(err,result)=>{if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);try{req&&req.abort();}catch{} err?reject(err):resolve(result);};
      const abort=()=>finish(cancelled());signal?.addEventListener('abort',abort,{once:true});
      const timer=setTimeout(()=>finish(new RequestError('请求超时',url,'TIMEOUT')),timeout);
      try{
        req=GM_xmlhttpRequest({method:'POST',url,data:body,timeout,headers:{'Content-Type':'application/json','Accept':'application/json','X-Requested-With':'XMLHttpRequest','X-CSRF-Token':token||'',...(extra||{})},
          onload:r=>{let data=null;try{data=JSON.parse(r.responseText||'');}catch{}finish(null,{status:r.status,ok:r.status>=200&&r.status<300,data});},
          onerror:()=>finish(new RequestError('AVSOX 搜索失败',url,'NETWORK')),
          ontimeout:()=>finish(new RequestError('请求超时',url,'TIMEOUT'))});
      }catch(e){finish(e);}
    });
  }
  async function loadAvsoxFilter(type,id,page){
    const origin=/avsox\./i.test(location.hostname)?location.origin:'https://avsox.shop';
    let token=document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')||'';
    if(!token){
      const home=await fetchWithTimeout(origin+'/cn/',15000,false);
      token=(String(home.text||'').match(/name="csrf-token" content="([^"]+)"/)||[])[1]||'';
    }
    const posted=await avsoxPost(origin+'/javu/data/api/getFilterMovies',JSON.stringify([type,id,'cn',AVSOX_PAGE_SIZE,Math.max(1,page||1)]),token);
    const payload=posted.data;
    if(!posted.ok||!payload||payload.code!==200||!Array.isArray(payload.data))throw new RequestError('这一页没有列表',origin,'PARSE');
    rememberAvsoxResources(payload.data);
    payload.data.sort((a,b)=>{
      const ka=avsoxTimeKey(a),kb=avsoxTimeKey(b);
      if(ka===kb)return 0;
      if(!ka)return 1;
      if(!kb)return -1;
      return kb.localeCompare(ka);
    });
    return avsoxRows(payload.data);
  }
  async function loadAvsoxPage(keyword,page){
    const word=cleanWatchKeyword(keyword);
    if(!word)return [];
    const home='https://avsox.shop/cn/search/'+encodeURIComponent(word);
    const pageRes=await fetchWithTimeout(home,15000,false);
    if(pageRes.status===401||pageRes.status===403||pageRes.status===429)throw new RequestError('AVSOX 需要验证',home,'VERIFY');
    if(!pageRes.ok)throw new RequestError('HTTP '+(pageRes.status||''),home,'HTTP');
    const token=(String(pageRes.text||'').match(/name="csrf-token" content="([^"]+)"/)||[])[1]||'';
    const posted=await avsoxPost('https://avsox.shop/javu/data/api/search',JSON.stringify([{search:word,lang:'cn'},AVSOX_PAGE_SIZE,Math.max(1,page||1)]),token);
    const payload=posted.data;
    if(!posted.ok||!payload||payload.code!==200||!Array.isArray(payload.data))throw new RequestError('AVSOX 搜索没有返回列表',home,'PARSE');
    rememberAvsoxResources(payload.data);
    payload.data.sort((a,b)=>{
      const ka=avsoxTimeKey(a),kb=avsoxTimeKey(b);
      if(ka===kb)return 0;
      if(!ka)return 1;
      if(!kb)return -1;
      return kb.localeCompare(ka);
    });
    return avsoxRows(payload.data);
  }
  function avsoxCodeOnCard(card){
    const exact=/^(?:[A-Za-z]{1,12}-\d{2,6}|\d{6}[-_]\d{2,4}|FC2[-_ ]?PPV[-_ ]?\d{4,8})$/i;
    for(const el of card.querySelectorAll('.movie-code,.movie-number,.fanhao,span,div')){
      if(el.querySelector('img,button,[data-gxt-avsox-resource]'))continue;
      const text=String(el.textContent||'').replace(/\s+/g,' ').trim();
      if(text.length<4||text.length>24)continue;
      if(exact.test(text))return text;
    }
    const name=String(card.querySelector('.movie-name')?.textContent||'');
    return (name.match(/[A-Za-z]{1,12}-\d{2,6}|\d{6}[-_]\d{2,4}|FC2[-_ ]?PPV[-_ ]?\d{4,8}/i)||[])[0]||'';
  }
  function placeAvsoxResource(card){
    if(!card?.matches?.('a.movie-card'))return;
    const id=(String(card.getAttribute('href')||'').match(/\/movies\/([a-z0-9]+)/i)||[])[1]||'';
    const code=avsoxCodeOnCard(card);
    const href=(id&&avsoxResourceLinks.get(id))||(code?'https://btsow.garden/search/'+encodeURIComponent(code):'');
    if(!href)return;
    let link=card.querySelector(':scope > [data-gxt-avsox-resource], [data-gxt-row-tools] [data-gxt-avsox-resource]');
    if(!link){
      link=document.createElement('button');
      link.type='button';
      link.setAttribute('data-gxt-avsox-resource','1');
      link.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        const next=link.getAttribute('data-href');
        if(next)location.assign(next);
      },true);
    }
    link.textContent='获取资源';
    link.title=code?('获取 '+code+' 的资源'):'获取资源';
    link.setAttribute('data-href',href);
    const poster=card.querySelector('img.poster, img');
    if(poster?.parentElement)poster.insertAdjacentElement('afterend',link);
    else card.appendChild(link);
  }
  async function fetchAvsox(entry,state){
    const keyword=sourceKeyword(entry,'avsox');
    return fetchListed(entry,state,'avsox',async page=>loadAvsoxPage(keyword,page));
  }
  function parseAvsox(doc,base){
    return parseList(doc,'a.movie-box[href*="/movie/"], a[href*="/movie/"]',box=>{
      if(!box||box.tagName!=='A')return null;
      let u;try{u=new URL(box.getAttribute('href'),base);}catch{return null;}
      const id=u.pathname.match(/\/movie\/([a-z0-9]+)\/?$/i)?.[1];
      if(!id||!/(^|\.)avsox\./i.test(u.hostname)||!/^https?:$/.test(u.protocol))return null;
      const title=(box.querySelector('.photo-info')?.textContent||box.getAttribute('title')||box.querySelector('img')?.getAttribute('title')||'').replace(/\s+/g,' ').trim();
      const date=(box.querySelector('date')?.textContent||'').replace(/\s+/g,' ').trim();
      return {source:'avsox',id,title,url:u.href,date,size:'',seeds:''};
    },'AVSOX');
  }
  function parseJavdb(doc,base){
    return parseList(doc,'.movie-list .item',node=>{
      const box=node.querySelector('a.box')||node.querySelector('a:is([href*="/v/"],[data-gxt-href*="/v/"])');
      if(!box)return null;
      let u;try{u=new URL(box.getAttribute('href'),base);}catch{return null;}
      const id=u.pathname.match(/^\/v\/([^/?#]+)\/?$/)?.[1];
      if(!id||!/(^|\.)javdb\.com$/i.test(u.hostname)||!/^https?:$/.test(u.protocol))return null;
      const abs=u.href;
      return {source:'javdb',id,title:(node.querySelector('.video-title')?.textContent||box.getAttribute('title')||box.textContent||'').trim(),url:abs,date:(node.querySelector('.meta')?.textContent||'').trim(),size:'',seeds:''};
    },'JAVDB');
  }
  function parseSukebei(doc,base){
    return parseList(doc,'table.torrent-list tbody tr',row=>{
      const a=gxt231SukebeiTitle(row,base);
      if(!a)return null;
      let u;try{u=new URL(gxt231TitleHref(a),base);}catch{return null;}
      const id=u.pathname.match(/^\/view\/(\d+)\/?$/)?.[1];
      if(!id||u.hostname!==new URL(base).hostname||!/^https?:$/.test(u.protocol))return null;
      return {source:'sukebei',id,title:(a.getAttribute('title')||a.textContent||'').trim(),url:u.href,
        size:(row.querySelector('td:nth-child(4)')?.textContent||'').trim(),date:(row.querySelector('td:nth-child(5)')?.textContent||'').trim(),seeds:(row.querySelector('td:nth-child(6)')?.textContent||'').trim()};
    },'Sukebei');
  }
  // The live site could not be inspected in the development environment.
  // Accept only actual same-site links with an identifiable FC2 record ID.
  // Never treat an unknown layout, blocked page, ad, or blank list as a successful baseline.
  function parseFc2db(doc,base){
    const out=[],ids=new Set();
    const textOf=node=>(node?.textContent||'').replace(/\s+/g,' ').trim();
    const explicitId=t=>String(t||'').match(/\bFC2[\s_-]*(?:PPV[\s_-]*)?(\d{5,12})\b/i)?.[1];
    for(const a of doc.querySelectorAll('a[href]')){
      let u;try{u=new URL(a.getAttribute('href'),base);}catch{continue;}
      if(!/^https?:$/.test(u.protocol)||!/(^|\.)fc2db\.com$/i.test(u.hostname)||u.pathname==='/'||/^\/new\/?$/i.test(u.pathname))continue;
      let path=u.pathname;try{path=decodeURIComponent(path);}catch{}
      if(/^\/(?:search|category|categories|tag|tags|actor|actors|user|users|model|models|maker|makers|seller|sellers|page|pages)(?:\/|$)/i.test(path))continue;
      const card=a.closest('.product__item,.product-item,.movie-item,.video-item,article,.card');
      const heading=card?.querySelector('h3,h4,h5,.product__item__text h5,.title,.video-title');
      const title=textOf(heading)||textOf(a)||a.getAttribute('title')||a.querySelector('img[alt]')?.getAttribute('alt')||'';
      const code=explicitId(path)||explicitId(title)||explicitId(card?textOf(card):'');
      const numberInPath=path.match(/(?:^|[\/_-])(\d{5,12})(?:$|[\/_.-])/g)?.at(-1)?.match(/\d{5,12}/)?.[0];
      const id=code||(card&&numberInPath?numberInPath:null);
      if(!id||!title||ids.has(id)||!numberInPath&& !explicitId(path))continue;
      if(numberInPath&&code&&numberInPath!==code&&!heading)continue;
      ids.add(id);u.hash='';
      out.push({source:'fc2db',id,title:explicitId(title)?title:'FC2-PPV-'+id+' '+title,url:u.href,date:textOf(card?.querySelector('time,.date,.release-date')),size:'',seeds:''});
    }
    if(out.length<2)throw new RequestError('FC2DB 列表结构尚未识别，旧底库已保留',FC2_URL,'PARSE');
    return out;
  }
  // Follow only genuine, same-search pagination links supplied by the page.
  // Never assume an unknown URL format or silently call a different search.
  const MAX_SCAN_PAGES=8, MAX_RECHECK_PAGES=24;
  const SCAN_ANCHOR_LIMIT=240;
  const resultId=r=>r.source+':'+r.id;
  function searchPageIdentity(value,source){
    try{
      const u=new URL(value);if(!/^https?:$/.test(u.protocol))return null;
      let path=decodeURIComponent(u.pathname).replace(/\/+$/,'')||'/',page=Number(u.searchParams.get('page')||u.searchParams.get('p')||1);
      if(source==='1337x'){
        const m=path.match(/^(\/sort-search\/.+\/time\/desc)\/(\d+)$/);if(!m)return null;
        path=m[1];page=Number(m[2]);
      }
      if(source==='avsox'||source==='btsow'){const m=path.match(/^(.*)\/page\/(\d+)$/);if(m){path=m[1];page=Number(m[2]);}}
      if(!Number.isSafeInteger(page)||page<1)return null;
      if(source==='javdb'&&!u.searchParams.has('f'))u.searchParams.set('f','all');
      const params=[...u.searchParams.entries()].filter(([k])=>k!=='page'&&k!=='p').sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));
      return {signature:JSON.stringify([u.hostname.toLowerCase().replace(/^www\./,''),path,params]),page};
    }catch{return null;}
  }
  function sameScanPage(requested,actual,source){
    const a=searchPageIdentity(requested,source),b=searchPageIdentity(actual,source);
    return !!a&&!!b&&a.signature===b.signature&&a.page===b.page;
  }
  function nextScanPage(doc,current,source){
    const a=searchPageIdentity(current,source);if(!a)return '';
    const links=doc.querySelectorAll('a[rel~="next"][href],link[rel~="next"][href],.pagination a[href],.pager a[href],a.pagination-next[href],a.next[href],li.next a[href]');
    for(const link of links){
      let href;try{href=new URL(link.getAttribute('href'),current).href;}catch{continue;}
      const b=searchPageIdentity(href,source);
      if(b&&b.signature===a.signature&&b.page===a.page+1)return href;
    }
    return '';
  }
  function sourceHistory(state,entry,source,queryKey=''){
    const k=keyOf(entry),snapshot=state.jpScanSnapshots?.[k+'::'+source];
    const known=(state.keywordItems[k]||[]).filter(id=>state.items[id]?.source===source);
    const ids=Array.isArray(snapshot?.ids)?snapshot.ids:[...known].sort((a,b)=>(Number(state.items[b]?.addedAt)||0)-(Number(state.items[a]?.addedAt)||0));
    const gapIds=Array.isArray(snapshot?.gapIds)?snapshot.gapIds:[];
    const queryChanged=!!(queryKey&&snapshot?.queryKey&&snapshot.queryKey!==queryKey);
    // Old backups can contain a partial new head in ids and original anchors in gapIds.
    const verifiedTarget=[...new Set(gapIds.length?gapIds:ids)].filter(id=>typeof id==='string').slice(0,SCAN_ANCHOR_LIMIT);
    const target=queryChanged?[]:verifiedTarget;
    return {snapshot,known,ids,target,verifiedTarget,queryChanged};
  }
  function scanQueryKey(entry,source,url=''){
    const ident=url&&searchPageIdentity(url,source);
    if(ident){const [,path,params]=JSON.parse(ident.signature);return JSON.stringify([source,path,params]);}
    return JSON.stringify([source,String(sourceKeyword(entry,source==='1337x'?'1337':source)||'').normalize('NFKC').trim()]);
  }
  function scanPageBudget(state,entry,history){
    const explicit=state.jobs?.[scopeFor(entry)]?.mode==='coverage';
    const attempt=Math.max(0,Number(history.snapshot?.gapAttempts)||0);
    return Math.min(MAX_RECHECK_PAGES,Math.max(explicit?16:MAX_SCAN_PAGES,MAX_SCAN_PAGES*(1+attempt)));
  }
  function newCoverageTracker(state,entry,source,queryKey){
    const history=sourceHistory(state,entry,source,queryKey);
    const target=new Set(history.target),needed=Math.min(2,target.size);
    const first=!hasScanSourceBaseline(state,entry,source);
    const limit=scanPageBudget(state,entry,history),results=new Map();
    let deferred=false;
    let pages=0,headIds=[],overlap=0,joined=false,unparsedRows=0,rawRows=0,duplicateRows=0,filteredRows=0;
    const anchors=history.target,positions=new Map(anchors.map((id,i)=>[id,i]));
    function add(page){
      if(!Array.isArray(page))throw new RequestError('扫描结果不是有效列表','','PARSE');
      pages++;unparsedRows+=Math.max(0,Number(page.unparsedRows)||0);
      filteredRows+=Math.max(0,Number(page.filteredRows)||0);duplicateRows+=Math.max(0,Number(page.duplicateRows)||0);
      rawRows+=Number.isFinite(Number(page.rawCount))?Math.max(page.length,Number(page.rawCount)):page.length+(Number(page.unparsedRows)||0)+(Number(page.filteredRows)||0);
      const before=results.size,valid=page.filter(r=>r?.id&&r?.source===source&&r?.title);
      unparsedRows+=page.length-valid.length;
      const pageIds=[...new Set(valid.map(resultId))];
      if(pages===1)headIds=pageIds;
      for(const r of valid){const id=resultId(r);if(results.has(id))duplicateRows++;else results.set(id,r);}
      const common=[...results.keys()].filter(id=>target.has(id));
      overlap=common.length;
      const stable=common.every((id,i)=>i===0||positions.get(common[i-1])<positions.get(id));
      const tail=pageIds.slice(-Math.max(3,Math.ceil(pageIds.length/3)));
      joined=!!needed&&overlap>=needed&&stable&&tail.some(id=>target.has(id));
      const previousHead=history.snapshot?.partialHeadIds;
      const explicit=['coverage','single','failed'].includes(state.jobs?.[scopeFor(entry)]?.mode);
      const deepAt=Number(history.snapshot?.gapDeepAt||history.snapshot?.checkedAt)||Date.now();
      const sameHead=Array.isArray(previousHead)&&previousHead.length>0&&previousHead.length===pageIds.length&&previousHead.every((id,i)=>id===pageIds[i]);
      // A new prefix is safe to defer only if >=2 contiguous records of the old
      // head reach the current tail, so every newly visible item is collected.
      const overlapStart=Array.isArray(previousHead)?pageIds.indexOf(previousHead[0]):-1;
      const suffix=overlapStart>=0?pageIds.slice(overlapStart):[];
      const extendsHead=suffix.length>=2&&suffix.every((id,i)=>id===previousHead[i])&&overlapStart>0;
      const samePartialHead=pages===1&&!explicit&&!first&&!history.queryChanged&&!joined&&history.snapshot?.gap&&Number(history.snapshot.gapAttempts)>=2&&Date.now()-deepAt<86400000&&!unparsedRows&&(sameHead||extendsHead);
      deferred=!!samePartialHead;
      return {added:results.size-before,empty:page.length===0,reordered:!!needed&&overlap>=needed&&!stable&&tail.some(id=>target.has(id)),deferred:!!samePartialHead,stop:first||history.queryChanged||!needed||joined||samePartialHead};
    }
    function finish(reason=''){
      const gap=(!first&&!history.queryChanged&&needed>0&&!joined)||unparsedRows>0||filteredRows>0&&!results.size;
      const details=[reason,unparsedRows?unparsedRows+' 条未解析':'',filteredRows&&!results.size?'筛选后无匹配结果':''].filter(Boolean);
      if(gap&&!details.length)details.push('未充分接上历史记录');
      const coverage={pages,rows:results.size,rawRows,duplicateRows,filteredRows,unparsedRows,headIds,overlap,gap,
        reason:gap?details.join('；'):'',gapIds:gap?anchors:[],queryKey,queryChanged:history.queryChanged,limit,
        first,joined,deferred,priorIds:anchors};
      return {results:[...results.values()],source,coverage};
    }
    return {add,finish,limit};
  }
  async function fetchScanPages(entry,state,source,initialUrl,parser){
    const tracker=newCoverageTracker(state,entry,source,scanQueryKey(entry,source,initialUrl));
    let requested=initialUrl,reason='',qualityNext='',qualityPages=0;const qualityRows=[];const qualitySeries=source==='1337x'&&entry.catId==='en_series',calibrate=qualitySeries&&!gxt244TargetRecord(entry);
    for(let pageNo=1;requested&&pageNo<=tracker.limit;pageNo++){
      const {doc,url}=await fetchHtml(requested,true);
      if(!sameScanPage(requested,url,source))throw new RequestError('搜索词、排序或页码发生变化，旧库未修改',requested,'SEARCH_REDIRECT');
      const parsed=parser(doc,url);if(source==='1337x'&&!parsed.unparsedRows&&typeof gxt245IndexScanPage==='function')gxt245IndexScanPage(url,parsed,false,nextScanPage(doc,url,source));if(qualitySeries){qualityRows.push(...parsed);if(!parsed.unparsedRows)qualityPages++;qualityNext=nextScanPage(doc,url,source);gxt244RememberTarget(entry,qualityRows,qualityPages,false);}
      const step=tracker.add(parsed);
      if(step.deferred){reason='近期首页衔接正常，历史覆盖缺口保留；可手动补查覆盖不足';break;}
      if(step.stop)break;
      if(step.reordered){reason='历史记录位置发生重排，无法可靠确认覆盖';break;}
      if(pageNo>1&&!step.added){reason='后续页没有不同记录，可能重复返回同一页';break;}
      const next=nextScanPage(doc,url,source);
      if(!next){reason='未充分接上历史记录，未识别到下一页';break;}
      if(pageNo>=tracker.limit){reason='达到本次安全翻页上限 '+tracker.limit+' 页，仍未接上历史';break;}
      setProgress(entry.name+' · 正在补查第 '+(pageNo+1)+' 页');
      await pauseScan(1700+Math.random()*1100);if(stopScan)throw cancelled();
      requested=next;
    }
    const outcome=tracker.finish(reason);
    if(calibrate&&!gxt244TargetRecord(entry)&&!reason){
      const visited=new Set([initialUrl,requested]);while(qualityNext&&qualityPages<10&&!gxt244TargetRecord(entry)&&!visited.has(qualityNext)){
        visited.add(qualityNext);setProgress(entry.name+' · 首次画质核对 '+(qualityPages+1)+'/10');
        await pauseScan(1700+Math.random()*1100);if(stopScan)throw cancelled();
        try{const page=await fetchHtml(qualityNext,true);if(!sameScanPage(qualityNext,page.url,source))break;const rows=parser(page.doc,page.url);const ids=new Set(qualityRows.map(resultId));if(!rows.length||rows.unparsedRows||!rows.some(row=>!ids.has(resultId(row))))break;qualityRows.push(...rows);qualityPages++;qualityNext=nextScanPage(page.doc,page.url,source);gxt244RememberTarget(entry,qualityRows,qualityPages,false);if(typeof gxt245IndexScanPage==='function')gxt245IndexScanPage(page.url,rows,true,qualityNext);}catch(e){if(stopScan)throw e;break;}
      }
      gxt244RememberTarget(entry,qualityRows,qualityPages,qualityPages>=10);
    }
    return outcome;
  }
  async function fetch1337(entry,state){return fetchScanPages(entry,state,'1337x',mainSearchUrl(entry),parse1337);}
  async function fetchEn(entry,state){
    const choice=enScanChoice(state);
    if(choice==='bt4g')return fetchBt4g(entry,state);
    if(choice==='btsow')return fetchBtsow(entry,state);
    return fetch1337(entry,state);
  }
  async function fetchJavdb(entry,state){return fetchScanPages(entry,state,'javdb',mainSearchUrl(entry),parseJavdb);}
  function fetchPost(url,body,timeout=15000){
    return new Promise((resolve,reject)=>{
      if(typeof GM_xmlhttpRequest!=='function'){reject(new RequestError('浏览器不支持跨域请求',url,'CROSS_ORIGIN'));return;}
      let done=false,req;
      const finish=(err,result)=>{if(done)return;done=true;clearTimeout(timer);try{req&&req.abort();}catch{} err?reject(err):resolve(result);};
      const timer=setTimeout(()=>finish(new RequestError('请求超时',url,'TIMEOUT')),timeout);
      try{
        req=GM_xmlhttpRequest({method:'POST',url,data:body,timeout,headers:{'Content-Type':'application/json','Accept':'application/json',...(/btsow\./i.test(url)?{Origin:'https://btsow.garden',Referer:'https://btsow.garden/'}:{})},
          onload:r=>{let data=null;try{data=JSON.parse(r.responseText||'');}catch{}finish(null,{status:r.status,ok:r.status>=200&&r.status<300,data});},
          onerror:()=>finish(new RequestError('BTSOW 请求失败',url,'NETWORK')),
          ontimeout:()=>finish(new RequestError('请求超时',url,'TIMEOUT'))});
      }catch(e){finish(e);}
    });
  }
  async function loadBtsowPage(keyword,page){
    const url=btsowPageUrl(keyword,page);
    const {doc}=await fetchHtml(url,true);
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href*="magnet:?"]')){
      const magnet=validMagnetUri(a.getAttribute('href'));
      if(!magnet)continue;
      const hash=scanExactHash({url:magnet});
      if(!hash||seen.has(hash))continue;
      const card=a.closest('div.card,article,li,tr')||a.parentElement;
      const titleEl=card?.querySelector('h5 a,h4 a,h3 a,.card-title a,.title')||a;
      let title=String(titleEl.textContent||'').replace(/\s+/g,' ').trim();
      if(!title||/^magnet:?$/i.test(title)){
        try{title=decodeURIComponent((magnet.match(/[?&]dn=([^&]+)/i)||[])[1]||'');}catch{title='';}
        title=title.replace(/\+/g,' ').replace(/\s+/g,' ').trim();
      }
      if(title.length<2)continue;
      seen.add(hash.toLowerCase());
      const date=String(card?.querySelector('time,.date,.text-muted')?.textContent||'').replace(/\s+/g,' ').trim();
      out.push({source:'btsow',id:hash.toLowerCase(),title,url:magnet,date,size:'',seeds:''});
    }
    if(!out.length&&page===1)throw new RequestError('BTSOW 结果无法识别',url,'PARSE');
    return out;
  }
  function keepSeries(rows,entry,keyword){
    return entry?.catId==='jp_series'?filterSeriesPage(rows,seriesNeedles(entry,keyword)):rows;
  }
  async function fetchListed(entry,state,source,loadPage){
    const tracker=newCoverageTracker(state,entry,source,scanQueryKey(entry,source));
    let reason='';
    for(let page=1;page<=tracker.limit;page++){
      const rows=await loadPage(page),step=tracker.add(rows);
      if(step.deferred){reason='近期首页衔接正常，历史覆盖缺口保留；可手动补查覆盖不足';break;}
      if(step.stop)break;
      if(step.reordered){reason='历史记录位置发生重排，无法可靠确认覆盖';break;}
      if(source==='bt4g'){reason='该来源只返回一批列表，无法继续翻页核对';break;}
      if(step.empty&&!Number(rows.filteredRows)){reason='未接上历史结果，后续列表为空';break;}
      if(page>1&&!step.added&&!Number(rows.filteredRows)){reason='后续页没有不同记录';break;}
      if(page>=tracker.limit){reason='达到本次安全翻页上限 '+tracker.limit+' 页，仍未接上历史';break;}
      setProgress(entry.name+' · 正在补查第 '+(page+1)+' 页');
      await pauseScan(1700+Math.random()*1100);if(stopScan)throw cancelled();
    }
    return tracker.finish(reason);
  }
  async function fetchBt4g(entry,state){
    const keyword=sourceKeyword(entry,'bt4g');
    const url='https://bt4gprx.com/search?q='+encodeURIComponent(keyword)+'&orderby=time&page=rss';
    return fetchListed(entry,state,'bt4g',async page=>{
      if(page>1)return [];
      const res=await fetchWithTimeout(url,15000,true);
      if(!res.ok||!String(res.text||'').trim())throw new RequestError('HTTP '+(res.status||''),url,'HTTP');
      return keepSeries(parseBt4gRss(res.text),entry,keyword);
    });
  }
  async function fetchBtsow(entry,state){
    const keyword=sourceKeyword(entry,'btsow');
    return fetchListed(entry,state,'btsow',async page=>keepSeries(await loadBtsowPage(keyword,page),entry,keyword));
  }
  async function fetchJapan(entry,state){
    const choice=japanScanChoice(state);
    if(choice==='bt4g')return fetchBt4g(entry,state);
    if(choice==='btsow')return fetchBtsow(entry,state);
    const keyword=sourceKeyword(entry,choice);
    const url=choice==='sukebei'&&entry?.catId==='jp_series'?sukebeiSearchUrl(keyword):japanScanUrl(state,entry);
    if(!url)throw new RequestError('扫描地址无效','','PARSE');
    const kind=choice==='javdb'?'javdb':choice==='sukebei'?'sukebei':listEntryKind(url);
    if(kind==='javdb')return fetchScanPages(entry,state,'javdb',url,parseJavdb);
    if(kind==='avsox'||choice==='avsox')return fetchAvsox(entry,state);
    if(kind==='1337')return fetchScanPages(entry,state,'1337x',url,parse1337);
    if(kind==='sukebei')return fetchScanPages(entry,state,'sukebei',url,parseSukebei);
    throw new RequestError('这个地址不能作为扫描源',url,'PARSE');
  }
  async function fetchSukebeiFC2(entry,state){return fetchScanPages(entry,state,'sukebei',FC2_BACKUP_URL,parseSukebei);}
  async function fetchFc2db(entry,state){return fetchScanPages(entry,state,'fc2db',FC2_URL,parseFc2db);}
  async function fetchFc2Preferred(entry,state){
    if(isSukebeiSite())return {...await fetchSukebeiFC2(entry,state),fallbackReason:''};
    try{return {...await fetchFc2db(entry,state),fallbackReason:''};}
    catch(primary){
      if(stopScan||primary.code==='STOP')throw primary;
      setProgress('FC2DB 未成功，正在尝试备用 Sukebei…');
      try{return {...await fetchSukebeiFC2(entry,state),fallbackReason:primary.message||String(primary)};}
      catch(backup){
        if(stopScan||backup.code==='STOP')throw backup;
        const err=new RequestError('FC2DB：'+(primary.message||String(primary))+'；Sukebei：'+(backup.message||String(backup)),primary.url||FC2_URL,primary.code==='VERIFY'||backup.code==='VERIFY'?'VERIFY':'FC2_BOTH');
        err.backupUrl=backup.url||FC2_BACKUP_URL;throw err;
      }
    }
  }
  function fc2SourceKey(key,source){return key+'::'+source;}
  function hasScanSourceBaseline(state,entry,source){
    if(!source)return false;
    const key=keyOf(entry),sourceKey=fc2SourceKey(key,source);
    // Never infer a new source's baseline from a different source's success.
    if(state.fc2SourceBaselines?.[sourceKey]||state.jpScanSnapshots?.[sourceKey])return true;
    if(!state.baselineKeys?.[key])return false;
    const sources=new Set((state.keywordItems[key]||[]).map(id=>state.items[id]?.source).filter(Boolean));
    const previous=state.scanInfo?.[key]?.source;if(previous)sources.add(previous);
    if(!sources.size){const prefix=key+'::';for(const k of Object.keys(state.jpScanSnapshots||{}))if(k.startsWith(prefix))sources.add(k.slice(prefix.length));for(const k of Object.keys(state.fc2SourceBaselines||{}))if(k.startsWith(prefix)&&state.fc2SourceBaselines[k])sources.add(k.slice(prefix.length));}
    if(sources.size)return sources.has(source);
    // Old single-source backups can lack source metadata. Preserve only the
    // original single-source baseline; multiple-source entries stay isolated.
    return !isFc2(entry)&&source===(entry.region==='en'?'1337x':'javdb');
  }

  // JP search results may be reshuffled to include old releases. ID novelty
  // alone is not evidence of a new publication. Work with calendar days in the
  // same timezone used by the interface, and keep the previous page per source.
  function calendarDay(value){
    const m=String(value||'').match(/(?:^|\D)((?:19|20)\d{2})[-./年](\d{1,2})[-./月](\d{1,2})(?!\d)/);
    if(!m)return '';
    const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]),utc=new Date(Date.UTC(y,mo-1,d));
    if(utc.getUTCFullYear()!==y||utc.getUTCMonth()!==mo-1||utc.getUTCDate()!==d)return '';
    return [String(y),String(mo).padStart(2,'0'),String(d).padStart(2,'0')].join('-');
  }
  let monitorDayFormatter=null;
  function scanDay(timestamp){
    if(!Number.isFinite(Number(timestamp))||Number(timestamp)<=0)return '';
    try{
      const formatter=monitorDayFormatter||(monitorDayFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}));
      const parts=formatter.formatToParts(new Date(Number(timestamp)));
      const values=Object.fromEntries(parts.map(p=>[p.type,p.value]));
      return values.year+'-'+values.month+'-'+values.day;
    }catch{return '';}
  }
  function monitorDay(value){
    const raw=String(value||'').trim().replace(/^\d{1,2}:\d{2}\s*(?:am|pm)?\s+/i,'');
    const plain=calendarDay(raw);if(plain)return plain;
    // Accept complete English month/day/year dates, never infer a year for a partial date.
    const m=raw.match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?[,]?\s+['’]?(\d{2}|\d{4})(?:\s|$)/i);
    if(!m)return '';
    const month=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(m[1].slice(0,3).toLowerCase())+1;
    return month?calendarDay((m[3].length===2?'20'+m[3]:m[3])+'-'+month+'-'+m[2]):'';
  }
  // Date, identity and the previous actual page are independent evidence.
  // Uncertain discoveries remain visible for review, never silently become NEW.
  function scanFreshGuard(state,entry,results,first,now,sourceHint='',coverage={}){
    const k=keyOf(entry),source=results[0]?.source||sourceHint||(entry.region==='en'?'1337x':!isFc2(entry)?'javdb':'');
    const snapKey=k+'::'+source,history=sourceHistory(state,entry,source,coverage.queryKey),snapshot=history.snapshot;
    const previousIds=Array.isArray(coverage.priorIds)?coverage.priorIds:history.target;
    const strict=entry.region==='jp'&&isFc2(entry);
    const info=state.scanInfo[k],priorSameSource=info?.source===source||(!info?.source&&source===(entry.region==='en'?'1337x':'javdb'));
    // Zero explicitly means a previous incomplete initial baseline.
    const lastCheck=snapshot?Number(snapshot.at)||0:priorSameSource?Number(info?.lastSuccess)||0:0;
    const previousDay=scanDay(lastCheck),today=scanDay(now),oldIds=new Set(previousIds);
    const anchor=results.findIndex(r=>oldIds.has(resultId(r)));
    const common=results.filter(r=>oldIds.has(resultId(r))).map(resultId);
    const positions=new Map(previousIds.map((id,i)=>[id,i]));
    const stableOrder=common.every((id,i)=>i===0||positions.get(common[i-1])<positions.get(id));
    const dates=results.map(r=>monitorDay(r.date)).filter(Boolean);
    const sorted=dates.every((day,i)=>i===0||dates[i-1]>=day);
    const headProof=!!snapshot&&!coverage.gap&&sorted&&stableOrder&&oldIds.size>0&&common.length>=Math.min(2,oldIds.size)&&anchor>=0;
    const decide=(r,i)=>{
      const day=monitorDay(r.date),beforeAnchor=headProof&&i<anchor;
      const decision=(kind,reason)=>({kind,reason,day,from:lastCheck});
      if(day>today&&entry.region==='jp'&&source!=='sukebei')return decision('future','尚未到预计发行日期');
      if(first)return decision('baseline','首次静默建立底库');
      if(day>today)return decision('review','日期晚于今天');
      if(coverage.queryChanged||history.queryChanged)return decision('review','搜索条件改变，不能直接沿用旧扫描位置');
      if(!previousDay)return decision('review','缺少完整的上次成功扫描时间');
      if(coverage.gap)return decision('review','本次历史覆盖或解析不完整，保留待补查');
      if(day&&day<previousDay)return decision(!headProof||beforeAnchor?'review':'old',!headProof?'较旧日期且历史位置未确认':beforeAnchor?'较旧日期但在历史结果之前':'已接上历史且早于扫描日期');
      if(strict){
        if(!day)return decision('review','发布日期缺失或无法确认');
        if(!beforeAnchor)return decision('review','缺少可靠的历史位置，无法确认是否新增');
      }
      if(day&&day>previousDay)return decision(sorted?'new':'review',sorted?'日期晚于上次扫描':'页面日期顺序异常');
      if(day&&day===previousDay)return decision(beforeAnchor?'new':'review',beforeAnchor?'同日且位于已知结果之前':'同日但缺少可靠历史位置');
      if(!day&&beforeAnchor&&(source==='1337x'||source==='fc2db'))return decision('new','最新排序页位于已知结果之前');
      return decision('review',day?'日期无法确认':'日期缺失或格式无法确认');
    };
    return {decide,snapKey,source,snapshot,lastCheck,strict,history};
  }
  function normalizedMonitorTitle(record){
    return String(record?.title||'').normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
  }
  function readMatchFingerprint(record){
    // Equality of both a complete date and a normalised title is only
    // evidence of a possible duplicate, not proof that two records are identical.
    const title=normalizedMonitorTitle(record);
    const day=monitorDay(record?.date);
    return title&&day?JSON.stringify([title,day]):'';
  }
  function mergeResults(state,entry,results,isFirstBaseline,sourceHint='',coverage={}){
    const k=keyOf(entry),ids=new Set(state.keywordItems[k]||[]),now=Date.now();
    results=[...new Map(results.map(r=>[resultId(r),r])).values()];
    const guard=scanFreshGuard(state,entry,results,isFirstBaseline,now,sourceHint,coverage);
    const priorUnreadKeys=new Set(groupedUnreadRecords(state).map(g=>g.key)),freshIds=[];
    // Only compare against previously read records belonging to this watch item.
    const priorItems=[...ids].map(id=>state.items[id]).filter(Boolean);
    const readFingerprints=new Set(priorItems.filter(it=>it.seen===true).map(readMatchFingerprint).filter(Boolean));
    // Cross-source title equality is a reason to withhold a notification,
    // never a reason to merge, remove, or change the read state of either record.
    const otherSourceTitles=new Set(guard.strict?priorItems.filter(it=>it.source!==guard.source).map(normalizedMonitorTitle).filter(Boolean):[]);
    const exactKnown=new Map(),qualityKnown=new Map();
    for(const it of priorItems){const m=unreadVersionMeta(it),old=qualityKnown.get(m.key);if(m.key&&(m.resolution||it.source==='1337x')&&!it.monitorReview&&(!old||old.res<m.resolution))qualityKnown.set(m.key,{it,res:m.resolution});}
    for(const it of priorItems){if(it.monitorReview)continue;const hash=scanExactHash(it);if(hash&&!exactKnown.has(hash))exactKnown.set(hash,it);}
    let fresh=0,held=0,review=0,old=0,future=0,duplicate=0,baseline=0,exactEarlier=0;
    for(let i=0;i<results.length;i++){
      const r=results[i],fullId=resultId(r),existing=state.items[fullId];
      let d=guard.decide(r,i);
      if(d.kind==='new'&&clearlyOldDatedRecord({...r,region:entry.region},now))d={...d,kind:'review',reason:'标题日期较旧但本次列表显示新增，需要核对'};
      const possibleReadDuplicate=readFingerprints.has(readMatchFingerprint(r));
      const possibleSourceDuplicate=guard.strict&&otherSourceTitles.has(normalizedMonitorTitle(r));
      const duplicateReason=possibleReadDuplicate?'与本关注项已读记录的标题和日期相同，可能重复':possibleSourceDuplicate?'与本关注项另一来源的已存标题相同，可能重复':'';
      const exact=scanExactHash(r),sameFile=exact&&exactKnown.get(exact),meta=computeUnreadVersionMeta({...r,region:entry.region},true),known=qualityKnown.get(meta.key),globalBest=r.source==='1337x'?gxt245Best(r):null,globalOwner=globalBest?.cacheKey?gxt247CacheOwner(globalBest.cacheKey):'',globalEarlier=globalBest&&globalBest.res>=meta.resolution&&(globalOwner&&globalOwner!==String(r.id)||globalBest.native&&globalBest.native.id!==String(r.id))?{it:{fullId:'1337x:'+(globalOwner&&globalOwner!==String(r.id)?globalOwner:globalBest.native.id)},res:globalBest.res}:null,previousQuality=known&&(!globalEarlier||known.res>=globalEarlier.res)?known:globalEarlier,coveredQuality=previousQuality&&(meta.resolution||r.source==='1337x')&&previousQuality.res>=meta.resolution?previousQuality.it:null;
      if(!existing&&sameFile&&(d.kind==='review'||d.kind==='new'))d={...d,kind:'duplicate',reason:'已存在完全相同文件标识'};
      if(!existing&&coveredQuality&&!sameFile&&['review','new'].includes(d.kind))d={...d,kind:'qualityduplicate',reason:'已有同一作品的相同或更高画质'};
      if(!existing&&entry.region==='en'&&!isFirstBaseline&&previousQuality&&meta.resolution>previousQuality.res&&d.kind!=='future'&&!sameFile)d={...d,kind:'new',reason:'同一作品画质升级'};
      if(!existing&&d.kind==='new'&&duplicateReason&&!(previousQuality&&meta.resolution>previousQuality.res))d={...d,kind:'review',reason:duplicateReason};
      const remember=(it,decision)=>{const prior=it.monitorReview;it.monitorReview={kind:decision.kind,reason:decision.reason,releaseDay:decision.day,foundAt:prior?.foundAt||now,from:prior?.from||decision.from};};
      if(!existing){
        const it={...r,fullId,catId:entry.catId,region:entry.region,keyword:entry.name,isNew:d.kind==='new',seen:false,addedAt:now-i,magnet:''};
        if(d.kind==='new'){if(previousQuality&&meta.resolution>previousQuality.res){it.variantUpgradeFrom=previousQuality.it.fullId;it.variantUpgradeResolution=meta.resolution;}fresh++;freshIds.push(fullId);}
        else if(d.kind==='review'){review++;held++;remember(it,d);}
        else if(d.kind==='future'){future++;held++;remember(it,d);}
        else if(d.kind==='old'){old++;held++;}
        else if(d.kind==='qualityduplicate'){it.variantCoveredBy=coveredQuality.fullId;it.variantCoverageKind='quality';held++;duplicate++;}
        else if(d.kind==='duplicate'){it.variantCoveredBy=sameFile.fullId;it.variantCoverageKind='exact';exactEarlier++;held++;}
        else {baseline++;it.monitorBaseline=true;}
        state.items[fullId]=it;
      }else{
        // Scanned metadata must never overwrite a user's local read decision.
        const it={...existing,...r,fullId,seen:existing.seen,isNew:existing.seen===true?false:existing.isNew};
        const pending=existing.monitorReview;
        const promote=clearField=>{
          if(duplicateReason||(guard.strict&&d.kind!=='new')){
            it.isNew=false;delete it.monitorBaseline;
            remember(it,{...d,kind:'review',reason:duplicateReason||d.reason||'缺少可靠新增证据'});review++;held++;
          }else{it.isNew=true;delete it[clearField];fresh++;freshIds.push(fullId);}
        };
        // Future records were already cached. Promote only when actually observed
        // again at or after their recorded release day, not merely when the clock changes.
        const priorDate=monitorDay(existing.date),oldCheckDay=scanDay(guard.lastCheck);
        const legacyFuture=!pending&&entry.region==='jp'&&r.source!=='sukebei'&&ids.has(fullId)&&oldCheckDay&&priorDate>oldCheckDay&&priorDate===d.day&&priorDate<=scanDay(now);
        if(!it.seen&&!it.isNew&&!isFirstBaseline&&(legacyFuture||pending?.kind==='future'&&d.kind!=='future'&&d.day&&d.day>=pending.releaseDay&&d.day<=scanDay(now))){
          promote('monitorReview');
        }else if(!it.seen&&!it.isNew&&pending?.kind==='future'&&!isFirstBaseline){
          if(d.kind==='future'){remember(it,d);future++;}
          else {remember(it,{...d,kind:'review',reason:'原预计发行日期已变化，需要确认'});review++;held++;}
        }else if(!it.seen&&!it.isNew&&pending?.kind==='review'&&d.kind==='new'&&!coverage.gap&&!duplicateReason){
          // Promote a held record only after a complete subsequent scan confirms it.
          promote('monitorReview');
        }else if(!it.seen&&!it.isNew&&existing.monitorBaseline&&d.kind==='new'&&!ids.has(fullId)&&Number(existing.addedAt)>guard.lastCheck&&guard.lastCheck){
          promote('monitorBaseline');
        }else duplicate++;
        state.items[fullId]=it;
      }
      ids.add(fullId);
    }
    state.keywordItems[k]=[...ids];state.counts[k]=ids.size;
    if(guard.source){
      state.jpScanSnapshots||={};
      const headIds=[...new Set(Array.isArray(coverage.headIds)?coverage.headIds:results.map(resultId))].slice(0,SCAN_ANCHOR_LIMIT);
      const oldAnchor=[...new Set(guard.history.verifiedTarget)].slice(0,SCAN_ANCHOR_LIMIT);
      const prior=guard.snapshot;
      const gap=!!coverage.gap;
      const checkpointIds=gap?(oldAnchor.length?oldAnchor:headIds):headIds;
      state.jpScanSnapshots[guard.snapKey]={at:gap?guard.lastCheck:now,checkedAt:now,
        ids:checkpointIds,gapIds:gap?oldAnchor:[],partialHeadIds:gap?headIds:[],
        gap,gapAttempts:gap?(coverage.deferred?Number(prior?.gapAttempts)||2:Math.min(3,(Number(prior?.gapAttempts)||0)+1)):0,
        gapDeepAt:gap?(coverage.deferred?Number(prior?.gapDeepAt||prior?.checkedAt)||now:now):0,
        queryKey:gap&&guard.history.queryChanged?prior?.queryKey||'':coverage.queryKey||prior?.queryKey||''};
    }
    const reconciled=reconcileUnreadVersions(state,freshIds);
    if(sourceHint==='1337x'||entry.region==='en')for(const row of results)if(row.source==='1337x')gxt245RecordNative(row);
    const groupedFresh=groupedUnreadRecords(state,freshIds).filter(g=>!priorUnreadKeys.has(g.key)).length;
    return {fresh:groupedFresh,freshRecords:fresh-reconciled.covered,held:held+reconciled.covered,review,old,future,
      duplicate,covered:reconciled.covered+exactEarlier,exactCovered:reconciled.exact+exactEarlier,qualityCovered:reconciled.quality,baseline};
  }
  function pendingReviewIds(state){
    return listedIds(state).filter(id=>state.items[id]?.monitorReview?.kind==='review'&&!state.items[id].seen&&!state.items[id].isNew)
      .sort((a,b)=>(state.items[b].monitorReview.foundAt||0)-(state.items[a].monitorReview.foundAt||0));
  }
  function scanQualityReportHtml(state){
    const overview=scanOverview(state),last=state.scanHistory[0];
    const incomplete=state.watchlist.filter(e=>entryCoverageGap(state,e));
    return `<div class="gxt-link-row"><div class="gxt-name">扫描质量报告</div>
      <div class="gxt-scan-totals"><div><b>${overview.coverage}</b>待补查</div><div><b>${overview.failed}</b>失败</div><div><b>${overview.review}</b>待确认</div></div>
      ${last?`<div class="gxt-sub">最近一次：${esc(scopeLabel(last.scope))} · ${esc(fmtTime(last.endedAt))}</div><div class="gxt-sub">完整 ${Number(last.ok)||0} · 本次新增 ${Number(last.newItems)||0} · 检查 ${Number(last.checkedRows)||0} 条 · ${Number(last.pages)||0} 页</div>`:''}
      ${incomplete.length?`<div class="gxt-history-failure">${esc(incomplete.map(e=>e.name).join('、'))}</div>`:''}
      <div class="gxt-sub">完整表示首次底库已建立或当前列表已接上历史记录，并非网站全部内容的保证。异常与待确认保留，不覆盖上次完整扫描时间。</div></div>`;
  }
  function monitorReviewHtml(state){
    const ids=pendingReviewIds(state);
    return '<div class="gxt-link-row"><div class="gxt-name">监控待确认</div><div class="gxt-sub">'+ids.length+' 条 · 有疑问的结果不计入 NEW，保留供核对</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="go-monitor-review">查看待确认</button></div></div>';
  }
  function applyMonitorReview(it,isNew){
    it.isNew=isNew;it.seen=!isNew;if(isNew)it.monitorUserConfirmed=true;delete it.monitorReview;delete it.monitorBaseline;
  }
  function confirmAllMonitorReview(){
    if(scanning||foreignLease())return toast('请等待扫描完成');
    const count=pendingReviewIds(loadState()).length;
    if(!count)return toast('没有待确认条目');
    if(!confirm('将当前全部 '+count+' 条待确认记录转为未读新增？不会删除记录。'))return;
    if(scanning||foreignLease())return toast('请等待扫描完成');
    const state=loadState(),ids=pendingReviewIds(state);
    if(ids.length!==count)return toast('待确认数量已变化，请重新操作');
    requireWritable();
    for(const id of ids)applyMonitorReview(state.items[id],true);
    saveState(state);render();toast('已确认 '+ids.length+' 条新增');
  }
  function resolveMonitorReview(id,isNew){
    if(scanning||foreignLease())return toast('请等待扫描完成');
    const state=loadState(),it=state.items[id];if(!it||it.monitorReview?.kind!=='review'||it.seen||it.isNew||!listedIds(state).includes(id))return;
    applyMonitorReview(it,isNew);saveState(state);render();
  }
  // Repair only unread flags on older dated JAVDB records added between the
  // two most recent recorded Japan scan runs. Never remove database records.
  function jpRepairCandidates(state){
    const runs=state.scanHistory.filter(x=>x.scope==='jp'&&Number(x.endedAt)>0&&Number(x.ok)>0)
      .sort((a,b)=>b.endedAt-a.endedAt);
    const latest=runs[0],previous=latest&&runs.find(x=>x.endedAt<latest.endedAt-1000);
    if(!latest||!previous)return {ids:[],cutoff:'',reason:'需要至少两次日本扫描记录'};
    const cutoff=scanDay(previous.endedAt),from=Math.max(previous.endedAt,Number(latest.startedAt)||0),to=latest.endedAt;
    const ids=listedIds(state).filter(id=>{
      const it=state.items[id],added=Number(it?.addedAt),day=calendarDay(it?.date);
      return it?.source==='javdb'&&it.region==='jp'&&it.isNew&&!it.seen&&
        added>from&&added<=to&&!!day&&day<cutoff;
    });
    return {ids,cutoff,from,to};
  }
  function repairJapaneseNew(){
    if(scanning||gettingMagnet.size)return toast('请先停止扫描并等待请求结束');
    requireWritable();
    const state=loadState(),repair=jpRepairCandidates(state);
    if(!repair.ids.length)return alert(repair.reason||'没有发现符合条件的上次日本扫描旧片误报。原记录未改变。');
    if(!confirm('检测到 '+repair.ids.length+' 条最近一次日本扫描加入的未读作品，发行日期早于 '+repair.cutoff+'（上一次日本扫描日期）。\n\n仅取消这些作品的 NEW 标记；不删除作品、不改已读状态，也不改其他区域。\n可以在本页面撤销。确定修正？'))return;
    const entries=repair.ids.map(id=>({id,addedAt:state.items[id].addedAt}));
    GM_setValue(JP_NEW_REPAIR_KEY,{createdAt:Date.now(),entries});
    for(const {id} of entries)state.items[id].isNew=false;
    saveState(state);render();toast('已取消 '+entries.length+' 条疑似旧片误报');
  }
  function undoJapaneseNewRepair(){
    if(scanning||gettingMagnet.size)return toast('请先停止扫描并等待请求结束');
    requireWritable();
    const undo=GM_getValue(JP_NEW_REPAIR_KEY,null);
    if(!Array.isArray(undo?.entries)||!undo.entries.length)return toast('没有可撤销的修正');
    const state=loadState();
    let n=0;
    for(const {id,addedAt} of undo.entries){
      const it=state.items[id];
      if(it&&it.addedAt===addedAt&&!it.seen&&!it.isNew){it.isNew=true;n++;}
    }
    saveState(state);GM_setValue(JP_NEW_REPAIR_KEY,null);render();toast('已恢复 '+n+' 条 NEW 标记');
  }
  function jpRepairHtml(state){
    const repair=jpRepairCandidates(state),undo=GM_getValue(JP_NEW_REPAIR_KEY,null);
    return '<div class="gxt-link-row"><div class="gxt-name">日本旧片误报修正</div><div class="gxt-sub">'+(repair.ids.length?'可修正 '+repair.ids.length+' 条最近扫描旧片 NEW':'仅检查最近两次日本扫描，保留全部作品')+'</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="repair-jp-new">检查并修正</button>'+(Array.isArray(undo?.entries)&&undo.entries.length?'<button class="gxt-btn" data-action="undo-jp-new">撤销上次修正</button>':'')+'</div></div>';
  }
  function pauseScan(ms){
    return new Promise(resolve=>{
      const timer=setTimeout(()=>{waitCancel=null;resolve();},ms);
      waitCancel=()=>{clearTimeout(timer);waitCancel=null;resolve();};
    });
  }
  function finishFailureDecision(choice){
    if(!failureDecision)return;
    const resolve=failureDecision;failureDecision=null;
    if(pauseEl){pauseEl.style.display='none';pauseEl.innerHTML='';}
    resolve(choice);
  }
  function askScanFailure(e,err){
    ensureUI();
    // The open-page button is a real click, not a background popup.
    const url=err.url||mainSearchUrl(e);
    const person=err.code==='VERIFY'&&verifyNeedsPerson(url);
    if(err.code==='VERIFY'&&!person)backgroundVerify(url);
    root.style.display='flex';
    pauseEl.style.display='flex';
    pauseEl.innerHTML=`<div class="gxt-pause-card">
      <div class="gxt-pause-title">扫描已暂停</div>
      <div class="gxt-pause-detail">${esc(e.name)}\n${esc(err.message||String(err))}\n${err.code==='VERIFY'?(person?'这个站要你看一眼验证。过完会自动回到这里。':'验证在后台进行，本站继续看。'):'请打开网页确认，完成后返回这里重试本项。'}</div>
      <div class="gxt-btn-row">
        <button class="gxt-btn blue" data-action="failure-open" data-url="${esc(url)}" ${err.code==='VERIFY'&&!person?'data-background="1"':''}>${err.code==='VERIFY'?(person?'去验证':'后台再开验证页'):'打开验证页'}</button>
        ${e.region==='jp'&&isFc2(e)?`<button class="gxt-btn" data-action="failure-open" data-url="${esc(err.backupUrl||FC2_BACKUP_URL)}">打开备用站</button>`:''}
        <button class="gxt-btn green" data-action="failure-retry">重试本项</button>
        <button class="gxt-btn" data-action="failure-skip">跳过本项</button>
        <button class="gxt-btn red" data-action="failure-stop">停止并保留进度</button>
      </div></div>`;
    setProgress('等待处理失败项：'+e.name);
    return new Promise(resolve=>{failureDecision=resolve;});
  }
  function requestStop(remote=false){
    if(!scanning)return;
    if(remote)remoteStop=true;
    if(stopScan)return;
    stopScan=true;
    if(activeAbort)activeAbort();
    if(waitCancel)waitCancel();
    if(failureDecision)finishFailureDecision('stop');
    if(!remote)toast('正在停止扫描，断点将保留…');
  }
  function newJob(scope,keys,mode){
    return {scope,keys:[...new Set(keys)],cursor:0,mode,createdAt:Date.now(),ok:0,failed:0,skipped:0,failedNames:[]};
  }
  function ensureJob(scope,mode,key){
    const state=loadState();
    const previous=state.jobs[scope];
    if(mode==='resume')return pendingCount(previous)?previous:null;
    const keys=mode==='single'?[key]:mode==='failed'?failureKeys(state,scope):mode==='coverage'?coverageKeys(state,scope):scopeEntries(state,scope).map(keyOf);
    if(!keys.length){toast(mode==='failed'?'当前区域没有失败项':'当前没有可扫描的关注项');return null;}
    if(pendingCount(previous)&&!confirm('该区域还有未完成扫描。开始新的扫描会替换旧扫描计划（已保存的结果不会丢失），确定？'))return null;
    state.jobs[scope]=newJob(scope,keys,mode);
    saveState(state);
    return state.jobs[scope];
  }
  async function scanRequested(mode='all',key=null,requestedScope=null){
    if(scanning){toast('正在扫描，请先停止');return;}
    if(handoffBusy){toast('正在停止其他扫描，请稍候');return;}
    if(foreignLease()){refreshLeaseView();toast('请点击“停止其他标签页扫描”');return;}
    requireWritable();
    const state=loadState();
    let scope=requestedScope||scopeHere();
    if(mode==='single'){
      const e=entryByKey(state,key);
      if(!e)return toast('关注项不存在');
      scope=scopeFor(e);
    }
    if(!['en','jp','fc2'].includes(scope)){alert('请先到目标站点再扫描');return;}
    if(mode==='all'&&pendingCount(state.jobs[scope]))mode='resume';
    if(!acquireLease()){refreshLeaseView();toast('扫描锁已被占用，请点击停止其他扫描');return;}
    // Short handover stabilization for actual scanning, including competing clicks.
    // Stay on Sukebei, JavDB or FC2. Do not send a Japan resume to another site.
    if(canContinueHere(scope)){
      await handoffDelay(200);
      if(!ownsLease()){releaseLease();refreshLeaseView();toast('扫描锁已变化，请再试');return;}
    }
    if(checkRemoteStop()){releaseLease();refreshLeaseView();return;}
    let job;
    try{
      job=ensureJob(scope,mode,key);
      if(!job){releaseLease();return;}
    }catch(e){releaseLease();throw e;}
    if(!canContinueHere(scope)){
      // The region selection is the explicit user action that authorizes this
      // one-time navigation and continuation on the supported target site.
      releaseLease();
      const url=makeScanLaunch(scope,job);
      openUrl(url);
      toast('已打开对应扫描站。到那个站之后会自动接着扫');
      return;
    }
    await runScan(scope);
  }
  async function scanCurrentSite(){return scanRequested('all');}
  async function runScan(scope){
    scanning=true;stopScan=false;remoteStop=false;activeScope=scope;
    let runtimeError='',successfulThisRun=0;
    const backupId=TAB_ID+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
    const backupLabel=scopeLabel(scope)+'扫描自动备份';
    let lastJob=loadState().jobs[scope];
    try{
      render();
      while(!stopScan){
        if(checkRemoteStop())break;
        if(!ownsLease()){requestStop(true);break;}
        const before=loadState(),job=before.jobs[scope];
        if(!pendingCount(job)){lastJob=job||lastJob;break;}
        lastJob=job;
        const k=job.keys[job.cursor],e=entryByKey(before,k);
        if(!e||!scopeEntries(before,scope).some(x=>keyOf(x)===k)){
          job.cursor++;job.skipped=(job.skipped||0)+1;saveState(before);lastJob=job;continue;
        }
        setProgress(`正在扫描 ${scopeLabel(scope)} ${job.cursor+1}/${job.keys.length}\n${e.name}\n${e.region==='jp'&&isFc2(e)?'按来源检查新增 / 首次静默建库':before.baselineKeys[k]?'检查新增':'首次：静默建底库（不标 NEW）'}`);
        let results,source='',fallbackReason='',coverage={};
        const fc2=e.region==='jp'&&isFc2(e);
        try{
          const fetched=e.region==='en'?await fetchEn(e,before):await fetchJapan(e,before);
          ({results,source,coverage,fallbackReason=''}=fetched);
        }catch(err){
          if(stopScan||err.code==='STOP'||checkRemoteStop())break;
          if(!ownsLease()){requestStop(true);break;}
          const current=loadState();
          current.scanInfo[k]={...current.scanInfo[k],status:'failed',lastAttempt:Date.now(),error:err.message||String(err)};
          current.lastError=e.name+': '+(err.message||String(err));
          saveState(current);
          console.warn('[gxt]',e.name,err);
          const decision=await askScanFailure(e,err);
          if(decision==='stop'||stopScan||checkRemoteStop())break;
          if(decision==='retry')continue;
          if(!ownsLease()){requestStop(true);break;}
          const after=loadState(),j=after.jobs[scope];
          if(!j||j.keys[j.cursor]!==k)throw new Error('扫描任务已变化');
          j.cursor++;j.failed=(j.failed||0)+1;j.failedNames=[...(Array.isArray(j.failedNames)?j.failedNames:[]),e.name];
          saveState(after);lastJob=j;
          if(pendingCount(j))await pauseScan(1700);
          continue;
        }
        if(stopScan||checkRemoteStop())break;
        if(!ownsLease()){requestStop(true);break;}
        const current=loadState(),j=current.jobs[scope],entry=entryByKey(current,k);
        if(!j||j.keys[j.cursor]!==k)throw new Error('扫描任务已变化');
        if(entry){
          const first=!hasScanSourceBaseline(current,entry,source);
          const merged=mergeResults(current,entry,results,first,source,coverage);
          j.newItems=(j.newItems||0)+merged.fresh;j.heldOld=(j.heldOld||0)+merged.held;
          j.reviewItems=(j.reviewItems||0)+merged.review;j.oldItems=(j.oldItems||0)+merged.old;j.futureItems=(j.futureItems||0)+merged.future;
          j.checkedRows=(j.checkedRows||0)+(Number(coverage.rows)||0);j.pages=(j.pages||0)+(Number(coverage.pages)||0);
          j.rawRows=(j.rawRows||0)+(Number(coverage.rawRows)||Number(coverage.rows)||0);
          j.unparsedRows=(j.unparsedRows||0)+(Number(coverage.unparsedRows)||0);j.filteredRows=(j.filteredRows||0)+(Number(coverage.filteredRows)||0);
          j.duplicateRows=(j.duplicateRows||0)+(Number(coverage.duplicateRows)||0);j.alreadyKnown=(j.alreadyKnown||0)+merged.duplicate;
          j.coveredVariants=(j.coveredVariants||0)+merged.covered;j.baselineRows=(j.baselineRows||0)+merged.baseline;
          if(coverage.gap)j.coverageWarnings=[...new Set([...(j.coverageWarnings||[]),entry.name])];
          if(fc2)current.fc2SourceBaselines[fc2SourceKey(k,source)]=true;
          const now=Date.now();
          current.baselineKeys[k]=true;
          if(!coverage.gap){current.updatedAt=now;if(entry.region==='en')current.enUpdatedAt=now;else current.jpUpdatedAt=now;}
          const completeAt=Number(current.jpScanSnapshots[k+'::'+source]?.at)||0;
          current.scanInfo[k]={status:coverage.gap?'partial':'ok',lastAttempt:now,lastSuccess:completeAt,error:'',source,...(fc2?{fallbackReason}:{}),coverage:{pages:coverage.pages,rows:coverage.rows,rawRows:coverage.rawRows,unparsedRows:coverage.unparsedRows,filteredRows:coverage.filteredRows,duplicateRows:coverage.duplicateRows,overlap:coverage.overlap,gap:coverage.gap,reason:coverage.reason,limit:coverage.limit,queryChanged:coverage.queryChanged},diagnostics:merged};
          current.lastError='';
          if(coverage.gap)j.partial=(j.partial||0)+1;else j.ok=(j.ok||0)+1;
          if(fc2&&fallbackReason)j.fc2Fallback=(j.fc2Fallback||0)+1;
        }else j.skipped=(j.skipped||0)+1;
        // Commit the result and advanced cursor in the same local write.
        j.cursor++;saveState(current);lastJob=j;
        if(entry){
          successfulThisRun++;
          // Early checkpoint plus periodic checkpoints protects long batches without
          // filling all three retained slots with one scan operation.
          if(successfulThisRun===1||successfulThisRun%10===0)safeAutoBackup(current,backupId,backupLabel);
        }
        if(pendingCount(j)&&!stopScan)await pauseScan(1700+Math.random()*1100);
      }
    }catch(err){
      runtimeError=err.message||String(err);
      console.error('[gxt] scan',err);
    }finally{
      const stoppedElsewhere=remoteStop||!ownsLease();
      const stopped=stopScan||stoppedElsewhere;
      scanning=false;stopScan=false;remoteStop=false;activeScope=null;activeAbort=null;waitCancel=null;
      finishFailureDecision('stop');setProgress('');
      try{
        if(ownsLease()){
          const state=loadState();lastJob=state.jobs[scope]||lastJob;
          const remaining=pendingCount(lastJob);
          if(lastJob&&!remaining)delete state.jobs[scope];
          state.scanHistory.unshift({scope,startedAt:lastJob?.createdAt||0,endedAt:Date.now(),newItems:lastJob?.newItems||0,heldOld:lastJob?.heldOld||0,reviewItems:lastJob?.reviewItems||0,oldItems:lastJob?.oldItems||0,futureItems:lastJob?.futureItems||0,checkedRows:lastJob?.checkedRows||0,pages:lastJob?.pages||0,coverageWarnings:lastJob?.coverageWarnings||[],status:runtimeError?'异常暂停':stopped?'已停止':remaining?'暂停':lastJob?.partial?'扫描结束 · 有待补查':'扫描完成',fc2Fallback:lastJob?.fc2Fallback||0,ok:lastJob?.ok||0,partial:lastJob?.partial||0,rawRows:lastJob?.rawRows||0,unparsedRows:lastJob?.unparsedRows||0,filteredRows:lastJob?.filteredRows||0,duplicateRows:lastJob?.duplicateRows||0,alreadyKnown:lastJob?.alreadyKnown||0,coveredVariants:lastJob?.coveredVariants||0,baselineRows:lastJob?.baselineRows||0,failed:lastJob?.failed||0,skipped:lastJob?.skipped||0,pending:remaining,failedNames:Array.isArray(lastJob?.failedNames)?lastJob.failedNames:[],pendingFailure:remaining&&state.scanInfo[lastJob.keys[lastJob.cursor]]?.status==='failed'?(entryByKey(state,lastJob.keys[lastJob.cursor])?.name||''): '',error:runtimeError||state.lastError||''});
          state.scanHistory=state.scanHistory.slice(0,30);
          saveState(state);
          if(successfulThisRun>0)safeAutoBackup(state,backupId,backupLabel);
        }
      }catch(err){runtimeError=runtimeError||err.message;}
      finally{releaseLease();}
      flushPendingReads();
      const pending=pendingCount(lastJob);
      const summary=`扫描${runtimeError?'异常暂停':stopped?'已停止':pending?'已暂停':'完成'}：完整 ${lastJob?.ok||0}，待补查 ${lastJob?.partial||0}，失败 ${lastJob?.failed||0}，实际 NEW ${lastJob?.newItems||0}${lastJob?.reviewItems?'，待确认 '+lastJob.reviewItems:''}${lastJob?.oldItems?'，旧片 '+lastJob.oldItems:''}${lastJob?.futureItems?'，尚未发行 '+lastJob.futureItems:''}${lastJob?.coverageWarnings?.length?'\n可能漏报（覆盖不足）：'+lastJob.coverageWarnings.join('、'):''}${lastJob?.skipped?'，跳过 '+lastJob.skipped:''}${lastJob?.fc2Fallback?'，FC2备用 '+lastJob.fc2Fallback:''}${pending?'，未完成 '+pending+'，下次可继续扫描':''}${Array.isArray(lastJob?.failedNames)&&lastJob.failedNames.length?'\n失败项：'+lastJob.failedNames.join('、'):''}${runtimeError?'\n'+runtimeError:''}`;
      try{render();}catch(err){console.warn('[gxt] render',err);}
      if(!stoppedElsewhere){if(root&&root.style.display==='flex')toast(summary);else alert(summary);}else if(root&&root.style.display==='flex')toast('扫描已在其他标签页停止，已保存进度保留');
    }
  }

  async function fetchMagnetById(fullId,temporaryItem=null,mode='copy',force=false){
    let state=loadState(),it=state.items[fullId]||temporaryItem;
    if(!it)return;
    const availability=downloadAvailability(it);
    if(availability==='future')return toast('尚未发行，请等待正式发行');
    if(availability==='info')return toast('FC2DB 仅记录发布信息，请打开详情查看');
    if(availability==='available'){
      const link=validMagnetUri(it.magnet);
      if(mode!=='prepare')await copyText(link,'已复制磁力链接');
      return link;
    }
    if(availability==='missing'&&!force){
      if(temporaryItem)temporaryItem.magnetMissingAt=missingMagnetAt(it);
      toast('暂时没有可读取磁力，可打开详情或重新检查');return '';
    }
    if(gettingMagnet.has(fullId))return toast('正在处理，请稍等');
    gettingMagnet.add(fullId);
    try{
      toast('正在抓取磁力…');
      const u=new URL(it.url);
      // Only the same service's mirror may replace the detail page origin.
      if(it.source==='1337x'&&isEnSite()&&/^\/torrent\//.test(u.pathname)){
        const valid=/^(?:[^.]+\.)?x?1337x\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname);
        if(!valid)throw new Error('详情页地址与来源不符');
        u.host=location.host;u.protocol=location.protocol;
      }else if(it.source==='javdb'){
        if(!/(^|\.)javdb\.com$/i.test(u.hostname)||!/^\/v\//.test(u.pathname))throw new Error('详情页地址与来源不符');
        if(isJpSite()){u.host=location.host;u.protocol=location.protocol;}
      }else if(it.source==='sukebei'){
        if(u.hostname!=='sukebei.nyaa.si'||!/^\/view\//.test(u.pathname))throw new Error('详情页地址与来源不符');
      }else if(it.source==='avsox'){
        if(!/(^|\.)avsox\./i.test(u.hostname))throw new Error('详情页地址与来源不符');
      }else throw new Error('未知条目来源');
      const {doc}=await fetchHtml(u.href);
      const magnet=it.source==='avsox'?await avsoxResourceMagnet(u.href,doc):(magnetsIn(doc)||'');
      state=loadState();
      if(!magnet){
        const at=Date.now();
        const note=siteMagnetNote(doc);
        if(temporaryItem)temporaryItem.magnetMissingAt=at;
        if(state.items[fullId]){
          state.items[fullId].magnetMissingAt=at;
          saveState(state);if(view.type!=='backup')render();
        }
        toast(note||'暂无可读取磁力，可打开详情查看');return '';
      }
      if(temporaryItem){temporaryItem.magnet=magnet;delete temporaryItem.magnetMissingAt;}
      if(state.items[fullId]){
        state.items[fullId].magnet=magnet;delete state.items[fullId].magnetMissingAt;saveState(state);
        if(view.type!=='backup')render();
      }else if(!temporaryItem)throw new Error('该条目已不存在');
      if(mode!=='prepare')await copyText(magnet,'已复制磁力链接');
      return validMagnetUri(magnet);
    }catch(e){if(e.code==='VERIFY')manualVerification(e);else alert('抓取失败：'+e.message);}
    finally{gettingMagnet.delete(fullId);}
  }
  function gxt226BulkSeen(state,ids){
    const changed=new Set(),at=Date.now(),seq=Math.max(readSeq,readPendingDisk().seq);
    for(const id of new Set(ids)){
      const it=state.items[id];if(!it||it.monitorReview)continue;
      // Baseline-only flags don't affect unread counts, but queued explicit undo does.
      if(it.isNew||it.seen!==true&&it.nativeReadUndo||pendingReads.has(id))changed.add(id);
      it.seen=true;it.isNew=false;gxt226StampRead(it,at,seq);
      delete it.nativeReadUndo;delete it.nativeReadBatch;delete it.nativeReadGroup;
    }
    saveState(state);gxt226RecordReadLedger(state,changed);
    // Pending old undo/read events are now superseded; flush verifies before dropping.
    try{flushPendingReads();}catch{}
  }
  function markSeenByKey(key){
    const state=loadState();gxt226BulkSeen(state,state.keywordItems[key]||[]);render();
  }
  function markAllSeen(){
    const prior=loadState(),ids=Object.keys(prior.items).filter(id=>!prior.items[id].monitorReview);
    if(globalStats(prior).unread&&!confirm('将当前所有未读标为已读？待确认记录不受影响。'))return;
    stateTurn=null;const state=loadState();gxt226BulkSeen(state,ids);render();toast('已全部标为已读（保存已确认）');
  }
  async function addWatch(){
    try{
      const name=await askFrosted({title:'添加关注',placeholder:'女优名或系列名',ok:'下一步'});
      if(name===null||!String(name).trim())return;
      const catNum=await askFrosted({title:'选分类，点其中一个',choices:CATS.map((c,i)=>({id:String(i+1),label:c.label}))});
      const c=CATS[Number(catNum)-1];
      if(!c)return toast('没选分类，没加上');
      const state=loadState(),clean=String(name).replace(/\s+/g,' ').trim();
      if(state.watchlist.some(e=>e.catId===c.id&&sameWatchName(e.name,clean)))return toast('这个分类里已经有了');
      state.watchlist.push({catId:c.id,region:c.region,name:clean});
      saveState(state);
      catQuery='';catPage=0;
      view={type:'cat',catId:c.id};
      toast('已添加：'+clean);
      render();
    }catch(err){alert('添加失败：'+(err?.message||'未知错误'));}
  }
  function removeWatch(key){
    if(scanning)return toast('请先停止扫描，再删除关注');
    const state=loadState(),e=entryByKey(state,key);
    if(!e||!confirm(`删除关注：${e.name}？\n入库记录还在，只是不再扫描这条。`))return;
    // Preserve historical data; re-adding the same watch can reuse its baseline.
    state.watchlist=state.watchlist.filter(x=>keyOf(x)!==key);
    saveState(state);view={type:'home'};render();
  }
  function pageUrlBar(entry){
    const state=loadState();
    const source=entrySourceId(state,entry);
    const label=entry?.region==='jp'?japanScanLabel(state):enScanLabel(state);
    const own=validNavigationEntry(entry?.sourcePageUrls?.[source])||'';
    const note=own?`只这个站。其他站各存各的，没有就用搜索。留空再保存，这个站回到搜索`:`这个站还没存页面。存了只在 ${esc(label)} 生效，其他站不受影响`;
    return `<div class="gxt-keyword-box"><div class="gxt-sub">只改当前站的页面 · ${esc(label)}</div><div class="gxt-keyword-row"><input id="gxt-watch-page" type="url" inputmode="url" autocomplete="off" placeholder="粘贴 ${esc(label)} 上还在更新的页面" value="${esc(own)}"><button type="button" class="gxt-btn green" data-action="save-page-url" data-key="${esc(keyOf(entry))}">只存这个站</button></div><div class="gxt-sub">${note}</div></div>`;
  }
  function saveWatchPage(key){
    const typed=String(document.getElementById('gxt-watch-page')?.value||'').trim();
    const url=typed?validNavigationEntry(typed):'';
    if(typed&&!url)return alert('请粘贴完整的 http 或 https 地址。留空再保存，这个站就恢复成搜索。');
    requireWritable();
    const state=loadState();
    const entry=entryByKey(state,key);
    if(!entry)return toast('这条关注没有了');
    const source=entrySourceId(state,entry);
    if(url&&(bareListHome(url)||!watchPageMatchesSource(url,source,state)))return alert('请填写当前站的具体列表页面，而不是首页或其他网站。');
    const pages=isRecord(entry.sourcePageUrls)?{...entry.sourcePageUrls}:{};
    if(url)pages[source]=url;else delete pages[source];
    if(Object.keys(pages).length)entry.sourcePageUrls=pages;else delete entry.sourcePageUrls;
    saveState(state);
    rememberKeywordChange();
    toast(url?`已存到 ${entry?.region==='jp'?japanScanLabel(state):enScanLabel(state)}`:'这个站已恢复成搜索');
  }
  function keywordBar(entry){
    const current=watchKeyword(entry);
    const custom=cleanWatchKeyword(entry?.keyword);
    const extra=Object.keys(cleanSourceKeywords(entry?.sourceKeywords,current)).length;
    return `<div class="gxt-keyword-box"><div class="gxt-sub">名称 · 标题认这个名字，不是下面的关键字</div><div class="gxt-keyword-row"><input id="gxt-watch-name" type="text" maxlength="80" autocomplete="off" enterkeyhint="done" aria-label="名称" value="${esc(entry?.name||'')}"><button type="button" class="gxt-btn green" data-action="save-name" data-key="${esc(keyOf(entry))}">改名称</button></div><div class="gxt-sub">人名或系列名错了，改这里再点改名称。关键字只管搜索。</div></div><div class="gxt-keyword-box"><div class="gxt-sub">默认关键字 · 没单独改过的站都用这个</div><div class="gxt-keyword-row"><input id="gxt-watch-keyword" type="text" maxlength="80" autocomplete="off" enterkeyhint="done" aria-label="默认关键字" value="${esc(current)}"><button type="button" class="gxt-btn green" data-action="save-keyword" data-key="${esc(keyOf(entry))}">保存默认</button></div><div class="gxt-sub">${custom?'已保存为默认词。单独改过的站不受影响':'框里是自动词，改完点保存。留空再保存就恢复自动'}${extra?`。已有 ${extra} 个站单独改过`:''}</div></div>`;
  }
  function sourceKeywordBar(state,entry){
    const source=entrySourceId(state,entry);
    const label=entry?.region==='jp'?japanScanLabel(state):enScanLabel(state);
    const own=cleanWatchKeyword(entry?.sourceKeywords?.[source]);
    const shown=own||watchKeyword(entry);
    const restore=own?`<div class="gxt-btn-row"><button type="button" class="gxt-btn" data-action="clear-source-keyword" data-key="${esc(keyOf(entry))}" data-source="${esc(source)}">这个站恢复默认</button></div>`:'';
    return `<div class="gxt-keyword-box"><div class="gxt-sub">只改当前站的关键字 · ${esc(label)}</div><div class="gxt-keyword-row"><input id="gxt-source-keyword" type="text" maxlength="80" autocomplete="off" enterkeyhint="done" aria-label="${esc(label)}关键字" value="${esc(shown)}"><button type="button" class="gxt-btn green" data-action="save-source-keyword" data-key="${esc(keyOf(entry))}" data-source="${esc(source)}">只改这个站</button></div><div class="gxt-sub">${own?'这个站单独用这个词，其他站不变':'这个站现在用默认词。搜不到就改这里，只影响这个站'}</div>${restore}</div>`;
  }
  function rememberKeywordChange(){
    try{siteFeedCache.clear();}catch{}
    if(view.type==='detail')view.feedPage=0;
    render();
  }
  function saveWatchKeyword(key){
    const typed=cleanWatchKeyword(document.getElementById('gxt-watch-keyword')?.value);
    requireWritable();
    const state=loadState();
    const entry=entryByKey(state,key);
    if(!entry)return toast('这条关注没有了');
    const auto=automaticKeyword({...entry,keyword:''});
    if(!typed||typed===auto)delete entry.keyword;
    else entry.keyword=typed;
    const words=cleanSourceKeywords(entry.sourceKeywords,watchKeyword(entry));
    if(Object.keys(words).length)entry.sourceKeywords=words;else delete entry.sourceKeywords;
    saveState(state);
    rememberKeywordChange();
    toast(entry.keyword?'默认关键字已保存，没单独改的站都用它':'已恢复自动关键字');
  }
  function saveSourceKeyword(key,source){
    if(!['sukebei','javdb','avsox','btsow','bt4g','custom','1337'].includes(source))return;
    const typed=cleanWatchKeyword(document.getElementById('gxt-source-keyword')?.value);
    requireWritable();
    const state=loadState();
    const entry=entryByKey(state,key);
    if(!entry)return toast('这条关注没有了');
    const words=cleanSourceKeywords(entry.sourceKeywords,watchKeyword(entry));
    const base=watchKeyword(entry);
    if(!typed||typed===base)delete words[source];
    else words[source]=typed;
    if(Object.keys(words).length)entry.sourceKeywords=words;else delete entry.sourceKeywords;
    saveState(state);
    const label=entry.region==='jp'?japanScanLabel(state):enScanLabel(state);
    rememberKeywordChange();
    toast(words[source]?label+' 已单独改成这个词，其他站不变':label+' 继续用默认词');
  }
  function clearSourceKeyword(key,source){
    requireWritable();
    const state=loadState();
    const entry=entryByKey(state,key);
    if(!entry)return toast('这条关注没有了');
    const words=cleanSourceKeywords(entry.sourceKeywords,watchKeyword(entry));
    delete words[source];
    if(Object.keys(words).length)entry.sourceKeywords=words;else delete entry.sourceKeywords;
    saveState(state);
    const label=entry.region==='jp'?japanScanLabel(state):enScanLabel(state);
    rememberKeywordChange();
    toast(label+' 已恢复默认词');
  }
  function saveWatchName(key){
    const typed=cleanWatchKeyword(document.getElementById('gxt-watch-name')?.value);
    if(!typed)return toast('名称不能空');
    return editWatch(key,typed);
  }
  async function editWatch(key,directName){
    if(scanning)return toast('请先停止扫描，再编辑关注');
    requireWritable();
    let state=loadState(),e=entryByKey(state,key);
    if(!e)return;
    let value;
    if(directName!=null){
      value=cleanWatchKeyword(directName);
      if(!value)return toast('名称不能空');
    }else{
      const asked=await askFrosted({title:'修改关注名称',value:e.name,ok:'下一步'});
      if(asked===null||!cleanWatchKeyword(asked))return;
      value=cleanWatchKeyword(asked);
    }
    let c=CATS.find(x=>x.id===e.catId);
    if(directName==null){
      const currentCat=CATS.findIndex(x=>x.id===e.catId)+1;
      const cat=await askFrosted({title:'选择分类',choices:CATS.map((item,i)=>({id:String(i+1),label:(i+1===currentCat?'当前 · ':'')+item.label}))});
      if(cat===null)return;
      c=CATS[Number(cat)-1];
    }
    if(!c){toast('无效分类');return;}
    const updated={catId:c.id,region:c.region,name:value},next=keyOf(updated);
    if(key===next)return toast('没有修改');
    state=loadState();e=entryByKey(state,key);
    if(!e)return toast('关注项不存在');
    if(state.watchlist.some(x=>keyOf(x)!==key&&x.catId===updated.catId&&sameWatchName(x.name,updated.name)))return toast('目标关注项已存在');
    let keep=e.region===updated.region;
    if(keep&&e.name!==updated.name)keep=confirm('是否把原底库和入库记录关联给新名称？\n确定：保留已有记录。\n取消：新名称重新建底库，旧历史仍保留。');
    if(keep){
      const ids=[...new Set([...(state.keywordItems[next]||[]),...(state.keywordItems[key]||[])])];
      state.keywordItems[next]=ids;state.counts[next]=ids.length;
      if(state.baselineKeys[key])state.baselineKeys[next]=true;
      for(const source of ['fc2db','sukebei'])if(state.fc2SourceBaselines[fc2SourceKey(key,source)])state.fc2SourceBaselines[fc2SourceKey(next,source)]=true;
      if(state.scanInfo[key])state.scanInfo[next]={...state.scanInfo[key]};
      for(const source of ['1337x','javdb','fc2db','sukebei']){const snap=state.jpScanSnapshots[fc2SourceKey(key,source)];if(snap&&e.name===updated.name)state.jpScanSnapshots[fc2SourceKey(next,source)]=snap;}
      for(const id of ids){
        const it=state.items[id];
        if(it&&it.keyword===e.name&&it.catId===e.catId){it.keyword=updated.name;it.catId=updated.catId;}
      }
    }
    if(e.region===updated.region&&has(state.external.entries,key)){
      state.external.entries[next]=state.external.entries[key];
      delete state.external.entries[key];
    }
    if(has(state.clickStats,key)){
      state.clickStats[next]={count:Math.min(Number.MAX_SAFE_INTEGER,clickCount(state,next)+clickCount(state,key)),lastClick:Math.max(state.clickStats[next]?.lastClick||0,state.clickStats[key]?.lastClick||0)};
      delete state.clickStats[key];
    }
    if(cleanWatchKeyword(e.keyword))updated.keyword=cleanWatchKeyword(e.keyword);
    const keptWords=cleanSourceKeywords(e.sourceKeywords);
    if(Object.keys(keptWords).length)updated.sourceKeywords=keptWords;
    if(isRecord(e.sourcePageUrls))updated.sourcePageUrls={...e.sourcePageUrls};
    if(e.pageUrl)updated.pageUrl=e.pageUrl;
    state.watchlist=state.watchlist.map(x=>keyOf(x)===key?updated:x);
    // Keep historical records under the original key and update same-region pending tasks.
    for(const [scope,j] of Object.entries(state.jobs)){
      if(scopeEntries(state,scope).some(x=>keyOf(x)===next)){
        j.keys=j.keys.map((x,i)=>x===key&&i>=j.cursor?next:x);
      }
    }
    saveState(state);
    if(keep){try{const archive=loadCollection();for(const x of Object.values(archive.items))if(x.keys.includes(key))x.keys=[...new Set(x.keys.map(k=>k===key?next:k))];if(archive.prefs[key])archive.prefs[next]=archive.prefs[key];saveCollection(archive);}catch(err){console.warn('[gxt] 收藏关联未迁移',err);toast('关注已修改；原收藏仍可在首页我的收藏查看');}}
    view={type:'detail',key:next};toast('关注已修改');render();
  }
  async function editExternal(action,index){
    const state=loadState(),e=externalContext(state);
    if(!e)return;
    const list=externalList(state,e,extScope);
    const item=list[index];
    if(action==='ext-reset'){
      if(!confirm('恢复默认站外搜索链接？'))return;
      if(extScope==='global')delete state.external.categories[e.catId];
      else delete state.external.entries[view.key];
      saveState(state);render();return;
    }
    if(action==='ext-add'||action==='ext-change'){
      if(action==='ext-change'&&!item)return;
      const name=await askFrosted({title:'网站名称',value:item?.name||'',ok:'下一步'});
      if(name===null||!name.trim())return;
      const template=await askFrosted({title:'搜索网址',value:item?.template||'https://',placeholder:'用 {keyword} 代表搜索词',ok:'保存'});
      if(template===null)return;
      if(!validTemplate(template)){alert('请输入有效的 http 或 https 网址。');return;}
      const edited={name:name.trim(),template:template.trim(),kind:'自定义'};
      if(action==='ext-add')list.push(edited);
      else list[index]=edited;
    }else if(action==='ext-delete'){
      if(!item||!confirm('删除站外链接：'+item.name+'？'))return;
      list.splice(index,1);
    }else if(action==='ext-up'||action==='ext-down'){
      const target=action==='ext-up'?index-1:index+1;
      if(!item||target<0||target>=list.length)return;
      [list[index],list[target]]=[list[target],list[index]];
    }else return;
    setExternal(state,e,extScope,list);saveState(state);render();
  }
  function backupFilename(label='关注库备份'){
    const now=new Date();
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(now);
    const d=Object.fromEntries(parts.map(x=>[x.type,x.value]));
    return `${label}_${d.year}-${d.month}-${d.day}_${d.hour}${d.minute}${d.second}.json`;
  }
  function downloadBackup(state,label){
    const bundled={...state,personalCollection:has(state,'personalCollection')?normalizeCollection(state.personalCollection):loadCollection()};
    const blob=new Blob([JSON.stringify(bundled,null,2)],{type:'application/json;charset=utf-8'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=backupFilename(label);a.style.display='none';
    document.documentElement.appendChild(a);
    try{a.click();toast('本地备份文件已生成，请确认浏览器保存提示；可在文件管理中查看');}
    finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  }
  function restoreBackupData(parsed,source){
    if(scanning||gettingMagnet.size)throw new Error('请先停止扫描并等待请求结束');
    requireWritable();
    const hasCollection=isRecord(parsed)&&has(parsed,'personalCollection');
    if(hasCollection&&(!isRecord(parsed.personalCollection)||!isRecord(parsed.personalCollection.items)))throw new Error('收藏备份格式不正确');
    const archive=hasCollection?normalizeCollection(parsed.personalCollection):null;
    if(archive){
      const rawItems=Object.entries(parsed.personalCollection.items);
      if(rawItems.length!==Object.keys(archive.items).length||rawItems.some(([id,x])=>!has(archive.items,id)||(x.cover||'')!==archive.items[id].cover))throw new Error('收藏备份包含无效记录或封面超限，未恢复任何数据');
    }
    parsed=validateBackup(parsed);delete parsed.personalCollection;
    if(!confirm(`将恢复${source?' '+source:''}：${parsed.watchlist.length} 项关注、${Object.keys(parsed.items).length} 条入库记录。当前数据将先自动备份。确定继续？`))return false;
    if(scanning||gettingMagnet.size)throw new Error('请先停止扫描并等待请求结束');
    requireWritable();
    const old=loadState(),oldCollection=loadCollection();
    GM_setValue(BEFORE_RESTORE_KEY,{createdAt:Date.now(),state:{...old,personalCollection:oldCollection}});
    saveState(parsed,{forceRestore:true});
    if(archive){try{saveCollection(archive);}catch(err){saveState(old,{forceRestore:true});throw err;}}
    pendingReads.clear();readSeq=0;try{writePendingDisk(new Map(),0);}catch{}
    toast('恢复成功，原数据已自动保留副本');
    view={type:'backup'};render();
    return true;
  }
  async function importBackupFile(event){
    const input=event.target,file=input.files?.[0];input.value='';
    if(!file)return;
    try{
      if(scanning||gettingMagnet.size)throw new Error('请先停止扫描并等待请求结束');
      requireWritable();
      const parsed=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
      restoreBackupData(parsed,'文件备份');
    }catch(err){alert('恢复失败：'+err.message);}
  }
  function autoBackupAction(action,slot,id){
    const snapshot=readAutoBackups().find(x=>x.slot===slot&&x.id===id);
    if(!snapshot){toast('该自动备份已被更新，请重新选择');render();return;}
    if(action==='backup-auto-export'){downloadBackup(snapshot.state,'自动备份');return;}
    restoreBackupData(snapshot.state,fmtTime(snapshot.createdAt));
  }
  function validateBackup(parsed){
    if(!isRecord(parsed)||!Array.isArray(parsed.watchlist))throw new Error('格式不对：缺少关注列表');
    for(const key of ['baselineKeys','counts','keywordItems','items'])if(!isRecord(parsed[key]))throw new Error('格式不对：缺少 '+key);
    for(const e of parsed.watchlist)if(!isRecord(e)||!categoryOf(e.catId)||typeof e.name!=='string'||!e.name.trim())throw new Error('关注项格式不对');
    for(const [k,ids] of Object.entries(parsed.keywordItems))if(!Array.isArray(ids)||ids.some(id=>typeof id!=='string'||!has(parsed.items,id)))throw new Error('条目索引不完整：'+k);
    for(const it of Object.values(parsed.items))if(!isRecord(it)||typeof it.title!=='string'||typeof it.url!=='string')throw new Error('入库条目格式不对');
    return normalizeState(parsed);
  }
  function openWatchDetail(key,tab){
    if(view.type==='cat'||view.type==='home')recordWatchClick(key);
    if(view.type==='home')catQuery='';
    if(!['all','new','saved','sites'].includes(tab)){
      const state=loadState(),entry=entryByKey(state,key);
      tab=entry&&entryStats(state,entry).fresh?'new':'all';
    }
    detailManage=false;
    view={type:'detail',key,listPage:0,feedPage:0,siteTab:tab,parent:view.type==='cat'||view.type==='home'?view:undefined};onlyNew=tab==='new';showExt=false;forceScrollTop=true;render();
  }
  function onRootClick(event){
    const title=event.target.closest?.('.gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title');
    if(title&&!event.target.closest('button,a')){
      const article=title.closest('.gxt-unread-list-row');
      if(article){
        if(toggleTitleRow(article)){if(!article.hasAttribute('data-review-row'))gxt241OpenedRecord(article.dataset.unreadRow||article.dataset.gxt241ReadId||'',article.dataset.gxt241ReadUrl||'');startUnreadPreviews();if(article.querySelector?.('[data-feed-preview]'))void startFeedPreviews();if(!article.hasAttribute('data-review-row'))queueVisibleMagnets();}
        return;
      }
    }
    const el=event.target.closest('[data-action]');
    if(!el||el.disabled)return;
    const action=el.dataset.action;
    try{
      if(action==='failure-open'){
        if(el.dataset.background==='1'&&!verifyNeedsPerson(el.dataset.url||''))openMagnetVerify('',el.dataset.url);
        else openMagnetVerify('',el.dataset.url);
        return;
      }
      if(action==='background-verify'){if(verifyNeedsPerson(el.dataset.url||''))openMagnetVerify('',el.dataset.url);else openMagnetVerify('',el.dataset.url);return;}
      if(action==='foreground-verify'){openMagnetVerify(el.dataset.key,el.dataset.url);return;}
      if(action==='failure-retry'){finishFailureDecision('retry');return;}
      if(action==='failure-skip'){finishFailureDecision('skip');return;}
      if(action==='failure-stop'){requestStop();return;}
      if(action==='close'){closePanel();return;}
      if(action==='gxt233-back'){gxt235PanelBack();return;}
      if(action==='back-home'||action==='nav-home'){watchQuery='';view={type:'home'};render();return;}
      if(action==='open-cat'||action==='back-cat'){event.preventDefault();if(action==='open-cat'){catQuery='';catPage=0;}view={type:'cat',catId:el.dataset.cat,parent:{type:'home'}};render();return;}
      if(action==='clear-search'){
        if(view.type==='home')watchQuery='';else catQuery='';
        const input=root.querySelector('#gxt-watch-search');if(input){input.value='';input.focus();}refreshSearch();return;
      }
      if(action==='repair-jp-new'){repairJapaneseNew();return;}
      if(action==='undo-jp-new'){undoJapaneseNewRepair();return;}
      if(action==='go-scans'){const parent=view.type==='more'||view.parent?.type==='more'?{type:'more'}:null;view={type:'scans',...(parent?{parent}:{})};render();return;}
      if(action==='go-scan-picker'){view={type:'scan-picker',parent:view};render();return;}
      if(action==='go-monitor-review'){view={type:'monitor-review',parent:view};render();return;}
      if(action==='monitor-confirm-all'){confirmAllMonitorReview();return;}
      if(action==='monitor-confirm'||action==='monitor-ignore'){resolveMonitorReview(el.dataset.id,action==='monitor-confirm');return;}
      if(action==='go-ext-settings'){const parent=view.type==='more'||view.parent?.type==='more'?{type:'more'}:null;view={type:'ext-settings',...(parent?{parent}:{})};render();return;}
      if(action==='ext-cat'){view={type:'ext-edit',catId:el.dataset.cat,parent:view};extScope='global';render();return;}
      if(action==='open-scope'){const scope=el.dataset.scope;if(scope==='en'||scope==='jp'||scope==='fc2')openUrl(scanLaunchUrl(scope));return;}
      if(action==='open-scan-home'){const state=loadState(),e=view.type==='detail'&&entryByKey(state,view.key),url=e?watchNavigationUrl(state,e):scanSourceHome(el.dataset.scope==='jp'?'jp':'en',state);if(!gxt222Navigate(url,'manual',null,false))navOpenUrl(url);return;}
      if(action==='open-row-site'){
        const site=el.dataset.site;
        const url=site==='1337'?'https://1337x.to/':site==='javdb'?'https://javdb.com/':site==='sukebei'?'https://sukebei.nyaa.si/':site==='bt4g'?'https://bt4gprx.com/':site==='btsow'?'https://btsow.garden/':'';
        if(url)navOpenUrl(url);
        return;
      }
      if(action==='open-nav-entry'){const scope=el.dataset.scope;if(['en','jp','fc2'].includes(scope))openUrl(manualNavigationEntry(loadState(),scope));return;}
      if(action==='edit-nav-entry'){changeNavigationEntry(el.dataset.scope);return;}
      if(action==='open-supplemental'){openSupplementalEntry(el.dataset.scope||'en2');return;}
      if(action==='swap-nav-entries'){swapNavigationEntries(el.dataset.scope);return;}
      if(action==='supplemental-result'){recordSupplementalResult(el.dataset.id,el.dataset.result,el.dataset.scope||'en2');return;}
      if(action==='go-unread'){if(view.type==='unread-record'){recordBack();return;}resetUnreadScroll();if(view.type==='unread')renderedViewKey='';view={type:'unread',unreadPage:0};render();return;}
      if(action==='unread-page'){changeUnreadPage(Number(el.dataset.delta));return;}
      if(action==='detail-page'&&view.type==='detail'){view.listPage=(Number(view.listPage)||0)+Number(el.dataset.delta);forceScrollTop=true;render();return;}
      if(action==='collection-page'){collectionPage=(Number(collectionPage)||0)+Number(el.dataset.delta);forceScrollTop=true;render();return;}
      if(action==='recent-page'&&view.type==='recent'){view.listPage=(Number(view.listPage)||0)+Number(el.dataset.delta);forceScrollTop=true;render();return;}
      if(action==='cat-page'&&view.type==='cat'){catPage=(Number(catPage)||0)+Number(el.dataset.delta);render();return;}
      if(action==='saved-copy'){if(el.dataset.text)copyText(el.dataset.text,'已复制资料标题');return;}
      if(action==='go-more'){view={type:'more'};render();return;}
      if(action==='go-backup'){const parent=view.type==='more'||view.parent?.type==='more'?{type:'more'}:null;view={type:'backup',...(parent?{parent}:{})};render();return;}
      if(action==='go-collection'){resetCollectionFilters();collectionPage=0;const parent=view.type==='more'||view.parent?.type==='more'?{type:'more'}:view.parent&&['unread','unread-record'].includes(view.parent.type)?view.parent:null;view={type:'collection',...(parent?{parent}:{})};render();return;}
      if(action==='go-recent'){const parent=view.type==='more'||view.parent?.type==='more'?{type:'more'}:null;view={type:'recent',listPage:0,...(parent?{parent}:{})};render();return;}
      if(action==='recent-clear'){if(confirm('清空最近浏览？不会删除资料。')){const a=loadCollection();a.recent=[];saveCollection(a);render();}return;}
      if(action==='collection-category'){const parent=view;parent.gxt235Filters={collectionQuery,collectionPage,collectionStatus,collectionSort};resetCollectionFilters();collectionPage=0;view={type:'collection-cat',catId:el.dataset.cat,...(parent?{parent}:{})};render();return;}
      if(action==='collection-key'){const parent=view;parent.gxt235Filters={collectionQuery,collectionPage,collectionStatus,collectionSort};resetCollectionFilters();collectionPage=0;view={type:'collection-key',key:el.dataset.key,catId:el.dataset.cat,...(parent?{parent}:{})};render();return;}
      if(action==='record-list'){openExistingWatchList(el.dataset.id);return;}
      if(action==='unread-save'){unreadSave(el.dataset.id);return;}
      if(action==='unread-copy-title'){const item=loadState().items[el.dataset.id];if(item)copyText(item.title,'已复制资料标题');else toast('该资料已不存在');return;}
      if(action==='unread-local'){
        const item=loadState().items[el.dataset.id];if(!item)return toast('该资料已不存在');
        resetCollectionFilters();collectionQuery=item.title;view={type:'collection',parent:view};render();return;
      }
      if(action==='record-open'){recordOpen(el.dataset.kind,el.dataset.id,el.dataset.key||'');return;}
      if(action==='record-back'){recordBack();return;}
      if(action==='reference-settings'){openReferenceSettings(el.dataset.scope);return;}
      if(action==='reference-cancel'){leaveReferenceSettings();return;}
      if(['reference-row-add','reference-row-delete','reference-row-up','reference-row-down'].includes(action)){view.draft=referenceDraftFromUI();const i=Number(el.dataset.index);if(action==='reference-row-delete')view.draft.splice(i,1);else if(action==='reference-row-add'&&view.draft.length<30)view.draft.push({name:'',url:''});else if(action==='reference-row-up'||action==='reference-row-down'){const j=i+(action==='reference-row-up'?-1:1);if(j>=0&&j<view.draft.length)[view.draft[i],view.draft[j]]=[view.draft[j],view.draft[i]];}render();return;}
      if(action==='reference-save'){
        const rows=referenceDraftFromUI().filter(x=>x.name.trim()||x.url.trim()),links=[];
        for(const x of rows){const name=collectionText(x.name,35),url=validReferenceTemplate(x.url);if(!name||!url)return toast('请填写完整的站点名称和有效模板');if(!links.some(l=>l.name.toLowerCase()===name.toLowerCase()||l.url===url))links.push({name,url});}
        const a=loadCollection();a.searchSites[view.scope]=normalizeSearchSites(links);saveCollection(a);leaveReferenceSettings();toast('检索设置已保存，列表和详情同步');return;
      }
      if(action==='record-reference'||action==='record-reference-settings'){
        const state=loadState(),a=loadCollection(),x=view.kind==='saved'?a.items[view.id]:state.items[view.id];if(!x)return;
        const c=referenceForRecord(state,a,x);if(action==='record-reference-settings')openReferenceSettings(c.scope,c.keys);else {const link=el.dataset.refUrl?c.links.find(x=>x.url===el.dataset.refUrl):c.links[Number(el.dataset.index)];if(link)openReference(link,c.title);}return;
      }
      if(action==='record-copy-title'){const x=view.kind==='saved'?loadCollection().items[view.id]:loadState().items[view.id];if(x)copyText(x.title,'已复制资料标题');return;}
      if(action==='record-status'){recordStatus(el.dataset.id,el.dataset.status);return;}
      if(action==='collection-sort'){toast('已按时间排列，新的在最上面');return;}
      if(action==='collection-filter'){collectionStatus=el.dataset.status;collectionPage=0;if(bodyEl)bodyEl.scrollTop=0;render();return;}
      if(action==='collection-batch'){collectionBatch=!collectionBatch;collectionSelected.clear();render();return;}
      if(action==='collection-select'){const id=el.dataset.id;if(collectionSelected.has(id))collectionSelected.delete(id);else collectionSelected.add(id);render();return;}
      if(action==='collection-select-all'){const state=loadState();for(const x of collectionFiltered(state,loadCollection(),view.key||'',view.catId||''))collectionSelected.add(x.id);render();return;}
      if(action==='collection-batch-link'){if(!collectionSelected.size)return toast('请先选择收藏');view={type:'collection-link',parent:view};render();return;}
      if(action==='collection-link-save'){const state=loadState(),a=loadCollection(),keys=[...root.querySelectorAll('[name="gxt-bulk-key"]:checked')].map(x=>x.value).filter(k=>entryByKey(state,k));if(!keys.length)return toast('请选择关联分类');if([...collectionSelected].some(id=>has(a.items,id)&&new Set([...a.items[id].keys,...keys]).size>200))return toast('每条资料最多关联 200 项');for(const id of collectionSelected)if(has(a.items,id)){a.items[id].keys=[...new Set([...a.items[id].keys,...keys])];a.items[id].updatedAt=Date.now();}saveCollection(a);collectionSelected.clear();collectionBatch=false;recordBack();return;}
      if(action==='collection-batch-delete'||action==='collection-batch-status'){collectionBulk(action);return;}
      if(action==='use-list-entry'){if(!['en','jp','fc2'].includes(el.dataset.scope))return;view.listEntry=el.dataset.scope;if(view.type==='detail')view.siteTab='sites';render();return;}
      if(action==='edit-list-entry'){editListEntry(el.dataset.scope||activeListScope(entryByKey(loadState(),view.key)));return;}
      if(action==='collection-tab'){setCollectionTab(view.key,el.dataset.tab);return;}
      if(action==='collection-from-scan'){saveScannedCollection(el.dataset.key,el.dataset.id);return;}
      if(action==='collection-edit'){if(scanning||collectionBusy)return toast('请等待当前操作结束');view={type:'collection-edit',key:el.dataset.key||'',id:el.dataset.id||'',parent:view};render();return;}
      if(action==='collection-cancel'){if(view.native){view={type:'collection'};closePanel();refreshNativeToolbar();refreshNativeRows();return;}view=view.parent||(view.key?{type:'detail',key:view.key}:{type:'collection'});render();return;}
      if(action==='collection-save'){void submitCollectionForm();return;}
      if(action==='collection-delete'){deleteCollection(el.dataset.id,el.dataset.key);return;}
      if(action==='go-browse-source'){
        const state=loadState(),entry=entryByKey(state,el.dataset.key),url=gxt227BrowseUrl(state,entry,el.dataset.site);
        if(!url)return toast('这个站没有可用入口');
        openUrl(url);return;
      }
      if(action==='go-search'){
        event.preventDefault();
        const state=loadState(),entry=entryByKey(state,el.dataset.key);
        const url=entry?watchNavigationUrl(state,entry):'';
        if(!url)return toast('这个站没有可用地址');
        if(view.type==='cat')rememberWatchList();
        recordWatchClick(el.dataset.key,state);
        openUrl(url);
        return;
      }
      if(action==='toggle-list-preview'){try{GM_setValue(LIST_PREVIEW_KEY,!listPreviewOn());}catch{}applyTitleMode();render();return;}
      if(action==='toggle-row-search'){
        const article=el.closest('.gxt-unread-list-row');
        if(!article)return;
        const open=article.classList.toggle('gxt-search-open');
        el.textContent=open?'收起搜索':'搜索';
        return;
      }
      if(action==='toggle-rescue'){
        const article=el.closest('.gxt-unread-list-row');
        if(!article)return;
        const open=article.classList.toggle('gxt-rescue-open');
        el.textContent=open?'收起':'搜索';
        return;
      }
      if(action==='rescue-go'){
        const article=el.closest('.gxt-unread-list-row');
        const titleEl=article?.querySelector('.gxt-item-title');
        const kind=el.dataset.rescueKind||'default';
        const label=el.dataset.rescueLabel||'搜索';
        const source=el.dataset.rescueSource||'';
        let urlOf=null;
        for(const row of rescueGroups({source,region:el.dataset.rescueScope||'',row:article})){
          const hit=row.find(entry=>entry[0]===label&&entry[1]===kind);
          if(hit){urlOf=hit[2];break;}
        }
        if(!urlOf)return;
        const store=kind==='series'?'gxtRescueSeries':kind==='person'?'gxtRescuePerson':'gxtRescueKeyword';
        const current=article?.dataset?.[store]||(kind==='series'?rescueSeriesKeyword(titleEl):kind==='person'?rescuePersonKeyword(titleEl):defaultRescueKeyword(titleEl));
        void (async()=>{
          const edited=await askRescueKeyword(current,label+' 搜索');
          if(edited===null)return;
          const keyword=String(edited||'').trim();
          if(!keyword)return;
          if(article)article.dataset[store]=keyword;
          openUrl(urlOf(encodeURIComponent(keyword)));
        })();
        return;
      }
      if(action==='toggle-source-bar'){sourceBarOpen=!sourceBarOpen;render();return;}
      if(action==='open-detail'){openWatchDetail(el.dataset.key,el.dataset.tab);return;}
      if(action==='read-handoff'){const url=el.dataset.url;if(!gxt222Navigate(url,'manual',null,false))openUrl(url);return;}
      if(action==='read-retry'){gxt222Retry(el);return;}
      if(action==='open-url'){try{rememberNativeReturn(el.dataset.url);}catch(err){console.warn('[gxt] return position',err);}openUrl(el.dataset.url);return;}
      if(action==='toggle-ext'){showExt=!showExt;render();return;}
      if(action==='toggle-manage'){detailManage=!detailManage;forceScrollTop=true;render();return;}
      if(action==='toggle-new'){setCollectionTab(view.key,onlyNew?'all':'new');return;}
      if(action==='mark-seen'){markSeenByKey(el.dataset.key);return;}
      if(action==='mark-all-seen'){markAllSeen();return;}
      if(action==='scan-source'){delete view.gxt222AutoTried;if(el.dataset.scope==='en')setEnScan(el.dataset.source);else setJapanScan(el.dataset.source);return;}
      if(action==='jp-cut'){setJpCut(el.dataset.cut);return;}
      if(action==='feed-page'){const n=Number(el.dataset.page);if(!Number.isInteger(n)||n<0)return;view.feedPage=n;view.siteTab='sites';forceScrollTop=true;render();return;}
      if(action==='feed-copy'){copyText(el.dataset.text||'','已复制标题');return;}
      if(action==='feed-115'||action==='probe-115'){
        const pageUrl=el.dataset.url||'',source=el.dataset.source||sourceFromUrl(pageUrl),button=el;
        button.disabled=true;
        toast('正在抓这条的磁力');
        void ownPageMagnet(pageUrl,source).then(link=>{
          button.disabled=false;
          if(!link)return;
          const href=cloud115Url(link);
          if(href&&button.isConnected)button.outerHTML=`<a class="gxt-115-link" href="${esc(href)}">115下载</a>`;
          open115(link);
        });
        return;
      }
      if(action==='watch-quick'){
        const catId=el.dataset.cat||'',region=el.dataset.region==='jp'?'jp':'en';
        void (async()=>{
          const value=await askFrosted({title:el.dataset.hint||'名称',value:el.dataset.name||'',ok:'加入'});
          if(value===null)return;
          const names=[...new Set(value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];
          if(!names.length)return toast('没有填写名称，未保存');
          if(names.some(x=>x.length>180))return toast('名称过长，请修改后重试');
          try{
            requireWritable();const current=loadState();let added=0,skipped=0;
            for(const name of names){
              if(current.watchlist.some(x=>x.catId===catId&&sameWatchName(x.name,name))){skipped++;continue;}
              current.watchlist.push({catId,region,name});added++;
            }
            if(added)saveState(current);
            const where=catId==='jp_series'?'日本系列':catId==='jp_actress'?'日本女优':catId==='en_series'?'欧美系列':'欧美女优';
            toast('已加入'+where+' '+added+' 项'+(skipped?'，跳过重复 '+skipped+' 项':''));
          }catch(err){toast('添加失败：'+(err.message||String(err)));}
        })();
        return;
      }
      if(action==='feed-unavailable'){toast(el.textContent.includes('115')||el.textContent.includes('磁力')?'这条没有详情页，抓不到磁力':'这条还没入库，没有可标的已读');return;}
      if(action==='feed-local'){
        const title=el.dataset.text||'';if(!title)return toast('未识别到标题');
        resetCollectionFilters();collectionQuery=title;view={type:'collection'};render();return;
      }
      if(action==='feed-copy-magnet'){
        const pageUrl=el.dataset.url||'',source=el.dataset.source||'',button=el;
        void (async()=>{
          let link=validMagnetUri(feedMagnetCache.get(pageUrl)||'')||validMagnetUri(pageUrl);
          if(!link){
            button.disabled=true;
            try{link=await fetchFeedMagnet(pageUrl,source);}catch(err){button.disabled=false;toast('抓不出来');return;}
            if(!link){button.disabled=false;toast('抓不出来');return;}
            feedMagnetCache.set(pageUrl,link);button.disabled=false;
          }
          copyText(link,'已复制磁力链接');
          const mark=button.closest('article')?.querySelector('.gxt-no-seed');
          const href=cloud115Url(link);
          if(mark&&href)mark.outerHTML=`<a class="gxt-115-link" href="${esc(href)}">115下载</a>`;
        })();
        return;
      }
      if(action==='unread-search'){if(el.dataset.url)openUrl(el.dataset.url);return;}
      if(action==='unread-115'){
        const link=validMagnetUri(loadState().items[el.dataset.id]?.magnet);
        if(link)open115(link);else toast('没有磁力，不能交给115');
        return;
      }
      if(action==='seen-item'){
        const state=loadState(),it=state.items[el.dataset.id];
        if(it&&!it.monitorReview){const desired=el.dataset.seen!=='1';
          const visit=view.type==='unread'?view.unreadVisit:view.parent?.type==='unread'?view.parent.unreadVisit:null;
          if(visit)visit.passed.add(el.dataset.id);
          const result=nativeRead(el.dataset.id,desired);render();reportReadResult(result,desired);}else if(it?.monitorReview)toast('待确认记录请先确认');return;
      }
      if(action==='lookup-magnet'){
        if(el.disabled)return;
        el.disabled=true;
        void fetchOneMagnet(el).finally(()=>{if(el.isConnected)el.disabled=false;});
        return;
      }
      if(action==='copy'){copyText(el.dataset.text,'已复制磁力链接');return;}
      if(action==='get-magnet'){fetchMagnetById(el.dataset.id);return;}
      if(action==='retry-magnet'){
        if(scanning||foreignLease())return toast('请等待当前扫描完成');
        el.disabled=true;
        fetchMagnetById(el.dataset.id,null,'prepare',true).finally(()=>{el.disabled=false;});
        return;
      }
      if(action==='search-magnet'){startMagnetSearch(el);return;}
      if(action==='prepare-115'){
        const id=el.dataset.id,it=loadState().items[id];
        if(!it){toast('这条没有了');return;}
        const known=validMagnetUri(it.magnet);
        if(known){open115(known);return;}
        el.disabled=true;
        toast('正在抓这条的磁力');
        ownPageMagnet(it.url,it.source).then(link=>{
          if(!link)return;
          const state=loadState();
          if(state.items[id]){state.items[id].magnet=link;delete state.items[id].magnetMissingAt;saveState(state);}
          const href=cloud115Url(link);
          if(href&&el.isConnected)el.outerHTML=`<a class="gxt-115-link" href="${esc(href)}">115下载</a>`;
          open115(link);
        }).finally(()=>{if(el.isConnected)el.disabled=false;});
        return;
      }
      if(action==='save-keyword'){saveWatchKeyword(el.dataset.key);return;}
      if(action==='save-name'){saveWatchName(el.dataset.key);return;}
      if(action==='save-page-url'){saveWatchPage(el.dataset.key);return;}
      if(action==='save-source-keyword'){saveSourceKeyword(el.dataset.key,el.dataset.source);return;}
      if(action==='clear-source-keyword'){clearSourceKeyword(el.dataset.key,el.dataset.source);return;}
      if(action==='remove-watch'){removeWatch(el.dataset.key);return;}
      if(action==='edit-watch'){editWatch(el.dataset.key);return;}
      if(action==='ext-edit'){view={type:'ext-edit',key:el.dataset.key,parent:view};extScope='entry';render();return;}
      if(action==='ext-scope'){extScope=view.catId||el.dataset.scope==='global'?'global':'entry';render();return;}
      if(['ext-add','ext-change','ext-delete','ext-up','ext-down','ext-reset'].includes(action)){editExternal(action,Number(el.dataset.index));return;}
      if(action==='add-watch'){addWatch();return;}
      if(action==='follow-title'){void confirmFollowTitle(el);return;}
      if(['scan-current','scan-one','scan-failed','scan-resume','scan-coverage'].includes(action)){
        const mode=action==='scan-one'?'single':action==='scan-failed'?'failed':action==='scan-resume'?'resume':action==='scan-coverage'?'coverage':'all';
        if(view.type==='scan-picker'){view={type:'scans'};render();}
        scanRequested(mode,el.dataset.key,el.dataset.scope).catch(err=>{alert('扫描失败：'+err.message);try{render();}catch{}});
        return;
      }
      if(action==='stop-scan'){requestStop();return;}
      if(action==='stop-other-scan'){void stopOtherScan();return;}
      if(action==='backup-download'){downloadBackup(loadState(),'关注库备份');return;}
      if(action==='backup-import'){
        if(scanning||gettingMagnet.size)return toast('请先停止扫描并等待请求结束');
        requireWritable();root.querySelector('#gxt-file-input').click();return;
      }
      if(action==='backup-auto-export'||action==='backup-auto-restore'){autoBackupAction(action,Number(el.dataset.slot),el.dataset.id);return;}
      if(action==='backup-before-restore'||action==='backup-upgrade-restore'||action==='backup-upgrade-export'){
        const upgrade=action.startsWith('backup-upgrade');
        const old=upgrade?latestUpgradeBackup()?.snapshot:GM_getValue(BEFORE_RESTORE_KEY,null);
        if(!old?.state){toast('没有对应备份');return;}
        if(action.endsWith('-export'))downloadBackup(old.state,'升级前备份');
        else restoreBackupData(old.state,upgrade?'升级前数据':'上次恢复前的数据');
        return;
      }
      if(action==='backup-before'){
        const old=GM_getValue(BEFORE_RESTORE_KEY,null);
        if(old?.state)downloadBackup(old.state,'恢复前备份');
        else toast('没有恢复前备份');
        return;
      }
    }catch(err){console.error('[gxt]',err);alert('操作失败：'+err.message);}
  }

  // Automatic image previews for 1337x search pages. This operates on the
  // result table only; the monitor's database and scan queue are not changed.
  const PREVIEW_CACHE_KEY=STORE_KEY+'_1337_preview_urls_v4';
  const PREVIEW_RULE_KEY=STORE_KEY+'_1337_preview_rules_v1';
  const PREVIEW_MAX_ROWS=30, PREVIEW_MAX_IMAGES=1, PREVIEW_DELAY=250, PREVIEW_BATCH_SIZE=isEnSite()?PAGE_1337:isJpSite()?PAGE_JAVDB:NATIVE_BATCH_SIZE;
  const PREVIEW_CONTROLLER_VERSION='1.8.42';
  const PREVIEW_CACHE_SCHEMA=6;
  let previewSession=null;
  function is1337SearchPage(){
    return isEnSite()&&/^\/(?:sort-search|category-search|search)\//i.test(location.pathname);
  }
  function previewSafeUrl(value,base){
    if(typeof value!=='string'||!value.trim())return '';
    try{
      const u=new URL(value.trim(),base),h=u.hostname.toLowerCase().replace(/\.$/,'');
      if(!['http:','https:'].includes(u.protocol)||u.username||u.password||!h.includes('.')||
        /(?:^|\.)(?:wsrv\.nl|weserv\.nl)$/.test(h)||/^i[0-9]+\.wp\.com$/.test(h)||
        /^(?:localhost|0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(h)||
        /\.(?:local|localhost|internal|lan|test|home|intranet)$/.test(h)||h.includes(':'))return '';
      return u.href;
    }catch{return '';}
  }
  function directImageUrl(url){
    if(!url)return false;
    try{return /\.(?:jpe?g|png|webp|gif|avif|bmp)$/i.test(new URL(url).pathname);}catch{return false;}
  }
  function imgtrafficPage(value){
    if(!value)return null;
    try{
      const u=new URL(value);
      if(!/(^|\.)imgtraffic\.com$/i.test(u.hostname)||!/^https?:$/.test(u.protocol))return null;
      const match=u.pathname.match(/\/([a-z0-9_-]{6,})\.(?:jpe?g|png|webp|gif)\.html$/i);
      return match?{url:u.href,token:match[1].toLowerCase()}:null;
    }catch{return null;}
  }
  const FULL_SHEET_HINT=/contact[\s_-]*sheet|thumbnail[\s_-]*sheet|full[\s_-]*(?:video[\s_-]*)?preview|全片预览|全片預覽|缩略图拼图|縮略圖拼圖/i;
  function previewDescription(doc){return doc.querySelector('#description,.torrent-description,.torrent-description-content');}
  function previewMediaEntries(doc,base,section=previewDescription(doc)){
    if(!section)throw new RequestError('无法识别详情页描述区',base,'PREVIEW_LAYOUT');
    const nodes=[...section.querySelectorAll('img,a[href]')].filter(el=>{
      if(el.tagName.toLowerCase()==='img')return true;
      const href=previewSafeUrl(el.getAttribute('href'),base);
      return !el.querySelector('img')&&(!!imgtrafficPage(href)||directImageUrl(href));
    });
    function candidate(el){
      const isImg=el.tagName.toLowerCase()==='img',a=isImg?el.closest('a[href]'):el;
      const raw=isImg?(el.getAttribute('data-src')||el.getAttribute('data-original')||el.getAttribute('data-lazy-src')||el.getAttribute('src')||el.currentSrc):'';
      const thumb=previewSafeUrl(raw,base),large=previewSafeUrl(a?.getAttribute('href'),base);
      const wrapper=imgtrafficPage(large)||imgtrafficPage(thumb);
      const hint=[el.getAttribute('alt'),el.getAttribute('title'),a?.getAttribute('title'),el.parentElement?.getAttribute('class'),thumb,large].filter(Boolean).join(' ');
      if(wrapper)return {src:thumb&&!imgtrafficPage(thumb)?thumb:'',thumb:thumb&&!imgtrafficPage(thumb)?thumb:'',link:wrapper.url,wrapper:wrapper.url,hint};
      if(!thumb&&!directImageUrl(large))return null;
      if(/(?:\b(?:avatar|logo|banner|button|badge|pixel|spacer|favicon|smil(?:e|ey)|emoji|loading|placeholder)\b|\/avatars?\/|\/icons?\/)/i.test(hint)&&!FULL_SHEET_HINT.test(hint))return null;
      const w=Number(el.getAttribute('width')),h=Number(el.getAttribute('height'));
      if(((w>0&&w<80)||(h>0&&h<65))&&!directImageUrl(large))return null;
      const src=directImageUrl(large)?large:thumb;
      return src?{src,thumb:thumb||src,link:large||src,hint}:null;
    }
    return nodes.map(node=>({node,value:candidate(node)}));
  }
  function previewUploader(container,base){
    try{
      const links=[...container.querySelectorAll('a[href*="/user/"]')];
      const ids=new Set();
      for(const link of links){
        const u=new URL(link.getAttribute('href'),base);
        const user=u.pathname.match(/^\/user\/([^/?#]+)\/?$/i)?.[1];
        if(user)ids.add(user.toLowerCase());
      }
      return ids.size===1?[...ids][0]:'';
    }catch{return '';}
  }
  function mediaKind(c){
    if(!c)return '-';
    try{return (c.wrapper?'page:':'image:')+new URL(c.wrapper||c.src).hostname.toLowerCase().replace(/^www\./,'');}catch{return '-';}
  }
  function previewShape(entries){return entries.map(e=>mediaKind(e.value)).join('|');}
  function previewRuleKey(scope){return scope==='en'?PREVIEW_RULE_KEY:STORE_KEY+'_'+scope+'_preview_rules_v1';}
  function previewCacheKey(scope){return scope==='en'?PREVIEW_CACHE_KEY:STORE_KEY+'_'+scope+'_preview_urls_'+(scope==='sukebei'?'v8':'v1');}
  function previewRules(scope='en'){
    try{
      const v=GM_getValue(previewRuleKey(scope),{});
      return {revision:Number(v?.revision)||0,rules:Array.isArray(v?.rules)?v.rules.filter(x=>isRecord(x)&&typeof x.shape==='string'&&typeof x.kind==='string'&&Number.isInteger(x.index)&&Number.isInteger(x.groupIndex)&&Number.isInteger(x.groupCount)).slice(0,50):[]};
    }catch{return {revision:0,rules:[]};}
  }
  function savePreviewRule(entries,index,uploader,scope='en'){
    const c=entries[index]?.value,kind=mediaKind(c);
    if(!c||kind==='-')throw new Error('这个图片地址无法识别');
    const same=entries.map((e,i)=>({kind:mediaKind(e.value),i})).filter(e=>e.kind===kind);
    const rule={uploader:uploader||'',shape:previewShape(entries),kind,index,groupIndex:same.findIndex(e=>e.i===index),groupCount:same.length,savedAt:Date.now()};
    const state=previewRules(scope);
    state.rules=[rule,...state.rules.filter(x=>!(x.uploader===rule.uploader&&x.shape===rule.shape))].slice(0,50);
    state.revision++;
    GM_setValue(previewRuleKey(scope),state);
    return rule;
  }
  function choosePreview(entries,uploader,rules=previewRules().rules){
    const shape=previewShape(entries);
    // Prefer the same uploader and exact structure; then a known identical
    // template. Never use a naked image-number guess across different layouts.
    const sameShape=rules.filter(r=>r.shape===shape);
    const exact=sameShape.find(r=>r.uploader&&r.uploader===uploader)||
      (sameShape.every(r=>r.index===sameShape[0]?.index&&r.kind===sameShape[0]?.kind)?sameShape[0]:null);
    if(exact&&mediaKind(entries[exact.index]?.value)===exact.kind)return entries[exact.index].value;
    if(uploader){
      for(const rule of rules.filter(r=>r.uploader===uploader)){
        const same=entries.filter(e=>mediaKind(e.value)===rule.kind);
        if(same.length===rule.groupCount&&same[rule.groupIndex]?.value)return same[rule.groupIndex].value;
      }
    }
    // Uncalibrated templates may display only a clearly identified contact sheet.
    return entries.find(e=>e.value&&FULL_SHEET_HINT.test(e.value.hint))?.value||null;
  }
  function previewCandidates(doc,base,uploader=''){
    const entries=previewMediaEntries(doc,base);
    const chosen=choosePreview(entries,uploader||previewUploader(doc,base));
    if(!chosen)return [];
    const {src,thumb,link,wrapper}=chosen;
    return [{src,thumb,link,...(wrapper?{wrapper}:{})}];
  }
  function jpPreviewScope(){return isJpSite()?'javdb':isFc2dbSite()?'fc2db':'';}
  function jpRecordId(path,scope){
    return scope==='javdb'?path.match(/^\/v\/([^/?#]+)(?:\/|$)/i)?.[1]:
      scope==='fc2db'?path.match(/(?:^|[\/_-])(\d{5,12})(?:$|[\/_.-])/i)?.[1]:null;
  }
  function jpPreviewSection(doc){
    return doc.querySelector('.preview-images,.sample-images,.sample-gallery,.screenshots,.video-screenshots,.movie-screenshots,.contact-sheet,.video-preview,.preview-gallery')||
      doc.querySelector('.video-detail,.movie-detail,.product-detail,.product__details,main,article');
  }
  function jpPreviewReject(src,hint){
    const s=(String(src||'')+' '+String(hint||'')).toLowerCase();
    return /\/ads\/|\/thumbs\/|\/avatars?\/|logo_|favicon|captcha|\/images\/logo|btn-play|\b(?:pixel|spacer|emoji|badge)\b/.test(s);
  }
  function jpPreviewScore(src,hint){
    if(!src||jpPreviewReject(src,hint))return -1;
    const s=(String(src)+' '+String(hint||'')).toLowerCase();
    if(/\/samples\//.test(s)&&/_l_\d+/.test(s))return 100;
    if(/\/samples\//.test(s))return 70;
    if(/\/covers\//.test(s)||/video-cover|column-video-cover/.test(s))return 40;
    return 10;
  }
  function jpPreviewCandidates(doc,base,scope){
    const section=jpPreviewSection(doc);
    if(!section)return [];
    let entries=[];
    try{entries=previewMediaEntries(doc,base,section);}catch{entries=[];}
    const chosen=choosePreview(entries,'',previewRules(scope).rules);
    if(chosen&&!chosen.wrapper&&chosen.src&&jpPreviewScore(chosen.src,chosen.hint)>=0)return [{src:chosen.src,thumb:chosen.thumb||chosen.src,link:chosen.link||chosen.src}];
    // JAVDB/FC2 pages do not label a contact sheet. Use a real sample, then the cover.
    const ranked=[];
    for(const entry of entries){
      const value=entry.value;
      if(!value||value.wrapper||!value.src)continue;
      const score=jpPreviewScore(value.src,value.hint||'');
      if(score<0)continue;
      ranked.push({value,score});
    }
    ranked.sort((a,b)=>b.score-a.score||String(a.value.src).localeCompare(String(b.value.src)));
    if(ranked.length){
      const value=ranked[0].value;
      return [{src:value.src,thumb:value.thumb||value.src,link:value.link||value.src}];
    }
    const cover=doc.querySelector('img.video-cover,.column-video-cover img,.video-cover img,img.cover,img.poster');
    const src=cover&&previewSafeUrl(cover.getAttribute('data-src')||cover.getAttribute('src')||'',base);
    if(src&&directImageUrl(src)&&jpPreviewScore(src,'video-cover')>=0)return [{src,thumb:src,link:src}];
    return pagePreviewFallback(doc,base);
  }
  function pagePreviewFallback(doc,base){
    const found=[];
    const add=(raw,hint)=>{
      const src=previewSafeUrl(raw,base);
      if(!src||!directImageUrl(src)||jpPreviewReject(src,hint||'')||found.some(x=>x.src===src))return;
      found.push({src,thumb:src,link:src});
    };
    for(const meta of doc.querySelectorAll('meta[property="og:image"],meta[property="og:image:secure_url"],meta[name="twitter:image"]'))add(meta.getAttribute('content'),'cover');
    for(const img of doc.querySelectorAll('img')){
      const hint=[img.getAttribute('class'),img.getAttribute('alt'),img.getAttribute('src'),img.getAttribute('data-src')].filter(Boolean).join(' ');
      if(!/cover|poster|sample|preview|thumb|gallery|screenshot|jdbstatic|contents\.fc2|fc2img/i.test(hint))continue;
      add(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('src'),hint);
    }
    return found.slice(0,3);
  }
  function initPreviewCalibration(){
    const scope=isEnSite()?'en':jpPreviewScope();
    const id=scope==='en'?location.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/i)?.[1]:jpRecordId(location.pathname,scope);
    if(!scope||!id||document.getElementById('gxt-preview-calibration'))return;
    const section=scope==='en'?previewDescription(document):jpPreviewSection(document);
    if(!section)return;
    const bar=document.createElement('div');bar.id='gxt-preview-calibration';
    Object.assign(bar.style,{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'8px',padding:'9px 12px',margin:'8px 0',background:'#eef8f1',border:'1px solid #a4dabc',borderRadius:'10px',color:'#086740',font:'14px system-ui,sans-serif'});
    const button=document.createElement('button');
    button.type='button';button.textContent='校准预览图';
    Object.assign(button.style,{background:'#04965b',border:0,borderRadius:'8px',padding:'8px 12px',color:'#fff',font:'600 14px system-ui,sans-serif'});
    const status=document.createElement('span');status.textContent='只需选一次正确图片，相同格式以后自动识别';
    bar.append(button,status);section.before(bar);
    let armed=false;
    button.addEventListener('click',()=>{
      armed=!armed;button.textContent=armed?'取消校准':'校准预览图';
      status.textContent=armed?'请点击下方正确的全片预览图（本次点击不会跳转）':'选择原站正确的图片';
      if(armed)toast('请点击正确的全片预览图');
    });
    section.addEventListener('click',event=>{
      if(!armed)return;
      const target=event.target?.closest?.('img,a[href]');
      if(!target)return;
      event.preventDefault();event.stopImmediatePropagation();
      try{
        const entries=previewMediaEntries(document,location.href,section);
        const index=entries.findIndex(e=>e.node===target||target.contains?.(e.node));
        if(index<0||!entries[index].value)throw new Error('无法识别这张图，请选择描述区原图');
        const uploader=scope==='en'?previewUploader(document,location.href):'';
        const rule=savePreviewRule(entries,index,uploader,scope);
        const val=entries[index].value;
        // Preserve the exact image actually selected, including its original link,
        // as a per-item local cache. Later items use the calibrated template.
        if(id&&val.src&&!val.wrapper&&!imgtrafficPage(val.src)){
          previewCacheWrite(location.hostname+':'+id,[{src:val.src,thumb:val.thumb||val.src,link:val.link||val.src}],scope);
        }
        armed=false;button.textContent='重新校准';
        status.textContent='已保存：第 '+(rule.index+1)+' 个图片位置。返回搜索结果页刷新。';
        toast('校准完成，返回搜索页刷新');
      }catch(err){status.textContent=err.message||String(err);toast(status.textContent);}
    },true);
  }
  function imageFromHostPage(doc,base,token){
    // Read only explicit image metadata and img elements already present in the
    // host response. Never infer direct paths, execute scripts or bypass gates.
    const found=[];
    for(const meta of doc.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')){
      const src=previewSafeUrl(meta.getAttribute('content'),base);
      if(src&&directImageUrl(src)&&src.toLowerCase().includes(token))found.push({src,score:3});
    }
    for(const img of doc.querySelectorAll('img')){
      const raw=img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('src');
      const src=previewSafeUrl(raw,base);
      if(!src||!directImageUrl(src)||!src.toLowerCase().includes(token))continue;
      const score=/(?:thumb|thumbnail|small|\/t-1\/)/i.test(src)?0:5;
      found.push({src,score});
    }
    return found.sort((a,b)=>b.score-a.score)[0]?.src||'';
  }
  async function resolvePreviewImages(list){
    const out=[];
    for(const candidate of list){
      const wrapper=imgtrafficPage(candidate.wrapper);
      if(!wrapper){if(candidate.src)out.push(candidate);continue;}
      // This is an ordinary request for the publicly linked image-host page.
      // If it requires verification, leave that action to the user.
      try{
        const {doc,url}=await fetchHtml(wrapper.url);
        const direct=imageFromHostPage(doc,url,wrapper.token);
        if(direct){out.push({src:direct,thumb:candidate.thumb||direct,link:wrapper.url});continue;}
      }catch(err){
        if(err.code==='VERIFY')throw err;
      }
      if(candidate.thumb&&directImageUrl(candidate.thumb))out.push({src:candidate.thumb,thumb:candidate.thumb,link:wrapper.url});
      else throw new RequestError('图床未提供可识别的图片直链',wrapper.url,'PREVIEW_HOST');
    }
    return out;
  }
  function samePreviewPage(expected,actual){
    try{
      const a=new URL(expected),b=new URL(actual);
      const path=u=>u.pathname.replace(/\/+$/,'')||'/';
      return a.origin===b.origin&&path(a)===path(b)&&(!a.search||a.search===b.search);
    }catch{return false;}
  }
  function previewItemCurrent(item){
    if(!item?.row?.isConnected||!item.title||!item.row.contains(item.title))return false;
    if(item.cell&&!item.row.contains(item.cell))return false;
    const href=item.title.getAttribute('href')||'';
    const saved=item.title.getAttribute('data-gxt-href')||'';
    return href===item.sourceHref||saved===item.sourceHref;
  }
  function previewCacheRead(key,scope='en'){
    try{
      const x=GM_getValue(previewCacheKey(scope),{})?.[key];
      if(!isRecord(x)||x.schema!==PREVIEW_CACHE_SCHEMA||!Array.isArray(x.images)||!Number.isFinite(x.expiresAt)||x.expiresAt<=Date.now()||Number(x.revision)!==previewRules(scope).revision)return null;
      const images=x.images.filter(v=>isRecord(v)&&(previewSafeUrl(v.src,location.href)||(v.buried&&previewSafeUrl(v.link,location.href)))).slice(0,PREVIEW_MAX_IMAGES);
      if(!images.some(v=>!v.buried&&previewSafeUrl(v.src,location.href)))return null;
      return images;
    }catch{return null;}
  }
  function previewCacheWrite(key,images,scope='en',revision=previewRules(scope).revision){
    try{
      if(revision!==previewRules(scope).revision)return false;
      const cache=record(GM_getValue(previewCacheKey(scope),{})),now=Date.now();
      cache[key]={schema:PREVIEW_CACHE_SCHEMA,savedAt:now,revision,expiresAt:now+(images.length?7*86400000:2*3600000),images};
      for(const [k,v] of Object.entries(cache))if(!isRecord(v)||Number(v.expiresAt)<now)delete cache[k];
      const keys=Object.keys(cache).sort((a,b)=>(cache[b].savedAt||0)-(cache[a].savedAt||0));
      for(const k of keys.slice(300))delete cache[k];
      GM_setValue(previewCacheKey(scope),cache);
      return true;
    }catch(err){console.warn('[gxt] preview cache',err);return false;}
  }
  function previewDetail(row){
    const a=row.querySelector('td.name a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])')||row.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),a[data-gxt-href*="/torrent/"]');
    if(!a)return null;
    try{
      const href=a.getAttribute('data-gxt-href')||a.getAttribute('href');
      const u=new URL(href,location.href);
      if(!/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname)||!['http:','https:'].includes(u.protocol))return null;
      const id=u.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1];
      if(!id)return null;
      // Requests remain on the actual mirror the search result is displayed on.
      const url=new URL(u.pathname,location.origin).href;
      return {row,id,url,key:location.hostname+':'+id,uploader:previewUploader(row,location.href),title:a,sourceHref:/\/torrent\//.test(a.getAttribute('href')||'')?a.getAttribute('href'):href,cell:row.querySelector('td.name')||a.closest('td')};
    }catch{return null;}
  }
  // One row per result, even when another copy of this script tries to
  // inject its gallery into the same page or a page is restored from history.
  function isOwnPreviewRow(row){
    return !!row&&String(row.className||'').split(/\s+/).includes('gxt-preview-row');
  }
  function dedupePreviewRows(tbody){
    if(!tbody?.children)return;
    const kept=new Map();
    const inlineIds=new Set();
    for(const row of [...tbody.children]){
      if(!isOwnPreviewRow(row)&&row.querySelector('[data-gxt-inline-preview]')){const detail=previewDetail(row);if(detail)inlineIds.add(detail.id);}
    }
    let currentId='';
    for(const row of [...tbody.children]){
      if(!isOwnPreviewRow(row)){
        const detail=previewDetail(row);
        if(detail)currentId=detail.id;
        continue;
      }
      const id=row.getAttribute('data-gxt-preview-for')||currentId;
      if(!id)continue;
      if(inlineIds.has(id)){row.remove();continue;}
      const prior=kept.get(id);
      if(!prior){kept.set(id,row);continue;}
      // Prefer the new controller's gallery over any legacy duplicate.
      const owned=row.getAttribute('data-gxt-preview-owner')===PREVIEW_CONTROLLER_VERSION;
      const priorOwned=prior.getAttribute('data-gxt-preview-owner')===PREVIEW_CONTROLLER_VERSION;
      if(owned&&!priorOwned){prior.remove();kept.set(id,row);}
      else row.remove();
    }
  }
  let titleMatcherKey='',titleMatcherCache=null;
  function titleMatchers(watchlist){
    const key=(watchlist||[]).map(e=>[e&&e.catId,e&&e.name,e&&e.keyword,...Object.values(e&&e.sourceKeywords||{})].join('|')).join('\n');
    if(key&&key===titleMatcherKey&&titleMatcherCache)return titleMatcherCache;
    const escapeRe=v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const patterns=[];
    for(const e of watchlist||[]){
      if(!e||typeof e.name!=='string'||!/(?:actress|series)$/.test(e.catId||''))continue;
      const region=e.region||categoryOf(e.catId)?.region;
      const names=new Set([e.name.trim(),watchKeyword(e),...Object.values(e.sourceKeywords||{}),...(e.catId==='jp_series'?seriesNeedles(e):[])]);
      for(const name of names){
        if(!name)continue;
        const pattern=name.split(/[\s._·・-]+/).filter(Boolean).map(escapeRe).join('[\\s._·・-]*');
        if(!pattern)continue;
        try{patterns.push({kind:e.catId.endsWith('actress')?'person':'series',re:new RegExp(pattern,'giu'),nameLength:name.length,region});}catch{}
      }
    }
    titleMatcherCache=patterns.sort((a,b)=>b.nameLength-a.nameLength);
    titleMatcherKey=key;
    return titleMatcherCache;
  }
  function resolutionValues(title){
    const text=String(title||'').normalize('NFKC');
    const found=new Set();
    const add=n=>{const v=Number(n);if(v>0)found.add(v);};
    for(const m of text.matchAll(/(?:^|[^\p{L}\p{N}])(360|480|540|576|720|1080|1440|2160|4320)\s*[pi](?:\s*\d{2,3})?(?=$|[^\p{L}\p{N}])/giu))add(m[1]);
    const noDims=text.replace(/\b(?:1920\s*[x×]\s*1080|1280\s*[x×]\s*720|3840\s*[x×]\s*2160|720\s*[x×]\s*480)\b/gi,' ');
    for(const m of noDims.matchAll(/(?:^|[^\p{L}\p{N}])(720|1080|1440|2160|4320)(?=$|[^\p{L}\p{N}])/giu))add(m[1]);
    if(/(?:^|[^\p{L}\p{N}])1920\s*[x×]\s*1080(?=$|[^\p{L}\p{N}])/iu.test(text))add(1080);
    if(/(?:^|[^\p{L}\p{N}])1280\s*[x×]\s*720(?=$|[^\p{L}\p{N}])/iu.test(text))add(720);
    if(/(?:^|[^\p{L}\p{N}])3840\s*[x×]\s*2160(?=$|[^\p{L}\p{N}])/iu.test(text))add(2160);
    if(/(?:^|[^\p{L}\p{N}])720\s*[x×]\s*480(?=$|[^\p{L}\p{N}])/iu.test(text))add(480);
    if(/(?:^|[^\p{L}\p{N}])8\s*k(?=$|[^\p{L}\p{N}])/iu.test(text))add(4320);
    if(/(?:^|[^\p{L}\p{N}])(?:4\s*k|uhd)(?=$|[^\p{L}\p{N}])/iu.test(text))add(2160);
    if(/(?:^|[^\p{L}\p{N}])(?:fhd|full[\s._-]*hd)(?=$|[^\p{L}\p{N}])/iu.test(text))add(1080);
    if(!found.size&&/(?:^|[^\p{L}\p{N}])hd[\s._-]*rip(?=$|[^\p{L}\p{N}])/iu.test(text))add(720);
    if(!found.size&&(/(?:^|\s)hd(?=\s|$)/iu.test(text)||/[\[(【]\s*hd\s*[\])】]/iu.test(text)))add(720);
    if(/[\[(【]\s*sd\s*[\])】]/iu.test(text)||/(?:^|[^\p{L}\p{N}])sd[\s._-]*rip(?=$|[^\p{L}\p{N}])/iu.test(text))add(480);
    if(/超清/.test(text))add(1080);
    return found;
  }
  function titleResolution(title){
    const found=resolutionValues(title);
    return found.size?Math.max(...found):0;
  }
  function filmCodeKey(title){
    const text=String(title||'').normalize('NFKC');
    const fc2=text.match(/\bfc2[\s_-]*(?:ppv[\s_-]*)?(\d{5,12})\b/i);
    if(fc2)return 'fc2 '+fc2[1];
    const skip=new Set(['hhd','xxx','www','com','net','mp4','mkv','avi','wmv','x264','x265','h264','h265','hevc','fhd','uhd','web','hdrip','jav']);
    const found=[];
    for(const m of text.matchAll(/\b([a-z]{2,10})[\s._-]?(\d{2,6})\b/gi)){
      const head=m[1].toLowerCase(),code=head+m[2];
      if(skip.has(head)||skip.has(code))continue;
      if(/^(?:cd|dvd|disc|part|vol|ep|chap)$/.test(head))continue;
      if(m[2].length<3||/^(?:19|20)\d{2}$/.test(m[2])||/^(?:360|480|540|576|720|1080|1440|2160|4320)$/.test(m[2]))continue;
      if(!found.includes(code))found.push(code);
    }
    return found.length===1?'code '+found[0]:'';
  }
  function partMarker(title){
    const text=String(title||'').normalize('NFKC').toLowerCase();
    const marks=[];
    for(const m of text.matchAll(/(?:^|[^\p{L}\p{N}])((?:cd|disc|part|vol|ep|episode|chap|chapter|scene)\s*\d{1,3})(?=$|[^\p{L}\p{N}])/gu))marks.push(m[1].replace(/[^\p{L}\p{N}]+/gu,''));
    const jp=text.match(/第\s*(\d{1,3})\s*(?:集|话|話|部|章)/u);
    if(jp)marks.push('第'+jp[1]);
    return [...new Set(marks)].join(' ');
  }
  function duplicateTitleKey(title){
    const part=partMarker(title);
    const coded=filmCodeKey(title);
    if(coded)return part?coded+' '+part:coded;
    let text=String(title||'').normalize('NFKC').toLowerCase();
    text=text.replace(/\[[^\]]*\]|\([^)]*\)|【[^】]*】|\{[^}]*\}/g,chunk=>{
      const inner=chunk.slice(1,-1).trim();
      if(!inner||inner.length<=18&&!/[\u4e00-\u9fff]/.test(inner))return ' ';
      if(/(?:\d{3,4}\s*[pi]|4k|8k|uhd|fhd|x264|x265|h\.?264|h\.?265|hevc|mp4|mkv|web|bluray|xxx|hdr|10bit|8bit)/i.test(inner))return ' ';
      return ' '+inner+' ';
    });
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:1920\s*[x×]\s*1080|1280\s*[x×]\s*720|3840\s*[x×]\s*2160|720\s*[x×]\s*480)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:360|480|540|576|720|1080|1440|2160|4320)\s*[pi](?:\s*\d{2,3})?(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:720|1080|1440|2160|4320)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:8\s*k|4\s*k|uhd|fhd|full\s*hd|hd\s*rip|hdr|hdr10|10\s*bit|8\s*bit)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|[^\p{L}\p{N}])(?:x264|x265|h264|h265|hevc|avc|aac|mp4|mkv|avi|wmv|webrip|web\s*dl|webdl|bluray|bdrip|dvdrip|brrip|hdtv|proper|repack|internal|remux|xxx|yts|rarbg|tgx|etrg|sparks|ntb)(?=$|[^\p{L}\p{N}])/giu,' ');
    text=text.replace(/(?:^|\s)hd(?=\s|$)/giu,' ');
    text=text.replace(/\s-\s*[a-z0-9]{2,15}\s*$/giu,' ');
    text=text.replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    if(part)text=(text+' '+part).trim();
    return /\p{L}/u.test(text)&&text.length>=6?text:'';
  }
  function keepHighestResolution(rows){
    const drop=new Set(),groups=new Map();
    rows.forEach((row,index)=>{
      const meta=unreadVersionMeta(row);const eff=row.source==='1337x'?gxt245Own(row):null;const key=meta.key;if(!key)return;
      const list=groups.get(key)||[];list.push({row,index,res:meta.resolution,eff});groups.set(key,list);
    });
    for(const list of groups.values()){
      if(list.length<2)continue;
      const best=Math.max(...list.map(x=>x.res));
      const ranked=[...list].sort((a,b)=>b.res-a.res||(b.eff?.sizeBytes||gxt236RowSize(b.row))-(a.eff?.sizeBytes||gxt236RowSize(a.row))||a.index-b.index);
      const keep=ranked.find(item=>best<=0||item.res===best)||ranked[0];
      for(const item of list)if(item!==keep)drop.add(item.row);
    }
    return rows.filter(row=>!drop.has(row));
  }
  const gxt245OriginalRows=new WeakMap(),gxt245NativePlans=new Map(),gxt246HiddenDisplay=new WeakMap();
  let gxt245Walk=null,gxt245WalkTimer=0,gxt245NativeBusy=false,gxt245TouchAt=0,gxt245LastPaint=0;
  function gxt245PageIdentity(raw){
    try{const u=new URL(raw),m=u.pathname.match(/^(\/(?:sort-search|search|cat|category|trending|popular|top-100)\/.+?)\/(\d+)\/?$/i);if(!m||!/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname))return null;
      const page=Number(m[2]);if(!Number.isSafeInteger(page)||page<1)return null;
      // Keep individual search/sort scopes separate; mirrors share work identities only.
      return {page,scope:JSON.stringify([u.hostname.toLowerCase(),decodeURIComponent(m[1]),[...u.searchParams].sort()]),prefix:m[1],url:u.href};
    }catch{return null;}
  }
  function gxt245PageStore(scope){return 'gxt245-pages:'+scope;}
  function gxt245ReadPages(scope){
    try{
      const old=GM_getValue(gxt245PageStore(scope),null);
      if(!old)return {identityVersion:247,pages:{},done:false,next:'',count:0};
      if(old.identityVersion===247)return old;
      return {...old,identityVersion:247,pages:{},legacyPages:old.pages||{},unresolved:0};
    }catch{return {identityVersion:247,pages:{}};}
  }
  function gxt245IndexScanPage(url,rows,storeNative=true,nextUrl=''){
    const p=gxt245PageIdentity(url);if(!p)return;
    if(storeNative)for(const row of rows)gxt245RecordNative(row);
    const old=gxt245ReadPages(p.scope),ids=rows.map(gxt245WorkId).filter(Boolean),head=rows.map(x=>String(x.id)).join(',');
    const changed=p.page===1&&old.head&&head!==old.head;
    const legacyPages={...(changed?{}:old.legacyPages)};delete legacyPages[p.page];
    const pages={...(changed?{}:old.pages),[p.page]:ids},releaseIds={...(changed?{}:old.releaseIds),[p.page]:rows.map(x=>String(x.id))},nextByPage={...(changed?{}:old.nextByPage)};
    const following=gxt245PageIdentity(nextUrl);nextByPage[p.page]=following&&following.scope===p.scope&&following.page===p.page+1?nextUrl:'';
    try{GM_setValue(gxt245PageStore(p.scope),{...old,identityVersion:247,pages,legacyPages,releaseIds,nextByPage,next:changed?'':old.next,head:p.page===1?head:old.head});}catch{}
  }
  function gxt245Next(doc,url){
    const p=gxt245PageIdentity(url);if(!p)return '';
    for(const a of doc.querySelectorAll('a[rel~="next"][href],.pagination a[href],.pager a[href],a.next[href],li.next a[href]')){
      try{const href=new URL(a.getAttribute('href'),url).href,n=gxt245PageIdentity(href);if(n&&n.scope===p.scope&&n.page===p.page+1)return href;}catch{}
    }return '';
  }
  function gxt245NativeRows(){
    const result=[];
    for(const tr of document.querySelectorAll('table.table-list tbody tr')){
      if(isOwnPreviewRow(tr))continue;
      let row=gxt245OriginalRows.get(tr);
      if(!row){const d=previewDetail(tr);if(!d)continue;
        row={source:'1337x',region:'en',id:d.id,url:d.url,title:(d.title.dataset.gxtOriginalTitle||d.title.textContent).trim(),date:tr.querySelector('td.coll-date')?.textContent.trim()||'',size:tr.querySelector('td.size')?.textContent.trim()||'',seeds:tr.querySelector('td.seeds')?.textContent.trim()||''};
        gxt245OriginalRows.set(tr,row);
      }
      result.push({tr,row});
    }return result;
  }
  function gxt245PaintBadge(row,item,best){
    const title=row.querySelector('.gxt-item-title,.gxt-readable-title,td.name a[data-gxt-href],td.name a[href*="/torrent/"]');
    if(!title)return;
    let badge=row.querySelector('[data-gxt245-quality]');
    const original=titleResolution(item?.title),res=best?.value&&best.res>original?best.res:0;
    if(!res){badge?.remove();return;}
    if(!badge){badge=document.createElement('span');badge.dataset.gxt245Quality='1';badge.dataset.gxtTitleSkip='1';badge.style.cssText='display:inline-block;margin:4px 6px;padding:3px 8px;border-radius:6px;color:#166534;background:#dcfce7;font:700 12px/1.3 system-ui,sans-serif;pointer-events:none';title.insertAdjacentElement('afterend',badge);}
    const label='已补 '+res+'P';if(badge.textContent!==label)badge.textContent=label;
  }
  function gxt245ReplaceNative(tr,best){
    const d=previewDetail(tr),target=best?.native;if(!d||!target||d.id===String(target.id))return false;
    // Do not replace a row currently being viewed or fetched. Reopening/refresh
    // reconciles it; never leave old preview or magnet attached to a new title.
    if(tr.classList.contains('gxt-func-open')||tr.classList.contains('gxt-row-open')||tr.classList.contains('gxt-force-pic')||previewSession?.running||previewSession&&!previewSession.stopped&&previewSession.index<previewSession.items.length)return false;
    const u=new URL(target.url),href=new URL(u.pathname,location.origin).href;
    for(const el of tr.querySelectorAll('[data-gxt-115-slot],[data-gxt-row-tools],[data-gxt-inline-preview],.gxt-preview-gallery,img.gxt-row-pic,[data-gxt-magnet-state],[data-gxt245-quality],[data-gxt-rescue-toggle],[data-gxt-rescue]'))el.remove();
    if(isOwnPreviewRow(tr.nextElementSibling))tr.nextElementSibling.remove();
    // Old inline native magnets and torrent-file links point to the old release.
    for(const a of tr.querySelectorAll('a[href^="magnet:"],a[href*=".torrent"],[data-magnet],[data-clipboard-text]'))a.remove();
    d.title.textContent=target.title;d.title.dataset.gxtOriginalTitle=target.title;d.title.setAttribute('data-gxt-href',href);d.title.removeAttribute('href');d.title.removeAttribute('title');d.title.removeAttribute('data-gxt-title-colors');
    for(const [selector,value] of [['td.size',target.size],['td.coll-date',target.date],['td.seeds',target.seeds],['td.leeches',''],['td.uploader','']]){const el=tr.querySelector(selector);if(el)el.textContent=String(value??'');}
    delete tr.dataset.gxtReady;delete tr.dataset.gxt115Watch;nativeRows.delete(tr);nativeRows.delete(d.cell);
    const info={card:d.cell,url:href,title:target.title,known:true,titleEl:d.title};
    listRowInfo.set(tr,info);listRowInfo.set(d.cell,info);listRowInfo.set(d.title,info);
    tr.dataset.gxt245Replacement=target.id;return true;
  }
  function gxt246SetHidden(row,hidden){
    if(!row)return;
    if(hidden){
      if(!gxt246HiddenDisplay.has(row))gxt246HiddenDisplay.set(row,[row.style.getPropertyValue('display'),row.style.getPropertyPriority('display')]);
      if(row.getAttribute('data-gxt-res-hidden')!=='1')row.setAttribute('data-gxt-res-hidden','1');if(row.style.getPropertyValue('display')!=='none'||row.style.getPropertyPriority('display')!=='important')row.style.setProperty('display','none','important');
    }else{
      if(row.hasAttribute('data-gxt-res-hidden'))row.removeAttribute('data-gxt-res-hidden');const old=gxt246HiddenDisplay.get(row);
      if(old){if(row.style.getPropertyValue('display')==='none'&&row.style.getPropertyPriority('display')==='important'){if(old[0])row.style.setProperty('display',old[0],old[1]);else row.style.removeProperty('display');}gxt246HiddenDisplay.delete(row);}
    }
  }
  function gxt246SetGroupHidden(tr,hidden){
    gxt246SetHidden(tr,hidden);if(isOwnPreviewRow(tr.nextElementSibling))gxt246SetHidden(tr.nextElementSibling,hidden);
  }
  let gxt247View=null,gxt247Migration=null,gxt247GlobalJob=null;
  const gxt247Finished=new Set();
  function gxt247Busy(){
    return document.hidden||root?.style.display==='flex'||scanning||foreignLease()||gxt242Foreground||detailFlight.size||previewSession?.running||Date.now()-gxt245TouchAt<1200||Date.now()-gxt242LastTouch<1200;
  }
  function gxt247StatusText(state,phase,hidden,page){
    const count=Object.keys(state.pages||{}).filter(n=>Number(n)>=1&&Number(n)<=10).length;
    const base='去重 · 本页隐藏 '+hidden+' 条';
    if(!page)return base+' · 仅本页';
    if(phase==='migrating')return base+' · 整理历史索引 '+count+' 页';
    if(phase==='verify')return base+' · 需验证 · 已索引 '+count+' 页';
    if(phase==='failed')return base+' · 索引未完成 · '+count+' 页';
    if(phase==='paused')return base+' · 暂停 · '+count+'/10 页';
    if(phase==='reading'||phase==='waiting')return base+' · 索引中 '+count+'/10 页';
    if(state.done){
      const historical=Math.max(count,Math.min(10,Number(state.count)||0));
      return base+' · '+(phase==='complete'?'已完成':'已缓存')+' '+historical+' 页'+(count<historical?' · 本次核对 '+count+' 页':'')+(state.unresolved?' · 部分旧记录未恢复':'');
    }
    return base+' · 已索引 '+count+' 页'+(page!==1?' · 首页可继续索引':'');
  }
  function gxt247RenderStatus(phase=''){
    const v=gxt247View;if(!v||typeof document.querySelector!=='function')return;
    const table=document.querySelector('table.table-list');if(!table)return;
    const page=v.page,state=page?gxt245ReadPages(page.scope):{pages:{}};
    if(!phase)phase=Object.keys(state.legacyPages||{}).length?'migrating':page&&gxt245Walk&&gxt245Walk.scope===page.scope?gxt245Walk.phase||'waiting':state.retryAt>Date.now()?(state.failure==='VERIFY'?'verify':'failed'):gxt247Finished.has(page?.scope)?'complete':'';
    let bar=document.getElementById('gxt247-dedupe-status');
    if(!bar){bar=document.createElement('div');bar.id='gxt247-dedupe-status';bar.style.cssText='box-sizing:border-box;width:100%;padding:7px 10px;margin:6px 0;border-radius:8px;background:#e6f8ef;color:#20543e;font:600 12px/1.45 system-ui,sans-serif;overflow-wrap:anywhere';table.before(bar);}
    let label=bar.querySelector('span');if(!label){label=document.createElement('span');label.setAttribute('role','status');bar.append(label);}
    const text=gxt247StatusText(state,phase,v.hidden,page?.page);if(label.textContent!==text)label.textContent=text;
    let retry=bar.querySelector('button');
    if(page?.page===1&&(phase==='failed'||phase==='verify')){
      if(!retry){retry=document.createElement('button');retry.type='button';retry.textContent='重试';retry.style.cssText='margin-left:8px;padding:3px 8px;border:1px solid #b9dcc8;border-radius:6px;background:#fff;color:#20543e;font:inherit';bar.append(retry);}
      retry.onclick=e=>{e.preventDefault();e.stopPropagation();const p=gxt245PageIdentity(location.href);if(p?.scope!==page.scope)return;
        try{GM_setValue(gxt245PageStore(p.scope),{...gxt245ReadPages(p.scope),retryAt:0,failure:''});gxt233VerifyCooldown.delete(location.origin);gxt245LastPaint=0;gxt245PaintNative();}catch{}
      };
    }else retry?.remove();
    const color=phase==='failed'||phase==='verify'?'#9a3412':'#20543e';if(bar.style.color!==color)bar.style.color=color;
  }
  function gxt247MigrateScope(page){
    if(!page||gxt247Migration?.scope===page.scope)return;
    const initial=gxt245ReadPages(page.scope);if(!Object.keys(initial.legacyPages||{}).length)return;
    const job={scope:page.scope,url:location.href,index:0,n:0,ids:null,result:[],lost:0};gxt247Migration=job;
    const tick=()=>{
      if(gxt247Migration!==job||job.url!==location.href){if(gxt247Migration===job)gxt247Migration=null;return;}
      if(gxt247Busy()){gxt247RenderStatus('migrating');setTimeout(tick,1000);return;}
      const state=gxt245ReadPages(job.scope),legacy=state.legacyPages||{};
      if(!job.ids||legacy[job.n]?.join('|')!==job.ids.join('|')){
        const n=Object.keys(legacy).map(Number).sort((a,b)=>a-b)[0];
        if(!n){gxt247Migration=null;gxt245LastPaint=0;gxt245PaintNative();return;}
        job.n=n;job.ids=legacy[n]||[];job.index=0;job.result=[];job.lost=0;
      }
      for(let i=0;i<20&&job.index<job.ids.length;i++,job.index++){
        const id=gxt247AdoptLegacy(job.ids[job.index]);if(id)job.result.push(id);else job.lost++;
      }
      if(job.index>=job.ids.length){
        const latest=gxt245ReadPages(job.scope),pending={...(latest.legacyPages||{})};
        if(pending[job.n]?.join('|')===job.ids.join('|')){
          delete pending[job.n];const pages={...(latest.pages||{})};if(!Object.hasOwn(pages,job.n))pages[job.n]=job.result;
          try{GM_setValue(gxt245PageStore(job.scope),{...latest,pages,legacyPages:pending,unresolved:(latest.unresolved||0)+job.lost});}catch{gxt247Migration=null;return;}
        }
        job.ids=null;
        // Refresh the visible representatives only at page boundaries, not for every old record.
        gxt245LastPaint=0;gxt245PaintNative();
      }
      gxt247RenderStatus();setTimeout(tick,150);
    };
    setTimeout(tick,100);
  }
  function gxt247MigrateGlobal(){
    if(gxt247GlobalJob||typeof GM_listValues!=='function')return;
    try{if(GM_getValue('gxt247-old-index-converted',false))return;}catch{return;}
    gxt247GlobalJob={keys:null,index:0};
    const tick=()=>{
      const job=gxt247GlobalJob;if(!job)return;
      if(gxt247Busy()||gxt247Migration||gxt245Walk?.controller){setTimeout(tick,1200);return;}
      try{if(!job.keys)job.keys=GM_listValues().filter(k=>k.startsWith('gxt245-best:'));}catch{gxt247GlobalJob=null;return;}
      const want=gxt247View?.ids;let affected=false;
      for(let i=0;i<24&&job.index<job.keys.length;i++,job.index++){
        const id=gxt247AdoptLegacy(job.keys[job.index].slice('gxt245-best:'.length));if(id&&want?.has(id))affected=true;
      }
      if(affected){gxt245LastPaint=0;gxt245PaintNative();}
      if(job.index>=job.keys.length){try{GM_setValue('gxt247-old-index-converted',true);}catch{}gxt247GlobalJob=null;return;}
      setTimeout(tick,250);
    };setTimeout(tick,700);
  }
  function gxt245PaintNative(){
    if(/^\/torrent\//i.test(location.pathname)||gxt245NativeBusy||Date.now()-gxt245LastPaint<500)return;
    gxt245NativeBusy=true;gxt245LastPaint=Date.now();
    try{
      const items=gxt245NativeRows();if(!items.length)return;
      const page=gxt245PageIdentity(location.href),scope=page?.scope||location.href;
      let memo=gxt245NativePlans.get(scope),signature=items.map(x=>x.row.id).join(',');
      if(!memo||memo.signature!==signature){
        // Incorporate already stored library entries for these exact works only.
        const wanted=new Set(items.map(x=>gxt245WorkId(x.row)).filter(Boolean));
        try{for(const row of Object.values(loadState().items||{})){if(row.source==='1337x'&&!row.monitorReview&&wanted.has(gxt245WorkId(row)))gxt245RecordNative(row);}}catch{}
        for(const {row} of items){gxt245RecordNative(row);const k=gxt228Key(row,'magnet'),cached=k&&GM_getValue(GXT236_PREFIX+k,null);if(cached)gxt245RecordSupplement(k,cached);}
        if(page)gxt245IndexScanPage(location.href,items.map(x=>x.row),false,gxt245Next(document,location.href));
        memo={signature};gxt245NativePlans.set(scope,memo);
      }
      const state=page?gxt245ReadPages(page.scope):{pages:{}},plans=gxt245PagePlan(state.pages,page?.page||1,items.map(x=>x.row)),groups=new Map();
      for(let i=0;i<items.length;i++){
        const plan=plans[i],item=items[i],id=plan.id||'row:'+i;
        const group=groups.get(id)||[];group.push({...item,plan});groups.set(id,group);
      }
      let changed=false;
      for(const group of groups.values()){
        const first=group[0],best=gxt245Best(first.row);
        const active=group.find(({tr})=>tr.classList.contains('gxt-func-open')||tr.classList.contains('gxt-row-open'));
        let keep=null;
        if(!first.plan.hidden||active){
          keep=active||first;
          if(best?.native&&!active){
            const current=previewDetail(first.tr);
            if(current?.id!==String(best.native.id)&&!gxt245ReplaceNative(first.tr,best)){
              // Preview/touch activity can temporarily block replacement. Keep the actual best
              // available native row instead of hiding it and leaving a worse representative.
              keep=group.find(({tr})=>previewDetail(tr)?.id===String(best.native.id))||
                [...group].sort((a,b)=>gxt245Compare(gxt245NativeRecord(b.row),gxt245NativeRecord(a.row)))[0];
            }
          }
        }
        for(const item of group){
          const hidden=item!==keep,was=item.tr.getAttribute('data-gxt-res-hidden')==='1';
          if(was!==hidden)changed=true;
          gxt246SetGroupHidden(item.tr,hidden);
          if(!hidden){
            const actual=previewDetail(item.tr),title=actual?.title.textContent||item.row.title;
            // A badge describes the actual adopted supplement, never a native-only candidate.
            gxt245PaintBadge(item.tr,{title},best);
          }
        }
      }
      if(changed&&typeof initNativeListBatches==='function')initNativeListBatches();
      gxt247View={page,ids:new Set(groups.keys()),hidden:items.filter(x=>x.tr.getAttribute('data-gxt-res-hidden')==='1').length};
      if(page&&Object.keys(state.legacyPages||{}).length)gxt247MigrateScope(page);
      else if(page?.page===1&&!state.done)gxt245StartWalk(page,state);
      gxt247RenderStatus();gxt247MigrateGlobal();
    }finally{gxt245NativeBusy=false;}
  }
  function gxt245StartWalk(page,state){
    if(gxt245Walk?.scope===page.scope||state.retryAt>Date.now()||Object.keys(state.legacyPages||{}).length)return;
    if(gxt245Walk){gxt245Walk.controller?.abort();gxt245Walk=null;clearTimeout(gxt245WalkTimer);}
    // Continue at the first unindexed page using actual pagination links.
    let covered=1;while(covered<10&&Object.hasOwn(state.pages||{},covered+1))covered++;
    if(covered>=10||Object.hasOwn(state.nextByPage||{},covered)&&!state.nextByPage[covered]){
      try{GM_setValue(gxt245PageStore(page.scope),{...state,done:true,next:'',count:Math.max(covered,state.count||0)});gxt247Finished.add(page.scope);gxt247RenderStatus('complete');}catch{}return;
    }
    const next=state.nextByPage?.[covered]||(covered===1?gxt245Next(document,location.href):state.next);
    const nextPage=gxt245PageIdentity(next);
    if(!nextPage||nextPage.scope!==page.scope||nextPage.page!==covered+1||nextPage.page>10)return;
    gxt245Walk={scope:page.scope,location:location.href,next,controller:null,phase:'waiting'};
    const wake=(ms=1250)=>{clearTimeout(gxt245WalkTimer);gxt245WalkTimer=setTimeout(()=>void tick(),ms);};
    const tick=async()=>{
      const job=gxt245Walk;if(!job||job.scope!==page.scope)return;
      if(job.location!==location.href){gxt245Walk=null;return;}
      if(gxt247Busy()){job.phase='paused';gxt247RenderStatus('paused');wake();return;}
      const controller=new AbortController();job.controller=controller;job.phase='reading';gxt247RenderStatus('reading');
      const current=gxt245PageIdentity(job.next);if(!current||current.page>10){gxt245Walk=null;job.controller=null;return;}
      try{
        // Another tab or ordinary monitoring may already have indexed this page.
        const cached=gxt245ReadPages(job.scope);
        if(cached.done){gxt245Walk=null;gxt245LastPaint=0;gxt245PaintNative();gxt247RenderStatus();return;}
        if(Object.hasOwn(cached.pages||{},current.page)&&Object.hasOwn(cached.nextByPage||{},current.page)){
          const following=cached.nextByPage[current.page],next=gxt245PageIdentity(following);
          if(!following||current.page>=10){
            GM_setValue(gxt245PageStore(job.scope),{...cached,done:true,next:'',count:Math.max(cached.count||0,current.page)});
            gxt245Walk=null;gxt247Finished.add(job.scope);gxt245LastPaint=0;gxt245PaintNative();return;
          }
          if(next?.scope===job.scope&&next.page===current.page+1){job.next=following;job.phase='waiting';gxt247RenderStatus('waiting');wake(100);return;}
        }
        const response=await fetchHtml(job.next,false,false,controller.signal),actual=gxt245PageIdentity(response.url);
        if(job.location!==location.href||gxt245Walk!==job){if(gxt245Walk===job)gxt245Walk=null;return;}
        if(controller.signal.aborted){job.phase='paused';gxt247RenderStatus('paused');wake();return;}
        if(!actual||actual.scope!==job.scope||actual.page!==current.page)throw new RequestError('跨页索引地址变化',job.next,'SEARCH_REDIRECT');
        const rows=parse1337(response.doc,response.url);
        if(rows.unparsedRows||!rows.length)throw new RequestError('列表未完整识别',job.next,'PARSE');
        const before=gxt245ReadPages(job.scope),same=before.releaseIds?.[current.page-1]||[],ids=rows.map(x=>String(x.id));
        if(ids.length&&ids.length===same.length&&ids.every((id,i)=>id===same[i]))throw new RequestError('后续页重复',job.next,'PARSE');
        const following=gxt245Next(response.doc,response.url);gxt245IndexScanPage(response.url,rows,true,following);
        const stored=gxt245ReadPages(job.scope),done=current.page>=10||!following;
        GM_setValue(gxt245PageStore(job.scope),{...stored,next:done?'':following,done,retryAt:0,failure:'',count:current.page});
        if(done){gxt245Walk=null;gxt247Finished.add(job.scope);gxt245LastPaint=0;gxt245PaintNative();gxt247RenderStatus('complete');return;}
        job.next=following;job.phase='waiting';
        if(rows.some(r=>gxt247View?.ids.has(gxt245WorkId(r)))){gxt245LastPaint=0;gxt245PaintNative();}
        gxt247RenderStatus('waiting');wake(1250);
      }catch(e){
        if(controller.signal.aborted){job.phase='paused';gxt247RenderStatus('paused');wake();return;}
        const stored=gxt245ReadPages(job.scope);
        try{GM_setValue(gxt245PageStore(job.scope),{...stored,next:job.next,failure:e?.code==='VERIFY'?'VERIFY':'FAILED',retryAt:Date.now()+86400000});}catch{}
        gxt245Walk=null;gxt247RenderStatus(e?.code==='VERIFY'?'verify':'failed');
      }finally{job.controller=null;}
    };
    wake();
  }
  function hideLowerResolutionDuplicates(){
    if(/^\/(?:torrent|view|v)\//i.test(location.pathname))return;
    if(isEnSite()){gxt245PaintNative();return;}
    for(const el of document.querySelectorAll('[data-gxt-res-hidden]'))el.removeAttribute('data-gxt-res-hidden');
    const units=[];
    if(isEnSite()){
      for(const tr of document.querySelectorAll('table.table-list tbody tr')){
        if(isOwnPreviewRow(tr))continue;
        const titleEl=tr.querySelector('td.name a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])')||tr.querySelector('a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])');const title=titleEl?.dataset.gxtOriginalTitle||titleEl?.textContent||'';
        if(title)units.push({el:tr,title,seeds:Number(tr.querySelector('td.seeds')?.textContent)||0,preview:tr.nextElementSibling});
      }
    }else if(isSukebeiSite()){
      for(const tr of document.querySelectorAll('table.torrent-list tbody tr')){
        const a=gxt231SukebeiTitle(tr);
        if(!a)continue;
        units.push({el:tr,title:a.getAttribute('title')||a.textContent||'',seeds:Number(tr.querySelector('td:nth-child(6)')?.textContent)||0});
      }
    }else if(isJpSite()){
      for(const card of document.querySelectorAll('.movie-list .item')){
        const title=card.querySelector('.video-title')?.textContent||'';
        if(title)units.push({el:card,title,seeds:0});
      }
    }else if(isFc2dbSite()){
      for(const card of document.querySelectorAll('.gxt-jp-card')){
        const title=card.querySelector('.product__item__text h5,.title,.video-title')?.textContent||'';
        if(title)units.push({el:card,title,seeds:0});
      }
    }
    const groups=new Map();
    for(const unit of units){
      const region=isEnSite()?'en':'jp';
      const date=(unit.el.querySelector('td.coll-date,td:nth-child(5),.meta,time,.date')?.textContent||'').trim();
      const meta=computeUnreadVersionMeta({title:unit.title,region,date});const key=meta.key;if(!key)continue;
      const list=groups.get(key)||[];list.push({...unit,res:meta.resolution,size:gxt236Size(unit.el.querySelector('td.size,td.coll-4,td:nth-child(4)')?.textContent||'')});groups.set(key,list);
    }
    for(const list of groups.values()){
      if(list.length<2)continue;
      const best=Math.max(...list.map(x=>x.res));
      const pool=best>0?list.filter(x=>x.res===best):list;
      const keep=[...pool].sort((a,b)=>b.size-a.size||b.seeds-a.seeds)[0];
      for(const item of list){
        if(item===keep)continue;
        item.el.setAttribute('data-gxt-res-hidden','1');
        if(item.preview&&isOwnPreviewRow(item.preview))item.preview.setAttribute('data-gxt-res-hidden','1');
      }
    }
  }
  function titleSegments(text,patterns,region){
    const hits=[];
    const date=/(?:\d{4}|\d{2})[.\/_\s-](?:1[0-2]|0?[1-9])[.\/_\s-](?:3[01]|[12]\d|0?[1-9])(?!\d)/g;
    const add=(start,end,kind,inferred=false)=>{
      if(start>=end||hits.some(h=>start<h.end&&end>h.start))return;
      hits.push({start,end,kind,inferred});
    };
    for(const m of text.matchAll(date)){
      const a=m.index,z=a+m[0].length;
      if(!/\d/.test(text[a-1]||'')&&!/\d/.test(text[z]||''))add(a,z,'date');
    }
    for(const p of patterns){
      if(p.region!==region)continue;
      p.re.lastIndex=0;
      for(const m of text.matchAll(p.re)){
        const a=m.index,z=a+m[0].length;
        if(region==='en'&&(/[\p{L}\p{N}]/u.test(text[a-1]||'')||/[\p{L}\p{N}]/u.test(text[z]||'')))continue;
        add(a,z,p.kind);
      }
    }
    // Common release naming template:
    //   BrandOrSeries YY MM DD GivenName FamilyName remaining title...
    // Recognized local names take precedence. With a clear series/date
    // prefix, infer only the first plausible two-word name after the date.
    // This is a title-format heuristic, not authoritative cast metadata.
    if(region==='en'){
      const dateHit=hits.find(h=>h.kind==='date'&&h.start>0&&h.start<=70);
      if(dateHit){
        const prefix=text.slice(0,dateHit.start).trim().replace(/[\s._/\-]+$/,'');
        const normalizedPrefix=prefix.replace(/[^\p{L}\p{N}]/gu,'');
        const compactPrefix=prefix.length<=48&&prefix.split(/[\s._-]+/).length<=5&&/^[\p{L}\p{N}][\p{L}\p{N} ._&'’-]*$/u.test(prefix)&&/\p{L}/u.test(normalizedPrefix);
        const knownSeries=hits.find(h=>h.kind==='series'&&h.start===text.indexOf(prefix)&&/^[\s._/\-]*$/.test(text.slice(h.end,dateHit.start)));
        if(!knownSeries&&compactPrefix)add(text.indexOf(prefix),text.indexOf(prefix)+prefix.length,'series',true);
        if(knownSeries||compactPrefix){
          const stop=new Set(['the','a','an','and','with','without','for','from','to','in','on','at','by','of','my','your','his','her','our','their','this','that','new','best','episode','season','part','chapter','official','full','video','clip','trailer','preview','scene','sample','exclusive','special','uncensored']);
          const junk=t=>/^(?:hd|sd|fhd|uhd|xxx|mp4|mkv|web|webrip|bluray|hevc|avc|h264|h265|x264|x265|hdr|dv|p2p|xc|aac|internal|repack|proper|srt|sub|subs|1080p|720p|2160p|480p|4k|8k|\d{3,4}p)$/i.test(t);
          const isName=t=>/^[\p{L}][\p{L}'’]{1,24}$/u.test(t)&&!stop.has(t.toLowerCase())&&!junk(t);
          const tokenRe=/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu;
          const tail=text.slice(dateHit.end);
          const names=[];let begin=-1,end=-1,m;
          while((m=tokenRe.exec(tail))){
            const tok=m[0];
            if(tok.length<2){if(names.length)break;continue;}
            if(junk(tok)||/^\d+$/.test(tok)||(stop.has(tok.toLowerCase())&&!names.length)){if(names.length)break;continue;}
            if(!isName(tok)){if(names.length)break;continue;}
            if(!names.length)begin=dateHit.end+m.index;
            names.push(tok);
            end=dateHit.end+m.index+tok.length;
            if(names.length===3)break;
          }
          if(names.length&&begin>=0&&!hits.some(h=>!h.inferred&&begin<h.end&&end>h.start)){
            hits.push({start:begin,end,kind:'person',inferred:true});
          }
        }
      }
    }
    for(const m of text.matchAll(/\b(?:4320|2160|1440|1080|720|576|540|480|360)\s*[pi]\b|\b(?:8k|4k|uhd|fhd)\b/giu))add(m.index,m.index+m[0].length,'res');
    const out=[];let pos=0;
    for(const hit of hits.sort((a,b)=>a.start-b.start)){
      if(pos<hit.start)out.push({text:text.slice(pos,hit.start),kind:''});
      out.push({text:text.slice(hit.start,hit.end),kind:hit.kind,...(hit.inferred?{inferred:true}:{})});pos=hit.end;
    }
    if(pos<text.length)out.push({text:text.slice(pos),kind:''});
    return out;
  }
  function decorateTitle(anchor,patterns,region){
    if(!anchor||anchor.getAttribute('data-gxt-title-colors'))return;
    anchor.setAttribute('data-gxt-title-colors','1');
    anchor.classList.add('gxt-readable-title');
    if(!anchor.childNodes)return;
    const nodes=[];let all='';
    // Original content can already be divided into multiple spans by another
    // script. Match the combined title, while preserving its DOM and handlers.
    const collect=node=>{
      for(const child of [...node.childNodes]){
        if(child.nodeType===3){
          const value=child.nodeValue||'';
          if(value){nodes.push({node:child,start:all.length,end:all.length+value.length});all+=value;}
        }else if(child.nodeType===1&&!/^(?:SVG|I|IMG|BUTTON|SCRIPT|STYLE)$/i.test(child.tagName)&&!String(child.className||'').includes('gxt-title-')&&!String(child.className||'').includes('gxt-unread-flag'))collect(child);
      }
    };
    collect(anchor);
    const ranges=[];let pos=0;
    for(const part of titleSegments(all,patterns,region)){
      ranges.push({start:pos,end:pos+part.text.length,kind:part.kind,inferred:!!part.inferred});pos+=part.text.length;
    }
    const colors={person:['#7e22ce','transparent'],series:['#1d4ed8','transparent'],date:['#64748b','transparent'],res:['#b45309','transparent']};
    for(const n of nodes){
      const parts=ranges.filter(r=>r.start<n.end&&r.end>n.start);
      if(!parts.some(r=>r.kind))continue;
      const fragment=document.createDocumentFragment();
      for(const r of parts){
        const value=all.slice(Math.max(r.start,n.start),Math.min(r.end,n.end));
        if(!r.kind){fragment.appendChild(document.createTextNode(value));continue;}
        const span=document.createElement('span');span.className='gxt-title-'+r.kind;span.textContent=value;
        if(r.inferred)span.setAttribute('title',r.kind==='person'?'按标题格式推断的姓名':'按标题格式推断的系列');
        span.style.setProperty('color',colors[r.kind][0],'important');
        span.style.setProperty('background-color',colors[r.kind][1],'important');
        if(r.kind==='res'){
          span.style.setProperty('font-size','14px','important');
          span.style.setProperty('font-weight','700','important');
          span.style.setProperty('background','none','important');
        }
        fragment.appendChild(span);
      }
      n.node.replaceWith(fragment);
    }
  }
  function rowSeedCount(row){
    const cell=row?.querySelector?.('td.seeds');
    if(!cell)return null;
    const raw=String(cell.textContent||'').replace(/[^\d]/g,'');
    return raw?Number(raw):null;
  }
  function rescueBits(titleEl){
    const text=String(titleEl?.textContent||'').replace(/\s+/g,' ').trim();
    const grab=sel=>[...new Set([...(titleEl?.querySelectorAll?.(sel)||[])].map(el=>String(el.textContent||'').replace(/\s+/g,' ').trim()).filter(Boolean))];
    let series=grab('.gxt-title-series'),people=grab('.gxt-title-person'),dates=grab('.gxt-title-date');
    const dateRe=/(?:\d{4}|\d{2})[.\/_\s-](?:1[0-2]|0?[1-9])[.\/_\s-](?:3[01]|[12]\d|0?[1-9])(?!\d)/;
    if(!dates.length){const m=text.match(dateRe);if(m)dates=[m[0].replace(/[._/]+/g,' ').replace(/\s+/g,' ').trim()];}
    if(!series.length&&dates.length){
      const at=text.search(dateRe);
      if(at>0){
        const prefix=text.slice(0,at).replace(/[\s._/\-]+$/,'').trim();
        if(prefix&&prefix.length<=48&&prefix.split(/[\s._-]+/).filter(Boolean).length<=5)series=[prefix];
      }
    }
    return {text,series,people,dates};
  }
  function defaultRescueKeyword(titleEl){
    const {text,series,people}=rescueBits(titleEl);
    const dated=rescueSeriesKeyword(titleEl,true);
    if(series.length)return dated;
    if(people.length)return people[0];
    const coded=filmCodeKey(text);
    if(coded.startsWith('fc2 '))return 'FC2-'+coded.slice(4);
    if(coded.startsWith('code ')){const raw=coded.slice(5),m=raw.match(/^([a-z]+)(\d+)$/i);return m?m[1].toUpperCase()+'-'+m[2]:raw.toUpperCase();}
    return text.replace(/\b(?:xxx|1080p|720p|2160p|4320p|4k|8k|uhd|fhd|x264|x265|h264|h265|hevc|mp4|mkv|webrip|bluray|hdrip)\b/ig,' ').replace(/\s+/g,' ').trim();
  }
  function rescueSeriesKeyword(titleEl,bare){
    const {series,dates}=rescueBits(titleEl);
    const word=[series[0],dates[0]||''].filter(Boolean).join(' ');
    return word||(bare?'':defaultRescueKeyword(titleEl));
  }
  function rescuePersonKeyword(titleEl){
    const bits=rescueBits(titleEl);
    if(bits.people.length)return bits.people[0];
    const series=bits.series[0]||'';
    const name=personAfterSeries(bits.text,series);
    if(!name||(series&&sameWatchName(name,series)))return '';
    return name;
  }
  // 1337 native in-site series/person search only. Never change generic release searches.
  function gxt225Date(text){
    const m=String(text||'').match(/(^|[^\d])((?:19|20)?\d{2}[.\/_\s-](?:1[0-2]|0?[1-9])[.\/_\s-](?:3[01]|[12]\d|0?[1-9]))(?!\d)/);
    return m?{start:m.index+m[1].length,end:m.index+m[0].length}:null;
  }
  function gxt225NameText(value){
    return String(value||'').normalize('NFKC').replace(/[._]+/g,' ').replace(/(?<=\p{L})-(?=\p{L})/gu,' ').replace(/\s+/g,' ').trim();
  }
  function gxt225Known(text,watchlist,cat){
    const hits=[],escRe=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    for(const e of watchlist||[]){
      if(e?.catId!==cat||!e.name)continue;
      for(const alias of new Set([e.name,e.keyword,e.sourceKeywords?.['1337']].filter(Boolean))){
        const parts=String(alias).trim().split(/[\s._-]+/).filter(Boolean);
        if(!parts.length)continue;
        const re=new RegExp(parts.map(escRe).join('[\\s._-]*'),'giu');
        for(const m of text.matchAll(re)){
          const start=m.index,end=start+m[0].length;
          if(/[\p{L}\p{N}]/u.test(text[start-1]||'')||/[\p{L}\p{N}]/u.test(text[end]||''))continue;
          hits.push({name:gxt225NameText(e.name),start,end});
        }
      }
    }
    const chosen=[];
    for(const h of hits.sort((a,b)=>a.start-b.start||b.end-a.end)){
      if(!chosen.some(x=>h.start<x.end&&h.end>x.start))chosen.push(h);
    }
    return chosen;
  }
  const GXT225_NAME_STOP=new Set(('a an the and or with without for from to in on at by of my your his her our their this that these those is are was were be been being has have had does do did can could will would wants want gets get got going goes back again new best first last episode season part chapter official full video clip trailer preview scene sample exclusive special uncensored xxx hd sd fhd uhd web webrip webdl bluray bdrip hdrip hevc avc hdr dv mp4 mkv avi mov aac x264 x265 h264 h265 p2p xc wrb internal repack proper srt sub subs bedroom bed audition morning evening night day fun story stories adventure adventures party date love kiss surprise beautiful lovely sexy busty redhead blonde brunette big small hot young mature real amazing wild welcome home house room office school vacation workout show time takes take makes make meets meet brings bring tries try enjoys enjoy loves likes plays play returns return arrives arrive begins begin goes comes come coming looking looks look shows show starts start finishes finish kisses enjoys interview interviews casting castingcall performance session solo duo double triple compilation collection complete release').split(' '));
  function gxt225GuessPerson(segment,explicitBoundary){
    const normalized=gxt225NameText(segment).replace(/^[\s:;–—-]+/,'');
    const words=[];let ended=false;
    for(const tok of normalized.split(/\s+/)){
      const clean=tok.replace(/^[('"“]+|[)'",;:!?“”]+$/g,'');
      if(!clean||GXT225_NAME_STOP.has(clean.toLowerCase())||!/^\p{L}[\p{L}'’]{0,29}$/u.test(clean)||((clean.length===1)&&(!words.length||!/^\p{Lu}$/u.test(clean)))){ended=true;break;}
      words.push(clean);if(words.length===4)break;
    }
    if(!words.length)return '';
    // A known or explicit boundary may support a three-part name; otherwise
    // avoid swallowing additional title words. The editable dialog is authoritative.
    return words.slice(0,words.length===3&&(explicitBoundary||ended)?3:2).join(' ');
  }
  function gxt225NativeWords(title,watchlist){
    const text=String(title||'').normalize('NFKC').replace(/\s+/g,' ').trim();
    const date=gxt225Date(text);
    const seriesHits=gxt225Known(text,watchlist,'en_series');
    let series='',tail='';
    if(date&&date.start>0){
      const prefix=text.slice(0,date.start).replace(/^[\s._/-]+|[\s._/-]+$/g,'');
      if(prefix.length<=80&&/\p{L}/u.test(prefix)&&!/(?:\b(?:1080p|720p|2160p|4k|xxx|mp4|mkv)\b)/i.test(prefix)){
        const known=seriesHits.find(h=>h.start===0&&/^[\s._/-]*$/.test(text.slice(h.end,date.start)));
        series=known?.name||gxt225NameText(prefix);
      }
      tail=text.slice(date.end);
    }else if(seriesHits[0]?.start===0){
      series=seriesHits[0].name;tail=text.slice(seriesHits[0].end);
    }else if(date){tail=text.slice(date.end);}
    const people=[],push=(name,position)=>{name=gxt225NameText(name);if(name&&!people.some(x=>x.name.toLowerCase()===name.toLowerCase()))people.push({name,position});};
    const searchText=tail||text;
    const known=gxt225Known(searchText,watchlist,'en_actress');
    for(const h of known)push(h.name,h.start);
    // Guess only from a dated or known-series prefix, not from arbitrary prose.
    if(tail){
      let head=tail.replace(/^[\s._:–—-]+/,'');
      const lead=tail.indexOf(head);
      const cut=head.search(/\s[-–—]\s|\s*\[[^\]]*\]|\s*\([^)]*\)|\b(?:1080p|720p|2160p|4320p|4k|8k|xxx|mp4|mkv|x264|x265|hevc|webrip)\b/i);
      const bounded=cut>=0;
      if(bounded)head=head.slice(0,cut);
      const splitter=/\s*(?:[,;&+/]|\band\b)\s*/gi;
      const segments=[];let start=0;
      for(const m of head.matchAll(splitter)){segments.push({text:head.slice(start,m.index),start,explicit:true});start=m.index+m[0].length;}
      segments.push({text:head.slice(start),start,explicit:bounded||segments.length>0});
      // Stop guessing at the first ambiguous segment; known names are already kept.
      for(const seg of segments){
        const trim=seg.text.trim(),pos=lead+seg.start+seg.text.indexOf(trim);
        if(!trim)continue;
        const exact=known.find(h=>h.start===pos);
        if(exact)continue;
        const guessed=gxt225GuessPerson(trim,seg.explicit);
        if(!guessed)break;
        const nextKnown=known.find(h=>h.start>=pos&&h.start<pos+trim.length);
        if(!nextKnown||nextKnown.start>=pos+guessed.length)push(guessed,pos);
        // Do not mistake later conjunctions in a scene description for cast separators.
        const remainder=gxt225NameText(trim).slice(guessed.length).trim();
        if(remainder)break;
      }
    }
    return {series,people:people.sort((a,b)=>a.position-b.position).map(x=>x.name)};
  }
  function gxt225NativeScope(item,kind){
    return (kind==='series'||kind==='person')&&isEnSite()&&nativeListPage()&&sourceFromUrl(item?.url||'')==='1337x'&&!item?.row?.closest?.('#gxt-root');
  }
  function gxt225CycleIndex(host,n){
    const raw=Number(host?.dataset?.gxt225NextPerson||0);
    return n?((Number.isSafeInteger(raw)&&raw>=0?raw:0)%n):0;
  }
  function gxt225PersonDialog(people,host){
    return new Promise(resolve=>{
      let i=gxt225CycleIndex(host,people.length);
      const {card,dismiss}=gxt221Modal('人物搜索 · 核对姓名',()=>resolve(null));
      const input=gxt221KeywordInput(people[i]||'');input.placeholder='未能准确识别时，请填写人名';card.append(input);
      const note=document.createElement('div');note.className='gxt-223-label';card.append(note);
      const line=document.createElement('div');line.className='gxt-221-grid';card.append(line);
      const update=()=>{note.textContent=people.length?('候选 '+(i+1)+' / '+people.length+' · 可手动修改'):'未能可靠识别，请手动输入';if(host&&people.length)host.dataset.gxt225NextPerson=String((i+1)%people.length);};
      if(people.length>1){const next=document.createElement('button');next.type='button';next.textContent='换下一个人名';next.addEventListener('click',()=>{i=(i+1)%people.length;input.value=people[i];update();});line.append(next);}
      const go=document.createElement('button');go.type='button';go.className='series';go.textContent='搜索';
      const finish=()=>{const word=input.value.replace(/\s+/g,' ').trim();if(!word)return toast('请填写人名');resolve(word);dismiss();};
      go.addEventListener('click',finish);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();finish();}});line.append(go);update();
    });
  }
  function paintNavTitles(){
    if(!bodyEl)return;
    let patterns=null;
    for(const el of bodyEl.querySelectorAll('.gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title')){
      if(el.getAttribute('data-gxt-title-colors'))continue;
      if(!patterns){try{patterns=titleMatchers(loadState().watchlist);}catch{patterns=[];}}
      const region=/[\u3040-\u30ff\u4e00-\u9fff]/.test(el.textContent||'')?'jp':'en';
      try{decorateTitle(el,patterns,region);}catch{}
    }
  }
  function askFrosted(options){
    const opts=typeof options==='string'?{value:options}:{...(options||{})};
    return new Promise(resolve=>{
      document.getElementById('gxt-rescue-ask')?.remove();
      const wrap=document.createElement('div');
      wrap.id='gxt-rescue-ask';
      wrap.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:flex-start;justify-content:center;padding:18vh 16px 16px;background:rgba(10,24,18,.28);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)';
      const card=document.createElement('form');
      card.style.cssText='width:min(440px,100%);padding:16px;border-radius:18px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.82);box-shadow:0 16px 40px rgba(18,70,51,.18);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)';
      const title=document.createElement('div');
      title.textContent=opts.title||'搜索关键字';
      title.style.cssText='color:#14944f;font:800 16px/1.3 system-ui,sans-serif;margin:0 0 10px';
      const finish=value=>{wrap.remove();resolve(value);};
      card.appendChild(title);
      if(opts.choices){
        const list=document.createElement('div');
        list.style.cssText='display:flex;flex-direction:column;gap:8px';
        for(const choice of opts.choices){
          const button=document.createElement('button');
          button.type='button';
          button.textContent=choice.label;
          button.style.cssText='box-sizing:border-box;min-height:44px;border-radius:999px;border:1px solid rgba(20,148,79,.35);background:rgba(255,255,255,.72);color:#14944f;font:700 15px system-ui,sans-serif';
          button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();finish(choice.id);});
          list.appendChild(button);
        }
        card.appendChild(list);
      }else{
        const input=document.createElement('input');
        input.type='text';
        input.value=opts.value||'';
        input.placeholder=opts.placeholder||'';
        input.setAttribute('enterkeyhint','done');
        input.style.cssText='box-sizing:border-box;width:100%;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid rgba(20,148,79,.35);background:#fff;color:#14382c;font:600 16px/1.4 system-ui,sans-serif;outline:none';
        card.appendChild(input);
        card.addEventListener('submit',event=>{
          event.preventDefault();event.stopPropagation();
          finish(input.value.replace(/\s+/g,' ').trim());
        });
        setTimeout(()=>{input.focus();input.select();},30);
      }
      const row=document.createElement('div');
      row.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px';
      const cancel=document.createElement('button');
      cancel.type='button';
      cancel.textContent='取消';
      const ok=document.createElement('button');
      ok.type='submit';
      ok.textContent=opts.choices?'取消':(opts.ok||'确定');
      const pill='box-sizing:border-box;min-height:42px;border-radius:999px;font:700 15px system-ui,sans-serif';
      cancel.style.cssText=pill+';border:1px solid rgba(20,148,79,.35);background:rgba(255,255,255,.72);color:#14944f';
      ok.style.cssText=pill+';border:0;background:#14944f;color:#fff';
      if(opts.choices)ok.addEventListener('click',event=>{event.preventDefault();finish(null);});
      cancel.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();finish(null);});
      wrap.addEventListener('click',event=>{if(event.target===wrap)finish(null);});
      card.addEventListener('click',event=>event.stopPropagation());
      row.append(cancel,ok);
      card.appendChild(row);
      wrap.appendChild(card);
      (document.documentElement||document.body).appendChild(wrap);
    });
  }
  function askRescueKeyword(current,title){
    return new Promise(resolve=>{
      const {card,dismiss}=gxt221Modal(title||'搜索关键字',()=>resolve(null));
      const input=gxt221KeywordInput(current||'');card.append(input);
      const list=document.createElement('div');list.className='gxt-221-grid';
      const go=document.createElement('button');go.type='button';go.className='series';go.textContent='搜索';
      const finish=()=>{const word=input.value.replace(/\s+/g,' ').trim();if(!word)return toast('请填写关键词');resolve(word);dismiss();};
      go.addEventListener('click',finish);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();finish();}});
      list.append(go);card.append(list);
    });
  }
  function rescueGroups(item){
    const source=item?.source||sourceFromUrl(item?.url||'')||'';
    const scope=item?.region||searchScope(source,item?.row||item?.element);
    const links=configuredSearchSites(loadState(),loadCollection(),scope,item?.keys||[]);
    const external=links.map(l=>[l.name,'default',q=>referenceDestination(l,decodeURIComponent(q)),l.url]);
    const rows=[];for(let i=0;i<external.length;i+=3)rows.push(external.slice(i,i+3));
    if(source==='1337x'||(!source&&isEnSite())){
      const origin=isEnSite()?location.origin:'https://1337x.to';
      rows.push([['系列','series',q=>origin+'/search/'+q+'/1/'],['人物','person',q=>origin+'/search/'+q+'/1/']]);
    }else if(source==='avsox'||(!source&&isAvsoxSite())){
      const origin=isAvsoxSite()?location.origin:'https://avsox.shop';
      rows.push([['系列','series',q=>origin+'/cn/search/'+q],['人物','person',q=>origin+'/cn/search/'+q]]);
    }
    return rows;
  }
  function placeRescueSearch(item,slot){
    if(!slot)return;
    const host=item.row;
    const groups=rescueGroups(item);
    const key=groups.map(row=>row.map(entry=>entry[0]+'|'+(entry[3]||'')).join(',')).join('|');
    const sync=()=>{
      const open=host?.dataset?.gxtRescueOpen==='1';
      const box=slot.querySelector('[data-gxt-rescue]');
      const toggle=slot.querySelector('[data-gxt-rescue-toggle]');
      if(box){box.hidden=!open;box.style.setProperty('display',open?'flex':'none','important');}
      if(toggle)toggle.textContent=open?'收起':'搜索';
    };
    if(slot.dataset.gxtRescueSet===key&&slot.querySelector('[data-gxt-rescue-toggle]')){sync();return;}
    slot.dataset.gxtRescueSet=key;
    slot.querySelector('[data-gxt-rescue-toggle]')?.remove();
    slot.querySelector('[data-gxt-rescue]')?.remove();
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.setAttribute('data-gxt-rescue-toggle','1');
    toggle.style.cssText='box-sizing:border-box;flex:0 0 auto;min-height:36px;margin:0;padding:6px 16px;border:0;border-radius:16px;background:#eceff1;color:#111827;font:700 15px/1.2 system-ui,sans-serif;box-shadow:none';
    toggle.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      if(host)host.dataset.gxtRescueOpen=host.dataset.gxtRescueOpen==='1'?'':'1';
      sync();
    });
    const box=document.createElement('div');
    box.setAttribute('data-gxt-rescue','1');
    box.style.cssText='display:none;flex-direction:column;gap:8px;width:100%;box-sizing:border-box';
    const titleEl=()=>item.title?.nodeType===1?item.title:host?.querySelector?.('.gxt-avsox-title,.gxt-readable-title,a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"])');
    for(const row of groups){
      const line=document.createElement('div');
      line.style.cssText='display:grid;gap:8px;width:100%;margin:0;grid-template-columns:'+(row.length>=3?'1fr 1fr 1fr':'1fr 1fr');
      for(const [label,kind,urlOf] of row){
        const button=document.createElement('button');
        button.type='button';
        button.dataset.gxtKind=kind;
        button.textContent=label;
        const tone=kind==='series'?'background:#e7f6ec;color:#17803d':kind==='person'?'background:#f3e8ff;color:#7c3aed':'background:#e7f0ff;color:#2563eb';
        button.style.cssText='box-sizing:border-box;width:100%;min-height:42px;margin:0;padding:8px 10px;border:0;border-radius:16px;'+tone+';font:700 16px/1.2 system-ui,sans-serif;text-align:center;box-shadow:none';
        button.addEventListener('click',async event=>{
          event.preventDefault();event.stopPropagation();
          if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
          if(gxt225NativeScope(item,kind)){
            const title=titleEl()?.textContent||item.title||'';
            const words=gxt225NativeWords(title,loadState().watchlist);
            if(kind==='person')button.textContent=words.people.length>1?'人物 · '+words.people.length+' 人':'人物';
            const edited=kind==='person'?await gxt225PersonDialog(words.people,host):await askRescueKeyword(words.series,'系列搜索 · 不含日期');
            if(edited)openUrl(urlOf(encodeURIComponent(edited)));
            return;
          }
          const store='gxtRescue'+(kind==='default'?'Keyword':kind);
          const current=host?.dataset?.[store]||(kind==='series'?rescueSeriesKeyword(titleEl()):kind==='person'?rescuePersonKeyword(titleEl()):defaultRescueKeyword(titleEl()));
          const edited=await askRescueKeyword(current,label+' 搜索');
          if(edited===null)return;
          const keyword=edited;
          if(!keyword)return;
          if(host)host.dataset[store]=keyword;
          openUrl(urlOf(encodeURIComponent(keyword)));
        });
        line.appendChild(button);
      }
      box.appendChild(line);
    }
    (slot.querySelector('[data-gxt-115-main]')||slot).appendChild(toggle);
    slot.appendChild(box);
    if(!slot.closest('.gxt-pic-wrap,.movie-list'))slot.classList.add('gxt-rescue-card');
    sync();
  }
  function gxt244UpgradeControl(container,control,item,uri){
    if(!container||!control||!gxt228StrictMagnet(uri)||!gxt228Opened(container,'magnet'))return;
    uri=control.dataset.gxt244Original||uri;control.dataset.gxt244Original=uri;
    const key=gxt228Key(item,'magnet'),local=key&&gxt236Stored(key),global=gxt245Best(item);
    const chosen=local?.manualLocked&&gxt236Valid(local)?local:local?.status==='cleared'?null:global;
    if(chosen?.value&&gxt236Valid(chosen)){control.dataset.magnet=chosen.value;if(control.classList.contains('gxt-115-link'))control.href=cloud115Url(chosen.value);gxt245PaintBadge(control.closest('tr,.gxt-unread-list-row')||container,item,chosen);if(chosen.cacheKey&&chosen.cacheKey!==key){try{const fields=JSON.parse(chosen.cacheKey);gxt228Schedule(container,{...item,url:fields[4],title:fields[7],magnet:'',primaryError:{code:'PRIMARY_PENDING',url:fields[4]},recheckPrimary:true},'magnet',result=>{const value=gxt236Valid(result)?result.value:uri;control.dataset.magnet=value;if(control.classList.contains('gxt-115-link'))control.href=cloud115Url(value);gxt245PaintBadge(control.closest('tr,.gxt-unread-list-row')||container,item,gxt236Valid(result)?result:null);return true;});return;}catch{}}}
    if(!gxt244NeedsUpgrade(item)&&!local)return;
    gxt228Schedule(container,{...item,magnet:uri,source:'1337x',region:'en'},'magnet',result=>{
      const best=gxt245Best(item),selected=result.status==='cleared'||result.manualLocked?result:gxt236Valid(best)&&gxt245Compare(best,result)>0?best:result;
      const value=gxt236Valid(selected)?selected.value:uri;
      control.dataset.magnet=value;if(control.classList.contains('gxt-115-link'))control.href=cloud115Url(value);
      gxt245PaintBadge(control.closest('tr,.gxt-unread-list-row')||container,item,gxt236Valid(selected)?selected:null);
      return true;
    });
  }
  function ensure115Control(item,native=null){
    if(!item.cell||!item.row.isConnected)return;
    const nativeLink=native?['href','data-magnet','data-clipboard-text'].map(k=>looseMagnet(native.getAttribute(k))).find(Boolean):'';
    let uri=looseMagnet(item.magnet)||nativeLink||rowMagnet(item.row)||magnetFromPageUrl(item.url)||javdbHereMagnet(item.url)||'';
    const source=item.source||sourceFromUrl(item.url);
    const key=['avsox','javdb'].includes(source)?gxt228Key({...item,title:String(item.title?.textContent||item.title||'')},'magnet'):'';
    const hold=key&&gxt241RejectInfo(key).hold;
    if(source==='avsox'||hold||key&&gxt241Rejected(key,uri))uri='';
    if(source==='1337x'){const prior=item.row.querySelector('a[data-gxt244-original]');if(prior&&gxt228StrictMagnet(prior.dataset.gxt244Original))uri=prior.dataset.gxt244Original;}
    const old=(item.row||item.cell).querySelector('[data-gxt-115-slot]');
    if(old&&hold&&old.querySelector('[data-gxt241-cleared]'))return old.querySelector('[data-gxt241-cleared]');
    if(old&&(hold||key&&gxt241Rejected(key,old.querySelector('a.gxt-115-control.is-on')?.dataset.magnet))&&old.querySelector('a.gxt-115-control.is-on'))old.remove();
    if(old?.isConnected&&!hold&&source==='avsox'&&old.querySelector('a.gxt-115-control.is-on'))return old.querySelector('a.gxt-115-control.is-on');
    if(old?.isConnected&&old._gxtLink===uri&&(uri?old.querySelector('a.gxt-115-control'):old.querySelector('[data-magnet-wait],a.gxt-115-control'))){
      const waiting=old.querySelector('[data-magnet-wait]');
      if(!waiting||waiting.dataset.gxtFlight==='1'){placeRescueSearch(item,old);if(source==='1337x'&&uri)gxt244UpgradeControl(old.querySelector('[data-gxt-115-main]')||old,old.querySelector('a.gxt-115-control'),{url:item.url,title:String(item.title?.textContent||item.title||''),source,region:'en'},uri);return old.querySelector('a.gxt-115-control,button.gxt-magnet-button');}
      old.remove();
    }
    if(old)old.remove();
    const slot=document.createElement('div');slot.className='gxt-115-slot';
    slot.setAttribute('data-gxt-115-slot','1');slot._gxtLink=uri;
    const main=document.createElement('div');
    main.setAttribute('data-gxt-115-main','1');
    main.style.cssText='display:flex;flex-flow:row wrap;align-items:center;gap:6px;width:100%';
    if(uri){
      const control=document.createElement('a');control.className='gxt-magnet-button gxt-115-control is-on';
      control.style.setProperty('text-decoration','none','important');
      control.href='#';control.removeAttribute('target');control.textContent='115下载';
      control.dataset.magnet=uri;
      mark115On(control);
      control.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openMagnet(control.dataset.magnet||uri,control.dataset.magnet===uri?native:null);});
      main.appendChild(control);
      gxt231MarkMagnetRow(item.row||item.cell);
      const prov=gxt228Origin(item.url,uri),provided=!!nativeLink||!!magnetFromPageUrl(item.url)||!!javdbHereMagnet(item.url);
      const res=gxt229ResolvedQuality(uri,String(item.title?.textContent||item.title||''));
      if((item.source||sourceFromUrl(item.url))!=='1337x')main.append(gxt229TextBadge((prov?'补全':provided?'本站':'来源未记录')+'磁力 · '+(res?res+'P':'分辨率未知'),prov?.source||(provided?item.source||sourceFromUrl(item.url):''),!!prov));
    }else{
      const mark=document.createElement('button');
      mark.type='button';
      mark.className='gxt-magnet-button is-off';
      mark.setAttribute('data-magnet-wait','1');
      mark.dataset.url=item.url||'';
      mark.dataset.id=item.fullId||'';
      mark.dataset.source=item.source||sourceFromUrl(item.url||'');
      mark.dataset.region=(item.source==='javdb'||item.source==='sukebei'||item.source==='fc2db'||item.source==='avsox')?'jp':'en';
      mark.dataset.code=item.code||item.row?.dataset.code||'';
      mark.dataset.title=String(item.title?.textContent||item.title||'').replace(/\s+/g,' ').trim().slice(0,180);
      mark.textContent='查磁力';
      mark.disabled=item.source==='1337x';
      main.appendChild(mark);
      slot.appendChild(main);
    }
    if(!main.parentElement)slot.appendChild(main);
    const gallery=item.cell.querySelector('[data-gxt-inline-preview]');
    if(gallery)item.cell.insertBefore(slot,gallery);else item.cell.appendChild(slot);moveRowToolsLast(item.cell);
    pinMagnetOnImage(item.cell);
    placeRescueSearch(item,slot);
    if(source==='1337x'&&uri)gxt244UpgradeControl(main,slot.querySelector('a[href]'),{url:item.url,title:String(item.title?.textContent||item.title||''),source,region:'en'},uri);
    return uri?slot.querySelector('a[href]'):null;
  }
  function existingMagnetControl(item){
    if(!item.cell)return;
    const old=item.cell.querySelector('[data-gxt-existing-magnet]');
    const native=[...item.row.querySelectorAll('a[href],button,[role="button"],[data-magnet],[data-clipboard-text]')].find(el=>{
      if(el.closest('[data-gxt-existing-magnet],[data-gxt-inline-preview],[data-gxt-115-slot]'))return false;
      if(['href','data-magnet','data-clipboard-text'].some(k=>/^magnet:\?/i.test(el.getAttribute(k)||'')))return true;
      return [el.textContent,el.getAttribute('title'),el.getAttribute('aria-label')].some(v=>/^(?:复制|打开|获取|下载|copy|open)?\s*(?:磁力(?:链接)?|magnet(?: link)?)(?:\s*(?:链接|复制|下载|download|↗))?$/i.test(String(v||'').trim()));
    });
    ensure115Control(item,native);
    item.cell.querySelector('[data-gxt-existing-magnet]')?.remove();
    if(native&&item.cell.contains(native))native.style.setProperty('display','none','important');
  }
  function decorateResult(item,patterns){
    decorateTitle(item.title,patterns,'en');
    const date=item.row.querySelector('td.coll-date,td.date');
    if(date)date.classList.add('gxt-title-date');
    existingMagnetControl(item);
    ensureInlineWatchButton(item);
  }
  function femaleCastNames(title){
    const male=/^(?:rocco|johnny|ramon|mick|keiran|xander|nacho|manuel|jordi|steve|danny|tommy|brad|damon|owen|marcus|tony|sean|ryan|erik|james|logan|charles|derrick|vince|franco|luca|dario|zac|oliver|max|mike|michael|david|andrew|jason|kevin|brian|paul|peter|mark|robert|john|jack|tom|tim|nick|nathan|ethan|adam|justin|kyle|scott|harry|george|william|richard|joseph|daniel|anthony|christopher|matthew|steven|joshua|samuel|raymond|patrick|dennis|jerry|henry|carl|arthur|lawrence|nicholas|benjamin)\b/i;
    const raw=String(title||'').replace(/\[[^\]]*\]|\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
    const head=(raw.split(/\s+[-–—]\s+/)[0]||'').trim();
    const names=[];
    const push=name=>{
      const clean=String(name||'').replace(/\s+/g,' ').trim();
      if(!/^[\p{Lu}][\p{L}'’.-]*(?:\s+[\p{Lu}][\p{L}'’.-]*){1,2}$/u.test(clean))return;
      if(male.test(clean))return;
      if(!names.some(n=>n.toLowerCase()===clean.toLowerCase()))names.push(clean);
    };
    for(const part of head.split(/\s*(?:,|&|\/|\band\b)\s*/i)){
      const words=part.match(/[\p{Lu}][\p{L}'’.-]*/gu)||[];
      if(words.length>=2&&words.length<=3)push(words.slice(0,3).join(' '));
    }
    if(!names.length){
      const dated=raw.match(/^(?:.+?)\s+(?:\d{2}|\d{4})[ ._-]\d{2}[ ._-]\d{2}\s+((?:[\p{Lu}][\p{L}'’.-]*\s+){1,2}[\p{Lu}][\p{L}'’.-]*)/u);
      if(dated)push(dated[1]);
    }
    return names.slice(0,2);
  }
  function jpCastNames(title){
    const stop=new Set(['中文字幕','無修正','无修正','无码','無碼','高清','流出','破解','合集','素人','人妻','熟女','巨乳','痴女','字幕','漢化','汉化','東京熱','一本道','完全版','限定']);
    const raw=String(title||'').normalize('NFKC')
      .replace(/\[[^\]]*\]|\([^)]*\)|【[^】]*】/g,' ')
      .replace(/\b(?:fc2|ppv|heyzo)[-_\s]*\d+/gi,' ')
      .replace(/\b[a-z]{1,10}-?\d{2,6}\b/gi,' ')
      .replace(/(?:19|20)?\d{2}[.\-_]\d{2}[.\-_]\d{2}/g,' ');
    const names=[];
    for(const m of raw.matchAll(/[\u3040-\u30ff\u4e00-\u9fff]{2,8}/g)){
      const name=m[0];
      if(stop.has(name)||names.includes(name))continue;
      names.push(name);
      if(names.length>=2)break;
    }
    return names;
  }
  function jpSeriesName(title,state){
    const people=new Set(jpCastNames(title));
    const known=titleSegments(title,titleMatchers(state.watchlist),'jp')
      .filter(p=>p.kind==='series'&&!p.inferred).map(p=>p.text.trim())
      .filter(n=>n&&!people.has(n));
    if(/\b[ch]0?930\b/i.test(String(title||'')))known.unshift('C0930');
    return [...new Set(known)].filter(n=>!people.has(n)).slice(0,1);
  }
  function seriesOnlyName(title,state){
    const females=new Set(femaleCastNames(title).map(n=>n.toLowerCase()));
    const known=titleSegments(title,titleMatchers(state.watchlist),'en')
      .filter(p=>p.kind==='series'&&!p.inferred).map(p=>p.text.trim())
      .filter(n=>n.length>=3&&!females.has(n.toLowerCase()));
    const dated=String(title||'').match(/^([A-Za-z][\w .&']{1,40}?)\s+(?:\d{2}|\d{4})[ ._-]\d{2}[ ._-]\d{2}\b/);
    if(dated){
      const brand=dated[1].trim();
      const words=brand.match(/[\p{Lu}][\p{L}'’.-]*/gu)||[];
      if(brand.length>=3&&brand.length<=48&&words.length>=1&&words.length<=4&&!females.has(brand.toLowerCase()))known.unshift(brand);
    }
    return [...new Set(known)].slice(0,1);
  }
  function ensureInlineWatchButton(){return;}
  // Image decoding success only proves that a URL returned an image, not
  // Image decoding success only proves that a URL returned an image, not
  // that its contents match the record. Do not leave late requests running.
  const shownImageUrls=new Map();
  function imageRequestReferers(url){
    const list=[];
    const push=value=>{if(value&&!list.includes(value))list.push(value);};
    try{
      const u=new URL(url);
      if(/nyaa\.si$/i.test(location.hostname))push(location.origin+'/');
      if(/(?:^|\.)imagetwist\.com$/i.test(u.hostname))push('https://imagetwist.com/');
      else if(/(?:^|\.)jdbstatic\.com$/i.test(u.hostname))push('https://javdb.com/');
      else if(!/(?:^|\.)wp\.com$/i.test(u.hostname))push(u.origin+'/');
    }catch{}
    return list;
  }
  function imageRequestReferer(url){
    return imageRequestReferers(url)[0]||'';
  }
  function rememberShownImage(key,objectUrl){
    if(shownImageUrls.has(key)){try{URL.revokeObjectURL(objectUrl);}catch{}return shownImageUrls.get(key);}
    shownImageUrls.set(key,objectUrl);
    const used=url=>{try{return [...document.images].some(img=>img.src===url);}catch{return false;}};
    while(shownImageUrls.size>160){
      let dropped=false;
      for(const oldest of [...shownImageUrls.keys()]){
        if(oldest===key)continue;
        const stale=shownImageUrls.get(oldest);
        if(!stale||used(stale))continue;
        shownImageUrls.delete(oldest);
        try{URL.revokeObjectURL(stale);}catch{}
        dropped=true;break;
      }
      if(!dropped)break;
    }
    return shownImageUrls.get(key)||objectUrl;
  }
  function fetchImageBlob(url,referer){
    return new Promise((resolve,reject)=>{
      if(typeof GM_xmlhttpRequest!=='function'){reject(new Error('no-gm'));return;}
      const headers={Accept:'image/avif,image/webp,image/*,*/*;q=0.8'};
      const from=referer==null?imageRequestReferer(url):referer;
      if(from)headers.Referer=from;
      GM_xmlhttpRequest({method:'GET',url,responseType:'blob',timeout:10000,headers,
        onload:r=>{
          const blob=r.response;
          const type=blob&&blob.type||'';
          if(r.status>=200&&r.status<300&&blob&&blob.size>=80&&!/^text\//i.test(type)&&!/html|json|xml/i.test(type))resolve(blob);
          else reject(new Error('not-image'));
        },
        onerror:()=>reject(new Error('network')),
        ontimeout:()=>reject(new Error('timeout')),
        onabort:()=>reject(new Error('abort'))
      });
    });
  }
  async function displayImageUrl(url,extraReferers=[]){
    let parsed;
    try{parsed=new URL(url,location.href);}catch{return '';}
    if(parsed.protocol==='data:'||parsed.protocol==='blob:'||parsed.origin===location.origin)return parsed.href;
    if(shownImageUrls.has(parsed.href))return shownImageUrls.get(parsed.href);
    const referers=[];
    const push=value=>{if(value&&!referers.includes(value))referers.push(value);};
    for(const value of extraReferers||[])push(value);
    for(const value of imageRequestReferers(parsed.href))push(value);
    for(const referer of referers.length?referers:['']){
      try{
        const blob=await fetchImageBlob(parsed.href,referer);
        return rememberShownImage(parsed.href,URL.createObjectURL(blob));
      }catch{}
    }
    return '';
  }
  function imagetwistThumbUrl(url){
    try{
      const u=new URL(url);
      if(!/(?:^|\.)imagetwist\.com$/i.test(u.hostname))return '';
      const full=u.pathname.match(/^\/i\/(\d+)\/([^/]+\.(?:jpe?g|png|webp))$/i);
      if(full)return u.origin+'/th/'+full[1]+'/'+full[2];
    }catch{}
    return '';
  }
  function loadDisplayedImage(img,url,fallback='',signal=null,referers=[]){
    const list=[];
    const push=value=>{
      const next=previewSafeUrl(value,location.href);
      if(next&&!list.includes(next))list.push(next);
    };
    push(url);
    for(const value of Array.isArray(fallback)?fallback:[fallback])push(value);
    try{
      const host=new URL(url,location.href).hostname;
      if(/(?:^|\.)imagetwist\.com$/i.test(host)){push(imagetwistThumbUrl(url));push(imageProxyUrl(url));}
    }catch{}
    return new Promise(resolve=>{
      if(signal?.aborted||!list.length){resolve({ok:false,fallback:false,cancelled:!!signal?.aborted});return;}
      let settled=false;
      const finish=(ok,fallback=false,cancelled=false)=>{
        if(settled)return;settled=true;
        img.onload=null;img.onerror=null;
        if(!ok)img.removeAttribute('src');
        resolve({ok,fallback,cancelled});
      };
      const once=(src,ms)=>new Promise(done=>{
        if(signal?.aborted){done(false);return;}
        let ended=false;
        const end=ok=>{if(ended)return;ended=true;img.onload=null;img.onerror=null;clearTimeout(timer);done(ok);};
        const timer=setTimeout(()=>end(false),ms);
        img.onload=()=>end(img.naturalWidth>16&&img.naturalHeight>16);
        img.onerror=()=>end(false);
        const stop=()=>end(false);
        signal?.addEventListener('abort',stop,{once:true});
        img.src=src;
      });
      void (async()=>{
        for(let i=0;i<list.length;i++){
          if(signal?.aborted){finish(false,false,true);return;}
          if(await once(list[i],8000)){finish(true,i>0,false);return;}
        }
        if(signal?.aborted){finish(false,false,true);return;}
        let shown='';
        try{shown=await displayImageUrl(list[0],referers);}catch{shown='';}
        if(shown&&!list.includes(shown)&&await once(shown,8000)){finish(true,true,false);return;}
        finish(false,false,!!signal?.aborted);
      })();
    });
  }
  async function drawPreview(item,images,revision=previewRules(item.scope||'en').revision,signal=null){
    if(!previewItemCurrent(item)||!item.cell)return 'skipped';
    const buried=item.scope==='sukebei'?buriedLink(images):'';
    const usable=(images||[]).filter(x=>x&&!x.buried&&previewSafeUrl(x.src,location.href));
    if(!usable.length){
      if(buried){
        let box=item.cell.querySelector('[data-gxt-buried]');
        if(!box){box=document.createElement('div');box.setAttribute('data-gxt-buried','1');item.cell.appendChild(box);}
        feedPreviewNote(box,'图在里面','打开详情',buried);
        return 'unmatched';
      }
      if(item.scope==='sukebei')setJpPreviewNote(item,'未获得可用图片 · 保留原列表');
      return 'unmatched';
    }
    const cell=item.cell,existing=cell.querySelector('[data-gxt-inline-preview]');
    if(existing){
      if(existing.getAttribute('data-gxt-inline-preview')===item.id){
        arrangeNativeLayout(cell,item.title);
        if(existing.dataset.gxtLoadState==='loaded')return 'shown';
        if(existing.dataset.gxtLoadState==='fallback')return 'fallback';
        if(existing.dataset.gxtLoadState==='failed')existing.remove();
      }
      if(existing.isConnected)existing.remove();
    }
    const picked=usable.map(data=>({
      url:previewSafeUrl(data.src,location.href),
      link:previewSafeUrl(data.link,location.href),
      thumb:previewSafeUrl(data.thumb,location.href)
    })).find(data=>data.url);
    if(!picked)return 'unmatched';
    const {url,link,thumb}=picked;
    const gallery=document.createElement('div');gallery.className='gxt-preview-gallery';
    gallery.setAttribute('data-gxt-inline-preview',item.id);gallery.dataset.gxtLoadState='pending';
    const label=document.createElement('div');label.className='gxt-preview-label';label.textContent='图片加载中…';gallery.appendChild(label);
    const button=document.createElement('button');button.type='button';button.className='gxt-preview-open';button.setAttribute('aria-label','查看原图');
    button.addEventListener('click',()=>{const full=imagetwistFullUrl(url)||imagetwistFullUrl(link)||'';openUrl(full?(imageProxyUrl(full)||full):(link||url));});
    const img=document.createElement('img');img.alt='全片预览';img.className='gxt-row-pic';img.decoding='async';img.referrerPolicy='strict-origin-when-cross-origin';
    button.appendChild(img);gallery.appendChild(button);cell.appendChild(gallery);moveRowToolsLast(cell);arrangeNativeLayout(cell,item.title);
    let imageFallback=thumb?[thumb]:[];
    const referers=[];
    if(item.scope==='sukebei'){
      for(const data of images||[]){
        const pageImage=previewSafeUrl(data.thumb,location.href);
        if(pageImage&&!imageFallback.includes(pageImage))imageFallback.unshift(pageImage);
        for(const alt of data.alts||[]){
          const next=previewSafeUrl(alt,location.href);
          if(next&&!imageFallback.includes(next))imageFallback.push(next);
        }
        if(data.viewer&&!referers.includes(data.viewer))referers.push(data.viewer);
      }
      if(item.url&&!referers.includes(item.url))referers.push(item.url);
      try{const u=new URL(url);if(!/(?:^|\.)imagetwist\.com$/i.test(u.hostname))imageFallback.push(imageProxyUrl(url));}catch{}
    }
    const primary=item.scope==='sukebei'&&imageFallback.length?imageFallback[0]:url;
    const rest=(item.scope==='sukebei'?[url,...imageFallback]:imageFallback).filter(next=>next&&next!==primary);
    const loaded=await loadDisplayedImage(img,primary,rest,signal,referers);
    if(loaded.cancelled||signal?.aborted){gallery.remove();img.removeAttribute('src');return 'cancelled';}
    if(!previewItemCurrent(item)||!item.cell.contains(gallery)||revision!==previewRules(item.scope||'en').revision){gallery.remove();img.removeAttribute('src');return 'skipped';}
    if(!loaded.ok||!gallery.isConnected){
      gallery.dataset.gxtLoadState='failed';
      feedPreviewNote(gallery,'图片未能加载','打开详情',item.url||link||url);
      return 'failed';
    }
    gallery.dataset.gxtLoadState=loaded.fallback?'fallback':'loaded';label.textContent=loaded.fallback?'仅加载了备用缩略图 · 内容未核实':item.scope==='sukebei'?'全片预览 · 点击查看原图':'图片已加载 · 点击查看原图';
    dedupePreviewRows(item.row.parentElement);
    try{park115(item.cell);}catch{}
    return loaded.fallback?'fallback':'shown';
  }
  function previewStatus(s,message=''){
    if(!s||s.stopped)return;
    const stage=s.paused?(s.reason||'已暂停'):s.index>=s.items.length?(s.unmatched||s.originalOnly||s.fallbackShown||s.imageFailed||s.networkErrors||s.skippedRows?'完成（有未完整显示项）':'已完成'):message||'准备加载';
    const statusText='自动预览 '+s.index+'/'+s.items.length+' · '+stage+' · 已加载图片 '+s.shown+(s.fallbackShown?' · 备用缩略图 '+s.fallbackShown:'')+(s.originalOnly?' · 仅原封面 '+s.originalOnly:'')+(s.unmatched?' · 无可用图片 '+s.unmatched:'')+(s.imageFailed?' · 图片未加载 '+s.imageFailed:'')+(s.networkErrors?' · 读取失败 '+s.networkErrors:'')+(s.skippedRows?' · 已离开页面的项目 '+s.skippedRows:'');
    const waitingForPage=s.paused&&s.reason==='等待当前显示批次';
    const hidden=s.index>=s.items.length||waitingForPage,label=s.paused?'继续加载':'暂停',verifyHidden=!s.verifyUrl;
    if(s.status.textContent!==statusText)s.status.textContent=statusText;
    if(s.toggle.hidden!==hidden)s.toggle.hidden=hidden;
    if(s.toggle.textContent!==label)s.toggle.textContent=label;
    if(s.verify.hidden!==verifyHidden)s.verify.hidden=verifyHidden;
  }
  function previewQueueSukebei(s){return !!s?.items?.some(item=>item?.scope==='sukebei');}
  async function waitForPreviewReady(s){
    // Sukebei keeps walking hidden batches. Other sites still wait for the visible batch.
    if(!previewQueueSukebei(s)&&!s.stopped&&!s.paused&&batchRowHidden(s.items[s.index]?.row)){s.paused=true;s.reason='等待当前显示批次';previewStatus(s);return false;}
    while(!s.stopped&&!s.paused&&(document.hidden||scanning||foreignLease())){
      previewStatus(s,document.hidden?'等待切回本页':'等待监控扫描完成');
      await new Promise(r=>setTimeout(r,1600));
    }
    if(!previewQueueSukebei(s)&&!s.stopped&&!s.paused&&batchRowHidden(s.items[s.index]?.row)){s.paused=true;s.reason='等待当前显示批次';previewStatus(s);return false;}
    return !s.stopped&&!s.paused;
  }
  async function runPreviewQueue(s){
    if(s.running||s.stopped||s.paused)return;
    s.running=true;
    // The existing list-page boundaries control the queue when present.
    // Keep the request limit, delays, and off-page checks unchanged.
    const batchEnd=nativeBatchLists.size?s.items.length:Math.min(s.items.length,s.index+PREVIEW_BATCH_SIZE);
    try{
      while(!s.paused&&!s.stopped&&s.index<batchEnd){
        if(!previewQueueSukebei(s)&&batchRowHidden(s.items[s.index]?.row)){
          const next=s.items.findIndex((item,i)=>i>=s.index&&!batchRowHidden(item.row));
          if(next<0){s.paused=true;s.reason='等待当前显示批次';break;}
          const [item]=s.items.splice(next,1);s.items.splice(s.index,0,item);
        }
        // A user-requested main scan has priority; don't issue competing requests.
        if(!await waitForPreviewReady(s)||s.stopped||s.paused)break;
        const item=s.items[s.index];
        if(item?.row?.closest?.('[data-gxt-res-hidden="1"]')){s.skippedRows=(s.skippedRows||0)+1;s.index++;continue;}
        if(!previewItemCurrent(item)){s.skippedRows=(s.skippedRows||0)+1;s.index++;continue;}
        let usedNetwork=false;
        try{
          const scope=item.scope||'en';
          const revision=previewRules(scope).revision;
          let images=previewCacheRead(item.key,scope);
          if(images===null){
            usedNetwork=true;previewStatus(s,'读取详情页…');
            const page=await fetchDetailShared(item.url);
            if(!await waitForPreviewReady(s)||s.stopped||s.paused)break;
            if(!samePreviewPage(item.url,page.url))throw new RequestError('详情页地址与当前项目不匹配',item.url,'PREVIEW_MISMATCH');
            absorbDetailMagnet(item.url,item.fullId||'',page.doc);
            const doc=page.doc,url=page.url;
            images=scope==='en'?await resolvePreviewImages(previewCandidates(doc,url,item.uploader)):scope==='sukebei'?await sukebeiPreviewCandidates(doc,url):jpPreviewCandidates(doc,url,scope);
            if(s.stopped)break;
            previewCacheWrite(item.key,images,scope,revision);
          }
          if(!await waitForPreviewReady(s)||s.stopped||s.paused)break;
          if(revision!==previewRules(scope).revision){s.paused=true;s.reason='图片设置已变化，点击继续重新读取';previewStatus(s);break;}
          if(!previewItemCurrent(item)){s.skippedRows=(s.skippedRows||0)+1;s.index++;continue;}
          const controller=new AbortController();s.imageAbort=controller;
          let outcome;
          try{outcome=await ((scope==='en'||scope==='sukebei')?drawPreview(item,images,revision,controller.signal):drawJpPreview(item,images,revision,controller.signal));}
          finally{if(s.imageAbort===controller)s.imageAbort=null;}
          if(revision!==previewRules(scope).revision){s.paused=true;s.reason='图片设置已变化，点击继续重新读取';previewStatus(s);break;}
          if(outcome==='cancelled')continue;
          if(outcome==='shown')s.shown++;
          else if(outcome==='fallback')s.fallbackShown=(s.fallbackShown||0)+1;
          else if(outcome==='original')s.originalOnly=(s.originalOnly||0)+1;
          else if(outcome==='skipped')s.skippedRows=(s.skippedRows||0)+1;
          else if(outcome==='unmatched')s.unmatched=(s.unmatched||0)+1;
          else s.imageFailed=(s.imageFailed||0)+1;
          s.index++;s.failures=0;s.verifyUrl='';
        }catch(err){
          if(s.stopped||s.paused)break;
          if(err.code==='VERIFY'){
            s.paused=true;s.reason='站点需要手动验证';s.verifyUrl=err.url||item.url;
            backgroundVerify(s.verifyUrl);previewStatus(s);break;
          }
          // Unsupported description and transient failures do not modify the
          // monitoring data or generate a fake preview.
          s.failures++;
          if(s.failures>=2&&!previewQueueSukebei(s)){
            s.paused=true;s.reason='连续读取失败，检查网络后再继续';s.verifyUrl=err.url||item.url;
            previewStatus(s);break;
          }
          if(previewQueueSukebei(s))s.failures=0;
          s.networkErrors=(s.networkErrors||0)+1;s.index++;
        }
        previewStatus(s,'继续加载');
        const gap=previewQueueSukebei(s)?1100:PREVIEW_DELAY;
        if(usedNetwork&&!s.paused&&!s.stopped&&s.index<batchEnd)await new Promise(r=>setTimeout(r,gap));
      }
      if(previewQueueSukebei(s)&&!s.stopped&&!s.paused){
        const failed=s.items.filter(item=>item?.cell?.querySelector?.('[data-gxt-inline-preview][data-gxt-load-state="failed"]'));
        for(const item of failed){
          if(s.stopped||s.paused)break;
          await new Promise(r=>setTimeout(r,900));
          const images=previewCacheRead(item.key,'sukebei')||[];
          let outcome='failed';
          try{outcome=await drawPreview(item,images,previewRules('sukebei').revision,null);}catch{outcome='failed';}
          if(outcome==='shown'||outcome==='fallback'){
            s.imageFailed=Math.max(0,(s.imageFailed||0)-1);
            if(outcome==='shown')s.shown++;else s.fallbackShown=(s.fallbackShown||0)+1;
            previewStatus(s,'补抓失败的图');
          }
        }
      }
      if(!s.paused&&!s.stopped&&s.index>=batchEnd&&s.index<s.items.length){s.paused=true;s.reason='本批完成，点击继续下一批';}
    }finally{s.running=false;previewStatus(s);if(s===previewSession&&s.paused&&s.reason==='等待当前显示批次'&&batchPreviewVisible(s))setTimeout(resumeVisibleBatch,0);}
  }
  function stampSukebeiDates(){
    if(!isSukebeiSite()||/^\/view\//i.test(location.pathname))return;
    for(const tr of document.querySelectorAll('table.torrent-list tbody tr')){
      const title=gxt231SukebeiTitle(tr);
      if(!title||title.querySelector('.gxt-sukebei-date'))continue;
      const dateCell=tr.querySelector('td:nth-child(5)');
      const ts=dateCell?.getAttribute('data-timestamp')||'';
      let label='';
      if(/^\d+$/.test(ts)){
        const d=new Date(Number(ts)*1000);
        if(!isNaN(d.getTime()))label=d.toISOString().slice(0,10);
      }
      if(!label){
        const raw=String(dateCell?.textContent||'').replace(/\s+/g,' ').trim();
        const m=raw.match(/\d{4}-\d{2}-\d{2}/);
        label=m?m[0]:raw.slice(0,16);
      }
      if(!label)continue;
      const span=document.createElement('span');
      span.className='gxt-sukebei-date';
      span.textContent=' '+label;
      span.style.cssText='font:inherit;font-weight:650;color:#a5520a;white-space:nowrap';
      title.appendChild(span);
    }
  }
  function showAllSukebeiImages(){
    if(!isSukebeiListPage()||!listPreviewOn())return;
    const rows=[...document.querySelectorAll('table.torrent-list tbody tr')].filter(tr=>tr.querySelector('a:is([href*="/view/"],[data-gxt-href*="/view/"])')&&!tr.closest('[data-gxt-batch-hidden="1"]'));
    const step=index=>{
      if(!listPreviewOn())return;
      const row=rows[index];
      if(!row||!row.isConnected){if(row)step(index+1);return;}
      row.classList.add('gxt-force-pic');
      const a=gxt231SukebeiTitle(row);
      if(a&&row.dataset.gxtPic!=='1'&&row.dataset.gxtPic!=='wait'){
        let url='';
        try{url=new URL(gxt231TitleHref(a),location.href).href;}catch{url='';}
        if(url)void loadSukebeiRow(row,{row,cell:a.closest('td')||row,title:a,titleEl:a,url,magnet:rowMagnet(row)});
      }
      setTimeout(()=>step(index+1),400);
    };
    step(0);
  }
  function isSukebeiListPage(){
    return isSukebeiSite()&&!/^\/view\//i.test(location.pathname)&&!!document.querySelector('table.torrent-list');
  }
  function sukebeiPreviewDetail(row){
    const a=gxt231SukebeiTitle(row);
    if(!a)return null;
    try{
      const u=new URL(gxt231TitleHref(a),location.href);
      if(u.hostname.toLowerCase()!=='sukebei.nyaa.si'||!['http:','https:'].includes(u.protocol))return null;
      const id=u.pathname.match(/^\/view\/(\d+)\/?$/)?.[1];
      const cell=a.closest('td');
      if(!id||!cell)return null;
      return {row,id,url:new URL('/view/'+id,location.origin).href,key:location.hostname+':'+id,uploader:'',title:a,sourceHref:gxt231TitleHref(a),cell,scope:'sukebei'};
    }catch{return null;}
  }
  function imagetwistViewerUrl(url){
    try{
      const u=new URL(url);
      if(!/(?:^|\.)imagetwist\.com$/i.test(u.hostname))return '';
      if(/^\/(?:i|th|imgs)\//i.test(u.pathname))return '';
      if(/^\/[a-z0-9]{8,}\/[^/?#]+\.(?:jpe?g|png|webp|gif)$/i.test(u.pathname))return u.origin+u.pathname;
      return '';
    }catch{return '';}
  }
  function imagetwistPageImage(html,base){
    const text=String(html||'');
    const abs=value=>previewSafeUrl(String(value||'').replace(/\\\//g,'/'), base||'https://imagetwist.com/');
    const good=value=>{
      const src=abs(value);
      if(!src||!directImageUrl(src))return '';
      if(/\/th\/|logo|banner|avatar|favicon|static[_-]?flyer|mmcdn\.com|candyai|ourdream|vfreecams/i.test(src))return '';
      return src;
    };
    const patterns=[
      /<img[^>]*class=["'][^"']*\bpic\b[^"']*["'][^>]*src=["']([^"']+)["']/i,
      /<img[^>]*src=["']([^"']+)["'][^>]*class=["'][^"']*\bpic\b[^"']*["']/i,
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      /<link[^>]+rel=["']preload["'][^>]+as=["']image["'][^>]+href=["']([^"']+)["']/i,
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']preload["'][^>]*as=["']image["']/i,
      /"contentUrl"\s*:\s*"(https?:[^"]+)"/i
    ];
    for(const pattern of patterns){
      const hit=text.match(pattern);
      const src=hit&&good(hit[1]);
      if(src)return src;
    }
    return '';
  }
  function imagetwistHostedImage(text){
    const matches=[...String(text||'').matchAll(/https?:\/\/(?:[a-z0-9-]+\.)?imagetwist\.com\/i\/\d+\/[^\s"'<>\\)]+?\.(?:jpe?g|png|webp)(?:\/[^\s"'<>\\)]+?\.(?:jpe?g|png|webp))?/gi)];
    for(const match of matches){
      const src=previewSafeUrl(match[0],'https://imagetwist.com/');
      if(src&&!/\/th\//i.test(src))return src;
    }
    return '';
  }
  function imagetwistFullUrl(url){
    try{
      const u=new URL(url);
      if(!/(?:^|\.)imagetwist\.com$/i.test(u.hostname))return '';
      const thumb=u.pathname.match(/^\/th\/(\d+)\/([^/]+\.(?:jpe?g|png|webp))$/i);
      if(thumb)return u.origin+'/i/'+thumb[1]+'/'+thumb[2];
      if(/^\/i\/\d+\//i.test(u.pathname)&&/\.(?:jpe?g|png|webp)$/i.test(u.pathname)&&!/\/th\//i.test(u.pathname))return u.origin+u.pathname;
      return '';
    }catch{return '';}
  }
  function liftHostImage(url){
    try{
      const u=new URL(url);
      const h=u.hostname.toLowerCase();
      if(/(?:^|\.)imgur\.com$/i.test(h)&&h!=='i.imgur.com'){
        const id=(u.pathname.split('/').filter(Boolean).pop()||'').replace(/\.(?:jpe?g|png|webp|gif)$/i,'');
        if(id&&!/^(?:a|gallery|album)$/i.test(id))return 'https://i.imgur.com/'+id+'.jpg';
      }
      if(/(?:^|\.)pixhost\.to$/i.test(h)){
        const show=u.pathname.match(/\/show\/(\d+)\/([^/]+\.(?:jpe?g|png|webp|gif))/i);
        if(show)return 'https://img.pixhost.to/images/'+show[1]+'/'+show[2];
      }
    }catch{}
    return '';
  }
  function sukebeiImageCandidates(text){
    const found=[],seen=new Set();
    const add=(url,alt)=>{
      const src=previewSafeUrl(String(url||'').replace(/[),.;]+$/,''),location.href);
      const lifted=liftHostImage(src);
      const full=imagetwistFullUrl(lifted||src)||lifted||src;
      let host='';
      try{host=new URL(src).hostname;}catch{host='';}
      const twist=/(?:^|\.)imagetwist\.com$/i.test(host);
      if(!src||seen.has(full)||!(directImageUrl(full)||twist))return;
      seen.add(full);found.push({src:full,alt:String(alt||'')});
    };
    const md=/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/gi;
    let m;while((m=md.exec(text)))add(m[2],m[1]);
    const bare=/https?:\/\/[^\s<>"'()]+?\.(?:jpe?g|png|webp|gif|avif)(?:\?[^\s<>"'()]*)?/gi;
    while((m=bare.exec(text)))add(m[0],'');
    return found;
  }
  function sukebeiPreviewScore(item){
    let name='';
    try{name=decodeURIComponent(new URL(item.src).pathname.split('/').pop()||'');}catch{name='';}
    name=name.toLowerCase();
    // Alt text is unreliable: the real sheet is often labeled "Visit javcall.com",
    // while static_flyer.jpg is the ad. Decide from the file name only.
    if(/static[_-]?flyer|banner|logo|avatar|favicon|emoji|pixel|spacer|button/.test(name))return -1;
    if(/\/th\/|_t\.(?:jpe?g|png|webp|gif|avif)$|_(?:thumb|thumbnail|small)\.(?:jpe?g|png|webp|gif|avif)$/.test(name+' '+item.src))return 8;
    if(imagetwistViewerUrl(item.src))return -1;
    if(/contact|screenshot|timeline|全片|_preview\.(?:jpe?g|png|webp|gif|avif)$/.test(name))return 100;
    if(/(?:^|\.)imagetwist\.com$/i.test((()=>{try{return new URL(item.src).hostname;}catch{return '';}})())&&!/\/th\//i.test(item.src))return 96;
    if(/_s\.(?:jpe?g|png|webp|gif|avif)$/.test(name))return 40;
    if(/_(?:sample)\.(?:jpe?g|png|webp|gif|avif)$/.test(name))return 12;
    return 24;
  }
  async function sukebeiDirectImage(pageUrl){
    let src=previewSafeUrl(pageUrl,location.href);
    if(!src)return '';
    const lifted=liftHostImage(src);
    if(lifted)src=lifted;
    if(directImageUrl(src)&&!imagetwistViewerUrl(src))return src;
    if(imagetwistViewerUrl(src)){
      const read=async page=>{
        const res=await fetchWithTimeout(page,12000,false);
        return imagetwistPageImage(res.text,res.url||src)||imagetwistHostedImage(res.text);
      };
      try{const hit=await read(src);if(hit)return hit;}catch{}
      try{const hit=await read('https://r.jina.ai/'+src);if(hit)return hit;}catch{}
      return '';
    }
    for(let hop=0;hop<5&&src;hop++){
      let path='';
      try{path=new URL(src).pathname;}catch{return '';}
      if(/\/uploads\/users\//i.test(path))return src;
      const lifted=imagetwistFullUrl(src);
      if(lifted&&lifted!==src){src=lifted;continue;}
      let res;
      try{res=await fetchWithTimeout(src,15000,false);}catch{return '';}
      const headers=String(res.headers||'');
      const text=String(res.text||'');
      const loc=(headers.match(/(?:^|\n)location:\s*(\S+)/i)||[])[1];
      const nextUrl=loc||(res.url&&res.url!==src?res.url:'');
      if((res.status>=300&&res.status<400)||(nextUrl&&!text)){
        const next=previewSafeUrl(nextUrl,src);
        if(!next||next===src)return '';
        src=next;continue;
      }
      if(/content-type:\s*image\//i.test(headers)&&directImageUrl(src))return src;
      const raw=[...text.matchAll(/\[img\](https?:\/\/[^\[\]\s"'<>]+)\[\/img\]/gi)].map(m=>m[1]);
      const tags=[...text.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m=>m[1]);
      const pics=[...text.matchAll(/<img[^>]*class=["'][^"']*\bpic\b[^"']*["'][^>]*src=["']([^"']+)["']|<img[^>]*src=["']([^"']+)["'][^>]*class=["'][^"']*\bpic\b[^"']*["']/gi)].map(m=>m[1]||m[2]);
      const loose=[...text.matchAll(/https?:\/\/[^"'\\\s<>]+\/uploads\/users\/[^"'\\\s<>]+?\.(?:jpe?g|png|webp)/gi)].map(m=>m[0]);
      const twist=[...text.matchAll(/https?:\/\/[^"'\\\s<>]*imagetwist\.com\/i\/\d+\/[^"'\\\s<>]+?\.(?:jpe?g|png|webp)(?:\/[^"'\\\s<>]+?\.(?:jpe?g|png|webp))?/gi)].map(m=>m[0]);
      const found=[...pics,...raw,...tags,...loose,...twist].map(u=>previewSafeUrl(u,res.url||src)).filter(Boolean);
      const clean=u=>imagetwistFullUrl(u)||'';
      const rank=u=>{
        const text=String(u||'').toLowerCase();
        if(/static[_-]?flyer|banner|logo|avatar|favicon|\/th\/|_t\.|thumb|thumbnail/.test(text))return 0;
        if(/全片|preview|screenshot|contact|timeline/.test(text))return 5;
        if(/imagetwist\.com/.test(text)&&/\/i\//.test(text))return 4;
        if(/\/uploads\/users\//.test(text))return 3;
        return 1;
      };
      const storage=found.filter(u=>{try{const p=new URL(u).pathname;return /\/uploads\/users\//i.test(p)&&directImageUrl(u)&&!/avatar|favicon|logo|flags?\//i.test(p);}catch{return false;}}).sort((a,b)=>rank(b)-rank(a))[0];
      if(storage&&rank(storage)>=3)return storage;
      const sheet=found.map(clean).filter(Boolean).sort((a,b)=>rank(b)-rank(a))[0];
      if(sheet)return sheet;
      const full=found.filter(u=>/\/i\/\d+\//i.test(u)&&!/\/th\//i.test(u)&&directImageUrl(u)).sort((a,b)=>rank(b)-rank(a))[0];
      if(full)return clean(full)||full;
      if(/content-type:\s*image\//i.test(headers))return src;
      return '';
    }
    return '';
  }
  async function sukebeiPreviewCandidates(doc,pageUrl){
    const el=doc.querySelector('#torrent-description');
    if(!el)return [];
    const base=pageUrl||doc.baseURI||location.href;
    const detail=previewSafeUrl(pageUrl||'',location.href)||previewSafeUrl(base,location.href);
    const viewers=[];
    const addViewer=raw=>{
      const v=imagetwistViewerUrl(previewSafeUrl(String(raw||'').replace(/[),.;]+$/,''),base));
      if(v&&!viewers.includes(v))viewers.push(v);
    };
    for(const a of el.querySelectorAll('a[href]'))addViewer(a.getAttribute('href'));
    for(const m of ((el.innerHTML||'')+' '+(el.textContent||'')).matchAll(/https?:\/\/[^\s<>"'()]+/gi))addViewer(m[0]);
    const shown=[];
    const addShown=raw=>{
      const src=previewSafeUrl(raw,base);
      if(!src||shown.includes(src))return;
      if(/static[_-]?flyer|banner|logo|avatar|favicon|emoji|pixel|spacer|button/i.test(src))return;
      let ok=directImageUrl(src);
      if(!ok){
        try{
          const u=new URL(src);
          ok=/imagetwist|pixhost|imgur|imgbox|imagebam|imgspice|turboimage|fastpic|postimg|imgadult/i.test(u.hostname)||/\/(?:i|th|images|uploads|img)\//i.test(u.pathname);
        }catch{ok=false;}
      }
      if(ok)shown.push(src);
    };
    for(const img of el.querySelectorAll('img'))addShown(img.getAttribute('data-src')||img.getAttribute('src')||'');
    const pageImage=shown.find(src=>sukebeiPreviewScore({src})>=40)||shown[0]||'';
    const found=[];
    for(const viewer of viewers.slice(0,3)){
      const real=previewSafeUrl(await sukebeiDirectImage(viewer),location.href);
      if(real&&!found.some(x=>x.src===real))found.push({src:real,link:detail||viewer,thumb:pageImage&&pageImage!==real?pageImage:'',viewer,alts:shown.filter(src=>src!==real).slice(0,4)});
    }
    if(found.length)return found.slice(0,2);
    const fromDom=[];
    const pushDirect=(raw,alt='')=>{
      if(imagetwistViewerUrl(raw))return;
      const lifted=liftHostImage(raw);
      const full=imagetwistFullUrl(lifted||raw)||lifted||raw;
      if(full&&directImageUrl(full)&&!fromDom.some(x=>x.src===full))fromDom.push({src:full,alt});
    };
    for(const img of el.querySelectorAll('img')){
      const src=previewSafeUrl(img.getAttribute('data-src')||img.getAttribute('src')||'',base);
      const href=previewSafeUrl(img.closest('a')?.getAttribute('href')||'',base);
      for(const raw of [href,src])pushDirect(raw,img.getAttribute('alt')||'');
    }
    for(const a of el.querySelectorAll('a[href]'))pushDirect(previewSafeUrl(a.getAttribute('href')||'',base));
    const ranked=[...fromDom,...sukebeiImageCandidates((el.innerHTML||'')+' '+(el.textContent||'')).filter(x=>!imagetwistViewerUrl(x.src))]
      .filter((x,i,list)=>x.src&&list.findIndex(y=>y.src===x.src)===i)
      .map(x=>({...x,score:sukebeiPreviewScore(x)})).filter(x=>x.score>0)
      .sort((a,b)=>b.score-a.score);
    const sheets=ranked.filter(x=>x.score>=70);
    const list=(sheets.length?sheets:ranked).slice(0,2);
    const out=[];
    for(const item of list){
      const hopped=previewSafeUrl(await sukebeiDirectImage(item.src),location.href);
      const picked=hopped||imagetwistFullUrl(item.src)||item.src;
      let direct='';
      try{
        const host=new URL(picked).hostname,path=new URL(picked).pathname;
        if(directImageUrl(picked)&&!(/(?:^|\.)imagetwist\.com$/i.test(host)&&!/^\/i\//i.test(path)))direct=picked;
      }catch{}
      if(direct&&!out.some(x=>x.src===direct))out.push({src:direct,link:detail||item.src,thumb:pageImage&&pageImage!==direct?pageImage:'',viewer:imagetwistViewerUrl(item.src)||'',alts:shown.filter(src=>src!==direct).slice(0,4)});
    }
    if(out.length)return out;
    if(pageImage)return [{src:pageImage,link:detail||pageImage,thumb:''}];
    if(viewers.length)return [{buried:true,src:'',link:detail||viewers[0]}];
    return [];
  }
  function init1337Previews(){
    initNativeListBatches();
    if(!is1337SearchPage()||previewSession||!listPreviewOn())return;
    const table=document.querySelector('table.table-list');
    if(!table||table.getAttribute('data-gxt-preview-controller'))return;
    const seen=new Set(),items=[];
    try{hideLowerResolutionDuplicates();}catch{}
    for(const row of table.querySelectorAll('tbody tr')){
      if(row.closest('[data-gxt-res-hidden="1"]'))continue;
      const item=previewDetail(row);
      if(!item||seen.has(item.id))continue;
      seen.add(item.id);items.push(item);if(items.length>=PREVIEW_MAX_ROWS)break;
    }
    if(!items.length)return;
    // This DOM-level lock is shared by isolated copies of the userscript.
    table.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);
    const patterns=titleMatchers(loadState().watchlist);
    /* decorateTitle removed for 1337 list - no color on list view */
    for(const body of table.querySelectorAll('tbody'))dedupePreviewRows(body);
    if(typeof MutationObserver==='function'){
      let pending=false;
      const observer=new MutationObserver(mutations=>{
        const bodies=new Set();
        for(const change of mutations){
          if(change.target.tagName==='TBODY'&&[...change.addedNodes].some(isOwnPreviewRow))bodies.add(change.target);
        }
        for(const body of bodies)dedupePreviewRows(body);
        if(pending)return;
        pending=true;setTimeout(()=>{pending=false;},100);
      });
      observer.observe(table,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-magnet','data-clipboard-text']});
    }
    const style=document.createElement('style');
    style.textContent=`
      .gxt-preview-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#eef8f1;border:1px solid #c4e3d0;color:#096740;border-radius:10px;padding:9px;margin:8px 0;font:13px/1.4 system-ui,sans-serif}
      .gxt-preview-toolbar button{flex:0 0 auto;background:white;border:1px solid #8bc8a2;color:#086a42;border-radius:8px;padding:5px 10px;font:600 13px system-ui,sans-serif}
      .gxt-preview-toolbar [hidden]{display:none!important}
      /* One blue card per result: title, picture, buttons. Extra table cells stay hidden. */
      @media(max-width:900px){
        body:has(table.table-list) .container,body:has(table.torrent-list) .container,body:has(table.table-list) .table-responsive,body:has(table.torrent-list) .table-responsive{width:100%!important;max-width:100%!important;padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;overflow:visible!important}
        table.table-list,table.torrent-list{display:block!important;width:100%!important;max-width:100%!important;border:0!important;background:transparent!important}
        table.table-list thead,table.torrent-list thead{display:none!important}
        table.table-list tbody,table.torrent-list tbody{display:block!important;width:100%!important;background:transparent!important}
        table.table-list tbody>tr:not(:has(a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]))),table.torrent-list tbody>tr:not(:has(a:is([href*="/view/"],[data-gxt-href*="/view/"]))){display:none!important}
        table.table-list tbody>tr,table.torrent-list tbody>tr{display:block!important;width:calc(100% - 20px)!important;max-width:none!important;margin:10px 10px!important;padding:0 0 10px!important;border:2px solid #2b6cff!important;border-radius:12px!important;background:#fff!important;overflow:hidden!important;box-sizing:border-box!important}
        table.table-list tbody>tr>td,table.torrent-list tbody>tr>td{display:none!important;background:transparent!important;border:0!important}
        table.table-list tbody>tr>td.coll-1,table.table-list tbody>tr>td.name,table.torrent-list tbody>tr>td:nth-child(2){display:block!important;width:100%!important;max-width:100%!important;padding:12px 12px 0!important;background:#fff!important;text-align:left!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:break-word!important;box-sizing:border-box!important}
        table.table-list td.coll-1 .gxt-preview-gallery,table.table-list td.name .gxt-preview-gallery,table.torrent-list td:nth-child(2) .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}
      }
      .gxt-preview-gallery{display:block;clear:both;box-sizing:border-box;position:static!important;left:auto!important;width:100%!important;max-width:100%!important;margin:10px 0 4px!important;padding:0;overflow:hidden}
      .gxt-preview-gallery .gxt-preview-label{font:12px/1.4 system-ui,sans-serif;color:#4e6856;text-align:center;padding:0 14px 6px}
      .gxt-preview-gallery a,.gxt-preview-gallery .gxt-preview-open{display:block;box-sizing:border-box;width:100%!important;max-width:100%!important;background:transparent!important;border:0!important;padding:0!important;margin:0!important}
      .gxt-preview-gallery img{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;margin:0!important;object-fit:contain!important;border-radius:0}
      @media(max-width:900px){
        table.table-list td.coll-1 .gxt-preview-gallery,table.table-list td.name .gxt-preview-gallery,table.torrent-list td:nth-child(2) .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}
      }
      .gxt-readable-title{display:block!important;box-sizing:border-box!important;position:static!important;left:auto!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0!important;font-size:17px!important;font-weight:750!important;line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:break-word!important;color:#14382c!important}
      .gxt-title-person{color:#7042b6!important;background:#f4ecff;border-radius:3px}
      .gxt-title-series{color:#08734b!important;background:#e6f6ee;border-radius:3px}
      .gxt-title-date{color:#a5520a!important;background:#fff1df;border-radius:3px}
      .gxt-magnet-slot,.gxt-115-slot{display:inline-flex!important;clear:none!important;vertical-align:middle;flex-wrap:wrap;align-items:center;gap:6px;margin:7px 6px 7px 0}
      .gxt-watch-quick{background:rgba(255,255,255,.68)!important;border:1px solid rgba(255,255,255,.85)!important;color:#14944f!important;border-radius:999px!important;box-shadow:0 6px 16px rgba(18,70,51,.08)!important;backdrop-filter:blur(16px) saturate(1.45)!important;-webkit-backdrop-filter:blur(16px) saturate(1.45)!important}
      .gxt-115-slot .gxt-magnet-wait,.gxt-115-slot .gxt-magnet-state{box-sizing:border-box;display:inline-flex;align-items:center;min-height:36px;padding:6px 4px;font:800 16px/1.2 system-ui,sans-serif}
      .gxt-115-slot .gxt-magnet-state.is-ready{color:#087747}
      .gxt-115-slot .gxt-magnet-state.is-wait{color:#a15c00}
      .gxt-115-slot .gxt-magnet-state.is-none{color:#d01212;font-size:18px}
      .gxt-115-slot .gxt-no-seed{box-sizing:border-box;display:inline-flex;align-items:center;min-height:36px;padding:6px 10px;border-radius:8px;border:1px solid #f0b4b4;background:#fff1f1;color:#b42318;font:700 13px/1.25 system-ui,sans-serif}
      .gxt-watch-quick{display:inline-flex!important;vertical-align:middle;align-items:center;margin:4px 6px!important;padding:5px 12px!important;border:1px solid rgba(255,255,255,.85)!important;border-radius:999px;background:rgba(255,255,255,.68)!important;color:#14944f!important;font:700 13px system-ui!important}
      .gxt-magnet-slot,.gxt-115-slot{margin-top:5px!important;margin-bottom:5px!important}
      .gxt-magnet-button,.gxt-original-magnet{visibility:visible!important;opacity:1!important;display:inline-flex!important;align-items:center;max-width:100%;white-space:normal!important;position:static!important}
      .gxt-magnet-button,.gxt-115-control,a.gxt-115-link{background:#e11d48!important;background-image:none!important;color:#fff!important;border:1px solid #e11d48!important;border-radius:999px;padding:6px 12px!important;font:700 14px/1.4 system-ui,sans-serif!important;text-decoration:none!important}
      [data-gxt-115-slot] a.gxt-115-control.is-on,[data-gxt-115-slot] .gxt-magnet-button.is-on,a.gxt-115-link{background:#e11d48!important;background-image:none!important;border-color:#e11d48!important;color:#fff!important}
      .gxt-native-preview-note{color:#666;font:12px/1.4 system-ui,sans-serif;margin:5px 0}
    `;
    document.documentElement.appendChild(style);
    const bar=document.createElement('div');bar.className='gxt-preview-toolbar';
    const status=document.createElement('span'),toggle=document.createElement('button'),verify=document.createElement('button');
    toggle.type='button';verify.type='button';verify.textContent='打开详情 / 验证页';verify.hidden=true;
    const tip=document.createElement('span');tip.textContent='图片不对？打开详情页点「校准预览图」';tip.style.fontSize='12px';
    bar.append(status,toggle,verify,tip);table.before(bar);
    const s=previewSession={items,index:0,shown:0,unmatched:0,failures:0,running:false,paused:false,stopped:false,reason:'',verifyUrl:'',status,toggle,verify};
    toggle.addEventListener('click',()=>{
      if(s.paused){s.paused=false;s.reason='';s.verifyUrl='';s.failures=0;previewStatus(s);void runPreviewQueue(s);}
      else {s.paused=true;s.reason='手动暂停';s.imageAbort?.abort();previewStatus(s);}
    });
    verify.addEventListener('click',()=>{if(!s.verifyUrl)return;if(s.reason==='站点需要手动验证')openMagnetVerify('',s.verifyUrl);else openUrl(s.verifyUrl);});
    previewStatus(s);void runPreviewQueue(s);
    enforce1337ListLook();
  }
  function initSukebeiPreviews(){
    initNativeListBatches();
    if(!isSukebeiListPage()||previewSession||!listPreviewOn())return;
    document.documentElement.classList.add('gxt-pics-all');
    document.documentElement.classList.remove('gxt-titles-only');
    const table=document.querySelector('table.torrent-list');
    if(!table||table.getAttribute('data-gxt-preview-controller'))return;
    const seen=new Set(),items=[];
    try{hideLowerResolutionDuplicates();}catch{}
    for(const row of table.querySelectorAll('tbody tr')){
      if(row.closest('[data-gxt-res-hidden="1"]'))continue;
      const item=sukebeiPreviewDetail(row);
      if(!item||seen.has(item.id))continue;
      seen.add(item.id);items.push(item);
    }
    if(!items.length)return;
    table.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);
    if(!document.getElementById('gxt-sukebei-preview-style')){
      const style=document.createElement('style');style.id='gxt-sukebei-preview-style';
      style.textContent=`
        .gxt-preview-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#eef8f1;border:1px solid #c4e3d0;color:#096740;border-radius:10px;padding:9px;margin:8px 0;font:13px/1.4 system-ui,sans-serif}
        .gxt-preview-toolbar button{flex:0 0 auto;background:white;border:1px solid #8bc8a2;color:#086a42;border-radius:8px;padding:5px 10px;font:600 13px system-ui,sans-serif}
        .gxt-preview-toolbar [hidden]{display:none!important}
        .gxt-preview-gallery{display:block;clear:both;box-sizing:border-box;position:static!important;left:auto!important;width:100%!important;max-width:100%!important;margin:10px 0 4px!important;padding:0;overflow:hidden}
        .gxt-preview-gallery .gxt-preview-label{font:12px/1.4 system-ui,sans-serif;color:#4e6856;text-align:center;padding:0 14px 6px}
        .gxt-preview-gallery .gxt-preview-open{display:block;box-sizing:border-box;width:100%!important;max-width:100%!important;background:transparent!important;border:0!important;padding:0!important;margin:0!important}
        .gxt-preview-gallery img{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;margin:0!important;object-fit:contain!important;border-radius:0}
        table.torrent-list .gxt-readable-title{display:block!important;position:static!important;left:auto!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0!important;box-sizing:border-box!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:break-word!important}
        @media(max-width:900px){
          body:has(table.torrent-list) .container,body:has(table.torrent-list) .table-responsive{width:100%!important;max-width:100%!important;padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;overflow:visible!important}
          table.torrent-list{display:block!important;width:100%!important;max-width:100%!important;border:0!important;background:transparent!important}
          table.torrent-list thead{display:none!important}
          table.torrent-list tbody{display:block!important;width:100%!important;background:transparent!important}
          table.torrent-list tbody>tr:not(:has(a:is([href*="/view/"],[data-gxt-href*="/view/"]))){display:none!important}
          table.torrent-list tbody>tr{display:block!important;width:calc(100% - 20px)!important;margin:10px 10px!important;padding:0 0 10px!important;border:2px solid #2b6cff!important;border-radius:12px!important;background:#fff!important;overflow:hidden!important;box-sizing:border-box!important}
          table.torrent-list tbody>tr>td{display:none!important;background:transparent!important;border:0!important}
          table.torrent-list tbody>tr>td:nth-child(2){display:block!important;width:100%!important;max-width:100%!important;padding:12px 12px 0!important;background:#fff!important;text-align:left!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:break-word!important;box-sizing:border-box!important}
          table.torrent-list tbody>tr>td:nth-child(2) .gxt-preview-gallery{width:calc(100% + 24px)!important;max-width:none!important;margin:10px -12px 0!important}
        }
      `;
      document.documentElement.appendChild(style);
    }
    const bar=document.createElement('div');bar.className='gxt-preview-toolbar';
    const status=document.createElement('span'),toggle=document.createElement('button'),verify=document.createElement('button');
    toggle.type='button';verify.type='button';verify.textContent='打开详情 / 验证页';verify.hidden=true;
    const tip=document.createElement('span');tip.textContent='这一页会慢慢抓完，不在当前批次也继续。图不对再打开详情核对。';tip.style.fontSize='12px';
    bar.append(status,toggle,verify,tip);table.before(bar);
    const s=previewSession={items,index:0,shown:0,unmatched:0,failures:0,running:false,paused:false,stopped:false,reason:'',verifyUrl:'',status,toggle,verify};
    toggle.addEventListener('click',()=>{
      if(s.paused){s.paused=false;s.reason='';s.verifyUrl='';s.failures=0;previewStatus(s);void runPreviewQueue(s);}
      else {s.paused=true;s.reason='手动暂停';s.imageAbort?.abort();previewStatus(s);}
    });
    verify.addEventListener('click',()=>{if(!s.verifyUrl)return;if(s.reason==='站点需要手动验证')openMagnetVerify('',s.verifyUrl);else openUrl(s.verifyUrl);});
    const keptRevision=previewRules('sukebei').revision;
    for(const item of items){
      const cached=previewCacheRead(item.key,'sukebei');
      if(cached&&cached.length)void drawPreview(item,cached,keptRevision,null);
    }
    previewStatus(s);void runPreviewQueue(s);
  }

  // Mobile single-column view for Japanese result cards. Promote only the
  // already rendered native cover, leaving titles, links and badges intact.
  // This does not fetch any additional media or claim a cover is a contact sheet.
  function nativeCover(card,anchor){
    const img=card.querySelector('.cover img,.video-cover img,.poster img,.product__item__pic img')||
      anchor.querySelector('img');
    if(img){
      const hint=[img.getAttribute('class'),img.getAttribute('alt'),img.getAttribute('src')].filter(Boolean).join(' ');
      const w=Number(img.getAttribute('width')),h=Number(img.getAttribute('height'));
      if(!/\b(?:avatar|icon|logo|badge|emoji|spacer)\b/i.test(hint)&&!(w>0&&w<64)&&!(h>0&&h<64)){
        return {img,frame:img.closest('.cover,.video-cover,.poster,.product__item__pic')};
      }
    }
    return null;
  }
  function decorateJpCard(card,anchor,patterns,state){
    const cover=nativeCover(card,anchor);
    if(!cover)return false;
    card.classList.add('gxt-jp-card');
    const title=card.querySelector('.video-title,.product__item__text h5,.title');
    if(title){
      decorateTitle(title,patterns||titleMatchers((state||loadState()).watchlist),'jp');
      ensureInlineWatchButton({cell:card,title,region:'jp'},state);
    }
    cover.img.classList.add('gxt-jp-cover');
    if(cover.frame&&card.contains(cover.frame))cover.frame.classList.add('gxt-jp-cover-frame');
    return true;
  }
  function jpLayoutStyle(){
    if(document.getElementById('gxt-jp-layout-style'))return;
    const style=document.createElement('style');style.id='gxt-jp-layout-style';
    style.textContent=`
      @media(max-width:800px){
        .gxt-jp-list{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-flow:row!important;gap:12px!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;margin-inline:auto!important;align-items:start!important}
        .gxt-jp-list>.gxt-jp-item-wrap,.gxt-jp-list>.gxt-jp-card{box-sizing:border-box!important;grid-column:1/-1!important;width:100%!important;min-width:0!important;max-width:100%!important;float:none!important;margin-inline:0!important}
        .gxt-jp-card{box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:100%!important}
        .gxt-jp-card .video-title{font-size:18px!important;font-weight:700!important;line-height:1.4!important;white-space:normal!important;overflow-wrap:anywhere!important}
        .gxt-native-preview-note{color:#666;font:12px/1.4 system-ui,sans-serif;margin:5px 0}
        .gxt-jp-card .gxt-title-person{color:#7042b6!important;background:#f4ecff;border-radius:3px}
        .gxt-jp-card .gxt-title-series{color:#08734b!important;background:#e6f6ee;border-radius:3px}
        .gxt-jp-card .gxt-title-date{color:#a5520a!important;background:#fff1df;border-radius:3px}
      }
      .gxt-jp-card .gxt-jp-cover-frame{box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;max-height:none!important;min-height:0!important;aspect-ratio:auto!important;padding:0!important;overflow:visible!important}
      .gxt-jp-card img.gxt-jp-cover{display:block!important;box-sizing:border-box!important;position:static!important;width:auto!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important;margin-inline:auto!important;transform:none!important;image-rendering:auto!important}
    `;
    document.documentElement.appendChild(style);
  }
  function jpPreviewItem(card,anchor,scope){
    try{
      const url=new URL(gxt231TitleHref(anchor),location.href);
      const id=jpRecordId(url.pathname,scope),cover=nativeCover(card,anchor);
      if(!id||!cover||url.origin!==location.origin)return null;
      return {row:card,cover:cover.img,title:anchor,sourceHref:gxt231TitleHref(anchor),scope,id,key:location.hostname+':'+id,url:url.href};
    }catch{return null;}
  }
  function setJpPreviewNote(item,message){
    if(!previewItemCurrent(item))return;
    let note=item.row.querySelector('[data-gxt-jp-preview-note]');
    if(!note){note=document.createElement('div');note.setAttribute('data-gxt-jp-preview-note','1');note.className='gxt-native-preview-note';(item.cell||item.row).appendChild(note);}
    if(note.textContent!==message)note.textContent=message;
  }
  async function drawJpPreview(item,images,revision=previewRules(item.scope||'en').revision,signal=null){
    if(!previewItemCurrent(item)||!item.cover?.isConnected||!item.row.contains(item.cover))return 'skipped';
    if(!images.length){setJpPreviewNote(item,'未获得可用图片 · 保留原封面');return 'unmatched';}
    if(item.row.getAttribute('data-gxt-jp-preview')==='loaded')return 'shown';
    const source=previewSafeUrl(images[0].src,location.href);
    if(!source){setJpPreviewNote(item,'图片地址无效 · 保留原封面');return 'unmatched';}
    const originalSrc=previewSafeUrl(item.cover.currentSrc||item.cover.getAttribute('src'),location.href);
    if(originalSrc&&source===originalSrc){setJpPreviewNote(item,'仅有原封面 · 未确认其他预览');return 'original';}
    const img=document.createElement('img');
    img.className=item.cover.className+' gxt-jp-cover';
    img.alt='自动匹配的图片，内容未核实';img.decoding='async';img.referrerPolicy='no-referrer';
    // No thumbnail substitution for a full preview. Only replace the original
    // cover after the selected original image actually loads.
    const loaded=await loadDisplayedImage(img,source,'',signal);
    if(loaded.cancelled||signal?.aborted){img.removeAttribute('src');return 'cancelled';}
    if(!previewItemCurrent(item)||!item.cover.isConnected||!item.row.contains(item.cover)||revision!==previewRules(item.scope||'en').revision){img.removeAttribute('src');return 'skipped';}
    if(!loaded.ok){setJpPreviewNote(item,'图片加载失败 · 保留原封面');return 'failed';}
    const original=item.cover.closest('picture')||item.cover;
    if(!item.row.contains(original)){img.removeAttribute('src');return 'skipped';}
    original.replaceWith(img);
    item.row.setAttribute('data-gxt-jp-preview','loaded');
    setJpPreviewNote(item,'自动匹配图片 · 内容未核实');
    item.cover=img;
    return 'shown';
  }
  function startJpPreviews(list,items){
    if(items.length&&items.every(item=>item.scope==='javdb'))return;
    if(!items.length||previewSession||list.getAttribute('data-gxt-preview-controller'))return;
    list.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);
    const toolbar=document.createElement('div');toolbar.className='gxt-jp-preview-toolbar';
    Object.assign(toolbar.style,{display:'flex',flexWrap:'wrap',gap:'8px',alignItems:'center',background:'#eef8f1',border:'1px solid #c4e3d0',color:'#096740',padding:'9px',margin:'8px 0',borderRadius:'10px',font:'13px system-ui,sans-serif'});
    const status=document.createElement('span'),toggle=document.createElement('button'),verify=document.createElement('button');
    toggle.type='button';verify.type='button';verify.textContent='打开验证页';verify.hidden=true;
    const tip=document.createElement('span');tip.textContent='仅识别已标明或已校准的预览；无预览时保留原封面。';
    toolbar.append(status,toggle,verify,tip);list.before(toolbar);
    const seen=new Set();
    const queue=items.filter(item=>{if(seen.has(item.id))return false;seen.add(item.id);return true;}).slice(0,PREVIEW_MAX_ROWS);
    const state=previewSession={items:queue,index:0,shown:0,unmatched:0,failures:0,running:false,paused:false,stopped:false,reason:'',verifyUrl:'',status,toggle,verify};
    toggle.addEventListener('click',()=>{
      if(state.paused){state.paused=false;state.reason='';state.verifyUrl='';state.failures=0;previewStatus(state);void runPreviewQueue(state);}
      else{state.paused=true;state.reason='手动暂停';state.imageAbort?.abort();previewStatus(state);}
    });
    verify.addEventListener('click',()=>{if(!state.verifyUrl)return;if(state.reason==='站点需要手动验证')openMagnetVerify('',state.verifyUrl);else openUrl(state.verifyUrl);});
    previewStatus(state);void runPreviewQueue(state);
  }
  function initJpLargeCards(){
    initNativeListBatches();
    if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      if(!listPreviewOn())return;
      if(document.querySelector('.movie-list.gxt-jp-list .gxt-jp-card'))return;
      const state=loadState(),patterns=titleMatchers(state.watchlist);
      for(const list of document.querySelectorAll('.movie-list')){
        let decorated=0;
        for(const card of list.querySelectorAll('.item')){
          const anchor=card.querySelector('a.box')||card.querySelector('a:is([href*="/v/"],[data-gxt-href*="/v/"])');
          if(!anchor)continue;
          let u;try{u=new URL(gxt231TitleHref(anchor),location.href);}catch{continue;}
          if(u.origin!==location.origin||!/^\/v\/[^/]+/i.test(u.pathname))continue;
          if(batchRowHidden(card))continue;
          const titled=card.querySelector('.video-title,.title');
          if(titled)ensureInlineWatchButton({cell:card,title:titled,region:'jp'},state);
          if(decorateJpCard(card,anchor,patterns,state)){
            if(card.parentElement===list)card.classList.add('gxt-jp-item-wrap');
            else if(card.parentElement?.parentElement===list)card.parentElement.classList.add('gxt-jp-item-wrap');
            decorated++;
          }
        }
        if(decorated){
          list.classList.add('gxt-jp-list');
          jpLayoutStyle();
        }
      }
      return;
    }
    if(!isFc2dbSite()||!/^\/new(?:\/|$)/i.test(location.pathname))return;
    // FC2DB layouts vary. Require an actual native image and identifiable
    // result links in a repeated group before changing any container.
    const records=[];
    for(const card of document.querySelectorAll('.product__item,.product-item,.movie-item,.video-item')){
      for(const anchor of card.querySelectorAll('a[href]')){
        let url;try{url=new URL(gxt231TitleHref(anchor),location.href);}catch{continue;}
        if(url.origin!==location.origin||!/(?:^|[\/_-])\d{5,12}(?:$|[\/_.-])/i.test(url.pathname))continue;
        if(nativeCover(card,anchor)){records.push({card,anchor});break;}
      }
    }
    const groups=new Map();
    for(const record of records){
      let wrap=record.card;
      for(let depth=0;depth<3&&wrap.parentElement&&wrap.parentElement!==document.body;depth++,wrap=wrap.parentElement){
        const parent=wrap.parentElement;
        if(!groups.has(parent))groups.set(parent,new Map());
        const bucket=groups.get(parent);
        if(!bucket.has(wrap))bucket.set(wrap,[]);
        bucket.get(wrap).push(record);
      }
    }
    const handled=new Set();
    for(const [parent,bucket] of groups){
      // Only change a repeated row/grid, never a header, navigation or page root.
      if(bucket.size<2||bucket.size!==parent.children.length||[...bucket.values()].some(v=>v.length!==1||handled.has(v[0].card)))continue;
      parent.classList.add('gxt-jp-list');const items=[];
      for(const [wrap,[record]] of bucket){
        wrap.classList.add('gxt-jp-item-wrap');
        decorateJpCard(record.card,record.anchor);
        handled.add(record.card);const item=jpPreviewItem(record.card,record.anchor,'fc2db');if(item)items.push(item);
      }
      jpLayoutStyle();startJpPreviews(parent,items);
    }
  }

  // Shared interaction layer: one selection listener, one modal, no page-wide polling.
  const GXT221_TITLE='.gxt-readable-title,.gxt-item-title,.gxt-name,.gxt-bar-title,.gxt-avsox-title,.video-title,.movie-name,.gxt-row-title,td.name a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),table.torrent-list td:nth-child(2) a:is([href*="/view/"],[data-gxt-href*="/view/"]):not(.comments):not([href*="#comments"]),a[data-gxt231-key],h5.name a,a.text-h5,.text-h5 a,.q-item__label,table.table td.text-wrap>a[title],h1,h2,h3.panel-title,.panel-heading h3';
  const GXT221_IMAGES='img.gxt-229-image,.gxt-unread-preview img,.gxt-preview-gallery img,[data-unread-preview] img,[data-feed-preview] img,[data-gxt-inline-preview] img,img.gxt-row-pic,#gxt-avsox-plain .gxt-cover img,#gxt-avsox-plain img,.gxt-jp-card img';
  function gxt227TitleTarget(element){
    const t=element?.nodeType===1?element:element?.parentElement;
    if(!t?.closest||t.closest('button:not(.gxt-avsox-title),input,textarea,select,img,[contenteditable],#gxt-221-selection,#gxt-221-modal,.gxt-name-row,[data-gxt-115-slot]'))return null;
    const comment=t.closest('a.comments,a[href*="#comments"],a[data-gxt-href*="#comments"]');if(comment)return null;
    return t.closest(GXT221_TITLE+',a[data-gxt-selection-link]')||null;
  }
  function gxt221HasTitleSelection(element){
    const sel=window.getSelection(),title=gxt227TitleTarget(element);
    if(!sel||sel.isCollapsed||!sel.toString().trim()||!title)return false;
    try{return sel.containsNode(title,true);}catch{return false;}
  }
  function gxt227TouchBlocksClick(ticket,title,now){
    return !!(ticket&&title&&(ticket.title===title||ticket.title.contains(title)||title.contains(ticket.title))&&now<=ticket.until&&(ticket.long||ticket.selected||ticket.moved||now-ticket.at>=400));
  }
  function gxt221EnableZoom(){
    // Native page zoom stays under the site's/browser's own viewport policy.
    // Our full-screen image viewer implements pinch zoom independently.
  }
  let gxt226ViewportSaved=null;
  function gxt226PanelViewport(open){
    if(open){
      if(gxt226ViewportSaved)return;
      const metas=[...document.querySelectorAll('meta[name="viewport" i]')];
      gxt226ViewportSaved=metas.map(meta=>({meta,content:meta.content}));
      if(!metas.length&&document.head){const meta=document.createElement('meta');meta.name='viewport';document.head.append(meta);metas.push(meta);gxt226ViewportSaved.push({meta,added:true});}
      for(const meta of metas)meta.content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover';
    }else if(gxt226ViewportSaved){
      for(const item of gxt226ViewportSaved){if(item.added)item.meta.remove();else item.meta.content=item.content;}
      gxt226ViewportSaved=null;
    }
  }
  function gxt223TopLayer(node){
    const parent=root?.parentElement||document.documentElement||document.body;
    if(node.parentElement!==parent||parent.lastElementChild!==node){
      if(node.parentElement)node.remove();
      parent.append(node);
    }
  }
  function gxt223Sources(entry){
    const all=entry.region==='jp'?[['javdb','JavDB'],['sukebei','Sukebei'],['avsox','AVSOX'],['btsow','BTSOW'],['bt4g','BT4G'],['custom','自定义']]:[['1337','1337'],['btsow','BTSOW'],['bt4g','BT4G']];
    return all;
  }
  function gxt223ApplySite(entry,state,source,keyword,page){
    if(!gxt223Sources(entry).some(x=>x[0]===source))throw Error('站点不适用于该分类');
    const typed=String(page||'').trim(),url=typed?validNavigationEntry(typed):'';
    if(typed&&(!url||bareListHome(url)||!watchPageMatchesSource(url,source,state)))throw Error('请填写该站的具体列表地址，不能是首页或其他站。');
    const words={...(entry.sourceKeywords||{})},pages={...(entry.sourcePageUrls||{})},word=cleanWatchKeyword(keyword);
    if(word&&word!==watchKeyword(entry))words[source]=word;else delete words[source];
    if(url)pages[source]=url;else delete pages[source];
    if(Object.keys(words).length)entry.sourceKeywords=words;else delete entry.sourceKeywords;
    if(Object.keys(pages).length)entry.sourcePageUrls=pages;else delete entry.sourcePageUrls;
  }
  function gxt223Menu(title,actions){
    const {card,dismiss}=gxt221Modal(title);
    const grid=document.createElement('div');grid.className='gxt-221-grid';card.append(grid);
    const add=(label,fn,tone='')=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.className=tone;b.addEventListener('click',()=>{dismiss();try{const result=fn();if(result?.catch)result.catch(e=>toast(e.message));}catch(e){toast(e.message);}});grid.append(b);};
    for(const action of actions)add(...action);
    return {card,dismiss};
  }
  function gxt223EditSite(key,source,label){
    const entry=entryByKey(loadState(),key);if(!entry)return;
    const {card,dismiss}=gxt221Modal(label+' · 独立入口');
    const field=(title,value,placeholder)=>{const l=document.createElement('label');l.className='gxt-223-label';l.textContent=title;const input=gxt221KeywordInput(value);input.placeholder=placeholder;l.append(input);card.append(l);return input;};
    const word=field('专用关键词（留空用通用词）',entry.sourceKeywords?.[source]||'',watchKeyword(entry));word.maxLength=80;
    const url=field('固定列表链接（留空自动搜索）',entry.sourcePageUrls?.[source]||'','https://');url.maxLength=2048;url.inputMode='url';
    const note=document.createElement('p');note.textContent='固定链接优先，其次专用关键词，再用通用词。仅影响本站入口；扫描仍使用原有关键词规则。';card.append(note);
    const grid=document.createElement('div');grid.className='gxt-221-grid';card.append(grid);
    const save=document.createElement('button');save.type='button';save.className='series';save.textContent='保存';grid.append(save);
    const back=document.createElement('button');back.type='button';back.textContent='返回站点';grid.append(back);
    back.addEventListener('click',()=>{dismiss();gxt223SiteMenu(key);});
    save.addEventListener('click',()=>{try{
      if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再修改');
      requireWritable();const state=loadState(),latest=entryByKey(state,key);if(!latest)return toast('关注已不存在');
      gxt223ApplySite(latest,state,source,word.value,url.value);saveState(state);dismiss();rememberKeywordChange();toast(label+' 已保存');gxt223SiteMenu(key);
    }catch(e){toast(e.message);}});
  }
  function gxt223SiteMenu(key){
    const state=loadState(),entry=entryByKey(state,key);if(!entry)return;
    const current=entrySourceId(state,entry);
    return gxt223Menu(entry.name+' · 各站入口',gxt223Sources(entry).map(([source,label])=>[
      (current===source?'当前 · ':'')+label+' · '+(entry.sourcePageUrls?.[source]?'固定链接':entry.sourceKeywords?.[source]?'专用词':'通用词'),
      ()=>gxt223EditSite(key,source,label),current===source?'series':''
    ]));
  }
  function gxt235MoveWatch(key,top){
    const state=loadState(),entry=entryByKey(state,key);if(!entry)return;
    const order=sortedWatches(state,entry.catId).map(keyOf).filter(k=>k!==key);
    if(top)order.unshift(key);else order.push(key);
    if(gxt233OrderSave(entry.catId,order)){toast('排序已保存');if(root?.style.display==='flex')render();}
  }
  function gxt223WatchMenu(key){
    const entry=entryByKey(loadState(),key);if(!entry)return;
    gxt223Menu(entry.name,[
      ['移到分类顶部',()=>gxt235MoveWatch(key,true)],
      ['移到分类底部',()=>gxt235MoveWatch(key,false)],
      ['查看本地库',()=>openWatchDetail(key,'all'),'series'],
      ['编辑名称 / 分类',()=>editWatch(key)],
      ['修改通用关键词',async()=>{
        if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再修改');
        const value=await askFrosted({title:'通用关键词（留空恢复自动）',value:watchKeyword(entry),ok:'保存'});
        if(value===null)return;
        requireWritable();const state=loadState(),latest=entryByKey(state,key);if(!latest)return;
        const word=cleanWatchKeyword(value);if(!word||word===automaticKeyword(latest))delete latest.keyword;else latest.keyword=word;
        saveState(state);rememberKeywordChange();toast('通用关键词已保存');
      }],
      ['各站独立入口',()=>gxt223SiteMenu(key)],
      ['取消关注',()=>removeWatch(key),'danger']
    ]);
  }
  function gxt223CollectionMenu(id,key){
    const x=loadCollection().items[id];if(!x)return;
    gxt223Menu(x.title,[
      ['编辑 / 归类',()=>{if(scanning||collectionBusy)return toast('请等待当前操作结束');view={type:'collection-edit',key,id,parent:view};render();},'series'],
      ['取消收藏',()=>deleteCollection(id,key),'danger']
    ]);
  }
  function gxt223ManagementTarget(t){
    if(!root||root.style.display!=='flex'||!root.contains(t)||!t?.closest||t.closest('button,a,input,textarea,select,img,[contenteditable]'))return null;
    const watch=t.closest('.gxt-name-row');
    if(watch){const name=watch.querySelector('.gxt-item-title[data-key]');return name?{row:watch,key:name.dataset.key}:null;}
    const saved=t.closest('[data-manage-collection]');
    // Record titles remain selectable; press the card background or metadata to manage.
    if(saved&&!t.closest('.gxt-item-title,.gxt-readable-title'))return {row:saved,id:saved.dataset.manageCollection,key:saved.dataset.manageKey||''};
    return null;
  }
  function gxt223BindManagement(hide){
    let hold=null,timer=0,blocked=null,sort=null,sortBlock=0,shortTap=null;
    const sortName=target=>target?.closest?.('.gxt235-sort-title');
    const sortStart=e=>{
      const name=sortName(e.target);if(!name||view?.type!=='cat'||e.isPrimary===false||e.button!==0)return false;
      const row=name.closest('.gxt-name-row'),parent=row?.parentElement;if(!row||!parent)return false;
      if(sort)return true;
      sortBlock=0;shortTap=null;
      const t={row,parent,name,pointer:e.pointerId,pointerType:e.pointerType,x:e.clientX,y:e.clientY,lastY:e.clientY,armed:false,drag:false,scroll:false,original:[...parent.querySelectorAll('.gxt-name-row')],cat:view.catId,raf:0};
      t.after=t.original.at(-1)?.nextSibling||null;sort=t;
      try{name.setPointerCapture(e.pointerId);}catch{}
      t.timer=setTimeout(()=>{if(sort!==t||t.scroll||!row.isConnected)return;t.armed=true;hide();row.classList.add('gxt233-dragging');try{navigator.vibrate?.(20);}catch{}},480);
      return true;
    };
    const sortPlace=t=>{
      const rows=[...t.parent.querySelectorAll('.gxt-name-row')].filter(r=>r!==t.row);
      const before=rows.find(r=>{const b=r.getBoundingClientRect();return t.lastY<b.top+b.height/2;});
      if(before){if(t.row.nextElementSibling!==before)t.parent.insertBefore(t.row,before);}else if(rows.length&&rows.at(-1).nextElementSibling!==t.row)rows.at(-1).after(t.row);
    };
    const sortAuto=t=>{if(sort!==t||!t.drag)return;const box=bodyEl?.getBoundingClientRect();if(box){const dy=t.lastY<box.top+56?-12:t.lastY>box.bottom-56?12:0;if(dy){bodyEl.scrollTop+=dy;sortPlace(t);}}t.raf=requestAnimationFrame(()=>sortAuto(t));};
    const sortMove=e=>{
      const t=sort;if(!t||t.pointer!==e.pointerId)return false;
      const y=e.clientY,dy=y-t.lastY;t.lastY=y;
      if(!t.armed){if(Math.hypot(e.clientX-t.x,y-t.y)>10){clearTimeout(t.timer);t.scroll=true;}if(t.scroll&&bodyEl)bodyEl.scrollTop-=dy;}
      else if(Math.abs(y-t.y)>8||t.drag){if(!t.drag){t.drag=true;sortAuto(t);}sortPlace(t);}
      if(t.scroll||t.armed){if(e.cancelable)e.preventDefault();e.stopPropagation?.();}
      return true;
    };
    const sortEnd=(e,cancelled=false)=>{
      const t=sort;if(!t||t.pointer!==e.pointerId)return false;
      sort=null;clearTimeout(t.timer);if(t.raf)cancelAnimationFrame(t.raf);t.row.classList.remove('gxt233-dragging');
      if(t.drag){
        const ok=!cancelled&&t.row.isConnected&&gxt233OrderSave(t.cat,[...t.parent.querySelectorAll('.gxt-name-row .gxt-item-title[data-key]')].map(n=>n.dataset.key));
        if(!ok){for(const row of t.original)if(row.isConnected)t.parent.insertBefore(row,t.after?.parentNode===t.parent?t.after:null);}else toast('排序已保存');
      }else if(t.armed&&!cancelled){gxt223WatchMenu(t.name.dataset.key);}
      if(t.drag||t.armed||t.scroll){sortBlock=Date.now()+1000;if(e.cancelable)e.preventDefault();e.stopPropagation?.();}
      try{t.name.releasePointerCapture(e.pointerId);}catch{}
      if(!cancelled&&!t.drag&&!t.armed&&!t.scroll&&t.pointerType==='touch'&&t.name.isConnected){shortTap={name:t.name,until:Date.now()+500};if(e.cancelable)e.preventDefault();e.stopPropagation?.();onRootClick({target:t.name,preventDefault:()=>{}});}
      return true;
    };
    const cancel=()=>{clearTimeout(timer);hold?.row.classList?.remove('gxt233-dragging');hold=null;};
    const start=(e,x,y,pointer,touch)=>{
      blocked=null;if(hold){cancel();return;}
      const target=gxt223ManagementTarget(e.target);if(!target)return;
      const ticket={...target,pointer,x,y,touch,armed:false,drag:false,cat:view?.type==='cat'?view.catId:'',original:null};hold=ticket;
      timer=setTimeout(()=>{if(hold!==ticket||!ticket.row.isConnected)return;ticket.armed=true;hide();window.getSelection()?.removeAllRanges();if(ticket.cat&&!ticket.id)ticket.row.classList?.add('gxt233-dragging');},520);
    };
    const move=(e,x,y)=>{
      const t=hold;if(!t)return;
      if(!t.armed){if(Math.hypot(x-t.x,y-t.y)>12)cancel();return;}
      if(!t.cat||t.id||Math.abs(y-t.y)<10&&!t.drag)return;
      if(e.cancelable)e.preventDefault();
      const parent=t.row.parentElement;if(!parent)return;
      if(!t.drag){t.drag=true;t.original=[...parent.querySelectorAll('.gxt-name-row')];t.after=t.original.at(-1)?.nextSibling||null;}
      const rows=[...parent.querySelectorAll('.gxt-name-row')].filter(row=>row!==t.row);
      const before=rows.find(row=>{const box=row.getBoundingClientRect();return y<box.top+box.height/2;});
      if(before)parent.insertBefore(t.row,before);else if(rows.length)rows.at(-1).after(t.row);
      const box=bodyEl?.getBoundingClientRect();if(box){if(y<box.top+45)bodyEl.scrollTop-=18;else if(y>box.bottom-45)bodyEl.scrollTop+=18;}
    };
    const finish=(cancelled=false)=>{
      const t=hold;if(!t)return;cancel();
      if(t.drag){const parent=t.row.parentElement;if(cancelled||!parent||!gxt233OrderSave(t.cat,[...parent.querySelectorAll('.gxt-name-row .gxt-item-title[data-key]')].map(n=>n.dataset.key))){if(parent&&t.original)for(const row of t.original)parent.insertBefore(row,t.after?.parentNode===parent?t.after:null);}else toast('排序已保存');blocked={row:t.row,until:Date.now()+900};return;}
      if(!cancelled&&t.armed){blocked={row:t.row,until:Date.now()+900};if(t.id)gxt223CollectionMenu(t.id,t.key);else gxt223WatchMenu(t.key);}
    };
    window.addEventListener('touchstart',e=>{if(typeof PointerEvent!=='undefined'&&sortName(e.target))return;if(e.touches.length!==1){finish(true);return;}const t=e.touches[0];start(e,t.clientX,t.clientY,t.identifier,true);},{capture:true,passive:true});
    window.addEventListener('touchmove',e=>{if(!hold?.touch)return;const t=[...e.touches].find(x=>x.identifier===hold.pointer);if(t)move(e,t.clientX,t.clientY);},{capture:true,passive:false});
    window.addEventListener('touchend',()=>{if(hold?.touch)finish();},true);
    window.addEventListener('touchcancel',()=>{if(hold?.touch)finish(true);},true);
    window.addEventListener('pointerdown',e=>{if(sort&&e.isPrimary===false){sortEnd({pointerId:sort.pointer},true);return;}if(sortStart(e))return;if(e.pointerType==='touch')return;if(e.isPrimary===false){finish(true);return;}if(e.button===0)start(e,e.clientX,e.clientY,e.pointerId,false);},true);
    window.addEventListener('pointermove',e=>{if(sortMove(e))return;if(hold&&!hold.touch&&hold.pointer===e.pointerId)move(e,e.clientX,e.clientY);},true);
    window.addEventListener('pointerup',e=>{if(sortEnd(e))return;if(hold&&!hold.touch&&hold.pointer===e.pointerId)finish();},true);
    window.addEventListener('pointercancel',e=>{if(sortEnd(e,true))return;if(hold&&!hold.touch)finish(true);},true);
    window.addEventListener('scroll',()=>{if(hold&&!hold.drag)cancel();},true);
    window.addEventListener('contextmenu',e=>{if(gxt223ManagementTarget(e.target))e.preventDefault();},true);
    window.addEventListener('click',e=>{if(shortTap&&Date.now()<shortTap.until&&shortTap.name.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();shortTap=null;return;}if(Date.now()<sortBlock&&sortName(e.target)){e.preventDefault();e.stopImmediatePropagation();return;}if(blocked&&Date.now()<blocked.until&&blocked.row.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();blocked=null;}},true);
  }
  function gxt221Modal(title,onClose){
    const previous=document.getElementById('gxt-221-modal');if(previous){if(previous._gxtClose)previous._gxtClose();else previous.remove();}
    const wrap=document.createElement('div');wrap.id='gxt-221-modal';wrap.className='gxt-221-overlay';
    const card=document.createElement('section');card.className='gxt-221-dialog';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');card.setAttribute('aria-label',title);
    const h=document.createElement('div');h.className='gxt-221-heading';h.textContent=title;
    const close=document.createElement('button');close.type='button';close.textContent='关闭';close.className='gxt-221-close';
    const dismiss=()=>{wrap.remove();document.removeEventListener('keydown',onKey);onClose?.();};wrap._gxtClose=dismiss;
    const onKey=e=>{if(e.key==='Escape')dismiss();};
    close.addEventListener('click',dismiss);wrap.addEventListener('click',e=>{if(e.target===wrap)dismiss();});
    close.textContent='← 返回';h.prepend(close);card.append(h);wrap.append(card);gxt223TopLayer(wrap);document.addEventListener('keydown',onKey);
    return {card,dismiss};
  }
  function gxt221KeywordInput(name){
    const input=document.createElement('input');input.className='gxt-221-input';input.value=name;input.maxLength=180;input.placeholder='可编辑关键词';input.setAttribute('aria-label','名称或搜索词');input.setAttribute('enterkeyhint','search');return input;
  }
  function gxt221OpenSelection(name,mode,source,scope){
    const {card,dismiss}=gxt221Modal(mode==='follow'?'添加关注':'搜索');
    const input=gxt221KeywordInput(name);card.append(input);
    const list=document.createElement('div');list.className='gxt-221-grid';card.append(list);
    const add=(label,fn,tone='')=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.className=tone;b.addEventListener('click',fn);list.append(b);};
    const word=()=>input.value.replace(/\s+/g,' ').trim();
    if(mode==='follow'){
      const cats=[...CATS].sort((a,b)=>Number(b.region===scope)-Number(a.region===scope));
      for(const cat of cats)add(cat.label,()=>{
        const clean=word();if(!clean)return toast('请填写名称');
        if(typeof scanning!=='undefined'&&(scanning||foreignLease()))return toast('请等待扫描完成');
        try{
          const state=loadState();
          if(state.watchlist.some(e=>e.catId===cat.id&&sameWatchName(e.name,clean)))return toast('该分类已关注');
          requireWritable();state.watchlist.push({catId:cat.id,region:cat.region,name:clean});saveState(state);dismiss();toast('已加入关注：'+clean);
          if(root?.style.display==='flex')render();
        }catch(err){toast('添加失败：'+err.message);}
      },cat.id.endsWith('series')?'series':'person');
    }else{
      for(const [label,kind,urlOf] of rescueGroups({source,region:scope}).flat())add(label,()=>{
        const clean=word();if(!clean)return toast('请填写关键词');
        const url=urlOf(encodeURIComponent(clean));if(!url)return toast('搜索地址无效');
        dismiss();openUrl(url);
      },kind);
      if(!list.children.length){const note=document.createElement('div');note.textContent='还没有搜索站点，请在导航「更多」中设置。';card.append(note);}
    }
  }
  function gxt221ImageViewer(img){
    if(document.getElementById('gxt-221-viewer'))return;
    const src=img.currentSrc||img.src;if(!src||!img.naturalWidth)return;
    const wrap=document.createElement('div');wrap.id='gxt-221-viewer';wrap.className='gxt-221-viewer';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','全屏看图');
    const stage=document.createElement('div');stage.className='gxt-221-stage';
    const copy=document.createElement('img');copy.src=src;copy.alt=img.alt||'预览图';copy.draggable=false;stage.append(copy);
    const bar=document.createElement('div');bar.className='gxt-221-viewbar';wrap.append(stage,bar);
    let scale=1,x=0,y=0,lastPinch=null;const pointers=new Map();
    const bound=()=>{const w=copy.clientWidth,h=copy.clientHeight;const mx=Math.max(0,(w*scale-stage.clientWidth)/2),my=Math.max(0,(h*scale-stage.clientHeight)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));};
    const paint=()=>{bound();copy.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';};
    const zoom=(next,cx=stage.clientWidth/2,cy=stage.clientHeight/2)=>{
      next=Math.max(1,Math.min(6,next));const dx=cx-stage.clientWidth/2,dy=cy-stage.clientHeight/2,ratio=next/scale;
      x=dx-(dx-x)*ratio;y=dy-(dy-y)*ratio;scale=next;paint();
    };
    const add=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);bar.append(b);};
    const close=()=>{wrap.remove();document.removeEventListener('keydown',key);window.removeEventListener('resize',paint);};wrap._gxt230Close=close;
    const key=e=>{if(e.key==='Escape'){e.preventDefault();close();}};
    add('−',()=>zoom(scale/1.4));add('重置',()=>{scale=1;x=y=0;paint();});add('＋',()=>zoom(scale*1.4));const back=document.createElement('button');back.type='button';back.textContent='← 返回';back.className='gxt235-viewback';back.addEventListener('click',close);wrap.append(back);
    stage.addEventListener('pointerdown',e=>{stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});lastPinch=null;});
    stage.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pointers.size===2){
        const [a,b]=[...pointers.values()],rect=stage.getBoundingClientRect();
        const d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2-rect.left,cy=(a.y+b.y)/2-rect.top;
        if(lastPinch&&lastPinch.d>0){x+=cx-lastPinch.cx;y+=cy-lastPinch.cy;zoom(scale*d/lastPinch.d,cx,cy);}
        lastPinch={d,cx,cy};
      }else if(pointers.size===1){x+=e.clientX-prev.x;y+=e.clientY-prev.y;paint();}
    });
    const end=e=>{pointers.delete(e.pointerId);lastPinch=null;};
    for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,end);
    stage.addEventListener('dblclick',e=>{const r=stage.getBoundingClientRect();zoom(scale>1?1:2.5,e.clientX-r.left,e.clientY-r.top);});
    stage.addEventListener('wheel',e=>{e.preventDefault();const r=stage.getBoundingClientRect();zoom(scale*(e.deltaY>0?.8:1.25),e.clientX-r.left,e.clientY-r.top);},{passive:false});
    copy.addEventListener('load',paint);gxt223TopLayer(wrap);gxt230ArmBack();document.addEventListener('keydown',key);window.addEventListener('resize',paint);
  }
  function gxt225SelectionPosition(rect,vp,width,height,toolbarWidth,toolbarHeight){
    const left=vp?.offsetLeft||0,top=vp?.offsetTop||0,w=vp?.width||width,h=vp?.height||height;
    const margin=12,low=Math.max(top+margin,top+h-toolbarHeight-margin);
    // System menu geometry is not exposed to page scripts. Leave about one
    // button-height between the title and our toolbar; flip only at edges.
    const gap=56,below=rect.bottom+gap,above=(Number.isFinite(rect.top)?rect.top:rect.bottom)-gap-toolbarHeight;
    const y=below<=low?Math.max(top+margin,below):above>=top+margin?Math.min(low,above):Math.max(top+margin,Math.min(low,below));
    const wanted=Number.isFinite(rect.left)?rect.left:left+(w-toolbarWidth)/2;
    return {left:Math.max(left+8,Math.min(left+w-toolbarWidth-8,wanted)),top:y};
  }
  function initSelectionWatchShortcut(){
    if(document.getElementById('gxt-221-selection'))return;
    gxt221EnableZoom();
    const style=document.createElement('style');style.id='gxt-221-style';
    style.textContent=`
      ${GXT221_TITLE}{user-select:text!important;-webkit-user-select:text!important;-webkit-touch-callout:none!important}
      html.gxt-ui-219.gxt-ui-219 :is(a[data-gxt-hold="1"],#gxt-root .gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title,#gxt-avsox-plain .gxt-avsox-title,html.gxt-avsox-tidy a.movie-card[data-gxt-title-row] :is(.title,.movie-name)){text-decoration:none!important;text-decoration-line:none!important}
      html.gxt-ui-219.gxt-ui-219 :is(a[data-gxt-hold="1"],a[data-gxt-hold="1"] span){text-decoration:none!important;text-decoration-line:none!important}
      html.gxt-ui-219.gxt-list-mode.gxt-list-mode table.table-list td.name a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),
      html.gxt-ui-219.gxt-list-mode.gxt-list-mode table.torrent-list a:is([href*="/view/"],[data-gxt-href*="/view/"]),
      html.gxt-ui-219.gxt-list-mode.gxt-list-mode .movie-list .item a[data-gxt-href*="/v/"],
      html.gxt-ui-219.gxt-avsox-tidy.gxt-avsox-tidy a.movie-card[data-gxt-title-row]{text-decoration:none!important;text-decoration-line:none!important}
      #gxt-root .gxt-name-row .gxt-item-title{user-select:none!important;-webkit-user-select:none!important;-webkit-touch-callout:none!important}
      #gxt-root [data-manage-collection] .gxt-item-meta{user-select:none!important;-webkit-user-select:none!important}
      #gxt-221-modal .danger{background:#fee2e2;color:#b91c1c}
      #gxt-221-modal .gxt-223-label{display:block;font:600 14px/1.4 system-ui;color:#52606d;margin:12px 0 6px}
      ${GXT221_IMAGES}{cursor:zoom-in}
      #gxt-root,#gxt-root .gxt-body{touch-action:pan-y pinch-zoom!important}
      #gxt-avsox-plain{touch-action:pan-y pinch-zoom!important}
      html #gxt-root{box-sizing:border-box!important;width:100%!important;max-width:100vw!important;min-width:0!important;overflow-x:hidden!important}
      html #gxt-root :is(.gxt-top,.gxt-body,.gxt-bottom,.gxt-nav){min-width:0!important;max-width:100%!important;overflow-x:hidden!important}
      html #gxt-root img{max-width:100%!important}
      html .gxt231-magnet-flag{display:inline-block!important;width:max-content;max-width:100%;margin:3px 6px 4px 0;padding:2px 7px;border-radius:7px;background:#e1f5e9;color:#17613b;font:650 12px/1.4 system-ui,sans-serif;vertical-align:middle;user-select:none;-webkit-user-select:none;pointer-events:none}
      html :is(a[data-gxt231-key],a[data-gxt231-key] *){text-decoration:none!important;user-select:text!important;-webkit-user-select:text!important;-webkit-touch-callout:none!important}
      #gxt-221-selection{position:fixed;z-index:2147483647;display:none;gap:8px;padding:6px;border-radius:12px;background:#fff;box-shadow:0 3px 15px #0004;max-width:calc(100vw - 16px)}
      #gxt-221-selection button,#gxt-221-modal button,#gxt-221-viewer button{appearance:none;min-height:40px;padding:7px 14px;border:0;border-radius:10px;color:#23433b;background:#e6f0fa;font:650 15px/1.3 system-ui,sans-serif;cursor:pointer}
      #gxt-221-selection button:first-child,#gxt-221-modal .series{background:#6ee7b7;color:#14532d}
      #gxt-221-modal .person{background:#f3e8ff;color:#7e22ce}
      #gxt-221-modal .gxt-221-close{background:#f1f5f9;color:#475569}
      .gxt-221-overlay{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:flex-start;justify-content:center;padding:12vh 16px 16px;background:#0005;box-sizing:border-box;overflow:auto}
      .gxt-221-dialog{width:min(440px,100%);background:#fff;padding:16px;border-radius:16px;box-sizing:border-box;box-shadow:0 10px 35px #0003;color:#172033;font:500 16px system-ui}
      .gxt-221-heading{display:flex;justify-content:space-between;align-items:center;font-weight:750;margin-bottom:12px}
      .gxt-221-input{box-sizing:border-box;width:100%;height:44px;padding:8px 12px;border:1px solid #ccd8d4;border-radius:10px;background:#fff;color:#172033;font:500 16px system-ui}
      .gxt-221-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
      .gxt-221-viewer{position:fixed;inset:0;z-index:2147483647;background:#090b10;display:flex;flex-direction:column;box-sizing:border-box;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
      .gxt-221-stage{flex:1;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none}
      #gxt-221-viewer img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;transform-origin:center;user-select:none;-webkit-user-select:none;pointer-events:none}
      .gxt-221-viewbar{display:flex;justify-content:center;gap:8px;padding:10px}
      #gxt-221-viewer button{background:#273344;color:#fff;min-width:46px}
      html #gxt-root .gxt-unread-tools .gxt-115-unavailable,html [data-gxt-115-slot] .gxt-115-unavailable,html .gxt-magnet-state.is-none{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:40px!important;padding:7px 12px!important;min-width:84px!important;border-radius:999px!important;border:1px solid #dce2e8!important;background:#f1f5f9!important;color:#64748b!important;font:650 15px/1.2 system-ui,sans-serif!important;box-shadow:none!important;cursor:default!important}
      html #gxt-root .gxt-unread-tools .gxt-115-link{min-width:84px!important}
      html #gxt-root .gxt-unread-tools button.gxt-magnet-state.is-wait,html [data-gxt-115-slot] button.gxt-magnet-button.is-off{background:#f1f5f9!important;color:#475569!important;border-color:#dce2e8!important;min-width:84px!important}
    `;
    document.documentElement.append(style);
    const toolbar=document.createElement('div');toolbar.id='gxt-221-selection';
    const follow=document.createElement('button');follow.type='button';follow.textContent='＋关注';
    const search=document.createElement('button');search.type='button';search.textContent='搜索';
    toolbar.append(follow,search);gxt223TopLayer(toolbar);
    let selected='',scope='en',source='',timer=0,pressed=false,touching=false,lastBox='';
    const hide=()=>{if(toolbar.style.display!=='none')toolbar.style.display='none';if(!pressed)selected='';lastBox='';};
    const show=()=>{
      if(pressed||touching||document.getElementById('gxt-221-modal')||document.getElementById('gxt-221-viewer'))return;
      const sel=window.getSelection(),name=sel?.toString().replace(/\s+/g,' ').trim()||'';
      const node=sel?.anchorNode,element=node?.nodeType===1?node:node?.parentElement;
      if(!name||name.length>180||sel?.isCollapsed||!sel?.rangeCount||!element||element.closest('input,textarea,select,button:not(.gxt-avsox-title),[contenteditable],#gxt-221-selection,#gxt-221-modal'))return hide();
      if(root?.style.display==='flex'&&!root.contains(element))return hide();
      const rect=sel.getRangeAt(0).getBoundingClientRect();if(!rect.width&&!rect.height)return hide();
      const title=gxt227TitleTarget(element);
      // Identical native selection events may fire repeatedly while handles settle.
      const boxKey=[name,Math.round(rect.top),Math.round(rect.bottom),Math.round(rect.left)].join('|');
      if(boxKey===lastBox&&toolbar.style.display==='flex')return;
      lastBox=boxKey;selected=name;
      const record=element.closest('[data-unread-row],[data-review-row]'),item=record&&loadState().items[record.dataset.unreadRow||record.dataset.reviewRow];
      const action=element.closest('.gxt-unread-list-row')?.querySelector('[data-rescue-scope]');
      const inNav=!!element.closest('#gxt-root');source=item?.source||action?.dataset.rescueSource||(inNav?'':sourceFromUrl(location.href));scope=item?.region||action?.dataset.rescueScope||searchScope(source,element);
      gxt223TopLayer(toolbar);toolbar.style.display='flex';
      const titleRect=title?.getBoundingClientRect?.();
      const box=titleRect&&titleRect.height<160?{top:Math.min(rect.top,titleRect.top),bottom:Math.max(rect.bottom,titleRect.bottom),left:titleRect.left}:rect;
      const p=gxt225SelectionPosition(box,window.visualViewport,innerWidth,innerHeight,toolbar.offsetWidth,toolbar.offsetHeight);
      toolbar.style.left=p.left+'px';toolbar.style.top=p.top+'px';
    };
    const schedule=()=>{clearTimeout(timer);if(!touching)timer=setTimeout(show,220);};
    document.addEventListener('selectionchange',schedule);document.addEventListener('mouseup',schedule);
    document.addEventListener('scroll',()=>{if(selected)schedule();},true);
    const resize=()=>{lastBox='';if(selected)schedule();};
    window.visualViewport?.addEventListener('resize',resize);window.visualViewport?.addEventListener('scroll',resize);
    toolbar.addEventListener('pointerdown',e=>{pressed=true;e.preventDefault();});
    toolbar.addEventListener('pointercancel',()=>{pressed=false;schedule();});
    toolbar.addEventListener('pointerup',()=>{setTimeout(()=>{if(pressed){pressed=false;schedule();}},250);});
    for(const [button,mode] of [[follow,'follow'],[search,'search']])button.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();const name=selected;pressed=false;hide();if(!name)return;
      window.getSelection()?.removeAllRanges();gxt221OpenSelection(name,mode,source,scope);
    });
    gxt223BindManagement(hide);
    // Native text selection must own the gesture. Only neutralise the link once,
    // retain the original for a short tap, and cancel the synthetic click after a hold.
    let heldLink=null,heldHref='',holdTimer=0,ticket=null;
    const restoreLink=()=>{
      clearTimeout(holdTimer);
      if(heldLink){if(heldLink.isConnected&&!heldLink.hasAttribute('href')&&heldLink.dataset.gxt231Key!=='1')heldLink.setAttribute('href',heldHref);delete heldLink.dataset.gxtSelectionLink;}
      heldLink=null;heldHref='';
    };
    const begin=(t,x,y)=>{
      if(t?.closest?.('#gxt-221-selection,#gxt-221-modal,#gxt-221-viewer'))return;
      touching=true;clearTimeout(timer);restoreLink();
      const title=gxt227TitleTarget(t);ticket=title?{title,at:Date.now(),until:Infinity,x,y,long:false,selected:false,moved:false}:null;
      if(!title)return;
      const a=t.closest('a[href]');
      if(a&&a.dataset.gxt231Key!=='1'&&/^https?:$/.test(a.protocol)){
        heldLink=a;heldHref=a.getAttribute('href');a.dataset.gxtSelectionLink='1';a.removeAttribute('href');
      }
    };
    const move=(x,y)=>{if(ticket&&Math.hypot(x-ticket.x,y-ticket.y)>12)ticket.moved=true;};
    const end=()=>{
      if(!touching)return;
      touching=false;
      if(ticket){const now=Date.now();ticket.long=ticket.long||now-ticket.at>=400;ticket.selected=gxt221HasTitleSelection(ticket.title);ticket.until=now+1100;}
      // Restore on the actual click (for short taps) or after the gesture settles.
      holdTimer=setTimeout(restoreLink,1200);schedule();
    };
    if('PointerEvent' in window){
      window.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary!==false)begin(e.target,e.clientX,e.clientY);},true);
      window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&e.isPrimary!==false)move(e.clientX,e.clientY);},true);
      window.addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&e.isPrimary!==false)end();},true);
      // Android cancels the pointer when the native selection UI takes over. The
      // subsequent touchend still settles the toolbar; cancel also covers missing touchend.
      window.addEventListener('pointercancel',e=>{if(e.pointerType==='touch'&&e.isPrimary!==false){if(ticket)ticket.long=true;end();}},true);
    }else{
      window.addEventListener('touchstart',e=>{const t=e.touches[0];if(t)begin(e.target,t.clientX,t.clientY);},{capture:true,passive:true});
      window.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)move(t.clientX,t.clientY);},{capture:true,passive:true});
    }
    window.addEventListener('touchend',()=>{end();schedule();},{capture:true,passive:true});
    window.addEventListener('touchcancel',()=>{end();schedule();},{capture:true,passive:true});
    window.addEventListener('contextmenu',e=>{const t=gxt227TitleTarget(e.target);if(ticket&&t&&ticket.title===t)ticket.long=true;},true);
    // Window capture runs before legacy document click delegation.
    window.addEventListener('click',e=>{
      const t=e.target instanceof Element?e.target:e.target?.parentElement;
      if(!t)return;
      if(t.closest('#gxt-221-selection,#gxt-221-modal,#gxt-221-viewer'))return;
      const title=gxt227TitleTarget(t),blocked=gxt227TouchBlocksClick(ticket,title,Date.now())||gxt221HasTitleSelection(t);
      restoreLink();ticket=null;
      if(blocked){e.preventDefault();e.stopImmediatePropagation();schedule();return;}
      const image=t.closest(GXT221_IMAGES);
      if(image&&image.naturalWidth&&!e.ctrlKey&&!e.metaKey){e.preventDefault();e.stopImmediatePropagation();hide();gxt221ImageViewer(image);}
    },true);
  }

  function foreignTitleAnchors(){
    const host=location.hostname;
    if(/(^|\.)knaben\.org$/i.test(host))return [...document.querySelectorAll('table.table td.text-wrap > a[title], .gxt-k-item > a[title]')];
    if(/(^|\.)btsow\./i.test(host))return [...document.querySelectorAll('a.text-h5, .text-h5 a, .q-item__label')].filter(a=>{
      const text=String(a.textContent||'').replace(/\s+/g,' ').trim();
      return text.length>8&&!a.querySelector('svg,img');
    });
    if(/(^|\.)bt4g(?:prx)?\.(?:com|org)$/i.test(host)){
      return [...document.querySelectorAll('a:is([href*="/magnet/"],[data-gxt-href*="/magnet/"]), h5.name a, .list-group-item a')].filter(a=>{
        const text=String(a.textContent||'').replace(/\s+/g,' ').trim();
        return text.length>8&&!a.querySelector('svg,img');
      });
    }
    return [];
  }
  function restyleKnabenRow(anchor){
    const row=anchor.closest('tr');
    if(!row||row.dataset.gxtKnaben==='1')return;
    row.dataset.gxtKnaben='1';
    const cells=[...row.children];
    const text=el=>String(el?.textContent||'').replace(/\s+/g,' ').trim();
    const meta=[text(cells[2]),text(cells[3]),[text(cells[4]),text(cells[5])].filter(Boolean).join('/')].filter(Boolean).join('    ');
    const box=document.createElement('div');
    box.className='gxt-k-item';
    const note=document.createElement('div');
    note.className='gxt-k-meta';
    note.textContent=meta;
    box.append(anchor,note);
    const magnet=looseMagnet(anchor.getAttribute('href')||'');
    if(magnet){
      const slot=document.createElement('div');
      slot.setAttribute('data-gxt-115-slot','1');
      slot.style.cssText='display:flex;flex-flow:row wrap;align-items:center;gap:8px;margin-top:10px';
      const button=document.createElement('a');
      button.className='gxt-magnet-button gxt-115-control is-on';
      button.href='#';button.dataset.magnet=magnet;
      button.textContent='115下载';
      button.style.cssText='display:inline-flex;align-items:center;min-height:36px;padding:6px 14px;border-radius:999px;border:1px solid #f3c1cb;background:#fff;color:#e11d48;font:800 16px/1.2 system-ui,sans-serif;text-decoration:none';
      button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openMagnet(magnet,null);});
      slot.append(button);
      box.appendChild(slot);
    }
    row.replaceChildren(box);
  }
  function paintForeignTitles(){
    const anchors=foreignTitleAnchors();
    if(!anchors.length)return;
    const host=location.hostname;
    const knaben=/(^|\.)knaben\.org$/i.test(host);
    const btsow=/(^|\.)btsow\./i.test(host);
    const size='16px';
    const color='#172033';
    let patterns=null;
    for(const anchor of anchors){
      if(knaben)restyleKnabenRow(anchor);
      const link=anchor.matches('a')?anchor:anchor.closest('a[href]');
      if(link&&link.dataset.gxt231Key!=='1'){
        const raw=gxt231TitleHref(link);
        try{if(gxt231PlainTitle(link,raw)){
          link.addEventListener('click',e=>{if(e.target.closest?.('button,[data-gxt-115-slot]'))return;e.preventDefault();e.stopPropagation();if(!gxt221HasTitleSelection(link))location.assign(gxt231TitleHref(link));},true);
        }else if(knaben&&gxt228StrictMagnet(raw)&&link.closest('.gxt-k-item')?.querySelector('[data-gxt-115-slot]')){
          link.setAttribute('data-gxt-href',raw);link.removeAttribute('href');link.dataset.gxt231Key='1';link.setAttribute('role','text');link.classList.add('gxt-readable-title');
        }}catch{}
      }
      const holder=anchor.closest('tr,.gxt-k-item,.list-group-item')||anchor.parentElement;
      
      anchor.style.setProperty('font-size',size,'important');
      anchor.style.setProperty('font-family','var(--gxt-ui-font)','important');
      anchor.style.setProperty('font-weight','650','important');
      anchor.style.setProperty('line-height','1.45','important');
      anchor.style.setProperty('white-space','normal','important');
      anchor.style.setProperty('display','block','important');
      anchor.style.setProperty('color',color,'important');
      anchor.style.setProperty('text-decoration','none','important');
      if(anchor.getAttribute('data-gxt-title-colors'))continue;
      if(!patterns){try{patterns=titleMatchers(loadState().watchlist);}catch{patterns=[];}}
      try{decorateTitle(anchor,patterns,'en');}catch{}
    }
  }
  function enlargeForeignResults(){
    const host=location.hostname;
    const bt4g=/(^|\.)bt4g(?:prx)?\.(?:com|org)$/i.test(host);
    const knaben=/(^|\.)knaben\.org$/i.test(host);
    const btsow=/(^|\.)btsow\./i.test(host);
    if(!bt4g&&!knaben&&!btsow)return;
    if(!document.getElementById('gxt-big-results')){
      const style=document.createElement('style');
      style.id='gxt-big-results';
      style.textContent=bt4g?`
        a[href*="/magnet/"],h5.name a,.list-group-item a{font-size:26px!important;font-weight:600!important;line-height:1.5!important;color:#e10600!important;white-space:normal!important}
      `:btsow?`
        html,body,.q-page,.q-layout{background:#fff!important;color:#202124!important}
        a.text-h5,.text-h5 a,.q-item__label{font-size:32px!important;font-weight:500!important;line-height:1.5!important;color:#e10600!important;white-space:normal!important}
      `:`
        html,body,.pretty-table{background:#fff!important;color:#202124!important}
        table.table,table.table tbody{display:block!important;width:100%!important;background:#fff!important;color:#202124!important;--bs-table-bg:#fff;--bs-table-striped-bg:#fff;--bs-table-color:#202124}
        table.table thead,table.table caption{display:none!important}
        table.table tr{display:block!important;width:100%!important;margin:0!important;padding:0!important;background:#fff!important;border:0!important}
        .gxt-k-item{padding:18px 4px 16px!important;border-bottom:1px solid #ececec!important;background:#fff!important}
        .gxt-k-item > a{display:block!important;margin:0!important;font-size:32px!important;font-weight:500!important;line-height:1.5!important;color:#e10600!important;text-decoration:none!important;white-space:normal!important}
        .gxt-k-meta{margin-top:8px!important;font-size:16px!important;font-weight:400!important;line-height:1.4!important;color:#666!important}
        .gxt-title-res{color:#ff0000!important;font-weight:800!important}
      `;
      (document.head||document.documentElement).appendChild(style);
    }
    paintForeignTitles();
    if(document.documentElement.dataset.gxtForeignPaint==='1')return;
    document.documentElement.dataset.gxtForeignPaint='1';
    let timer=0;
    new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(paintForeignTitles,250);}).observe(document.documentElement,{childList:true,subtree:true});
  }

  // Shared UI trial. Only style hooks; no storage, requests, event changes or timers.
  function installUnifiedUi219(){
    const html=document.documentElement;
    if(!html||document.getElementById('gxt-ui-219-style'))return;
    html.classList.add('gxt-ui-219');
    if(/(^|\.)(?:bt4g(?:prx)?\.(?:com|org)|btsow\.[a-z.]+|knaben\.org)$/i.test(location.hostname))html.classList.add('gxt-ui-foreign');
    const style=document.createElement('style');
    style.id='gxt-ui-219-style';
    style.textContent=`
/* Shared, scoped UI tokens. No display/visibility overrides for row actions. */
html.gxt-ui-219{
  --gxt-ui-font:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;
  --gxt-ui-bg:#f4f6f8;--gxt-ui-paper:#fff;--gxt-ui-ink:#172033;
  --gxt-ui-muted:#64748b;--gxt-ui-border:#e2e8f0;
  --gxt-ui-mint:#6ee7b7;--gxt-ui-mint-ink:#14532d;
  --gxt-ui-blue:#dbeafe;--gxt-ui-blue-ink:#1d4ed8;
  --gxt-ui-purple:#f3e8ff;--gxt-ui-purple-ink:#7e22ce;
  --gxt-ui-series:#e7f6ec;--gxt-ui-series-ink:#166534;
  --gxt-ui-gray:#f1f5f9;--gxt-ui-gray-ink:#475569;
  --gxt-ui-red:#ffe4e6;--gxt-ui-red-ink:#b91c1c;
  --gxt-ui-radius:10px;--gxt-ui-gap:6px;--gxt-ui-button-height:40px;
}
html.gxt-ui-219 #gxt-root{
  background:var(--gxt-ui-bg)!important;color:var(--gxt-ui-ink)!important;
  font:15px/1.5 var(--gxt-ui-font)!important;
  --gxt-green:var(--gxt-ui-mint);--gxt-deep:var(--gxt-ui-mint-ink);
  --gxt-border:var(--gxt-ui-border);--gxt-muted:var(--gxt-ui-muted);
}
html.gxt-ui-219 #gxt-root .gxt-top{
  background:var(--gxt-ui-paper)!important;color:var(--gxt-ui-ink)!important;
  border-color:var(--gxt-ui-border)!important;padding:calc(12px + env(safe-area-inset-top)) 12px 10px!important;
}
html.gxt-ui-219 #gxt-root .gxt-title{font-size:20px!important;font-weight:750!important;line-height:1.3!important}
html.gxt-ui-219 #gxt-root .gxt-bar-title{font-size:18px!important;font-weight:700!important;line-height:1.35!important}
html.gxt-ui-219 #gxt-root :is(.gxt-sub,.gxt-section,.gxt-scan-info,.gxt-link-url,.gxt-result-category,.gxt-item-meta,.gxt-overview-foot){
  color:var(--gxt-ui-muted);font-family:var(--gxt-ui-font)!important;font-size:13px!important;line-height:1.45!important;
}
html.gxt-ui-219 #gxt-root .gxt-section{font-size:15px!important;font-weight:700!important;color:var(--gxt-ui-ink)!important}
html.gxt-ui-219 #gxt-root .gxt-source-note{font-size:13px!important;line-height:1.45!important;font-weight:600!important;color:#92560b!important}
html.gxt-ui-219 #gxt-root .gxt-body{padding-top:10px!important;padding-inline:8px!important}
html.gxt-ui-219 #gxt-root :is(.gxt-card,.gxt-item,.gxt-link-row,.gxt-overview,.gxt-stat-card,.gxt-search,.gxt-pause-card){
  border:1px solid var(--gxt-ui-border)!important;border-radius:12px!important;
  background:var(--gxt-ui-paper)!important;box-shadow:none!important;
}
html.gxt-ui-219 #gxt-root :is(.gxt-card,.gxt-item,.gxt-link-row){padding:12px!important;margin-bottom:8px!important}
html.gxt-ui-219 #gxt-root .gxt-card.is-new,html.gxt-ui-219 #gxt-root .gxt-item.fresh{background:#fff5f6!important;border-color:#fecdd3!important}
html.gxt-ui-219 #gxt-root .gxt-card.failed{border-color:#fcd34d!important}
html.gxt-ui-219 #gxt-root #gxt-home-dashboard{padding:0!important}
html.gxt-ui-219 #gxt-root .gxt-search{margin:0 0 10px!important;padding:0 8px!important}
html.gxt-ui-219 #gxt-root .gxt-search input{font:400 16px/1.4 var(--gxt-ui-font)!important;color:var(--gxt-ui-ink)!important}
html.gxt-ui-219 #gxt-root .gxt-search-symbol{color:var(--gxt-ui-muted)!important}
html.gxt-ui-219 #gxt-root .gxt-overview{padding:12px!important;margin:0 0 10px!important}
html.gxt-ui-219 #gxt-root .gxt-overview-cell{font-size:13px!important;color:var(--gxt-ui-muted)!important}
html.gxt-ui-219 #gxt-root .gxt-overview-number{font-size:28px!important;font-weight:750!important;color:var(--gxt-ui-ink)!important}
html.gxt-ui-219 #gxt-root .gxt-overview-number.has-new{color:#e11d48!important}
html.gxt-ui-219 #gxt-root .gxt-overview-cell+ .gxt-overview-cell{border-left:1px solid var(--gxt-ui-border)!important}
html.gxt-ui-219 #gxt-root button.gxt-overview-cell{border-radius:10px!important;background:#fff1f2!important;border-left:0!important}
html.gxt-ui-219 #gxt-root .gxt-stats-grid{gap:8px!important;margin:0!important}
html.gxt-ui-219 #gxt-root button.gxt-stat-card{min-height:96px!important;padding:12px!important;gap:6px!important;text-align:left!important;color:var(--gxt-ui-ink)!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card[data-cat="en_series"]{background:#eff6ff!important;color:#1d4ed8!important;border-color:#dbeafe!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card[data-cat="en_actress"]{background:#faf5ff!important;color:#7e22ce!important;border-color:#e9d5ff!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card[data-cat="jp_series"]{background:#ecfdf5!important;color:#166534!important;border-color:#d1fae5!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card[data-cat="jp_actress"]{background:#fff7ed!important;color:#9a3412!important;border-color:#ffedd5!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card .big{font-size:17px!important;font-weight:700!important}
html.gxt-ui-219 #gxt-root .gxt-stat-card .small{font-size:13px!important;color:var(--gxt-ui-muted)!important}
html.gxt-ui-219 #gxt-root .gxt-stat-mark{background:#ffffffb3!important;color:inherit!important;border-radius:8px!important}
/* Quality indicators can wrap on narrow phone screens. */
html.gxt-ui-219 #gxt-root .gxt-status{flex-wrap:wrap; margin:10px 0!important;background:#e8faf2!important;color:var(--gxt-ui-mint-ink)!important;border-radius:10px!important}
html.gxt-ui-219 #gxt-root .gxt-status.warn{background:#fff4df!important;color:#92560b!important}
html.gxt-ui-219 #gxt-root .gxt-nav{border-color:var(--gxt-ui-border)!important;padding:6px 8px calc(6px + env(safe-area-inset-bottom))!important;gap:6px!important;background:#fff!important}
html.gxt-ui-219 #gxt-root .gxt-nav button{min-height:54px!important;min-width:0!important;padding:4px 2px!important;gap:3px!important;border-radius:10px!important;font-size:12px!important;line-height:1.2!important;white-space:normal!important}
html.gxt-ui-219 #gxt-root .gxt-nav-icon{font-size:20px!important}
html.gxt-ui-219 #gxt-root .gxt-nav button.active{background:#e8faf2!important;color:var(--gxt-ui-mint-ink)!important}
html.gxt-ui-219 #gxt-root .gxt-nav button.primary{background:var(--gxt-ui-mint)!important;color:var(--gxt-ui-mint-ink)!important}
html.gxt-ui-219 #gxt-root button[data-action="scan-current"] .gxt-count{background:var(--gxt-ui-mint)!important;color:var(--gxt-ui-mint-ink)!important;border-radius:8px!important}
html.gxt-ui-219 #gxt-root .gxt-nav button[data-action="stop-scan"],html.gxt-ui-219 #gxt-root .gxt-nav button[data-action="stop-other-scan"]{background:var(--gxt-ui-red)!important;color:var(--gxt-ui-red-ink)!important}

/* Shared card treatment: the existing expansion and image-width rules remain intact. */
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row,
html.gxt-ui-219.gxt-ui-219.gxt-list-mode table.table-list tbody>tr,
html.gxt-ui-219.gxt-ui-219.gxt-list-mode table.torrent-list tbody>tr,
html.gxt-ui-219.gxt-ui-219.gxt-list-mode .movie-list .item,
html.gxt-ui-219.gxt-ui-219.gxt-avsox-tidy a.movie-card,
html.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain .gxt-avsox-row,
html.gxt-ui-219.gxt-ui-219 #gxt-avsox-own .gxt-avsox-row,
html.gxt-ui-219.gxt-ui-219 .gxt-jp-card{
  border:1px solid var(--gxt-ui-border)!important;border-radius:12px!important;
  background:#fff!important;box-shadow:none!important;
}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row{margin:7px 0!important;padding:10px 0!important}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-name-row{margin:5px 0!important;padding:6px 8px!important;gap:6px!important;border-radius:10px!important}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row:not(.gxt-name-row)[data-read-state="new"],
html.gxt-ui-219.gxt-ui-219.gxt-list-mode tr[data-gxt-unread="1"],
html.gxt-ui-219.gxt-ui-219.gxt-list-mode .movie-list .item[data-gxt-unread="1"],
html.gxt-ui-219.gxt-ui-219.gxt-avsox-tidy a.movie-card[data-gxt-unread="1"]{
  border-color:#fda4af!important;box-shadow:inset 3px 0 0 #e11d48!important;background:#fff5f6!important;
}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-name-row.failed{border-color:#fcd34d!important}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title{padding-inline:10px!important}
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row:not(.gxt-name-row) :is(.gxt-item-meta,.gxt-unread-tools){padding-inline:10px!important;margin-top:6px!important}
html.gxt-ui-219 #gxt-root .gxt-go-site-wrap{margin:6px 10px 3px!important}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-meta{font-size:12px!important;gap:4px!important;flex-wrap:wrap!important;justify-content:flex-end!important;max-width:60%}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-title{white-space:normal!important;overflow-wrap:anywhere!important;text-overflow:clip!important}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-count{font-size:12px!important}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-unread-count{color:#be123c!important;background:#ffe4e6!important;border-radius:8px!important;font-size:12px!important;padding:5px 7px!important}
html.gxt-ui-219 #gxt-root :is(.gxt-title,.gxt-bar-title,.gxt-name,.gxt-item-title,.gxt-title-person,.gxt-title-series,.gxt-title-date,.gxt-title-res){font-family:var(--gxt-ui-font)!important}
html.gxt-ui-219 #gxt-root .gxt-name,
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-item-title,
html.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-unread-list-row:not(.gxt-name-row) .gxt-item-title,
html.gxt-ui-219.gxt-ui-219 .gxt-readable-title,
html.gxt-ui-219.gxt-ui-219.gxt-list-mode table.table-list td.coll-1>a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),
html.gxt-ui-219.gxt-ui-219.gxt-list-mode table.table-list td.name>a:is([href*="/torrent/"],[data-gxt-href*="/torrent/"]),
html.gxt-ui-219.gxt-ui-219.gxt-list-mode table.torrent-list a:is([href*="/view/"],[data-gxt-href*="/view/"]),
html.gxt-ui-219.gxt-ui-219.gxt-list-mode .movie-list .item .video-title,
html.gxt-ui-219.gxt-ui-219.gxt-avsox-tidy a.movie-card :is(.title,.movie-name),
html.gxt-ui-219.gxt-ui-219 .gxt-jp-card .video-title,
html.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain .gxt-avsox-title,
html.gxt-ui-219.gxt-ui-219 #gxt-avsox-own .gxt-avsox-title,
html.gxt-ui-219.gxt-ui-219 .gxt-k-item>a{
  font:650 16px/1.45 var(--gxt-ui-font)!important;color:var(--gxt-ui-ink)!important;
  overflow-wrap:anywhere!important;word-break:break-word!important;
}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-title[data-key^="en_series::"],
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-title[data-key^="jp_series::"]{color:#1d4ed8!important}
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-title[data-key^="en_actress::"],
html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-title[data-key^="jp_actress::"]{color:#7e22ce!important}
html.gxt-ui-219.gxt-ui-219 .gxt-title-series{color:#1d4ed8!important;background:none!important;font-weight:700!important}
html.gxt-ui-219.gxt-ui-219 .gxt-title-person{color:#7e22ce!important;background:none!important;font-weight:700!important}
html.gxt-ui-219.gxt-ui-219 :is(.gxt-title-date,.gxt-avsox-date,.gxt-sukebei-date){color:#64748b!important;background:none!important;font-weight:600!important;font-size:14px!important}
html.gxt-ui-219.gxt-ui-219 .gxt-title-res{color:#b45309!important;background:none!important;font-size:14px!important;font-weight:700!important}
html.gxt-ui-219.gxt-ui-219 .gxt-k-meta{font:400 13px/1.45 var(--gxt-ui-font)!important;color:var(--gxt-ui-muted)!important;margin-top:5px!important}
html.gxt-ui-219.gxt-ui-219 .gxt-k-item{padding:10px 8px!important;border-bottom:1px solid var(--gxt-ui-border)!important}

/* Regular buttons only. The 115 controls keep their original size and states.
   Deliberately don't set display, position or width on the controls. */

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button:not(:is(.gxt-stat-card,.gxt-overview-cell,.gxt-close,.gxt-arrow,.gxt-card,.gxt-link-row,.gxt-badge,.gxt-unread-count,.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-preview-open,.gxt-item-title)):not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-native-toolbar button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue-toggle]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-follow-bar] button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-115-slot] button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-115-slot] a.gxt-found-link:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-watch-quick:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-copy-title-inline:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-preview-toolbar button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-jp-preview-toolbar button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-native-batch-bar button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain .gxt-avsox-pager button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-own .gxt-avsox-pager button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask button:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain button[data-gxt-avsox-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain button[data-gxt-avsox-save]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-en-save]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-sukebei-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 a.movie-card [data-gxt-avsox-resource]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button.gxt-list-func:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button.gxt-avsox-func:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-selection-watch:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain-toggle:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-back:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-fab:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-title-mode:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-btn:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-ext:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-go-site:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-back:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-quick:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  box-sizing:border-box!important;min-height:var(--gxt-ui-button-height)!important;
  border:1px solid transparent!important;border-radius:var(--gxt-ui-radius)!important;
  padding:7px 11px!important;background:var(--gxt-ui-gray)!important;color:var(--gxt-ui-gray-ink)!important;
  font:650 14px/1.25 var(--gxt-ui-font)!important;letter-spacing:0!important;
  box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  white-space:normal!important;overflow-wrap:anywhere!important;text-align:center!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button.gxt-btn.green:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button.gxt-btn.blue:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-detail-btn:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-go-site:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="scan-current"] .gxt-count:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="go-scan-picker"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action^="scan-"]:not([data-action="scan-source"]):not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="go-search"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="open-row-site"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="collection-save"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="reference-save"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="add-watch"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="mark-seen"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="save-keyword"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="save-name"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask button[type="submit"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-selection-watch:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] button[data-row-action="page"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-avsox-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-gxt-sukebei-detail]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-active="1"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-seen="1"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] button[data-active="1"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  background:var(--gxt-ui-mint)!important;color:var(--gxt-ui-mint-ink)!important;border-color:transparent!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-ext:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="unread-search"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="record-reference"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="reference-settings"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="search-magnet"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="get-magnet"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="lookup-magnet"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="retry-magnet"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-rescue-kind="default"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button[data-gxt-kind="default"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] button[data-row-action="reference"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 a.movie-card [data-gxt-avsox-resource]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  background:var(--gxt-ui-blue)!important;color:var(--gxt-ui-blue-ink)!important;border-color:transparent!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-rescue-kind="series"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button[data-gxt-kind="series"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-action="follow-title"][data-cat$="series"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  background:var(--gxt-ui-series)!important;color:var(--gxt-ui-series-ink)!important;border-color:transparent!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-rescue-kind="person"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button[data-gxt-kind="person"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 button[data-action="follow-title"][data-cat$="actress"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  background:var(--gxt-ui-purple)!important;color:var(--gxt-ui-purple-ink)!important;border-color:transparent!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button.gxt-btn.red:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action*="delete"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="remove-watch"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="recent-clear"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="stop-scan"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="stop-other-scan"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button[data-action="failure-stop"]:not(:where(.gxt-115-link,.gxt-115-control,.gxt-magnet-button,.gxt-original-magnet,#gxt-javdb-fixed-115,[data-gxt-javdb-115],.gxt-preview-open)){
  background:var(--gxt-ui-red)!important;color:var(--gxt-ui-red-ink)!important;border-color:transparent!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root :is(.gxt-btn-row,.gxt-ext-wrap,.gxt-btn-line,.gxt-item-actions,.gxt-unread-tools),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] .gxt-btn-line,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] .gxt-btn-band,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue],
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue]>div,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-115-main],
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-follow-bar],
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-native-batch-bar,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-preview-toolbar,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 .gxt-jp-preview-toolbar{
  gap:6px!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-btn-row,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-ext-wrap{
  margin:8px 0!important;align-items:center!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-btn-row>.gxt-btn,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-ext-wrap>.gxt-ext{
  flex:1 1 auto!important;min-width:0!important;max-width:100%!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-rescue-pop .gxt-btn-line{
  display:grid!important;grid-template-columns:none!important;grid-auto-flow:column!important;grid-auto-columns:minmax(0,1fr)!important;gap:6px!important;margin:6px 0!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-rescue-pop button,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button{
  width:100%!important;min-width:0!important;margin:0!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-search button[data-action="clear-search"],
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-close{
  min-width:40px!important;width:40px!important;min-height:40px!important;height:40px!important;padding:0!important;border:0!important;border-radius:10px!important;background:var(--gxt-ui-gray)!important;color:var(--gxt-ui-gray-ink)!important;box-shadow:none!important;font:500 23px/1 var(--gxt-ui-font)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-nav button{
  min-height:54px!important;padding:4px 2px!important;font:650 12px/1.2 var(--gxt-ui-font)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-nav button.active{
  background:#e8faf2!important;color:var(--gxt-ui-mint-ink)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-nav button.primary{
  background:var(--gxt-ui-mint)!important;color:var(--gxt-ui-mint-ink)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-nav button[data-action="stop-other-scan"],
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root .gxt-nav button[data-action="stop-scan"]{
  background:var(--gxt-ui-red)!important;color:var(--gxt-ui-red-ink)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-fab,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-title-mode,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain-toggle,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-back{
  height:44px!important;min-height:44px!important;padding:0 10px!important;border:1px solid var(--gxt-ui-border)!important;background:#fff!important;color:var(--gxt-ui-mint-ink)!important;font:650 14px/42px var(--gxt-ui-font)!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root input:not([type="checkbox"]):not([type="file"]):not([type="radio"]),
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root textarea,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root select,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask input{
  font-family:var(--gxt-ui-font)!important;font-size:16px!important;border-radius:10px!important;max-width:100%!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask form{
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-rescue-ask form{
  background:#fff!important;border:1px solid var(--gxt-ui-border)!important;border-radius:12px!important;box-shadow:none!important;
}

html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-root button:disabled,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-row-tools] button:disabled,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 [data-gxt-rescue] button:disabled,
html.gxt-ui-219.gxt-ui-219.gxt-ui-219 #gxt-avsox-plain button:disabled{
  opacity:.5!important;cursor:default!important;
}

html.gxt-ui-219.gxt-ui-foreign :is(a[href*="/magnet/"],h5.name a,.list-group-item a,a.text-h5,.text-h5 a,.q-item__label,.gxt-k-item>a){
  font-family:var(--gxt-ui-font)!important;font-size:16px!important;font-weight:650!important;line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere!important;color:var(--gxt-ui-ink)!important;
}
html.gxt-ui-219 :is(input[type="search"],input[name="q"]:not([type="hidden"]),input[name="keyword"]:not([type="hidden"]),input[name="search"]:not([type="hidden"])){
  font:400 16px/1.4 var(--gxt-ui-font)!important;border-radius:10px!important;max-width:100%!important;
}
html.gxt-ui-219 form:has(:is(input[type="search"],input[name="q"]:not([type="hidden"]),input[name="keyword"]:not([type="hidden"]),input[name="search"]:not([type="hidden"]))) :is(button[type="submit"],input[type="submit"]){
  font:650 14px/1.25 var(--gxt-ui-font)!important;min-height:40px!important;border-radius:10px!important;
  padding:7px 11px!important;border:0!important;background:var(--gxt-ui-mint)!important;color:var(--gxt-ui-mint-ink)!important;box-shadow:none!important;
}
@media(max-width:360px){
  html.gxt-ui-219 #gxt-root .gxt-stat-card .big{font-size:15px!important}
  html.gxt-ui-219 #gxt-root .gxt-stat-card{padding:10px!important}
  html.gxt-ui-219 #gxt-root .gxt-nav button{font-size:11px!important}
  html.gxt-ui-219 #gxt-root .gxt-name-row .gxt-item-meta{max-width:54%}
}
`;
    html.appendChild(style);
  }
  installUnifiedUi219();
  {const style=document.createElement('style');style.textContent='html #gxt-root .gxt-unread-list-row[data-review-row]:not(.gxt-row-open) .gxt-unread-preview{display:none!important}';document.documentElement.appendChild(style);}

  // External search pages only get the selection shortcut. Sort the list first.
  install115Clicks();
  enlargeForeignResults();
  watchVerifyReturn();
  gxt228Install();
  if(isEnSite()){for(const type of ['pointerdown','touchstart','scroll','wheel','keydown'])window.addEventListener(type,()=>{gxt245TouchAt=Date.now();if(gxt245Walk?.controller){gxt245Walk.controller.abort();gxt245Walk.phase='paused';gxt247RenderStatus('paused');}},{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)gxt245Walk?.controller?.abort();});}
  const gxt235Resume=gxt235ReadRoute();
  if(!gxt235Resume&&!history.state?.gxt235Return&&!gxt222HasResume()&&!pageNeedsHands()&&!GM_getValue(VERIFY_RETURN_KEY,null)&&ensureNewestList())return;
  const externalSelectionHosts=["knaben.org","javbus.com","theporndb.net","iafd.com","data18.com","babepedia.com","freeones.com"];
  if(externalSelectionHosts.some(h=>location.hostname===h||location.hostname.endsWith('.'+h))){
    gxt233NativeBack();
    initSelectionWatchShortcut();
    return;
  }
  injectFab();
  ensureTitleMode();
  try{watchJavdbMagnet();}catch{}
  setTimeout(captureUpgradeBackup,1500);
  if(typeof GM_registerMenuCommand==='function'){
    GM_registerMenuCommand('打开新种导航',openPanel);
    GM_registerMenuCommand('配置补全备用来源',gxt230SourceSettings);
    GM_registerMenuCommand('停止其他标签页扫描',()=>{openPanel();void stopOtherScan();});
  }
  initSelectionWatchShortcut();
  window.addEventListener('hashchange',openEntryIfRequested);
  window.addEventListener('popstate',()=>{if(gxt230HandleBack())return;if(!gxt222RestoreRead(true)&&!restoreListReturn())restoreSingleUnread();});
  setTimeout(injectFab,500);setTimeout(ensureTitleMode,500);setTimeout(()=>{try{watchJavdbMagnet();}catch{}},500);
  window.addEventListener('pagehide',()=>{
    if(!gxt222Leaving)gxt227FlushScrollPass();
    if(!gxt222Leaving){gxt222UpdateHistory(true);gxt226SavePanel(true);}
    if(unreadScrollTimer!==null){clearTimeout(unreadScrollTimer);unreadScrollTimer=null;}
    try{flushPendingReads({closing:true});}catch(err){console.warn('[gxt] read close',err);}
    handoffOp='';handoffBusy=false;
    if(scanning)requestStop(true);
    if(activeLeaseId)releaseLease();
    releaseHandoffReservation();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!gxt222Leaving)gxt227FlushScrollPass();gxt226SavePanel(true);previewSession?.imageAbort?.abort();return;}if(scanning)leaseHeartbeat();else refreshLeaseView();});
  setTimeout(()=>{
    initNativeListBatches();
    initNativeToolbar();
    try{flushPendingReads();}catch{}
    if(gxt235Resume)gxt222ResumeSnapshot(gxt235Resume);else openEntryIfRequested();
    init1337Previews();
    initSukebeiPreviews();
    initPreviewCalibration();
    initJpLargeCards();
  },0);
  setTimeout(()=>{if(!(isAvsoxSite()||isJpSite())){init1337Previews();initSukebeiPreviews();initPreviewCalibration();}initJpLargeCards();},700);
  window.addEventListener('load',init1337Previews);
  window.addEventListener('load',initSukebeiPreviews);
  window.addEventListener('load',initPreviewCalibration);
  window.addEventListener('load',initJpLargeCards);
  window.addEventListener('pageshow',event=>{if(event.persisted){restoreListReturn();if(previewSession){previewSession.stopped=false;void runPreviewQueue(previewSession);}}});
  window.addEventListener('load',injectFab);
  window.addEventListener('load',ensureTitleMode);
  document.addEventListener('DOMContentLoaded',injectFab);
  document.addEventListener('DOMContentLoaded',ensureTitleMode);
})();
