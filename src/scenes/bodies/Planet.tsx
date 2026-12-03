import { useMemo, useRef } from 'react'
import { Detailed, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { DoubleSide, MeshStandardMaterial, SRGBColorSpace, Vector3, type Group, type Mesh, type ShaderMaterial } from 'three'
import { TEX } from '../../lib/assets'
import { Atmosphere } from './Atmosphere'
import { useSolarGeometry } from './useBodies'

export interface PlanetProps {
  radius: number
  map: string
  normalMap?: string
  normalScale?: number
  roughness?: number
  /** kemiringan sumbu (rad) */
  tilt?: number
  /** kecepatan putar (rad/s) */
  spin?: number
  atmosphere?: { color: string; power?: number; intensity?: number; radius?: number }
  ring?: boolean
  sun: Vector3
  /** dipanggil dengan group posisi, bila perlu */
  position?: [number, number, number]
}

/** Benda berbatu/gas fotorealistik: tekstur PBR, 3 LOD dari GLB, atmosfer opsional, cincin dengan bayangan planet. */
export function Planet({ radius, map, normalMap, normalScale = 1, roughness = 0.95, tilt = 0, spin = 0.01, atmosphere, ring, sun, position = [0, 0, 0] }: PlanetProps) {
  const geo = useSolarGeometry()
  const urls: Record<string, string> = { map: TEX(map) }
  if (normalMap) urls.normalMap = TEX(normalMap)
  const tex = useTexture(urls) as unknown as { map: import('three').Texture; normalMap?: import('three').Texture }
  tex.map.colorSpace = SRGBColorSpace
  const mat = useMemo(() => {
    const m = new MeshStandardMaterial({ map: tex.map, normalMap: tex.normalMap, roughness, metalness: 0 })
    if (tex.normalMap) m.normalScale.set(normalScale, normalScale)
    return m
  }, [tex.map, tex.normalMap, roughness, normalScale])
  const body = useRef<Group>(null)
  useFrame((_, dt) => {
    if (body.current) body.current.rotation.y += spin * Math.min(dt, 0.1)
  })
  return (
    <group position={position} scale={radius} rotation={[0, 0, tilt]}>
      <group ref={body}>
        <Detailed distances={[0, 16 * radius, 70 * radius]}>
          {geo.sphere.map((g, i) => (
            <mesh key={i} geometry={g} material={mat} />
          ))}
        </Detailed>
      </group>
      {atmosphere && <Atmosphere sun={sun} radius={atmosphere.radius ?? 1.03} color={atmosphere.color} power={atmosphere.power} intensity={atmosphere.intensity} />}
      {ring && <SaturnRing sun={sun} geometry={geo.ring} />}
    </group>
  )
}

function SaturnRing({ sun, geometry }: { sun: Vector3; geometry: import('three').BufferGeometry }) {
  const map = useTexture(TEX('saturn-ring'))
  map.colorSpace = SRGBColorSpace
  const sunObj = useMemo(() => new Vector3(), [])
  const ref = useRef<Mesh>(null)
  const mat = useMemo(() => {
    const m = new MeshStandardMaterial({ map, transparent: true, side: DoubleSide, roughness: 1, metalness: 0, depthWrite: false })
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uSunObj = { value: sunObj }
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPos = position;')
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;\nuniform vec3 uSunObj;')
        .replace('#include <opaque_fragment>', '// bayangan planet pada cincin: titik di belakang planet terhadap Matahari dan dalam silinder radius 1\nfloat t = dot(vObjPos, uSunObj);\nfloat perp2 = dot(vObjPos, vObjPos) - t * t;\nfloat shadow = (t < 0.0) ? smoothstep(0.96, 1.04, sqrt(max(perp2, 0.0))) : 1.0;\noutgoingLight *= mix(0.06, 1.0, shadow);\n#include <opaque_fragment>')
    }
    return m
  }, [map, sunObj])
  useFrame(() => {
    const m = ref.current
    if (!m) return
    sunObj.copy(sun).normalize()
    // arah Matahari di ruang objek cincin (tanpa translasi)
    sunObj.transformDirection(m.matrixWorld.clone().invert())
  })
  // geometri cincin sudah di bidang ekuator (XZ) setelah ekspor glTF Y-up
  return <mesh ref={ref} geometry={geometry} material={mat as unknown as ShaderMaterial} rotation={[0, 0, 0]} />
}
