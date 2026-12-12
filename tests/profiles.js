window.qa.measure = ([i, q]) => {
  o.quality = q
  o.effects = q ? 80 : 0
  o.mist = q ? 60 : 0
  let state = { ...fresh(), i, votes: Array(i).fill(0) }
  let start = performance.now()
  begin(state)
  let [, , gpu] = qa.shot(),
    g = view.web.getContext(),
    pixel = new Uint8Array(4)
  const sync = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, pixel)
  sync()
  let load = performance.now() - start,
    frames = []
  for (let j = 0; j < 4; j++) {
    if (j >= 2) {
      move(s, s, 0, 0.75)
      s.a += 0.13
    }
    let t = performance.now()
    draw()
    let submit = performance.now() - t
    sync()
    let { calls, triangles } = view.web.info.render
    frames.push([+submit.toFixed(1), +(performance.now() - t).toFixed(1), calls, triangles])
  }
  return { i, q, gpu, size: [g.drawingBufferWidth, g.drawingBufferHeight], load: Math.round(load), frames }
}
window.qa.restore = async () => {
  const g = view.web.getContext(),
    ext = g.getExtension('WEBGL_lose_context')
  if (!ext) throw Error('missing extension')
  const event = (k) => new Promise((r) => canvas.addEventListener(k, () => r(true), { once: true }))
  const lost = event('webglcontextlost')
  ext.loseContext()
  await lost
  if (active) throw Error('not paused')
  const restored = event('webglcontextrestored')
  await new Promise((r) => setTimeout(r, 500))
  ext.restoreContext()
  await restored
  resume()
  draw()
  return [g.isContextLost(), g.getError(), view.web.info.render.calls]
}
