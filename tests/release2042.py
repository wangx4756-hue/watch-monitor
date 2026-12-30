"""Mobile status regression with an intercepted listing and controlled tasks."""
from pathlib import Path
from textwrap import dedent
fixture=Path('tests/release2027.py').read_text().split('    # A stop during')[0]
prefix,setup=fixture.split('with sync_playwright() as pw:')
exec(prefix.replace("names = 'loadState,", "names = 'task241,live241,history241,timer:()=>clock241,loadState,"))
with sync_playwright() as pw:
    exec(dedent(setup.replace('b.new_page(viewport=', 'b.new_page(is_mobile=True,has_touch=True,viewport=')))
    rows[800]='Demo'
    boot(url='https://1337x.to/sort-search/listing/1/')
    status=p.locator('#gxt-progress241')
    ev("""()=>{const done=t.task241('加载第3图 · img401.imagetwist.com',6);done('加载失败，可重试',true)}""")
    status.wait_for()
    assert '加载失败' in status.inner_text()
    geom=status.evaluate("""el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect(),dock=document.querySelector('#gxt-dock');
      return [s.color,s.borderTopWidth,s.backgroundColor,Math.round(dock.getBoundingClientRect().top-r.bottom),r.left,r.right,el.scrollWidth<=el.clientWidth]}""")
    ev("()=>{window.finish=t.task241('加载第4图 · demo.example',6)}")
    p.wait_for_timeout(1450)
    print('layout',geom,'after next task',status.inner_text())
    assert '第4图' in status.inner_text() and '1秒' in status.inner_text()
    assert geom[:3]==['rgb(229, 57, 53)','0px','rgba(0, 0, 0, 0)'] and 15<=geom[3]<=24 and geom[4]>=0 and geom[5]<=390 and geom[6]
    ev("finish('显示成功')")
    assert '失败' not in status.inner_text()
    status.wait_for(state='hidden',timeout=2800)
    assert ev('!t.timer() && !t.live241.size')
    ev("""()=>{const end=t.task241('加载第3图 · demo.example',6);end('加载失败，可重试',true)}""")
    status.wait_for(state='hidden',timeout=6000)
    assert ev("!t.timer() && t.history241.some(x=>x.includes('imagetwist.com'))")
    ev("()=>{window.finish=t.task241('加载第1图 · new.example',6)}")
    p.wait_for_function("document.querySelector('#gxt-progress241')?.textContent.includes('new.example')",timeout=1300)
    status.tap()
    assert '加载失败' in p.locator('#gxt230-dialog').inner_text()
    ev('finish()')
    assert not errors,errors
    ok('error expiry, idle restart, elapsed time, retained history and frameless red status above dock')
    b.close()
