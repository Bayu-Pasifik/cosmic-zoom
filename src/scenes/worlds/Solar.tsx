import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Line, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Color, InstancedMesh, MeshStandardMaterial, Object3D, SRGBColorSpace, type Group } from 'three'
import { TEX } from '../../lib/assets'
import { rng } from '../../lib/rng'
import { BELT, EARTH, MOON, PLANETS, SUN_RADIUS, earthPos, planetPos, sunDirFrom } from '../../lib/solar'
import { useCosmos } from '../../store/useCosmos'
import { Tag } from '../Tag'
import { HiLodLoader } from '../bodies/useBodies'
import { Earth } from '../bodies/Earth'
import { Planet } from '../bodies/Planet'
import { useAsteroidGeometry } from '../bodies/useAsteroids'

function Orbit({ r }: { r: number }) {
  const pts = useMemo(() => Array.from({ length: 193 }, (_, i) => [Math.cos((i / 192) * Math.PI * 2) * r, 0, Math.sin((i / 192) * Math.PI * 2) * r] as [number, number, number]), [r])
  return <Line points={pts} color="#59607a" lineWidth={1} transparent opacity={0.35} />
}

function Sun() {
  const map = useTexture(TEX('sun'))
  map.colorSpace = SRGBColorSpace
  const glow = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    grad.addColorStop(0, 'rgba(255,230,170,1)')
    grad.addColorStop(0.18, 'rgba(255,190,100,0.55)')
    grad.addColorStop(0.5, 'rgba(255,140,60,0.12)')
    grad.addColorStop(1, 'rgba(255,120,40,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 256, 256)
    return new CanvasTexture(c)
  }, [])
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += 0.01 * Math.min(dt, 0.1)
  })
  return (
    <group>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[SUN_RADIUS, 128, 96]} />
          <meshBasicMaterial map={map} color={new Color(2.2, 1.7, 1.2)} toneMapped={false} />
        </mesh>
      </group>
      <sprite scale={[SUN_RADIUS * 7, SUN_RADIUS * 7, 1]}>
        <spriteMaterial map={glow} blending={2} depthWrite={false} transparent toneMapped={false} />
      </sprite>
    </group>
  )
}

const NAMES: Record<string, string> = { mercury: 'Merkurius', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturnus', uranus: 'Uranus', neptune: 'Neptunus' }
const AU: Record<string, string> = { mercury: '0,39 AU', venus: '0,72 AU', mars: '1,5 AU', jupiter: '5,2 AU', saturn: '9,6 AU', uranus: '19 AU', neptune: '30 AU' }

const QUALITY_COUNT = { high: 1600, medium: 800, low: 350 }

function Belt() {
  const q = useCosmos((s) => s.quality)
  const { variants } = useAsteroidGeometry()
  const meshes = useRef<InstancedMesh[]>([])
  const count = QUALITY_COUNT[q]
  const mat = useMemo(() => new MeshStandardMaterial({ color: new Color('#6f655b'), roughness: 1, metalness: 0 }), [])
  useEffect(() => {
    const r = rng(77)
    const o = new Object3D()
    const per = Math.ceil(count / variants.length)
    meshes.current.forEach((m) => {
      if (!m) return
      for (let i = 0; i < per; i++) {
        const rad = BELT.inner + (BELT.outer - BELT.inner) * (0.15 + 0.85 * Math.pow(r(), 0.8)) * 1.0
        const a = r() * Math.PI * 2
        o.position.set(Math.cos(a) * rad, (r() - 0.5) * 7 * (0.4 + r()), Math.sin(a) * rad)
        o.rotation.set(r() * 6, r() * 6, r() * 6)
        o.scale.setScalar(0.18 + Math.pow(r(), 3) * 1.1)
        o.updateMatrix()
        m.setMatrixAt(i, o.matrix)
      }
      m.count = per
      m.instanceMatrix.needsUpdate = true
    })
  }, [count, variants.length])
  return (
    <group>
      {variants.map((g, i) => (
        <instancedMesh key={i} ref={(m) => { if (m) meshes.current[i] = m }} args={[g, mat, Math.ceil(count / variants.length)]} frustumCulled={false} />
      ))}
    </group>
  )
}

/** Bagian dunia 0 yang dimuat setelah loader selesai: planet lain, Bulan, sabuk, orbit, label. */
function SolarRest() {
  const ep = useMemo(() => planetPos(EARTH.orbit, EARTH.angle), [])
  const planetSuns = useMemo(() => PLANETS.map((p) => sunDirFrom(planetPos(p.orbit, p.angle))), [])
  const moonPos = useMemo<[number, number, number]>(() => {
    const e = earthPos()
    return [e.x + MOON.dist * 0.8, 0.8, e.z + MOON.dist * 0.6]
  }, [])
  return (
    <>
      <Planet radius={MOON.radius} map="moon" normalMap="moon-normal" normalScale={1.1} sun={sunDirFrom(moonPos)} position={moonPos} spin={0.01} />
      {PLANETS.map((p, i) => (
        <Planet key={p.id} radius={p.radius} map={p.map} normalMap={p.normalMap} normalScale={p.normalScale} tilt={p.tilt} spin={p.spin} atmosphere={p.atmosphere} ring={p.ring} sun={planetSuns[i]} position={planetPos(p.orbit, p.angle)} />
      ))}
      <Orbit r={40} />
      <Orbit r={56} />
      <Orbit r={EARTH.orbit} />
      <Orbit r={100} />
      <Orbit r={250} />
      <Orbit r={340} />
      <Orbit r={430} />
      <Orbit r={520} />
      <Belt />
      <Tag world={0} position={[0, SUN_RADIUS + 4, 0]} title="Matahari" sub="bintang tipe G" dist={[150, 900]} />
      <Tag world={0} position={[ep[0], 5, ep[2]]} title="Bumi" sub="1 AU" dist={[150, 900]} />
      {PLANETS.map((p) => (
        <Tag key={'tag-' + p.id} world={0} position={[planetPos(p.orbit, p.angle)[0], p.radius + 4, planetPos(p.orbit, p.angle)[2]]} title={NAMES[p.id]} sub={AU[p.id]} dist={[150, 900]} />
      ))}
    </>
  )
}

/** Dunia 0: Tata Surya ilustratif fotorealistik. Matahari di origin; Bumi pada EARTH.orbit dipakai juga untuk hero. */
export function Solar() {
  const ready = useCosmos((s) => s.ready)
  const ep = useMemo(() => planetPos(EARTH.orbit, EARTH.angle), [])
  const earthSun = useMemo(() => sunDirFrom(ep), [ep])
  return (
    <>
      <pointLight intensity={230} distance={0} decay={1} color="#fff1dc" />
      <ambientLight intensity={0.02} />
      <group position={ep}>
        <Earth radius={EARTH.radius} sun={earthSun} />
      </group>
      {ready && (
        <Suspense fallback={null}>
          <Sun />
          <SolarRest />
          <HiLodLoader />
        </Suspense>
      )}
    </>
  )
}
