import { forwardRef, useMemo, type Ref } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, ShaderMaterial, type BufferGeometry, type Points, type Texture } from 'three'

const vert = /* glsl */ `
attribute vec4 aData;      // x: indeks atlas, y: ukuran, z: rotasi, w: tint (semua 0..1)
uniform float uScale;      // unit dunia -> ukuran sprite (unit)
uniform float uViewH;      // tinggi viewport (px)
uniform float uMin;
uniform float uMax;
varying float vIdx;
varying float vRot;
varying float vTint;
varying float vFade;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float worldSize = aData.y * 36.0 * uScale;
  float px = worldSize * uViewH * 0.5 * projectionMatrix[1][1] / max(-mv.z, 0.001);
  vFade = clamp(px / uMin, 0.0, 1.0);   // sprite sangat kecil memudar menjadi titik redup, bukan berkedip
  gl_PointSize = clamp(px, uMin, uMax);
  vIdx = floor(aData.x * 255.0 + 0.5);
  vRot = aData.z * 6.2831853;
  vTint = aData.w;
  gl_Position = projectionMatrix * mv;
}`

const frag = /* glsl */ `
uniform sampler2D uAtlas;
uniform float uOpacity;
uniform vec2 uGrid;        // kolom, baris
varying float vIdx;
varying float vRot;
varying float vTint;
varying float vFade;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float cs = cos(vRot), sn = sin(vRot);
  c = vec2(cs * c.x - sn * c.y, sn * c.x + cs * c.y);
  float mask = smoothstep(0.5, 0.28, length(gl_PointCoord - 0.5) * 1.0);   // buang bintang latar di sudut ubin
  vec2 uv = c + 0.5;
  float col = mod(vIdx, uGrid.x);
  float row = floor(vIdx / uGrid.x);
  vec2 tile = vec2((col + uv.x) / uGrid.x, 1.0 - (row + 1.0 - uv.y) / uGrid.y);
  vec3 tex = texture2D(uAtlas, tile).rgb;
  vec3 tint = mix(vec3(1.0, 0.95, 0.9), vec3(0.88, 0.95, 1.1), vTint);
  float lum = max(tex.r, max(tex.g, tex.b));
  gl_FragColor = vec4(tex * tint * 1.8, mask * min(1.0, lum * 1.6) * uOpacity * vFade);
}`

export interface SpriteFieldProps {
  geometry: BufferGeometry
  atlas: Texture
  grid?: [number, number]
  /** pengali ukuran sprite (1 = ukuran dari data) */
  scale?: number
  minPx?: number
  maxPx?: number
}

/** Medan sprite galaksi dari atlas ComfyUI; hitam = transparan lewat blending aditif. */
export const SpriteField = forwardRef(function SpriteField({ geometry, atlas, grid = [4, 3], scale = 1, minPx = 2, maxPx = 220 }: SpriteFieldProps, ref: Ref<Points>) {
  const viewH = useThree((s) => s.size.height * s.viewport.dpr)
  const mat = useMemo(() => {
    const m = new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uAtlas: { value: atlas },
        uGrid: { value: grid },
        uScale: { value: scale },
        uViewH: { value: viewH },
        uMin: { value: minPx },
        uMax: { value: maxPx },
        uOpacity: { value: 1 },
      },
    })
    Object.defineProperty(m, 'opacity', { get: () => m.uniforms.uOpacity.value, set: (v: number) => (m.uniforms.uOpacity.value = v) })
    return m
  }, [atlas, grid, scale, viewH, minPx, maxPx])
  useFrame((s) => {
    mat.uniforms.uViewH.value = s.size.height * s.viewport.dpr
  })
  return <points ref={ref} geometry={geometry} material={mat} frustumCulled={false} />
})
