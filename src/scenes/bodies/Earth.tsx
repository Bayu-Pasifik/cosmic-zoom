import { useMemo } from 'react'
import { Detailed, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Color, MeshStandardMaterial, SRGBColorSpace, Vector3 } from 'three'
import { TEX } from '../../lib/assets'
import { Atmosphere } from './Atmosphere'
import { useSolarGeometry } from './useBodies'

const SUN = new Vector3(5, 1.5, 3)

/** Bumi fotorealistik: PBR (albedo, normal, roughness), lampu kota di sisi malam, awan, atmosfer. radius = skala lokal. */
export function Earth({ radius = 1, spin = 0.02 }: { radius?: number; spin?: number }) {
  const geo = useSolarGeometry()
  const [day, night, normal, rough, clouds] = useTexture([TEX('earth-day'), TEX('earth-night'), TEX('earth-normal'), TEX('earth-rough'), TEX('earth-clouds')])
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

  useFrame(({ camera }) => sunView.copy(SUN).transformDirection(camera.matrixWorldInverse))

  const lods = useMemo(() => [0, 1, 2].map((i) => geo.sphere[i]), [geo])
  return (
    <group scale={radius}>
      <directionalLight position={SUN.toArray()} intensity={3.2} />
      <group rotation={[0.41, 0, 0]}>
        <Detailed distances={[0, 8 * radius, 40 * radius]}>
          {lods.map((g, i) => (
            <mesh key={i} geometry={g} material={mat} />
          ))}
        </Detailed>
        <mesh scale={1.008} rotation={[0, 0, 0]}>
          <sphereGeometry args={[1, 128, 96]} />
          <meshStandardMaterial color="white" alphaMap={clouds} transparent depthWrite={false} roughness={1} opacity={0.8} />
        </mesh>
        <Atmosphere sun={SUN} radius={1.03} />
      </group>
      {spin === 0 ? null : null}
    </group>
  )
}
