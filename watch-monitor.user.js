// ==UserScript==
// @name         1337x & JAVDB 本地新种监控导航
// @namespace    local.gxt.monitor
// @version      1.8.50
// @updateURL    https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/main/watch-monitor.user.js
// @downloadURL  https://raw.githubusercontent.com/wangx4756-hue/watch-monitor/main/watch-monitor.user.js
// @description  安全维护：完整升级快照，保留旧快照与已读保护，暂停及后台请求控制。未读页补预览、115 和搜索。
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
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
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
// @match        *://knaben.org/*
// @match        *://*.knaben.org/*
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
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  const STORE_KEY = 'gxt_watch_state_v2';
  const STATE_RECEIPT_KEY=STORE_KEY+'_write_receipt_v1';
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
    'Madonna': 'Madonna'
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
    ['BTSOW', q => `https://btsow.com/search/${q}`],
    ['BT4G', q => `https://bt4g.org/search/${q}`],
    ['Knaben', q => `https://knaben.org/search/${q}/0/1/date`]
  ];
  const EN_EXT = [
    ['1337x', q => `https://1337x.to/sort-search/${q}/time/desc/1/`],
    ['BTSOW', q => `https://btsow.com/search/${q}`],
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
  const SUKEBEI_TEMPLATE = 'https://sukebei.nyaa.si/?q={keyword}&f=0&c=0_0';
  let root, topEl, bodyEl, navEl, progressEl, pauseEl;
  let view = {type:'home'};
  let watchQuery = '', catQuery = '';
  let showExt = true, onlyNew = false, scanning = false, stopScan = false;
  let unreadPreviewToken = 0;
  let collectionBusy=false;
  let collectionQuery='',collectionSort='recent',collectionStatus='all',collectionBatch=false;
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
    return {watchlist:defaultWatchlist(), baselineKeys:{}, fc2SourceBaselines:{}, jpScanSnapshots:{}, counts:{}, keywordItems:{}, items:{}, scanInfo:{}, jobs:{}, scanHistory:[], clickStats:{}, navigationEntries:{}, supplementalChecks:[], external:{entries:{},categories:{},migrationVersion:5}, updatedAt:null,lastError:'',enUpdatedAt:null,jpUpdatedAt:null};
  }
  function normalizeState(s) {
    if (!isRecord(s)) return emptyState();
    const raw=Array.isArray(s.watchlist) ? s.watchlist : defaultWatchlist();
    const seen=new Set();
    s.watchlist=raw.filter(e => isRecord(e) && categoryOf(e.catId) && typeof e.name==='string' && e.name.trim()).map(e=>({catId:e.catId,region:categoryOf(e.catId).region,name:e.name.trim()})).filter(e=>{const k=keyOf(e);if(seen.has(k))return false;seen.add(k);return true;});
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
  function readStateSnapshot(){
    const raw=GM_getValue(STORE_KEY,null),stored=decodeStoredState(raw),receipt=stateReceipt();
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
  function loadState() {
    const selected=readStateSnapshot().state;
    const state=normalizeState(selected?JSON.parse(JSON.stringify(selected)):null);
    reconcileUnreadVersions(state);return state;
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
    try{GM_setValue(STORE_KEY,payload);}catch(err){stateWriteIssue='本地写入失败，已暂停保存：'+(err.message||String(err));throw new Error(stateWriteIssue);}
    const confirmed=decodeStoredState(GM_getValue(STORE_KEY,null)),actual=localCommit(confirmed);
    if(!actual||actual.id!==commit.id||actual.rev!==commit.rev){
      if(confirmed)rememberStoredState(confirmed);
      stateWriteIssue='本地写入未得到确认，已暂停保存。请勿重复扫描，检查浏览器存储与自动备份。';
      throw new Error(stateWriteIssue);
    }
    s.localCommit=commit;rememberStoredState(payload);pendingStateWrite=null;stateWriteIssue='';
    // The independent receipt contains no titles, links or personal records.
    try{
      if(compareCommits(stateReceipt(),commit)<=0)GM_setValue(STATE_RECEIPT_KEY,{localCommit:commit});
    }catch(err){console.warn('[gxt] state receipt',err);}
  }
  // Frequency affects only the navigation order, never scanning order or baseline IDs.
  function clickCount(state,key){return Number(state.clickStats?.[key]?.count)||0;}
  function sortedWatches(state,catId){
    return state.watchlist.filter(e=>e.catId===catId).map((e,i)=>({e,i}))
      .sort((a,b)=>clickCount(state,keyOf(b.e))-clickCount(state,keyOf(a.e))||a.i-b.i).map(x=>x.e);
  }
  function recordWatchClick(key){
    try{
      const state=loadState();
      if(!entryByKey(state,key)||foreignLease())return false;
      state.clickStats[key]={count:Math.min(Number.MAX_SAFE_INTEGER,clickCount(state,key)+1),lastClick:Date.now()};
      saveState(state);return true;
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
  function scopeHere(){return isEnSite()?'en':isJpSite()?'jp':(isFc2dbSite()||isSukebeiSite())?'fc2':null;}
  function scopeFor(e){return e.region==='en'?'en':isFc2(e)?'fc2':'jp';}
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
  function watchNavigationUrl(state,entry){
    // The site's keyword search is unchanged. A watch that originally opened a
    // fixed region landing page may use the user's local bookmark instead.
    return entry.region==='jp'&&isFc2(entry)?customNavigationEntry(state,'fc2')||defaultManualEntry('fc2'):mainSearchUrl(entry);
  }
  function changeNavigationEntry(scope){
    if(!['en','jp','fc2','en2','jp2'].includes(scope))return;
    if(scanning||handoffBusy||foreignLease())return toast('请先停止扫描再修改入口');
    const previous=customNavigationEntry(loadState(),scope),defaultUrl=defaultManualEntry(scope);
    const supplemental=isSupplementalScope(scope);
    const value=prompt(scopeLabel(scope)+' '+(supplemental?'补充入口（手动核对）':'主入口（仅导航）')+'\n输入完整 http/https 网址；留空'+(supplemental?'清除入口':'恢复默认')+'。\n不会改变自动扫描来源或历史记录。',previous||defaultUrl);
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
  function emptyCollection(){return {version:1,items:{},prefs:{},recent:[],referenceLinks:{en:[],jp:[]}};}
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
    for(const [k,v] of Object.entries(record(raw.prefs)))if(['all','saved','new'].includes(v)&&k.length<=500)out.prefs[k]=v;
    for(const scope of ['en','jp'])if(Array.isArray(raw.referenceLinks?.[scope]))out.referenceLinks[scope]=raw.referenceLinks[scope].filter(x=>isRecord(x)&&collectionText(x.name,35)&&validReferenceTemplate(x.url)).slice(0,6).map(x=>({name:collectionText(x.name,35),url:validReferenceTemplate(x.url)}));
    if(Array.isArray(raw.recent))out.recent=raw.recent.filter(x=>isRecord(x)&&['scan','saved'].includes(x.kind)&&typeof x.id==='string'&&x.id.length<=300).slice(0,60).map(x=>({kind:x.kind,id:x.id,key:collectionText(x.key,500),at:Number(x.at)||0}));
    return out;
  }
  function loadCollection(){return normalizeCollection(GM_getValue(COLLECTION_KEY,null));}
  function saveCollection(archive){
    const total=Object.values(archive.items).reduce((n,x)=>n+(x.cover?.length||0),0);
    if(total>COLLECTION_COVER_LIMIT)throw new Error('本地封面容量已达到上限，请移除部分封面。');
    GM_setValue(COLLECTION_KEY,normalizeCollection(archive));
  }
  function collectionForKey(archive,key){return Object.values(archive.items).filter(x=>!key||x.keys.includes(key)).sort((a,b)=>b.updatedAt-a.updatedAt||b.addedAt-a.addedAt);}
  function findCollection(archive,item,except=''){
    const url=validNavigationEntry(item.url),source=collectionText(item.sourceId||item.fullId,300);
    return Object.values(archive.items).find(x=>x.id!==except&&(source&&x.sourceId===source||url&&x.url===url));
  }
  function setCollectionTab(key,tab){
    if(!['all','saved','new'].includes(tab)||!entryByKey(loadState(),key))return;
    const archive=loadCollection();if(archive.prefs[key]!==tab){archive.prefs[key]=tab;saveCollection(archive);}render();
  }
  function saveScannedCollection(key,id){
    const state=loadState(),it=state.items[id];if(!it||!entryByKey(state,key)||!(state.keywordItems[key]||[]).includes(id))return;
    const archive=loadCollection(),existing=findCollection(archive,it),now=Date.now();
    if(existing){if(!existing.keys.includes(key)){existing.keys.push(key);existing.updatedAt=now;saveCollection(archive);}toast('已收藏，可在我的收藏查看');}
    else{const cid=leaseToken();archive.items[cid]={id:cid,title:collectionText(it.title,500)||'未命名资料',url:validNavigationEntry(it.url),date:collectionText(it.date,100),location:'',note:'',keys:[key],sourceId:id,cover:'',status:'pending',addedAt:now,updatedAt:now};saveCollection(archive);toast('已加入我的收藏');}
    render();
  }
  function collectionName(state,key){return entryByKey(state,key)?.name||key.split('::').slice(1).join('::')||key;}
  function collectionCardHtml(x,state,key,detail=false){
    const names=x.keys.map(k=>collectionName(state,k));
    return `<div class="gxt-item">${collectionBatch&&!detail?`<button class="gxt-btn ${collectionSelected.has(x.id)?'blue':''}" data-action="collection-select" data-id="${esc(x.id)}" aria-pressed="${collectionSelected.has(x.id)}">${collectionSelected.has(x.id)?'✓ 已选':'选择'}</button>`:''}<div class="gxt-item-title" ${detail?'':`data-action="record-open" data-kind="saved" data-id="${esc(x.id)}" data-key="${esc(key||'')}"`}>${esc(x.title)}</div><div class="gxt-item-meta"><span class="gxt-pill">${esc(COLLECTION_STATUS[x.status]||'待整理')}</span>${x.date?`<span class="gxt-pill">${esc(x.date)}</span>`:''}${names.length?`<span class="gxt-pill">${esc(names.join(' · '))}</span>`:''}</div>${x.cover?`<img loading="lazy" alt="本地资料封面" src="${esc(x.cover)}" style="display:block;width:auto;max-width:100%;height:auto;max-height:${detail?60:28}vh;object-fit:contain;object-position:center;margin:8px auto 0;border-radius:10px;image-rendering:auto">`:''}${detail&&x.location?`<div class="gxt-sub" style="overflow-wrap:anywhere">位置：${esc(x.location)}</div>`:''}${detail&&x.note?`<div class="gxt-sub" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(x.note)}</div>`:''}<div class="gxt-item-actions">${detail?`${x.url?`<button data-action="open-url" data-url="${esc(x.url)}">打开资料 ↗</button>`:''}<button data-action="collection-edit" data-id="${esc(x.id)}" data-key="${esc(key||'')}">编辑 / 换封面</button><button data-action="collection-delete" data-id="${esc(x.id)}" data-key="${esc(key||'')}">删除收藏</button>`:`<button class="primary" data-action="record-open" data-kind="saved" data-id="${esc(x.id)}" data-key="${esc(key||'')}">查看详情 ›</button>`}</div></div>`;
  }
  function collectionFiltered(state,archive,key='',cat=''){
    const q=collectionQuery.normalize('NFKC').trim().toLowerCase();
    const list=collectionForKey(archive,key).filter(x=>(!cat||x.keys.some(k=>k.startsWith(cat+'::')))&&(collectionStatus==='all'||x.status===collectionStatus)&&(!q||[x.title,x.date,x.note,x.location,...x.keys.map(k=>collectionName(state,k))].some(v=>String(v||'').normalize('NFKC').toLowerCase().includes(q))));
    if(collectionSort==='date')list.sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0)||b.updatedAt-a.updatedAt);
    return list;
  }
  function collectionGroups(state,archive,cat){
    const groups=new Map();for(const x of Object.values(archive.items))for(const k of x.keys)if(k.startsWith(cat+'::'))groups.set(k,(groups.get(k)||0)+1);
    return [...groups].sort((a,b)=>a[0].localeCompare(b[0],'zh-CN')).map(([k,n])=>({key:k,name:collectionName(state,k),count:n}));
  }
  function collectionListHtml(state,archive,key,cat=''){
    const list=collectionFiltered(state,archive,key,cat);
    return `<div class="gxt-btn-row"><button class="gxt-btn green" data-action="collection-edit" data-key="${esc(key||'')}">＋ 手动入库</button><button class="gxt-btn" data-action="collection-sort">${collectionSort==='date'?'按日期':'最近收藏'}</button><button class="gxt-btn ${collectionBatch?'blue':''}" data-action="collection-batch">${collectionBatch?'退出批量':'批量管理'}</button></div><div class="gxt-search"><input id="gxt-collection-search" type="search" placeholder="搜索标题、名称、备注" value="${esc(collectionQuery)}"></div><div class="gxt-btn-row">${[['all','全部'],...Object.entries(COLLECTION_STATUS)].map(([v,t])=>`<button class="gxt-btn ${collectionStatus===v?'blue':''}" data-action="collection-filter" data-status="${v}">${t}</button>`).join('')}</div>${collectionBatch?`<div class="gxt-btn-row"><button class="gxt-btn" data-action="collection-select-all">选择当前结果</button><button class="gxt-btn" data-action="collection-batch-link">批量归类</button><button class="gxt-btn" data-action="collection-batch-status">批量改状态 (${collectionSelected.size})</button><button class="gxt-btn red" data-action="collection-batch-delete">批量删除 (${collectionSelected.size})</button></div>`:''}<div id="gxt-collection-results">${collectionResultsHtml(state,list,key)}</div>`;
  }
  function collectionResultsHtml(state,list,key){return list.map(x=>collectionCardHtml(x,state,key)).join('')||'<div class="gxt-empty">暂无匹配的收藏资料</div>';}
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
    const result=markOpenedRead(id);if(result==='queued'){toast('已读正在等待同步，保存后再打开原列表');return;}
    const position=unreadReturnPosition(view.type==='unread-record'?view.parent:view,state);
    const unreadScroll=view.type==='unread-record'?scrollPositions.get(unreadScrollKey(position.page)):bodyEl?.scrollTop;
    const marker={type:'unread',...position,scroll:Math.max(0,Number(unreadScroll)||0),at:Date.now(),target:url,id};
    try{history.replaceState({...history.state,gxtUnreadReturn:marker},'',location.href);}catch{}
    try{sessionStorage.setItem(LIST_RETURN_KEY,JSON.stringify(marker));}catch{}
    const current=new URL(location.href),target=new URL(url);current.hash='';target.hash='';
    if(current.href===target.href){try{history.pushState({},'',location.href);}catch{}closePanel();refreshNativeRows();return;}
    location.assign(url);
  }
  function recordBack(){
    if(view.type==='unread-record'&&history.state?.gxtSingleUnread?.id===view.id){
      view=view.parent||{type:'unread'};render();
      try{history.back();}catch{}
      return;
    }
    view=view.parent||{type:'collection'};render();
  }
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
    if(action==='collection-batch-delete'){if(!confirm('删除所选 '+ids.length+' 条收藏？不会删除扫描库或实际文件。'))return;for(const id of ids)delete a.items[id];}
    else{const choice=prompt('选择状态：1 待整理 / 2 已保存 / 3 链接失效','2'),status={1:'pending',2:'saved',3:'broken'}[choice];if(!status)return;for(const id of ids){a.items[id].status=status;a.items[id].updatedAt=Date.now();}}
    saveCollection(a);collectionSelected.clear();collectionBatch=false;render();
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
  function coverageKeys(state,scope){return scopeEntries(state,scope).map(keyOf).filter(k=>state.scanInfo[k]?.coverage?.gap);}
  function scanInfoHtml(state,e){
    const k=keyOf(e),info=state.scanInfo[k];
    if(!info)return '<div class="gxt-scan-info">尚无成功扫描时间</div>';
    if(info.status==='failed')return `<div class="gxt-scan-info failed">⚠ 扫描失败：${esc(info.error||'请求失败')} · 上次成功 ${esc(fmtTime(info.lastSuccess))}</div>`;
    const origin=info.source==='fc2db'?' · FC2DB':info.source==='sukebei'?' · Sukebei备用':'';
    return `<div class="gxt-scan-info">上次成功：${esc(fmtTime(info.lastSuccess))}${origin}</div>${info.coverage?`<div class="gxt-scan-info ${info.coverage.gap?'failed':''}">本次 ${Number(info.coverage.pages)||0} 页 · ${Number(info.coverage.rows)||0} 条${info.coverage.gap?' · ⚠ 可能漏报':''}${info.diagnostics?' · NEW '+(Number(info.diagnostics.fresh)||0)+' · 待确认 '+(Number(info.diagnostics.review)||0):''}</div>${info.coverage.gap?`<div class="gxt-scan-info failed">${esc(info.coverage.reason||'历史结果未接上')}</div>`:''}`:''}${info.fallbackReason?`<div class="gxt-scan-info failed">主站未成功：${esc(info.fallbackReason)}</div>`:''}`;
  }
  function isEnSite() { return /(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(location.hostname); }
  function isJpSite() { return /(^|\.)javdb\.com$/i.test(location.hostname); }
  function isFc2dbSite(){return /(^|\.)fc2db\.com$/i.test(location.hostname);}
  function isSukebeiSite() { return location.hostname.toLowerCase()==='sukebei.nyaa.si'; }
  function entryByKey(state,key) {return state.watchlist.find(e=>keyOf(e)===key);}
  function mainSearchUrl(e) {
    if(e.region==='jp'){
      if(isFc2(e))return FC2_URL;
      const base=isJpSite()?location.origin:'https://javdb.com';
      return `${base}/search?f=all&q=${encodeURIComponent(getSearchKeyword(e.name,e.region))}&sb=1`;
    }
    const base=isEnSite()?location.origin:'https://1337x.to';
    return `${base}/sort-search/${encodeURIComponent(e.name)}/time/desc/1/`;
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
  const avsoxLink=direct('AVSOX','https://avsox.shop/cn/search/{keyword}');
  const sukebeiLink=direct('Sukebei',SUKEBEI_TEMPLATE);
  const enMainLink=direct('1337x','https://1337x.to/sort-search/{keyword}/time/desc/1/');
  const iafdLink=direct('IAFD','https://www.iafd.com/results.asp?searchtype=comprehensive&searchstring={keyword}','人物/标题');
  const CATEGORY_EXTERNAL={
    jp_actress:[javdbLink,avsoxLink,direct('JavBus','https://www.javbus.com/searchstar/{keyword}','人物'),sukebeiLink,...sharedFileSearch],
    jp_series:[javdbLink,avsoxLink,direct('JavBus','https://www.javbus.com/search/{keyword}','待验证'),sukebeiLink,...sharedFileSearch],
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
        (x.name==='AVSOX'&&x.template==='https://avsox.click/cn/search/{keyword}')));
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
    if(Number(ext.migrationVersion)>=5)return;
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
    ext.migrationVersion=5;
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
    const q=encodeURIComponent(getSearchKeyword(e.name,e.region));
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
  // Cache only immutable-for-this-lookup identity fields; read flags are
  // deliberately excluded because they are handled independently.
  const unreadVersionCache=new WeakMap();
  function unreadVersionMeta(it){
    if(!it||typeof it!=='object')return {key:'',resolution:0};
    const prior=unreadVersionCache.get(it),review=!!it.monitorReview;
    if(prior&&prior.title===it.title&&prior.date===it.date&&prior.addedAt===it.addedAt&&prior.region===it.region&&prior.review===review)return prior.result;
    const result=computeUnreadVersionMeta(it);
    unreadVersionCache.set(it,{title:it.title,date:it.date,addedAt:it.addedAt,region:it.region,review,result});
    return result;
  }
  function computeUnreadVersionMeta(it){
    let resolution=0;const qualityTags=new Set();
    const title=String(it?.title||'').normalize('NFKC').toLowerCase()
      .replace(/(^|[^\p{L}\p{N}])(360|480|540|576|720|1080|1440|2160|4320)p(?=$|[^\p{L}\p{N}])/giu,(_,lead,p)=>{
        qualityTags.add(Number(p));resolution=Math.max(resolution,Number(p));return lead;
      })
      .replace(/\(\s*\)|\[\s*\]|\{\s*\}/g,' ')
      .replace(/[._\s]+/g,' ').replace(/(?:\s*[-–—]\s*)+$/,'').trim();
    const day=monitorDay(it?.date);
    // A partial date is not a release date. Match the displayed month/day
    // within a discovery year; never invent a publication year.
    const rawDate=String(it?.date||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
    const discovered=scanDay(it?.addedAt);
    const partial=rawDate.match(/^(?:(?:\d{1,2}(?::\d{2})?\s*(?:am|pm))\s+)?(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(0?[1-9]|[12]\d|3[01])(?:st|nd|rd|th)?$/i);
    const labelDay=partial?partial[1].slice(0,3)+'-'+String(Number(partial[2])).padStart(2,'0'):'';
    const titleDay=datedTitleDay(it?.title);
    const dateKey=titleDay?'title-date:'+titleDay:day?'date:'+day:labelDay&&discovered?'label:'+discovered.slice(0,4)+':'+labelDay:'';
    const key=dateKey&&title.length>=6&&qualityTags.size<=1&&['en','jp'].includes(it.region)&&!it.monitorReview?JSON.stringify([it.region,dateKey,title]):'';
    return {key,resolution};
  }
  function reconcileUnreadVersions(state){
    const ids=listedIds(state),known=new Map(),stats={old:0,covered:0};
    for(const id of ids){
      const it=state.items[id];if(!it||it.monitorReview)continue;
      if(it.isNew&&!it.seen&&clearlyOldDatedRecord(it)){it.isNew=false;it.monitorOldDated=true;stats.old++;}
      if(it.isNew&&!it.seen)continue;
      const m=unreadVersionMeta(it);if(!m.key||!m.resolution)continue;
      const list=known.get(m.key)||[];list.push({it,resolution:m.resolution});known.set(m.key,list);
    }
    for(const id of ids){
      const it=state.items[id];if(!it?.isNew||it.seen||it.monitorReview)continue;
      const m=unreadVersionMeta(it);if(!m.key||!m.resolution)continue;
      const best=(known.get(m.key)||[]).filter(x=>x.it.fullId!==id&&x.resolution>=m.resolution&&(x.it.seen===true||Number(x.it.addedAt)<=Number(it.addedAt))).sort((a,b)=>Number(b.it.seen===true)-Number(a.it.seen===true)||b.resolution-a.resolution)[0];
      if(!best)continue;
      it.isNew=false;it.variantCoveredBy=best.it.fullId;if(best.it.seen===true)it.seen=true;stats.covered++;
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
  function groupedUnreadRecords(state,ids=listedIds(state)){
    const groups=new Map();
    for(const id of new Set(ids)){
      const it=state.items[id];
      if(!it||!it.isNew||it.seen)continue;
      const meta=unreadVersionMeta(it),key=meta.key?'group:'+meta.key:'single:'+id;
      const at=Number(it.addedAt)||0,entry=groups.get(key);
      if(!entry){groups.set(key,{key,ids:[id],primary:it,primaryId:id,resolution:meta.resolution,latestAt:at});continue;}
      entry.ids.push(id);entry.latestAt=Math.max(entry.latestAt,at);
      if(meta.resolution>entry.resolution||meta.resolution===entry.resolution&&(at>(Number(entry.primary.addedAt)||0)||at===(Number(entry.primary.addedAt)||0)&&id<entry.primaryId)){
        entry.primary=it;entry.primaryId=id;entry.resolution=meta.resolution;
      }
    }
    return [...groups.values()].sort((a,b)=>b.latestAt-a.latestAt||a.primaryId.localeCompare(b.primaryId));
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
    (document.body||document.documentElement).appendChild(t);setTimeout(()=>t.remove(),2600);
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
  const BROWSER_115_LABEL='115 / 系统打开';
  const BROWSER_115_HINT='由浏览器交给已关联的115；首次读取链接后尝试直接打开。若浏览器阻止跳转，请再次点击系统打开。';
  function tryBrowser115Handoff(uri,anchor,trustedClick){
    // Never simulate a click after the browser has lost the user's activation,
    // from background tabs, or from another script's synthetic initial click.
    const link=validMagnetUri(uri);
    if(!trustedClick||!link||document.hidden||typeof navigator==='undefined'||
      navigator.userActivation?.isActive!==true||!anchor?.isConnected||
      validMagnetUri(anchor.getAttribute('href'))!==link)return false;
    try{anchor.click();return true;}catch{return false;}
  }
  function reportBrowser115Handoff(attempted){
    toast(attempted?'已尝试打开115；若未跳转请点击「115 / 系统打开」':'链接已准备，请点击「115 / 系统打开」');
  }
  function openUrl(url) {
    try{const u=new URL(url,location.href);if(!['http:','https:'].includes(u.protocol))throw new Error('无效网址');window.open(u.href,'_blank','noopener');}
    catch(e){toast('网址无效');}
  }
  function makeScanLaunch(scope,job){
    if(!['en','jp','fc2'].includes(scope)||!pendingCount(job))throw new Error('没有可继续的扫描任务');
    const token=leaseToken();
    GM_setValue(SCAN_LAUNCH_KEY,{token,scope,jobAt:job.createdAt,expires:Date.now()+SCAN_LAUNCH_MS});
    const u=new URL(scopeUrl(scope));u.hash=SCAN_LAUNCH_PREFIX+token;return u.href;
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
  function openEntryIfRequested(){
    if(location.hash.startsWith(SCAN_LAUNCH_PREFIX)){
      const scope=consumeScanLaunch(location.hash,scopeHere(),loadState());
      try{history.replaceState(history.state,'',location.pathname+location.search+ENTRY_HASH);}catch{}
      view={type:'scans'};watchQuery='';openPanel();
      if(scope)void scanRequested('resume',null,scope).catch(err=>{toast('自动接续失败：'+err.message);refreshLeaseView();});
      else toast('扫描启动凭证已失效，请手动选择区域继续');
      return;
    }
    if(restoreListReturn())return;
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
  // Persist explicit read intents in this tab when the guarded database is busy.
  const READ_PENDING_KEY=STORE_KEY+'_read_pending_tab_v1';
  const pendingReads=new Map();let readRetryTimer=null,readRetryAttempts=0;
  try{for(const x of JSON.parse(sessionStorage.getItem(READ_PENDING_KEY)||'[]'))if(typeof x?.id==='string'&&Number(x.at)>Date.now()-86400000)pendingReads.set(x.id,x.at);}catch{}
  function persistPendingReads(){
    try{sessionStorage.setItem(READ_PENDING_KEY,JSON.stringify([...pendingReads].map(([id,at])=>({id,at}))));}catch{}
  }
  function applyReadChange(state,id,desired,auto=false,prepared=null){
    const it=state.items[id];if(!it)return false;
    if(it.monitorReview){if(auto)return false;throw new Error('此记录仍待确认，请先在监控待确认中处理');}
    if(desired){
      const group=unreadGroupFor(state,id,prepared);
      if(!auto&&!it.seen&&!group.includes(id))group.push(id);
      if(!group.length)return false;
      const token=group.length>1?leaseToken():'';
      for(const memberId of group){
        const member=state.items[memberId];member.nativeReadUndo=!!member.isNew;member.seen=true;member.isNew=false;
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
        delete member.nativeReadUndo;delete member.nativeReadBatch;delete member.nativeReadGroup;
      }
    }else{it.seen=false;it.isNew=it.nativeReadUndo===true;delete it.nativeReadUndo;delete it.nativeReadBatch;delete it.nativeReadGroup;}
    return true;
  }
  function readBusy(){return scanning||!!activeLeaseId||handoffBusy||!!foreignLease()||readStateSnapshot().blocked;}
  function scheduleReadRetry(){
    if(readRetryTimer!==null||!pendingReads.size||readRetryAttempts>=8)return;
    readRetryTimer=setTimeout(()=>{readRetryTimer=null;readRetryAttempts++;flushPendingReads();},1800);
  }
  function queueRead(id){
    if(pendingReads.size>=500&&!pendingReads.has(id))throw new Error('待保存已读过多，请先等待同步');
    pendingReads.set(id,Date.now());persistPendingReads();readRetryAttempts=0;scheduleReadRetry();return 'queued';
  }
  function flushPendingReads(){
    if(!pendingReads.size)return;
    try{
      if(document.hidden||readBusy()){scheduleReadRetry();return;}
      const state=loadState(),ids=[...pendingReads.keys()],prepared=buildUnreadGroupIndex(state);let changed=false;
      for(const id of ids)if(state.items[id]&&!state.items[id].monitorReview)changed=applyReadChange(state,id,true,false,prepared)||changed;
      if(changed)saveState(state);
      for(const id of ids)pendingReads.delete(id);persistPendingReads();readRetryAttempts=0;
      if(changed){toast('待保存的已读状态已同步');nativeSync();}
    }catch(err){console.warn('[gxt] read retry',err);scheduleReadRetry();}
  }
  function setRecordRead(id,desired,auto=false){
    if(!desired){pendingReads.delete(id);persistPendingReads();}
    const state=loadState(),it=state.items[id];if(!it)return 'unchanged';
    if(auto&&(it.monitorReview||!unreadGroupFor(state,id).length))return 'unchanged';
    if(it.monitorReview)throw new Error('此记录仍待确认，请先在监控待确认中处理');
    if(readBusy()){if(desired)return queueRead(id);throw new Error('当前数据正在同步，请稍后撤销已读');}
    try{
      const current=loadState(),changed=applyReadChange(current,id,desired,auto);
      if(changed)saveState(current);
      if(desired){pendingReads.delete(id);persistPendingReads();}
      return changed?'saved':'unchanged';
    }catch(err){if(desired)return queueRead(id);throw err;}
  }
  function markOpenedRead(id){return setRecordRead(id,true,true);}
  function nativeRead(id,desired){return setRecordRead(id,desired===undefined?!loadState().items[id]?.seen:desired);}
  function reportReadResult(result,desired){
    if(result==='queued')toast('已记录已读操作，数据同步后自动保存；暂未确认写入');
    else if(result==='saved'||result==='unchanged')toast(desired?'已标为已读':'已撤销已读');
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
  function referenceForRecord(state,archive,x){
    const keys=x.keys||recordKeys(state,x.fullId||x.sourceId||'');
    const region=x.region||entryByKey(state,keys[0])?.region||nativeIdentity(x.url)?.source;
    const scope=region==='jp'||['javdb','fc2db','sukebei'].includes(region)?'jp':'en';
    return {scope,keys,title:x.title||'',links:sharedReferenceLinks(state,archive,{scope,keys})};
  }
  function openReferenceSettings(scope,keys=[],native=false){
    const a=loadCollection(),region=scope==='jp'?'jp':'en',rows=a.referenceLinks[region].map(x=>({...x}));
    if(rows.length<6)rows.push({name:'',url:''});
    view={type:'reference-settings',scope:region,keys,native,parent:view,draft:rows};openPanel();
  }
  function referenceDraftFromUI(){
    return [...root.querySelectorAll('[data-gxt-ref-row]')].map(el=>({name:el.querySelector('[data-ref-name]')?.value||'',url:el.querySelector('[data-ref-url]')?.value||''}));
  }
  function referenceSettingsHtml(state,archive,v){
    const inherited=sharedReferenceLinks(state,{...archive,referenceLinks:{...archive.referenceLinks,[v.scope]:[]}},v);
    return `<div class="gxt-note">一次设置，列表、单条详情和收藏共用。搜索地址中的 {keyword} 会替换为当前资料标题。</div>${inherited.length?`<div class="gxt-link-row"><div class="gxt-name">已同步的自定义资料站点</div><div class="gxt-sub">${esc(inherited.map(x=>x.name).join(' · '))}</div></div>`:''}
    ${v.draft.map((x,i)=>`<div class="gxt-link-row" data-gxt-ref-row><label class="gxt-collect-field">站点名称<input data-ref-name value="${esc(x.name)}" maxlength="35" placeholder="资料检索站点"></label><label class="gxt-collect-field">检索模板<input data-ref-url value="${esc(x.url)}" maxlength="2048" placeholder="https://example.org/search?q={keyword}"></label><button class="gxt-btn red" data-action="reference-row-delete" data-index="${i}">移除</button></div>`).join('')}
    <div class="gxt-btn-row">${v.draft.length<6?'<button class="gxt-btn green" data-action="reference-row-add">＋ 添加站点</button>':''}<button class="gxt-btn blue" data-action="reference-save">保存设置</button></div>`;
  }
  function leaveReferenceSettings(){const v=view;view=v.parent||{type:'home'};if(v.native){closePanel();refreshNativeToolbar();refreshNativeRows();}else render();}
  function recordReferencesHtml(state,archive,x){
    const c=referenceForRecord(state,archive,x);
    return `<div class="gxt-section">资料检索</div><div class="gxt-ext-wrap">${c.links.map((l,i)=>`<button class="gxt-ext" data-action="record-reference" data-index="${i}" data-ref-url="${esc(l.url)}">${esc(referenceLabel(l))}</button>`).join('')}<button class="gxt-btn green" data-action="record-reference-settings">设置检索站点</button></div>`;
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
      const context={page,item,saved,keys:item?[...(keys.get(item.fullId)||[])]:[],title:collectionText(title||item?.title||saved?.title,500),scope:page.source==='1337x'?'en':'jp'};context.links=sharedReferenceLinks(state,archive,context);return context;
    };
  }
  function nativeRowButton(action,label,active=false,disabled=false){
    return `<button type="button" data-row-action="${action}" data-active="${active?'1':'0'}" ${disabled?'disabled':''}>${esc(label)}</button>`;
  }
  function rowToolbarHtml(context,archive,opened){
    if(!context)return '<span>资料无法准确匹配</span>';
    const b=nativeRowButton,read=!!context.item?.seen,saved=context.saved,links=context.links||archive.referenceLinks[context.scope];
    return `<div class="gxt-row-controls">${b('save',saved?'★ 已收藏':'☆ 收藏',!!saved)}${b('read',read?'✓ 已读':'标为已读',read,!context.item||!!context.item.monitorReview)}${links.map((x,i)=>`<button type="button" title="打开当前标题的资料检索页" data-row-action="reference" data-index="${i}" data-ref-url="${esc(x.url)}" ${x.url.includes(REFERENCE_TOKEN)&&!context.title?'disabled':''}>${esc(referenceLabel(x))}</button>`).join('')}${b('copy','复制标题')}${b('edit-reference',links.length?'设置':'设置检索站点')}${b('local','查本地资料')}</div>`;
  }
  function rowToolbarAction(event,entry){
    const b=event.target.closest('[data-row-action]');if(!b||b.disabled)return;
    event.preventDefault();event.stopPropagation();
    try{
      const state=loadState(),archive=loadCollection(),context=rowLookup(state,archive)(entry.url,entry.title,entry.known);
      if(!context)return toast('该条资料无法准确匹配，请刷新页面');
      const action=b.dataset.rowAction;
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
      [data-gxt-row-tools] .gxt-row-controls{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important}
      [data-gxt-row-tools] button{box-sizing:border-box!important;position:static!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;appearance:none!important;height:auto!important;width:auto!important;min-height:36px!important;min-width:0!important;padding:6px 10px!important;border-radius:8px!important;border:1px solid #a4dabc!important;background:#e6f6ee!important;color:#08734b!important;font:600 13px/1.25 system-ui,sans-serif!important;white-space:normal!important;overflow-wrap:anywhere!important;cursor:pointer!important;touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important}
      [data-gxt-row-tools] button[data-row-action="reference"]{background:#edf3ff!important;border-color:#aac4ef!important;color:#205caa!important}
      [data-gxt-row-tools] button[data-row-action="save"][data-active="1"]{background:#fef3c7!important;color:#79510e!important;border-color:#e8c66f!important}
      [data-gxt-row-tools] button[data-row-action="read"][data-active="1"]{background:#e6eee9!important;color:#52655b!important;border-color:#cbdad1!important}
      [data-gxt-row-tools] button[data-row-action="edit-reference"],[data-gxt-row-tools] button[data-row-action="local"],[data-gxt-row-tools] button[data-row-action="copy"]{background:#fff!important;color:#235c47!important;border-color:#c0dece!important}
      /* Keep one copy-title action when the existing inline control is present. */
      td:has(> [data-gxt-existing-magnet]:not([hidden]) .gxt-copy-title-inline:not([hidden])) > [data-gxt-row-tools] button[data-row-action="copy"]{display:none!important}
      table.torrent-list .gxt-readable-title{font-size:18px!important;font-weight:700!important;line-height:1.4!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:normal!important;max-width:100%!important}
      [data-gxt-row-tools] button:active:not(:disabled){opacity:.76!important}
      [data-gxt-row-tools] button:focus-visible{outline:2px solid #16805b!important;outline-offset:2px!important}
      [data-gxt-row-tools] button:disabled{opacity:.48!important;cursor:default!important}
      @media(max-width:480px){[data-gxt-row-tools] button{padding:6px 9px!important}}
    `;document.documentElement.appendChild(style);
  }
  function nativeCardTarget(card){
    if(!card)return null;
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
  // Display-only batching of rows already present in the current document.
  const NATIVE_BATCH_SIZE=20,nativeBatchLists=new Map();
  function batchRowHidden(row){return !!row?.closest?.('[data-gxt-batch-hidden="1"]');}
  function nativeBatchStyle(){
    if(document.getElementById('gxt-native-batch-style'))return;
    const style=document.createElement('style');style.id='gxt-native-batch-style';
    style.textContent='html body [data-gxt-batch-hidden="1"][data-gxt-batch-hidden="1"]{display:none!important}.gxt-native-batch-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px;margin:8px 0;border:1px solid #c4e3d0;border-radius:9px;background:#eef8f1;color:#096740;font:600 13px/1.4 system-ui,sans-serif}.gxt-native-batch-bar button{border:1px solid #a4dabc;border-radius:8px;background:white;color:#08734b;min-height:38px;padding:6px 10px;font:600 13px system-ui,sans-serif}.gxt-native-batch-bar button:disabled{opacity:.45}.gxt-native-batch-bar[hidden]{display:none!important}';
    document.documentElement.appendChild(style);
  }
  function applyNativeBatch(batch){
    const total=batch.nodes.length,pages=Math.max(1,Math.ceil(total/NATIVE_BATCH_SIZE));
    batch.index=Math.max(0,Math.min(batch.index,pages-1));
    const begin=batch.index*NATIVE_BATCH_SIZE,end=Math.min(begin+NATIVE_BATCH_SIZE,total);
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
      batch.index+=delta;applyNativeBatch(batch);
      if(batchRowHidden(previewSession?.items?.[previewSession.index]?.row))previewSession?.imageAbort?.abort();
      if(isJpSite())initJpLargeCards();
      refreshNativeRows();resumeVisibleBatch();
      try{batch.bars[0].root.scrollIntoView({block:'start',behavior:'auto'});}catch{}
    }
    prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    return {root,prev,next,label};
  }
  function registerNativeBatch(container,nodes){
    nodes=[...new Set(nodes)];if(!nodes.length)return;
    let batch=nativeBatchLists.get(container);
    if(!batch){
      if(nodes.length<=NATIVE_BATCH_SIZE)return;
      nativeBatchStyle();batch={nodes:[],index:0,bars:[]};nativeBatchLists.set(container,batch);
      batch.bars=[makeNativeBatchBar(batch),makeNativeBatchBar(batch)];
      container.before(batch.bars[0].root);container.after(batch.bars[1].root);
    }
    if(batch.nodes.length===nodes.length&&batch.nodes.every((node,i)=>node===nodes[i]))return;
    for(const old of batch.nodes)if(!nodes.includes(old))old.removeAttribute('data-gxt-batch-hidden');
    batch.nodes=nodes;applyNativeBatch(batch);
  }
  function initNativeListBatches(){
    if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      for(const container of document.querySelectorAll('.movie-list')){
        const nodes=[];
        for(const card of container.querySelectorAll('.item')){
          const link=card.querySelector('a.box[href],a[href*="/v/"]');if(!link)continue;
          let wrap=card;
          while(wrap.parentElement&&wrap.parentElement!==container)wrap=wrap.parentElement;
          if(wrap!==card&&wrap.querySelectorAll('.item').length!==1)wrap=card;
          nodes.push(wrap);
        }
        registerNativeBatch(container,nodes);
      }
    }else if(isSukebeiSite()&&!/^\/view\//i.test(location.pathname)){
      for(const table of document.querySelectorAll('table.torrent-list')){
        const rows=[...table.querySelectorAll('tbody tr')].filter(tr=>tr.querySelector('a[href*="/view/"]'));
        registerNativeBatch(table,rows);
      }
    }
  }
  function refreshNativeRows(){
    initNativeListBatches();
    // No detail network requests; use only existing list anchors and local records.
    const candidates=[];
    if(isEnSite()&&!/^\/torrent\//i.test(location.pathname)){
      for(const tr of document.querySelectorAll('table.table-list tbody tr')){
        const item=previewDetail(tr);if(item?.cell)candidates.push({card:item.cell,url:item.url,title:item.title.textContent||'',known:true});
      }
    }else if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      for(const card of document.querySelectorAll('.movie-list .item')){
        if(batchRowHidden(card))continue;
        const a=card.querySelector('a.box[href]')||card.querySelector('a[href*="/v/"]');if(!a)continue;
        let u;try{u=new URL(a.getAttribute('href'),location.href);}catch{continue;}
        if(u.origin!==location.origin||!nativeIdentity(u.href)?.recognized)continue;
        candidates.push({card,url:u.href,title:card.querySelector('.video-title')?.textContent||a.getAttribute('title')||'',known:true});
      }
    }else if(isSukebeiSite()&&!/^\/view\//i.test(location.pathname)){
      for(const tr of document.querySelectorAll('table.torrent-list tbody tr')){
        if(batchRowHidden(tr))continue;
        const a=tr.querySelector('td:nth-child(2) a[href*="/view/"]')||tr.querySelector('a[href*="/view/"]');if(!a)continue;
        let u;try{u=new URL(a.getAttribute('href'),location.href);}catch{continue;}
        if(u.origin!==location.origin||!nativeIdentity(u.href)?.recognized)continue;
        const card=a.closest('td');if(card){a.classList.add('gxt-readable-title');candidates.push({card,url:u.href,title:a.getAttribute('title')||a.textContent||'',known:true});}
      }
    }else if(isFc2dbSite()&&/^\/new(?:\/|$)/i.test(location.pathname)){
      for(const card of document.querySelectorAll('.gxt-jp-card')){
        const a=[...card.querySelectorAll('a[href]')].find(el=>{try{const u=new URL(el.getAttribute('href'),location.href);return u.origin===location.origin&&!!jpRecordId(u.pathname,'fc2db');}catch{return false;}});
        if(!a)continue;const u=new URL(a.getAttribute('href'),location.href);
        candidates.push({card,url:u.href,title:card.querySelector('.product__item__text h5,.title,.video-title')?.textContent||a.getAttribute('title')||'',known:true});
      }
    }
    for(const [card,entry] of nativeRows)if(!card.isConnected||!entry.bar.isConnected){nativeRows.delete(card);}
    if(!candidates.length)return;
    ensureRowStyle();
    const state=loadState(),archive=loadCollection(),lookup=rowLookup(state,archive);
    for(const c of candidates.slice(0,150))addRowTools(c.card,c.url,c.title,c.known,lookup,archive);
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
    const cloud=controls.filter(el=>/^115(?:云|网盘)?(?:离线)?下载$|^115\s*\/\s*系统打开$/.test(label(el)));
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
    const archive=loadCollection(),context=nativeContext(loadState(),archive);
    if(!context){if(nativeBar){nativeBar.remove();nativeBar=null;}nativeFingerprint='';const fab=document.getElementById('gxt-fab');if(fab)fab.style.display='';return;}
    const fab=document.getElementById('gxt-fab');if(fab)fab.style.display='none';
    const status=context.saved?COLLECTION_STATUS[context.saved.status]:'',read=context.item?.seen;
    const fingerprint=JSON.stringify([context.page.url,context.item?.fullId,context.saved?.id,status,read,context.item?.isNew,nativeCollapsed,nativeMore,context.links]);
    if(nativeBar?.isConnected&&nativeFingerprint===fingerprint){placeNativeToolbar();return;}
    if(!nativeBar?.isConnected){
      nativeBar=document.createElement('div');nativeBar.id='gxt-native-toolbar';nativeBar.addEventListener('click',nativeAction);
      const style=document.createElement('style');style.textContent=`
        #gxt-native-toolbar{position:fixed;right:10px;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147483645;background:transparent;color:#174b36;border:0;border-radius:0;box-shadow:none;padding:0;font:14px/1.3 system-ui,sans-serif;max-width:550px;margin:auto}
        #gxt-native-toolbar *{box-sizing:border-box}
        #gxt-native-toolbar .gxt-native-row{display:flex;gap:5px;align-items:center;flex-wrap:wrap}
        #gxt-native-toolbar button{font:600 13px system-ui,sans-serif;appearance:none;display:inline-block;width:auto;height:auto;flex:0 0 auto;min-height:36px;padding:6px 10px;border:1px solid #a8dfc5;border-radius:8px;background:#e2f9ec;color:#105337;white-space:nowrap;cursor:pointer}
        #gxt-native-toolbar button[data-native-action="reference-open"]{background:#edf3ff;border-color:#aac4ef;color:#205caa}
        #gxt-native-toolbar button[data-active="1"]{background:#19845f;color:#fff;border-color:#19845f}
        #gxt-native-toolbar button:disabled{opacity:.55;cursor:default}
        #gxt-native-toolbar .gxt-native-note{font-size:12px;margin:4px 3px 7px;color:#38634f}
        #gxt-native-toolbar .gxt-native-more{border:0;padding:0;margin-top:6px}
        #gxt-native-toolbar[data-collapsed="1"]{left:auto;right:12px;width:auto}
        #gxt-native-toolbar[data-inline="1"]{position:static;z-index:auto;max-width:none;margin:8px 0;clear:both;box-shadow:none;width:auto}
      `;
      const prior=document.getElementById('gxt-native-style');if(!prior){style.id='gxt-native-style';document.documentElement.appendChild(style);}
      (document.body||document.documentElement).appendChild(nativeBar);
    }
    nativeFingerprint=fingerprint;nativeBar.dataset.collapsed=nativeCollapsed?'1':'0';
    const btn=(action,label,active=false,disabled=false)=>`<button type="button" data-native-action="${action}" data-active="${active?'1':'0'}" ${disabled?'disabled':''}>${esc(label)}</button>`;
    nativeBar.innerHTML=nativeCollapsed?btn('collapse','关注工具 ▴'):`<div class="gxt-native-row">${btn('read',read?'✓ 已读':'标为已读',!!read,!context.item||!!context.item.monitorReview)}${btn('save',context.saved?'★ 已收藏':'☆ 收藏',!!context.saved)}${btn('copy','复制标题')}${btn('return','导航')}${btn('more',nativeMore?'收起更多':'更多')}${btn('collapse','▾')}</div>${nativeMore?`<div class="gxt-native-note">${context.item?'匹配到本地资料':'未入监控库，可手动收藏'}${status?' · '+status:''}</div><div class="gxt-native-row gxt-native-more">${btn('saved','已保存',status==='已保存')}${btn('broken','链接失效',status==='链接失效')}${btn('edit','编辑收藏')}${btn('local-search','查本地资料')}${btn('external-settings','站外设置')}</div>`:''}`;
    if(!nativeCollapsed){
      const direct=`<div class="gxt-native-row gxt-native-more">${context.links.map((x,i)=>`<button type="button" title="打开当前标题的资料检索页" data-native-action="reference-open" data-index="${i}" data-ref-url="${esc(x.url)}">${esc(referenceLabel(x))}</button>`).join('')}${btn('reference-edit',context.links.length?'设置':'设置检索站点')}</div>`;
      nativeBar.innerHTML+=direct;
    }
    placeNativeToolbar();
  }
  function refreshNativePanel(){
    if(root?.style.display==='flex'&&!scanning&&!handoffBusy&&!collectionBusy&&!['collection-edit','collection-link','ext-edit','reference-settings'].includes(view.type)){const active=document.activeElement;if(!active||!root.contains(active)||!['INPUT','TEXTAREA','SELECT'].includes(active.tagName))render();}
  }
  function nativeSync(){
    if(document.hidden)return;
    if(pendingReads.size){readRetryAttempts=0;scheduleReadRetry();}
    if(nativeSyncTimer!==null)clearTimeout(nativeSyncTimer);
    nativeSyncTimer=setTimeout(()=>{nativeSyncTimer=null;try{refreshNativeToolbar();refreshNativeRows();refreshNativePanel();}catch(err){console.warn('[gxt] sync',err);}},120);
  }
  function initNativeToolbar(){
    try{refreshNativeToolbar();refreshNativeRows();}catch(err){console.warn('[gxt] native toolbar',err);}
    for(const delay of [700,2000,5000])setTimeout(()=>{try{if(nativeBar)placeNativeToolbar();refreshNativeRows();}catch{}},delay);
    if(typeof GM_addValueChangeListener==='function')for(const key of [STORE_KEY,COLLECTION_KEY])GM_addValueChangeListener(key,(_name,_before,after,remote)=>{if(key===STORE_KEY&&remote)rememberStoredState(after,true);if(remote)nativeSync();});
    window.addEventListener('focus',nativeSync);window.addEventListener('pageshow',nativeSync);window.addEventListener('popstate',nativeSync);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)nativeSync();});
  }
  function injectFab() {
    if(document.getElementById('gxt-fab'))return;
    const fab=document.createElement('button');fab.id='gxt-fab';fab.textContent='导航';
    Object.assign(fab.style,{position:'fixed',right:'14px',bottom:'90px',zIndex:2147483646,background:'#85e3be',color:'#124633',border:'0',borderRadius:'999px',padding:'12px 16px',font:'600 14px system-ui',boxShadow:'0 4px 16px rgba(0,0,0,.25)',cursor:'pointer'});
    fab.addEventListener('click',()=>{const marker=listReturnTarget();if(marker){view=unreadViewFromMarker(marker);resetUnreadScroll();scrollPositions.set(unreadScrollKey(view.unreadPage),unreadRestoreScroll(marker,view));renderedViewKey='';}openPanel();});if(nativeBar?.isConnected&&nativeBar.dataset.inline!=='1')fab.style.display='none';(document.body||document.documentElement).appendChild(fab);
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
      .gxt-btbtn{border:1px solid #adddc1;background:#edf9f2;color:#087747;border-radius:999px;padding:8px 10px;font-size:13px;font-weight:600;flex:0 0 auto}
      .gxt-arrow{border:0;background:transparent;color:#999;font-size:26px;padding:0 2px;line-height:1;flex:0 0 auto}
      .gxt-stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .gxt-stat-card{background:#fff;border:1px solid #dce7df;border-radius:16px;padding:16px 14px;min-height:92px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer}
      .gxt-stat-card .big{font-size:18px;font-weight:800}
      .gxt-stat-card .small{font-size:13px;color:#666}
      .gxt-badge{display:inline-block;background:#ffe5ea;color:#bb2440;border-radius:999px;padding:2px 7px;font-size:12px;font-weight:700;margin-left:4px}
      .gxt-btn-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
      .gxt-unread-pager{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:10px 0;padding:8px;border:1px solid #d2e8df;border-radius:12px;background:#e8f7ed;color:#126046;font-size:13px;font-weight:650;text-align:center}.gxt-unread-pager .gxt-btn{flex:0 0 auto;padding:9px 10px;color:#126046}.gxt-unread-pager .gxt-btn:disabled{opacity:.45}
      .gxt-btn{border:1px solid #d0d7de;background:#fff;color:#111;border-radius:999px;padding:9px 12px;font-size:14px;font-weight:600}
      .gxt-btn.blue{background:#087747;border-color:#087747;color:#fff}
      .gxt-btn.green{background:#f0fbf5;border-color:#83cfaf;color:#126046}
      .gxt-btn.red{background:#fff;border-color:#e11d48;color:#e11d48}
      .gxt-ext-wrap{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
      .gxt-ext{border:1px solid #adddc1;background:#edf9f2;color:#087747;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:600}
      .gxt-collect-field{display:block;font-size:14px;font-weight:600;margin-bottom:12px}
      .gxt-collect-field input,.gxt-collect-field textarea{display:block;width:100%;box-sizing:border-box;margin-top:5px;border:1px solid #dce7df;border-radius:8px;padding:9px;background:#fff;color:#172c20;font:inherit;font-weight:400}
      .gxt-item{background:#fff;border:1px solid #dce7df;border-radius:14px;padding:12px;margin-bottom:10px}
      .gxt-item.fresh{background:#fff8f8;border-color:#ffc2ca}
      .gxt-item-title{font-size:15px;font-weight:650;line-height:1.35;word-break:break-word}
      .gxt-item-meta{font-size:12.5px;color:#666;margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .gxt-pill{background:#f3f4f6;border-radius:999px;padding:2px 7px;font-size:12px;color:#555}
      /* Same compact, wrapping action layout as the existing list toolbar. */
      .gxt-unread-list-row{border:1px solid #dce7df;background:#fff;border-radius:12px;padding:12px;margin-bottom:10px}
      .gxt-unread-list-row[data-read-state="new"]{border-left:3px solid #dc3150}
      .gxt-unread-list-row[data-read-state="read"]{border-left:3px solid #16805b}
      .gxt-unread-list-row[data-read-state="pending"]{border-left:3px solid #b78124}
      .gxt-unread-list-row .gxt-item-title{font-size:18px;font-weight:700;line-height:1.4;white-space:normal;overflow-wrap:anywhere;word-break:normal;max-width:100%;color:#174e3d;cursor:pointer}
      .gxt-unread-list-row .gxt-item-meta{margin-top:8px;font-size:13px}
      .gxt-unread-list-row .gxt-pill{font-size:12px}
      .gxt-unread-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
      .gxt-unread-tools button[data-action="record-open"],.gxt-unread-tools button[data-action="record-list"],.gxt-unread-tools button[data-action="unread-copy-title"]{background:#fff;color:#235c47;border-color:#c0dece}
      .gxt-unread-tools button[data-action="seen-item"][data-seen="0"]:not(:disabled){background:#087747;color:#fff;border-color:#087747}
      .gxt-unread-tools button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:7px 11px;border-radius:8px;border:1px solid #a4dabc;background:#e6f6ee;color:#08734b;font:600 13px/1.25 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
      .gxt-unread-tools button.primary{background:#087747;color:#fff;border-color:#087747}
      .gxt-unread-tools button[data-active="1"]{background:#fef3c7;color:#79510e;border-color:#e8c66f}
      .gxt-unread-tools button[data-action="unread-local"]{background:#fff;color:#235c47;border-color:#c0dece}
      .gxt-unread-tools button[data-action="unread-search"],.gxt-unread-tools button[data-action="unread-115"],.gxt-unread-tools button[data-action="prepare-115"]{background:#edf3ff;color:#205caa;border-color:#aac4ef}
      .gxt-unread-preview{box-sizing:border-box;width:100%;min-width:0;max-width:1200px;margin:10px auto 0;text-align:center;overflow:hidden}
      .gxt-unread-preview img{display:block!important;box-sizing:border-box!important;width:auto!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important;margin-inline:auto!important;border-radius:8px;image-rendering:auto!important}
      @media(max-width:800px){.gxt-unread-preview{width:calc(100% + 12px);max-width:none;margin-inline:-6px}}
      .gxt-unread-tools button:disabled{opacity:.48;cursor:default}
      .gxt-unread-tools button:focus-visible,.gxt-unread-list-row .gxt-item-title:focus-visible{outline:2px solid #16805b;outline-offset:2px}
      .gxt-magnet{font-size:12px;color:#444;word-break:break-all;margin-top:8px;background:#f8fafc;border-radius:8px;padding:8px;border:1px dashed #d7dee8}
      .gxt-item-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
      .gxt-item-actions button,.gxt-item-actions .gxt-115-link{border:1px solid #d0d7de;background:#fff;border-radius:999px;padding:7px 11px;font-size:13px}
      .gxt-download-state{background:#edf3ee;color:#50745e;font-weight:600}
      .gxt-item-actions .gxt-115-link{color:#087747;text-decoration:none;border-color:#a4dabc;background:#e6f6ee;font-weight:650;display:inline-flex;align-items:center}
      .gxt-item-actions button.primary{background:#087747;border-color:#087747;color:#fff}
      .gxt-empty{text-align:center;color:#777;padding:36px 16px;font-size:14px}
      .gxt-nav{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #dce7df;display:flex;gap:6px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));z-index:5}
      .gxt-nav button{flex:1;min-width:0;border:1px solid #dce7df;background:#fff;border-radius:12px;padding:10px 4px;font-size:13px;font-weight:650}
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
      #gxt-root{color:#16352b;--gxt-green:#16835f;--gxt-deep:#126046;--gxt-border:#d2e8df;--gxt-muted:#506e61;background:#f1faf5}
      #gxt-root .gxt-top{background:linear-gradient(115deg,#a5e8cc,#69d7ab);color:#123f30;border:0;padding:calc(14px + env(safe-area-inset-top)) 16px 13px}
      #gxt-root .gxt-top .gxt-sub{color:#245d47}
      #gxt-root .gxt-top .gxt-bar span{color:#245d47!important}
      #gxt-root .gxt-back{border:1px solid #5ab898;color:#124633;background:rgba(255,255,255,.58);min-height:36px}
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
      #gxt-root .gxt-body{padding-bottom:calc(98px + env(safe-area-inset-bottom))}
      #gxt-root .gxt-item-title[data-action]{cursor:pointer} #gxt-root .gxt-item-title{font-size:17px} #gxt-root .gxt-stat-card{background:#fff;border-color:var(--gxt-border)}
      #gxt-root [hidden]{display:none!important}
      @media(max-width:350px){#gxt-root .gxt-stat-card .big{font-size:15px}.gxt-stat-mark{display:none}#gxt-root .gxt-quick{font-size:14px}.gxt-card{padding:10px}}


    `;
    document.documentElement.appendChild(style);
    root=document.createElement('div');root.id='gxt-root';
    root.innerHTML='<div class="gxt-top"><div id="gxt-top-inner"></div></div><div class="gxt-body" id="gxt-body"></div><div class="gxt-progress" id="gxt-progress"></div><div class="gxt-nav" id="gxt-nav"></div><div id="gxt-pause" class="gxt-pause"></div><input type="file" id="gxt-file-input" class="gxt-file-input" accept=".json,application/json,text/plain">';
    document.documentElement.appendChild(root);
    topEl=root.querySelector('#gxt-top-inner');bodyEl=root.querySelector('#gxt-body');navEl=root.querySelector('#gxt-nav');progressEl=root.querySelector('#gxt-progress');pauseEl=root.querySelector('#gxt-pause');
    root.querySelector('#gxt-file-input').addEventListener('change',importBackupFile);
    root.addEventListener('click',onRootClick);
    root.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('.gxt-unread-list-row .gxt-item-title[role="button"]')){event.preventDefault();event.target.click();}});
    root.addEventListener('input',onSearchInput);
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
  function openPanel(){captureUpgradeBackup();ensureUI();root.style.display='flex';render();}
  function closePanel(){
    if(root)root.style.display='none';
    rememberHomePanel(false);
    if(view.type==='unread'){delete view.unreadVisit;view.unreadPage=0;resetUnreadScroll();renderedViewKey='';}
    try{refreshNativeToolbar();refreshNativeRows();}catch{}
    if(location.hash===ENTRY_HASH)try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}
  }

  // Keep a stable list for this visit: newly read cards must not move the
  // content under a user's finger. A new visit gets a new unread snapshot.
  const UNREAD_PAGE_SIZE=20;
  let unreadScrollTimer=null;
  function unreadVisitGroups(state,owner=view){
    if(!owner.unreadVisit){
      owner.unreadVisit={rows:groupedUnreadRecords(state).map(g=>({primaryId:g.primaryId,ids:[...g.ids]})),passed:new Set(),lastTop:0,armedUntil:0};
    }
    return owner.unreadVisit.rows.map(g=>({primary:state.items[g.primaryId],primaryId:g.primaryId,ids:g.ids})).filter(g=>g.primary);
  }
  // Page the visit snapshot, not the changing live unread count.
  function unreadPageInfo(state,owner=view){
    const groups=unreadVisitGroups(state,owner),total=groups.length;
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
    let added=0,overflow=false;
    for(const id of ids){
      if(!id||visit.passed.has(id))continue;
      if(pendingReads.has(id)){visit.passed.add(id);continue;}
      if(pendingReads.size>=500){overflow=true;continue;}
      pendingReads.set(id,Date.now());visit.passed.add(id);added++;
    }
    if(added){persistPendingReads();readRetryAttempts=0;}
    if(overflow&&!visit.warned){visit.warned=true;toast('待同步记录较多，先保存已读进度，剩余条目可继续滑动或手动标记');}
    if(added||unreadScrollTimer!==null){
      if(unreadScrollTimer!==null)clearTimeout(unreadScrollTimer);
      unreadScrollTimer=setTimeout(()=>{unreadScrollTimer=null;flushPendingReads();if(pendingReads.size&&view.type==='unread'&&root?.style.display==='flex')render();},450);
    }
    return added;
  }
  function onUnreadScroll(){
    const visit=view.type==='unread'?view.unreadVisit:null;
    if(!visit||!bodyEl||root?.style.display!=='flex')return;
    const top=bodyEl.scrollTop,previous=visit.lastTop;visit.lastTop=top;
    // A restored scroll offset or a render must never mark records by itself.
    if(top<=previous+0.5||Date.now()>visit.armedUntil)return;
    visit.armedUntil=Date.now()+2500;
    const visibleBottom=bodyEl.getBoundingClientRect().bottom;
    const atEnd=bodyEl.scrollHeight-bodyEl.clientHeight>2&&top+bodyEl.clientHeight>=bodyEl.scrollHeight-2;
    const ids=[...bodyEl.querySelectorAll('[data-unread-row][data-read-state="new"]')]
      .filter(row=>atEnd||row.getBoundingClientRect().bottom<=visibleBottom+2)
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
  function unreadListRowHtml(group,state,archive,single=false){
    const it=group.primary,id=it.fullId,keys=recordKeys(state,id),saved=findCollection(archive,it);
    const key=keys.find(k=>{const e=entryByKey(state,k);return e?.catId===it.catId&&e.name===it.keyword;})||keys[0]||'';
    const source=({'1337x':'1337x','javdb':'JAVDB','sukebei':'Sukebei','fc2db':'FC2DB'})[it.source]||'';
    const btn=(action,label,classes='',active=false,disabled=false)=>`<button type="button" class="${classes}" data-action="${action}" data-id="${esc(id)}" data-key="${esc(key)}" data-active="${active?1:0}" ${disabled?'disabled':''}>${esc(label)}</button>`;
    const details=single?
      `<button type="button" data-action="${it.source==='1337x'?'record-list':'record-open'}" data-kind="scan" data-id="${esc(id)}" data-key="${esc(key)}">${it.source==='1337x'?'查看原列表 ›':'资料详情 ›'}</button>`:
      `<button type="button" data-action="record-open" data-kind="scan" data-id="${esc(id)}" data-key="${esc(key)}">单条查看 ›</button>`;
    const waiting=!it.seen&&(pendingReads.has(id)||!!group.ids?.some(member=>pendingReads.has(member)));
    const readState=it.seen?'read':waiting?'pending':it.isNew?'new':'normal';
    const readStatus=it.seen?'<span class="gxt-pill">✓ 已读</span>':waiting?'<span class="gxt-pill">已读待同步</span>':it.isNew?'<span class="gxt-new">NEW</span>':'';
    const count=group.ids?.length||group.groupSize||1;
    const pill=value=>value?`<span class="gxt-pill">${esc(value)}</span>`:'';
    const title=String(it.title||'').trim();
    const q=encodeURIComponent(title);
    const jp=it.region==='jp'||['javdb','sukebei','fc2db'].includes(it.source);
    const searches=title?(jp?[
      ['Sukebei',`https://sukebei.nyaa.si/?q=${q}&f=0&c=0_0`],
      ['BTSOW',`https://btsow.garden/search/${q}`],
      ['BT4G',`https://bt4gprx.com/search?q=${q}&orderby=time`]
    ]:[
      ['BTSOW',`https://btsow.garden/search/${q}`],
      ['BT4G',`https://bt4gprx.com/search?q=${q}&orderby=time`]
    ]).map(([name,url])=>`<button type="button" data-action="unread-search" data-url="${esc(url)}">${esc(name)}</button>`).join(''):'';
    const availability=downloadAvailability(it);
    const magnet=availability==='available'?validMagnetUri(it.magnet):'';
    const cloud=availability==='future'?'':magnet
      ?`<button type="button" data-action="unread-115" data-id="${esc(id)}">${esc(BROWSER_115_LABEL)}</button>`
      :`<button type="button" data-action="prepare-115" data-id="${esc(id)}" title="${esc(BROWSER_115_HINT)}">115云下载</button>`;
    return `<article class="gxt-unread-list-row" data-unread-row="${esc(id)}" data-read-state="${readState}">
      <div class="gxt-item-title" ${single?'style="cursor:default"':`role="button" tabindex="0" data-action="record-open" data-kind="scan" data-id="${esc(id)}" data-key="${esc(key)}"`}>${esc(it.title)}</div>
      <div class="gxt-item-meta">${readStatus}${pill(it.date)}${pill(it.size)}${pill(source)}${count>1?pill('合并 '+count+' 条'):''}</div>
      <div class="gxt-unread-preview" data-unread-preview="${esc(id)}">预览加载中…</div>
      <div class="gxt-unread-tools">
        ${btn('unread-save',saved?'★ 已收藏':'☆ 收藏','',!!saved,!saved&&!keys.length)}
        <button type="button" data-action="seen-item" data-id="${esc(id)}" data-seen="${it.seen?1:0}" ${waiting?'disabled':''}>${it.seen?'撤销已读':waiting?'已读待同步':'标为已读'}</button>
        ${searches}
        ${cloud}
        ${btn('unread-copy-title','复制标题')}
        ${btn('unread-local','查本地资料')}
        ${details}
      </div>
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
  async function startUnreadPreviews(){
    const token=++unreadPreviewToken;
    const rows=[...bodyEl.querySelectorAll('[data-unread-preview]')].slice(0,40);
    const state=loadState();
    for(const slot of rows){
      if(token!==unreadPreviewToken||!['unread','unread-record'].includes(view.type))return;
      const it=state.items[slot.getAttribute('data-unread-preview')];
      const spec=it&&unreadPreviewSpec(it);
      if(!spec){slot.textContent='没有可用预览图';continue;}
      try{
        while(token===unreadPreviewToken&&(document.hidden||scanning||foreignLease()))await new Promise(r=>setTimeout(r,1600));
        if(token!==unreadPreviewToken)return;
        let images=previewCacheRead(spec.key,spec.scope);
        let usedNetwork=false;
        if(images===null){
          usedNetwork=true;
          const {doc,url}=await fetchHtml(it.url);
          if(token!==unreadPreviewToken)return;
          if(!samePreviewPage(it.url,url))throw new Error('详情页不匹配');
          const revision=previewRules(spec.scope).revision;
          images=spec.scope==='en'?await resolvePreviewImages(previewCandidates(doc,url,'')):spec.scope==='sukebei'?await sukebeiPreviewCandidates(doc):jpPreviewCandidates(doc,url,spec.scope);
          previewCacheWrite(spec.key,images||[],spec.scope,revision);
        }
        if(token!==unreadPreviewToken||!slot.isConnected)return;
        const picked=(images||[]).map(data=>previewSafeUrl(data.src,location.href)).find(Boolean);
        if(!picked){slot.textContent='没有可用预览图';continue;}
        slot.textContent='';
        const img=document.createElement('img');
        img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
        img.addEventListener('click',()=>openUrl((images.find(data=>previewSafeUrl(data.src,location.href)===picked)?.link)||picked));
        slot.appendChild(img);
        let fallback='';
        try{const host=new URL(picked).hostname;if(spec.scope==='sukebei'||/(?:^|\.)imagetwist\.com$/i.test(host)){const u=new URL(picked);fallback='https://i0.wp.com/'+u.host+u.pathname+'?ssl=1';}}catch{}
        const loaded=await loadDisplayedImage(img,picked,fallback,null);
        if(token!==unreadPreviewToken)return;
        if(!loaded.ok&&slot.isConnected)slot.textContent='图片未能加载';
        if(usedNetwork)await new Promise(r=>setTimeout(r,700));
      }catch(err){
        if(token===unreadPreviewToken&&slot.isConnected)slot.textContent='预览读取失败';
      }
    }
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
    const magnet=availability==='available'?validMagnetUri(it.magnet):'';
    const shareLink=magnet;
    const label=availability==='future'?'尚未发行':availability==='missing'?'暂无可读取磁力':availability==='available'?'已有磁力':'';
    const downloadActions=availability==='available'?
      `<button data-action="copy" data-text="${esc(magnet)}">复制磁力</button><a class="gxt-115-link" data-gxt-115-id="${esc(it.fullId)}" href="${esc(shareLink)}" title="${esc(BROWSER_115_HINT)}">${BROWSER_115_LABEL}</a>`:
      availability==='missing'?`<button data-action="retry-magnet" data-id="${esc(it.fullId)}">重新检查磁力</button>`:
      availability==='unknown'?`<button data-action="get-magnet" data-id="${esc(it.fullId)}">检查磁力</button><button data-action="prepare-115" data-id="${esc(it.fullId)}" title="${esc(BROWSER_115_HINT)}">115云下载</button>`:'';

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
        <button data-action="seen-item" data-id="${esc(it.fullId)}" data-seen="${it.seen?1:0}">${it.seen?'撤销已读':'标为已读'}</button>
        ${view.type==='record'&&view.key?`<button data-action="collection-from-scan" data-key="${esc(view.key)}" data-id="${esc(it.fullId)}">${collected?'已收藏':'＋ 收藏'}</button>`:''}
      </div>
    </div>`;
  }
  function searchMatches(e,query){
    const norm=x=>String(x||'').normalize('NFKC').toLowerCase().trim();
    const q=norm(query);
    return !q||[e.name,getSearchKeyword(e.name,e.region),categoryOf(e.catId)?.label].some(x=>norm(x).includes(q));
  }
  function searchField(query,placeholder){
    return `<div class="gxt-search"><span class="gxt-search-symbol" aria-hidden="true">⌕</span><input id="gxt-watch-search" type="search" aria-label="${esc(placeholder)}" autocomplete="off" placeholder="${esc(placeholder)}" value="${esc(query)}"><button data-action="clear-search" aria-label="清除搜索">×</button></div>`;
  }
  function watchRow(state,e,withCategory=false){
    const st=entryStats(state,e),fresh=st.fresh>0,k=keyOf(e);
    return `<div class="gxt-card ${fresh?'is-new':''} ${state.scanInfo[k]?.status==='failed'?'failed':''}">
      <div class="gxt-row-main" data-action="go-search" data-key="${esc(k)}"><div style="min-width:0"><div class="gxt-name">${esc(e.name)}</div>${withCategory?`<span class="gxt-result-category">${esc(categoryOf(e.catId)?.label)}</span>`:''}${scanInfoHtml(state,e)}</div>
      <div class="gxt-info"><span class="gxt-count">${st.total} 部</span> ${fresh?'<span class="gxt-new">NEW</span>':''}</div></div>
      <button class="gxt-btbtn" data-action="open-detail" data-key="${esc(k)}">详情</button><button class="gxt-arrow" data-action="open-detail" data-key="${esc(k)}" aria-label="打开关注详情">›</button></div>`;
  }
  function refreshSearch(state=loadState()){
    const listEl=root.querySelector('#gxt-search-results');
    if(!listEl)return;
    const home=view.type==='home',q=home?watchQuery:catQuery;
    const dashboard=root.querySelector('#gxt-home-dashboard');
    if(dashboard)dashboard.hidden=!!q.trim();
    listEl.hidden=home&&!q.trim();
    if(listEl.hidden){listEl.innerHTML='';return;}
    const list=(home?CATS.flatMap(c=>sortedWatches(state,c.id)):sortedWatches(state,view.catId)).filter(e=>searchMatches(e,q));
    listEl.innerHTML=(q.trim()?`<div class="gxt-sub" style="margin-bottom:8px">找到 ${list.length} 项关注</div>`:'')+(list.map(e=>watchRow(state,e,home)).join('')||'<div class="gxt-empty">没有匹配的关注项</div>');
  }
  function onSearchInput(event){
    if(event.target.id==='gxt-collection-search'){
      collectionQuery=event.target.value;const target=root.querySelector('#gxt-collection-results'),state=loadState();if(target)target.innerHTML=collectionResultsHtml(state,collectionFiltered(state,loadCollection(),view.key||'',view.catId||''),view.key||'');return;
    }
    if(event.target.id!=='gxt-watch-search')return;
    if(view.type==='home')watchQuery=event.target.value;
    else if(view.type==='cat')catQuery=event.target.value;
    else return;
    refreshSearch();
  }
  function scanOverview(state){
    const failed=state.watchlist.filter(e=>state.scanInfo[keyOf(e)]?.status==='failed').length;
    const pending=Object.values(state.jobs).reduce((n,j)=>n+pendingCount(j),0);
    const coverage=state.watchlist.filter(e=>state.scanInfo[keyOf(e)]?.coverage?.gap).length;
    return {failed,pending,coverage,review:pendingReviewIds(state).length};
  }
  function scanAreaHtml(state,scope){
    const list=scopeEntries(state,scope),job=state.jobs[scope],pending=pendingCount(job),failed=failureKeys(state,scope).length,
      coverage=coverageKeys(state,scope).length,done=list.filter(e=>state.baselineKeys[keyOf(e)]).length,latest=scope==='en'?state.enUpdatedAt:scope==='jp'?state.jpUpdatedAt:Math.max(0,...list.map(e=>state.scanInfo[keyOf(e)]?.lastSuccess||0));
    const label=scopeLabel(scope),site=scope==='en'?'1337x':scope==='jp'?'JAVDB':isSukebeiSite()?'Sukebei（备用）':'FC2DB（首选）';
    const custom=customNavigationEntry(state,scope),hasSeparateEntry=!!custom||scope==='fc2';
    return `<div class="gxt-link-row"><div class="gxt-name">${label} · ${site}${scope===scopeHere()?' <span class="gxt-pill">当前站点</span>':''}</div>
      <div class="gxt-sub">最近成功：${esc(fmtTime(latest))}</div>
      <div class="gxt-scan-totals"><div><b>${done}/${list.length}</b>已建底库</div><div><b>${failed}</b>失败</div><div><b>${pending}</b>待继续</div></div>
      ${pending?`<div class="gxt-meter"><span style="width:${Math.round(job.cursor/job.keys.length*100)}%"></span></div><div class="gxt-sub">已处理 ${job.cursor}/${job.keys.length}</div>`:''}
      <div class="gxt-btn-row"><button class="gxt-btn blue" data-action="${pending?'scan-resume':'scan-current'}" data-scope="${scope}">${pending?'继续扫描':'扫描此区'}</button>
      ${failed?`<button class="gxt-btn" data-action="scan-failed" data-scope="${scope}">重扫失败 ${failed}</button>`:''}
      ${coverage?`<button class="gxt-btn" data-action="scan-coverage" data-scope="${scope}">补查覆盖不足 ${coverage}</button>`:''}
      <button class="gxt-btn" data-action="open-scope" data-scope="${scope}">${hasSeparateEntry?'打开扫描站':'打开站点'}</button></div>
      ${hasSeparateEntry?`<div class="gxt-sub">${custom?'自定义':'默认'}主入口（仅导航）：${esc(new URL(custom||defaultManualEntry(scope)).hostname)}</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="open-nav-entry" data-scope="${scope}">打开主入口</button><button class="gxt-btn" data-action="edit-nav-entry" data-scope="${scope}">修改主入口</button></div><div class="gxt-sub">扫描仍使用上方已支持的来源。</div>`:`<div class="gxt-btn-row"><button class="gxt-btn" data-action="edit-nav-entry" data-scope="${scope}">自定义主入口</button></div>`}</div>`;
  }
  function scanPickerHtml(state){
    const here=scopeHere();
    return ['en','en2','jp','jp2'].map(scope=>{
      if(isSupplementalScope(scope)){const url=customNavigationEntry(state,scope);return `<button class="gxt-link-row" style="display:block;width:100%;text-align:left;color:inherit;cursor:pointer" data-action="open-supplemental" data-scope="${scope}" ${scanning||handoffBusy?'disabled':''}><div class="gxt-row-main"><div><div class="gxt-name">${esc(scopeLabel(scope))}</div><div class="gxt-sub">${url?esc(new URL(url).hostname):'自定义网址'} · 手动核对</div></div><span class="gxt-count">${url?'打开入口':'设置入口'} ›</span></div></button>`;}
      const list=scopeEntries(state,scope),pending=pendingCount(state.jobs[scope]);
      const title=scope==='en'?'欧美 · 1337x':'日本 · JAVDB（含 FC2）';
      return `<button class="gxt-link-row" style="display:block;width:100%;text-align:left;color:inherit;cursor:pointer" data-action="scan-current" data-scope="${scope}" ${!list.length||scanning||handoffBusy?'disabled':''}><div class="gxt-row-main"><div><div class="gxt-name">${esc(title)}${scope===here?' <span class="gxt-pill">当前站点</span>':''}</div><div class="gxt-sub">${list.length} 项关注${pending?' · '+pending+' 项待继续':''}</div></div><span class="gxt-count">${pending?'继续扫描':'开始扫描'} ›</span></div></button>`;
    }).join('');
  }
  function scanHistoryHtml(state){
    return state.scanHistory.map(x=>`<div class="gxt-link-row"><div class="gxt-name">${esc(scopeLabel(x.scope))} · ${esc(x.status||'扫描记录')}</div><div class="gxt-sub">${esc(fmtTime(x.endedAt))}</div><div class="gxt-sub">成功 ${Number(x.ok)||0} · 已跳过失败 ${Number(x.failed)||0} · 其他跳过 ${Number(x.skipped)||0} · 待继续 ${Number(x.pending)||0}</div>
      ${Number.isFinite(x.newItems)?`<div class="gxt-sub">实际 NEW ${x.newItems}${Number(x.pages)>0?'':' · 旧片或待确认 '+(Number(x.heldOld)||0)}</div>`:""}
      ${Number(x.pages)>0?`<div class="gxt-sub">共检查 ${Number(x.checkedRows)||0} 条（按关注计） · ${Number(x.pages)} 页 · 待确认 ${Number(x.reviewItems)||0} · 旧片 ${Number(x.oldItems)||0} · 尚未发行 ${Number(x.futureItems)||0}</div>`:''}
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
  function render(){
    ensureUI();
    if(renderedViewKey&&bodyEl)scrollPositions.set(renderedViewKey,bodyEl.scrollTop||0);
    const state=loadState(),g=globalStats(state);
    const unreadPage=view.type==='unread'?unreadPageInfo(state,view):null;
    const nextViewKey=unreadPage?unreadScrollKey(unreadPage.page):JSON.stringify([view.type,view.key||'',view.catId||'',view.id||'',view.kind||'']);
    const siteLabel=isEnSite()?'1337x 欧美':isJpSite()?'JAVDB 日本':isFc2dbSite()?'FC2DB':isSukebeiSite()?'Sukebei':'未匹配站点';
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
        ${stateStorageWarning||stateWriteIssue?`<div class="gxt-note">${esc(stateStorageWarning||stateWriteIssue)}</div>`:''}
        <div class="gxt-overview"><div class="gxt-overview-grid"><div class="gxt-overview-cell">已入库<span class="gxt-overview-number">${g.total.toLocaleString('zh-CN')}</span></div><button class="gxt-overview-cell" data-action="go-unread">未读更新<span class="gxt-overview-number ${g.unread?'has-new':''}">${g.unread}</span></button></div><div class="gxt-overview-foot">最近成功扫描：${esc(fmtTime(state.updatedAt))}<br>欧美 ${g.en} · 日本 ${g.jp}</div></div>
        <div class="gxt-stats-grid">${cards}</div>
        ${!state.watchlist.length?'<div class="gxt-note">还没有关注项。可在备份中导入旧数据，或手动添加关注。</div>':''}
        <div class="gxt-status ${scan.failed||scan.pending||scan.coverage||scan.review?'warn':''}"><span>${scanning?'正在扫描…':scan.failed||scan.pending||scan.coverage||scan.review?`失败 ${scan.failed} · 待继续 ${scan.pending}${scan.coverage?' · 覆盖不足 '+scan.coverage:''}${scan.review?' · 待确认 '+scan.review:''}`:'首次静默建库，之后核对新增'}</span><button data-action="go-scans">扫描状态 ›</button></div>
        <div class="gxt-section">快捷操作</div><div class="gxt-quick-grid">
          <button class="gxt-quick" data-action="add-watch"><i>＋</i>添加关注</button>
          <button class="gxt-quick" data-action="mark-all-seen"><i>✓</i>全部已读</button>
          <button class="gxt-quick" data-action="go-scans"><i>≡</i>扫描记录</button>
          <button class="gxt-quick" data-action="go-ext-settings"><i>⚙</i>站外设置</button>
          <button class="gxt-quick" data-action="go-collection"><i>☆</i>我的收藏</button><button class="gxt-quick" data-action="go-recent"><i>◷</i>最近浏览</button>
        </div>
        </div>`;
    }else if(view.type==='cat'){
      const c=categoryOf(view.catId);
      if(!c){view={type:'home'};return render();}
      const list=sortedWatches(state,view.catId);
      topEl.innerHTML=`<div class="gxt-bar" style="margin-top:0"><button class="gxt-back" data-action="back-home">← 首页</button><div class="gxt-bar-title">${esc(c.label)} · ${list.length} ${c.unit}</div><button class="gxt-back" data-action="ext-cat" data-cat="${esc(c.id)}">站外</button></div>`;
      bodyEl.innerHTML=`${searchField(catQuery,'在本分类中搜索')}<div class="gxt-sub" style="margin-bottom:8px">常用关注自动靠前</div><div id="gxt-search-results"></div>`;
    }else if(view.type==='detail'){
      const e=entryByKey(state,view.key);
      if(!e){view={type:'home'};return render();}
      const st=entryStats(state,e);
      const archive=loadCollection(),tab=archive.prefs[view.key]||'all',saved=collectionForKey(archive,view.key);
      onlyNew=tab==='new';
      let items=(state.keywordItems[view.key]||[]).map(id=>state.items[id]).filter(Boolean);
      if(onlyNew)items=groupedUnreadRecords(state,state.keywordItems[view.key]||[]).map(g=>g.primary);
      items.sort((a,b)=>Number(b.isNew&&!b.seen)-Number(a.isNew&&!a.seen)||(b.addedAt||0)-(a.addedAt||0));
      const extHtml=showExt?`<div class="gxt-sub">按当前分类匹配；“索引”为网页检索，“待测”为未实测直达链接。</div><div class="gxt-ext-wrap">${extLinks(e,state).map(([name,url])=>`<button class="gxt-ext" data-action="open-url" data-url="${esc(url)}">${esc(name)} ↗</button>`).join('')}</div>`:'';
      topEl.innerHTML=`<div class="gxt-bar" style="margin-top:0"><button class="gxt-back" data-action="back-cat" data-cat="${e.catId}">← 返回</button><div class="gxt-bar-title">${esc(e.name)}</div><span style="font-size:13px;color:#666">${st.total} 部</span></div>`;
      const tabs=`<div class="gxt-btn-row">${[['saved','我的收藏 '+saved.length],['all','全部资料'],['new','未读更新 '+st.fresh]].map(([value,label])=>`<button class="gxt-btn ${tab===value?'blue':''}" data-action="collection-tab" data-tab="${value}">${label}</button>`).join('')}</div>`;
      bodyEl.innerHTML=tab==='saved'?tabs+collectionListHtml(state,archive,view.key):tabs+`<div class="gxt-btn-row">
        <button class="gxt-btn blue" data-action="toggle-ext">${showExt?'收起站外搜索 ▴':'展开站外搜索 ▾'}</button>
        <button class="gxt-btn green" data-action="mark-seen" data-key="${esc(view.key)}">✓ 标为已看</button>
        <button class="gxt-btn green" data-action="collection-edit" data-key="${esc(view.key)}">＋ 手动入库</button>
        <button class="gxt-btn green" data-action="scan-one" data-key="${esc(view.key)}">单独扫描</button>
        <button class="gxt-btn" data-action="edit-watch" data-key="${esc(view.key)}">编辑关注</button>
        <button class="gxt-btn" data-action="ext-edit" data-key="${esc(view.key)}">编辑站外搜索</button>
        <button class="gxt-btn red" data-action="remove-watch" data-key="${esc(view.key)}">删除关注</button>
        </div>
        ${extHtml}
        ${scanInfoHtml(state,e)}
        <div class="gxt-sub" style="margin-bottom:8px">${e.region==='jp'&&isFc2(e)?`主入口（仅导航）：<a href="${esc(watchNavigationUrl(state,e))}" target="_blank" rel="noopener" style="color:#087747">打开 ${customNavigationEntry(state,'fc2')?'自定义入口':'Sukebei'} ↗</a> · <button class="gxt-btn" data-action="edit-nav-entry" data-scope="fc2">修改</button>`:`主搜索：<a href="${esc(mainSearchUrl(e))}" target="_blank" rel="noopener" style="color:#087747">打开 ${e.region==='jp'?(isFc2(e)?'FC2DB':'JAVDB'):'1337x'} 最新排序页 ↗</a>`}</div>
        ${items.map(it=>itemHtml(it,e.name,false,!!saved.find(x=>x.sourceId===it.fullId||!!x.url&&x.url===validNavigationEntry(it.url)))).join('')||`<div class="gxt-empty">${onlyNew?'当前没有未读新种':'还没有入库条目。先去当前站点点底部“扫描当前站”建立底库。'}</div>`}`;
    }else if(view.type==='collection'){
      const archive=loadCollection();
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">我的收藏</div><div class="gxt-sub">'+Object.keys(archive.items).length+' 条个人资料</div></div>'+(['unread','unread-record'].includes(view.parent?.type)?'<button class="gxt-back" data-action="record-back">← 返回</button>':'<button class="gxt-back" data-action="back-home">← 首页</button>')+'</div>';
      bodyEl.innerHTML=collectionHomeHtml(state,archive);
    }else if(view.type==='collection-cat'){
      const archive=loadCollection(),c=categoryOf(view.catId),groups=collectionGroups(state,archive,view.catId);
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${esc(c?.label||'收藏分类')}</div><button class="gxt-back" data-action="go-collection">← 收藏</button></div>`;
      bodyEl.innerHTML=groups.map(x=>`<button class="gxt-card" style="width:100%;text-align:left" data-action="collection-key" data-key="${esc(x.key)}" data-cat="${esc(view.catId)}"><span class="gxt-row-main"><span class="gxt-name">${esc(x.name)}</span><span class="gxt-count">${x.count} 条</span></span>›</button>`).join('')||'<div class="gxt-empty">此分类暂无收藏</div>';
    }else if(view.type==='collection-key'){
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${esc(collectionName(state,view.key))}</div><button class="gxt-back" data-action="collection-category" data-cat="${esc(view.catId)}">← 返回</button></div>`;
      bodyEl.innerHTML=collectionListHtml(state,loadCollection(),view.key);
    }else if(view.type==='recent'){
      const a=loadCollection();
      topEl.innerHTML='<div class="gxt-headline"><div class="gxt-title">最近浏览</div><button class="gxt-back" data-action="back-home">← 首页</button></div>';
      bodyEl.innerHTML='<div class="gxt-btn-row"><button class="gxt-btn" data-action="recent-clear">清空浏览记录</button></div>'+ (a.recent.map(x=>{const item=x.kind==='saved'?a.items[x.id]:state.items[x.id];return item?`<div class="gxt-card" data-action="record-open" data-kind="${esc(x.kind)}" data-id="${esc(x.id)}" data-key="${esc(x.key)}"><div class="gxt-row-main"><div><div class="gxt-name">${esc(item.title)}</div><div class="gxt-sub">${esc(fmtTime(x.at))}</div></div>›</div></div>`:'';}).join('')||'<div class="gxt-empty">暂无浏览记录</div>');
    }else if(view.type==='record'){
      const a=loadCollection(),x=view.kind==='saved'?a.items[view.id]:state.items[view.id];
      if(!x){view=view.parent||{type:'collection'};return render();}
      topEl.innerHTML='<div class="gxt-headline"><div class="gxt-title">资料详情</div><button class="gxt-back" data-action="record-back">← 返回</button></div>';
      const saved=view.kind==='saved'?x:findCollection(a,x),keys=view.kind==='scan'?recordKeys(state,view.id):[];
      if(view.kind==='scan'&&!keys.includes(view.key))view.key=keys[0]||'';
      bodyEl.innerHTML=(view.kind==='saved'?collectionCardHtml(x,state,view.key,true):itemHtml(x,collectionName(state,view.key||''),false,!!saved?.keys.includes(view.key)))+`<div class="gxt-btn-row"><button class="gxt-btn" data-action="record-copy-title">复制资料标题</button>${view.kind==='saved'&&x.sourceId&&state.items[x.sourceId]?`<button class="gxt-btn" data-action="seen-item" data-id="${esc(x.sourceId)}" data-seen="${state.items[x.sourceId].seen?1:0}">${state.items[x.sourceId].seen?'撤销已读':'标为已读'}</button>`: ''}${view.kind==='scan'&&view.key&&saved?`<button class="gxt-btn" data-action="record-open" data-kind="saved" data-id="${esc(saved.id)}" data-key="${esc(view.key||'')}">查看收藏资料</button>`:''}</div>`+(saved?`<div class="gxt-section">收藏状态</div><div class="gxt-btn-row">${Object.entries(COLLECTION_STATUS).map(([v,t])=>`<button class="gxt-btn ${saved.status===v?'blue':''}" data-action="record-status" data-id="${esc(saved.id)}" data-status="${v}">${t}</button>`).join('')}</div>`:'');
      bodyEl.innerHTML+=recordReferencesHtml(state,a,x);
    }else if(view.type==='reference-settings'){
      topEl.innerHTML=`<div class="gxt-headline"><div class="gxt-title">${view.scope==='jp'?'日本':'欧美'} · 资料检索设置</div><button class="gxt-back" data-action="reference-cancel">← 返回</button></div>`;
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
      bodyEl.innerHTML=unreadListRowHtml({primary:item,groupSize:view.groupSize||1},state,loadCollection(),true);
    }else if(view.type==='unread'){
      const archive=loadCollection();
      const liveGroups=groupedUnreadRecords(state),groups=unreadPage.rows,pager=unreadPagerHtml(unreadPage);
      topEl.innerHTML=`<div class="gxt-headline"><div><div class="gxt-title">未读更新 · ${liveGroups.length} 条</div><div class="gxt-sub">滚动经过自动已读 · 已读暂留本次列表</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>`;
      bodyEl.innerHTML=`<div class="gxt-btn-row"><button class="gxt-btn green" data-action="mark-all-seen">全部标为已看</button></div>${pager}${groups.map(g=>unreadListRowHtml(g,state,archive)).join('')||'<div class="gxt-empty">没有未读新种</div>'}${pager}`;
    }else if(view.type==='scan-picker'){
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">选择扫描区域</div><div class="gxt-sub">选择后直接开始或打开对应扫描站</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>';
      bodyEl.innerHTML=`<div id="gxt-scan-lock-state">${scanLockHtml()}</div>${scanPickerHtml(state)}<div class="gxt-btn-row"><button class="gxt-btn" data-action="go-scans">扫描记录</button></div>`;
    }else if(view.type==='scans'){
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">扫描记录</div><div class="gxt-sub">失败重扫 · 断点续扫</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>';
      bodyEl.innerHTML=`<div id="gxt-scan-lock-state">${scanLockHtml()}</div><div class="gxt-status"><span>${scanning?'本次扫描正在运行':'请选择需要扫描的区域'}</span></div>
        ${['en','jp','fc2'].map(scope=>scanAreaHtml(state,scope)).join('')}
        ${supplementalCheckHtml(state,'en2')}
        ${supplementalCheckHtml(state,'jp2')}
        ${monitorReviewHtml(state)}
        ${jpRepairHtml(state)}
        ${state.lastError?`<div class="gxt-note">最近错误：${esc(state.lastError)}</div>`:''}
        <div class="gxt-section">最近扫描结果（最多 30 次）</div>${scanHistoryHtml(state)}`;
    }else if(view.type==='monitor-review'){
      const ids=pendingReviewIds(state);
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">监控待确认</div><div class="gxt-sub">'+ids.length+' 条未确认</div></div><button class="gxt-back" data-action="go-scans">← 返回</button></div>';
      bodyEl.innerHTML='<div class="gxt-note">这些条目暂未计入 NEW。请按实际情况确认；不处理也会保留。</div>'+ids.slice(0,100).map(id=>{const it=state.items[id];return `<div class="gxt-link-row"><div class="gxt-name">${esc(it.title)}</div><div class="gxt-sub">${esc(it.keyword||'')} · ${esc(it.date||'未知日期')}</div><div class="gxt-history-failure">${esc(it.monitorReview.reason)}</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="monitor-confirm" data-id="${esc(id)}">确认新增</button><button class="gxt-btn" data-action="monitor-ignore" data-id="${esc(id)}">不是新增</button></div></div>`;}).join('')+(ids.length>100?'<div class="gxt-sub">当前显示前 100 条，处理后会显示后续。</div>':ids.length?'':'<div class="gxt-empty">没有待确认条目</div>');
    }else if(view.type==='ext-settings'){
      topEl.innerHTML='<div class="gxt-headline"><div><div class="gxt-title">站外搜索设置</div><div class="gxt-sub">按分类管理常用网站</div></div><button class="gxt-back" data-action="back-home">← 首页</button></div>';
      bodyEl.innerHTML=`<div class="gxt-btn-row"><button class="gxt-btn green" data-action="reference-settings" data-scope="en">欧美资料检索</button><button class="gxt-btn green" data-action="reference-settings" data-scope="jp">日本资料检索</button></div><div class="gxt-sub" style="margin-bottom:10px">这里修改分类通用链接；每个关注仍可在详情页单独设置。</div>${CATS.map(c=>`<button class="gxt-card" style="width:100%;text-align:left;color:inherit" data-action="ext-cat" data-cat="${esc(c.id)}"><span class="gxt-row-main"><span class="gxt-name">${esc(c.label)}</span><span class="gxt-count">${externalList(state,{catId:c.id,region:c.region,name:''},'global').length} 个网站</span></span><span class="gxt-arrow">›</span></button>`).join('')}`;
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
    }else if(view.type==='backup'){
      topEl.innerHTML='<div class="gxt-title">备份 / 设置</div><div class="gxt-sub">关注库与记录保存在油猴本地。</div><div class="gxt-bar"><button class="gxt-back" data-action="back-home">← 返回首页</button><div class="gxt-bar-title">备份与恢复</div></div>';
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
    if(view.type==='home'||view.type==='cat')refreshSearch(state);
    if(view.type==='unread'||view.type==='unread-record')startUnreadPreviews();else unreadPreviewToken++;
    renderNav(state,g);renderedViewKey=nextViewKey;if(bodyEl)bodyEl.scrollTop=scrollPositions.get(nextViewKey)||0;
    if(view.type==='unread'&&view.unreadVisit)view.unreadVisit.lastTop=bodyEl.scrollTop;
    rememberHomePanel(root.style.display==='flex'&&view.type==='home');
  }
  function renderNav(state,g){
    const label='扫描';
    const other=!!foreignLease(),scanAction=other&&!scanning?'stop-other-scan':'go-scan-picker';
    navEl.innerHTML=`<button class="${view.type==='home'?'active':''}" data-action="back-home"><span class="gxt-nav-icon">⌂</span>首页</button><button class="${['unread','unread-record'].includes(view.type)?'active':''}" data-action="go-unread"><span class="gxt-nav-icon">◉</span>未读 ${g.unread}</button><button class="primary" data-action="${scanAction}" ${scanning||handoffBusy?'disabled':''}><span class="gxt-nav-icon">▣</span>${scanning?'扫描中…':handoffBusy?'正在停止…':other?'停止其他扫描':label}</button>${scanning?'<button data-action="stop-scan"><span class="gxt-nav-icon">■</span>停止</button>':''}<button class="${view.type==='backup'?'active':''}" data-action="go-backup"><span class="gxt-nav-icon">▤</span>备份</button>`;
  }
  function setProgress(text){
    if(!progressEl)return;
    progressEl.style.display=text?'block':'none';
    progressEl.textContent=text||'';
  }

  class RequestError extends Error {
    constructor(message,url,code){super(message);this.name='RequestError';this.url=url;this.code=code;}
  }
  function cancelled(){return new RequestError('已停止请求','','STOP');}
  // Fetch response body within the timeout; each scan request has an abort handle.
  async function fetchWithTimeout(url,timeout=15000,scanRequest=false){
    const u=new URL(url,location.href);
    if(!['https:','http:'].includes(u.protocol))throw new Error('无效请求地址');
    if(scanRequest&&(stopScan||scanning&&(checkRemoteStop()||!ownsLease()))){if(scanning&&!ownsLease())requestStop(true);throw cancelled();}
    if(u.origin!==location.origin){
      if(typeof GM_xmlhttpRequest!=='function')throw new RequestError('浏览器不支持跨域请求，请打开目标网站后再试',u.href,'CROSS_ORIGIN');
      return await new Promise((resolve,reject)=>{
        let done=false,req,timer,abort;
        const finish=(err,result)=>{
          if(done)return;done=true;clearTimeout(timer);
          if(scanRequest&&activeAbort===abort)activeAbort=null;
          err?reject(err):resolve(result);
        };
        abort=()=>{finish(cancelled());try{req?.abort();}catch{}};
        if(scanRequest)activeAbort=abort;
        timer=setTimeout(()=>{finish(new RequestError('请求超时',u.href,'TIMEOUT'));try{req?.abort();}catch{}},timeout);
        try{
          req=GM_xmlhttpRequest({method:'GET',url:u.href,timeout,
            headers:{Accept:'text/html,application/xhtml+xml'},
            onload:r=>finish(null,{status:r.status,ok:r.status>=200&&r.status<300,text:r.responseText||'',url:r.finalUrl||u.href,headers:r.responseHeaders||''}),
            onerror:()=>finish(new RequestError('跨站请求失败，请检查网络或在目标站点手动打开',u.href,'NETWORK')),
            ontimeout:()=>finish(new RequestError('请求超时',u.href,'TIMEOUT')),
            onabort:()=>finish(cancelled())
          });
        }catch(e){finish(e);}
      });
    }
    const controller=new AbortController();
    const abort=()=>controller.abort();
    if(scanRequest)activeAbort=abort;
    let timedOut=false;
    const timer=setTimeout(()=>{timedOut=true;controller.abort();},timeout);
    try{
      const res=await fetch(u.href,{credentials:'include',headers:{Accept:'text/html,application/xhtml+xml'},signal:controller.signal});
      const content=await res.text();
      return {status:res.status,ok:res.ok,text:content,url:res.url||u.href,headers:res.headers.get('cf-mitigated')||''};
    }catch(e){
      if(timedOut)throw new RequestError('请求超时',u.href,'TIMEOUT');
      if(controller.signal.aborted&&scanRequest&&stopScan)throw cancelled();
      throw e;
    }finally{clearTimeout(timer);if(scanRequest&&activeAbort===abort)activeAbort=null;}
  }
  function manualVerification(err){
    if(err.code!=='VERIFY')return;
    if(confirm('被站点验证拦截。\n请在目标站点手动完成验证，再返回扫描。\n现在打开验证页？'))openUrl(err.url);
  }
  async function fetchHtml(url,scanRequest=false){
    const res=await fetchWithTimeout(url,15000,scanRequest);
    const doc=new DOMParser().parseFromString(res.text,'text/html');
    const title=doc.title||'';
    const blocked=/cf-mitigated:\s*challenge/i.test(res.headers)||res.headers==='challenge'||/Just a moment|Checking your browser|Attention Required|Age Verification|年龄验证|年齢確認/i.test(title)
      ||!!doc.querySelector('#challenge-form,#cf-challenge-running,#challenge-stage,form[action*="/cdn-cgi/challenge"]');
    if(blocked||res.status===401||res.status===403||res.status===429)throw new RequestError('站点需要手动验证、登录或暂时限流',url,'VERIFY');
    if(!res.ok)throw new RequestError('HTTP '+res.status,res.url||url,'HTTP');
    if(!res.text.trim())throw new RequestError('返回空网页',url,'PARSE');
    return {doc,url:res.url||url};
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
  function parseJavdb(doc,base){
    return parseList(doc,'.movie-list .item',node=>{
      const box=node.querySelector('a.box')||node.querySelector('a[href*="/v/"]');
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
      const a=row.querySelector('td:nth-child(2) a[href*="/view/"]')||row.querySelector('a[href*="/view/"]');
      if(!a)return null;
      let u;try{u=new URL(a.getAttribute('href'),base);}catch{return null;}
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
  const MAX_SCAN_PAGES=4;
  const resultId=r=>r.source+':'+r.id;
  function searchPageIdentity(value,source){
    try{
      const u=new URL(value);if(!/^https?:$/.test(u.protocol))return null;
      let path=decodeURIComponent(u.pathname).replace(/\/+$/,'')||'/',page=Number(u.searchParams.get('page')||1);
      if(source==='1337x'){
        const m=path.match(/^(\/sort-search\/.+\/time\/desc)\/(\d+)$/);if(!m)return null;
        path=m[1];page=Number(m[2]);
      }
      if(!Number.isSafeInteger(page)||page<1)return null;
      if(source==='javdb'&&!u.searchParams.has('f'))u.searchParams.set('f','all');
      const params=[...u.searchParams.entries()].filter(([k])=>k!=='page').sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));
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
  function sourceHistory(state,entry,source){
    const k=keyOf(entry),snapshot=state.jpScanSnapshots?.[k+'::'+source];
    const known=(state.keywordItems[k]||[]).filter(id=>state.items[id]?.source===source);
    const ids=Array.isArray(snapshot?.ids)?snapshot.ids:[...known].sort((a,b)=>(Number(state.items[b]?.addedAt)||0)-(Number(state.items[a]?.addedAt)||0));
    const gapIds=Array.isArray(snapshot?.gapIds)?snapshot.gapIds:[];
    return {snapshot,known,ids,target:gapIds.length?gapIds:ids};
  }
  async function fetchScanPages(entry,state,source,initialUrl,parser){
    const history=sourceHistory(state,entry,source),target=new Set(history.target);
    const needed=Math.min(2,target.size),results=new Map();
    let requested=initialUrl,pages=0,headIds=[],overlap=0,joined=false,reason='',unparsedRows=0;
    const first=!hasScanSourceBaseline(state,entry,source);
    while(requested){
      const {doc,url}=await fetchHtml(requested,true);
      if(!sameScanPage(requested,url,source))throw new RequestError('搜索词、排序或页码发生变化，旧库未修改',requested,'SEARCH_REDIRECT');
      const page=parser(doc,url);pages++;unparsedRows+=Number(page.unparsedRows)||0;
      const oldSize=results.size;
      if(pages===1)headIds=[...new Set(page.map(resultId))];
      for(const r of page)if(!results.has(resultId(r)))results.set(resultId(r),r);
      overlap=[...results.keys()].filter(id=>target.has(id)).length;
      // An isolated pinned old result at the top is not sufficient coverage.
      // Require a connection to the previous list near the end of the scanned window.
      const window=[...results.keys()];
      const tail=window.slice(-Math.max(3,Math.ceil(page.length/3)));
      joined=overlap>=needed&&tail.some(id=>target.has(id));
      if(first||!needed||joined)break;
      if(pages>1&&results.size===oldSize){reason='下一页没有新结果，可能重复返回同一页';break;}
      const next=nextScanPage(doc,url,source);
      if(!next){reason='未充分接上历史结果，未识别到下一页';break;}
      if(pages>=MAX_SCAN_PAGES){reason='已达到安全翻页上限，仍未充分接上历史结果';break;}
      setProgress(entry.name+' · 正在核对第 '+(pages+1)+' 页');
      await pauseScan(1700+Math.random()*1100);if(stopScan)throw cancelled();
      requested=next;
    }
    const gap=(!first&&needed>0&&!joined)||unparsedRows>0;
    if(unparsedRows)reason+=(reason?'；':'')+unparsedRows+' 条列表记录未解析成功';
    return {results:[...results.values()],source,coverage:{pages,rows:results.size,headIds,overlap,gap,reason:gap?reason:'',gapIds:gap?[...target].slice(0,120):[]}};
  }
  async function fetch1337(entry,state){return fetchScanPages(entry,state,'1337x',mainSearchUrl(entry),parse1337);}
  async function fetchJavdb(entry,state){return fetchScanPages(entry,state,'javdb',mainSearchUrl(entry),parseJavdb);}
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
    const plain=calendarDay(value);if(plain)return plain;
    // Accept complete English month/day/year dates, never infer a year for a partial date.
    const m=String(value||'').trim().match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?[,]?\s+['’]?(\d{2}|\d{4})(?:\s|$)/i);
    if(!m)return '';
    const month=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(m[1].slice(0,3).toLowerCase())+1;
    return month?calendarDay((m[3].length===2?'20'+m[3]:m[3])+'-'+month+'-'+m[2]):'';
  }
  // Date, identity and the previous actual page are independent evidence.
  // Uncertain discoveries remain visible for review, never silently become NEW.
  function scanFreshGuard(state,entry,results,first,now,sourceHint='',coverage={}){
    const k=keyOf(entry),source=results[0]?.source||sourceHint||(entry.region==='en'?'1337x':!isFc2(entry)?'javdb':'');
    const snapKey=k+'::'+source,{snapshot,ids:previousIds}=sourceHistory(state,entry,source);
    const strict=entry.region==='jp'&&isFc2(entry);
    const info=state.scanInfo[k],priorSameSource=info?.source===source||(!info?.source&&source===(entry.region==='en'?'1337x':'javdb'));
    const lastCheck=Number(snapshot?.at)||(priorSameSource?Number(info?.lastSuccess):0)||0;
    const previousDay=scanDay(lastCheck),today=scanDay(now),oldIds=new Set(previousIds);
    // The verified pages are in sequence; an anchor on page two is equally useful.
    const anchor=results.findIndex(r=>oldIds.has(resultId(r)));
    const common=results.filter(r=>oldIds.has(resultId(r))).map(resultId);
    const positions=new Map(previousIds.map((id,i)=>[id,i]));
    const stableOrder=common.every((id,i)=>i===0||positions.get(common[i-1])<positions.get(id));
    const dates=results.map(r=>monitorDay(r.date)).filter(Boolean);
    const sorted=dates.every((day,i)=>i===0||dates[i-1]>=day);
    const headProof=!!snapshot&&sorted&&stableOrder&&common.length>=Math.min(2,oldIds.size)&&anchor>=0;
    const decide=(r,i)=>{
      const day=monitorDay(r.date),beforeAnchor=headProof&&i<anchor;
      const decision=(kind,reason)=>({kind,reason,day,from:lastCheck});
      if(day>today&&entry.region==='jp'&&source!=='sukebei')return decision('future','尚未到预计发行日期');
      if(first)return decision('baseline','首次静默建立底库');
      if(day>today)return decision('review','日期晚于今天');
      if(!previousDay)return decision('review','缺少上次成功扫描时间');
      if(day&&day<previousDay)return decision(beforeAnchor?'review':'old',beforeAnchor?'日期较旧但出现在历史结果之前':'早于上次扫描日期');
      // The conservative mode never treats a missing date, an incomplete
      // history window or an uncertain list position as a confirmed update.
      if(strict){
        if(!day)return decision('review','发布日期缺失或无法确认');
        if(coverage.gap)return decision('review','本次历史覆盖不足，无法确认是否新增');
        if(!beforeAnchor)return decision('review','缺少可靠的历史位置，无法确认是否新增');
      }
      if(day&&day>previousDay)return decision(sorted?'new':'review',sorted?'日期晚于上次扫描':'页面日期顺序异常');
      if(day&&day===previousDay)return decision(beforeAnchor?'new':'review',beforeAnchor?'同日且位于已知结果之前':'同日但缺少可靠历史位置');
      if(!day&&beforeAnchor&&(source==='1337x'||source==='fc2db'))return decision('new','最新排序页位于已知结果之前');
      return decision('review',day?'日期无法确认':'日期缺失或格式无法确认');
    };
    return {decide,snapKey,source,snapshot,lastCheck,strict};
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
    let fresh=0,held=0,review=0,old=0,future=0,duplicate=0,baseline=0;
    for(let i=0;i<results.length;i++){
      const r=results[i],fullId=resultId(r),existing=state.items[fullId];
      let d=guard.decide(r,i);
      if(d.kind==='new'&&clearlyOldDatedRecord({...r,region:entry.region},now))d={...d,kind:'old',reason:'标题或记录日期超过一年'};
      const possibleReadDuplicate=readFingerprints.has(readMatchFingerprint(r));
      const possibleSourceDuplicate=guard.strict&&otherSourceTitles.has(normalizedMonitorTitle(r));
      const duplicateReason=possibleReadDuplicate?'与本关注项已读记录的标题和日期相同，可能重复':possibleSourceDuplicate?'与本关注项另一来源的已存标题相同，可能重复':'';
      if(!existing&&d.kind==='new'&&duplicateReason)d={...d,kind:'review',reason:duplicateReason};
      const remember=(it,decision)=>{it.monitorReview={kind:decision.kind,reason:decision.reason,releaseDay:decision.day,foundAt:now,from:decision.from};};
      if(!existing){
        const it={...r,fullId,catId:entry.catId,region:entry.region,keyword:entry.name,isNew:d.kind==='new',seen:false,addedAt:now-i,magnet:''};
        if(d.kind==='new'){fresh++;freshIds.push(fullId);}
        else if(d.kind==='review'){review++;held++;remember(it,d);}
        else if(d.kind==='future'){future++;held++;remember(it,d);}
        else if(d.kind==='old'){old++;held++;}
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
        }else if(!it.seen&&!it.isNew&&pending?.kind==='review'&&!pending.releaseDay&&d.kind==='new'&&d.day&&d.day>scanDay(pending.from)&&pending.from){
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
      const headIds=Array.isArray(coverage.headIds)?coverage.headIds:results.map(resultId);
      // Preserve the earlier cutoff and missing anchor across incomplete scans.
      state.jpScanSnapshots[guard.snapKey]={at:coverage.gap&&guard.lastCheck?guard.lastCheck:now,checkedAt:now,ids:headIds.length?headIds:guard.snapshot?.ids||[],gapIds:coverage.gap?coverage.gapIds||[]:[]};
    }
    const reconciled=reconcileUnreadVersions(state);
    const groupedFresh=groupedUnreadRecords(state,freshIds).filter(g=>!priorUnreadKeys.has(g.key)).length;
    return {fresh:groupedFresh,freshRecords:fresh,held:held+reconciled.old+reconciled.covered,review,old:old+reconciled.old,future,duplicate:duplicate+reconciled.covered,baseline};
  }
  function pendingReviewIds(state){
    return listedIds(state).filter(id=>state.items[id]?.monitorReview?.kind==='review'&&!state.items[id].seen&&!state.items[id].isNew)
      .sort((a,b)=>(state.items[b].monitorReview.foundAt||0)-(state.items[a].monitorReview.foundAt||0));
  }
  function monitorReviewHtml(state){
    const ids=pendingReviewIds(state);
    return '<div class="gxt-link-row"><div class="gxt-name">监控待确认</div><div class="gxt-sub">'+ids.length+' 条 · 有疑问的结果不计入 NEW，保留供核对</div><div class="gxt-btn-row"><button class="gxt-btn green" data-action="go-monitor-review">查看待确认</button></div></div>';
  }
  function resolveMonitorReview(id,isNew){
    if(scanning||foreignLease())return toast('请等待扫描完成');
    const state=loadState(),it=state.items[id];if(!it||it.monitorReview?.kind!=='review'||it.seen||it.isNew||!listedIds(state).includes(id))return;
    it.isNew=isNew;it.seen=!isNew;delete it.monitorReview;delete it.monitorBaseline;saveState(state);render();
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
    root.style.display='flex';
    pauseEl.style.display='flex';
    pauseEl.innerHTML=`<div class="gxt-pause-card">
      <div class="gxt-pause-title">扫描已暂停</div>
      <div class="gxt-pause-detail">${esc(e.name)}\n${esc(err.message||String(err))}\n请打开网页确认是否需要验证，完成后返回这里重试本项。</div>
      <div class="gxt-btn-row">
        <button class="gxt-btn blue" data-action="failure-open" data-url="${esc(url)}">打开验证页</button>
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
    const here=scopeHere(),state=loadState();
    let scope=requestedScope||here;
    if(mode==='single'){
      const e=entryByKey(state,key);
      if(!e)return toast('关注项不存在');
      scope=scopeFor(e);
    }
    if(!['en','jp','fc2'].includes(scope)){alert('请先到目标站点再扫描');return;}
    if(mode==='all'&&pendingCount(state.jobs[scope]))mode='resume';
    if(!acquireLease()){refreshLeaseView();toast('扫描锁已被占用，请点击停止其他扫描');return;}
    // Short handover stabilization for actual scanning, including competing clicks.
    // Keep navigation to another site synchronous with the original click.
    if(scope===here){
      await handoffDelay(200);
      if(!ownsLease()){releaseLease();refreshLeaseView();toast('扫描锁已变化，请再试');return;}
    }
    if(checkRemoteStop()){releaseLease();refreshLeaseView();return;}
    let job;
    try{
      job=ensureJob(scope,mode,key);
      if(!job){releaseLease();return;}
    }catch(e){releaseLease();throw e;}
    if(scope!==here){
      // The region selection is the explicit user action that authorizes this
      // one-time navigation and continuation on the supported target site.
      releaseLease();
      const url=makeScanLaunch(scope,job);
      openUrl(url);
      toast('已准备扫描任务，目标页将尝试自动接续');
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
          const fetched=fc2?await fetchFc2Preferred(e,before):e.region==='en'?await fetch1337(e,before):await fetchJavdb(e,before);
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
          j.checkedRows=(j.checkedRows||0)+coverage.rows;j.pages=(j.pages||0)+coverage.pages;
          if(coverage.gap)j.coverageWarnings=[...new Set([...(j.coverageWarnings||[]),entry.name])];
          if(fc2)current.fc2SourceBaselines[fc2SourceKey(k,source)]=true;
          const now=Date.now();
          current.baselineKeys[k]=true;current.updatedAt=now;
          current.scanInfo[k]={status:'ok',lastAttempt:now,lastSuccess:now,error:'',source,...(fc2?{fallbackReason}:{}),coverage:{pages:coverage.pages,rows:coverage.rows,overlap:coverage.overlap,gap:coverage.gap,reason:coverage.reason},diagnostics:merged};
          if(entry.region==='en')current.enUpdatedAt=now;else current.jpUpdatedAt=now;
          current.lastError='';
          j.ok=(j.ok||0)+1;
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
          state.scanHistory.unshift({scope,startedAt:lastJob?.createdAt||0,endedAt:Date.now(),newItems:lastJob?.newItems||0,heldOld:lastJob?.heldOld||0,reviewItems:lastJob?.reviewItems||0,oldItems:lastJob?.oldItems||0,futureItems:lastJob?.futureItems||0,checkedRows:lastJob?.checkedRows||0,pages:lastJob?.pages||0,coverageWarnings:lastJob?.coverageWarnings||[],status:runtimeError?'异常暂停':stopped?'已停止':remaining?'暂停':'扫描完成',fc2Fallback:lastJob?.fc2Fallback||0,ok:lastJob?.ok||0,failed:lastJob?.failed||0,skipped:lastJob?.skipped||0,pending:remaining,failedNames:Array.isArray(lastJob?.failedNames)?lastJob.failedNames:[],pendingFailure:remaining&&state.scanInfo[lastJob.keys[lastJob.cursor]]?.status==='failed'?(entryByKey(state,lastJob.keys[lastJob.cursor])?.name||''): '',error:runtimeError||state.lastError||''});
          state.scanHistory=state.scanHistory.slice(0,30);
          saveState(state);
          if(successfulThisRun>0)safeAutoBackup(state,backupId,backupLabel);
        }
      }catch(err){runtimeError=runtimeError||err.message;}
      finally{releaseLease();}
      flushPendingReads();
      const pending=pendingCount(lastJob);
      const summary=`扫描${runtimeError?'异常暂停':stopped?'已停止':pending?'已暂停':'完成'}：成功 ${lastJob?.ok||0}，失败 ${lastJob?.failed||0}，实际 NEW ${lastJob?.newItems||0}${lastJob?.reviewItems?'，待确认 '+lastJob.reviewItems:''}${lastJob?.oldItems?'，旧片 '+lastJob.oldItems:''}${lastJob?.futureItems?'，尚未发行 '+lastJob.futureItems:''}${lastJob?.coverageWarnings?.length?'\n可能漏报（覆盖不足）：'+lastJob.coverageWarnings.join('、'):''}${lastJob?.skipped?'，跳过 '+lastJob.skipped:''}${lastJob?.fc2Fallback?'，FC2备用 '+lastJob.fc2Fallback:''}${pending?'，未完成 '+pending+'，下次可继续扫描':''}${Array.isArray(lastJob?.failedNames)&&lastJob.failedNames.length?'\n失败项：'+lastJob.failedNames.join('、'):''}${runtimeError?'\n'+runtimeError:''}`;
      try{render();}catch(err){console.warn('[gxt] render',err);}
      if(!stoppedElsewhere){toast(summary);alert(summary);}else if(root&&root.style.display==='flex')toast('扫描已在其他标签页停止，已保存进度保留');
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
    if(it.source==='1337x'&&!isEnSite())return toast('请切到 1337x 标签页再抓磁力');
    if(it.source==='javdb'&&!isJpSite())return toast('请切到 JAVDB 标签页再抓磁力');
    if(it.source==='sukebei'&&!isSukebeiSite()&&!isJpSite()&&!isFc2dbSite())return toast('请切到 JAVDB 或 Sukebei 标签页再抓磁力');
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
      }else throw new Error('未知条目来源');
      const {doc}=await fetchHtml(u.href);
      const links=[...doc.querySelectorAll('a[href^="magnet:"]')];
      const magnet=links.map(a=>validMagnetUri(a.getAttribute('href'))).find(Boolean)||'';
      state=loadState();
      if(!magnet){
        const at=Date.now();
        if(temporaryItem)temporaryItem.magnetMissingAt=at;
        if(state.items[fullId]){
          state.items[fullId].magnetMissingAt=at;
          saveState(state);if(view.type!=='backup')render();
        }
        toast('暂无可读取磁力，可打开详情查看');return '';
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
  function markSeenByKey(key){
    const state=loadState();
    for(const id of state.keywordItems[key]||[]){const it=state.items[id];if(it&&!it.monitorReview){it.seen=true;it.isNew=false;delete it.nativeReadUndo;delete it.nativeReadBatch;delete it.nativeReadGroup;}}
    saveState(state);render();
  }
  function markAllSeen(){
    const state=loadState();
    if(globalStats(state).unread&&!confirm('将所有未读标为已看？'))return;
    for(const id of Object.keys(state.items)){if(!state.items[id].monitorReview){state.items[id].seen=true;state.items[id].isNew=false;delete state.items[id].nativeReadUndo;delete state.items[id].nativeReadBatch;delete state.items[id].nativeReadGroup;}}
    saveState(state);render();toast('已全部标为已看');
  }
  function addWatch(){
    const name=prompt('输入要关注的女优名或系列名：');
    if(!name||!name.trim())return;
    const catNum=prompt('选择分类：\n1 日本女优\n2 日本系列\n3 欧美女优\n4 欧美系列','3');
    const c=CATS[Number(catNum)-1];
    if(!c)return;
    const state=loadState(),clean=name.trim();
    if(state.watchlist.some(e=>e.catId===c.id&&sameWatchName(e.name,clean))){alert('已存在');return;}
    state.watchlist.push({catId:c.id,region:c.region,name:clean});
    saveState(state);toast('已添加关注');render();
  }
  function removeWatch(key){
    if(scanning)return toast('请先停止扫描，再删除关注');
    const state=loadState(),e=entryByKey(state,key);
    if(!e||!confirm(`删除关注：${e.name}？`))return;
    // Preserve historical data; re-adding the same watch can reuse its baseline.
    state.watchlist=state.watchlist.filter(x=>keyOf(x)!==key);
    saveState(state);view={type:'home'};render();
  }
  function editWatch(key){
    if(scanning)return toast('请先停止扫描，再编辑关注');
    requireWritable();
    let state=loadState(),e=entryByKey(state,key);
    if(!e)return;
    const value=prompt('修改关注名称：',e.name);
    if(value===null||!value.trim())return;
    const currentCat=CATS.findIndex(c=>c.id===e.catId)+1;
    const cat=prompt('选择分类：\n1 日本女优\n2 日本系列\n3 欧美女优\n4 欧美系列',String(currentCat));
    if(cat===null)return;
    const c=CATS[Number(cat)-1];
    if(!c){toast('无效分类');return;}
    const updated={catId:c.id,region:c.region,name:value.trim()},next=keyOf(updated);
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
  function editExternal(action,index){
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
      const name=prompt('网站名称：',item?.name||'');
      if(name===null||!name.trim())return;
      const template=prompt('输入搜索网址。使用 {keyword} 代表搜索词，也可填写完整网址。',item?.template||'https://');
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
    pendingReads.clear();persistPendingReads();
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
  function onRootClick(event){
    const el=event.target.closest('[data-action]');
    if(!el||el.disabled)return;
    const action=el.dataset.action;
    try{
      if(action==='failure-open'){openUrl(el.dataset.url);return;}
      if(action==='failure-retry'){finishFailureDecision('retry');return;}
      if(action==='failure-skip'){finishFailureDecision('skip');return;}
      if(action==='failure-stop'){requestStop();return;}
      if(action==='close'){closePanel();return;}
      if(action==='back-home'||action==='nav-home'){watchQuery='';view={type:'home'};render();return;}
      if(action==='open-cat'||action==='back-cat'){if(action==='open-cat')catQuery='';view={type:'cat',catId:el.dataset.cat};render();return;}
      if(action==='clear-search'){
        if(view.type==='home')watchQuery='';else catQuery='';
        const input=root.querySelector('#gxt-watch-search');if(input){input.value='';input.focus();}refreshSearch();return;
      }
      if(action==='repair-jp-new'){repairJapaneseNew();return;}
      if(action==='undo-jp-new'){undoJapaneseNewRepair();return;}
      if(action==='go-scans'){view={type:'scans'};render();return;}
      if(action==='go-scan-picker'){view={type:'scan-picker'};render();return;}
      if(action==='go-monitor-review'){view={type:'monitor-review'};render();return;}
      if(action==='monitor-confirm'||action==='monitor-ignore'){resolveMonitorReview(el.dataset.id,action==='monitor-confirm');return;}
      if(action==='go-ext-settings'){view={type:'ext-settings'};render();return;}
      if(action==='ext-cat'){view={type:'ext-edit',catId:el.dataset.cat};extScope='global';render();return;}
      if(action==='open-scope'){const scope=el.dataset.scope;if(['en','jp','fc2'].includes(scope))openUrl(scopeUrl(scope)+ENTRY_HASH);return;}
      if(action==='open-nav-entry'){const scope=el.dataset.scope;if(['en','jp','fc2'].includes(scope))openUrl(manualNavigationEntry(loadState(),scope));return;}
      if(action==='edit-nav-entry'){changeNavigationEntry(el.dataset.scope);return;}
      if(action==='open-supplemental'){openSupplementalEntry(el.dataset.scope||'en2');return;}
      if(action==='swap-nav-entries'){swapNavigationEntries(el.dataset.scope);return;}
      if(action==='supplemental-result'){recordSupplementalResult(el.dataset.id,el.dataset.result,el.dataset.scope||'en2');return;}
      if(action==='go-unread'){if(view.type==='unread-record'){recordBack();return;}resetUnreadScroll();if(view.type==='unread')renderedViewKey='';view={type:'unread',unreadPage:0};render();return;}
      if(action==='unread-page'){changeUnreadPage(Number(el.dataset.delta));return;}
      if(action==='go-backup'){view={type:'backup'};render();return;}
      if(action==='go-collection'){resetCollectionFilters();view={type:'collection'};render();return;}
      if(action==='go-recent'){view={type:'recent'};render();return;}
      if(action==='recent-clear'){if(confirm('清空最近浏览？不会删除资料。')){const a=loadCollection();a.recent=[];saveCollection(a);render();}return;}
      if(action==='collection-category'){resetCollectionFilters();view={type:'collection-cat',catId:el.dataset.cat};render();return;}
      if(action==='collection-key'){resetCollectionFilters();view={type:'collection-key',key:el.dataset.key,catId:el.dataset.cat};render();return;}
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
      if(action==='reference-row-add'||action==='reference-row-delete'){view.draft=referenceDraftFromUI();if(action==='reference-row-delete')view.draft.splice(Number(el.dataset.index),1);else if(view.draft.length<6)view.draft.push({name:'',url:''});if(!view.draft.length)view.draft.push({name:'',url:''});render();return;}
      if(action==='reference-save'){
        const rows=referenceDraftFromUI().filter(x=>x.name.trim()||x.url.trim()),links=[];
        for(const x of rows){const name=collectionText(x.name,35),url=validReferenceTemplate(x.url);if(!name||!url)return toast('请填写完整的站点名称和有效模板');if(!links.some(l=>l.name.toLowerCase()===name.toLowerCase()||l.url===url))links.push({name,url});}
        const a=loadCollection();a.referenceLinks[view.scope]=links.slice(0,6);saveCollection(a);leaveReferenceSettings();toast('检索设置已保存，列表和详情同步');return;
      }
      if(action==='record-reference'||action==='record-reference-settings'){
        const state=loadState(),a=loadCollection(),x=view.kind==='saved'?a.items[view.id]:state.items[view.id];if(!x)return;
        const c=referenceForRecord(state,a,x);if(action==='record-reference-settings')openReferenceSettings(c.scope,c.keys);else {const link=el.dataset.refUrl?c.links.find(x=>x.url===el.dataset.refUrl):c.links[Number(el.dataset.index)];if(link)openReference(link,c.title);}return;
      }
      if(action==='record-copy-title'){const x=view.kind==='saved'?loadCollection().items[view.id]:loadState().items[view.id];if(x)copyText(x.title,'已复制资料标题');return;}
      if(action==='record-status'){recordStatus(el.dataset.id,el.dataset.status);return;}
      if(action==='collection-sort'){collectionSort=collectionSort==='date'?'recent':'date';if(bodyEl)bodyEl.scrollTop=0;render();return;}
      if(action==='collection-filter'){collectionStatus=el.dataset.status;if(bodyEl)bodyEl.scrollTop=0;render();return;}
      if(action==='collection-batch'){collectionBatch=!collectionBatch;collectionSelected.clear();render();return;}
      if(action==='collection-select'){const id=el.dataset.id;if(collectionSelected.has(id))collectionSelected.delete(id);else collectionSelected.add(id);render();return;}
      if(action==='collection-select-all'){const state=loadState();for(const x of collectionFiltered(state,loadCollection(),view.key||'',view.catId||''))collectionSelected.add(x.id);render();return;}
      if(action==='collection-batch-link'){if(!collectionSelected.size)return toast('请先选择收藏');view={type:'collection-link',parent:view};render();return;}
      if(action==='collection-link-save'){const state=loadState(),a=loadCollection(),keys=[...root.querySelectorAll('[name="gxt-bulk-key"]:checked')].map(x=>x.value).filter(k=>entryByKey(state,k));if(!keys.length)return toast('请选择关联分类');if([...collectionSelected].some(id=>has(a.items,id)&&new Set([...a.items[id].keys,...keys]).size>200))return toast('每条资料最多关联 200 项');for(const id of collectionSelected)if(has(a.items,id)){a.items[id].keys=[...new Set([...a.items[id].keys,...keys])];a.items[id].updatedAt=Date.now();}saveCollection(a);collectionSelected.clear();collectionBatch=false;recordBack();return;}
      if(action==='collection-batch-delete'||action==='collection-batch-status'){collectionBulk(action);return;}
      if(action==='collection-tab'){setCollectionTab(view.key,el.dataset.tab);return;}
      if(action==='collection-from-scan'){saveScannedCollection(el.dataset.key,el.dataset.id);return;}
      if(action==='collection-edit'){if(scanning||collectionBusy)return toast('请等待当前操作结束');view={type:'collection-edit',key:el.dataset.key||'',id:el.dataset.id||'',parent:view};render();return;}
      if(action==='collection-cancel'){if(view.native){view={type:'collection'};closePanel();refreshNativeToolbar();refreshNativeRows();return;}view=view.parent||(view.key?{type:'detail',key:view.key}:{type:'collection'});render();return;}
      if(action==='collection-save'){void submitCollectionForm();return;}
      if(action==='collection-delete'){deleteCollection(el.dataset.id,el.dataset.key);return;}
      if(action==='go-search'){
        const state=loadState(),entry=entryByKey(state,el.dataset.key);
        if(entry){recordWatchClick(el.dataset.key);openUrl(watchNavigationUrl(state,entry));if(view.type==='cat'||view.type==='home')refreshSearch();}
        return;
      }
      if(action==='open-detail'){
        if(view.type==='cat'||view.type==='home')recordWatchClick(el.dataset.key);
        if(view.type==='home')catQuery='';
        view={type:'detail',key:el.dataset.key};onlyNew=false;showExt=true;render();return;
      }
      if(action==='open-url'){try{rememberNativeReturn(el.dataset.url);}catch(err){console.warn('[gxt] return position',err);}openUrl(el.dataset.url);return;}
      if(action==='toggle-ext'){showExt=!showExt;render();return;}
      if(action==='toggle-new'){setCollectionTab(view.key,onlyNew?'all':'new');return;}
      if(action==='mark-seen'){markSeenByKey(el.dataset.key);return;}
      if(action==='mark-all-seen'){markAllSeen();return;}
      if(action==='unread-search'){if(el.dataset.url)openUrl(el.dataset.url);return;}
      if(action==='unread-115'){
        const link=validMagnetUri(loadState().items[el.dataset.id]?.magnet);
        if(link)reportBrowser115Handoff(tryBrowser115Handoff(link,el,event.isTrusted===true));
        return;
      }
      if(action==='seen-item'){
        const state=loadState(),it=state.items[el.dataset.id];
        if(it&&!it.monitorReview){const desired=el.dataset.seen!=='1';
          const visit=view.type==='unread'?view.unreadVisit:view.parent?.type==='unread'?view.parent.unreadVisit:null;
          if(visit)visit.passed.add(el.dataset.id);
          const result=nativeRead(el.dataset.id,desired);render();reportReadResult(result,desired);}else if(it?.monitorReview)toast('待确认记录请先确认');return;
      }
      if(action==='copy'){copyText(el.dataset.text,'已复制磁力链接');return;}
      if(action==='get-magnet'){fetchMagnetById(el.dataset.id);return;}
      if(action==='retry-magnet'){
        if(scanning||foreignLease())return toast('请等待当前扫描完成');
        el.disabled=true;
        fetchMagnetById(el.dataset.id,null,'prepare',true).finally(()=>{el.disabled=false;});
        return;
      }
      if(action==='prepare-115'){
        if(scanning||foreignLease())return toast('请等待当前扫描完成');
        const id=el.dataset.id,trusted=event.isTrusted===true;
        el.disabled=true;
        fetchMagnetById(id,null,'prepare').then(link=>{
          if(!link)return;
          const anchor=root&&[...root.querySelectorAll('a[data-gxt-115-id]')].find(a=>a.getAttribute('data-gxt-115-id')===id);
          reportBrowser115Handoff(tryBrowser115Handoff(link,anchor,trusted));
        }).finally(()=>{el.disabled=false;});
        return;
      }
      if(action==='remove-watch'){removeWatch(el.dataset.key);return;}
      if(action==='edit-watch'){editWatch(el.dataset.key);return;}
      if(action==='ext-edit'){view={type:'ext-edit',key:el.dataset.key};extScope='entry';render();return;}
      if(action==='ext-scope'){extScope=view.catId||el.dataset.scope==='global'?'global':'entry';render();return;}
      if(['ext-add','ext-change','ext-delete','ext-up','ext-down','ext-reset'].includes(action)){editExternal(action,Number(el.dataset.index));return;}
      if(action==='add-watch'){addWatch();return;}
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
  const PREVIEW_MAX_ROWS=30, PREVIEW_MAX_IMAGES=1, PREVIEW_DELAY=1450, PREVIEW_BATCH_SIZE=NATIVE_BATCH_SIZE;
  const PREVIEW_CONTROLLER_VERSION='1.8.42';
  const PREVIEW_CACHE_SCHEMA=2;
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
  function previewCacheKey(scope){return scope==='en'?PREVIEW_CACHE_KEY:STORE_KEY+'_'+scope+'_preview_urls_'+(scope==='sukebei'?'v7':'v1');}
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
  function jpPreviewCandidates(doc,base,scope){
    const section=jpPreviewSection(doc);
    if(!section)return [];
    const entries=previewMediaEntries(doc,base,section);
    const chosen=choosePreview(entries,'',previewRules(scope).rules);
    // Never turn a cover or an arbitrary first screenshot into a full preview.
    // Use only an explicitly identified or locally calibrated image.
    if(!chosen||chosen.wrapper||!chosen.src)return [];
    return [{src:chosen.src,thumb:chosen.thumb,link:chosen.link}];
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
  // Only display data for the same record and current configuration. A redirect
  // to a different record, or a row reused by the page, is not a match.
  function samePreviewPage(expected,actual){
    try{
      const a=new URL(expected),b=new URL(actual);
      const path=u=>u.pathname.replace(/\/+$/,'')||'/';
      return a.origin===b.origin&&path(a)===path(b)&&(!a.search||a.search===b.search);
    }catch{return false;}
  }
  function previewItemCurrent(item){
    return !!(item?.row?.isConnected&&item.title&&item.row.contains(item.title)&&
      item.title.getAttribute('href')===item.sourceHref&&(!item.cell||item.row.contains(item.cell)));
  }
  function previewCacheRead(key,scope='en'){
    try{
      const x=GM_getValue(previewCacheKey(scope),{})?.[key];
      if(!isRecord(x)||x.schema!==PREVIEW_CACHE_SCHEMA||!Array.isArray(x.images)||!Number.isFinite(x.expiresAt)||x.expiresAt<=Date.now()||Number(x.revision)!==previewRules(scope).revision)return null;
      return x.images.filter(v=>isRecord(v)&&previewSafeUrl(v.src,location.href)).slice(0,PREVIEW_MAX_IMAGES);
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
    const a=row.querySelector('td.name a[href*="/torrent/"]')||row.querySelector('a[href*="/torrent/"]');
    if(!a)return null;
    try{
      const u=new URL(a.getAttribute('href'),location.href);
      if(!/(^|\.)(?:x?1337x)\.(?:to|st|ws|eu|se|cc|pro)$/i.test(u.hostname)||!['http:','https:'].includes(u.protocol))return null;
      const id=u.pathname.match(/^\/torrent\/(\d+)(?:\/|$)/)?.[1];
      if(!id)return null;
      // Requests remain on the actual mirror the search result is displayed on.
      const url=new URL(u.pathname,location.origin).href;
      return {row,id,url,key:location.hostname+':'+id,uploader:previewUploader(row,location.href),title:a,sourceHref:a.getAttribute('href'),cell:row.querySelector('td.name')||a.closest('td')};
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
  function titleMatchers(watchlist){
    const escapeRe=v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const patterns=[];
    for(const e of watchlist||[]){
      if(!e||typeof e.name!=='string'||!/(?:actress|series)$/.test(e.catId||''))continue;
      const region=e.region||categoryOf(e.catId)?.region;
      const names=new Set([e.name.trim(),getSearchKeyword(e.name.trim(),region)]);
      for(const name of names){
        if(!name)continue;
        const pattern=name.split(/[\s._·・-]+/).filter(Boolean).map(escapeRe).join('[\\s._·・-]*');
        if(!pattern)continue;
        try{patterns.push({kind:e.catId.endsWith('actress')?'person':'series',re:new RegExp(pattern,'giu'),nameLength:name.length,region});}catch{}
      }
    }
    return patterns.sort((a,b)=>b.nameLength-a.nameLength);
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
          const tail=text.slice(dateHit.end);
          const separators=tail.match(/^[\s._/\-]+/)?.[0]||'';
          const start=dateHit.end+separators.length;
          // Do not overwrite an already recognized performer or a known
          // series. Accept a conventional pair of alphabetic name tokens only.
          const existing=hits.find(h=>h.kind==='person'&&h.start>=start&&h.start<=start+42);
          if(separators&&!existing){
            const m=text.slice(start).match(/^([\p{Lu}][\p{L}'’]{1,24})[\s._-]+([\p{Lu}][\p{L}'’]{1,24})(?=$|[\s._/\-&,])/u);
            if(m){
              const stop=new Set(['the','a','an','and','with','without','for','from','to','in','on','at','by','of','my','your','his','her','our','their','this','that','new','best','episode','season','part','chapter','official','full','video','clip','trailer','preview','scene','sample','exclusive','special','uncensored']);
              const valid=t=>!stop.has(t.toLowerCase())&&!/^(?:HD|WEB|UHD|XXX|MP4|HEVC|AVC|HDR|DV|P2P|XC)$/i.test(t);
              if(valid(m[1])&&valid(m[2]))add(start,start+m[0].length,'person',true);
            }
          }
        }
      }
    }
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
        }else if(child.nodeType===1&&!/^(?:SVG|I|IMG|BUTTON|SCRIPT|STYLE)$/i.test(child.tagName)&&!String(child.className||'').includes('gxt-title-'))collect(child);
      }
    };
    collect(anchor);
    const ranges=[];let pos=0;
    for(const part of titleSegments(all,patterns,region)){
      ranges.push({start:pos,end:pos+part.text.length,kind:part.kind,inferred:!!part.inferred});pos+=part.text.length;
    }
    const colors={person:['#7042b6','#f4ecff'],series:['#08734b','#e6f6ee'],date:['#a5520a','#fff1df']};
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
        fragment.appendChild(span);
      }
      n.node.replaceWith(fragment);
    }
  }
  function ensure115Control(item,native=null){
    if(!item.cell||!item.row.isConnected)return;
    const nativeLink=native?['href','data-magnet','data-clipboard-text'].map(k=>validMagnetUri(native.getAttribute(k))).find(Boolean):'';
    const uri=validMagnetUri(item.magnet)||nativeLink||'';
    const old=item.cell.querySelector('[data-gxt-115-slot]');
    if(!uri&&missingMagnetAt(item)){if(old)old.remove();return null;}
    if(old&&old._gxtLink===uri)return uri?old.querySelector('a[href]'):null;
    if(old)old.remove();
    const slot=document.createElement('div');slot.className='gxt-115-slot';
    slot.setAttribute('data-gxt-115-slot','1');slot._gxtLink=uri;
    const control=document.createElement(uri?'a':'button');control.className='gxt-magnet-button gxt-115-control';
    control.title=BROWSER_115_HINT;
    if(uri){
      control.setAttribute('href',uri);
      control.textContent=BROWSER_115_LABEL;
      // A real user click on the native link is required. The browser's
      // associated application decides whether to open or create a task.
      control.addEventListener('click',event=>event.stopPropagation());
    }else{
      control.type='button';control.textContent='115云下载';
      control.addEventListener('click',async event=>{
        const trusted=event?.isTrusted===true;
        if(control.disabled)return;
        if(scanning||foreignLease())return toast('请等待当前扫描完成');
        control.disabled=true;control.textContent='准备中…';
        try{
          const temp={source:'1337x',url:item.url,magnet:'',magnetMissingAt:item.magnetMissingAt};
          const link=await fetchMagnetById('1337x:'+item.id,temp,'prepare');
          if(link){item.magnet=link;delete item.magnetMissingAt;const anchor=ensure115Control(item);reportBrowser115Handoff(tryBrowser115Handoff(link,anchor,trusted));}
          else if(temp.magnetMissingAt){item.magnetMissingAt=temp.magnetMissingAt;existingMagnetControl(item);}
        }finally{control.disabled=false;control.textContent='115云下载';}
      });
    }
    slot.appendChild(control);
    const gallery=item.cell.querySelector('[data-gxt-inline-preview]');
    if(gallery)item.cell.insertBefore(slot,gallery);else item.cell.appendChild(slot);moveRowToolsLast(item.cell);
    return uri?control:null;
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
    // If already visible within the title cell, keep the original control.
    if(native){
      native.classList.add('gxt-original-magnet');
      const visible=typeof native.getClientRects==='function'&&native.getClientRects().length>0;
      if(item.cell.contains(native)&&visible){if(old)old.remove();return;}
    }
    // Otherwise, mirror only the EXISTING button. Do not fetch or invent
    // links, and keep any native third-party handlers unchanged.
    const missing=!native&&!validMagnetUri(item.magnet)&&!!missingMagnetAt(item);
    if(old&&old._gxtOriginal===(native||null)&&old._gxtMissing===missing)return;
    if(old)old.remove();
    const wrapper=document.createElement('div');wrapper.className='gxt-magnet-slot';
    wrapper.setAttribute('data-gxt-existing-magnet','1');wrapper._gxtOriginal=native||null;wrapper._gxtMissing=missing;
    if(missing){const note=document.createElement('span');note.className='gxt-native-preview-note';note.textContent='暂无可读取磁力';wrapper.appendChild(note);}
    const button=document.createElement('button');button.className='gxt-magnet-button';button.textContent=missing?'重新检查磁力':native?'磁力链接':'复制磁力';
    button.type='button';button.addEventListener('click',async()=>{
      if(native?.isConnected){native.click();return;}
      if(button.disabled)return;
      if(scanning||foreignLease()){toast('请等待当前扫描完成');return;}
      button.disabled=true;button.textContent='处理中…';
      try{
        // This is the same manual action already used in the local library.
        // It reads the original detail on demand; absent links and verification
        // are handled by that existing action, without background collection.
        const temp={source:'1337x',url:item.url,magnet:item.magnet||'',magnetMissingAt:item.magnetMissingAt};
        const link=await fetchMagnetById('1337x:'+item.id,temp,missing?'prepare':'copy',missing);
        if(link){item.magnet=link;delete item.magnetMissingAt;existingMagnetControl(item);}
        else if(temp.magnetMissingAt){item.magnetMissingAt=temp.magnetMissingAt;existingMagnetControl(item);}
      }finally{button.disabled=false;button.textContent=missing?'重新检查磁力':'复制磁力';}
    });
    wrapper.appendChild(button);
    // Keep copy-title beside magnet and 115 without changing either download handler.
    const copyTitle=document.createElement('button');copyTitle.type='button';copyTitle.className='gxt-magnet-button gxt-copy-title-inline';copyTitle.textContent='复制标题';
    copyTitle.addEventListener('click',()=>copyText(String(item.title?.textContent||'').trim(),'已复制标题'));
    wrapper.appendChild(copyTitle);
    const gallery=item.cell.querySelector('[data-gxt-inline-preview]');
    if(gallery)item.cell.insertBefore(wrapper,gallery);else item.cell.appendChild(wrapper);moveRowToolsLast(item.cell);
  }
  function decorateResult(item,patterns){
    decorateTitle(item.title,patterns,'en');
    const date=item.row.querySelector('td.coll-date,td.date');
    if(date)date.classList.add('gxt-title-date');
    existingMagnetControl(item);
    ensureInlineWatchButton(item);
  }
  function ensureInlineWatchButton(item){
    if(!item?.cell||!item.title?.isConnected||item.cell.querySelector('[data-gxt-watch-quick]'))return;
    const raw=String(item.title.textContent||'').trim();
    const state=loadState();
    const segments=titleSegments(raw,titleMatchers(state.watchlist),'en');
    const found=kind=>[...new Set(segments.filter(p=>p.kind===kind).map(p=>p.text.trim()).filter(Boolean))];
    const series=found('series'),people=found('person');
    const prefix=raw.match(/^(.+?)\s+\d{2}[ ._-]\d{2}[ ._-]\d{2}(?:\s|$)/)?.[1]?.trim()||'';
    if(!series.length&&prefix&&prefix.length<=65)series.push(prefix);
    const addButton=(label,kind,candidates,catId)=>{
      const button=document.createElement('button');button.type='button';button.className='gxt-watch-quick';
      button.textContent=label;button.setAttribute('data-gxt-watch-quick',kind);
      button.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        const value=prompt(label+'：每行一个名称，可修改、删除或补充。识别结果仅供参考。',candidates.join('\n'));
        if(value===null)return;
        const names=[...new Set(value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];
        if(!names.length)return toast('没有填写名称，未保存');
        if(names.some(x=>x.length>180))return toast('名称过长，请修改后重试');
        try{
          requireWritable();const current=loadState();let added=0,skipped=0;
          for(const name of names){
            if(current.watchlist.some(x=>x.catId===catId&&sameWatchName(x.name,name))){skipped++;continue;}
            current.watchlist.push({catId,region:'en',name});added++;
          }
          if(added)saveState(current);
          toast('已新增 '+added+' 项'+(skipped?'，跳过重复 '+skipped+' 项':''));
        }catch(err){toast('添加失败：'+(err.message||String(err)));}
      });
      item.title.insertAdjacentElement('afterend',button);
    };
    // Insert in reverse order because each button goes immediately after the title.
    addButton('人名关注','person',people,'en_actress');
    addButton('系列关注','series',series,'en_series');
  }
  // Image decoding success only proves that a URL returned an image, not
  // that its contents match the record. Do not leave late requests running.
  function loadDisplayedImage(img,url,fallback='',signal=null){
    return new Promise(resolve=>{
      if(signal?.aborted){resolve({ok:false,fallback:false,cancelled:true});return;}
      let finished=false,usingFallback=false;
      const finish=(ok,cancelled=false)=>{
        if(finished)return;finished=true;clearTimeout(timer);
        img.removeEventListener('load',onLoad);img.removeEventListener('error',onError);signal?.removeEventListener('abort',onAbort);
        if(!ok)img.removeAttribute('src');
        resolve({ok,fallback:usingFallback,cancelled});
      };
      const onAbort=()=>finish(false,true);
      const onLoad=()=>finish(img.naturalWidth>1&&img.naturalHeight>1);
      const onError=()=>{
        if(!usingFallback&&fallback&&fallback!==url){usingFallback=true;img.src=fallback;return;}
        finish(false);
      };
      const timer=setTimeout(()=>finish(false),12000);
      img.addEventListener('load',onLoad);img.addEventListener('error',onError);signal?.addEventListener('abort',onAbort,{once:true});img.src=url;
    });
  }
  async function drawPreview(item,images,revision=previewRules(item.scope||'en').revision,signal=null){
    if(!previewItemCurrent(item)||!item.cell)return 'skipped';
    if(!images.length){
      if(item.scope==='sukebei'){
        setJpPreviewNote(item,'未获得可用图片 · 保留原列表');
      }
      return 'unmatched';
    }
    const cell=item.cell,existing=cell.querySelector('[data-gxt-inline-preview]');
    if(existing){
      if(existing.getAttribute('data-gxt-inline-preview')===item.id){
        if(existing.dataset.gxtLoadState==='loaded')return 'shown';
        if(existing.dataset.gxtLoadState==='fallback')return 'fallback';
        if(existing.dataset.gxtLoadState==='failed')return 'failed';
      }
      existing.remove();
    }
    const picked=images.map(data=>({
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
    button.addEventListener('click',()=>openUrl(link||url));
    const img=document.createElement('img');img.alt='预览图';img.decoding='async';img.referrerPolicy='no-referrer';
    button.appendChild(img);gallery.appendChild(button);cell.appendChild(gallery);moveRowToolsLast(cell);
    let imageFallback=item.scope==='sukebei'?'':thumb;
    if(item.scope==='sukebei'){try{const u=new URL(url);imageFallback='https://i0.wp.com/'+u.host+u.pathname+'?ssl=1';}catch{imageFallback='';}}
    const loaded=await loadDisplayedImage(img,url,imageFallback,signal);
    if(loaded.cancelled||signal?.aborted){gallery.remove();img.removeAttribute('src');return 'cancelled';}
    if(!previewItemCurrent(item)||!item.cell.contains(gallery)||revision!==previewRules(item.scope||'en').revision){gallery.remove();img.removeAttribute('src');return 'skipped';}
    if(!loaded.ok||!gallery.isConnected){
      gallery.dataset.gxtLoadState='failed';button.remove();img.removeAttribute('src');label.textContent='图片未能加载 · 可打开原详情';
      return 'failed';
    }
    gallery.dataset.gxtLoadState=loaded.fallback?'fallback':'loaded';label.textContent=loaded.fallback?'仅加载了备用缩略图 · 内容未核实':item.scope==='sukebei'?'全片预览 · 点击查看原图':'图片已加载 · 点击查看原图';
    dedupePreviewRows(item.row.parentElement);return loaded.fallback?'fallback':'shown';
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
  async function waitForPreviewReady(s){
    // Existing queue only: avoid requests or drawing for off-batch rows.
    if(!s.stopped&&!s.paused&&batchRowHidden(s.items[s.index]?.row)){s.paused=true;s.reason='等待当前显示批次';previewStatus(s);return false;}
    while(!s.stopped&&!s.paused&&(document.hidden||scanning||foreignLease())){
      previewStatus(s,document.hidden?'等待切回本页':'等待监控扫描完成');
      await new Promise(r=>setTimeout(r,1600));
    }
    if(!s.stopped&&!s.paused&&batchRowHidden(s.items[s.index]?.row)){s.paused=true;s.reason='等待当前显示批次';previewStatus(s);return false;}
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
        if(batchRowHidden(s.items[s.index]?.row)){
          const next=s.items.findIndex((item,i)=>i>=s.index&&!batchRowHidden(item.row));
          if(next<0){s.paused=true;s.reason='等待当前显示批次';break;}
          const [item]=s.items.splice(next,1);s.items.splice(s.index,0,item);
        }
        // A user-requested main scan has priority; don't issue competing requests.
        if(!await waitForPreviewReady(s)||s.stopped||s.paused)break;
        const item=s.items[s.index];
        if(!previewItemCurrent(item)){s.skippedRows=(s.skippedRows||0)+1;s.index++;continue;}
        let usedNetwork=false;
        try{
          const scope=item.scope||'en';
          const revision=previewRules(scope).revision;
          let images=previewCacheRead(item.key,scope);
          if(images===null){
            usedNetwork=true;previewStatus(s,'读取详情页…');
            const {doc,url}=await fetchHtml(item.url);
            if(!await waitForPreviewReady(s)||s.stopped||s.paused)break;
            if(!samePreviewPage(item.url,url))throw new RequestError('详情页地址与当前项目不匹配',item.url,'PREVIEW_MISMATCH');
            images=scope==='en'?await resolvePreviewImages(previewCandidates(doc,url,item.uploader)):scope==='sukebei'?await sukebeiPreviewCandidates(doc):jpPreviewCandidates(doc,url,scope);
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
            previewStatus(s);break;
          }
          // Unsupported description and transient failures do not modify the
          // monitoring data or generate a fake preview.
          s.failures++;
          if(s.failures>=2){
            s.paused=true;s.reason='连续读取失败，检查网络后再继续';s.verifyUrl=err.url||item.url;
            previewStatus(s);break;
          }
          s.networkErrors=(s.networkErrors||0)+1;s.index++;
        }
        previewStatus(s,'继续加载');
        if(usedNetwork&&!s.paused&&!s.stopped&&s.index<batchEnd)await new Promise(r=>setTimeout(r,PREVIEW_DELAY));
      }
      if(!s.paused&&!s.stopped&&s.index>=batchEnd&&s.index<s.items.length){s.paused=true;s.reason='本批完成，点击继续下一批';}
    }finally{s.running=false;previewStatus(s);if(s===previewSession&&s.paused&&s.reason==='等待当前显示批次'&&batchPreviewVisible(s))setTimeout(resumeVisibleBatch,0);}
  }
  function isSukebeiListPage(){
    return isSukebeiSite()&&!/^\/view\//i.test(location.pathname)&&!!document.querySelector('table.torrent-list');
  }
  function sukebeiPreviewDetail(row){
    const a=row.querySelector('td:nth-child(2) a[href*="/view/"]')||row.querySelector('a[href*="/view/"]');
    if(!a)return null;
    try{
      const u=new URL(a.getAttribute('href'),location.href);
      if(u.hostname.toLowerCase()!=='sukebei.nyaa.si'||!['http:','https:'].includes(u.protocol))return null;
      const id=u.pathname.match(/^\/view\/(\d+)\/?$/)?.[1];
      const cell=a.closest('td');
      if(!id||!cell)return null;
      return {row,id,url:new URL('/view/'+id,location.origin).href,key:location.hostname+':'+id,uploader:'',title:a,sourceHref:a.getAttribute('href'),cell,scope:'sukebei'};
    }catch{return null;}
  }
  function sukebeiImageCandidates(text){
    const found=[],seen=new Set();
    const add=(url,alt)=>{
      const src=previewSafeUrl(String(url||'').replace(/[),.;]+$/,''),location.href);
      let host='';
      try{host=new URL(src).hostname;}catch{host='';}
      const twist=/(?:^|\.)imagetwist\.com$/i.test(host);
      if(!src||seen.has(src)||!(directImageUrl(src)||twist))return;
      seen.add(src);found.push({src,alt:String(alt||'')});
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
    if(/_s\.(?:jpe?g|png|webp|gif|avif)$/.test(name))return 80;
    if(/_preview\.(?:jpe?g|png|webp|gif|avif)$/.test(name)||/(?:^|\.)imagetwist\.com$/i.test((()=>{try{return new URL(item.src).hostname;}catch{return '';}})()))return 78;
    if(/contact|screenshot|timeline|全片/.test(name))return 70;
    if(/_(?:thumb|thumbnail|small|sample)\.(?:jpe?g|png|webp|gif|avif)$/.test(name))return 10;
    return 30;
  }
  async function sukebeiDirectImage(pageUrl){
    let src=previewSafeUrl(pageUrl,location.href);
    for(let hop=0;hop<5&&src;hop++){
      let path='';
      try{path=new URL(src).pathname;}catch{return '';}
      if(/\/uploads\/users\//i.test(path))return src;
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
      const twist=[...text.matchAll(/https?:\/\/img\d*\.imagetwist\.com\/i\/\d+\/[^"'\\\s<>]+?\.(?:jpe?g|png|webp)/gi)].map(m=>m[0]);
      const found=[...pics,...raw,...tags,...loose,...twist].map(u=>previewSafeUrl(u,res.url||src)).filter(Boolean);
      const clean=u=>{try{const x=new URL(u);const hit=x.pathname.match(/\/i\/\d+\/[^/]+\.(?:jpe?g|png|webp)/i);if(!hit||/\/th\//i.test(x.pathname))return '';return x.origin+hit[0];}catch{return '';}};
      const storage=found.find(u=>{try{const p=new URL(u).pathname;return /\/uploads\/users\//i.test(p)&&directImageUrl(u)&&!/avatar|favicon|logo|flags?\//i.test(p);}catch{return false;}});
      if(storage)return storage;
      const sheet=found.map(clean).find(Boolean);
      if(sheet)return sheet;
      const full=found.find(u=>/\/i\/\d+\//i.test(u)&&!/\/th\//i.test(u)&&directImageUrl(u));
      if(full)return clean(full)||full;
      if(/content-type:\s*image\//i.test(headers))return src;
      return '';
    }
    return '';
  }
  async function sukebeiPreviewCandidates(doc){
    const el=doc.querySelector('#torrent-description');
    if(!el)return [];
    const base=doc.baseURI||location.href;
    const fromImg=[...el.querySelectorAll('img')].map(img=>({
      src:previewSafeUrl(img.getAttribute('data-src')||img.getAttribute('src')||'',base),
      alt:img.getAttribute('alt')||''
    })).filter(x=>x.src&&directImageUrl(x.src));
    // Fetched detail HTML is raw Markdown, not 1337-style <img> tags. The live page
    // renders those URLs later, so read the source text when no image nodes exist.
    const ranked=(fromImg.length?fromImg:sukebeiImageCandidates(el.textContent||''))
      .map(x=>({...x,score:sukebeiPreviewScore(x)})).filter(x=>x.score>0)
      .sort((a,b)=>b.score-a.score);
    const sheets=ranked.filter(x=>x.score>=70);
    const list=sheets.length?sheets.slice(0,2):ranked.slice(0,1);
    const out=[];
    for(const item of list){
      const direct=previewSafeUrl(await sukebeiDirectImage(item.src),location.href);
      if(direct&&directImageUrl(direct)&&!out.some(x=>x.src===direct))out.push({src:direct,link:item.src});
    }
    return out;
  }
  function init1337Previews(){
    if(!is1337SearchPage()||previewSession)return;
    const table=document.querySelector('table.table-list');
    if(!table||table.getAttribute('data-gxt-preview-controller'))return;
    const seen=new Set(),items=[];
    for(const row of table.querySelectorAll('tbody tr')){
      const item=previewDetail(row);
      if(!item||seen.has(item.id))continue;
      seen.add(item.id);items.push(item);if(items.length>=PREVIEW_MAX_ROWS)break;
    }
    if(!items.length)return;
    // This DOM-level lock is shared by isolated copies of the userscript.
    table.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);
    const local=loadState(),patterns=titleMatchers(local.watchlist);
    for(const item of items){const cached=local.items['1337x:'+item.id];item.magnet=validMagnetUri(cached?.magnet);item.magnetMissingAt=missingMagnetAt(cached);decorateResult(item,patterns);}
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
        pending=true;setTimeout(()=>{pending=false;for(const item of items)if(item.row.isConnected)existingMagnetControl(item);},100);
      });
      observer.observe(table,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-magnet','data-clipboard-text']});
    }
    const style=document.createElement('style');
    style.textContent=`
      .gxt-preview-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#eef8f1;border:1px solid #c4e3d0;color:#096740;border-radius:10px;padding:9px;margin:8px 0;font:13px/1.4 system-ui,sans-serif}
      .gxt-preview-toolbar button{flex:0 0 auto;background:white;border:1px solid #8bc8a2;color:#086a42;border-radius:8px;padding:5px 10px;font:600 13px system-ui,sans-serif}
      .gxt-preview-toolbar [hidden]{display:none!important}
      /* The preview contributes no intrinsic width to the native table.
         Keep links and every original result column at their existing widths. */
      tr.gxt-preview-row>td{padding:4px!important;background:#f2f8f3!important;min-width:0!important;max-width:0!important;overflow:hidden!important;box-sizing:border-box}
      tr.gxt-preview-row{max-width:100%}
      .gxt-preview-gallery{display:flex;clear:both;flex-direction:column;align-items:center;gap:4px;contain:inline-size;box-sizing:border-box;width:100%;min-width:0!important;max-width:min(100%,calc(100vw - 12px),1200px);margin:8px auto 4px;overflow:hidden;border-radius:8px;padding:0}
      .gxt-preview-gallery .gxt-preview-label{font:12px/1.4 system-ui,sans-serif;color:#4e6856;text-align:center}
      .gxt-preview-gallery a,.gxt-preview-gallery .gxt-preview-open{display:block;box-sizing:border-box;width:100%;min-width:0!important;max-width:100%;text-align:center;background:transparent!important;border:0!important;padding:0!important;margin:0!important}
      .gxt-preview-gallery img{display:block!important;box-sizing:border-box!important;width:auto!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important;margin-inline:auto!important;border-radius:6px;image-rendering:auto!important}
      .gxt-readable-title{font-size:18px!important;font-weight:700!important;line-height:1.4!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:normal!important;max-width:100%!important}
      .gxt-title-person{color:#7042b6!important;background:#f4ecff;border-radius:3px}
      .gxt-title-series{color:#08734b!important;background:#e6f6ee;border-radius:3px}
      .gxt-title-date{color:#a5520a!important;background:#fff1df;border-radius:3px}
      .gxt-magnet-slot,.gxt-115-slot{display:inline-flex!important;clear:none!important;vertical-align:middle;flex-wrap:wrap;align-items:center;gap:6px;margin:7px 6px 7px 0}
      .gxt-115-slot .gxt-115-control{background:#edf3ff!important;border-color:#aac4ef!important;color:#205caa!important}
      .gxt-watch-quick{display:inline-flex!important;vertical-align:middle;align-items:center;margin:4px 6px!important;padding:5px 9px!important;border:1px solid #a4dabc!important;border-radius:8px;background:#e6f6ee!important;color:#08734b!important;font:600 13px system-ui!important}
      .gxt-magnet-slot,.gxt-115-slot{margin-top:5px!important;margin-bottom:5px!important}
      .gxt-magnet-button,.gxt-original-magnet{visibility:visible!important;opacity:1!important;display:inline-flex!important;align-items:center;max-width:100%;white-space:normal!important;position:static!important}
      .gxt-magnet-button{background:#e6f6ee!important;color:#08734b!important;border:1px solid #a4dabc!important;border-radius:8px;padding:6px 10px!important;font:600 14px/1.4 system-ui,sans-serif!important;text-decoration:none!important}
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
    verify.addEventListener('click',()=>{if(s.verifyUrl)openUrl(s.verifyUrl);});
    previewStatus(s);void runPreviewQueue(s);
  }
  function initSukebeiPreviews(){
    initNativeListBatches();
    if(!isSukebeiListPage()||previewSession)return;
    const table=document.querySelector('table.torrent-list');
    if(!table||table.getAttribute('data-gxt-preview-controller'))return;
    const seen=new Set(),items=[];
    for(const row of table.querySelectorAll('tbody tr')){
      const item=sukebeiPreviewDetail(row);
      if(!item||seen.has(item.id))continue;
      seen.add(item.id);items.push(item);if(items.length>=PREVIEW_MAX_ROWS)break;
    }
    if(!items.length)return;
    table.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);
    if(!document.getElementById('gxt-sukebei-preview-style')){
      const style=document.createElement('style');style.id='gxt-sukebei-preview-style';
      style.textContent=`
        .gxt-preview-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#eef8f1;border:1px solid #c4e3d0;color:#096740;border-radius:10px;padding:9px;margin:8px 0;font:13px/1.4 system-ui,sans-serif}
        .gxt-preview-toolbar button{flex:0 0 auto;background:white;border:1px solid #8bc8a2;color:#086a42;border-radius:8px;padding:5px 10px;font:600 13px system-ui,sans-serif}
        .gxt-preview-toolbar [hidden]{display:none!important}
        .gxt-preview-gallery{display:flex;clear:both;flex-direction:column;align-items:center;gap:4px;contain:inline-size;box-sizing:border-box;width:100%;min-width:0!important;max-width:min(100%,calc(100vw - 12px),1200px);margin:8px auto 4px;overflow:hidden;border-radius:8px;padding:0}
        .gxt-preview-gallery .gxt-preview-label{font:12px/1.4 system-ui,sans-serif;color:#4e6856;text-align:center}
        .gxt-preview-gallery .gxt-preview-open{display:block;box-sizing:border-box;width:100%;min-width:0!important;max-width:100%;text-align:center;background:transparent!important;border:0!important;padding:0!important;margin:0!important}
        .gxt-preview-gallery img{display:block!important;box-sizing:border-box!important;width:auto!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important;margin-inline:auto!important;border-radius:6px;image-rendering:auto!important}
      `;
      document.documentElement.appendChild(style);
    }
    const bar=document.createElement('div');bar.className='gxt-preview-toolbar';
    const status=document.createElement('span'),toggle=document.createElement('button'),verify=document.createElement('button');
    toggle.type='button';verify.type='button';verify.textContent='打开详情 / 验证页';verify.hidden=true;
    const tip=document.createElement('span');tip.textContent='仅使用直接图片地址；匹配结果需自行确认。';tip.style.fontSize='12px';
    bar.append(status,toggle,verify,tip);table.before(bar);
    const s=previewSession={items,index:0,shown:0,unmatched:0,failures:0,running:false,paused:false,stopped:false,reason:'',verifyUrl:'',status,toggle,verify};
    toggle.addEventListener('click',()=>{
      if(s.paused){s.paused=false;s.reason='';s.verifyUrl='';s.failures=0;previewStatus(s);void runPreviewQueue(s);}
      else {s.paused=true;s.reason='手动暂停';s.imageAbort?.abort();previewStatus(s);}
    });
    verify.addEventListener('click',()=>{if(s.verifyUrl)openUrl(s.verifyUrl);});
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
  function decorateJpCard(card,anchor){
    const cover=nativeCover(card,anchor);
    if(!cover)return false;
    card.classList.add('gxt-jp-card');
    const title=card.querySelector('.video-title,.product__item__text h5,.title');
    if(title)decorateTitle(title,titleMatchers(loadState().watchlist),'jp');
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
      const url=new URL(anchor.getAttribute('href'),location.href);
      const id=jpRecordId(url.pathname,scope),cover=nativeCover(card,anchor);
      if(!id||!cover||url.origin!==location.origin)return null;
      return {row:card,cover:cover.img,title:anchor,sourceHref:anchor.getAttribute('href'),scope,id,key:location.hostname+':'+id,url:url.href};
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
    verify.addEventListener('click',()=>{if(state.verifyUrl)openUrl(state.verifyUrl);});
    previewStatus(state);void runPreviewQueue(state);
  }
  function initJpLargeCards(){
    initNativeListBatches();
    if(isJpSite()&&!/^\/v\//i.test(location.pathname)){
      for(const list of document.querySelectorAll('.movie-list')){
        let decorated=0;const items=[];
        for(const card of list.querySelectorAll('.item')){
          const anchor=card.querySelector('a.box')||card.querySelector('a[href*="/v/"]');
          if(!anchor)continue;
          let u;try{u=new URL(anchor.getAttribute('href'),location.href);}catch{continue;}
          if(u.origin!==location.origin||!/^\/v\/[^/]+/i.test(u.pathname))continue;
          if(batchRowHidden(card)){
            // Preserve the existing capped queue without decorating off-batch rows.
            if(!previewSession&&items.length<PREVIEW_MAX_ROWS){const item=jpPreviewItem(card,anchor,'javdb');if(item)items.push(item);}
            continue;
          }
          if(decorateJpCard(card,anchor)){
            // Only known direct result items participate in the grid.
            if(card.parentElement===list)card.classList.add('gxt-jp-item-wrap');
            else if(card.parentElement?.parentElement===list)card.parentElement.classList.add('gxt-jp-item-wrap');
            decorated++;const item=jpPreviewItem(card,anchor,'javdb');if(item)items.push(item);
          }
        }
        if(decorated){
          list.classList.add('gxt-jp-list');
          jpLayoutStyle();
          startJpPreviews(list,items);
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
        let url;try{url=new URL(anchor.getAttribute('href'),location.href);}catch{continue;}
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

  // Optional selection shortcut: does not alter scanning, navigation or existing storage.
  function initSelectionWatchShortcut(){
    if(document.getElementById('gxt-selection-watch'))return;
    const btn=document.createElement('button');
    btn.id='gxt-selection-watch';btn.type='button';btn.textContent='＋关注';
    Object.assign(btn.style,{position:'fixed',zIndex:'2147483646',display:'none',padding:'9px 13px',border:'0',borderRadius:'20px',background:'#85e3be',color:'#124633',font:'600 14px system-ui',boxShadow:'0 3px 12px #0004'});
    (document.body||document.documentElement).appendChild(btn);
    let selected='';
    const hide=()=>{btn.style.display='none';};
    const show=()=>{
      if(root?.style.display==='flex'||document.activeElement?.closest?.('#gxt-root'))return hide();
      const selection=window.getSelection();
      const name=selection?.toString().replace(/\\s+/g,' ').trim()||'';
      if(!name||name.length>180||selection.rangeCount===0)return hide();
      const node=selection.anchorNode;
      if(node&&(btn.contains(node)||root?.contains(node)))return hide();
      selected=name;
      const rect=selection.getRangeAt(0).getBoundingClientRect();
      if(!rect.width&&!rect.height)return hide();
      btn.style.left=Math.max(8,Math.min(window.innerWidth-85,rect.left))+'px';
      btn.style.top=Math.max(8,Math.min(window.innerHeight-52,rect.bottom+8))+'px';
      btn.style.display='block';
    };
    document.addEventListener('selectionchange',()=>setTimeout(show,80));
    document.addEventListener('touchend',()=>setTimeout(show,120),{passive:true});
    document.addEventListener('mouseup',()=>setTimeout(show,50));
    document.addEventListener('scroll',hide,true);
    btn.addEventListener('pointerdown',e=>e.preventDefault());
    btn.addEventListener('click',()=>{
      const name=selected;hide();
      if(!name)return;
      const choice=prompt('添加关注：'+name+'\\n1 日本女优\\n2 日本系列\\n3 欧美女优\\n4 欧美系列','3');
      if(choice===null)return;
      const cat=CATS[Number(choice)-1];
      if(!cat){alert('请选择 1 至 4');return;}
      try{
        const state=loadState();
        if(state.watchlist.some(e=>e.catId===cat.id&&sameWatchName(e.name,name))){toast('该分类已关注');return;}
        state.watchlist.push({catId:cat.id,region:cat.region,name});
        saveState(state);
        toast('已加入关注：'+name);
        if(root?.style.display==='flex')render();
      }catch(err){alert('添加失败：'+err.message);}
    });
  }

  // External search pages only get the selection shortcut. Do not run scanners or navigation UI there.
  const externalSelectionHosts=["bt4gprx.com","bt4g.org","bt4g.com","btsow.com","knaben.org","avsox.shop","javbus.com","theporndb.net","iafd.com","data18.com","babepedia.com","freeones.com"];
  if(externalSelectionHosts.some(h=>location.hostname===h||location.hostname.endsWith('.'+h))){
    initSelectionWatchShortcut();
    return;
  }
  captureUpgradeBackup();
  if(typeof GM_registerMenuCommand==='function'){
    GM_registerMenuCommand('打开新种导航',openPanel);
    GM_registerMenuCommand('停止其他标签页扫描',()=>{openPanel();void stopOtherScan();});
  }
  injectFab();
  initSelectionWatchShortcut();
  initNativeListBatches();
  initNativeToolbar();
  scheduleReadRetry();
  openEntryIfRequested();
  window.addEventListener('hashchange',openEntryIfRequested);
  window.addEventListener('popstate',()=>{if(!restoreListReturn())restoreSingleUnread();});
  setTimeout(injectFab,500);setTimeout(injectFab,1500);setTimeout(injectFab,3000);
  window.addEventListener('pagehide',()=>{
    unreadPreviewToken++;
    if(previewSession){previewSession.stopped=true;previewSession.imageAbort?.abort();}
    if(unreadScrollTimer!==null){clearTimeout(unreadScrollTimer);unreadScrollTimer=null;}
    if(pendingReads.size)persistPendingReads();
    handoffOp='';handoffBusy=false;
    if(scanning)requestStop(true);
    if(activeLeaseId)releaseLease();
    releaseHandoffReservation();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){previewSession?.imageAbort?.abort();return;}if(scanning)leaseHeartbeat();else refreshLeaseView();});
  init1337Previews();
  initSukebeiPreviews();
  initPreviewCalibration();
  initJpLargeCards();
  try{refreshNativeRows();}catch(err){console.warn('[gxt] row toolbar',err);}
  setTimeout(()=>{init1337Previews();initSukebeiPreviews();initPreviewCalibration();initJpLargeCards();refreshNativeRows();},700);
  window.addEventListener('load',init1337Previews);
  window.addEventListener('load',initSukebeiPreviews);
  window.addEventListener('load',initPreviewCalibration);
  window.addEventListener('load',initJpLargeCards);
  window.addEventListener('pageshow',event=>{if(event.persisted){restoreListReturn();if(previewSession){previewSession.stopped=false;void runPreviewQueue(previewSession);}}});
  window.addEventListener('load',injectFab);
  document.addEventListener('DOMContentLoaded',injectFab);
})();
