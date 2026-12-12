import * as T from 'three'

// Coordinates are authored in the bind pose. Rings at joints blend adjacent bones.
export function hunter(kind) {
  const bones = [],
    vertices = [],
    colors = [],
    indices = [],
    weights = [],
    joints = []
  function joint(name, x, y, z, parent) {
    const bone = new T.Bone()
    bone.name = name
    bone.userData.origin = new T.Vector3(x, y, z)
    bone.userData.index = bones.length
    bone.position.copy(bone.userData.origin)
    if (parent) {
      bone.position.sub(parent.userData.origin)
      parent.add(bone)
    }
    bones.push(bone)
    return bone
  }
  const hips = joint('pelvis', 0, 1, 0),
    spine = joint('spine', 0, 1.32, 0, hips),
    chest = joint('chest', 0, 1.68, 0, spine),
    neck = joint('neck', 0, 1.91, 0, chest),
    head = joint('head', 0, 2.1, 0.04, neck)
  const coat = [0x3c2a2a, 0x243962, 0x805034, 0x49142a, 0x373149][kind],
    ivory = 0xefd6aa,
    iron = 0x141827,
    gold = 0xcd9552
  function vertex(v, c, b, other = b, w = 0) {
    vertices.push(...v)
    colors.push(...new T.Color(c).toArray())
    joints.push(b.userData.index, other.userData.index, 0, 0)
    weights.push(1 - w, w, 0, 0)
  }
  function tube(c, rows, n = 8) {
    let base = vertices.length / 3
    rows.forEach(([b, x, y, z, rx, rz, other, w], j) => {
      for (let k = 0; k < n; k++) {
        const a = (2 * Math.PI * k) / n
        vertex([x + rx * Math.cos(a), y, z + rz * Math.sin(a)], c, b, other, w)
        if (j) {
          const u = base + (j - 1) * n + k,
            v = base + (j - 1) * n + ((k + 1) % n)
          indices.push(u, u + n, v, v, u + n, v + n)
        }
      }
    })
  }
  const shape = new T.IcosahedronGeometry(0.5, 0),
    v = new T.Vector3(),
    euler = new T.Euler()
  function detail(b, c, x, y, z, w, h, d, angle = 0, tilt = 0) {
    const p = shape.attributes.position
    for (let i = 0; i < p.count; i++) {
      indices.push(vertices.length / 3)
      v.set(w * p.getX(i), h * p.getY(i), d * p.getZ(i)).applyEuler(euler.set(tilt, 0, angle))
      vertex([x + v.x, y + v.y, z + v.z], c, b)
    }
  }
  tube(coat, [
    [hips, 0, 0.81, 0, 0.31, 0.22],
    [hips, 0, 1, 0, 0.34, 0.24, spine, 0.16],
    [spine, 0, 1.32, 0, 0.22, 0.17, hips, 0.28],
    [chest, 0, 1.55, 0, 0.38, 0.26, spine, 0.35],
    [chest, 0, 1.79, 0, 0.48, 0.23],
    [neck, 0, 1.95, 0, 0.15, 0.13, chest, 0.45],
    [head, 0, 2.14, 0.04, 0.12, 0.13, neck, 0.38],
  ])
  detail(head, iron, 0, 2.17, 0.04, 0.63, 0.77, 0.62)
  detail(head, kind === 2 ? gold : ivory, 0, 2.15, 0.25, 0.49, 0.59, 0.22)
  detail(chest, gold, 0, 1.66, 0.25, 0.24, 0.33, 0.09)
  if (kind === 1 || kind === 3)
    tube(coat, [
      [hips, 0, 0.15, -0.14, 0.57, 0.45],
      [hips, 0, 0.83, 0, 0.39, 0.29],
      [spine, 0, 1.32, 0, 0.26, 0.22, hips, 0.65],
    ])
  const limbs = []
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'L' : 'R'
    const hip = joint('hip' + side, s * 0.18, 0.97, 0, hips),
      knee = joint('knee' + side, s * 0.18, 0.54, 0.035, hip),
      ankle = joint('ankle' + side, s * 0.18, 0.11, 0, knee)
    const shoulder = joint('shoulder' + side, s * 0.41, 1.74, 0, chest),
      elbow = joint('elbow' + side, s * 0.48, 1.29, -0.04, shoulder),
      wrist = joint('wrist' + side, s * 0.5, 0.92, 0.1, elbow)
    limbs.push({ s, hip, knee, ankle, shoulder, elbow, wrist })
    tube(iron, [
      [ankle, s * 0.18, 0.09, 0, 0.08, 0.08, knee, 0.4],
      [knee, s * 0.18, 0.39, 0.02, 0.1, 0.11],
      [knee, s * 0.18, 0.54, 0.035, 0.115, 0.115, hip, 0.46],
      [hip, s * 0.18, 0.76, 0, 0.14, 0.15],
      [hip, s * 0.18, 1, 0, 0.16, 0.17, hips, 0.39],
    ])
    detail(ankle, iron, s * 0.18, 0.084, 0.085, 0.24, 0.19, 0.41)
    detail(knee, gold, s * 0.18, 0.54, 0.13, 0.16, 0.22, 0.09)
    tube(coat, [
      [wrist, s * 0.5, 0.88, 0.11, 0.08, 0.085, elbow, 0.24],
      [elbow, s * 0.49, 1.11, 0.03, 0.12, 0.13],
      [elbow, s * 0.48, 1.29, -0.04, 0.098, 0.12, shoulder, 0.53],
      [shoulder, s * 0.45, 1.52, 0, 0.13, 0.14],
      [shoulder, s * 0.41, 1.74, 0, 0.175, 0.19, chest, 0.25],
    ])
    detail(shoulder, kind === 2 ? gold : iron, s * 0.41, 1.76, 0, 0.46, 0.39, 0.48)
    detail(wrist, ivory, s * 0.51, 0.84, 0.12, 0.19, 0.34, 0.21)
    for (let j = -1; j < 2; j++)
      detail(wrist, ivory, s * 0.51 + j * 0.057, 0.67, 0.15, 0.057, 0.27, 0.078, 0, -0.24)
    detail(head, iron, s * 0.1, 2.21, 0.338, 0.18, 0.105, 0.07, s * 0.27)
    detail(head, 0xff4927, s * 0.1, 2.21, 0.369, 0.052, 0.065, 0.044)
    const trim = kind === 0 || kind === 4 ? ivory : gold
    for (let j = 0; j < 5; j++) {
      detail(
        j < 3 ? chest : spine,
        trim,
        s * (0.196 - 0.014 * j),
        1.75 - j * 0.084,
        0.214 - j * 0.006,
        0.36 - 0.024 * j,
        0.049,
        0.071,
        s * 0.37,
      )
      detail(elbow, j % 2 ? iron : gold, s * 0.49, 1.26 - 0.059 * j, -0.018 + j * 0.023, 0.254, 0.049, 0.26)
      detail(
        hips,
        j % 2 ? iron : coat,
        s * (0.06 + j * 0.075),
        0.81,
        -0.15,
        0.122,
        0.87 - 0.092 * j,
        0.29,
        s * 0.13,
      )
      if (kind === 1 || kind === 3)
        detail(
          hips,
          j % 2 ? iron : coat,
          s * (0.04 + j * 0.083),
          0.57,
          0.196 - j * 0.038,
          0.13,
          0.97 - 0.033 * j,
          0.135,
          s * j * 0.063,
        )
    }
    detail(hips, gold, s * 0.158, 1.06, 0.186, 0.37, 0.09, 0.13, -s * 0.2)
    detail(head, trim, s * 0.195, 2.1, 0.287, 0.052, 0.281, 0.071, -s * 0.16)
    if (kind === 0) {
      detail(head, ivory, s * 0.34, 2.66, 0.03, 0.12, 1.17, 0.15, -s * 0.55)
      for (let j = 0; j < 3; j++)
        detail(head, ivory, s * (0.33 + j * 0.14), 2.85 + j * 0.18, 0.025, 0.074, 0.55, 0.09, s * 0.21)
      if (s === 1) detail(head, iron, 0, 2.06, 0.4, 0.29, 0.26, 0.52)
    }
    if (kind === 1)
      for (let j = 0; j < 6; j++)
        detail(
          chest,
          j % 2 ? gold : ivory,
          s * (0.3 + j * 0.078),
          2.07,
          -0.24,
          0.088,
          1.69 - j * 0.15,
          0.1,
          -s * 0.21,
        )
    if (kind === 2)
      for (let j = 0; j < 4; j++)
        detail(shoulder, gold, s * (0.42 + 0.065 * j), 1.85 - j * 0.082, 0.01, 0.51, 0.22, 0.57, -s * 0.26)
    if (kind === 3)
      for (let j = 0; j < 7; j++)
        detail(
          chest,
          j % 2 ? 0x842748 : iron,
          s * (0.62 + j * 0.049),
          1.64 - j * 0.1,
          -0.38,
          0.21,
          1.9,
          0.18,
          -s * (0.65 + j * 0.17),
        )
    if (kind === 4)
      for (let j = 0; j < 3; j++) {
        detail(chest, ivory, s * (0.33 + j * 0.09), 1.51 + j * 0.23, 0.21, 0.23, 0.33, 0.21)
        detail(chest, iron, s * (0.33 + j * 0.09), 1.55 + j * 0.23, 0.31, 0.16, 0.06, 0.05)
      }
  }
  if (kind === 2)
    for (let j = 0; j < 15; j++) {
      const a = (j * 2 * Math.PI) / 15
      detail(head, gold, 0.51 * Math.sin(a), 2.2 + 0.51 * Math.cos(a), -0.14, 0.13, 0.39, 0.12, -a)
    }
  shape.dispose()
  const geo = new T.BufferGeometry()
  for (const [name, data, size] of [
    ['position', vertices, 3],
    ['color', colors, 3],
    ['skinWeight', weights, 4],
  ])
    geo.setAttribute(name, new T.Float32BufferAttribute(data, size))
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const mesh = new T.SkinnedMesh(
    geo,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide }),
  )
  mesh.add(hips)
  mesh.bind(new T.Skeleton(bones))
  mesh.frustumCulled = false
  mesh.scale.setScalar([1, 0.96, 1.13, 1.08, 1.18][kind])
  mesh.visible = false
  let prevX,
    prevY,
    phase = 0,
    stride = 0
  function pose(b, t, dt, fall, still) {
    const distance = prevX === undefined ? 0 : Math.hypot(b.x - prevX, b.y - prevY)
    prevX = b.x
    prevY = b.y
    if (distance < 1) phase += distance * (kind === 2 ? 3.9 : kind === 0 ? 5.3 : 4.8)
    stride = T.MathUtils.damp(stride, distance > 0.001 && distance < 1 ? 1 : 0, 11, dt)
    const wind = b.wind ? 1 : 0,
      attack = Math.max(0, 1 - Math.abs((b.timer || 0) - 1.31) / 0.22),
      hurt = (b.hit || 0) * 2,
      panic = b.fear > 0 ? 1 : 0,
      walk = fall ? 0 : stride,
      breath = still ? 0 : Math.sin(t * 2.7 + kind)
    const swing = Math.sin(phase) * walk
    hips.position.y = 1 + 0.016 * breath + 0.032 * Math.abs(swing) - fall * 0.74 - 0.09 * wind
    hips.rotation.set(fall * 1.25, swing * 0.12, fall * 0.26)
    spine.rotation.x =
      (kind === 0 ? 0.34 : kind === 4 ? 0.23 : 0.07) +
      walk * 0.16 +
      attack * 0.39 -
      wind * 0.31 -
      hurt * 0.51 -
      panic * 0.14
    chest.rotation.set(0.035 * breath, -swing * 0.32 + wind * 0.53 - attack * 0.42, hurt * 0.26)
    neck.rotation.x = -spine.rotation.x * 0.51
    head.rotation.set(0.08 * breath + fall * 0.6, -0.23 * breath, 0.08 * breath + hurt * 0.35)
    for (const { s, hip, knee, ankle, shoulder, elbow, wrist } of limbs) {
      const bend = Math.max(0, s * Math.cos(phase)) * walk
      hip.rotation.x = -s * swing * 0.51 - bend * 0.42 - 0.47 * wind - fall * 1.25
      knee.rotation.x = 0.08 + 0.82 * bend + 0.81 * wind + fall * 1.63
      ankle.rotation.x = -0.07 - 0.25 * bend + 0.12 * s * swing
      shoulder.rotation.set(
        0.49 * s * swing - attack * 1.42 + wind * 0.74 - panic * 0.95,
        0,
        s * ((kind === 1 ? 0.83 : kind === 3 ? 0.63 : 0.22) + 0.07 * breath + wind * 0.77 + fall * 0.61),
      )
      elbow.rotation.x =
        (kind === 2 ? -0.74 : kind === 4 ? -1.03 : -0.35) - 0.31 * walk - 0.95 * wind + 0.23 * attack - hurt
      wrist.rotation.z = s * (0.12 + wind * 0.47 - attack * 0.4)
    }
  }
  return { mesh, pose }
}
