from smoke import *
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile);t=b.pages[0];watch(t);b.set_offline(True)
 t.add_init_script('window.nodes=[];const add=AudioContext.prototype.createMediaElementSource;AudioContext.prototype.createMediaElementSource=function(el){nodes.push(el);return add.call(this,el)}')
 t.goto(Path('THE-LAST-ECLIPSE-404-beta.html').resolve().as_uri())
 click(t,'Nueva partida');click(t,'Seguir al cuervo')
 t.wait_for_timeout(2100);print('portable',t.locator('body').inner_text()[:300])
 print(t.evaluate('nodes.map(a=>[a.readyState,a.currentTime])'))
 assert t.evaluate('nodes.at(-1).currentTime>0&&!document.querySelector("#hud").hidden')
 print(errors);assert not errors
