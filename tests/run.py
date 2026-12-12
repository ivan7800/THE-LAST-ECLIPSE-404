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
  assert t.evaluate('qa.region()')==i
  print('region',i+1,t.evaluate('qa.shot()'))
  save(t,'region-%02d'%(i+1))
  
  print(t.evaluate('qa.story()'))
  if i==6:
   t.evaluate('qa.shot()');save(t,'inside')
   assert t.evaluate('qa.resolve()')=='open'
  assert t.evaluate('qa.vigil()')==i+1
  t.evaluate('qa.approach()')
  save(t,'boss-%02d'%(i+1))
  if i!=9:print('next',t.evaluate('qa.exit()'))
  else:
   out=t.evaluate('qa.win(1)');print(out);assert out[0]=='end';save(t,'final')
 battle=t.evaluate('qa.battle()');print('battle',battle);assert battle==[86,100,True]
 pad=t.evaluate('qa.pad()');print('pad',pad);assert pad==['pause','play']
 print('errors',errors);assert not errors
 outcomes=t.evaluate('qa.otherEndings()')
 print('outcomes',outcomes)
 assert len(set(x[1] for x in outcomes))==5 and all(x[0]=='end' for x in outcomes)
 assert not errors,errors
 assert t.evaluate('qa.returns()')==[1,1,[0],85];print('return, echo, recall, staff, stealth and death OK');assert not errors,errors
 for i in range(10):
  print('house',i,t.evaluate('i=>qa.house(i, i%3===0?0:2)',i))
  save(t,'house-%02d'%(i+1))
  assert t.evaluate('qa.verdict()')==4+i%2
 assert not errors,errors
 assert t.evaluate('qa.field()')
 t.wait_for_timeout(350)
 t.mouse.move(400,300);t.mouse.down();t.mouse.move(460,302,steps=6);t.mouse.up()
 assert t.evaluate('qa.info()[0].a>0')
 print('mouse drag, two difficulties, decoy, eye, pursuit, ambush and loss OK')
 assert not errors,errors
