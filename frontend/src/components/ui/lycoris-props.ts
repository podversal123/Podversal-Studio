/**
 * Six chrome props for the scroll hero, one per frame:
 * microphone, cinema camera, laptop, phone, social tiles, chat bubbles.
 * Every prop is built from rounded extrusions, lathes and tubes, centred on the origin,
 * and returned in the hero's vertex layout (13 floats per vertex).
 */
type V3 = [number, number, number]
type P2 = [number, number]

export type PropMesh = { data: Float32Array; index: Uint16Array; radius: number }

class Mesh {
  v: number[] = []
  i: number[] = []
  n = 0
  add(p: V3, nr: V3) {
    const l = Math.hypot(nr[0], nr[1], nr[2]) || 1
    this.v.push(p[0], p[1], p[2], nr[0] / l, nr[1] / l, nr[2] / l)
    return this.n++
  }
}

type Xf = { p: (a: V3) => V3; n: (a: V3) => V3 }
const rot = (rx: number, ry: number, rz: number, s = 1, t: V3 = [0, 0, 0]): Xf => {
  const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz)
  const r = (a: V3): V3 => {
    let [x, y, z] = a
    const y1 = y * cx - z * sx, z1 = y * sx + z * cx
    y = y1; z = z1
    const x2 = x * cy + z * sy, z2 = -x * sy + z * cy
    x = x2; z = z2
    return [x * cz - y * sz, x * sz + y * cz, z]
  }
  return { p: (a) => { const q = r(a); return [q[0] * s + t[0], q[1] * s + t[1], q[2] * s + t[2]] }, n: r }
}
const at = (x: number, y: number, z: number): Xf => rot(0, 0, 0, 1, [x, y, z])
const compose = (a: Xf, b: Xf): Xf => ({ p: (x) => a.p(b.p(x)), n: (x) => a.n(b.n(x)) })
const ID = rot(0, 0, 0)

const area = (p: P2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

/** Round every corner of a closed polygon with a fillet of radius r. */
const roundPoly = (pts: P2[], r: number, seg = 6): P2[] => {
  const out: P2[] = []
  const n = pts.length
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n]
    const ux = a[0] - b[0], uy = a[1] - b[1], vx = c[0] - b[0], vy = c[1] - b[1]
    const lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy)
    const u: P2 = [ux / lu, uy / lu], v: P2 = [vx / lv, vy / lv]
    const th = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1])))
    const tn = Math.tan(th / 2)
    if (th < 1e-3 || th > Math.PI - 1e-3 || tn < 1e-4) { out.push(b); continue }
    const d = Math.min(r / tn, lu * 0.5, lv * 0.5), rr = d * tn
    const t1: P2 = [b[0] + u[0] * d, b[1] + u[1] * d]
    const t2: P2 = [b[0] + v[0] * d, b[1] + v[1] * d]
    const bl = Math.hypot(u[0] + v[0], u[1] + v[1]) || 1, dc = rr / Math.sin(th / 2)
    const cc: P2 = [b[0] + ((u[0] + v[0]) / bl) * dc, b[1] + ((u[1] + v[1]) / bl) * dc]
    const a1 = Math.atan2(t1[1] - cc[1], t1[0] - cc[0])
    let da = Math.atan2(t2[1] - cc[1], t2[0] - cc[0]) - a1
    while (da > Math.PI) da -= Math.PI * 2
    while (da < -Math.PI) da += Math.PI * 2
    for (let k = 0; k <= seg; k++) { const t = a1 + (da * k) / seg; out.push([cc[0] + Math.cos(t) * rr, cc[1] + Math.sin(t) * rr]) }
  }
  return out
}

const earClip = (p: P2[]): number[] => {
  const idx = p.map((_, i) => i), out: number[] = []
  const inside = (a: P2, b: P2, c: P2, q: P2) =>
    (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) >= 0 &&
    (c[0] - b[0]) * (q[1] - b[1]) - (c[1] - b[1]) * (q[0] - b[0]) >= 0 &&
    (a[0] - c[0]) * (q[1] - c[1]) - (a[1] - c[1]) * (q[0] - c[0]) >= 0
  let g = 0
  while (idx.length > 3 && g++ < p.length * p.length) {
    let cl = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      const a = p[i0], b = p[i1], c = p[i2]
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(a, b, c, p[j]))) continue
      out.push(i0, i1, i2); idx.splice(i, 1); cl = true; break
    }
    if (!cl) break
  }
  if (idx.length === 3) out.push(idx[0], idx[1], idx[2])
  return out
}

