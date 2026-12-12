import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fresh, validate, travel, height, maps } from '../src/world.js'
import { offer, sequence, stepFor, decks } from '../src/terraces.js'
import { walk } from './route.js'

test('0.7 passage, flask and location survive round trip, 0.6 imports with empty terraces', () => {
  for (const version of ['06', '07']) {
    const legacy = JSON.parse(readFileSync(new URL('./save' + version + '.json', import.meta.url)))
    const original = structuredClone(legacy)
    assert(validate(legacy))
    assert.deepEqual(legacy.trials, Array(10).fill(0))
    const restored = JSON.parse(JSON.stringify(legacy))
    assert(validate(restored))
    for (const key of Object.keys(original)) assert.deepEqual(restored[key], original[key])
  }
})
test('stairs and altar routes survive travel, including partial progress', () => {
  assert.deepEqual([-27.5, -30, -32.5].map(height), [0, 1.5, 3])
  assert.equal(new Set(decks.map((d) => d.join())).size, 10)
  let s = { ...fresh(), i: 9, votes: Array(9).fill(0) }
  for (let i = 9; i >= 0; i--) {
    if (i !== 9) s = travel(s, i)
    const t = maps[i].sites
    for (const id of 'KNZ') walk(s, id)
    assert(!offer(s, t[stepFor(s)[0]], { h: 1 }))
    s.houses[i] = 4
    if (i === 9) assert.equal(stepFor(s), 'K')
    const id = stepFor(s)[0]
    assert(!offer(s, t[id === 'K' ? 'N' : 'K'], { h: 1 }))
    walk(s, id)
    s.a = i === 2 ? Math.PI / 2 : i === 6 ? s.a + Math.PI : s.a
    s.pitch = i === 8 ? 0.7 : 0
    s.eye = i === 4
    assert(offer(s, t[id], { h: 1 }))
    assert(validate(s))
    walk(s, 'H')
  }
  s = travel(s, 9)
  assert.deepEqual(s.trials, Array(10).fill(1))
  assert(validate(s))
  s.houses[9] = 5
  assert.deepEqual(sequence(s), ['Zeye', 'N', 'K'])
  for (const n of [-1, 0.5, 4, '1', null]) {
    const corrupt = structuredClone(s)
    corrupt.trials[9] = n
    assert(!validate(corrupt))
  }
  assert(!validate({ ...fresh(), trials: s.trials }))
})
