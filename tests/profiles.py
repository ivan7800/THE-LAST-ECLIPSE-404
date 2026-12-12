from smoke import *
import subprocess
src=Path('src/main.js').read_text()+'\n'+Path('tests/harness.js').read_text()+'\n'+Path('tests/profiles.js').read_text()
bundle=subprocess.run(['../node_modules/.bin/esbuild','--bundle','--sourcefile=src/main.js'],input=src,text=True,cwd='src',capture_output=True,check=True).stdout
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile)
 t=b.pages[0];watch(t)
 t.route('**/eclipse.js',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
 t.add_init_script('window.requestAnimationFrame=()=>0');t.goto(url);t.evaluate('qa.setup()')
 print(t.evaluate('navigator.userAgent'))
 for i in [0,5,8]:
  for q in range(5):
   print(json.dumps(t.evaluate('qa.measure',[i,q])))
 result=t.evaluate('qa.restore()')
 print(result)
 assert result[:2]==[False,0] and result[2]>0
 assert not errors,errors
