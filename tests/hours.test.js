import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fresh, validate, maps, goal, orders, travel } from '../src/world.js'
import { record, resolveHour, hours, districts } from '../src/hours.js'
import { hunter } from '../src/hunter.js'
import { walk } from './route.js'
test('0.8 terrace migration, invalid hour and hunter saves', () => {
  const old = JSON.parse(readFileSync(new URL('./save08.json', import.meta.url)))
  assert(validate(old))
  assert.equal(old.trials[1], 4)
  assert.equal(old.houses[1], 5)
  assert.deepEqual(old.hours, Array(10).fill(0))
  for (const fields of [
    { hours: [] },
    { hours: Array(10).fill(8) },
    { hours: Array(10).fill(1) },
    { hunted: [0, 0] },
    { hunted: [1] },
    { hunted: [2] },
  ])
    assert(!validate({ ...fresh(), ...fields }))
})
test('ten different northern districts, deductions and recoverable choices', () => {
  assert.equal(new Set(districts.map((m) => m.join())).size, 10)
  for (let i = 0; i < 10; i++) {
    const s = {
      ...fresh(),
      i,
      read: true,
      open: true,
      votes: Array(i).fill(0),
      stage: orders[i].length,
      dials: i === 2 ? [2, 1, 3] : [4, 7, 8].includes(i) ? [1, 1, 1] : [0, 0, 0],
    }
    assert(validate(s))
    assert.equal(goal(s), 'J')
    assert(!record(s, 'F'))
    const map = maps[i],
      entered = new Set(),
      pending = [map.sites.J]
    while (pending.length) {
      const p = pending.pop()
      if (entered.has(p)) continue
      entered.add(p)
      pending.push(...map.tiles.filter((t) => Math.hypot(p.x - t.x, p.y - t.y) === 5))
    }
    assert.equal(entered.size, map.tiles.length)
    for (const id of i % 2 ? 'JSF' : 'JFS') {
      walk(s, id)
      s.eye = id === 'S'
      if (id !== 'J') assert(!record({ ...s, hours: [...s.hours], eye: !s.eye }, id))
      assert(record(s, id))
      assert(!record(s, id))
      assert(validate(s))
    }
    walk(s, 'Y')
    if (i > 0) {
      const back = travel(travel(s, i - 1), i)
      assert(validate(back))
      assert.equal(goal(back), 'Y')
    }
    const a = hours[i][6]
    assert(!resolveHour(s, (a + 1) % 3, 5))
    for (const option of [5, 6]) {
      const copy = structuredClone(s)
      assert(resolveHour(copy, a, option))
      assert.equal(goal(copy), 'B')
      assert(!resolveHour(copy, a, option))
      assert(validate(copy))
    }
  }
})
test('five skinned hunters, valid weights and articulated gait, attack and collapse', () => {
  for (let i = 0; i < 5; i++) {
    const { mesh, pose } = hunter(i)
    assert(mesh.isSkinnedMesh)
    assert.equal(mesh.skeleton.bones.length, 17)
    const a = mesh.geometry.attributes
    let blended = 0
    for (let v = 0; v < a.position.count; v++) {
      const w = a.skinWeight.getX(v),
        u = a.skinWeight.getY(v)
      assert(Math.abs(w + u - 1) < 1e-5)
      if (u > 0) blended++
      assert(a.skinIndex.getX(v) < 17 && a.skinIndex.getY(v) < 17)
    }
    assert(blended > 50)
    const poses = []
    for (const [x, wind, timer, fall] of [
      [0, 0, 0, 0],
      [0.4, 0, 0, 0],
      [0.4, 1, 0, 0],
      [0.4, 0, 1.31, 0],
      [0.4, 0, 0, 1],
    ]) {
      pose({ x, y: 80, wind, timer }, 2, 0.05, fall, false)
      mesh.updateMatrixWorld(true)
      mesh.skeleton.update()
      assert(mesh.skeleton.boneMatrices.every(Number.isFinite))
      poses.push(String(mesh.skeleton.boneMatrices))
    }
    assert.equal(new Set(poses).size, 5)
  }
})