/** A polygon in the xy plane, extruded along z with a rounded edge. */
const extrude = (m: Mesh, raw: P2[], depth: number, bev: number, dome = 0.2, xf: Xf = ID) => {
  const poly = area(raw) < 0 ? raw.slice().reverse() : raw
  const n = poly.length
  let cx = 0, cy = 0
  for (const q of poly) { cx += q[0]; cy += q[1] }
  cx /= n; cy /= n
  const nrm: P2[] = poly.map((q, i) => {
    const a = poly[(i + n - 1) % n], c = poly[(i + 1) % n]
    const n1: P2 = [q[1] - a[1], -(q[0] - a[0])], n2: P2 = [c[1] - q[1], -(c[0] - q[0])]
    const l1 = Math.hypot(n1[0], n1[1]) || 1, l2 = Math.hypot(n2[0], n2[1]) || 1
    const sx = n1[0] / l1 + n2[0] / l2, sy = n1[1] / l1 + n2[1] / l2, l = Math.hypot(sx, sy) || 1
    return [sx / l, sy / l]
  })
  const h = depth / 2
  const ring = (inset: number, z: number, nf: (i: number) => V3) =>
    poly.map((q, i) => m.add(xf.p([q[0] - nrm[i][0] * inset, q[1] - nrm[i][1] * inset, z]), xf.n(nf(i))))
  const F = ring(bev, h, (i) => [(poly[i][0] - cx) * dome, (poly[i][1] - cy) * dome, 1])
  const C1 = ring(0, h - bev, (i) => [nrm[i][0] * 0.8, nrm[i][1] * 0.8, 0.6])
  const C2 = ring(0, -(h - bev), (i) => [nrm[i][0] * 0.8, nrm[i][1] * 0.8, -0.6])
  const B = ring(bev, -h, (i) => [(poly[i][0] - cx) * dome, (poly[i][1] - cy) * dome, -1])
  const strip = (a: number[], b: number[]) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.i.push(a[i], a[j], b[i], a[j], b[j], b[i]) } }
  strip(F, C1); strip(C1, C2); strip(C2, B)
  const tri = earClip(poly.map((q, i) => [q[0] - nrm[i][0] * bev, q[1] - nrm[i][1] * bev] as P2))
  for (let t = 0; t < tri.length; t += 3) {
    m.i.push(F[tri[t]], F[tri[t + 1]], F[tri[t + 2]])
    m.i.push(B[tri[t]], B[tri[t + 2]], B[tri[t + 1]])
  }
}

const rrect = (w: number, h: number, r: number): P2[] =>
  roundPoly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r, 5)
const ngon = (r: number, n = 20): P2[] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r] as P2)
const heart = (s: number): P2[] =>
  Array.from({ length: 44 }, (_, i) => {
    const t = (i / 44) * Math.PI * 2
    return [(16 * Math.pow(Math.sin(t), 3)) * s, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 1.5) * s] as P2
  })

/** A solid of revolution about y. `profile` runs from the bottom up as [radius, y]. */
const lathe = (m: Mesh, profile: P2[], xf: Xf = ID, seg = 44) => {
  const np = profile.length
  const rows: number[][] = []
  for (let a = 0; a <= seg; a++) {
    const u = (a / seg) * Math.PI * 2, cu = Math.cos(u), su = Math.sin(u)
    const row: number[] = []
    for (let k = 0; k < np; k++) {
      const p0 = profile[Math.max(k - 1, 0)], p1 = profile[Math.min(k + 1, np - 1)]
      const dr = p1[0] - p0[0], dy = p1[1] - p0[1]
      const nr = dy, ny = -dr
      row.push(m.add(xf.p([profile[k][0] * cu, profile[k][1], profile[k][0] * su]), xf.n([nr * cu, ny, nr * su])))
    }
    rows.push(row)
  }
  for (let a = 0; a < seg; a++) for (let k = 0; k < np - 1; k++) m.i.push(rows[a][k], rows[a][k + 1], rows[a + 1][k], rows[a + 1][k + 1], rows[a + 1][k], rows[a][k + 1])
}

/** A tube bent round a circle in the xy plane, from angle a0 to a1. */
const arcTube = (m: Mesh, R: number, r: number, a0: number, a1: number, xf: Xf = ID, su = 40, sv = 14) => {
  const rows: number[][] = []
  for (let a = 0; a <= su; a++) {
    const u = a0 + ((a1 - a0) * a) / su, row: number[] = []
    for (let b = 0; b <= sv; b++) {
      const v = (b / sv) * Math.PI * 2
      row.push(m.add(
        xf.p([(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]),
        xf.n([Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)]),
      ))
    }
    rows.push(row)
  }
  for (let a = 0; a < su; a++) for (let b = 0; b < sv; b++) m.i.push(rows[a][b], rows[a + 1][b], rows[a][b + 1], rows[a + 1][b], rows[a + 1][b + 1], rows[a][b + 1])
}
const ring = (m: Mesh, R: number, r: number, xf: Xf = ID) => arcTube(m, R, r, 0, Math.PI * 2, xf, 56, 14)

