#!/usr/bin/env python3
"""2.0.65-grok: native magnet pipeline, collapsed rows, restored images, disabled-source recheck."""
import ast, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = ROOT / "tests" / "release2064.py"
raw = (ROOT / "watch-monitor.user.js").read_text()

def ok(message):
    print("PASS", message, flush=True)

assert "// @name         1337x & JAVDB 本地新种监控导航\n" in raw
assert re.search(r"// @version\s+2\.0\.65-grok\n", raw)
for field in ("updateURL", "downloadURL"):
    assert re.search(r"// @" + field + r"\s+https://raw\.githubusercontent\.com/wangx4756-hue/watch-monitor/v2\.0\.65-grok/watch-monitor\.user\.js", raw)
assert "gxt2064LazyImage" not in raw and "gxt2064ScanLazy" not in raw

def loader(text):
    a = text.index("  function loadDisplayedImage(")
    b = text.index("\n  function ", a + 10)
    return text[a:b]

stable = subprocess.run(["git", "show", "v2.0.63-grok:watch-monitor.user.js"], cwd=ROOT, text=True, capture_output=True)
if stable.returncode == 0:
    assert loader(raw) == loader(stable.stdout), "image loader differs from 2.0.63"
ok("metadata and image loader restored to 2.0.63")

# Reuse the existing browser fixtures without executing the older test body.
base = BASE.read_text()
ns = {"__file__": str(BASE), "__name__": "fixtures2064"}
for node in ast.parse(base).body:
    if isinstance(node, (ast.Import, ast.ImportFrom, ast.FunctionDef)):
        exec(compile(ast.Module([node], []), str(BASE), "exec"), ns)
    elif isinstance(node, ast.Assign):
        names = [t.id for t in node.targets if isinstance(t, ast.Name)]
        if any(n in ("ROOT", "SHIM", "SVG", "URL") for n in names):
            exec(compile(ast.Module([node], []), str(BASE), "exec"), ns)

cut = raw.rindex("})();")
ns["exposed"] = raw[:cut] + """
window.t={
 ensure115Control,paintMagnetNode,gxt228Key,gxt228Read,gxt236Stored,gxt228Save,
 gxt243RowItems,gxt228Targets,loadDisplayedImage,gxt2064OpenSourceManager,
 gxt2064SetEnabled,gxt2064SourceEnabled,gxt2064MarkSource,gxt228Schedule,
 mock:fn=>{gxt236SearchOnce=fn;}
};
""" + raw[cut:]

from playwright.sync_api import sync_playwright

def button(scope, pattern):
    return scope.locator("button").filter(has_text=re.compile(pattern))

def click_dom(locator):
    locator.first.evaluate("e=>e.click()")

def open_first(pg):
    pg.wait_for_timeout(700)
    pg.locator("table.torrent-list tbody tr .gxt-readable-title").first.click()
    pg.wait_for_timeout(900)
    row = pg.locator("table.torrent-list tbody tr").first
    assert row.locator(".gxt250-magnet-pill").count() == 1
    return row

