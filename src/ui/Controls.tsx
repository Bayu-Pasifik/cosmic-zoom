import { useCosmos } from '../store/useCosmos'

export function AudioToggle() {
  const audio = useCosmos((s) => s.audio)
  const toggle = useCosmos((s) => s.toggleAudio)
  return (
    <button className={`audio ${audio ? 'on' : ''}`} onClick={toggle} aria-pressed={audio} aria-label={audio ? 'Matikan suara' : 'Nyalakan suara'}>
      <span className="eq"><i /><i /><i /><i /></span>
      <span className="audio-label">{audio ? 'Suara aktif' : 'Suara mati'}</span>
    </button>
  )
}
