export function soundtrack(o) {
  let ctx,
    buf,
    track,
    index = -1,
    wind,
    music,
    air,
    fx,
    voices
  function levels() {
    if (!ctx) return
    for (let [n, v] of [
      [music, o.music * 0.0045],
      [air, o.air * 0.002],
      [voices, o.voices * 0.003],
      [fx, o.fx * 0.003],
    ])
      n.gain.setTargetAtTime(v, ctx.currentTime, 0.08)
  }
  function unlock() {
    if (!ctx) {
      ctx = new AudioContext()
      ;[music, air, fx, voices] = [1, 2, 3, 4].map(() => {
        let a = ctx.createGain()
        a.connect(ctx.destination)
        return a
      })
      buf = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate)
      let a = buf.getChannelData(0)
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
      let n = ctx.createBufferSource()
      n.buffer = buf
      n.loop = true
      wind = ctx.createBiquadFilter()
      wind.type = 'lowpass'
      wind.Q.value = 2
      n.connect(wind).connect(air)
      n.start()
      levels()
    }
    if (ctx.state === 'suspended') ctx.resume()
  }
  function play(i) {
    if (!ctx || index === i) return
    index = i
    let t = ctx.currentTime
    if (track) {
      track.vol.gain.setTargetAtTime(0, t, 0.33)
      let old = track
      setTimeout(() => {
        old.el.pause()
        old.el.removeAttribute('src')
        old.src.disconnect()
        old.vol.disconnect()
      }, 1700)
    }
    let el = new Audio(window.tleScore?.[i] ?? './media/' + i + '.mp3')
    el.loop = true
    let src = ctx.createMediaElementSource(el),
      vol = ctx.createGain()
    src.connect(vol).connect(music)
    vol.gain.value = 0
    vol.gain.setTargetAtTime(1, t, 0.63)
    el.play().catch(() => {})
    track = { el, src, vol }
    wind.frequency.setTargetAtTime(
      [350, 670, 230, 1100, 770, 185, 550, 300, 480, 220, 780, 150, 310][i],
      t,
      0.6,
    )
  }
  function sound(id, pan = 0) {
    if (!ctx) return
    const def = {
      call0: [104, 0.62, 0.34, 2],
      call1: [610, 0.52, 0.28, 1],
      call2: [392, 0.76, 0.21, 2],
      call3: [147, 0.44, 0.38, 0],
      call4: [82, 0.68, 0.36, 2],
      step: [92, 0.17, 0.27, 1],
      soil: [370, 0.19, 0.33, 1],
      blade: [1140, 0.28, 0.45, 1],
      hurt: [57, 0.6, 0.54, 0],
      click: [450, 0.15, 0.13, 0],
      bell: [196, 2.4, 0.33, 0],
      high: [294, 1.8, 0.31, 0],
      low: [130, 3, 0.43, 0],
      eye: [659, 1, 0.19, 0],
      raven: [510, 0.51, 0.34, 2],
      gate: [88, 2.4, 0.51, 1],
      ghost: [240, 3, 0.23, 2],
      heal: [392, 1, 0.24, 0],
    }
    let [f, d, a, n] = def[id] || def.click,
      t = ctx.currentTime
    let g = ctx.createGain(),
      p = ctx.createStereoPanner()
    p.pan.value = Math.min(1, Math.max(-1, pan))
    g.connect(p).connect(id === 'ghost' || id === 'raven' ? voices : fx)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(a, t + 0.018)
    g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    if (n === 1) {
      let l = ctx.createBiquadFilter(),
        b = ctx.createBufferSource()
      l.type = 'lowpass'
      l.frequency.value = f * 2
      l.Q.value = 5
      b.buffer = buf
      b.connect(l).connect(g)
      b.start(t, Math.random())
      b.stop(t + d)
    } else
      for (let r of n === 2 ? [0.48, 0.53, 1.05, 1.17] : [1, 1.5, 2.008]) {
        let b = ctx.createOscillator()
        b.type = n === 2 ? 'triangle' : 'sine'
        b.frequency.value = f * r
        b.frequency.exponentialRampToValueAtTime(f * r * (n === 2 ? 0.52 : 1.003), t + d)
        b.connect(g)
        b.start()
        b.stop(t + d)
      }
  }
  return { unlock, play, sound, levels }
}
