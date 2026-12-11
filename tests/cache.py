from smoke import *
from shutil import copytree
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile,tempfile.TemporaryDirectory(dir='.') as tmp:
 path=Path(tmp).resolve()/'release'
 copytree('dist',path)
 addr=url.replace('/dist/',f'/{path.relative_to(Path.cwd())}/')
 b=browser(p,profile);t=b.pages[0];watch(t);t.goto(addr);assert not errors,errors;t.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 a=t.evaluate('caches.keys()');assert len(a)==1
 t.evaluate('caches.open("other-games").then(()=>true)')
 worker=path/'sw.js'
 worker.write_text(worker.read_text().replace("name=base+'","name=base+'next-"))
 t.evaluate('navigator.serviceWorker.getRegistration().then(r=>r.update()).then(()=>true)')
 t.wait_for_function('async()=>!!(await navigator.serviceWorker.getRegistration()).waiting')
 assert t.evaluate('caches.keys().then(a=>a.length)')==3
 t.goto('about:blank');t.wait_for_timeout(1700);t.goto(addr);assert not errors,errors;t.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 a=t.evaluate('caches.keys()');print('caches',a);assert len(a)==2 and 'other-games' in a and any('next-' in x for x in a)
 b.set_offline(True);t.reload();click(t,'Nueva partida');click(t,'Seguir al cuervo')
 t.wait_for_timeout(900);assert t.evaluate('!document.querySelector("#hud").hidden')
 print('offline after upgrade',errors);assert not errors
