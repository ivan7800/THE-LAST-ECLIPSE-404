from smoke import *
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile);t=b.pages[0];watch(t)
 t.goto(url);t.add_style_tag(content="""button,footer,#panel.home:after{display:none!important}.sigil{font-size:38px}#panel.home{background-position:center 9%}h1{font-size:8vw}.minor{font-size:23px}.subtitle{font-size:20px}#sheet{padding-top:45px!important}""")
 t.evaluate('document.fonts.ready.then(()=>true)')
 for w,h,name in [(1600,900,'portada'),(1600,560,'banner')]:
  t.set_viewport_size(dict(width=w,height=h));t.wait_for_timeout(600);t.screenshot(path='art/'+name+'.jpg',quality=96)
 assert not errors,errors
