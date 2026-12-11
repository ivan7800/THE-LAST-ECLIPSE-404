import test from 'node:test'
import assert from 'node:assert/strict'
import { fresh, maps, validate } from '../src/world.js'
import { ring, vigils } from '../src/vigils.js'
import { walk } from './route.js'
test('every side chapel is reachable and rewards only once', () => {
  for (let i = 0; i < 10; i++) {
    const s = { ...fresh(), i, open: true, read: true, ink: 36 }
    const seq = vigils[i][1]
    assert.equal(ring(s, seq[0] === '2' ? '1' : '2'), 'miss')
    for (const id of seq) {
      walk(s, id)
      ring(s, id)
    }
    assert.equal(s.ink, 26)
    assert.equal(ring(s, '1'), 'done')
    walk(s, 'B')
  }
})
test('legacy saves migrate, broken vigil data rejected', () => {
  let s = fresh()
  delete s.songs
  delete s.beat
  assert(validate(s))
  assert(!validate({ ...s, beat: 7 }))
})
