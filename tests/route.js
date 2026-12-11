import { mapFor, clear, dist, move, sight, goal } from '../src/world.js'
export function walk(s, id) {
  const q = mapFor(s).sites[id]
  let seen = new Set(),
    a = [[s.x, s.y, null]],
    p,
    steps = []
  for (let j = 0; j < a.length; j++) {
    const u = a[j],
      [x, y] = u
    if (Math.hypot(x - q.x, y - q.y) < (id === 'B' ? 2.9 : 2.1) && sight(s, { x, y }, q)) {
      p = u
      break
    }
    for (let [dx, dy] of [
      [0.5, 0],
      [0, 0.5],
      [-0.5, 0],
      [0, -0.5],
    ]) {
      const k = x + dx + ';' + (y + dy)
      if (!seen.has(k) && clear(s, x + dx, y + dy) && clear(s, x + dx / 2, y + dy / 2)) {
        seen.add(k)
        a.push([x + dx, y + dy, u])
      }
    }
  }
  if (!p) throw Error('No path ' + s.i + ' ' + id + ' ' + JSON.stringify(s))
  while (p) {
    steps.unshift(p)
    p = p[2]
  }
  for (let [x, y] of steps) {
    move(s, s, x - s.x, y - s.y)
    if (Math.hypot(x - s.x, y - s.y) > 0.001) throw Error('collision')
  }
  s.a = Math.atan2(q.x - s.x, q.y - s.y)
  return steps.length
}
