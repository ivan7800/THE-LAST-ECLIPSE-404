import test from 'node:test'
import assert from 'node:assert/strict'
import {
  fresh,
  clear,
  move,
  goal,
  puzzle,
  validate,
  next,
  vault,
  endings,
  maps,
  needsEye,
  answer,
  height,
} from '../src/world.js'
import { walk } from './route.js'
function run(v, relic = true, mem = true) {
  let s = fresh(),
    n = 0
  for (let i = 0; i < 10; i++) {
    assert.equal(s.i, i)
    assert(validate(s))
    assert(!clear(s, 0, 45))
    n += walk(s, 'R')
    s.read = true
    n += walk(s, 'H')
    n += walk(s, 'P')
    s.letters.push(i)
    if (i % 2) s.debts[Math.floor(i / 2)] = 1
    if (mem) {
      n += walk(s, 'L')
      s.mem.push(i)
    }
    if (relic && i % 2 === 0) {
      n += walk(s, 'T')
      s.seals.push(i)
    }
    let a = 0
    while (!s.open && a++ < 12) {
      let id = goal(s)
      n += walk(s, id)
      if (needsEye(s, id)) {
        s.eye = false
        assert.equal(puzzle(s, id), 'eye')
        s.eye = true
      }
      let result = puzzle(s, id, i === 4 ? answer[0]['ACD'.indexOf(id)] : i === 7 ? 1 : 0)
      assert(['open', 'ok'].includes(result), i + ' ' + id + ' ' + result)
      assert(validate(s), JSON.stringify(s))
    }
    assert(s.open, 'not solved ' + i)
    n += walk(s, 'B')
    if (i === 9) break
    s.votes.push(i < v ? 0 : 1)
    n += walk(s, 'X')
    assert(validate(s))
    s = next(s)
  }
  return { s, n }
}
test('ten routes and five outcomes', () => {
  const all = new Set()
  for (let n of [0, 3, 4, 5, 6, 9]) {
    let r = run(n)
    console.log(n, r.n, endings(r.s))
    for (let e of endings(r.s)) all.add(e)
  }
  assert.equal(all.size, 5)
  assert(!endings(run(9, false).s).includes(4))
  assert(!endings(run(9, true, false).s).includes(4))
})
test('grilles, invalid order, stairs, collision substeps', () => {
  let s = fresh()
  move(s, s, 13, 0)
  assert(s.x < 2.2)
  assert.equal(height(43), 0.2)
  assert.equal(height(47.5), 2)
  s.i = 1
  s.read = true
  assert.equal(puzzle(s, 'A'), 'wrong')
  puzzle(s, 'D')
  assert(!clear(s, 0, 22.5))
  walk(s, 'A')
  puzzle(s, 'A')
  assert(clear(s, 0, 22.5))
})
test('integrity and backup', () => {
  let s = fresh(),
    a = new Map(),
    d = vault({ setItem: (k, v) => a.set(k, v), getItem: (k) => a.get(k) })
  assert(d.write(0, s))
  s.hp = 17
  assert(d.write(0, s))
  assert.equal(d.read(0).hp, 17)
  for (let bad of [
    { x: NaN },
    { y: 57 },
    { i: 18 },
    { open: true },
    { mem: [{}] },
    { v: 1 },
    { inside: true },
    { hp: -2 },
    { extra: '' },
  ])
    assert(!d.write(0, { ...s, ...bad }))
  a.set('tle404-v3-0', '?')
  assert.equal(d.read(0).hp, 100)
})
test('puzzle recovery after mistakes and painting round trip', () => {
  let s = { ...fresh(), i: 6, read: true, votes: Array(6).fill(1) }
  assert.equal(puzzle(s, 'A'), 'ok')
  assert(s.inside)
  assert(validate(s))
  let a = JSON.parse(JSON.stringify(s))
  assert(validate(a))
  walk(a, 'D')
  puzzle(a, 'D')
  walk(a, 'C')
  puzzle(a, 'C')
  walk(a, 'A')
  assert.equal(puzzle(a, 'A'), 'open')
  assert(!a.inside)
  assert(validate(a))
  let b = { ...fresh(), i: 7, read: true, votes: Array(7).fill(0) }
  for (let k of 'ACD') puzzle(b, k)
  assert.equal(puzzle(b, 'A', 2), 'wrong')
  assert.equal(puzzle(b, 'A', 1), 'open')
})
test('all dial and constellation combinations recover', () => {
  for (let i of [2, 8])
    for (let n = 0; n < (i === 2 ? 64 : 8); n++) {
      let r = i === 2 ? 4 : 2,
        dials = [n % r, Math.floor(n / r) % r, Math.floor(n / (r * r)) % r]
      let s = { ...fresh(), i, dials, read: true, votes: Array(i).fill(0) }
      if (s.dials.join('') === (i === 2 ? '213' : '111')) continue
      for (let j = 0; j < 14 && !s.open; j++) puzzle(s, goal(s))
      assert(s.open)
      assert(validate(s))
    }
})