MOCK = r"""() => {
 window.__calls=[];
 t.mock(async(source,query)=>{
   window.__calls.push({source,query});
   if(!['bt4g','knaben','sukebei'].includes(source))return [];
   const hash=source==='knaben'?'c':source==='sukebei'?'e':'d';
   return [{source,title:'HEYZO-1000 Demo 1080p',
     url:source==='bt4g'?'https://bt4gprx.com/magnet/1':source==='sukebei'?'https://sukebei.nyaa.si/view/900':'https://knaben.org/magnet/1',
     magnet:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn=HEYZO-1000+Demo+1080p',
     sizeBytes:2000000000,seeds:20}];
 });
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/google-chrome"), headless=True, args=["--no-sandbox", "--disable-gpu"])
    boot = ns["boot"]

    pg, errors = boot(browser, ns["html"](3))
    row = open_first(pg)
    pg.evaluate(MOCK)
    assert pg.evaluate("window.__calls.length") == 0
    row.locator(".gxt250-magnet-pill").click()
    click_dom(button(row, "^候选版本"))
    dialog = pg.locator("#gxt230-dialog")
    assert "1 个独立版本" in dialog.inner_text(), dialog.inner_text()
    assert "旧版缓存" not in dialog.inner_text()
    assert button(dialog, "^锁定当前结果$").count() == 1
    ok("initial native magnet appears as a selectable candidate")

    # A stale pending task must not swallow an explicit recheck.
    pg.evaluate("""() => {
      const main=document.querySelector('table.torrent-list tbody tr [data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      task.completed=false;
      t.mock(async(source,query)=>{
        window.__calls.push({source,query});
        if(!['bt4g','knaben'].includes(source))return [];
        const hash=source==='knaben'?'c':'d';
        return [{source,title:'HEYZO-1000 Demo 1080p',
          url:source==='bt4g'?'https://bt4gprx.com/magnet/1':'https://knaben.org/magnet/1',
          magnet:'magnet:?xt=urn:btih:'+hash.repeat(40)+'&dn=HEYZO-1000+Demo+1080p',
          sizeBytes:2000000000,seeds:20}];
      });
    }""")
    dialog.get_by_role("button", name="完整重新核对", exact=True).click()
    pg.wait_for_function("""() => {
      const main=document.querySelector('table.torrent-list tbody tr [data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      return window.__calls.length>0 && task && task.completed && !task.running;
    }""", timeout=15000)
    state = pg.evaluate("""() => {
      const row=document.querySelector('table.torrent-list tbody tr');
      const main=row.querySelector('[data-gxt-115-main]');
      const task=t.gxt228Targets.get(main);
      return {calls:window.__calls,key:task.key,pill:row.querySelector('.gxt250-magnet-pill').textContent,
        link:main.querySelector('a.gxt-115-control').dataset.magnet,saved:t.gxt228Read(task.key)};
    }""")
    assert all("HEYZO" in c["query"].upper() for c in state["calls"]), state
    assert "1080P" in state["pill"] and "BT4G" in state["pill"], state
    assert "d" * 40 in state["link"], state
    assert len(state["saved"]["candidateResults"]) == 3, state
    ok("重新核对 performs a search and updates the pill and download link")

    if row.locator("[data-gxt249-report]").get_attribute("data-open") != "1":
        row.locator(".gxt250-magnet-pill").click()
    row.get_by_role("button", name="重新核对", exact=True).click()
    pg.wait_for_function("n => window.__calls.length > n", arg=len(state["calls"]), timeout=15000)
    pg.wait_for_timeout(500)
    if row.locator("[data-gxt249-report]").get_attribute("data-open") != "1":
        row.locator(".gxt250-magnet-pill").click()
    row.get_by_role("button", name=re.compile("^候选版本")).click()
    assert "3 个独立版本" in dialog.inner_text(), dialog.inner_text()
    knaben = dialog.locator("div").filter(has=pg.locator(":scope > div", has_text=re.compile("^Knaben ·"))).last
    knaben.get_by_role("button", name="采用并锁定", exact=True).click()
    pg.wait_for_timeout(200)
    locked = pg.evaluate("""key => {
      const r=t.gxt228Read(key);
      const row=document.querySelector('table.torrent-list tbody tr');
      return {locked:r.manualLocked,source:r.source,value:r.value,
        link:row.querySelector('[data-gxt-115-main] a.gxt-115-control').dataset.magnet,
        pill:row.querySelector('.gxt250-magnet-pill').textContent,count:r.candidateResults.length};
    }""", state["key"])
    assert locked["locked"] and locked["source"] == "knaben" and "c" * 40 in locked["link"], locked
    assert "已锁定" in locked["pill"], locked
    ok("候选版本 lists search results and selecting one locks and applies it")

    rebuilt = pg.evaluate("""key => {
      const before=JSON.stringify(t.gxt236Stored(key));
      const row=document.querySelector('table.torrent-list tbody tr');
      const cell=row.children[1];
      const holder=document.createElement('div');holder.id='repaint';cell.append(holder);
      const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
      // Force the native rendering path by supplying the original site magnet.
      Object.assign(b.dataset,{url:'https://sukebei.nyaa.si/view/100',source:'sukebei',title:JSON.parse(key)[7],region:'jp'});
      holder.append(b);
      t.paintMagnetNode(b,'magnet:?xt=urn:btih:'+'b'.repeat(40),'');
      return {same:before===JSON.stringify(t.gxt236Stored(key)),pill:holder.querySelector('.gxt250-magnet-pill')?.textContent,
        link:holder.querySelector('a.gxt-115-control')?.dataset.magnet};
    }""", state["key"])
    assert rebuilt["same"] and "已锁定" in (rebuilt["pill"] or "") and "c" * 40 in (rebuilt["link"] or ""), rebuilt
    ok("repainting preserves and renders the real locked cached result")

    fallback = pg.evaluate("""() => {
      const row=document.querySelectorAll('table.torrent-list tbody tr')[1];
      row.classList.add('gxt-func-open','gxt-row-open','gxt-force-pic');
      const holder=document.createElement('div');row.children[1].append(holder);
      const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
      holder.append(b);
      t.paintMagnetNode(b,'magnet:?xt=urn:btih:'+'f'.repeat(40),'');
      const task=t.gxt228Targets.get(holder);
      return task?JSON.parse(task.key):null;
    }""")
    assert fallback and fallback[4].endswith("/view/101") and "HEYZO-1001" in fallback[7], fallback
    ok("missing control metadata falls back to the row identity")

    # Collapsed AVSOX and Sukebei rows, including reports outside the normal slot.
    collapsed = pg.evaluate("""() => {
      const uri='magnet:?xt=urn:btih:'+'b'.repeat(40)+'&dn=HEYZO-4015';
      const html=document.documentElement;
      html.classList.remove('gxt-pics-all','gxt-avsox-pics');
      html.classList.add('gxt-list-mode','gxt-titles-only');
      const out=[];
      const make=kind=>{
        let row,cell;
        if(kind==='avsox'){
          const wrap=document.createElement('div');wrap.id='gxt-avsox-plain';document.body.append(wrap);
          row=document.createElement('div');row.className='gxt-avsox-row';wrap.append(row);cell=row;
        }else{
          const table=document.createElement('table');table.className='torrent-list';
          const body=document.createElement('tbody');table.append(body);document.body.append(table);
          row=document.createElement('tr');row.className='gxt-func-host gxt-force-list';body.append(row);
          row.append(document.createElement('td'));cell=document.createElement('td');row.append(cell);
        }
        const url=kind==='avsox'?'https://avsox.shop/cn/movie/HEYZO-4015':'https://sukebei.nyaa.si/view/4015';
        cell.innerHTML='<a class="gxt-avsox-title gxt-readable-title" href="'+url+'">HEYZO-4015 Demo</a>';
        const holder=document.createElement('div');cell.append(holder);
        const b=document.createElement('button');b.setAttribute('data-magnet-wait','1');
        Object.assign(b.dataset,{url:url+'?direct',source:kind==='avsox'?'avsox':'sukebei',title:'HEYZO-4015 Demo',region:'jp'});
        // Paint through the shared native pill path used by both sites.
        holder.append(b);
        t.ensure115Control({row,cell,url,title:'HEYZO-4015 Demo',source:'sukebei',code:'HEYZO-4015',region:'jp',magnet:uri});
        t.paintMagnetNode(b,uri,'');
        return {row,cell};
      };
      const av=make('avsox'),su=make('sukebei');
      for(const [kind,x] of [['avsox',av],['sukebei',su]]){
        const notes=[...x.row.querySelectorAll('[data-gxt2064-native]')];
        const measure=()=>notes.map(n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return {display:c.display,visible:n.checkVisibility(),height:r.height,margin:c.marginTop+','+c.marginBottom};});
        const closed=measure();
        const note=notes[0];
        // Compare against the same collapsed row with the report temporarily removed.
        const height=x.row.getBoundingClientRect().height;
        x.row.classList.remove('gxt-force-list');
        x.row.classList.add(kind==='avsox'?'gxt-open':'gxt-func-open');
        const opened=measure();
        x.row.classList.remove('gxt-open','gxt-func-open');
        if(kind==='sukebei')x.row.classList.add('gxt-force-list');
        out.push({kind,count:notes.length,closed,opened,again:measure(),height});
      }
      return out;
    }""")
    for item in collapsed:
        assert item["count"] >= 2, item
        assert all(not n["visible"] and n["display"] == "none" and n["height"] == 0 for n in item["closed"]), item
        assert all(not n["visible"] for n in item["again"]), item
        assert all(n["visible"] and n["height"] > 0 for n in item["opened"]), item
    ok("collapsed AVSOX and Sukebei rows hide native magnet reports; expanding restores them")
    assert not errors, errors
    pg.context.close()

    # Off-screen images retain their sources.
    pg, errors = boot(browser, ns["html"](12))
    pg.wait_for_timeout(3000)
    images = pg.evaluate("""async () => {
      const gallery=document.createElement('div');gallery.className='gxt-preview-gallery';
      gallery.style.cssText='margin-top:5000px';document.body.append(gallery);
      const results=[];
      for(let i=0;i<8;i++){
        const img=document.createElement('img');img.className='gxt-row-pic';
        gallery.append(img);
        const result=await t.loadDisplayedImage(img,'https://img.example.com/offscreen-'+i+'.jpg');
        results.push({ok:result.ok,src:img.getAttribute('src'),loading:img.getAttribute('loading')});
      }
      await new Promise(r=>setTimeout(r,1300));
      const all=[...document.querySelectorAll('img.gxt-row-pic,.gxt-preview-gallery img,[data-gxt-inline-preview] img')]
        .map(i=>({loading:i.getAttribute('loading'),src:i.getAttribute('src')}));
      return {results,all};
    }""")
    assert all(i["ok"] and i["src"] and i["loading"] is None for i in images["results"]), images
    assert images["all"] and not any(i["loading"] == "lazy" for i in images["all"]), images
    list_images = pg.evaluate("() => [...document.querySelectorAll('table.torrent-list img.gxt-row-pic')].map(i=>({src:i.getAttribute('src'),loading:i.getAttribute('loading'),top:i.getBoundingClientRect().top}))")
    assert any(i["top"] > 844 for i in list_images), list_images
    assert all(i["src"] and i["loading"] != "lazy" for i in list_images), list_images
    assert not errors, errors
    ok(f"off-screen images remain loaded without loading=lazy ({len(list_images)} list images, 8 gallery images)")
    pg.context.close()

    # Disabled sources show their probe result and stay disabled.
    pg, errors = boot(browser, ns["html"](3))
    pg.wait_for_timeout(500)
    pg.evaluate("""() => {
      for(const s of ['btsow','bitsearch','bt4g'])t.gxt2064SetEnabled(s,false);
      t.mock(async source=>{
        if(source==='bitsearch')throw Object.assign(new Error('HTTP 521'),{code:'HTTP'});
        if(source==='bt4g')throw Object.assign(new Error('verify'),{code:'VERIFY'});
        return [{title:'SSIS-001'}];
      });
      t.gxt2064OpenSourceManager();
    }""")
    manager = pg.locator("#gxt2064-source-manager")

    def source(name):
        return pg.evaluate("""name => {
          const r=document.querySelector('#gxt2064-source-manager [data-gxt2064-row="'+name+'"]');
          return {light:r.querySelector('[data-gxt2064-light]').dataset.gxt2064Light,
            color:r.querySelector('[data-gxt2064-light]').style.background,text:r.innerText,
            enabled:t.gxt2064SourceEnabled(name)};
        }""", name)

    for name in ("btsow", "bitsearch", "bt4g"):
        v = source(name)
        assert v["light"] == "gray" and "已关闭 · 未检测" in v["text"] and not v["enabled"], (name, v)
    manager.get_by_role("button", name="复检", exact=True).click()
    pg.wait_for_function("""() => document.querySelector('#gxt2064-source-manager [data-gxt2064-row="btsow"] [data-gxt2064-light]').dataset.gxt2064Light !== 'gray'""")
    green, red, yellow = source("btsow"), source("bitsearch"), source("bt4g")
    assert green["light"] == "green" and "已关闭 · 正常" in green["text"] and not green["enabled"], green
    assert red["light"] == "red" and "已关闭 · 失败（HTTP 521）" in red["text"] and not red["enabled"], red
    assert yellow["light"] == "yellow" and "已关闭 · 需验证" in yellow["text"] and not yellow["enabled"], yellow
    assert green["color"] == "rgb(22, 163, 74)", green
    assert not errors, errors
    ok("disabled sources show gray initially, then real green/red/yellow recheck results while staying disabled")
    pg.context.close()
    browser.close()

# Run the retained 2.0.64 feature checks; replace only its obsolete lazy-image assertion.
old = base
old = old.replace(r"2\.0\.64-grok", r"2\.0\.65-grok")
a = old.index("    # lazy images")
b = old.index("    # back navigation should not auto-scroll")
old = old[:a] + old[b:]
exec(compile(old, str(BASE), "exec"), {"__file__": str(BASE), "__name__": "__main__"})
print("ALL 2.0.65-grok CHECKS PASSED")
