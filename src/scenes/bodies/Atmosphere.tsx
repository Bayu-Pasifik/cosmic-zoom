import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, Color, ShaderMaterial, Vector3 } from 'three'

const vert = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`

// Pendekatan analitis hamburan atmosfer: rim Rayleigh yang diterangi + puncak Mie ke arah Matahari (Henyey-Greenstein).
const frag = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uSun;
uniform float uPower;
uniform float uIntensity;
uniform float uG;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(1.0 - max(dot(N, V), 0.0), uPower);
  float lit = smoothstep(-0.25, 0.55, dot(N, uSun));
  float cosT = dot(-V, uSun);
  float g2 = uG * uG;
  float mie = (1.0 - g2) / pow(1.0 + g2 - 2.0 * uG * cosT, 1.5) / 12.566;
  vec3 col = uColor * (1.0 + 4.0 * mie) ;
  float a = rim * lit * uIntensity;
  gl_FragColor = vec4(col * a, a);
}`

export interface AtmosphereProps {
  radius?: number
  color?: string
  power?: number
  intensity?: number
  /** arah dari benda ke Matahari (dunia) */
  sun: Vector3
}

/** Cangkang atmosfer aditif. Rayleigh (warna biru) dan Mie (cahaya maju) diaproksimasi; tidak ada ray-march. */
export function Atmosphere({ radius = 1.025, color = '#5b9bff', power = 3.2, intensity = 1.2, sun }: AtmosphereProps) {
  const mat = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uColor: { value: new Color(color) },
          uSun: { value: sun.clone().normalize() },
          uPower: { value: power },
          uIntensity: { value: intensity },
          uG: { value: 0.76 },
        },
      }),
    [color, power, intensity, sun],
  )
  useFrame(() => mat.uniforms.uSun.value.copy(sun).normalize())
  return (
    <mesh scale={radius}>
      <sphereGeometry args={[1, 96, 64]} />
      <primitive object={mat} attach="material" />
    </mesh>
  )
}
