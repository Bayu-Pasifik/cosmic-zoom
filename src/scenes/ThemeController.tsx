import { useFrame } from '@react-three/fiber'
import { Color } from 'three'
import { updateTheme } from '../hooks/useWorldTheme'

/** Menerapkan tema per dunia ke latar scene dan variabel CSS aksen. */
export function ThemeController() {
  useFrame(({ scene }) => {
    const t = updateTheme()
    if (!(scene.background instanceof Color)) scene.background = new Color()
    scene.background.copy(t.bg)
    document.documentElement.style.setProperty('--accent', '#' + t.accent.getHexString())
  }, -5)
  return null
}
