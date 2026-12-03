import { Suspense, useMemo, useRef } from 'react'
import { Detailed, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Color, MeshStandardMaterial, SRGBColorSpace, Vector3 } from 'three'
import { useCosmos } from '../../store/useCosmos'
import { TEX } from '../../lib/assets'
import { Atmosphere } from './Atmosphere'
import { useSolarGeometry } from './useBodies'

/** Lapisan awan: dimuat setelah loader selesai (0,45 MB) dan dimunculkan perlahan. */
function Clouds() {
  const alphaMap = useTexture(TEX('earth-clouds'))
  const mat = useRef<MeshStandardMaterial>(null)
  useFrame((_, dt) => {
    const m = mat.current
    if (m && m.opacity < 0.8) m.opacity = Math.min(0.8, m.opacity + dt * 0.5)
  })
  return (
    <mesh scale={1.008}>
      <sphereGeometry args={[1, 128, 96]} />
      <meshStandardMaterial ref={mat} color="white" alphaMap={alphaMap} transparent depthWrite={false} roughness={1} opacity={0} />
    </mesh>
  )
}

/** Bumi fotorealistik: PBR (albedo, normal, roughness), lampu kota di sisi malam, awan, atmosfer. radius = skala lokal. */
export function Earth({ radius = 1, sun }: { radius?: number; sun: Vector3 }) {
  const geo = useSolarGeometry()
  const [day, night, normal, rough] = useTexture([TEX('earth-day'), TEX('earth-night'), TEX('earth-normal'), TEX('earth-rough')])
  const ready = useCosmos((s) => s.ready)
  day.colorSpace = SRGBColorSpace
  night.colorSpace = SRGBColorSpace

  const sunView = useMemo(() => new Vector3(), [])
  const mat = useMemo(() => {
    const m = new MeshStandardMaterial({ map: day, normalMap: normal, roughnessMap: rough, roughness: 1, metalness: 0, emissiveMap: night, emissive: new Color('#ffcf8a'), emissiveIntensity: 1.4 })
    m.normalScale.set(0.9, 0.9)
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uSunView = { value: sunView }
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uSunView;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(0.08, -0.18, dot(normal, normalize(uSunView)));')
    }
    return m
  }, [day, normal, rough, night, sunView])

  useFrame(({ camera }) => sunView.copy(sun).transformDirection(camera.matrixWorldInverse))

  const lods = useMemo(() => [0, 1, 2].map((i) => geo.sphere[i]), [geo])
  return (
    <group scale={radius}>
      <group rotation={[0.41, 0, 0]}>
        <Detailed distances={[0, 8 * radius, 40 * radius]}>
          {lods.map((g, i) => (
            <mesh key={i} geometry={g} material={mat} />
          ))}
        </Detailed>
        {ready && (
          <Suspense fallback={null}>
            <Clouds />
          </Suspense>
        )}
        <Atmosphere sun={sun} radius={1.03} />
      </group>
    </group>
  )
}
