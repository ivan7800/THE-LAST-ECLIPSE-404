import { districts, waiting, hourGoal } from './hours.js'
import { decks, rites } from './terraces.js'
import { wings } from './houses.js'
import { unlockedSpells } from './echoes.js'
import { vigils } from './vigils.js'
// North is positive y. Renderer uses (x, height, -y).
export const U = 5,
  ids = 'RACDHLTBXP123UVWKNZJFSY'
const plans = [
  '....@.... ...++H... .A.+R+... .+.+++... .+++.+..T ..L..++++ ...C.+... ...+++D.. ....+....',
  '....@.... ..++R++.. ..+.H.+.. ..A+++D.. ..+.+++.. .L++++++. ..+.+.+.. ..++C++.. ....+....',
  '....@.... ....R.... .T+++++H. ..+...+.. ..C...A.. ..+...+.. ..++D++.. ....+..L. ....++++.',
  '....@.... ..++R+... ..+..+.L. .+A..+.+. .++..H++. ..+...+.. ..+++.+.. ....C+++D ....+....',
  '....@.... ...+R+... ...+.+... .A++.++D. .+..H..+. .+++++++. ...+.+... .L++C++T. ....+....',
  '....@.... ....R.... .C+++.... ...++++L. .....+... ..A..++H. ..+...+.. ..++++D.. ....+....',
  '....@.... ..++R++.. ..+...+.. ..++H++.. ..+.A.+.. .L+++++T. ..+.+.+.. ..C+++D.. ....+....',
  '....@.... ...+R+... .+++++++. .+..H..+. .D.+++.C. .+..A..+. .+++++++. ...+.+.L. ...+++...',
  '....@.... .+++R+++. .+..+..+. .A..H..D. .+..+..+. .+++C+++. .L..+..T. ....+.... ....+....',
  '....@.... ....R.... ...+++... ..++H++.. .A+++++C. ..+++++.. ...+.+... ..L+D++.. ....+....',
]
export function layout(i, inside = false) {
  const rows = (
    inside
      ? '....@.... ....R.... ....+.... ....H.... ..++A++.. ..+...+.. .+D..+C+. ..+++++.. ....+....'
      : plans[i]
  ).split(' ')
  if (!inside) {
    const [x, y] = [
      [-15, 20],
      [15, 25],
      [-10, 30],
      [15, 15],
      [-15, 20],
      [-10, 35],
      [10, 20],
      [-15, 30],
      [15, 20],
      [10, 35],
    ][i]
    const row = rows[y / U],
      j = x / U + 4
    rows[y / U] = row.slice(0, j) + 'P' + row.slice(j + 1)
  }
  rows.push('....G....', '...+++...', '...+B+...', '...+++...', '....X....')
  if (!inside) {
    const paths = [
      ['1+++++++2', '.+.+++.+.', '.3.+++...'],
      ['.1.+++..3', '.+++B++++', '...+++.2.'],
      ['.1+++++2.', '.+.+++.+.', '.+.++++3.'],
      ['1+.+++++3', '.+.+++...', '.2++++...'],
      ['...+++++1', '2+++B+..+', '...+++++3'],
      ['1+++++..2', '...+++..+', '...++++3+'],
      ['.2++++...', '...+++...', '1+++++++3'],
      ['3+.+++.+1', '.+.+++.+.', '.+2+++++.'],
      ['..1+++++2', '...+++..+', '...+++++3'],
      ['.1+++++2.', '.+.+++.+.', '.++++++3.'],
    ][i]
    for (let n = 0; n < 3; n++)
      rows[10 + n] = n === 1 ? paths[n].slice(0, 4) + 'B' + paths[n].slice(5) : paths[n]
  }
  if (!inside) rows.push(...districts[i])
  const offset = inside ? 0 : wings[i].length + decks[i].length
  if (!inside) rows.unshift(...decks[i], ...wings[i])
  const sites = {},
    tiles = []
  rows.forEach((s, y) =>
    [...s].forEach((id, j) => {
      if (id !== '.') {
        const t = { x: (j - 4) * U, y: (y - offset) * U, id }
        tiles.push(t)
        if (id !== '+') sites[id] = t
      }
    }),
  )
  const has = (x, y) => {
    const a = rows[Math.round(y / U) + offset]?.[Math.round(x / U) + 4]
    return !!a && a !== '.'
  }
  return { offset, rows, sites, tiles, has }
}
export const maps = plans.map((_, i) => layout(i)),
  paint = layout(6, true)
