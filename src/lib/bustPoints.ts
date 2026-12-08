import * as THREE from 'three'

type V3 = [number, number, number]
type Part = { c: V3; r: V3; share: number; minY?: number }

// c = centre, r = radius on each axis, share = fraction of all points
const PARTS: Part[] = [
  { c: [0, 0.55, 0], r: [0.36, 0.46, 0.38], share: 0.34 }, // head
  { c: [0, 0.3, 0.05], r: [0.26, 0.32, 0.29], share: 0.1 }, // jaw
  { c: [0, -0.05, -0.02], r: [0.15, 0.32, 0.15], share: 0.1 }, // neck
  { c: [0, -0.78, 0], r: [1.15, 0.55, 0.5], share: 0.46, minY: -1.05 }, // shoulders
]

const inside = (p: V3, o: Part) =>
  ((p[0] - o.c[0]) / o.r[0]) ** 2 +
    ((p[1] - o.c[1]) / o.r[1]) ** 2 +
    ((p[2] - o.c[2]) / o.r[2]) ** 2 <
  1

export function makeBustGeometry(total: number) {
  const pos: number[] = []
  const nor: number[] = []
  const rnd: number[] = []
  const seed: number[] = []

  PARTS.forEach((part, i) => {
    const want = Math.round(total * part.share)
    let got = 0
    let tries = 0
    while (got < want && tries++ < want * 30) {
      // random direction on a sphere
      let x: number, y: number, z: number, l: number
      do {
        x = Math.random() * 2 - 1
        y = Math.random() * 2 - 1
        z = Math.random() * 2 - 1
        l = x * x + y * y + z * z
      } while (l > 1 || l < 1e-4)
      const s = 1 / Math.sqrt(l)
      x *= s
      y *= s
      z *= s

      const p: V3 = [part.c[0] + x * part.r[0], part.c[1] + y * part.r[1], part.c[2] + z * part.r[2]]
      if (part.minY !== undefined && p[1] < part.minY) continue
      // skip points buried inside another part, so only the outer surface remains
      if (PARTS.some((o, j) => j !== i && inside(p, o))) continue

      const n = new THREE.Vector3(x / part.r[0], y / part.r[1], z / part.r[2]).normalize()
      const jitter = (Math.random() - 0.5) * 0.008
      pos.push(p[0] + n.x * jitter, p[1] + n.y * jitter, p[2] + n.z * jitter)
      nor.push(n.x, n.y, n.z)
      rnd.push(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1)
      seed.push(Math.random())
      got++
    }
  })

  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('aNormal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('aRand', new THREE.Float32BufferAttribute(rnd, 3))
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1))
  return g
}