const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }

// ---- the props -----------------------------------------------------------------

/** Studio condenser microphone in a shock mount, on a stand. */
const microphone = (): Mesh => {
  const m = new Mesh()
  const cy = 0.95
  // capsule head
  const head: P2[] = []
  for (let k = 0; k <= 30; k++) {
    const t = (k / 30) * Math.PI
    head.push([0.47 * Math.sin(t), cy - 0.82 * Math.cos(t)])
  }
  lathe(m, head, ID, 48)
  // wire grille bands
  for (let k = -3; k <= 3; k++) {
    const y = cy + k * 0.21
    const rr = 0.47 * Math.sqrt(Math.max(0.02, 1 - Math.pow((y - cy) / 0.82, 2)))
    ring(m, rr + 0.005, 0.024, rot(Math.PI / 2, 0, 0, 1, [0, y, 0]))
  }
  // neck + body
  lathe(m, [[0.0, 0.12], [0.3, 0.12], [0.31, 0.08], [0.31, 0.02], [0.28, -0.02], [0.27, -0.6], [0.31, -0.64], [0.31, -0.9], [0.27, -0.94], [0.0, -0.94]], ID, 40)
  // shock-mount yoke
  arcTube(m, 0.66, 0.045, Math.PI + 0.55, Math.PI * 2 - 0.55, at(0, cy, 0))
  ring(m, 0.52, 0.03, rot(Math.PI / 2, 0, 0, 1, [0, cy - 0.5, 0]))
  // stand
  lathe(m, [[0.0, -0.94], [0.09, -0.94], [0.09, -1.56], [0.0, -1.56]], ID, 20)
  lathe(m, [[0.0, -1.78], [0.74, -1.78], [0.8, -1.74], [0.8, -1.68], [0.62, -1.6], [0.14, -1.56], [0.0, -1.56]], ID, 56)
  return m
}

/** A cinema camera: body, long lens with focus rings, two film reels, a handle. */
const camera = (): Mesh => {
  const m = new Mesh()
  extrude(m, rrect(1.7, 1.0, 0.16), 1.1, 0.09, 0.12, at(0, 0, 0))
  extrude(m, rrect(1.5, 0.12, 0.05), 0.5, 0.025, 0.1, at(0, 0.58, -0.05))
  // lens, along +z
  const lensXf = rot(Math.PI / 2, 0, 0, 1, [0, 0, 0.55])
  lathe(m, [[0.0, 0.0], [0.5, 0.0], [0.5, 0.18], [0.44, 0.2], [0.44, 0.36], [0.56, 0.38], [0.56, 0.78], [0.5, 0.8], [0.5, 0.9], [0.62, 0.95], [0.7, 1.28], [0.66, 1.32], [0.58, 1.3], [0.52, 1.0]], lensXf, 56)
  for (let k = 0; k < 4; k++) ring(m, 0.57, 0.022, at(0, 0, 0.55 + 0.46 + k * 0.1))
  lathe(m, [[0.0, 1.2], [0.34, 1.2], [0.38, 1.24], [0.34, 1.3]], lensXf, 44) // front glass rim
  // reels on top, turning about x
  const reel = (z: number, y: number) => {
    const x = rot(0, 0, Math.PI / 2, 1, [0, y, z])
    lathe(m, [[0.0, -0.09], [0.5, -0.09], [0.56, -0.05], [0.56, 0.05], [0.5, 0.09], [0.0, 0.09]], x, 52)
    ring(m, 0.32, 0.035, compose(x, rot(Math.PI / 2, 0, 0, 1, [0, 0.1, 0])))
    lathe(m, [[0.0, 0.09], [0.12, 0.09], [0.12, 0.16], [0.0, 0.16]], x, 24)
  }
  reel(-0.28, 1.12)
  reel(0.36, 1.12)
  // handle
  arcTube(m, 0.36, 0.045, 0, Math.PI, compose(at(0, 0.52, 0.18), rot(0, Math.PI / 2, 0)), 30, 12)
  // record light
  lathe(m, [[0, -0.05], [0.07, -0.05], [0.07, 0.05], [0, 0.05]], rot(Math.PI / 2, 0, 0, 1, [0.62, 0.3, 0.57]), 16)
  return m
}

