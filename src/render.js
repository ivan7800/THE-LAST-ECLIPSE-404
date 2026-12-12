import { hunter } from './hunter.js'
import { atmosphere } from './weather.js'
import * as T from 'three'
import { mapFor, height, clamp, dist } from './world.js'
import { firmament, tones, texture } from './sky.js'
export function renderer(canvas) {
  const web = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  let rig,
    weather,
    sun,
    lastCull = '',
    lantern,
    quality = -1
  const camera = new T.PerspectiveCamera(70, 1, 0.045, 190)
  const geo = {
    b: new T.BoxGeometry(),
    c: new T.CylinderGeometry(0.5, 0.5, 1, 10),
    s: new T.IcosahedronGeometry(0.5, 0),
    grass: new T.ConeGeometry(0.5, 1, 3, 1, true),
    p: new T.ConeGeometry(0.5, 1, 8),
    d: new T.OctahedronGeometry(0.5),
    o: new T.TorusGeometry(0.5, 0.028, 4, 24),
    branch: new T.CylinderGeometry(0.33, 0.51, 1, 4, 1, true),
    l: new T.CylinderGeometry(0.33, 0.51, 1, 5),
    q: new T.PlaneGeometry(),
  }
  let shade,
    mist,
    spellRing,
    judge,
    phantom,
    scene,
    vis = [],
    sky,
    spirit,
    bird,
    enemy,
    gate,
    shutter,
    torch,
    dust,
    star,
    water,
    guide,
    eye,
    boss,
    hand,
    glints = [],
    actors = [],
    m,
    idx,
    colors,
    seed,
    root,
    world,
    stone,
    halo,
    accent,
    batches,
    materials,
    look
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const dummy = new T.Object3D()
  function group(x = 0, y = 0, z = 0, parent = scene) {
    let a = new T.Group()
    a.position.set(x, y, z)
    parent.add(a)
    return a
  }
  function part(k, col, x, y, z, w, h = w, d = w, rz = 0, rx = 0, ry = 0, kind = '') {
    let key = k + kind,
      mat = materials.get(kind)
    if (!mat) {
      mat =
        kind === 'lit'
          ? new T.MeshBasicMaterial()
          : new T.MeshLambertMaterial({
              map: kind === 'rock' ? stone : null,
              flatShading: true,
              side: T.DoubleSide,
            })
      materials.set(kind, mat)
    }
    dummy.position.set(x, y, z)
    dummy.scale.set(w, h, d)
    dummy.rotation.set(rx, ry, rz)
    dummy.updateMatrix()
    if (root === world) {
      if (!batches.has(key)) batches.set(key, { k, mat, items: [] })
      batches.get(key).items.push([dummy.matrix.clone(), new T.Color(col)])
    } else {
      let a = new T.Mesh(geo[k], mat.clone())
      a.material.color.set(col)
      a.applyMatrix4(dummy.matrix)
      root.add(a)
      return a
    }
  }
  const box = (c, ...a) => part('b', c, ...a),
    orb = (c, ...a) => part('s', c, ...a),
    lit = (k, c, x, y, z, w, h = w, d = w, rz = 0, rx = 0, ry = 0) =>
      part(k, c, x, y, z, w, h, d, rz, rx, ry, 'lit')
  function rock(c, x, y, z, w, h, d, ry = 0) {
    part('b', c, x, y, z, w, h, d, 0, 0, ry, 'rock')
  }
  function glow(x, y, z, c, size, p = root) {
    let a = new T.Sprite(
      new T.SpriteMaterial({
        map: halo,
        color: c,
        depthWrite: false,
        transparent: true,
        opacity: 0.58,
        blending: T.AdditiveBlending,
      }),
    )
    a.position.set(x, y, z)
    a.scale.set(size, size, 1)
    p.add(a)
    return a
  }
  const brass = 0xb88b4c,
    bone = 0xd6c6a5,
    black = 0x100f19
  function shadow(x, y, z, w, d = w) {
    const a = new T.Mesh(geo.q, shade)
    a.position.set(x, y + 0.044, z)
    a.scale.set(w, d, 1)
    a.rotation.x = -Math.PI / 2
    root.add(a)
  }
  function spire(x, y, z, h, w, c) {
    part('c', c, x, y + h * 0.42, z, w, h * 0.84, w, 0, 0, 0, 'rock')
    for (let j of [0.09, 0.68, 0.81]) part('c', c, x, y + h * j, z, w * 1.14, w * 0.15, w * 1.14)
    part('p', 0x1b202b, x, y + h, z, w * 1.24, h * 0.47, w * 1.24)
    for (let j = -1; j <= 1; j++)
      lit('b', accent, x + j * w * 0.24, y + h * 0.54, z + w * 0.48, w * 0.064, h * 0.105, w * 0.025)
    part('p', brass, x, y + h * 1.25, z, w * 0.09, h * 0.18, w * 0.09)
  }
  function arch(x, y, z, w, h, ang = 0) {
    const c = colors[3],
      u = Math.cos(ang),
      v = Math.sin(ang)
    for (let s of [-1, 1]) {
      let a = x + s * w * 0.5 * u,
        b = z - s * w * 0.5 * v
      part('c', c, a, y + h * 0.34, b, 0.54, h * 0.68, 0.54, 0, 0, 0, 'rock')
      for (let l of [0, 0.08, 0.56, 0.63, 0.67])
        part('c', l === 0.63 ? brass : c, a, y + l * h, b, 0.79, 0.19, 0.79)
      part('p', c, a, y + h * 0.81, b, 0.51, h * 0.38, 0.51)
      for (let j = 0; j < 9; j++) {
        let t = (j + 0.5) / 9,
          r = (1 - t * t) * w * 0.5
        // local slope on a pointed archivolt
        let q = part(
          'b',
          j % 3 === 0 ? colors[4] : c,
          x + s * r * u,
          y + h * (0.68 + 0.34 * t),
          z - s * r * v,
          0.46,
          Math.hypot(w * t, h * 0.34) / 9 + 0.07,
          0.5,
          0,
          0,
          0,
        )
        let e = new T.Euler(0, ang, s * Math.atan((w * t) / (h * 0.34)), 'YXZ')
        if (q) q.rotation.copy(e)
        else {
          dummy.rotation.copy(e)
          dummy.updateMatrix()
          batches.get('b').items.at(-1)[0].copy(dummy.matrix)
        }
      }
    }
    lit('d', accent, x, y + h, z, 0.24, 0.63, 0.24)
  }
  function tree(x, y, z, h) {
    const c = rand() < 0.5 ? 0x232127 : 0x362b2d
    function limb(a, b, d, len, w, rx, rz, n) {
      let dir = new T.Vector3(0, len, 0).applyEuler(new T.Euler(rx, 0, rz))
      part(n ? 'branch' : 'l', c, a + dir.x / 2, b + dir.y / 2, d + dir.z / 2, w, len * 1.12, w, rz, rx)
      a += dir.x
      b += dir.y
      d += dir.z
      if (n > 0)
        for (let s of [-1, 1])
          limb(
            a,
            b,
            d,
            len * (0.68 + rand() * 0.19),
            w * 0.65,
            rx + (rand() - 0.5) * 1.15,
            rz + s * (0.22 + rand() * 0.63),
            n - 1,
          )
      else if (rand() < 0.46)
        orb(
          [0x172b2a, 0x293d32, 0x603329, 0x203235][Math.floor(rand() * 4)],
          a,
          b,
          d,
          len * 1.42,
          len * 0.62,
          len * 1.24,
          rz,
        )
    }
    limb(x, y, z, h * 0.39, h * 0.115, rand() * 0.24 - 0.12, rand() * 0.28 - 0.14, 4)
    for (let j = 0; j < 6; j++)
      part('p', c, x + (rand() - 0.5) * 1.1, y + 0.5, z + rand() - 0.5, 0.48, 1.8, 0.57, rand() - 0.5)
  }
  function skull(x, y, z, w, c = bone) {
    orb(c, x, y, z, w, w * 1.12, w * 0.89)
    box(c, x, y - w * 0.39, z + w * 0.19, w * 0.62, w * 0.56, w * 0.43)
    for (let s of [-1, 1]) orb(black, x + s * w * 0.21, y, z + w * 0.373, w * 0.31, w * 0.32, w * 0.18)
    part('d', black, x, y - w * 0.21, z + w * 0.422, w * 0.14, w * 0.2, 0.04)
    for (let j = -2; j <= 2; j++)
      box(black, x + w * j * 0.105, y - w * 0.53, z + w * 0.41, 0.017, w * 0.22, 0.025)
  }
  function flame(x, y, z) {
    shadow(x, y, z, 1.86)

    part('c', 0x322826, x, y + 0.51, z, 0.1, 1.02, 0.1)
    part('l', brass, x, y + 1.1, z, 0.35, 0.27, 0.35, Math.PI)
    lit('d', 0xff8a30, x, y + 1.43, z, 0.24, 0.73, 0.24)
    lit('s', 0xffeb9a, x, y + 1.36, z + 0.048, 0.19, 0.43, 0.19)
    glints.push(glow(x, y + 1.43, z, 0xff7025, 2.65))
  }
  function portrait(x, y, z, a, w = 2.7) {
    const u = Math.cos(a),
      v = Math.sin(a)
    function pane(c, i, j, k, b, h, d) {
      box(c, x + u * i + v * k, y + j, z - v * i + u * k, b, h, d, 0, 0, a)
    }
    pane(brass, 0, 0, 0, w, 3.8, 0.2)
    pane(0x371e21, 0, 0, 0.12, w - 0.16, 3.64, 0.1)
    pane(0x121323, 0, 0, 0.2, w - 0.31, 3.47, 0.08)
    let mask = rand() > 0.5
    for (let j = -1; j <= 1; j++)
      for (let s of [-1, 1]) pane(0xffcc79, s * (w / 2 - 0.09), j * 1.76, 0.18, 0.16, 0.18, 0.18)
    orb(mask ? bone : 0x574034, x + 0.24 * v, y + 0.47, z + 0.24 * u, 0.83, 1.22, 0.31, 0, 0, a)
    orb(0x24101e, x + 0.29 * v, y - 0.88, z + 0.29 * u, 1.83, 1.67, 0.26, 0, 0, a)
    for (let s of [-1, 1])
      lit(
        's',
        0xff9d66,
        x + 0.41 * v + s * 0.16 * u,
        y + 0.54,
        z + 0.41 * u - s * 0.16 * v,
        0.095,
        0.044,
        0.095,
      )
  }
  function wings(x, y, z, w, c) {
    for (let s of [-1, 1])
      for (let j = 0; j < 12; j++) {
        let t = j / 12
        part(
          'l',
          j % 2 ? c : 0x514058,
          x + s * w * (0.64 + t * 0.7),
          y + w * (0.05 + t * 0.66),
          z - 0.1 * j,
          0.24 * w,
          w * (1.9 - t * 0.7),
          0.15 * w,
          s * (0.42 + t * 0.82),
          0.12,
        )
      }
  }
  function rim(x, y, z, dx, dz) {
    const i = idx,
      a = Math.atan2(-dx, -dz),
      u = Math.cos(a),
      v = Math.sin(a),
      c = colors[3],
      k = colors[4]
    if ([1, 4, 6, 7].includes(i)) {
      if (i === 4 && rand() < 0.52)
        for (let l = 0; l < 9; l++) {
          let t = (l - 4) * 0.47
          part(
            'l',
            0x39213b,
            x + u * t + 0.23 * v,
            y + 5.22,
            z - v * t + 0.23 * u,
            0.18,
            2 + rand() * 2,
            0.18,
            0.2 * Math.sin(l),
          )
        }

      rock(c, x + dx * 0.27, y + 5, z + dz * 0.27, 5.08, 11, 0.52, a)
      for (let h of [0.28, 1.23, 5.8, 8.2]) box(k, x, y + h, z, 5.05, 0.14, 0.23, 0, 0, a)
      if (i === 1) {
        arch(x, y, z, 4.4, 9, a)
        for (let j = -3; j <= 3; j++)
          lit(
            'b',
            j % 2 ? 0xa23439 : 0xffae5f,
            x + j * 0.38 * u + 0.06 * v,
            y + 4.8,
            z - j * 0.38 * v + 0.06 * u,
            0.24,
            4.6 - 0.42 * Math.abs(j),
            0.1,
            0,
            0,
            a,
          )
        for (let j = 0; j < 12; j++)
          skull(
            x + rand() * 2 * u - u + 0.38 * v,
            y + 0.23 + rand() * 0.79,
            z - rand() * 2 * v + v + 0.38 * u,
            0.44 + rand() * 0.28,
          )
      } else if (i === 4) {
        for (let j = -2; j <= 2; j++)
          orb(
            0x702035,
            x + j * 0.68 * u,
            y + 2.7,
            z - j * 0.68 * v,
            0.99,
            4 + rand() * 2,
            0.63,
            j * 0.07,
            0,
            a,
          )
        orb(bone, x + 0.32 * v, y + 2.85, z + 0.32 * u, 2.6, 1.37, 0.7, 0, 0, a)
        lit('s', accent, x + 0.6 * v, y + 2.85, z + 0.6 * u, 1, 1, 0.5)
        orb(black, x + 0.84 * v, y + 2.85, z + 0.84 * u, 0.18, 0.73, 0.16)
      } else if (i === 6 && rand() < 0.4) {
        for (let h = 0; h < 5; h++) {
          box(k, x, y + h * 0.91 + 0.5, z, 4.9, 0.13, 0.42, 0, 0, a)
          for (let j = -11; j <= 11; j++)
            box(
              [0x5e2026, 0x263531, 0x8a6030, 0x281b23][Math.floor(rand() * 4)],
              x + 0.197 * j * u,
              y + h * 0.91 + 0.92,
              z - 0.197 * j * v,
              0.168,
              0.52 + rand() * 0.28,
              0.34,
              0,
              0,
              a,
            )
        }
      } else if (i === 6) portrait(x, y + 3.09, z, a)
      else {
        for (let j = -3; j <= 3; j++)
          orb(0x662339, x + 0.56 * j * u, y + 4.6, z - 0.56 * j * v, 0.71, 8.8, 0.7, 0, 0, a)
        skull(x + 0.48 * v, y + 3, z + 0.48 * u, 1.55, brass)
      }
    } else if (i === 0) {
      if (rand() < 0.74) tree(x + dx * (1.7 + rand() * 2), y - 0.55, z + dz * 2.7, 6 + rand() * 8)
      else {
        rock(0x656055, x, y + 0.63, z, 0.89, 1.64, 0.42, a)
        box(0x4f4d47, x, y + 1.58, z, 1.26, 0.21, 0.24, 0, 0, a)
      }
      for (let j = 0; j < 18; j++)
        part(
          'p',
          j % 3 ? 0x485d3b : 0x735036,
          x + (rand() - 0.5) * 4 * u,
          y + 0.12,
          z - (rand() - 0.5) * 4 * v,
          0.17,
          0.3 + rand() * 0.56,
          0.13,
          rand() - 0.5,
        )
    } else if (i === 3) {
      if (rand() < 0.35) spire(x + dx * 2, y - 2, z + dz * 2, 5 + rand() * 10, 2.8, c)
      else
        for (let j = -2; j <= 2; j++)
          part(
            'd',
            j % 2 ? c : k,
            x + j * u + dx * 1.3,
            y - 0.39,
            z - j * v + dz * 1.3,
            2.7,
            2 + rand() * 4,
            2.3,
            0.24,
          )
    } else if (i === 5) {
      if (rand() < 0.38) {
        skull(x + dx * 2, y + 2 + rand() * 4, z + dz * 2, 1 + rand() * 3, 0x525aaa)
        for (let j = -2; j <= 2; j++)
          lit(
            'b',
            j % 2 ? 0x3e68ca : 0x37a697,
            x + dx * 2 + j * 0.53 * u,
            y - 9,
            z + dz * 2 - j * 0.53 * v,
            0.028,
            22 + rand() * 4,
            0.028,
          )
      }
    } else if (i === 9 && rand() < 0.42) {
      part('l', c, x + dx * 2, y + 3, z + dz * 2, 2.5, 7, 2.5)
      wings(x + dx * 2, y + 6, z + dz * 2, 2.7, bone)
      orb(black, x + dx * 2, y + 6.6, z + dz * 2, 1.2, 1.7, 1.2)
      lit('o', accent, x + dx * 2, y + 7.7, z + dz * 2, 2, 2, 2, 0, 1.57)
    } else if (rand() < 0.43) {
      part('c', c, x, y + 1, z, 0.45, 2, 0.45)
      part('p', k, x, y + 2.6, z, 0.6, 1.4, 0.6)
    }
  }
  function chamber(x, z, id) {
    const c = colors[3],
      trim = colors[4],
      h = [5, 8, 7, 5, 6, 6, 7, 5, 8, 7][idx]
    const wood = idx === 0 || idx === 3 || idx === 7
    rock(c, x, -0.36, z, 5, 0.72, 5)
    rock(c, x, h + 0.19, z, 5.02, 0.4, 5.02)
    // A continuous ceiling with transverse beams and corner ribs.
    for (const d of [-1, 1]) {
      box(wood ? 0x472825 : trim, x + 2.25 * d, h - 0.25, z, 0.42, 0.55, 5)
      box(brass, x + d * 2.03, h - 0.49, z, 0.045, 0.045, 5)
      box(wood ? 0x71322b : trim, x + d * 1.14, 0.015, z, 0.065, 0.028, 5)
    }
    if (id === 'W' || (x === 0 && z === 5)) {
      arch(x, 0, z - 2.25, 4.85, h - 0.4)
      part('o', brass, x, h - 0.47, z, 3.8, 3.8, 3.8, 0, 1.57)
      lit('s', accent, x, h - 0.86, z, 0.45, 0.72, 0.45)
    }
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      if (m.has(x + 5 * dx, -z - 5 * dz)) continue
      const a = Math.atan2(-dx, -dz)
      function wall(k, color, u, v, w, l, depth = 0.12, inset = 0.05, kind = '') {
        part(
          k,
          color,
          x + dx * (2.5 - inset) - dz * u,
          v,
          z + dz * (2.5 - inset) + dx * u,
          w,
          l,
          depth,
          0,
          0,
          a,
          kind,
        )
      }
      wall('b', c, 0, h / 2, 5.08, h, 0.44, -0.22, 'rock')
      for (const y of [0.22, h - 0.66, 1.02]) wall('b', trim, 0, y, 5, 0.15)
      for (const side of [-1, 1]) wall('c', trim, 2.18 * side, h * 0.5, 0.34, h, 0.34)
      if (wood) {
        for (let j = -4; j <= 4; j++) wall('b', j % 2 ? 0x573225 : 0x432623, j * 0.44, 0.55, 0.42, 0.9)
      }
      if (idx === 1 || idx === 5) {
        for (let j = -4; j <= 4; j++) {
          wall(
            'c',
            idx === 1 ? brass : 0x5ca29e,
            j * 0.38,
            h * 0.46,
            0.26,
            h * 0.64 - Math.abs(j) * 0.43,
            0.26,
          )
          wall('b', black, j * 0.38, 1.8, 0.15, 0.24, 0.055, 0.21)
        }
      } else if (idx === 6 || idx === 7) {
        wall('b', brass, 0, 2.81, 2.25, 2.89)
        wall('b', 0x401927, 0, 2.81, 2.08, 2.72, 0.1, 0.13)
        wall('s', bone, 0, 3.12, 0.84, 1.15, 0.22, 0.21)
        for (let j of [-1, 1]) wall('s', black, j * 0.14, 3.22, 0.13, 0.073, 0.05, 0.31)
        wall('l', black, 0, 2.05, 1.8, 1.15, 0.32, 0.19)
      } else {
        wall('o', brass, 0, 3.06, 2.72, 2.72, 1, 0.14)
        const petals = 5 + idx
        for (let j = 0; j < petals; j++) {
          const angle = (j * 2 * Math.PI) / petals
          wall(
            'd',
            j % 2 ? accent : bone,
            Math.cos(angle) * 0.91,
            3.06 + Math.sin(angle) * 0.91,
            0.25,
            0.49,
            0.15,
            0.14,
            'lit',
          )
        }
        wall('s', idx === 4 ? 0xa7252a : black, 0, 3.06, 1.21, 1.21, 0.26, 0.12)
        wall('d', accent, 0, 3.06, 0.14, 0.71, 0.12, 0.26, 'lit')
      }
    }
  }
  function skyline() {
    const z = 58,
      c = colors[3],
      trim = colors[4]
    // A distinct horizon beyond the last accessible stone.
    for (const side of [-1, 1]) {
      spire(side * (idx % 2 ? 13 : 10), -6, z + 3, 17 + (idx % 4) * 3, 3, c)
      if (idx === 0) tree(side * 6, -2, z, 15)
      if (idx === 1)
        for (let j = 0; j < 7; j++) {
          const h = 21 - j * 1.9,
            x = side * (1 + j * 1.6)
          part('c', brass, x, h / 2, z, 1.35, h, 1.35)
          box(black, x, h * 0.68, z - 0.65, 0.58, 1, 0.1)
          lit('b', accent, x, h * 0.68, z - 0.71, 0.5, 0.08, 0.04)
        }
      if (idx === 3) {
        part('o', black, side * 5, 7, z, 9, 9, 9)
        for (let j = 0; j < 8; j++) box(trim, side * 5, 7, z, 8.9, 0.18, 0.17, (j * Math.PI) / 8)
        box(0x571522, side * 7, 15, z, 3, 11, 0.16, side * 0.13)
      }
      if (idx === 4)
        for (let j = 0; j < 8; j++) {
          const a = j * 0.33
          part('l', bone, side * (3 + 3 * Math.sin(a)), 6 + j * 1.18, z, 1, 7, 0.8, -side * (1.17 - a * 0.47))
          lit('s', accent, side * 2, 5 + j * 1.3, z, 0.43)
        }
      if (idx === 5)
        for (let j = 0; j < 7; j++)
          part('d', j % 2 ? 0x447196 : 0x84b7c5, side * (3 + j * 2), 0, z + j, 4, 19 + j * 3, 4, -side * 0.27)
      if (idx === 6)
        for (let j = 0; j < 3; j++) {
          let x = side * (2 + j * 4)
          box(brass, x, 10, z + j, 3.8, 13 - j * 2, 0.4)
          box(black, x, 10, z + j - 0.27, 3.2, 12 - j * 2, 0.2)
          skull(x, 10, z + j - 0.7, 2, bone)
        }
      if (idx === 7)
        for (let j = 0; j < 5; j++) {
          arch(side * (2 + j * 4), 0, z, 4, 15 - j)
          box(0x701125, side * (2 + j * 4), 7, z, 2.4, 8 - j, 0.22)
          lit('d', accent, side * (2 + j * 4), 7, z - 0.22, 0.67, 2, 0.19)
        }
    }
    if ([0, 2, 5, 8, 9].includes(idx)) {
      const radius = [3, 0, 8, 0, 0, 5, 0, 0, 7, 10][idx]
      lit('o', accent, 0, 11, z, radius * 2, radius * 2, 4)
      if (idx === 2)
        for (let j = 0; j < 12; j++) {
          const a = (j * Math.PI) / 6
          box(brass, 6 * Math.cos(a), 11 + 6 * Math.sin(a), z, 1.35, 0.27, 0.25, a)
        }
      if (idx === 8) for (let j = 0; j < 4; j++) part('o', brass, 0, 11, z, 17, 17, 17, j * 0.76, 1.1)
      if (idx === 9)
        for (let j = -4; j <= 4; j++)
          box(0x822332, j * 1.5, 14, z - 1, 0.54, 13 + Math.cos(j) * 4, 0.16, j * 0.07)
      orb(black, 0, 11, z, radius * 1.2, radius * 1.2, 2)
      lit('d', accent, 0, 11, z - 1.1, 0.52, radius * 0.78, 0.3)
    }
  }
  function deck(x, z, id) {
    const c = colors[3],
      trim = colors[4]
    if (z === 30) {
      skyline()
      for (let j = 0; j < 10; j++) {
        rock(c, x, 0.3 * j, z - 2.25 + j * 0.5, 5, 0.58, 0.52)
        for (let d of [-1, 1]) box(trim, x + d * 2.35, 0.3 * j + 0.34, z - 2.25 + j * 0.5, 0.28, 0.8, 0.51)
      }
      arch(x, 3, z + 2.5, 4.7, 6)
      return
    }
    rock(c, x, 2.48, z, 5, 1.04, 5)
    part('p', trim, x, -1, z, 6, 7, 6, Math.PI)
    for (let d of [-1, 1]) {
      box(trim, x + d * 2.16, 3.01, z, 0.08, 0.022, 5)
      box(trim, x, 3.01, z + d * 2.16, 5, 0.022, 0.08)
      for (let [dx, dz] of [
        [d, 0],
        [0, d],
      ]) {
        if (m.has(x + 5 * dx, -z - 5 * dz)) continue
        const a = x + dx * 2.42,
          b = z + dz * 2.42
        box(c, a, 3.19, b, dx ? 0.27 : 5, 0.38, dz ? 0.27 : 5)
        box(brass, a, 3.82, b, dx ? 0.1 : 5, 0.095, dz ? 0.1 : 5)
        for (let j of [-2, 0, 2]) {
          box(trim, a + j * dz, 3.6, b + j * dx, 0.24, 1.2, 0.24)
          if (!j) lit('d', accent, a, 4.32, b, 0.23, 0.49, 0.23)
        }
      }
    }
    if (id !== '+') part('o', brass, x, 3.035, z, 3.3, 3.3, 0.5, 0, 1.57)
  }
  function district(x, z, id) {
    const i = idx,
      c = colors[3],
      trim = colors[4],
      wood = 0x5c352b
    rock(c, x, 1.56, z, 5, 0.88, 5)
    if ([3, 5].includes(i)) {
      for (let j = 0; j < 9; j++)
        box(j % 2 ? wood : 0x492c29, x, 2.025, z - 2.22 + j * 0.555, 4.98, 0.06, 0.52)
    } else if ([1, 6, 7, 9].includes(i)) {
      box(i === 9 ? bone : 0x61132a, x, 2.012, z, 2.53, 0.022, 5)
      for (let s of [-1, 1]) box(brass, x + s * 1.14, 2.03, z, 0.06, 0.018, 5)
    } else part('p', trim, x, -1, z, 6, 6, 6, Math.PI)
    if (id === 'J' || id === 'Y') arch(x, 2, z - 2.28, 4.92, 8)
    if (id === 'Y') {
      const back = z - 6
      for (let side of [-1, 1]) spire(x + side * 6, 0, back, 15 + (i % 4) * 2, 3.8, c)
      for (let j = 0; j < 3; j++)
        part('o', j === 1 ? brass : trim, x, 9, back, 12 - j * 1.6, 12 - j * 1.6, 8, 0, 0.28 * j)
      lit('o', accent, x, 9, back, 7)
      orb(black, x, 9, back, 6.6, 6.6, 2)
      lit('d', accent, x, 9, back + 1, 0.63, 4, 0.29)
    }
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      if (m.has(x + 5 * dx, -z - 5 * dz)) continue
      const a = x + dx * 2.45,
        b = z + dz * 2.45,
        ang = Math.atan2(dx, dz)
      rock(trim, a, 2.17, b, 5, 0.34, 0.26, ang)
      for (let side of [-1, 1]) {
        const u = a + side * dz * 1.99,
          v = b - side * dx * 1.99
        part('c', trim, u, 2.74, v, 0.26, 1.48, 0.26)
        lit('d', accent, u, 3.56, v, 0.15, 0.29, 0.15)
      }
      box(brass, a, 3.11, b, 5, 0.07, 0.07, 0, 0, ang)
      const u = a + dx * 0.17,
        v = b + dz * 0.17
      if (i === 0) {
        if ((x + z) % 10 === 0) tree(u, -0.2, v, 7 + rand() * 6)
        else {
          rock(c, u, 3.1, v, 1.43, 2.44, 0.37, ang)
          box(bone, u - dx * 0.21, 3.45, v - dz * 0.21, 0.65, 0.16, 0.12, 0, 0, ang)
        }
      } else if (i === 1) {
        arch(u, 2, v, 4.9, 10, ang)
        for (let j = -2; j < 3; j++)
          lit(
            'b',
            j % 2 ? 0xa64e44 : 0xe9b255,
            u + j * 0.53 * dz,
            6,
            v - j * 0.53 * dx,
            0.39,
            5 - Math.abs(j) * 0.56,
            0.09,
            0,
            0,
            ang,
          )
      } else if (i === 2) {
        part('o', brass, u, 6, v, 4.2, 4.2, 4.2, 0, 0, ang)
        for (let j = 0; j < 6; j++) box(trim, u, 6, v, 3.7, 0.1, 0.11, j * 0.52, 0, ang)
        lit('s', accent, u, 6, v, 0.55)
      } else if (i === 3) {
        box(wood, u, 5, v, 0.32, 7, 0.34)
        box(0x751621, u, 7, v, 2.1, 3.4, 0.11, 0, 0, ang)
        part('d', brass, u - dx * 0.1, 7, v - dz * 0.1, 0.66, 1.86, 0.13, 0, 0, ang)
      } else if (i === 4) {
        for (let j = -2; j <= 2; j++)
          part(
            'l',
            j % 2 ? 0x772238 : 0x461e30,
            u + j * dz * 0.89,
            5,
            v - j * dx * 0.89,
            0.93,
            6,
            0.94,
            j * 0.079,
            0,
            ang,
          )
        for (let j = 0; j < 3; j++)
          box(bone, u - dx * 0.56, 4 + j, v - dz * 0.56, 3.9, 0.09, 0.13, j % 2 ? 0.32 : -0.32, 0, ang)
      } else if (i === 5) {
        for (let j = -2; j <= 2; j++)
          part(
            'd',
            j % 2 ? 0x6ab4bc : c,
            u + j * dz * 0.71,
            1.3,
            v - j * dx * 0.71,
            1.25,
            4 + rand() * 5,
            1.32,
            j * 0.17,
          )
      } else if (i === 6) {
        box(0x37232b, u, 5, v, 5, 6, 0.42, 0, 0, ang)
        portrait(u - dx * 0.28, 5, v - dz * 0.28, ang + Math.PI, 2.66)
      } else if (i === 7) {
        part('c', brass, u, 5.6, v, 0.59, 7.2, 0.59)
        for (let j = 0; j < 3; j++) skull(u - dx * 0.46, 4 + j * 1.26, v - dz * 0.46, 0.87, bone)
      } else if (i === 8) {
        for (let j = 0; j < 3; j++)
          lit('d', accent, u + dz * j * 0.63, 4 + j * 1.54, v - dx * j * 0.63, 0.24, 0.64, 0.24)
        part('o', trim, u, 5, v, 4, 4, 4, 0, 0.58, ang)
      } else {
        arch(u, 2, v, 4.7, 8, ang)
        for (let j = -1; j < 2; j++)
          box(j ? bone : 0xba4033, u + j * dz, 6.4, v - j * dx, 0.44, 5.3, 0.14, 0.12 * j, 0, 0, ang)
      }
    }
  }
  function landscape() {
    const i = idx,
      c = colors[3],
      k = colors[4]
    if ([0, 2, 3, 9].includes(i)) {
      for (let j = 0; j < 68; j++) {
        let a = j * 2.4,
          r = 52 + rand() * 39
        let X = Math.sin(a) * r,
          Z = Math.cos(a) * r - 31
        if (Z > 0 && Math.abs(X) < 47) continue
        if (Z < -47 && Math.abs(X) < 52) Z -= 93
        for (let l = 0; l < 5; l++)
          part(
            'd',
            i === 3 ? (l % 2 ? 0x691921 : 0x89302a) : 0x182634,
            X + rand() * 14,
            -11,
            Z + rand() * 9,
            17 + rand() * 19,
            17 + rand() * 49,
            21,
            rand() * 0.58 - 0.29,
            0.12,
          )
      }
      for (let j = 0; j < 32; j++) {
        let x = rand() * 32 - 16
        spire(x, -6, -126 - rand() * 12, (26 - Math.abs(x)) * (rand() * 0.65 + 0.6), 2 + rand() * 4, c)
      }
      if (i === 0) {
        for (let j = 0; j < 38; j++) {
          let x = (j % 2 ? 1 : -1) * (17 + rand() * 24)
          tree(x, -2, 14 - rand() * 90, 9 + rand() * 12)
        }
        for (let j = 0; j < 5; j++) {
          let x = -19 - j * 3,
            z = 1 - j * 9
          rock(c, x, 1.3, z, 5, 4, 6)
          part('p', 0x351e24, x, 4.7, z, 6, 3.8, 7, 0, 0, 0.78)
          lit('b', accent, x + 2.52, 2, z, 0.05, 1, 0.6)
        }
        water = new T.Mesh(
          new T.PlaneGeometry(230, 230),
          new T.MeshPhongMaterial({
            color: 0x23545a,
            specular: 0x99aabb,
            shininess: 22,
            normalMap: stone,
            normalScale: new T.Vector2(0.13, 0.13),
          }),
        )
        water.rotation.x = -Math.PI / 2
        water.position.y = -0.83
        scene.add(water)
      }
    }
    if (i === 5) {
      water = new T.Mesh(
        new T.PlaneGeometry(250, 300),
        new T.MeshPhongMaterial({ color: 0x102a48, specular: 0x6199c4, shininess: 47 }),
      )
      water.rotation.x = -Math.PI / 2
      water.position.set(0, -0.83, -35)
      scene.add(water)
    }
    if (i === 8 || i === 5 || i === 2) {
      for (let j = 0; j < 145; j++) {
        let x = (rand() - 0.5) * 95,
          z = -rand() * 85,
          y = rand() * 27 + 7
        if (i === 8) {
          lit('d', accent, x, y, z, 0.27, 0.54, 0.27)
          let r = rand() * 4
          lit('b', 0x7164ba, x + 2, y + r / 2, z, Math.hypot(4, r), 0.025, 0.025, Math.atan(r / 4))
        } else part('d', c, x, -rand() * 18 - 2, z, 2, rand() * 8, 2, rand() * 3)
      }
    }
    for (let { x, y: v, id } of m.tiles) {
      if (v >= 70) {
        district(x, -v, id)
        continue
      }
      if (v < 0) {
        if (v <= -30) deck(x, -v, id)
        else chamber(x, -v, id)
        continue
      }
      let y = height(v),
        z = -v
      if (id === 'G') {
        for (let j = 0; j < 10; j++) rock(c, x, (j + 1) * 0.2 - 0.22, z + 2.25 - j * 0.5, 5, 0.44, 0.51)
        arch(0, 0, z, 4.6, 7)
      } else {
        rock(c, x, y - 0.41, z, 5, 0.82, 5)
        if ([2, 5, 8, 9].includes(i)) {
          part('p', 0x26263b, x, y - 4.1, z, 6.8, 7, 6.8, Math.PI)
          box(k, x, y - 0.37, z, 5.08, 0.12, 5.08)
        }
        if ([1, 6, 7, 9].includes(i) && x === 0) {
          box(i === 9 ? 0xd4b680 : 0x621427, x, y + 0.015, z, 2.52, 0.025, 5)
          for (let s of [-1, 1]) box(brass, s * 1.12, y + 0.031, z, 0.046, 0.014, 5)
        }
        if ([0, 3].includes(i))
          for (let j = 0; j < 21; j++)
            orb(
              j % 2 ? 0x3e4444 : 0x70624d,
              x + rand() * 4.9 - 2.45,
              y,
              z + rand() * 4.9 - 2.45,
              0.07 + rand() * 0.33,
              0.06,
              0.24,
            )
        if (i === 3 && id === 'A') {
          box(k, x, y + 1, z, 1.7, 0.45, 1.6)
          for (let s of [-1, 1]) part('o', brass, x + s * 0.85, y + 0.54, z, 1.2, 1.2, 1.2, 0, 0, 1.57)
        }
        if (i === 1 || i === 7) rock(c, x, 11, z, 5.02, 0.37, 5.02)
        if ((i === 1 && v % 10 === 0) || (i === 7 && v % 15 === 0) || (i === 9 && v % 20 === 0))
          arch(x, y, z, 4.87, 10)
        if (i === 2 && v % 10 === 0) {
          part('o', k, x, y - 0.2, z, 7, 7, 7, 0, 1.57)
        }
      }
      for (let [dx, dz] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        if (!m.has(x + 5 * dx, v - 5 * dz)) {
          const a = x + dx * 2.5,
            b = z + dz * 2.5
          if (id !== 'G') rim(a, y, b, dx, dz)
          box(k, a, y + 0.08, b, dx ? 0.18 : 5, 0.21, dz ? 0.18 : 5)
          if ([0, 3].includes(i)) {
            for (let j = 0; j < 11; j++) {
              let rx = a - dx * (0.2 + rand() * 0.51) + dz * (rand() - 0.5) * 4.7,
                rz = b - dz * (0.2 + rand() * 0.5) + dx * (rand() - 0.5) * 4.7
              for (let l = 0; l < 4; l++)
                part(
                  'grass',
                  l % 2 ? 0x475332 : 0x615331,
                  rx,
                  y + 0.11,
                  rz,
                  0.056,
                  0.12 + rand() * 0.53,
                  0.043,
                  (l - 2) * 0.35,
                )
              if (j % 2)
                part('d', rand() < 0.5 ? 0x913617 : 0xa26624, rx, y + 0.15, rz, 0.13, 0.06, 0.17, 0.6)
            }
          }

          if ((v % 15 === 0 || id === '@') && dx && id !== 'G') flame(a - dx * 0.45, y, b)
        }
    }
    arch(0, 2, -65, 3.5, 5.8)
    if (i === 0) {
      arch(0, 0, -15, 4.88, 5.4)
      for (let x of [-1, 1]) {
        box(0x392c22, x * 2.35, 0.49, -8, 0.099, 0.085, 10.5)
        spire(x * 4.4, -1, -15, 10, 3.4, c)
        for (let j = 0; j < 4; j++)
          spire(x * (3.25 + j * 0.65), -0.3, -13.7, 4.2 + rand() * 3, 0.63, 0x423e39)
        for (let j = 0; j < 6; j++) part('c', brass, x * 2.35, 0.24, -3 - j * 2, 0.15, 0.68, 0.15)
      }
    }
  }
  function shrine(t) {
    const { id, x } = t,
      z = -t.y,
      y = height(t.y),
      i = idx
    if ('BG@'.includes(id)) return
    const col = id === 'H' ? 0x71ebf6 : id === 'L' || id === 'T' ? 0x8bcaff : accent
    shadow(x, y, z, 4.4, 4.4)
    if ('JFSY'.includes(id)) {
      part('c', colors[3], x, 2.65, z, 1.24, 1.3, 1.24)
      part('c', brass, x, 3.33, z, 1.46, 0.17, 1.46)
      if (id === 'J') {
        box(0x783121, x, 3.56, z, 1.36, 0.16, 0.84, 0.12, 0.43)
        box(bone, x, 3.64, z + 0.1, 1.2, 0.07, 0.75, 0.12, 0.43)
      } else if (id === 'F') {
        skull(x, 3.97, z, 0.89, bone)
        lit('o', 0xffb459, x, 4, z - 0.52, 1.72)
      } else if (id === 'S') {
        lit('o', 0x72ffff, x, 4.31, z, 1.83)
        orb(black, x, 4.31, z, 1.44, 0.77, 0.55)
        lit('d', 0x72ffff, x, 4.31, z + 0.28, 0.24, 0.6, 0.23)
      } else {
        for (let j of [-1, 1])
          part('p', brass, x, 4.44 + j * 0.52, z, 1.19, 1.04, 1.19, j === 1 ? Math.PI : 0)
        lit('o', accent, x, 4.44, z, 2.74)
      }
      return
    }
    if ('KNZ'.includes(id)) {
      part('c', colors[3], x, y + 0.56, z, 1.16, 1.12, 1.16)
      for (const h of [0.12, 0.92, 1.14]) part('c', brass, x, y + h, z, 1.29, 0.08, 1.29)
      if (id === 'K') {
        part('l', brass, x, y + 1.49, z, 1.46, 0.65, 1.46, Math.PI)
        lit('c', accent, x, y + 1.82, z, 1.31, 0.04, 1.31)
      } else if (id === 'N') {
        part('d', bone, x, y + 2, z, 0.49, 2.32, 0.49)
        lit('d', accent, x, y + 3.26, z, 0.24, 0.49, 0.24)
      } else {
        for (let a of [0, 1.57]) lit('o', accent, x, y + 1.94, z, 1.58, 1.58, 1.58, 0, 0, a)
      }
      return
    }
    if ('UVW'.includes(id)) {
      part('c', colors[3], x, 0.55, z, 1.2, 1.1, 1.2)
      for (const h of [0.11, 0.95, 1.14]) part('c', brass, x, h, z, 1.32, 0.08, 1.32)
      if (id === 'U') {
        box(0x632217, x, 1.27, z, 1.12, 0.18, 0.72)
        for (let sign of [-1, 1]) {
          box(bone, x + sign * 0.25, 1.4, z, 0.51, 0.08, 0.65, sign * 0.15)
          for (let l = -2; l < 3; l++)
            box(black, x + sign * 0.25, 1.45, z + l * 0.1, 0.33, 0.013, 0.024, sign * 0.15)
        }
      } else if (id === 'V') {
        part('l', 0x823c2a, x, 1.58, z, 0.71, 0.91, 0.71)
        part('c', brass, x, 2.06, z, 0.55, 0.13, 0.55)
        lit('s', 0x94f8ed, x, 2.37, z, 0.3, 0.5, 0.3)
      } else {
        const robe = [
          0x4a2035, 0x263344, 0x251c3c, 0x631920, 0x693749, 0x164152, 0x331523, 0x384335, 0x1d1b3d, 0x6a4832,
        ][idx]
        part('l', robe, x, 1.58, z, 1.23, 0.9, 1.2, Math.PI)
        for (let j = 0; j < 20; j++) {
          const a = (j * Math.PI) / 10
          part(
            'p',
            j % 4 ? robe : brass,
            x + 0.48 * Math.sin(a),
            1.57,
            z + 0.48 * Math.cos(a),
            0.18,
            0.88,
            0.18,
            Math.PI,
          )
        }
        for (const y of [1.32, 1.78, 1.9])
          part('c', brass, x, y, z, y === 1.32 ? 0.94 : 1.28, 0.046, y === 1.32 ? 0.94 : 1.28)
        return
      }
      glow(x, 1.97, z, accent, 2.3)
      return
    }
    if ('123'.includes(id)) {
      const n = Number(id),
        h = y + 2.55,
        w = 1.6 - 0.23 * n
      arch(x, y, z, 3.8, 4.7)
      for (let j = 0; j < 3; j++)
        part(
          'c',
          j === 1 ? brass : colors[3],
          x,
          y + 0.17 + j * 0.27,
          z,
          1.9 - j * 0.24,
          0.31,
          1.9 - j * 0.24,
        )
      part('c', brass, x, h + 0.95, z, 0.07, 2.1, 0.07)
      part('l', brass, x, h, z, w, 1.17, w)
      for (let k of [-0.57, -0.41, 0.4])
        part('c', bone, x, h + k, z, w * (k > 0 ? 0.83 : 1.13), 0.082, w * (k > 0 ? 0.83 : 1.13))
      lit('s', accent, x, h - 0.79, z, 0.34)
      for (let j = 0; j < n; j++)
        lit('d', accent, x + (j - (n - 1) / 2) * 0.34, h + 0.03, z + w * 0.48, 0.18, 0.4, 0.18)
      glow(x, h - 0.76, z, accent, 2.2)
      for (let sign of [-1, 1]) flame(x + sign * 1.6, y, z + 0.38)
      return
    }
    if (id === 'X') {
      lit('o', accent, x, 4.1, z, 3.1)
      glow(x, 4, z, accent, 5)
      return
    }
    for (let j = 0; j < 3; j++)
      part(
        'c',
        j === 1 ? brass : colors[3],
        x,
        y + [0.09, 0.24, 0.68][j],
        z,
        [1.34, 1.14, 0.91][j],
        [0.18, 0.13, 0.8][j],
        [1.34, 1.14, 0.91][j],
      )
    part('c', brass, x, y + 1.1, z, 1.15, 0.095, 1.15)
    if (id === 'P') {
      box(0x632217, x, 1.27, z, 0.84, 0.16, 0.51, 0, 0.33)
      box(bone, x, 1.36, z, 0.78, 0.051, 0.47, 0, 0.33)
      for (let j = 0; j < 4; j++)
        box(
          0x39211c,
          x - 0.05,
          1.43 - j * 0.024,
          z - 0.12 + j * 0.077,
          0.51 - j * 0.04,
          0.008,
          0.021,
          0,
          0.33,
        )
      part('c', 0xb61917, x + 0.24, 1.39, z + 0.09, 0.15, 0.07, 0.15, 0, 0.33)
      lit('d', 0xffdc93, x, 1.81, z, 0.075, 0.29, 0.075)
      glow(x, 1.61, z, 0xffcb66, 1.46)
      return
    }
    if (m.sites.P === undefined && id === 'A') {
      portrait(x, 2.29, z, 0)
      lit('o', col, x, 2, z + 0.5, 1.6)
      return
    }
    if (id === 'R' && i === 0) return
    if (id === 'R') {
      if (i === 1) {
        skull(x, 1.53, z, 0.68)
        part('p', brass, x, 2.04, z, 0.52, 0.8, 0.55)
      } else if (i === 2) {
        part('o', brass, x, 1.94, z, 1.55)
        lit('s', accent, x, 1.94, z, 0.5)
      } else if (i === 3) {
        for (let j of [-1, 1]) part('l', 0x702433, x + j * 0.26, 1.55, z, 0.31, 1.1, 0.42, j * 0.38)
        part('c', 0x312a29, x, 2.1, z, 0.61, 0.47, 0.6)
      } else if (i === 4) {
        orb(0xb72331, x, 1.73, z, 0.89, 1.08, 0.87)
        lit('s', accent, x, 1.73, z + 0.39, 0.51, 0.33, 0.2)
        orb(black, x, 1.73, z + 0.5, 0.09, 0.26, 0.09)
      } else if (i === 5) {
        skull(x, 1.79, z, 0.76, 0x8097f8)
        lit('o', accent, x, 2.39, z, 0.84, 0.84, 0.84, 0, 1.57)
      } else if (i === 6) {
        portrait(x, 1.89, z, 0, 2)
      } else if (i === 7) {
        skull(x, 1.79, z, 0.8, brass)
        for (let j = -2; j <= 2; j++) part('p', brass, j * 0.15, 2.22, z, 0.23, 0.69, 0.19, -j * 0.21)
      } else if (i === 8) {
        for (let j = 0; j < 3; j++) part('o', brass, x, 1.92, z, 1.6, 1.6, 1.6, 0, j * 0.7, j * 0.45)
        lit('d', accent, x, 1.92, z, 0.62, 1.08, 0.62)
      } else wings(x, 1.62, z, 0.81, bone)
      glow(x, 1.86, z, accent, 2.1)
      return
    }
    if (id === 'H') {
      lit('d', col, x, y + 1.85, z, 0.44, 1.31, 0.44)
      part('o', brass, x, y + 1.9, z, 1.6)
      for (let j = 0; j < 7; j++) {
        let a = j * 0.897
        lit('b', 0xffdba6, x + 0.72 * Math.cos(a), 0.25, z + 0.72 * Math.sin(a), 0.078, 0.5, 0.078)
      }
    } else if (id === 'L') {
      box(bone, x, 1.33, z, 0.8, 0.08, 0.56, 0, 0.33)
      lit('o', col, x, 1.92, z, 0.47)
    } else if (id === 'T') {
      skull(x, 1.7, z, 0.88)
      lit('o', col, x, 2.32, z, 1, 1, 1, 0, 1.57)
    } else if (id === 'R') {
      return
    } else if (i === 1 || (i === 0 && id === 'D')) {
      part('l', brass, x, 1.83, z, 1.12, 0.97, 1.12)
      part('c', brass, x, 1.38, z, 1.29, 0.17, 1.29)
      orb(brass, x, 1.23, z, 0.24)
      part('o', brass, x, 2.39, z, 0.36)
    } else if (i === 6) {
      portrait(x, 2.29, z, 0)
      if (id === 'A') lit('o', col, x, 2, z + 0.5, 1.6)
    } else if (i === 0) {
      rock(colors[3], x, 1.6, z, 0.82, 1.22, 0.42)
      lit('b', accent, x, 1.74, z + 0.219, 0.05, 0.69, 0.03)
      lit('b', accent, x, 1.84, z + 0.22, 0.45, 0.05, 0.03)
    } else if (i === 4 || i === 7 || i === 5) skull(x, 1.82, z, 1.04, i === 4 ? 0xbb393b : bone)
    else {
      for (let j = 0; j < 3; j++) part('o', brass, x, 1.96, z, 1.72, 1.72, 1.72, 0, j * 0.63, j * 0.24)
      lit('d', col, x, 1.96, z, 0.54, 0.81, 0.54)
    }
    glow(x, 1.96, z, col, 2.47)
  }
  function mask(q) {
    if (!q) return null
    const g = (root = group(q.x, 2.4, -q.y))
    part('o', brass, 0, 0.1, -0.28, 1.95)
    part('o', accent, 0, 0.1, -0.28, 1.8)
    for (let j = 0; j < 12 + idx; j++) {
      const a = (j * 2 * Math.PI) / (12 + idx)
      part(
        'd',
        j % 2 ? brass : bone,
        1.03 * Math.sin(a),
        0.1 + 1.03 * Math.cos(a),
        -0.28,
        0.095,
        j % 2 ? 0.28 : 0.59,
        0.1,
        -a,
      )
    }
    orb(0x30222b, 0, 0.08, -0.05, 1, 1.2, 0.89)
    const face = (root = group(0, 0, 0, g))
    skull(0, 0, 0, 0.86, idx === 5 ? 0x86b9c9 : idx === 9 ? brass : 0xcfa986)
    for (let side of [-1, 1]) {
      lit('d', accent, side * 0.18, 0.002, 0.402, 0.047, 0.107, 0.04)
      box(brass, side * 0.19, 0.112, 0.361, 0.422, 0.044, 0.08, side * 0.26)
      part('d', brass, side * 0.36, -0.22, 0.25, 0.115, 0.59, 0.117, -side * 0.19)
      if (idx % 3 === 0)
        for (let k = 0; k < 4; k++)
          part(
            'p',
            bone,
            side * (0.4 + 0.12 * k),
            0.49 + k * 0.061,
            0,
            0.123,
            0.64 - k * 0.084,
            0.13,
            -side * (0.24 + k * 0.22),
          )
      if (idx % 3 === 1) part('o', brass, side * 0.425, -0.23, 0.16, 0.35)
    }
    for (let j = -2; j <= 2; j++)
      part(
        'd',
        j % 2 ? brass : accent,
        j * 0.15,
        0.49,
        0.21,
        0.128,
        0.75 - Math.abs(j) * 0.19,
        0.084,
        -j * 0.21,
      )
    const seal = (root = group(0, -0.27, 0.45, face))
    box(0x701626, 0, 0, 0, 0.51, 0.19, 0.04)
    lit('d', accent, 0, 0, 0.03, 0.11, 0.21, 0.04)
    g.userData = { face, seal }
    return g
  }
  function figure(i, hostile) {
    const g = (root = group()),
      c = hostile
        ? 0x291e31
        : [
            0x16232a, 0x765957, 0x362b4b, 0x621a24, 0x751724, 0x273b71, 0x4c1026, 0x632336, 0x15142a,
            0x615145,
          ][i]
    if (!hostile && i === 2) {
      for (let j = 0; j < 3; j++) {
        part('o', brass, 0, 1.94, 0, 2.1 + j * 0.41, 2.1 + j * 0.41, 2.1 + j * 0.41, 0, j * 0.66, 0.45 * j)
      }
      orb(black, 0, 1.94, 0, 1.74)
      lit('o', accent, 0, 1.94, 0.39, 1.69)
      for (let j = 0; j < 24; j++) {
        let a = (j * Math.PI) / 12
        part(
          'p',
          j % 2 ? brass : bone,
          1.32 * Math.sin(a),
          1.94 + 1.32 * Math.cos(a),
          0,
          0.1,
          j % 2 ? 0.77 : 1.55,
          0.14,
          -a,
        )
      }
      for (let j = -1; j < 2; j++) lit('d', accent, j * 0.35, 1.85, 0.89, 0.12, 0.32, 0.11)
    } else if (!hostile && i === 5) {
      for (let j = 0; j < 9; j++) {
        let a = j * 2.399
        skull(Math.sin(a) * 1.12, 1 + j * 0.29, 0.49 * Math.cos(a), 0.53, 0x8297ca)
        for (let k = 0; k < 4; k++)
          lit(
            'b',
            k % 2 ? 0x347a86 : 0x4064b7,
            Math.sin(a) * 1.12 + k * 0.06,
            0.48 + j * 0.145,
            0.49 * Math.cos(a),
            0.016,
            1 + j * 0.29,
            0.017,
          )
      }
      lit('o', accent, 0, 1.96, -0.55, 3.54)
      skull(0, 1.92, 0.1, 1.15, bone)
    } else if (!hostile && i === 8) {
      orb(black, 0, 2, 0, 2.36)
      lit('o', 0x886adc, 0, 2, 0.37, 2.33)
      for (let j = 0; j < 46; j++) {
        let a = j * 2.4,
          r = 0.17 + j * 0.021
        lit(
          'd',
          j % 3 ? accent : bone,
          Math.cos(a) * r,
          2 + Math.sin(a) * r,
          1.13 - r * 0.23,
          0.06,
          0.12,
          0.06,
        )
      }
      for (let j = 0; j < 9; j++) {
        let a = j * 0.698
        for (let k = 0; k < 6; k++) {
          let r = 1.28 + k * 0.135,
            b = a + k * 0.14
          part(
            'l',
            k === 5 ? brass : 0x33244b,
            Math.sin(b) * r,
            2 + r * Math.cos(b),
            -0.22 + k * 0.12,
            0.34 - k * 0.036,
            0.43,
            0.32 - k * 0.034,
            -b - 0.84,
          )
        }
      }
    } else if (i === 4 && !hostile) {
      for (let j = 0; j < 18; j++) {
        let a = j * 0.349
        orb(c, Math.sin(a), 1.53 + 1.29 * Math.cos(a), 0, 0.62, 0.66, 0.55)
        part('p', bone, 0.84 * Math.sin(a), 1.53 + 1.07 * Math.cos(a), 0.22, 0.19, 0.63, 0.17, Math.PI - a)
      }
      lit('s', accent, 0, 1.55, 0, 1.1, 0.63, 0.5)
      orb(black, 0, 1.54, 0.26, 0.23, 0.69, 0.16)
    } else {
      part('l', c, 0, 0.78, 0, 1.14, 1.64, 0.85)
      for (let j = -3; j <= 3; j++)
        part('p', j % 2 ? c : 0x221b2a, 0.122 * j, 0.71, 0.29, 0.24, 1.49, 0.21, j * 0.067)
      part('l', hostile ? c : colors[4], 0, 1.49, 0, 0.85, 0.81, 0.59, Math.PI)
      orb(black, 0, 2.04, 0, 0.68, 0.83, 0.68)
      if (i === 1 || i === 7 || i === 5) skull(0, 2, 0.19, 0.54)
      if (i === 6 && !hostile) {
        for (let side of [-1, 1]) {
          box(brass, side * 1.13, 1.85, -0.54, 0.12, 3.65, 0.18)
          box(brass, 0, 1.85 + 1.79 * side, -0.54, 2.38, 0.13, 0.18)
          for (let j = 0; j < 7; j++) part('d', bone, side * 1.13, 0.37 + j * 0.5, -0.4, 0.15, 0.22, 0.11)
        }
        for (let j = 0; j < 6; j++) {
          let a = j * 1.047
          orb(0x664063, 0.43 * Math.sin(a), 2.33 + 0.46 * Math.cos(a), 0.03, 0.22, 0.63, 0.24, -a)
          lit('s', accent, 0.43 * Math.sin(a), 2.33 + 0.46 * Math.cos(a), 0.16, 0.093, 0.062, 0.1)
        }
      }
      if (i === 3 && !hostile) {
        for (let j = 0; j < 6; j++) {
          part('l', j % 2 ? 0x514548 : 0x454451, 0, 1.01 + j * 0.123, 0, 0.78 + j * 0.037, 0.2, 0.77)
        }
        box(0x535360, 0, 2.1, 0, 0.6, 0.62, 0.55)
        box(0x100710, 0, 2.06, 0.31, 0.58, 0.13, 0.086)
        part('c', 0x471327, -0.88, 1.24, 0.32, 1.17, 0.23, 1.17, 0, 1.57)
        part('o', brass, -0.88, 1.24, 0.47, 1.1)
        part('d', brass, -0.88, 1.24, 0.51, 0.37, 0.75, 0.19)
        part('d', 0xa8becd, 0.87, 0.55, 0.44, 0.17, 1.38, 0.1)
      }
      if (i === 0) {
        part('p', 0x514950, 0, 1.94, 0.53, 0.36, 0.83, 0.33, 0, 1.79)
      }
      for (let s of [-1, 1]) {
        orb(brass, s * 0.435, 1.78, 0, 0.47, 0.29, 0.54)
        const shoulder = (root = group(s * 0.435, 1.78, 0, g))
        part('l', c, 0, -0.26, 0, 0.32, 0.6, 0.36)
        const elbow = (root = group(0, -0.52, 0, shoulder))
        part('l', colors[4], 0, -0.19, 0, 0.22, 0.46, 0.24)
        orb(bone, 0, -0.46, 0.03, 0.19, 0.32, 0.23)
        for (let finger = -1; finger <= 1; finger++)
          part('p', bone, finger * 0.06, -0.66, 0.08, 0.05, 0.27, 0.055, Math.PI, -0.3)
        ;(g.userData.arms ??= []).push({ shoulder, elbow, side: s })
        root = g
        lit('s', hostile ? 0xff4433 : accent, s * 0.119, 2.077, 0.329, 0.094, 0.049, 0.079)
        if (i === 7 || i === 5) skull(s * 0.68, 2.43, 0.04, 0.47)
        if (i === 0 || i === 3 || i === 8) part('p', brass, s * 0.31, 2.42, 0, 0.23, 0.78, 0.22, -s * 0.43)
      }
      if (!hostile) {
        lit('o', accent, 0, 2.16, -0.37, 1.68)
        if ([0, 2, 9].includes(i)) wings(0, 1.77, -0.27, 1.14, i === 9 ? bone : 0x25212b)
        if (i === 1 || i === 6) {
          part('c', brass, 0.81, 1.47, 0.19, 0.05, 2.94, 0.05)
          part('o', brass, 0.81, 3.09, 0.19, 0.48)
        }
        for (let j = -2; j <= 2; j++) part('p', brass, j * 0.119, 2.42, 0.12, 0.17, 0.42, 0.18, -j * 0.12)
      }
    }
    shadow(0, -0.045, 0, 4)
    g.scale.setScalar(hostile ? 1 : 1.88)
    return g
  }
  function raven() {
    let g = (root = group())
    orb(0x162436, 0, 0.32, 0, 0.41, 0.53, 0.78, 0, -0.35)
    orb(black, 0, 0.61, 0.29, 0.41)
    part('p', 0x463d3c, 0, 0.59, 0.63, 0.183, 0.47, 0.17, 0, 1.64)
    for (let s of [-1, 1]) {
      lit('s', accent, s * 0.17, 0.65, 0.38, 0.064)
      part('c', black, s * 0.1, 0.14, 0, 0.038, 0.29, 0.04)
      let wing = (root = group(s * 0.14, 0.45, 0, g))
      for (let j = 0; j < 6; j++)
        part(
          'l',
          j % 2 ? 0x192139 : 0x0b121e,
          s * (0.42 - j * 0.022),
          -0.028,
          -j * 0.12,
          0.16,
          1 - j * 0.049,
          0.15,
          s * 1.39,
          0.12,
        )
      wing.name = 'wing'
      wing.userData.s = s
      root = g
    }
    for (let j = -2; j <= 2; j++) part('l', black, j * 0.044, 0.24, -0.54, 0.1, 0.76, 0.13, 0, 1.67, j * 0.08)
    return g
  }
  function load(s) {
    if (scene) {
      sun?.shadow.dispose()
      rig?.mesh.skeleton.dispose()
      scene.traverse((o) => {
        if (o.isInstancedMesh) o.dispose()
        if (!o.isSprite && o.geometry && !Object.values(geo).includes(o.geometry)) o.geometry.dispose()
        o.material?.dispose()
      })
      stone.dispose()
      halo.dispose()
    }
    m = mapFor(s)
    idx = s.inside ? 8 : s.i
    colors = tones[idx]
    accent = colors[5]
    seed = 7124 + idx
    glints = []
    scene = new T.Scene()
    scene.add(camera)
    camera.clear()
    scene.background = new T.Color(colors[0])
    scene.fog = new T.FogExp2(colors[0], idx === 0 ? 0.033 : 0.024)
    sky = firmament(idx)
    sky.renderOrder = 99
    scene.add(sky)
    scene.add(new T.HemisphereLight(idx === 3 ? 0xffb49b : 0xc2dcff, 0x825342, 1.52))
    sun = new T.DirectionalLight(idx === 0 ? 0xcffaff : 0xffe6c1, 2.23)
    sun.position.set(6, 10, -8)
    scene.add(sun)
    sun.shadow.mapSize.set(1024, 1024)
    Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 0.1, far: 90 })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.normalBias = 0.06
    scene.add(sun.target)
    lantern = new T.PointLight(accent, 12, 10, 1.45)
    scene.add(lantern)
    lastCull = ''
    quality = -1
    torch = new T.PointLight(0xffbb78, 14, 9, 1.6)
    scene.add(torch)
    batches = new Map()
    materials = new Map()
    water = null
    stone = texture('stone', rand)
    halo = texture('halo', rand)
    shade = new T.MeshBasicMaterial({
      map: halo,
      color: 0x000000,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
    })
    vis = []
    root = world = group()
    landscape()
    // Rose window above the portcullis. Keep the floor and stair clear.
    arch(0, 1, -45, 5.5, 7.2)
    for (const side of [-1, 1]) {
      spire(side * 3.35, 1, -45, 9 + (idx % 4), 1.05, colors[3])
      for (let j = 0; j < 3; j++)
        rock(colors[3], side * (3.45 + j * 0.45), 4 - j * 0.63, -45, 0.65, 6 - j * 1.25, 1.45)
    }
    const petals = 6 + idx
    for (let n = 0; n < petals; n++) {
      let a = (n * Math.PI * 2) / petals
      lit(
        'd',
        n % 2 ? colors[4] : accent,
        Math.sin(a) * 1.12,
        9.75 + Math.cos(a) * 1.12,
        -44.85,
        3.8 / petals,
        1.7,
        0.19,
        -a,
      )
    }
    for (let size of [1.05, 3.94, 4.27]) part('o', brass, 0, 9.75, -45, size)
    lit('s', accent, 0, 9.75, -45, 0.71)

    for (let t of Object.values(m.sites)) shrine(t)
    weather = atmosphere(idx, accent, rand)
    if (water) water.material.onBeforeCompile = weather.sea
    scene.add(weather.streaks)
    rig = hunter(idx % 5)
    scene.add(rig.mesh)
    rig.shadow = new T.Mesh(geo.q, shade)
    rig.shadow.rotation.x = -Math.PI / 2
    rig.shadow.scale.set(2.4, 1.8, 1)
    scene.add(rig.shadow)
    for (let { k, mat, items } of batches.values()) {
      if (mat.isMeshLambertMaterial) mat.onBeforeCompile = weather.shade
      let a = new T.InstancedMesh(geo[k], mat, items.length)
      items.forEach(([matrix, col], j) => {
        a.setMatrixAt(j, matrix)
        a.setColorAt(j, col)
      })
      a.receiveShadow = true
      a.castShadow = k !== 'grass' && !mat.isMeshBasicMaterial
      world.add(a)
      if (items.length > 36) {
        geo[k].computeBoundingSphere()
        let bounds = items.map(([mat]) => geo[k].boundingSphere.clone().applyMatrix4(mat))
        a.frustumCulled = false
        vis.push({ k, a, bounds, items, previous: new Int32Array(items.length).fill(-1) })
      }
    }
    batches.clear()
    gate = root = group(0, 1, -45)
    for (let j = -6; j <= 6; j++) {
      part('c', brass, j * 0.35, 2.2, 0, 0.09, 5.76, 0.09)
      part('p', brass, j * 0.35, -0.61, 0, 0.26, 0.53, 0.26, Math.PI)
    }
    for (let j = 0; j < 3; j++) box(colors[4], 0, j * 1.56, 0, 4.86, 0.13, 0.19)
    shutter = root = group(0, 0, -22.5)
    rock(colors[3], 0, 2, 0, 5, 5, 0.18)
    phantom = root = group()
    for (let j = 0; j < 7; j++) {
      const w = (j - 3) * 0.07
      part('p', 0x12161a, w, 0.94, 0, 0.19, 1.9, 0.27, w * 0.36)
    }
    orb(black, 0, 1.87, 0, 0.41, 0.59, 0.49)
    for (let w of [-0.08, 0.08]) lit('s', 0xe8faff, w, 1.91, 0.225, 0.043)
    judge = mask(m.sites.W)
    boss = figure(idx, false)
    enemy = figure(idx, true)
    root = enemy
    if (idx === 5 || idx === 8)
      for (let j = 0; j < 3; j++)
        part(
          'o',
          idx === 5 ? 0x89bcbc : brass,
          0,
          2.16,
          -0.28,
          1.3 + j * 0.26,
          1.3 + j * 0.26,
          1.3 + j * 0.26,
          0,
          j * 0.57,
        )
    if (idx === 4 || idx === 9)
      for (let side of [-1, 1])
        for (let n = 0; n < 5; n++)
          part(
            'p',
            bone,
            side * (0.52 + n * 0.095),
            1.67 + n * 0.115,
            -0.19,
            0.12,
            0.87,
            0.15,
            -side * (0.3 + n * 0.17),
          )
    bird = raven()
    guide = root = group()
    lit('d', 0xffdf8a, 0, 0, 0, 0.16, 0.41, 0.16)
    glow(0, 0, 0, 0xffbc53, 1.1)
    eye = root = group()
    for (let j = 0; j < 16; j++) lit('d', 0x82ffe2, 0, 0, 0, 0.085, 0.12, 0.15)
    root = camera
    spellRing = lit('o', 0x66e8f7, 0, 0, -0.8, 0.4)
    hand = root = group(0, 0, 0, camera)
    part('l', 0x46212b, 0, -0.1, 0, 0.073, 0.28, 0.078)
    part('d', 0xd1dadd, 0, 0.27, 0, 0.067, 0.69, 0.053)
    box(brass, 0, 0.006, 0, 0.24, 0.022, 0.038)
    lit('d', 0x66e8f7, 0, 0.02, 0.031, 0.034, 0.051, 0.035)
    const a = new Float32Array(1500)
    for (let j = 0; j < a.length; j += 3) {
      a[j] = rand() * 54 - 27
      a[j + 1] = rand() * 15
      a[j + 2] = rand() * -75
    }
    let dustGeo = new T.BufferGeometry()
    dustGeo.setAttribute('position', new T.BufferAttribute(a, 3))
    dust = new T.Points(
      dustGeo,
      new T.PointsMaterial({ color: accent, size: 0.055, transparent: true, opacity: 0.8 }),
    )
    scene.add(dust)
    mist = group()
    const fogMat = new T.SpriteMaterial({ map: halo, color: colors[1], transparent: true, depthWrite: false })
    for (let j = 0; j < 23; j++) {
      const veil = new T.Sprite(fogMat)
      veil.position.set(0, 0.27 + height(j * 5), -j * 5)
      veil.scale.set(14, 1.9 + (j % 3) * 0.51, 1)
      mist.add(veil)
    }
  }
  let lastSize = '',
    lastT = 0
  function frame(s, t, o, mob, target, track, action) {
    if (m !== mapFor(s)) {
      load(s)
      lastSize = ''
    }
    if (quality !== o.quality) {
      quality = o.quality
      web.shadowMap.enabled = quality >= 3
      sun.castShadow = quality >= 3
      scene.traverse((x) => {
        if (x.material) x.material.needsUpdate = true
      })
      lastCull = ''
    }
    if (quality >= 3) {
      // Only the static batches cast shadows. Snap the shadow camera to a texel-aligned grid.
      const x = Math.round(s.x / 2.75) * 2.75,
        z = -Math.round(s.y / 2.75) * 2.75
      sun.shadow.autoUpdate = false
      if (sun.target.position.x !== x || sun.target.position.z !== z || !lastCull)
        sun.shadow.needsUpdate = true
      sun.position.set(x + 12, 27, z - 16)
      sun.target.position.set(x, 0, z)
    }
    lantern.position.set(target.x, height(target.y) + 2.55, -target.y + 1)
    lantern.intensity = (o.markers ? 13 : 0) * (1 + 0.12 * Math.sin(t * 3))
    let w = innerWidth,
      h = innerHeight,
      scale = Math.min(devicePixelRatio, [1, 1, 1, 1.5, 2][o.quality]),
      width = Math.min(w * scale, [540, 850, 1280, 1920, 3000][o.quality])
    let key = w + ' ' + h + ' ' + width + ' ' + o.fov
    if (key !== lastSize) {
      web.setSize(width, (width * h) / w, false)
      camera.aspect = w / h
      camera.fov = o.fov
      camera.updateProjectionMatrix()
      lastSize = key
    }
    const y = height(s.y),
      dt = t === 0 ? 0.033 : Math.min(0.1, Math.abs(t - lastT))
    lastT = t
    camera.position.set(s.x, y + action.h, -s.y)
    camera.rotation.set(s.pitch, -s.a, 0, 'YXZ')
    weather.update(s, t, o)
    sky.position.copy(camera.position)
    sky.material.uniforms.t.value = o.still ? 0 : t
    if (water) {
      water.position.y = -0.88 + 0.06 * Math.sin(t * 0.9)
      water.rotation.z = 0.03 * Math.sin(t * 0.24)
    }
    torch.position.copy(camera.position)
    torch.position.y += 0.21
    torch.color.set(s.eye ? 0x62fbff : s.ink > 60 ? 0xff6655 : 0xffc087)
    torch.intensity = 13 + o.effects * 0.01 * Math.sin(t * 5)
    scene.fog.density = (idx === 0 ? 0.029 : 0.022) + (s.eye ? -0.009 : s.ink * 0.000064)
    glints.forEach((g, j) => (g.material.opacity = 0.58 + (Math.sin(j + t * 7) * 0.09 * o.effects) / 100))
    gate.position.y = T.MathUtils.damp(gate.position.y, s.open ? 9 : 1, 7, dt)
    shutter.visible = idx === 1 && s.stage === 1
    dust.position.set(Math.sin(t * 0.32) * 1.23, 1.7 * Math.sin(t * 0.45), 0)
    dust.visible = o.effects > 10
    dust.geometry.setDrawRange(0, [60, 125, 225, 370, 500][quality])
    mist.visible = quality > 0 && o.mist > 0 && o.effects > 0
    if (mist.visible) {
      mist.children[0].material.opacity = ((0.21 * o.mist * o.effects) / 10000) * (s.eye ? 0.25 : 1)
      mist.children.forEach((v, j) => {
        v.visible = Math.abs(v.position.z + s.y) < quality * 7 + 6
        v.position.x = 5 * Math.sin(j * 4 + (o.still ? 0 : t * 0.13))
      })
    }
    if (judge) {
      const q = m.sites.W,
        n = s.houses[s.i]
      judge.visible = dist(s, q) < 18
      judge.position.y = 2.4 + (n === 4 ? -0.31 : 0.05 * Math.sin(t * 1.7))
      judge.rotation.y = Math.atan2(s.x - q.x, q.y - s.y)
      judge.userData.seal.visible = n === 5
      judge.userData.face.rotation.x = n === 4 ? 0.68 : o.still ? 0.18 : 0.18 + 0.047 * Math.sin(t * 1.9)
      judge.userData.face.rotation.z = n === 4 ? 0.12 : s.eye ? -0.23 : 0
    }
    const apparition = mob || action.fall
    rig.shadow.visible = rig.mesh.visible = !!apparition?.hunter
    if (rig.mesh.visible) {
      const f = apparition
      rig.mesh.position.set(f.x, height(f.y) + 0.05, -f.y)
      rig.shadow.position.set(f.x, height(f.y) + 0.075, -f.y)
      if (mob) rig.mesh.rotation.y = Math.atan2(s.x - f.x, f.y - s.y)
      rig.pose(f, t, dt, mob ? 0 : 1 - f.left / 0.75, o.still)
    }
    if (action.fall && !mob) {
      const f = action.fall
      enemy.visible = true
      enemy.position.set(f.x, height(f.y) + 0.05, -f.y)
      enemy.scale.y = Math.max(0.02, f.left / 0.75)
      enemy.rotation.z = (0.75 - f.left) * 0.32
    }
    boss.position.set(0, 2.13 + 0.14 * Math.sin(t * 1.9), -55)
    boss.rotation.y = Math.atan2(s.x, 55 - s.y)
    boss.visible = s.votes.length <= s.i && !s.inside && (quality > 1 || s.y > 22)
    if (!action.fall || mob)
      enemy.visible = !!mob && (!mob.hidden || s.eye) && (quality > 1 || dist(s, mob) < (quality ? 28 : 20))
    if (mob) {
      enemy.position.set(mob.x, height(mob.y) + 0.11 + 0.095 * Math.sin(t * 4), -mob.y)
      enemy.rotation.y = Math.atan2(s.x - mob.x, mob.y - s.y)
      enemy.rotation.x = T.MathUtils.damp(
        enemy.rotation.x,
        mob.wind ? 0.39 : mob.timer > 0.78 ? -0.32 : mob.fear > 0 ? 0.21 : 0,
        11,
        dt,
      )
    }
    if (rig.mesh.visible) enemy.visible = false
    const r = m.sites.R,
      fly = s.read && dist(s, r) > 3
    const dx = Math.cos(s.a),
      dz = Math.sin(s.a)
    const dest = (bird.userData.destination ??= new T.Vector3())
    dest.set(
      fly ? s.x + 1.7 * dz - 1.08 * dx : r.x + (s.i ? 1.16 : 0),
      fly ? y + 2.04 + 0.21 * Math.sin(t * 2) : idx === 0 ? 1.18 : 1.47,
      fly ? -s.y - 1.7 * dx - 1.08 * dz : -r.y,
    )
    phantom.visible = action.haunt > 0 && o.effects > 0
    if (phantom.visible) {
      if (!phantom.userData.locked) {
        phantom.position.set(s.x + dz * 3 + dx * 1.22, y, -s.y - dx * 3 + dz * 1.22)
        phantom.rotation.y = -s.a
        phantom.userData.locked = true
      }
      phantom.scale.setScalar(Math.min(1, action.haunt))
    } else phantom.userData.locked = false
    if (!bird.userData.ready) {
      bird.position.copy(dest)
      bird.userData.ready = true
    }
    bird.position.lerp(dest, 1 - Math.exp(-dt * 5))
    bird.rotation.z =
      fly && !o.still
        ? clamp((bird.position.x - dest.x) * dx + (bird.position.z - dest.z) * dz, -0.35, 0.35)
        : 0
    bird.rotation.x = fly ? -0.09 : s.eye ? 0.21 : 0.07 * Math.sin(t * 2.5)
    bird.rotation.y = fly ? -s.a + Math.PI : 1.17 + 0.28 * Math.sin(t * 1.2)
    bird.children.forEach((b) => {
      if (b.name === 'wing') {
        b.rotation.z = b.userData.s * (fly ? 0.71 * Math.sin(t * 9) : -0.34)
        b.rotation.y = b.userData.s * (fly ? 0.1 : 1.18)
      }
    })
    bird.scale.setScalar(fly ? 0.48 : 1.17)
    bird.visible = (s.i === 0 || fly) && s.y > -2.5
    guide.visible = o.markers
    guide.position.set(
      target.x,
      height(target.y) + (target.id === 'R' && s.i === 6 ? 4.21 : 2.96) + Math.sin(t * 2) * 0.12,
      -target.y,
    )
    eye.visible = s.eye
    if (s.eye)
      eye.children.forEach((b, j) => {
        let a = track[Math.floor(j / 3)] || target,
          c = track[Math.floor(j / 3) + 1] || target,
          k = (j % 3) / 3
        b.position.set(
          a.x + (c.x - a.x) * k,
          height(a.y + (c.y - a.y) * k) + 0.19 + 0.04 * Math.sin(t * 3 + j),
          -a.y - (c.y - a.y) * k,
        )
      })
    spellRing.visible = action.cast > 0 && o.effects > 0 && !o.flash
    if (spellRing.visible) {
      spellRing.material.color.set([0x66e8f7, 0xb395ef, 0xe2be7e, 0x7afda4][s.spell])
      spellRing.scale.setScalar(o.still ? 0.66 : 1.55 - action.cast)
    }
    hand.visible = action.attack > 0 || action.block || o.blade
    const recoil = action.attack * (o.still ? 0.4 : 1)
    hand.position.set(0.32 - recoil * 0.31, -0.34 + recoil * 0.17 + (action.block ? 0.16 : 0), -0.54)
    hand.rotation.set(-0.71 - recoil * 1.25, 0, action.block ? 1.36 : -0.27 + recoil * 1.32)
    hand.children[1].scale.x = [0.067, 0.095, 0.135, 0.049][s.weapon]
    hand.children[1].material.color.set([0xd1dadd, 0xe9f9ff, 0xb7a3ff, 0xc08643][s.weapon])
    hand.children[2].scale.x = s.weapon === 3 ? 0.08 : 0.24
    hand.children[3].position.y = s.weapon === 3 ? 0.58 : 0.02
    hand.children[3].scale.setScalar(s.weapon === 3 ? 0.12 : 0.04)
    hand.scale.y = [1, 0.72, 1.17, 1.45][s.weapon]
    if (mob) {
      enemy.rotation.z = 0.065 * Math.sin(t * (2 + idx * 0.3))
      enemy.scale.y = 1 + 0.06 * Math.sin(t * 2.7 + idx)
    }
    for (const g of [enemy, boss]) {
      if (g === enemy && !mob) continue
      if (!g.visible || !g.userData.arms) continue
      const attacking = g === enemy && mob.timer > 0.78
      const reach = g === enemy && mob.wind ? -0.62 : attacking ? Math.sin((1.48 - mob.timer) * 4.48) : 0
      const recoil = g === enemy ? (mob.hit || 0) * 2 : 0
      const stride = g === enemy && mob.alert > 0 ? 0.46 : 0.09
      for (const { shoulder, elbow, side } of g.userData.arms) {
        shoulder.rotation.z = side * (0.35 + recoil)
        shoulder.rotation.x = T.MathUtils.damp(
          shoulder.rotation.x,
          side * stride * Math.sin(t * (stride > 0.1 ? 6 : 1.75)) - reach * 1.36 + recoil,
          16,
          dt,
        )
        elbow.rotation.x = -0.57 + 0.22 * Math.sin(t * 2 + side) + reach * 0.38
      }
    }
    boss.rotation.z = 0.024 * Math.sin(t + idx)
    boss.scale.y = 1.88 + 0.055 * Math.sin(t * 1.7)
    const cull = [s.x, s.y, s.a, s.pitch, action.h, key].join(',')
    if (cull !== lastCull) {
      lastCull = cull
      camera.updateMatrixWorld()
      const frustum = new T.Frustum().setFromProjectionMatrix(
        new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      )
      for (const { k, a, bounds, items, previous } of vis) {
        let n = 0,
          changed = false
        for (let j = 0; j < bounds.length; j++) {
          const b = bounds[j]

          if (s.y < 12 && b.center.z < -68 && b.radius < 10) continue
          if (quality < 3 && !frustum.intersectsSphere(b)) continue
          const D = b.center.distanceToSquared(camera.position)
          if (k === 'grass' && D > [64, 121, 256, 400, 625][quality]) continue
          if (quality >= 3 && D > 1600 && !frustum.intersectsSphere(b) && b.radius < 8) continue
          if (quality <= 1 && b.radius < 0.85 && D > 225) continue
          if (quality === 0 && D > 576 && b.radius < 4) continue
          if ((b.radius < 0.42 && D > 1050) || (b.radius < 1.6 && D > 2200) || (b.radius < 6.5 && D > 6300))
            continue
          if (previous[n] === j) {
            n++
            continue
          }
          previous[n] = j
          changed = true
          a.setMatrixAt(n, items[j][0])
          a.setColorAt(n++, items[j][1])
        }
        a.count = n
        if (!changed) continue
        a.instanceMatrix.needsUpdate = true
        a.instanceColor.needsUpdate = true
      }
    }
    web.render(scene, camera)
  }
  return {
    frame,
    web,
    invalidate() {
      quality = -1
      lastCull = ''
    },
  }
}
