import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { theme } from '../hooks/useWorldTheme'
import { useCosmos } from '../store/useCosmos'

export function PostFx() {
  const quality = useCosmos((s) => s.quality)
  const bloom = useRef<{ intensity: number }>(null)
  useFrame(() => {
    if (bloom.current) bloom.current.intensity = theme.bloom
  })
  if (quality === 'low') return null
  return (
    <EffectComposer multisampling={0}>
      <Bloom ref={bloom as never} mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.3} intensity={theme.bloom} />
    </EffectComposer>
  )
}
