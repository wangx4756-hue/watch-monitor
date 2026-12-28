"""Full userscript: real browser storage API doubles, requests intercepted before leaving Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
from perf204 import SETUP
from urllib.parse import urlsplit
import json

code=Path('watch-monitor.user.js').read_text()
hooks="""  window.test211={loadState,saveState,loadCollection,restoreBackupData,autoBackup,readAutoBackups,downloadBackup,
   acquireLease,releaseLease,ensureJob,runScan,requestStop,finishFailureDecision,fetchDetailShared,fetchHtml,
   jobs:()=>detailFlight.size,lease:()=>leaseTimer,old:()=>GM_getValue(BEFORE_RESTORE_KEY,null)};
"""
code=code.replace('  function validateBackup(parsed){',hooks+'  function validateBackup(parsed){')
hits,errors=[],[]
fail=False
def serve(r):
    global fail
    path=urlsplit(r.request.url).path
    hits.append(path)
    if '/sort-search/' in path:
        if fail:
            fail=False
            return r.abort()
        n=101 if 'Alpha' in path else 202
        body=f'<table class="table-list"><tbody><tr><td class="name"><a href="/torrent/{n}/test/">Example {n} 1080p</a></td><td class="size">1 GB</td><td class="coll-date">Dec. 25th 26</td></tr></tbody></table>'
    elif path=='/empty':body=''
    else:body='<meta name=viewport content=width=device-width><body>offline</body>'
    r.fulfill(content_type='text/html',body=body)

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(6000)
    p.route('**/*',serve)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('dialog',lambda d:d.accept())
    def init(store=None):
        p.goto('https://1337x.to/')
        p.evaluate(SETUP,0)
        if store:p.evaluate('s=>window.store=s',store)
        else:p.evaluate("""()=>{const s=store.gxt_watch_state_v2;s.watchlist=['Alpha','Bravo'].map(name=>({region:'en',catId:'en_series',name}));s.keywordItems={};store['gxt-list-preview-v2']=1;store['gxt-list-preview']=false}""")
        p.add_script_tag(content=code)
        p.wait_for_function("!!window.test211")
    init()
    assert p.evaluate("""async()=>{const t=test211,u=location.origin+'/detail',a=t.fetchDetailShared(u),b=t.fetchDetailShared(u);await Promise.all([a,b]);return a===b&&!t.jobs()}""")
    assert hits.count('/detail')==1
    assert p.evaluate("async()=>{try{await test211.fetchHtml('/empty')}catch(e){return e.code==='PARSE'}}")
    p.evaluate("""()=>{const t=test211;if(!t.acquireLease()||t.acquireLease())throw Error('lease');
      t.ensureJob('en','all');window.run=t.runScan('en')}""")
    p.wait_for_function("test211.loadState().jobs.en?.cursor===1")
    p.evaluate("async()=>{test211.requestStop();await window.run}")
    assert p.evaluate("test211.lease()===null")
    store=p.evaluate("store")
    init(store)
    fail=True
    p.evaluate("""()=>{const t=test211;if(!t.acquireLease())throw Error('lease');window.run=t.runScan('en')}""")
    p.wait_for_function("test211.loadState().jobs.en?.failedAttempts===1")
    p.evaluate("async()=>{test211.finishFailureDecision('retry');await window.run}")
    history=p.evaluate("test211.loadState().scanHistory[0]")
    print('resumed',history,hits)
    assert history['ok']==2 and history['retries']==1 and history['networkRequests']==3
    assert len([x for x in hits if '/sort-search/Alpha/' in x])==1
    assert p.evaluate("test211.readAutoBackups().some(x=>Object.keys(x.state.items).length===2)")
    with p.expect_download() as download:
        p.evaluate("test211.downloadBackup(test211.loadState(),'test')")
    saved=json.loads(Path(download.value.path()).read_text())
    assert len(saved['items'])==2 and 'personalCollection' in saved
    assert p.evaluate("""data=>{const t=test211;
      const bad=structuredClone(data);bad.keywordItems.broken=['missing'];
      try{t.restoreBackupData(bad,'test');return false}catch{}
      const changed=t.loadState();changed.watchlist[0].keyword='new keyword';t.saveState(changed);
      return t.restoreBackupData(data,'test')&&t.old().state.watchlist[0].keyword==='new keyword'&&
        t.loadState().watchlist[0].keyword!=='new keyword'&&Object.keys(t.loadState().items).length===2
    }""",saved)
    assert not errors,errors
    print('PASS concurrent detail requests, lease, stop, reload, failed request, retry, backup download, reject broken backup and restore')
