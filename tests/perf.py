from smoke import *
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 b=browser(p,profile);t=b.pages[0];watch(t);t.goto(url)
 click(t,'Nueva partida');click(t,'Seguir al cuervo')
 for step in (0,1):
  t.wait_for_timeout(1000)
  perf=t.evaluate("""async()=>{let g=document.querySelector('canvas').getContext('webgl2'),hw=g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),now=()=>new Promise(r=>requestAnimationFrame(r)),t=await now(),a=[];for(let i=0;i<18;i++)a.push(await now());return {hardware:hw,version:navigator.userAgent,size:[g.drawingBufferWidth,g.drawingBufferHeight],fps:18000/(a[17]-t),times:a.map((x,i)=>+(x-(i?a[i-1]:t)).toFixed(2))}}""")
  print(json.dumps(perf))
  if not step:
   t.keyboard.press('Escape');click(t,'Opciones')
   for q in ['Medio','Alto','Ultra']:t.get_by_role('button',name='Gráficos　·　'+q).click(timeout=30000)
   click(t,'Volver');click(t,'Reanudar')
 assert not errors,errors
