import { useMemo } from 'react'
import { CanvasTexture } from 'three'

/** Cincin tipis berukuran tetap di layar: penanda "Anda di sini" (tempat dunia sebelumnya berada). */
export function Marker({ position, color }: { position: [number, number, number]; color: string }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')!
    g.strokeStyle = '#fff'
    g.lineWidth = 3
    g.beginPath()
    g.arc(32, 32, 26, 0, Math.PI * 2)
    g.stroke()
    g.fillStyle = '#fff'
    g.beginPath()
    g.arc(32, 32, 3, 0, Math.PI * 2)
    g.fill()
    return new CanvasTexture(c)
  }, [])
  return (
    <points position={position} renderOrder={10}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array([0, 0, 0]), 3]} />
      </bufferGeometry>
      <pointsMaterial map={map} color={color} size={36} sizeAttenuation={false} transparent depthWrite={false} depthTest={false} alphaTest={0.05} />
    </points>
  )
}
