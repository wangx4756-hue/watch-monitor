"""Mobile panel layout for all nine site sources on offline fixtures."""
from perf204 import SETUP, Path, sync_playwright, which
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<!doctype html><meta name=viewport content="width=device-width"><body></body>'))
    p.goto('https://javdb.com/')
    p.evaluate(SETUP,5)
    src=Path('watch-monitor.user.js').read_text()
    p.add_script_tag(content=src[:src.rindex('})();')]+'window.makeFeed=feedCards222;})();')
    p.wait_for_timeout(450)
    p.tap('#gxt-fab')
    p.tap('[data-action="go-unread"]')
    p.wait_for_timeout(300)
    data=p.evaluate("""()=>{
      const urls={'1337x':'1337x.to/torrent/298/demo/',javdb:'javdb.com/v/demo',avsox:'avsox.shop/cn/movies/test333',
       sukebei:'sukebei.nyaa.si/view/555',fc2db:'fc2db.com/video/1234567',jvsunc:'javstore.net/2-heyzo-1234-pn.html',
       jvscen:'javstore.net/4-demo-pn.html',bt4g:'bt4g.org/magnet/detail?id='+'a'.repeat(40),btsow:'btsow.garden/magnet/detail/hash/'+'b'.repeat(40)};
      const rows=Object.entries(urls).map(([source,u],i)=>({title:'Example '+i,url:'https://'+u,source}));
      const container=document.querySelector('[data-unread-row]').parentNode;container.innerHTML=makeFeed(rows);
      return [...container.querySelectorAll('article')].map((el,i)=>{
        el.classList.add('gxt-row-open');
        const btn=[...el.querySelectorAll('[data-primary222] > :is(a,button)')];
        const rect=btn.map(b=>b.getBoundingClientRect());
        return [rows[i].source,btn.map(b=>b.textContent),rect.map(r=>r.width),rect.map(r=>r.y)]
      });
    }""")
    assert len(data)==9
    for source,labels,widths,ys in data:
        print(source,labels,widths)
        assert len(widths)==4 and min(widths)>0 and max(widths)-min(widths)<1 and len(set(ys))==1,(source,widths,ys)
        assert labels[1]=='搜索' and '详情' in labels[2] and '收藏' in labels[3],labels
    b.close()