/** A laptop, open, with a code editor and a video thumbnail on the screen. */
const laptop = (): Mesh => {
  const m = new Mesh()
  // base, lying flat
  extrude(m, rrect(2.5, 1.7, 0.12), 0.1, 0.045, 0.06, rot(-Math.PI / 2, 0, 0, 1, [0, 0, 0]))
  // keys and trackpad
  for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) {
    const x = (c - 5) * 0.2, z = -0.52 + r * 0.19
    extrude(m, rrect(0.16, 0.14, 0.03), 0.04, 0.012, 0.1, rot(-Math.PI / 2, 0, 0, 1, [x, 0.07, z]))
  }
  extrude(m, rrect(0.9, 0.5, 0.06), 0.03, 0.01, 0.05, rot(-Math.PI / 2, 0, 0, 1, [0, 0.065, 0.55]))
  // lid, hinged at the back edge, leaned back
  const hinge = rot(-0.2, 0, 0, 1, [0, 0.05, -0.82])
  const lid = (xf: Xf) => compose(hinge, xf)
  extrude(m, rrect(2.5, 1.66, 0.12), 0.09, 0.04, 0.06, lid(at(0, 0.86, 0)))
  extrude(m, rrect(2.28, 1.44, 0.08), 0.03, 0.012, 0.03, lid(at(0, 0.86, 0.055)))
  // editor: title bar dots, code lines, a video thumbnail
  for (let d = 0; d < 3; d++) extrude(m, ngon(0.035, 14), 0.04, 0.012, 0.1, lid(at(-1.02 + d * 0.11, 1.46, 0.085)))
  const lines = [[0.9, 0], [1.3, 0.2], [0.7, 0.2], [1.1, 0.4], [0.5, 0.4], [0.9, 0.2], [1.2, 0], [0.6, 0], [0.8, 0.2]]
  lines.forEach(([w, ind], k) => extrude(m, rrect(w, 0.065, 0.03), 0.035, 0.012, 0.1, lid(at(-1.06 + ind + w / 2, 1.28 - k * 0.14, 0.085))))
  extrude(m, rrect(0.78, 0.5, 0.07), 0.05, 0.015, 0.1, lid(at(0.78, 1.14, 0.09)))
  extrude(m, roundPoly([[-0.1, -0.13], [-0.1, 0.13], [0.15, 0]] as P2[], 0.03, 4), 0.07, 0.015, 0.1, lid(at(0.78, 1.14, 0.1)))
  extrude(m, rrect(0.78, 0.07, 0.03), 0.035, 0.012, 0.1, lid(at(0.78, 0.78, 0.085)))
  return m
}

/** A phone with a grid of app tiles that lift off the screen. */
const phone = (): Mesh => {
  const m = new Mesh()
  extrude(m, rrect(1.3, 2.6, 0.26), 0.18, 0.06, 0.1)
  extrude(m, rrect(1.12, 2.4, 0.2), 0.05, 0.018, 0.04, at(0, 0, 0.1))
  extrude(m, rrect(0.36, 0.09, 0.045), 0.05, 0.015, 0.1, at(0, 1.1, 0.15)) // island
  extrude(m, rrect(0.96, 0.52, 0.1), 0.07, 0.02, 0.1, at(0, 0.72, 0.15)) // widget
  extrude(m, roundPoly([[-0.12, -0.15], [-0.12, 0.15], [0.17, 0]] as P2[], 0.03, 4), 0.06, 0.015, 0.1, at(-0.3, 0.72, 0.21))
  for (let k = 0; k < 3; k++) extrude(m, rrect(0.42 - k * 0.0, 0.07, 0.03), 0.04, 0.012, 0.1, at(0.2, 0.84 - k * 0.12, 0.2))
  let q = 0
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const lift = hash(q++) > 0.55 ? 0.08 + hash(q) * 0.16 : 0
    extrude(m, rrect(0.28, 0.28, 0.08), 0.06, 0.02, 0.15, at((c - 1) * 0.36, 0.1 - r * 0.38, 0.16 + lift))
  }
  for (let c = 0; c < 4; c++) extrude(m, rrect(0.2, 0.2, 0.06), 0.05, 0.016, 0.15, at((c - 1.5) * 0.28, -1.02, 0.15))
  return m
}

