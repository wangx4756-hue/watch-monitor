"""Real mobile Chromium DOM and downloads against controlled, offline galleries."""
from pathlib import Path
exec(Path('tests/mobile207.py').read_text().split('with sync_playwright()')[0])
script=script[:script.rindex('})();')]+"""window.w={previewCandidates,previewRoles221,gxt200PreviewList,gxt201PreviewData,gxt200PreviewControls,previewBackup222,restorePreview222};})();"""
def gallery(route):
    path=urlsplit(route.request.url).path
    hits.append(path)
    if path.startswith('/torrent/'):
        images='<img src="/uploader-logo.png">'+''.join(f'<a href="/frame{i}.jpg"><img alt="frame with logo watermark" src="/thumb{i}.jpg"></a>' for i in range(1,4))+'<img src="/contact-sheet.jpg">'
        route.fulfill(content_type='text/html',body='<div id="description">'+images+'</div>')
    elif path.endswith('.jpg'):
        h=1450 if 'sheet' in path else 450
        if path=='/broken.jpg':route.fulfill(status=503,body='down')
        else:route.fulfill(content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="{h}"/>')
    else:route.fulfill(content_type='text/html',body=html)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    p.set_default_timeout(6000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',gallery)
    p.goto('https://1337x.to/sort-search/demo/time/desc/1/')
    p.evaluate(SETUP,0)
    p.evaluate("""()=>store['gxt201-preview:1337x:101']={at:Date.now(),complete:2,linked205:true,sourceOrder207:true,
       images:['uploader-logo.png','frame1.jpg','frame2.jpg','frame3.jpg'].map(n=>({src:location.origin+'/'+n})),
       preferred:location.origin+'/frame2.jpg'}""")
    p.add_script_tag(content=script)
    row=p.locator('tr').first
    row.locator('td.name a').first.tap()
    g=row.locator('.gxt-preview-gallery')
    g.locator('img').wait_for()
    p.wait_for_function("document.querySelector('.gxt-preview-gallery img').src.endsWith('frame2.jpg')")
    for n,name in [(4,'contact-sheet'),(1,'frame1'),(3,'frame3'),(2,'frame2')]:
        g.locator('[data-gxt-slot="%s"]'%n).tap()
        p.wait_for_function("name=>document.querySelector('.gxt-preview-gallery img').currentSrc.endsWith(name+'.jpg')",arg=name)
    assert not any('logo' in x or 'thumb' in x for x in hits),hits
    assert hits.count('/torrent/101/demo/')==1,hits
    print('PASS stale 1337x cache, logo, watermarked frames, embedded fifth sheet, calibration and one-tap switches')
    p.evaluate("""()=>{
      const item={source:'1337x',url:location.origin+'/torrent/232/demo/'};
      const get=names=>{
        const doc=new DOMParser().parseFromString('<div id="description">'+names.map(n=>'<img src="/'+n+'.jpg">').join('')+'</div>','text/html');
        const list=w.gxt200PreviewList(w.previewCandidates(doc,item.url));
        return w.previewRoles221(list,item).map(i=>list[i]?.src.split('/').pop().split('.')[0]).join(',');
      };
      for(const [names,expect] of [
        [['frame1','collage','cover','frame2','frame3'],'cover,frame1,frame2,collage'],
        [['placeholder','avatar','frame1','frame1','ad','frame2','frame3','frame4'],'frame1,frame2,frame3,frame4'],
        [[...Array.from({length:60},(_,i)=>'frame'+i),'sheet'],'frame0,frame1,frame2,sheet']]){
        if(get(names)!==expect)throw Error(get(names)+' != '+expect);
      }
    }""")
    assert not errors,errors
    print('PASS early sheet, late sheet 61, spare single, cover priority, duplicate and placeholder filtering')
    browser.close()
