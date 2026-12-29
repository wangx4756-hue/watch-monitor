"""Mobile interaction checks. Uses the same intercepted list as mobile207."""
from pathlib import Path
exec(Path('tests/mobile207.py').read_text().split('with sync_playwright()')[0])
html=html.replace('initial-scale=1','initial-scale=1,maximum-scale=1,user-scalable=no')
html=html.replace('Example 101 Demo','ExampleSeries 26.12.27 Alice Smith, Beth Jones and Cara Stone 1080p')
script=script[:script.rindex('})();')]+"""window.wm22={decorateTitle,keepHighestResolution,gxt2019PanelPagerHtml,previewBackup222,restorePreview222,faceChoice222,pictures222,gxt201PreviewIdentity,previewRoles221};})();"""
def positions(row):
    return row.evaluate("""r=>Array.from(r.querySelectorAll('button,a')).filter(b=>b.getBoundingClientRect().width).map(b=>{
      const s=getComputedStyle(b),rect=b.getBoundingClientRect();
      return [b.textContent.slice(0,10),rect.x,rect.y,rect.width,rect.height,s.fontSize,s.backgroundColor]
    })""")
def action(row):
    visible=positions(row)
    print('actions',visible[:8])
    top=[b for b in visible if b[4]==38]
    top.sort(key=lambda b:b[1])
    assert len(top)==4 and len({b[2] for b in top})==1 and max(b[3] for b in top)-min(b[3] for b in top)<1,top
    assert top[1][0]=='搜索' and '详情' in top[2][0] and '收藏' in top[3][0],top
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(5500)
    p.route('**/*',serve)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def open_main(old=None):
        p.goto('https://1337x.to/sort-search/demo/time/desc/1/')
        p.evaluate(SETUP,3)
        if old:p.evaluate('o=>window.store=o',old)
        p.add_script_tag(content=script)
        p.wait_for_timeout(730)
    open_main()
    row=p.locator('tr').first
    title=row.locator('td.name a').first
    colors=title.evaluate("t=>[...t.querySelectorAll('span')].map(s=>getComputedStyle(s).color)")
    assert colors==['rgb(54, 136, 232)','rgb(46, 173, 87)','rgb(168, 85, 217)','rgb(232, 145, 37)','rgb(22, 166, 171)','rgb(229, 57, 53)'],colors
    title.tap()
    g=row.locator('.gxt-preview-gallery')
    g.locator('img').wait_for()
    p.wait_for_timeout(700)
    assert not errors,errors
    action(row.locator('[data-gxt-115-main]'))
    pics=g.locator('[data-pic222]')
    assert [v[-1] for v in positions(g)[:6]]==['rgb(54, 125, 220)','rgb(220, 239, 226)','rgb(220, 239, 226)','rgb(220, 239, 226)','rgb(54, 125, 220)','rgb(220, 239, 226)']
    assert pics.all_inner_texts()==['1','2','3','4','单图','全片']
    g.get_by_text('全片',exact=True).tap()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('101-4.jpg')")
    assert g.locator('[data-pic222=shown]').all_inner_texts()==['4','全片']
    g.evaluate("r=>[2,3,1,2].forEach(n=>r.querySelector('[data-gxt-slot=\"'+n+'\"]').click())")
    p.wait_for_timeout(400)
    assert g.locator('img').get_attribute('src').endswith('101-2.jpg')
    g.get_by_text('校准预览图',exact=True).tap()
    p.locator('#gxt-221-modal input').nth(2).check()
    p.get_by_text('保存首图',exact=False).tap()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('101-3.jpg')")
    assert [hits.count('/101-'+str(n)+'.jpg') for n in range(1,5)]==[1]*4,hits
    saved=p.evaluate("()=>wm22.previewBackup222()")
    assert len(saved)==1,saved
    p.evaluate("s=>{delete store[Object.keys(s)[0]];wm22.restorePreview222(s)}",saved)
    open_main(p.evaluate("store"))
    title.tap()
    g.locator('img').wait_for()
    assert g.locator('img').get_attribute('src').endswith('101-3.jpg')
    assert 'user-scalable=yes' in p.locator('meta[name=viewport]').first.get_attribute('content')
    p.goto('https://javdb.com/')
    p.evaluate(SETUP,3)
    p.add_script_tag(content=script)
    p.wait_for_timeout(600)
    p.tap('#gxt-fab')
    p.tap('[data-action="go-unread"]')
    nav=p.locator('[data-unread-row]').first
    nav.locator('.gxt-item-title').tap()
    p.wait_for_timeout(450)
    action(nav.locator('[data-primary222]'))
    assert not errors,errors
    print('PASS calibration restore, fast switching, title colors and actions')
    b.close()
