import test from 'node:test'
import assert from 'node:assert/strict'
import { travel, next, fresh, validate, frontier } from '../src/world.js'
import { director } from '../src/echoes.js'
test('old saves, locked regions, backtracking, unfinished songs and malformed rooms', () => {
  let s = { ...fresh(), i: 9, votes: Array(9).fill(1), mem: [9], read: true, stage: 2 }
  delete s.atlas
  assert(validate(s))
  assert.equal(travel(s, 10), null)
  for (let i = 8; i >= 0; i--) {
    s = travel(s, i)
    assert(validate(s))
    assert.equal(frontier(s), 9)
    assert(s.open)
    s.beat = 1
  }
  for (let i = 1; i <= 9; i++) {
    s = next(s)
    assert(validate(s))
    assert.equal(s.beat, i === 9 ? 0 : 1)
  }
  assert.equal(s.stage, 2)
  assert.equal(next(s), null)
  for (const bad of [{ stage: 45 }, { beat: -1 }, { dials: [{}, 1, 3] }, { open: false }, { read: 0 }]) {
    let data = structuredClone(s)
    Object.assign(data.atlas.rooms[2], bad)
    assert(!validate(data))
  }
})
test('tension yields to danger, injury delays events and repetitions are limited', () => {
  const s = { ...fresh(), read: true, hp: 30 }
  let d = director()
  assert.equal(d(s, 90, 1, true), undefined)
  assert.equal(d(s, 23, 0, false), undefined)
  assert.equal(d(s, 17, 0, false).kind, 0)
  s.eye = true
  assert.equal(d(s, 90, 0, false).kind, 1)
  assert.equal(d(s, 90, 0, false).kind, 2)
  assert.equal(d(s, 90, 0, false), undefined)
})
