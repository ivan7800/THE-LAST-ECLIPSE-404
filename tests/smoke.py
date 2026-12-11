from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
import os,json,tempfile,time
from pathlib import Path
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/dist/'
errors=[]
def watch(t):
 t.on("pageerror",lambda e: errors.append(str(e)))
 t.on("console",lambda e: errors.append(e.text[:400]) if e.type=='error' else None)
 t.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
def browser(p,profile):
 return p.chromium.launch_persistent_context(profile,executable_path=os.getenv('CHROME') or None,args=args,viewport={'width':1280,'height':720})
def click(t,label):
 t.get_by_role('button',name=label,exact=True).click(timeout=30000)
def save(t,name):
 t.wait_for_timeout(650)
 t.screenshot(path='art/'+name+'.jpg',quality=93)
if __name__=='__main__':
 with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
  b=browser(p,profile)
  t=b.pages[0];watch(t);t.goto(url);t.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  save(t,'menu')
  click(t,'Nueva partida');click(t,'Seguir al cuervo')
  save(t,'inicio')
  t.keyboard.down('w');t.wait_for_timeout(1450);t.keyboard.up('w')
  print('position',t.evaluate("document.querySelector('#north').textContent"))
  t.keyboard.press('j');save(t,'diario');t.keyboard.press('Escape')
  t.keyboard.press('m');save(t,'mapa');t.keyboard.press('Escape')
  t.keyboard.press('i');save(t,'inventario');t.keyboard.press('Escape')
  t.keyboard.press('Escape');t.wait_for_timeout(200)
  print(t.locator('body').inner_text()[:320])
  click(t,'Guardar partida');click(t,'Ranura 1　Vacía')
  print('saved',t.evaluate('localStorage.getItem("tle404-v3-1")'))
  b.close()
  b=browser(p,profile);t=b.pages[0];watch(t);t.goto(url);click(t,'Continuar');t.wait_for_timeout(600)
  assert t.evaluate('!document.querySelector("#hud").hidden')
  print('reopen ok',t.locator('#north').inner_text())
  b.set_offline(True);t.reload();t.wait_for_timeout(500);print('offline',t.title())
  click(t,'EN · English');click(t,'Continue');t.wait_for_timeout(800)
  print(t.locator('body').inner_text()[:360]);print('Errors',errors);assert not errors
