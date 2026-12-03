import { Color } from 'three'
import { WORLDS } from '../lib/worlds'
import { scaleState } from '../lib/scale'

const tmp = new Color()
const cols = WORLDS.map((w) => new Color(w.bg))
const accents = WORLDS.map((w) => new Color(w.accent))

export const theme = { bg: new Color(WORLDS[0].bg), accent: new Color(WORLDS[0].accent), bloom: WORLDS[0].bloom }

/** Campuran berbobot warna latar, aksen, dan bloom dari fade tiap dunia. Dipanggil sekali per frame. */
export function updateTheme() {
  let sum = 0
  theme.bg.setRGB(0, 0, 0)
  theme.accent.setRGB(0, 0, 0)
  theme.bloom = 0
  for (let i = 0; i < WORLDS.length; i++) {
    const w = scaleState.fade[i]
    if (w <= 0) continue
    sum += w
    theme.bg.add(tmp.copy(cols[i]).multiplyScalar(w))
    theme.accent.add(tmp.copy(accents[i]).multiplyScalar(w))
    theme.bloom += WORLDS[i].bloom * w
  }
  if (sum > 0) {
    theme.bg.multiplyScalar(1 / sum)
    theme.accent.multiplyScalar(1 / sum)
    theme.bloom /= sum
  }
  return theme
}
