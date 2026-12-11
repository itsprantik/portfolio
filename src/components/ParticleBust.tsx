import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { makeBustGeometry, makeMapGeometry } from '../lib/bustPoints'

const MAP_URL = '/images/avatar-map.png'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uReveal;
  uniform float uSize;
  uniform float uMapped;
  attribute vec3 aNormal;
  attribute vec3 aRand;
  attribute float aSeed;
  attribute float aLuma;
  varying float vLight;
  varying float vShade;

  void main() {
    // intro: points fly in from random positions, each starting at a slightly different time
    float k = smoothstep(0.0, 1.0, clamp(uIntro * 1.5 - aSeed * 0.5, 0.0, 1.0));
    vec3 p = mix(position + aRand * 2.2, position, k);
    // slow shimmer while in dot mode
    p += aNormal * sin(uTime * 1.4 + aSeed * 60.0) * 0.006 * (1.0 - uReveal);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // fake lighting: key light + rim light, dimmer on the back side
    vec3 n = normalize(normalMatrix * aNormal);
    vec3 L = normalize(vec3(-0.55, 0.65, 0.75));
    float diff = max(dot(n, L), 0.0);
    float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.5);
    float facing = smoothstep(-0.25, 0.35, n.z);
    float bust = (diff * 0.85 + rim * 0.7) * mix(0.3, 1.0, facing);
    // picture mode: brightness comes from the picture, the shape only adds gentle shading
    float mapped = clamp(aLuma * 1.15, 0.0, 1.0) * (0.7 + 0.3 * diff) + rim * 0.08;
    vLight = mix(bust, mapped, uMapped);

    float fade = smoothstep(-1.15, -0.6, p.y); // fade into black at the base (bust only)
    vShade = mix(fade, 1.0, uMapped);

    float s = mix(2.4, 11.0, uReveal) * uSize; // dots grow into a solid surface
    gl_PointSize = s * (3.6 / -mv.z);
  }
`

const fragmentShader = /* glsl */ `
  uniform float uReveal;
  varying float vLight;
  varying float vShade;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d2 = dot(c, c) * 4.0;
    if (d2 > 1.0) discard;
    float bump = sqrt(1.0 - d2);

    vec3 dark = vec3(0.42, 0.07, 0.02);
    vec3 ember = vec3(1.0, 0.29, 0.11);
    vec3 hot = vec3(1.0, 0.72, 0.5);

    float l = clamp(vLight, 0.0, 1.0);
    vec3 col = mix(dark, ember, l);
    col = mix(col, hot, smoothstep(0.65, 1.0, l) * mix(0.35, 0.8, uReveal));
    col *= mix(0.8, 1.0, uReveal);
    col *= mix(1.0, 0.7 + 0.3 * bump, uReveal);

    gl_FragColor = vec4(col * vShade, 1.0);
  }
`

type Reveal = { v: number }

type SceneProps = {
  reveal: RefObject<Reveal>
  revealed: boolean
  still: boolean
  count: number
  onReady: () => void
}

function Bust({ reveal, revealed, still, count, onReady }: SceneProps) {
  const group = useRef<THREE.Group>(null)
  const mat = useRef<THREE.ShaderMaterial>(null)
  const intro = useRef({ v: still ? 1 : 0 })
  const mouse = useRef({ x: 0, y: 0 })
  const { size, camera, gl, invalidate } = useThree()

  // undefined = still loading the picture, null = it failed (fall back to the old bust)
  const [map, setMap] = useState<ImageData | null | undefined>(undefined)

  useEffect(() => {
    let off = false
    const img = new Image()
    img.onload = () => {
      if (off) return
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext('2d', { willReadFrequently: true })
      if (!ctx) return setMap(null)
      ctx.drawImage(img, 0, 0)
      setMap(ctx.getImageData(0, 0, c.width, c.height))
    }
    img.onerror = () => !off && setMap(null)
    img.src = MAP_URL
    return () => {
      off = true
    }
  }, [])

  const geometry = useMemo(() => {
    if (map === undefined) return null
    return map ? makeMapGeometry(map, count) : makeBustGeometry(count)
  }, [map, count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uReveal: { value: 0 },
      uSize: { value: 1 },
      uMapped: { value: 0 },
    }),
    [],
  )

  useEffect(() => () => geometry?.dispose(), [geometry])

  // tell the page the dots exist (hides the loading cover) and draw a frame in still mode
  useEffect(() => {
    if (!geometry) return
    onReady()
    invalidate()
  }, [geometry, onReady, invalidate])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    if (still) return
    const t = gsap.to(intro.current, { v: 1, duration: 2.8, delay: 0.2, ease: 'power2.out' })
    return () => {
      t.kill()
    }
  }, [still])

  // on tall (phone) screens, move the camera back so more of the figure fits
  useEffect(() => {
    const a = size.width / size.height
    camera.position.z = a < 1 ? 3.6 + (1 - a) * 3.5 : 3.6
    invalidate()
  }, [size, camera, invalidate])

  // reduced-motion mode renders only on demand, so ask for a frame when REVEAL changes
  useEffect(() => {
    if (still) invalidate()
  }, [revealed, still, invalidate])

  useFrame((state, dt) => {
    const u = mat.current?.uniforms
    if (u) {
      u.uTime.value = state.clock.elapsedTime
      u.uIntro.value = intro.current.v
      u.uReveal.value = reveal.current.v
      u.uMapped.value = map ? 1 : 0
      u.uSize.value = ((size.height * gl.getPixelRatio()) / 900) * Math.sqrt(18000 / count)
    }
    const g = group.current
    if (!g || still) return
    const k = Math.min(1, dt * 3)
    g.rotation.y += (mouse.current.x * 0.35 - g.rotation.y) * k
    g.rotation.x += (mouse.current.y * 0.12 - g.rotation.x) * k
  })

  if (!geometry) return null

  return (
    <group ref={group} position={[0, -0.15, 0]}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={mat}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </points>
    </group>
  )
}

type Props = {
  reveal: RefObject<Reveal>
  revealed: boolean
  paused: boolean
  still: boolean
  onReady: () => void
}

export default function ParticleBust({ reveal, revealed, paused, still, onReady }: Props) {
  const count = useMemo(() => (window.innerWidth < 768 ? 9000 : 18000), [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.6], fov: 35 }}
      frameloop={paused ? 'never' : still ? 'demand' : 'always'}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
    >
      <Bust reveal={reveal} revealed={revealed} still={still} count={count} onReady={onReady} />
    </Canvas>
  )
}