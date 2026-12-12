// Appended only to the Playwright build. No runtime entry in dist.
import { walk } from '../tests/route.js'
window.qa = {
  setup() {
    usingPad = true
    o.difficulty = 0
    audio.unlock()
    begin(fresh())
  },
  region() {
    return s.i
  },
  info() {
    return [s, mode, goal(s)]
  },
  shot() {
    notice('')
    draw()
    let g = view.web.getContext()
    return [
      view.web.info.render.calls,
      view.web.info.render.triangles,
      g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),
    ]
  },
  pilot(id, n = 0) {
    if (!active) throw Error('Paused ' + mode)
    const a = walk(s, id)
    if (nearby()?.id !== id) throw Error('unreachable ' + id)
    if ((needsEye(s, id) || id === 'T') && !s.eye) action('eye')
    action('use')
    if (mode === 'dialog') buttons()[n].click()
    if (mode === 'dialog') buttons()[s.i === 7 && id !== 'P' ? 1 : 0].click()
    if (s.eye && active) action('eye')
    if (!validate(s)) throw Error('invalid ' + id)
    return [a, mode, s.i, goal(s), s.inside]
  },
  resolve() {
    let n = 0
    while (!s.open && n++ < 15) {
      const id = goal(s)
      this.pilot(id, s.i === 4 ? [1, 0, 2]['ACD'.indexOf(id)] : 0)
      if (s.inside && s.stage === 1) return 'paint'
    }
    if (!s.open) throw Error('puzzle ' + s.i)
    return 'open'
  },
  approach() {
    walk(s, 'B')
    move(s, s, 0, -2.4)
    s.a = Math.atan2(-s.x, 55 - s.y)
    s.pitch = 0.19
    this.shot()
  },
  story() {
    this.pilot('R')
    this.pilot('H')
    this.pilot('P')
    this.pilot('L')
    if (s.i % 2 === 0) this.pilot('T')
    return this.resolve()
  },
  vigil() {
    for (let id of vigils[s.i][1]) this.pilot(id)
    return s.songs.length
  },
  exit() {
    this.hour()
    this.pilot('B')
    if (s.i === 9) return mode
    this.pilot('X')
    return s.i
  },
  win(n) {
    this.hour()
    this.pilot('B', n)
    return [mode, sheet.querySelector('h2').textContent]
  },
  battle() {
    o.difficulty = 1
    begin(fresh())
    this.pilot('R')
    walk(s, 'C')
    s.a = 0
    mob.x = s.x
    mob.y = s.y + 1.1
    mob.timer = 0
    enemy(0.01, false, false)
    if (s.hp !== 100) throw Error('early damage')
    windup()
    let low = s.hp
    heal()
    combat = 0
    strike('heavy')
    combat = 0
    strike('hit')
    return [low, s.hp, mob === null]
  },
  pad() {
    const pad = { axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) }
    navigator.getGamepads = () => [pad]
    pad.buttons[9].pressed = true
    poll()
    pad.buttons[9].pressed = false
    poll()
    let a = mode
    pad.buttons[0].pressed = true
    poll()
    pad.buttons[0].pressed = false
    poll()
    return [a, mode]
  },
  fps() {
    return new Promise((done) => {
      let samples = [],
        start = performance.now(),
        last = start
      function tick(now) {
        samples.push(now - last)
        last = now
        if (samples.length === 18) done({ fps: 18000 / (now - start), intervals: samples })
        else requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  },
}
window.qa.otherEndings = function () {
  let out = []
  for (let share of [0, 9]) {
    this.setup()
    for (let i = 0; i < 10; i++) {
      if (this.story() === 'paint') this.resolve()
      this.hour()
      if (i < 9) {
        this.pilot('B', share ? 0 : 1)
        this.pilot('X')
      }
    }
    const last = structuredClone(s)
    for (let n = 0; n < endings(last).length; n++) {
      begin(structuredClone(last))
      out.push(this.win(n))
    }
  }
  return out
}
window.qa.returns = function () {
  this.setup()
  this.story()
  this.exit()
  this.pilot('R')
  this.pilot('L')
  this.pilot('D')
  const go = (dest) => {
    walk(s, 'H')
    mapPage()
    const road = buttons().find((b) => b.textContent.includes('Senda'))
    road.click()
    sheet.querySelectorAll('button')[dest].click()
    if (!active || s.i !== dest || !validate(s)) throw Error('Travel failed ' + dest)
  }
  go(0)
  this.pilot('R')
  if (s.atlas.echoes.length !== 1) throw Error('echo')
  s.hp = 44
  s.spell = 3
  strike('spell')
  if (s.hp !== 74) throw Error('recall')
  this.vigil()
  s.weapon = 3
  save()
  begin(store.read(0))
  go(1)
  if (s.stage !== 1 || s.votes.length !== 1 || s.weapon !== 3 || s.spell !== 3) throw Error('resume')
  o.difficulty = 1
  walk(s, 'C')
  mob.x = s.x
  mob.y = s.y + 1
  s.a = 0
  strike('hit')
  if (!(mob.fear > 0)) throw Error('staff')
  mob.alert = 3
  veil = 1
  enemy(0.01, false, true)
  if (mob.alert !== 0) throw Error('veil')
  veil = 0
  s.hp = 1
  mob.fear = 0
  mob.timer = 0
  enemy(0.01, false, false)
  windup()
  if (s.hp !== 85 || !validate(s)) throw Error('death')
  return [s.i, s.stage, s.atlas.echoes, s.hp]
}
window.qa.house = function (i, quality) {
  o.quality = quality
  o.effects = quality ? 80 : 0
  o.still = !quality
  o.flash = !quality
  begin({ ...fresh(), i, votes: Array(i).fill(0) })
  this.pilot('R')
  this.pilot('U')
  begin(store.read(0))
  this.pilot('V')
  walk(s, 'W')
  const q = mapFor(s).sites.W
  s.a = Math.atan2(q.x - s.x, q.y - s.y)
  s.pitch = 0.16
  return this.shot()
}
window.qa.verdict = function () {
  const i = s.i
  interact()
  buttons()[(cases[i][5] + 1) % 3].click()
  buttons()[0].click()
  buttons()[cases[i][5]].click()
  buttons()[i % 2].click()
  buttons()[0].click()
  if (i % 2 && nearby()?.id !== 'L') throw Error('passage')
  if (!active || !validate(s) || (!(i % 2) && mob)) throw Error('verdict')
  begin(store.read(0))
  if (s.houses[i] !== 4 + (i % 2) || (!(i % 2) && mob)) throw Error('lost choice')
  return s.houses[i]
}
window.qa.field = function () {
  const place = (i, level = 1) => {
    o.difficulty = level
    begin({ ...fresh(), read: true, i, votes: Array(i).fill(0) })
    mob.x = s.x
    mob.y = s.y + 1
  }
  for (const d of [1, 2]) {
    place(0, d)
    enemy(0.02, false, false)
    windup()
    if (s.hp !== (d === 1 ? 86 : 74)) throw Error('damage ' + d)
    action('lure')
    enemy(0.05, false, false)
    if (mob.lure <= 0) throw Error('decoy')
  }
  place(0)
  enemy(0.02, false, false)
  act.block = true
  windup()
  if (s.hp !== 97 || s.st !== 90) throw Error('guard')
  place(0)
  enemy(0.02, false, false)
  s.y = -2
  enemy(0.05, false, false)
  if (mob.wind || s.hp !== 100) throw Error('evade')
  place(2)
  s.eye = true
  enemy(0.01, false, false)
  if (mob.fear <= 0 || s.hp !== 100) throw Error('eye')
  place(6)
  enemy(0.05, false, false)
  if (s.hp !== 100) throw Error('watched')
  place(1)
  enemy(0.02, false, false)
  if (mob.alert <= 0) throw Error('hunt')
  s.x = 0
  s.y = -5
  for (let n = 0; n < 100; n++) enemy(0.05, false, true)
  if (mob.alert > 0 || !clear(s, mob.x, mob.y)) throw Error('lost target')
  place(7)
  mob.alert = 0
  mob.x = mob.home.x
  mob.y = mob.home.y
  enemy(0.05, false, true)
  if (!mob.hidden) throw Error('ambush')
  place(0)
  o.drag = true
  this.shot()
  return true
}
function windup() {
  if (!mob.wind || s.hp <= 0) throw Error('missing warning')
  for (let n = 0; n < 17 && mob.wind; n++) enemy(0.05, false, false)
}
window.qa.deck = function (i, q) {
  o.lang = i % 2
  this.house(i, q)
  this.verdict()
  walk(s, 'Z')
  const stairs = mapFor(s).tiles.find((t) => t.y === -30)
  s.x = stairs.x
  s.y = -32.7
  s.pitch = 0.14
  s.a = Math.PI
  if (!clear(s, s.x, s.y)) throw Error('stairs')
  return this.shot()
}
window.qa.rite = function () {
  const i = s.i
  for (const step of sequence(s)) {
    walk(s, step[0])
    hint()
    hint()
    if (tracking !== step[0]) throw Error('hint')
    const g = step.slice(1)
    s.eye = g === 'eye'
    if (g === 'back') s.a += Math.PI
    if (g === 'east') s.a = Math.PI / 2
    if (g === 'south') s.a = Math.PI
    if (g === 'north') s.a = 0
    if (g === 'west') s.a = -Math.PI / 2
    s.pitch = g === 'up' ? 0.8 : g === 'down' ? -0.8 : 0
    if (g === 'guard') key.add(bind.block)
    if (g === 'kneel') key.add(bind.sneak)
    for (let n = 0; n < 6; n++) update(0.05)
    const before = s.trials[i]
    action('use')
    if (s.trials[i] !== before + 1 || !validate(s)) throw Error('gesture ' + i + ' ' + step)
    buttons()[0].click()
    if (!active || !validate(s)) throw Error('resume')
    begin(store.read(0))
    if (s.trials[i] !== before + 1) throw Error('reload')
  }
  if (nearby()?.id !== 'H') throw Error('shortcut')
  o.lang = 0
  return s.trials[i]
}
window.qa.hour = function () {
  const i = s.i
  if (!waiting(s)) return
  if (goal(s) !== 'J') throw Error('petition')
  this.pilot('B')
  if (s.votes.length > i || !active) throw Error('premature vote')
  this.pilot('J')
  changeBank()
  if (!mob?.hunter) throw Error('hunter missing')
  for (const id of i % 2 ? 'SF' : 'FS') {
    if (id === 'S') action('eye')
    this.pilot(id)
  }
  if (goal(s) !== 'Y') throw Error('records ' + s.hours)
  walk(s, 'Y')
  action('use')
  const correct = hours[i][6]
  buttons()[(correct + 1) % 3].click()
  if (s.hours[i] !== 4 || !validate(s)) throw Error('incorrect answer')
  buttons()[0].click()
  buttons()[correct].click()
  buttons()[i % 2].click()
  buttons()[0].click()
  if (!active || goal(s) !== 'B' || s.hours[i] !== 5 + (i % 2) || !validate(s) || nearby()?.id !== 'B')
    throw Error('resolve')
}
window.qa.horizon = function (i, q) {
  o.quality = q
  o.effects = 88
  o.mist = 80
  o.still = false
  o.lang = 0
  o.difficulty = 0
  begin({ ...fresh(), i, votes: Array(i).fill(0) })
  if (this.story() === 'paint') this.resolve()
  this.pilot('J')
  changeBank()
  walk(s, i % 2 ? 'F' : 'S')
  const pt = path(s, mob, mapFor(s).sites.J)[0]
  s.x = mob.x + (pt.x - mob.x) * 0.84
  s.y = mob.y + (pt.y - mob.y) * 0.84
  if (!clear(s, s.x, s.y)) throw Error('hunter shot ' + i)
  s.a = Math.atan2(mob.x - s.x, mob.y - s.y)
  s.pitch = -0.085
  s.time = 3
  this.shot()
  return [i, s.x, s.y, mob.x, mob.y, dist(s, mob), mob.hunter]
}
window.qa.panorama = function () {
  s.x = 0
  s.y = 72
  s.a = 0
  s.pitch = 0.13
  if (!clear(s, s.x, s.y)) throw Error('bad position')
  return this.shot()
}
window.qa.predator = function () {
  const k = s.i % 5
  o.difficulty = 1
  const test = (cond) => {
    if (!cond) throw Error('hunter ' + k)
  }
  test(mob && mob.hunter && clear(s, mob.x, mob.y))
  test(sight(s, s, mob))
  s.eye = false
  step = elapsed + 1
  if (k === 0) {
    enemy(0.05, false, true)
    test(mob.alert <= 0)
    enemy(0.05, true, false)
    test(mob.rush && mob.alert > 0)
  } else if (k === 1) {
    enemy(0.05, false, false)
    test(mob.alert <= 0)
    s.eye = true
    enemy(0.05, false, false)
    test(mob.alert > 0)
  } else if (k === 2) {
    const point = { ...mob }
    enemy(0.05, false, false)
    test(dist(point, mob) === 0)
    s.a += Math.PI
    enemy(0.05, false, false)
    test(mob.alert > 0)
  } else if (k === 3) {
    enemy(0.05, false, true)
    test(mob.alert <= 0)
    enemy(0.05, false, false)
    test(mob.alert > 0)
    action('lure')
    test(mob.lure > 0)
  } else {
    s.ink = 65
    enemy(0.05, false, false)
    test(mob.alert > 0)
    act.block = true
    s.x += (mob.x - s.x) * 0.35
    s.y += (mob.y - s.y) * 0.35
    enemy(0.05, false, false)
    test(mob.fear > 0)
  }
  s.a = Math.atan2(mob.x - s.x, mob.y - s.y)
  s.x = mob.x - Math.sin(s.a) * 1.3
  s.y = mob.y - Math.cos(s.a) * 1.3
  test(clear(s, s.x, s.y))
  mob.hp = 1
  combat = 0
  s.st = 100
  strike('hit')
  test(!mob && act.fall.hunter && s.hunted.includes(s.i))
  act.fall.left = 0.31
  this.shot()
  begin(store.read(0))
  test(!mob && s.hours[s.i] === 1)
  return true
}
