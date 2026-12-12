from smoke import *
import subprocess
src=Path('src/main.js').read_text()+'\n'+Path('tests/harness.js').read_text()
bundle=subprocess.run(['../node_modules/.bin/esbuild','--bundle','--sourcefile=src/main.js'],input=src,text=True,cwd='src',capture_output=True,check=True).stdout
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile)
 t=b.pages[0];watch(t)
 t.route('**/eclipse.js',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
 t.add_init_script('window.requestAnimationFrame=()=>0');t.goto(url);t.evaluate('qa.setup()')
 for i in range(10):
  print('hunter',t.evaluate('i=>qa.horizon(i,i%2?3:4)',i))
  save(t,'hunter-%02d'%(i+1))
  assert t.evaluate('qa.predator()')
  t.evaluate('qa.panorama()')
  save(t,'north-%02d'%(i+1))
  assert not errors,errors