export const mapFor = (s) => (s.inside ? paint : maps[s.i])
export const clamp = (a, b, c) => Math.min(c, Math.max(a, b)),
  dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y)
export const height = (y) => (y < 0 ? clamp((-y - 27.5) * 0.6, 0, 3) : clamp((y - 42.5) * 0.4, 0, 2))
export function fresh() {
  return {
    v: 3,
    hours: Array(10).fill(0),
    hunted: [],
    trials: Array(10).fill(0),
    houses: Array(10).fill(0),
    atlas: { version: 1, rooms: {}, echoes: [] },
    songs: [],
    beat: 0,
    i: 0,
    x: 0,
    y: 0,
    a: 0,
    pitch: 0,
    hp: 100,
    st: 100,
    ink: 0,
    flask: 3,
    eye: false,
    inside: false,
    read: false,
    open: false,
    stage: 0,
    dials: [0, 0, 0],
    mem: [],
    spell: 0,
    haunts: [],
    letters: [],
    debts: [0, 0, 0, 0, 0],
    seals: [],
    votes: [],
    seen: [],
    slain: [],
    rest: false,
    time: 0,
    weapon: 0,
  }
}
export const set = (s) => [...new Set(s)]
const fields = ['read', 'open', 'stage', 'dials', 'rest', 'beat']
function snapshot(s) {
  return Object.fromEntries(fields.map((k) => [k, k === 'dials' ? [...s.dials] : s[k]]))
}
function restored(i) {
  return {
    open: true,
    read: true,
    stage: orders[i]?.length || 0,
    rest: false,
    beat: 0,
    dials: i === 2 ? [2, 1, 3] : [4, 7, 8].includes(i) ? [1, 1, 1] : [0, 0, 0],
  }
}
export const frontier = (s) => Math.max(s.i, ...Object.keys(s.atlas.rooms).map(Number))
export function travel(s, i) {
  if (s.inside || !Number.isInteger(i) || i < 0 || i > frontier(s) || i === s.i) return null
  return changeRegion(s, i, s.atlas.rooms[i] || restored(i))
}
function changeRegion(s, i, local) {
  const rooms = { ...s.atlas.rooms, [s.i]: snapshot(s) }
  delete rooms[i]
  return {
    ...s,
    ...snapshot(local),
    atlas: { ...s.atlas, rooms },
    i,
    x: 0,
    y: 0,
    a: 0,
    pitch: 0,
    inside: false,
    eye: false,
  }
}
export function next(s) {
  if (s.i >= 9 || s.votes.length <= s.i) return null
  return (
    travel(s, s.i + 1) ||
    changeRegion({ ...s, flask: Math.max(s.flask, 2), hp: Math.max(65, s.hp) }, s.i + 1, fresh())
  )
}
export function clear(s, x, y, body = true) {
  const m = mapFor(s)
  if (!Number.isFinite(x + y) || (!s.open && y > 44.3)) return false
  if (s.i === 1 && s.stage === 1 && Math.abs(x) < 2.55 && Math.abs(y - 22.5) < 0.46) return false
  for (const u of [-0.36, 0.36]) for (const v of [-0.36, 0.36]) if (!m.has(x + u, y + v)) return false
  if (body)
    for (const t of Object.values(m.sites))
      if (ids.includes(t.id) && Math.hypot(t.x - x, t.y - y) < (t.id === 'B' ? 1.24 : 0.76)) return false
  return true
}
export function move(s, p, dx, dy) {
  const n = Math.ceil(Math.hypot(dx, dy) / 0.18)
  if (n > 200 || !Number.isFinite(n)) return
  for (let j = 0; j < n; j++) {
    if (clear(s, p.x + dx / n, p.y)) p.x += dx / n
    if (clear(s, p.x, p.y + dy / n)) p.y += dy / n
  }
}
export function sight(s, p, q) {
  let n = Math.ceil(dist(p, q) * 3)
  for (let j = 1; j < n; j++)
    if (!clear(s, p.x + ((q.x - p.x) * j) / n, p.y + ((q.y - p.y) * j) / n, false)) return false
  return true
}
export function path(s, p, q) {
  let m = mapFor(s),
    idx = (v) => [Math.round(v.x / U), Math.round(v.y / U)],
    goal = String(idx(q)),
    queue = [[...idx(p), []]],
    hit = new Set()
  while (queue.length) {
    let [x, y, a] = queue.shift(),
      k = x + ',' + y
    if (hit.has(k)) continue
    if (k === goal) return [...a, q]
    hit.add(k)
    for (const [u, v] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ]) {
      let X = (x + u) * U,
        Y = (y + v) * U
      if (clear(s, X, Y, false) && clear(s, X - (u * U) / 2, Y - (v * U) / 2, false))
        queue.push([x + u, y + v, [...a, { x: X, y: Y }]])
    }
  }
  return [q]
}
export const orders = ['ACD', 'DAC', '', 'ACD', '', 'DAC', 'ACDA', '', '', 'ACD']
export function goal(s) {
  if (!s.read) return 'R'
  if (waiting(s)) return hourGoal(s)
  if (s.open) return s.votes.length > s.i ? 'X' : 'B'
  if (orders[s.i]) return orders[s.i][s.stage]
  if (s.i === 2) return 'ACD'[s.dials.findIndex((a, i) => a !== [2, 1, 3][i])]
  if (s.i === 8) return 'ACD'[[0, 2, 1].find((i) => !s.dials[i]) === 2 ? 1 : !s.dials[0] ? 0 : 2]
  return 'ACD'[s.dials.indexOf(0)] || 'C'
}
export const needsEye = (s, id) =>
  (s.i === 0 && id === 'A') || (s.i === 5 && id === 'A') || (s.i === 9 && id === 'D')
