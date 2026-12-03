import { useMemo } from 'react'
import { AdditiveBlending, Color, ShaderMaterial } from 'three'

const vert = /* glsl */ `
varying vec3 vN; varying vec3 vP;
void main() { vec4 wp = modelMatrix * vec4(position, 1.0); vP = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`
const frag = /* glsl */ `
uniform vec3 uColor; uniform float uPower; uniform float uOpacity; varying vec3 vN; varying vec3 vP;
void main() { vec3 V = normalize(cameraPosition - vP); float r = pow(1.0 - abs(dot(normalize(vN), V)), uPower); gl_FragColor = vec4(uColor * r, r * 0.9 * uOpacity); }`

/** Gelembung tipis berpendar di tepi (fresnel), untuk heliosfer dan Gelembung Lokal. `opacity` kompatibel dengan NestedWorld. */
export function Bubble({ radius, scale = [1, 1, 1], color = '#8fb8ff', power = 2.4 }: { radius: number; scale?: [number, number, number]; color?: string; power?: number }) {
  const mat = useMemo(() => {
    const m = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uColor: { value: new Color(color) }, uPower: { value: power }, uOpacity: { value: 1 } } })
    Object.defineProperty(m, 'opacity', { get: () => m.uniforms.uOpacity.value, set: (v: number) => (m.uniforms.uOpacity.value = v) })
    return m
  }, [color, power])
  return (
    <mesh scale={scale}>
      <sphereGeometry args={[radius, 64, 48]} />
      <primitive object={mat} attach="material" />
    </mesh>
  )
}
