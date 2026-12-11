import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import type { Project } from '../types/project'

const CARD_W = 4.4
const CARD_H = 2.5
const PITCH = CARD_W + 0.5 // distance between card centres (small gap, like the reference)

const vertexShader = /* glsl */ `
  uniform float uCurve;
  varying vec2 vUv;
  varying float vTheta;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // wrap the whole strip around a cylinder: far-away cards curve backwards
    float c = max(uCurve, 0.0001);
    float th = clamp(wp.x * c, -1.45, 1.45);
    vTheta = th;
    wp.z += (cos(th) - 1.0) / c;
    wp.x = sin(th) / c;
    // ribbon warp: outer edges lift and the top/bottom edge waves
    wp.y += (uv.x - 0.5) * th * 1.1 + sin((uv.x - 0.5) * 6.2832) * 0.12 * abs(th);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uActive;
  varying vec2 vUv;
  varying float vTheta;

  void main() {
    // the card is wider than the poster, so crop a little off the top and bottom
    vec2 uv = vec2(vUv.x, 0.5 + (vUv.y - 0.5) * 0.91);
    vec3 col = texture2D(uTex, uv).rgb;
    float shade = mix(0.4, 1.0, cos(vTheta)); // darker as the card turns away
    gl_FragColor = vec4(col * shade * (0.92 + 0.08 * uActive), 1.0);
  }
`

// plain coloured card used until (or if) the real image fails to load
function fallbackTexture(p: Project) {
  const c = document.createElement('canvas')
  c.width = 800
  c.height = 500
  const g = c.getContext('2d')!
  g.fillStyle = p.accent
  g.fillRect(0, 0, 800, 500)
  g.fillStyle = '#ECE9E3'
  g.font = '84px "Vexauriq Geometric", sans-serif'
  g.textBaseline = 'bottom'
  g.fillText(p.title, 36, 464)
  return new THREE.CanvasTexture(c)
}

function useTextures(projects: Project[]) {
  const [tex, setTex] = useState<THREE.Texture[]>(() => projects.map(fallbackTexture))

  useEffect(() => {
    let alive = true
    const loader = new THREE.TextureLoader()
    projects.forEach((p, i) => {
      if (!p.image) return
      loader.load(p.image, (t) => {
        if (!alive) return
        t.anisotropy = 4
        setTex((prev) => prev.map((x, j) => (j === i ? t : x)))
      })
    })
    return () => {
      alive = false
    }
  }, [projects])

  return tex
}

type StripProps = {
  projects: Project[]
  progress: RefObject<number>
  onActive: (i: number) => void
}

function Strip({ projects, progress, onActive }: StripProps) {
  const group = useRef<THREE.Group>(null)
  const mats = useRef<(THREE.ShaderMaterial | null)[]>([])
  const smooth = useRef(0)
  const last = useRef(-1)
  const textures = useTextures(projects)
  const { size, camera } = useThree()
  const n = projects.length

  const uniforms = useMemo(
    () => projects.map((_, i) => ({ uTex: { value: textures[i] }, uCurve: { value: 0.02 }, uActive: { value: 0 } })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projects],
  )

  // keep the centre card at a good size on any window shape
  useEffect(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(17.5))
    const aspect = size.width / size.height
    const zH = CARD_H / (0.8 * 2 * t)
    const zW = CARD_W / (0.62 * 2 * t * aspect)
    camera.position.z = Math.max(zH, zW)
  }, [size, camera])

  useEffect(() => {
    textures.forEach((t, i) => {
      const m = mats.current[i]
      if (m) m.uniforms.uTex.value = t
    })
  }, [textures])

  useFrame((_, dt) => {
    smooth.current += (progress.current - smooth.current) * Math.min(1, dt * 6)
    const p = smooth.current
    const e = THREE.MathUtils.smoothstep(p, 0, 0.1) // the strip "grows" at the start
    const scale = 0.6 + 0.4 * e
    const curve = 0.02 + 0.13 * e

    if (group.current) {
      group.current.scale.setScalar(scale)
      group.current.position.x = -p * (n - 1) * PITCH * scale
    }
    const idx = Math.round(p * (n - 1))
    mats.current.forEach((m, i) => {
      if (!m) return
      m.uniforms.uCurve.value = curve
      m.uniforms.uActive.value = i === idx ? 1 : 0
    })
    if (idx !== last.current) {
      last.current = idx
      onActive(idx)
    }
  })

  return (
    <group ref={group}>
      {projects.map((p, i) => (
        <mesh key={p.id} position={[i * PITCH, 0, 0]}>
          <planeGeometry args={[CARD_W, CARD_H, 64, 1]} />
          <shaderMaterial
            ref={(m) => {
              mats.current[i] = m
            }}
            uniforms={uniforms[i]}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
          />
        </mesh>
      ))}
    </group>
  )
}

type Props = StripProps & { paused: boolean }

export default function WorkStrip({ projects, progress, onActive, paused }: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      frameloop={paused ? 'never' : 'always'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <Strip projects={projects} progress={progress} onActive={onActive} />
    </Canvas>
  )
}