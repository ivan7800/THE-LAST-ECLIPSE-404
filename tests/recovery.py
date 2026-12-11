from smoke import *
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile);t=b.pages[0];watch(t);t.goto(url)
 for w,h in [(1280,800),(1920,1080),(960,540),(390,844)]:
  t.set_viewport_size(dict(width=w,height=h));t.wait_for_timeout(350)
  print('menu',w,h,t.evaluate('Array.from(document.querySelectorAll("button")).every(el=>el.getBoundingClientRect().right<=innerWidth)'))
 t.set_viewport_size(dict(width=1280,height=720))
 click(t,'Nueva partida');click(t,'Seguir al cuervo');t.wait_for_timeout(700)
 t.keyboard.press('Escape');click(t,'Guardar partida')
 with t.expect_download(timeout=7000) as down:click(t,'Exportar JSON')
 data=json.loads(Path(down.value.path()).read_text())
 assert data['v']==3
 def upload(a):
  t.locator('#file').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(a).encode()})
  t.wait_for_timeout(600)
 auto=t.evaluate('localStorage.getItem("tle404-v3-0")')
 upload(dict(data,x=555));assert t.evaluate('localStorage.getItem("tle404-v3-0")')==auto
 assert 'inválido' in t.locator('#msg').inner_text()
 upload(data);click(t,'Importar');t.wait_for_timeout(600)
 t.keyboard.press('Escape');t.wait_for_timeout(400)
 t.evaluate('localStorage.setItem("tle404-v3-0","invalid")');t.reload()
 click(t,'Continuar');t.wait_for_timeout(700)
 assert t.evaluate('!document.querySelector("#hud").hidden')
 print('export import invalid backup ok',errors);assert not errors
