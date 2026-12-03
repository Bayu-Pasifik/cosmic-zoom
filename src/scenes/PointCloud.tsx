import { forwardRef, useMemo, type Ref } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, ShaderMaterial, type BufferGeometry, type Points } from 'three'

const vert = /* glsl */ `
attribute vec3 color;
attribute float aSize;
uniform float uBase;       // ukuran piksel dasar
uniform float uDpr;
uniform float uTime;
uniform float uTwinkle;
uniform float uAttn;       // 0 = ukuran layar tetap, >0 = jarak acuan untuk atenuasi
uniform float uMax;
varying vec3 vColor;
varying float vA;
float h(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float s = uBase * (0.35 + aSize * 1.25);
  if (uAttn > 0.0) s *= clamp(uAttn / max(-mv.z, 1.0), 0.35, 4.0);
  float tw = 1.0 + uTwinkle * 0.25 * sin(uTime * (1.0 + h(position) * 3.0) + h(position.zxy) * 6.28);
  gl_PointSize = clamp(s * tw * uDpr, 1.0, uMax);
  vColor = color;
  vA = 0.35 + aSize * 0.65;
  gl_Position = projectionMatrix * mv;
}`

const frag = /* glsl */ `
uniform float uOpacity;
uniform float uGain;
varying vec3 vColor;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  a = a * a;
  gl_FragColor = vec4(vColor * uGain, a * vA * uOpacity);
}`

export interface PointCloudProps {
  geometry: BufferGeometry
  size?: number
  /** jarak acuan untuk atenuasi ukuran; 0 = ukuran layar tetap */
  attenuate?: number
  twinkle?: number
  gain?: number
  maxSize?: number
}

/** Awan titik dengan ukuran/warna per titik, ujung lembut, kedip halus, blending aditif. `opacity` diteruskan ke uniform agar kompatibel dengan NestedWorld. */
export const PointCloud = forwardRef(function PointCloud(
  { geometry, size = 3, attenuate = 0, twinkle = 0, gain = 1, maxSize = 48 }: PointCloudProps,
  ref: Ref<Points>,
) {
  const dpr = useThree((s) => s.viewport.dpr)
  const mat = useMemo(() => {
    const m = new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uBase: { value: size },
        uDpr: { value: dpr },
        uTime: { value: 0 },
        uTwinkle: { value: twinkle },
        uAttn: { value: attenuate },
        uMax: { value: maxSize },
        uOpacity: { value: 1 },
        uGain: { value: gain },
      },
    })
    Object.defineProperty(m, 'opacity', { get: () => m.uniforms.uOpacity.value, set: (v: number) => (m.uniforms.uOpacity.value = v) })
    return m
  }, [size, dpr, twinkle, attenuate, maxSize, gain])
  useFrame((s) => (mat.uniforms.uTime.value = s.clock.elapsedTime))
  return <points ref={ref} geometry={geometry} material={mat} frustumCulled={false} />
})
