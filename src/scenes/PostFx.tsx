import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Bloom, ChromaticAberration, EffectComposer, Noise, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import { Vector2 } from 'three'
import { theme } from '../hooks/useWorldTheme'
import { reducedMotion } from '../lib/motion'
import { scaleState } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'

/** Bloom per dunia, vinyet, butiran film tipis, dan aberasi kromatik yang menendang saat transisi skala. */
export function PostFx() {
  const quality = useCosmos((s) => s.quality)
  const bloom = useRef<{ intensity: number }>(null)
  const offset = useMemo(() => new Vector2(0, 0), [])
  useFrame(() => {
    if (bloom.current) bloom.current.intensity = theme.bloom
    const l = scaleState.loc
    const k = !reducedMotion && l.phase === 'trans' ? Math.pow(Math.sin(Math.PI * l.u), 2) : 0
    offset.set(0.0022 * k, 0.0016 * k)
  })
  if (quality === 'low') return null
  return (
    <EffectComposer multisampling={0}>
      <Bloom ref={bloom as never} mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.3} intensity={theme.bloom} />
      <ChromaticAberration offset={offset} radialModulation modulationOffset={0.2} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette eskil={false} offset={0.25} darkness={0.55} />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.12} />
    </EffectComposer>
  )
}
