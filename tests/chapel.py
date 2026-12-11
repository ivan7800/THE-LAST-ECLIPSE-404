from smoke import *
import subprocess
src=Path('src/main.js').read_text()+'\n'+Path('tests/harness.js').read_text()+"""
window.example=()=>{
 qa.setup();qa.story();o.quality=3
 walk(s,'1');s.pitch=.28;draw()
}
"""
bundle=subprocess.run(['../node_modules/.bin/esbuild','--bundle'],input=src,text=True,cwd='src',capture_output=True,check=True).stdout
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile)
 t=b.pages[0];watch(t)
 t.route('**/eclipse.js',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
 t.add_init_script('window.requestAnimationFrame=()=>0');t.goto(url);t.evaluate('example()')
 save(t,'vigilia')
 print(errors);assert not errors
