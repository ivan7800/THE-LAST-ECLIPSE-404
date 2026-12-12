import test from 'node:test'
import assert from 'node:assert/strict'
import { fresh, validate, travel, clear, maps } from '../src/world.js'
import { cases, investigate, houseGoal, settle } from '../src/houses.js'
import { walk } from './route.js'
test('ten connected interiors, evidence in both orders, answers and unique decisions', () => {
  let s = { ...fresh(), i: 9, votes: Array(9).fill(1), ink: 37 }
  delete s.houses
  assert(validate(s))
  for (let i = 9; i >= 0; i--) {
    if (i < 9) s = travel(s, i)
    assert(maps[i].rows.every((r) => r.length === 9))
    assert.equal(investigate(s, 'W', 1), 'missing')
    for (const id of i % 2 ? 'UV' : 'VU') {
      walk(s, id)
      investigate(s, id)
      s = JSON.parse(JSON.stringify(s))
      assert(validate(s))
    }
    assert.equal(houseGoal(s), 'W')
    walk(s, 'W')
    const answer = cases[i][5]
    for (let n = 0; n < 3; n++) assert.equal(investigate(s, 'W', n), answer === n ? 'solved' : 'retry')
    assert(settle(s, 4 + (i % 2)))
    assert(!settle(s, 4))
    assert(validate(s))
    walk(s, 'H')
  }
  assert.deepEqual(s.houses, [4, 5, 4, 5, 4, 5, 4, 5, 4, 5])
  assert(!validate({ ...s, houses: [1] }))
  assert(!validate({ ...fresh(), houses: s.houses }))
})
import { readFileSync } from 'node:fs'
test('0.6 browser save preserves first echo, song, equipment and unfinished cathedral', () => {
  const legacy = JSON.parse(readFileSync(new URL('./save06.json', import.meta.url)))
  assert(!legacy.houses)
  assert(validate(legacy))
  assert.deepEqual(legacy.houses, Array(10).fill(0))
  assert.equal(legacy.stage, 1)
  const back = travel(legacy, 0)
  assert(validate(back) && back.open)
  assert.deepEqual(back.atlas.echoes, [0])
  assert.deepEqual(back.songs, [0])
  assert.equal(back.weapon, 3)
  assert.equal(back.spell, 3)
  assert.equal(travel(back, 1).stage, 1)
})