export const answer = [
  [1, 0, 2],
  [2, 1, 0],
  [0, 2, 1],
]
export const questions = [
  [
    ['Hablar|Speak', 'Callar|Remain silent', 'Cantar|Sing'],
    ['Reflejo|Reflection', 'Sangre|Blood', 'Vino|Wine'],
    ['Vela', 'Enna', 'Iria'],
  ],
  [
    ['Azul|Blue', 'Verde|Green', 'Rojo|Red'],
    ['Cuervo|Raven', 'Ciervo|Stag', 'Lobo|Wolf'],
    ['Paso rojo|Red pass', 'Paso verde|Green pass', 'Paso azul|Blue pass'],
  ],
  [['Enna', 'Mael', 'Vela']],
]
export function puzzle(s, id, opt = -1) {
  let j = 'ACD'.indexOf(id),
    i = s.i
  if (!s.read || s.open || j < 0) return 'wait'
  if (needsEye(s, id) && !s.eye) return 'eye'
  if (i === 2) {
    s.dials[j] = (s.dials[j] + 1) % 4
    s.open = s.dials.join('') === '213'
  } else if (i === 8) {
    for (let k of [[0, 1], [1, 2], [1]][j]) s.dials[k] ^= 1
    s.open = s.dials.every(Boolean)
  } else if (i === 4) {
    if (opt !== answer[0][j]) return 'wrong'
    s.dials[j] = 1
    s.open = s.dials.every(Boolean)
  } else if (i === 7) {
    s.dials[j] = 1
    if (s.dials.every(Boolean)) {
      if (opt === -1) return 'accuse'
      if (opt !== 1) return 'wrong'
      s.open = true
    }
  } else {
    if (i === 6 && s.inside && id === 'D' && s.stage === 1) {
      s.dials[2] = 1
      return 'ok'
    }
    if (orders[i][s.stage] !== id) {
      if (i === 1) s.stage = id === 'D' ? 1 : 0
      return 'wrong'
    }
    if (i === 3 && j === 2 && opt !== 0) return 'wrong'
    if (i === 6 && id === 'A') {
      s.inside = !s.inside
      s.x = 0
      s.y = 18.6
      s.a = s.inside ? 0 : Math.PI
    }
    s.stage++
    if (i === 6 && s.stage === 2 && s.dials[2]) s.stage = 3
    s.open = s.stage === orders[i].length
  }
  return s.open ? 'open' : 'ok'
}
export function endings(s) {
  const share = s.votes.filter((v) => v === 0).length
  return [
    share <= 4,
    share >= 4,
    share <= 3 && s.seals.length >= 2,
    s.ink >= 55 || share === 0,
    share >= 6 && s.seals.length === 5 && s.mem.length === 10,
  ].flatMap((b, i) => (b ? [i] : []))
}
export function validate(s) {
  if (s?.v === 3 && !('songs' in s) && !('beat' in s)) {
    s.songs = []
    s.beat = 0
  }
  if (s?.v === 3 && !('atlas' in s)) s.atlas = fresh().atlas
  if (s?.v === 3 && !('hours' in s) && !('hunted' in s)) {
    s.hours = Array(10).fill(0)
    s.hunted = []
  }
  if (s?.v === 3 && !('trials' in s)) s.trials = Array(10).fill(0)
  if (s?.v === 3 && !('houses' in s)) s.houses = Array(10).fill(0)
  if (!s || s.v !== 3 || Object.keys(s).sort().join() !== Object.keys(fresh()).sort().join()) return false
  const atlas = s.atlas
  if (
    atlas?.version !== 1 ||
    !atlas.rooms ||
    typeof atlas.rooms !== 'object' ||
    Array.isArray(atlas.rooms) ||
    !Array.isArray(atlas.echoes) ||
    Object.keys(atlas).length !== 3
  )
    return false
  let keys = Object.keys(atlas.rooms)
  if (keys.some((k) => !/^\d$/.test(k) || +k === s.i) || !Number.isInteger(s.i)) return false
  const high = frontier(s)
  if (
    !Array.isArray(s.hours) ||
    s.hours.length !== 10 ||
    s.hours.some(
      (n, i) =>
        !Number.isInteger(n) ||
        n < 0 ||
        n > 6 ||
        (n && (i > high || !(s.i === i ? s : (atlas.rooms[i] ?? restored(i))).open)),
    ) ||
    !Array.isArray(s.hunted) ||
    s.hunted.length > 10 ||
    set(s.hunted).length !== s.hunted.length ||
    s.hunted.some(
      (i) =>
        !Number.isInteger(i) || i < 0 || i > high || !(s.i === i ? s : (atlas.rooms[i] ?? restored(i))).open,
    ) ||
    !Array.isArray(s.houses) ||
    s.houses.length !== 10 ||
    !Array.isArray(s.trials) ||
    s.trials.length !== 10 ||
    s.trials.some(
      (n, i) => !Number.isInteger(n) || n < 0 || n > rites[i][1].split(' ').length || (n && s.houses[i] < 4),
    ) ||
    s.houses.some((x, i) => !Number.isInteger(x) || x < 0 || x > 5 || (i > high && x))
  )
    return false
  if (
    atlas.echoes.length > 9 ||
    set(atlas.echoes).length !== atlas.echoes.length ||
    atlas.echoes.some(
      (i) => !Number.isInteger(i) || i < 0 || i >= high || !Array.isArray(s.mem) || !s.mem.includes(i + 1),
    )
  )
    return false
  if (s.i < high && !s.open) return false
  for (const k of keys) {
    const room = atlas.rooms[k]
    if (
      !room ||
      Object.keys(room).sort().join() !== [...fields].sort().join() ||
      (+k < high && !room.open) ||
      !validateLocal({ ...room, i: +k, inside: false }, s.songs)
    )
      return false
  }
  const int = (x, n) => Number.isInteger(x) && x >= 0 && x <= n
  if (
    !int(s.i, 9) ||
    !Array.isArray(s.songs) ||
    s.songs.length > 10 ||
    new Set(s.songs).size !== s.songs.length ||
    s.songs.some((x) => !int(x, high)) ||
    !int(s.beat, vigils[s.i][1].length - 1) ||
    (s.beat && (!s.open || s.songs.includes(s.i)))
  )
    return false
  if (
    !int(s.i, 9) ||
    !int(s.stage, 4) ||
    !int(s.weapon, 3) ||
    (s.weapon === 3 && !s.songs.length) ||
    !int(s.flask, 5)
  )
    return false
  for (const k of ['eye', 'inside', 'read', 'open', 'rest']) if (typeof s[k] !== 'boolean') return false
  for (let k of ['hp', 'ink', 'st', 'time', 'a', 'pitch', 'x', 'y'])
    if (!Number.isFinite(s[k]) || Math.abs(s[k]) > 1e8) return false
  if (
    s.hp <= 0 ||
    s.hp > 100 ||
    s.ink < 0 ||
    s.ink > 100 ||
    s.st < 0 ||
    s.st > 100 ||
    s.time < 0 ||
    Math.abs(s.pitch) > 1.4
  )
    return false
  for (let k of ['mem', 'haunts', 'letters', 'seals', 'seen', 'slain', 'votes', 'dials', 'debts']) {
    let a = s[k]
    if (
      !Array.isArray(a) ||
      a.length > 10 ||
      !a.every((x) => int(x, k === 'votes' ? 1 : k === 'dials' ? 3 : k === 'debts' ? 2 : high))
    )
      return false
    if (!['votes', 'dials', 'debts'].includes(k) && set(a).length !== a.length) return false
  }
  if (!unlockedSpells(s).includes(s.spell)) return false
  if (
    s.debts.length !== 5 ||
    s.debts.some((d, i) => d && (!s.letters.includes(2 * i) || !s.letters.includes(2 * i + 1)))
  )
    return false
  if (
    s.seals.some((i) => i % 2) ||
    s.dials.length !== 3 ||
    s.votes.length < high ||
    s.votes.length > high + Number((s.i === high ? s : s.atlas.rooms[high]).open && high < 9)
  )
    return false
  return validateLocal(s, s.songs) && clear(s, s.x, s.y) && !!goal(s)
}
function validateLocal(s, songs) {
  if (
    !Array.isArray(songs) ||
    !Array.isArray(s.dials) ||
    s.dials.length !== 3 ||
    s.dials.some((x) => !Number.isInteger(x) || x < 0 || x > 3) ||
    !Number.isInteger(s.stage) ||
    s.stage < 0 ||
    s.stage > (orders[s.i]?.length || 0) ||
    !Number.isInteger(s.beat) ||
    s.beat < 0 ||
    s.beat >= vigils[s.i][1].length ||
    (s.beat && (!s.open || songs.includes(s.i)))
  )
    return false
  if (['read', 'open', 'rest'].some((k) => typeof s[k] !== 'boolean')) return false
  if ((s.open && !s.read) || s.inside !== (s.i === 6 && s.stage > 0 && s.stage < 4)) return false
  if (orders[s.i] && s.open !== (s.stage === orders[s.i].length)) return false
  if (s.i === 7 && s.open && !s.dials.every(Boolean)) return false
  if ((!orders[s.i] && s.stage !== 0) || (s.i === 2 && s.open !== (s.dials.join('') === '213'))) return false
  if (
    [4, 7, 8].includes(s.i) &&
    (s.dials.some((x) => x > 1) || (s.i !== 7 && s.open !== s.dials.every(Boolean)))
  )
    return false
  return true
}
export function vault(storage) {
  const key = (i) => 'tle404-v3-' + i
  function read(i) {
    for (let k of [key(i), key(i) + '.bak'])
      try {
        let s = JSON.parse(storage.getItem(k))
        if (validate(s)) return s
      } catch {}
    return null
  }
  function write(i, s) {
    if (!validate(s)) return false
    try {
      let old = read(i)
      if (old) storage.setItem(key(i) + '.bak', JSON.stringify(old))
      storage.setItem(key(i), JSON.stringify(s))
      return true
    } catch {
      return false
    }
  }
  return { read, write }
}
