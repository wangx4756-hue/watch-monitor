"""Offline Chromium measurement. Run from repo root with python tests/perf204.py [script]."""
from collections import Counter
from pathlib import Path
from shutil import which
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import json
import sys

SETUP = """count=>{
  window.store={};window.log=[];
  window.GM_getValue=(k,d)=>{log.push(['read',k]);return structuredClone(store[k]??d)};
  window.GM_setValue=(k,v)=>{log.push(['write',k]);store[k]=structuredClone(v)};
  window.GM_deleteValue=k=>delete store[k];
  window.GM_listValues=()=>Object.keys(store);
  window.GM_registerMenuCommand=()=>{};
  window.GM_xmlhttpRequest=o=>{
    log.push(['gmRequest',o.url]);
    setTimeout(()=>o.onerror({}),50);return {abort(){}};
  };
  const items={};
  for(let i=0;i<count;i++)items['javdb:test'+i]={
    url:'https://javdb.com/v/test'+i,source:'javdb',title:'ABP-'+(123+i)+' Example '+i,
    region:'jp',isNew:true,seen:false,addedAt:Date.now()-i
  };
  store.gxt_watch_state_v2={watchlist:[{catId:'jp_series',name:'demo',region:'jp'}],
    items,keywordItems:{'jp_series::demo':Object.keys(items)}};
}"""


def fixture(browser, script, count=24):
    page = browser.new_page(viewport=dict(width=412, height=860), is_mobile=True, has_touch=True)
    errors, hits = [], []

    def serve(route):
        path = urlparse(route.request.url).path
        if path.endswith('.jpg'):
            hits.append(('img', path))
            route.fulfill(content_type='image/svg+xml', body='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="blue"/></svg>')
        elif path.startswith('/v/'):
            hits.append(('detail', path))
            samples = ''.join(f'<img src="{path}-{j}.jpg">' for j in range(20))
            route.fulfill(content_type='text/html', body=f'<div class="video-cover"><img src="/{path.split("/")[-1]}-main.jpg"></div><div class="preview-images">{samples}</div>')
        elif path == '/':
            route.fulfill(content_type='text/html', body='<meta name=viewport content=width=device-width><body>demo</body>')
        else:
            route.fulfill(status=404, body='')

    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', serve)
    page.goto('https://javdb.com/')
    page.evaluate(SETUP, count)
    page.add_script_tag(content=Path(script).read_text())
    page.set_default_timeout(4000)
    page.wait_for_timeout(300)
    page.tap('#gxt-fab')
    page.tap('[data-action="go-unread"]')
    page.wait_for_timeout(500)
    return page, hits, errors


def measure(browser, script):
    page, hits, errors = fixture(browser, script)
    assert page.locator('[data-unread-row]').count() == 24, errors
    for label, delay in [('cold',4500), ('warm',2500)]:
        if label == 'warm':
            page.tap('#gxt-title-mode')
            page.wait_for_timeout(500)
        hits.clear()
        page.evaluate('log.length=0')
        page.tap('#gxt-title-mode')
        page.wait_for_timeout(delay)
        log = page.evaluate('log')
        stats = Counter(k for k,v in log + hits)
        reads = Counter(v.split(':')[0] for k,v in log if k=='read')
        stats['stateReads'] = reads['gxt_watch_state_v2']
        print(label, json.dumps(stats), reads.most_common(8), flush=True)
        assert page.locator('[data-unread-preview] img').count() > 0, errors
        if label=='cold':
            page.wait_for_timeout(1500)
    assert not errors, errors
    page.context.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'))
        measure(browser, sys.argv[1] if len(sys.argv)>1 else 'watch-monitor.user.js')