/** Five social tiles floating in a loose cluster. */
const social = (): Mesh => {
  const m = new Mesh()
  const tile = (xf: Xf, glyph: (g: Xf) => void) => {
    extrude(m, rrect(1.0, 1.0, 0.26), 0.16, 0.05, 0.12, xf)
    glyph(compose(xf, at(0, 0, 0.11)))
  }
  const tiles: [V3, V3, (g: Xf) => void][] = [
    [[-1.15, 0.5, 0.15], [0.05, 0.4, -0.12], (g) => { // play
      extrude(m, roundPoly([[-0.17, -0.28], [-0.17, 0.28], [0.3, 0]] as P2[], 0.05, 5), 0.1, 0.02, 0.1, g)
    }],
    [[0.15, 0.78, -0.25], [-0.1, -0.3, 0.1], (g) => { // heart
      extrude(m, heart(0.027), 0.1, 0.022, 0.1, compose(g, at(0, -0.02, 0)))
    }],
    [[1.25, 0.35, 0.2], [0.1, -0.5, -0.1], (g) => { // camera ring
      ring(m, 0.22, 0.05, g)
      extrude(m, ngon(0.08, 16), 0.1, 0.02, 0.1, g)
      extrude(m, ngon(0.045, 12), 0.1, 0.02, 0.1, compose(g, at(0.28, 0.28, 0)))
    }],
    [[-0.55, -0.72, 0.4], [-0.1, 0.35, 0.08], (g) => { // chat bubble
      const b: P2[] = [[-0.3, 0.2], [-0.3, -0.3], [-0.08, -0.14], [0.3, -0.14], [0.3, 0.2]]
      extrude(m, roundPoly(b, 0.07, 4), 0.1, 0.02, 0.1, g)
    }],
    [[0.85, -0.8, 0.1], [-0.3, 0.45, -0.1], (g) => { // growth bars
      ;[0.18, 0.34, 0.52].forEach((h, k) => extrude(m, rrect(0.14, h, 0.03), 0.1, 0.02, 0.1, compose(g, at((k - 1) * 0.22, -0.25 + h / 2, 0))))
    }],
  ]
  tiles.forEach(([pos, [ry, rx, rz]], k) => tile(rot(rx, ry, rz, 1, pos), tiles[k][2]))
  return m
}

/** Two overlapping speech bubbles with three dots. */
const bubbles = (): Mesh => {
  const m = new Mesh()
  const bubble = (w: number, h: number, flip: number): P2[] =>
    roundPoly([[flip * -w / 2, h / 2], [flip * -w / 2, -h / 2 - 0.4], [flip * (-w / 2 + 0.6), -h / 2], [flip * (w / 2), -h / 2], [flip * (w / 2), h / 2]] as P2[], 0.22, 6)
  extrude(m, bubble(1.5, 1.0, -1), 0.26, 0.07, 0.15, at(0.55, 0.45, -0.3))
  extrude(m, bubble(1.9, 1.25, 1), 0.34, 0.08, 0.15, at(-0.4, 0.0, 0.1))
  for (let k = 0; k < 3; k++) extrude(m, ngon(0.1, 18), 0.12, 0.03, 0.2, at(-0.8 + k * 0.4, 0.0, 0.3))
  extrude(m, roundPoly([[-0.09, -0.14], [-0.09, 0.14], [0.16, 0]] as P2[], 0.03, 4), 0.1, 0.02, 0.1, at(0.95, 0.5, -0.1))
  return m
}

const finish = (m: Mesh): PropMesh => {
  let mn: V3 = [1e9, 1e9, 1e9], mx: V3 = [-1e9, -1e9, -1e9]
  for (let k = 0; k < m.v.length; k += 6) for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], m.v[k + a]); mx[a] = Math.max(mx[a], m.v[k + a]) }
  const c: V3 = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2]
  const data = new Float32Array(m.n * 13)
  let radius = 0
  for (let k = 0; k < m.n; k++) {
    const x = m.v[k * 6] - c[0], y = m.v[k * 6 + 1] - c[1], z = m.v[k * 6 + 2] - c[2]
    const o = k * 13
    data[o] = x; data[o + 1] = y; data[o + 2] = z
    data[o + 3] = m.v[k * 6 + 3]; data[o + 4] = m.v[k * 6 + 4]; data[o + 5] = m.v[k * 6 + 5]
    data[o + 6] = 1; data[o + 7] = 0; data[o + 8] = 2; data[o + 9] = 0 // solid: full light, no petal motion
    data[o + 10] = x; data[o + 11] = y; data[o + 12] = z
    radius = Math.max(radius, Math.hypot(x, y, z))
  }
  if (m.n > 65535) throw new Error("prop too large for 16-bit indices")
  return { data, index: new Uint16Array(m.i), radius }
}

export const buildProps = (): PropMesh[] => [microphone(), camera(), laptop(), phone(), social(), bubbles()].map(finish)
export const PROP_NAMES = ["Microphone", "Camera", "Laptop", "Phone", "Social", "Chat"]
