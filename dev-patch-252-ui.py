from pathlib import Path
import re
p=Path('watch-monitor.user.js');s=p.read_text()
def rep(a,b,n=1):
 global s
 assert s.count(a)>=n,a[:120]
 s=s.replace(a,b,n)
rep('// @version      1.9.251','// @version      1.9.252\n// 1.9.252 标题易读性、站内搜索、首页预览及可选私有加密备份。')
rep('// @connect      *','// @connect      api.github.com\n// @connect      *')
# Only individual removal; batch deletion and other confirmation stay.
for prompt in ['取消此条收藏？不会删除扫描库或实际文件。','取消这条收藏？原记录及文件不会删除。','取消此条收藏？不会删除原资料。']:
 s=s.replace("if(!confirm('"+prompt+"'))return;","")
rep("if(!x||!confirm('删除此收藏记录？原自动扫描资料和实际文件均不删除。'))return;","if(!x)return;")
# Avoid creating extra DOM for inferred follow buttons, preserve long-press flow.
a=s.index('  function followButtonsHtml(');b=s.index('  function personAfterSeries(',a)
s=s[:a]+"  function followButtonsHtml(){return '';}\n"+s[b:]
a=s.index('  function placeFollowOffers(');b=s.index('  async function confirmFollowTitle(',a)
s=s[:a]+"  function placeFollowOffers(host){host?.querySelector?.('[data-gxt-follow-bar]')?.remove();}\n"+s[b:]
# Equal size (native or nested spans) with no differing weight, same line-height.
rep("person:['#7e22ce','transparent']","person:['#111111','transparent']")
rep("        if(r.kind==='res'){","        if(r.kind==='date'){\n          span.style.setProperty('font','inherit','important');\n          span.style.setProperty('font-size','inherit','important');\n        }\n        if(r.kind==='res'){")
s=s.replace('.gxt-title-person{color:#7042b6!important;background:#f4ecff;', '.gxt-title-person{color:#111111!important;background:transparent;')
rep('color:#7e22ce!important}\nhtml.gxt-ui-219.gxt-ui-219 .gxt-title-series','color:#111111!important}\nhtml.gxt-ui-219.gxt-ui-219 .gxt-title-series')
rep('.gxt-title-person{color:#7e22ce!important','.gxt-title-person{color:#111111!important')
rep('background:none!important;font-weight:600!important;font-size:inherit!important}\nhtml.gxt-ui-219.gxt-ui-219 td.gxt-title-date{font-size:17px!important}','background:none!important;font:inherit!important;font-size:inherit!important;line-height:inherit!important;vertical-align:baseline!important}\nhtml.gxt-ui-219.gxt-ui-219 td.gxt-title-date{font:650 16px/1.45 var(--gxt-ui-font)!important}')
# Only new names on existing search menu entries.
s=s.replace("['系列','series',","['本站系列','series',").replace("['人物','person',","['本站女优','person',")
rep("gxt221Modal('人物搜索 · 核对姓名'","gxt221Modal('本站女优 · 核对姓名'")
rep("      if(people.length>1){const next=document.createElement('button');next.type='button';next.textContent='换下一个人名';next.addEventListener('click',()=>{i=(i+1)%people.length;input.value=people[i];update();});line.append(next);}","      if(people.length>1){for(let j=0;j<people.length;j++){const choice=document.createElement('button');choice.type='button';choice.textContent=people[j];choice.addEventListener('click',()=>{i=j;input.value=people[i];update();});line.append(choice);}}")
# Use same extraction for nav and native. Japanese uses validated watchlist and title labels only, no speculative mixed-script groups.
a=s.index('  function gxt225NativeScope(');b=s.index('  function gxt225CycleIndex(',a)
s=s[:a]+"""  function gxt252SiteWords(titleEl,title,source,watchlist){
    const text=String(titleEl?.textContent||title||'').normalize('NFKC').trim();
    const bits=rescueBits(titleEl);
    if(source==='1337x'||(!source&&isEnSite()))return gxt225NativeWords(text,watchlist);
    const patterns=titleMatchers(watchlist),segments=titleSegments(text,patterns,'jp');
    const clean=x=>String(x||'').replace(/(?:19|20)?\\d{2}[.\\/_\\s-]\\d{1,2}[.\\/_\\s-]\\d{1,2}(?!\\d)/g,' ').replace(/\\b(?:1080p|720p|2160p|4320p|4k|8k|uhd|fhd)\\b/gi,' ').trim();
    const series=clean(segments.find(x=>x.kind==='series'&&!x.inferred)?.text||bits.series[0]||'');
    const people=[...new Set([...segments.filter(x=>x.kind==='person'&&!x.inferred).map(x=>clean(x.text)),...bits.people.map(clean)].filter(Boolean))];
    return {series,people};
  }
  function gxt225NativeScope(item,kind){
    return (kind==='series'||kind==='person')&&['1337x','avsox'].includes(item?.source||sourceFromUrl(item?.url||'')||(isEnSite()?'1337x':isAvsoxSite()?'avsox':''));
  }
"""+s[b:]
rep("            const words=gxt225NativeWords(title,loadState().watchlist);\n            if(kind==='person')button.textContent=words.people.length>1?'人物 · '+words.people.length+' 人':'人物';\n            const edited=kind==='person'?await gxt225PersonDialog(words.people,host):await askRescueKeyword(words.series,'系列搜索 · 不含日期');","            const words=gxt252SiteWords(titleEl(),title,item.source,loadState().watchlist);\n            const edited=kind==='person'?await gxt225PersonDialog(words.people,host):await askRescueKeyword(words.series,'本站系列 · 不含日期');")
rep("        if(!urlOf)return;\n        const store=kind==='series'","        if(!urlOf)return;\n        if(kind==='series'||kind==='person'){\n          const words=gxt252SiteWords(titleEl,titleEl?.textContent,source,loadState().watchlist);\n          void (async()=>{const word=kind==='person'?await gxt225PersonDialog(words.people,article):await askRescueKeyword(words.series,'本站系列 · 不含日期');if(word)openUrl(urlOf(encodeURIComponent(word)));})();\n          return;\n        }\n        const store=kind==='series'")
# Homepage, all result tables, not detail.
rep("    const table=document.querySelector('table.table-list');\n    if(!table)return;\n    const rows=[...table.querySelectorAll('tbody tr')].filter(tr=>tr.querySelector('a:is([href*=\"/torrent/\"],[data-gxt-href*=\"/torrent/\"])')&&!tr.closest('[data-gxt-res-hidden=\"1\"]'));","    const tables=gxt252PreviewTables();\n    if(!tables.length)return;\n    const rows=tables.flatMap(table=>[...table.querySelectorAll('tbody tr')]).filter(tr=>tr.querySelector('a:is([href*=\"/torrent/\"],[data-gxt-href*=\"/torrent/\"])')&&!tr.closest('[data-gxt-res-hidden=\"1\"]'));")
rep("    table.removeAttribute('data-gxt-preview-controller');\n    previewSession=null;","    for(const table of tables)table.removeAttribute('data-gxt-preview-controller');\n    previewSession?.status?.closest('.gxt-preview-toolbar')?.remove();\n    previewSession=null;")
rep("  function init1337Previews(){\n    initNativeListBatches();\n    if(!is1337SearchPage()||previewSession||!listPreviewOn())return;\n    const table=document.querySelector('table.table-list');\n    if(!table||table.getAttribute('data-gxt-preview-controller'))return;","  function gxt252PreviewTables(){\n    if(!isEnSite()||/^\\/torrent\\//i.test(location.pathname))return [];\n    return [...document.querySelectorAll('table.table-list')].filter(table=>table.querySelector('tbody tr a:is([href*=\"/torrent/\"],[data-gxt-href*=\"/torrent/\"])'));\n  }\n  function init1337Previews(){\n    initNativeListBatches();\n    if(!isEnSite()||/^\\/torrent\\//i.test(location.pathname)||previewSession||!listPreviewOn())return;\n    const tables=gxt252PreviewTables().filter(table=>!table.getAttribute('data-gxt-preview-controller'));\n    const table=tables[0];if(!table)return;")
rep("    for(const row of table.querySelectorAll('tbody tr')){\n      if(row.closest('[data-gxt-res-hidden=\"1\"]'))continue;\n      const item=previewDetail(row);","    for(const row of tables.flatMap(t=>[...t.querySelectorAll('tbody tr')])){\n      if(row.closest('[data-gxt-res-hidden=\"1\"]'))continue;\n      const item=previewDetail(row);")
rep("    table.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);\n    const patterns=titleMatchers(loadState().watchlist);","    for(const t of tables)t.setAttribute('data-gxt-preview-controller',PREVIEW_CONTROLLER_VERSION);\n    const patterns=titleMatchers(loadState().watchlist);")
rep("    for(const body of table.querySelectorAll('tbody'))dedupePreviewRows(body);","    for(const t of tables)for(const body of t.querySelectorAll('tbody'))dedupePreviewRows(body);")
rep("      observer.observe(table,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-magnet','data-clipboard-text']});","      for(const t of tables)observer.observe(t,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-magnet','data-clipboard-text']});")
# Multiple tables may contain duplicate results. Queue each visible occurrence but keep original search semantics for one table.
rep("      if(!item||seen.has(item.id))continue;\n      seen.add(item.id);items.push(item);if(items.length>=PREVIEW_MAX_ROWS)break;","      const key=item&&(tables.length===1?item.id:tables.indexOf(row.closest('table'))+':'+item.id);\n      if(!item||seen.has(key))continue;\n      seen.add(key);items.push(item);if(items.length>=PREVIEW_MAX_ROWS)break;")
p.write_text(s)
for f in Path('tests').glob('*.cjs'):
 t=f.read_text();f.write_text(t.replace('|250|251)', '|250|251|252)'))
