// P1 to P3 are flat screenshots from Figma (PRD section 8), with tap areas on the rows that lead on.
import { usePact } from '../../state/PactContext'
import { Hotspot } from '../../ui/Hotspot'
import settingsImg from '../../assets/figma/p1-settings.png'
import privacyImg from '../../assets/figma/p2-family-pairing.png'
import pairingImg from '../../assets/figma/p3-paired-bg.png'
import samSmall from '../../assets/figma/avatar-sam-small.png'
import s from './screens.module.css'

/** P1, profile menu (Figma "Setting"). */
export function P1Menu() {
  const { dispatch } = usePact()
  return (
    <div className={s.flat}>
      <img className={s.bg} src={settingsImg} alt="" />
      <Hotspot label="Settings and privacy" x={62} y={392} w={340} h={42}
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p2' })} />
    </div>
  )
}

/** P2, Settings and privacy (Figma "Family-pairing-menu"). */
export function P2Settings() {
  const { dispatch } = usePact()
  return (
    <div className={s.flat}>
      <img className={s.bg} src={privacyImg} alt="" />
      <Hotspot label="Back" x={4} y={58} w={40} h={36}
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p1' })} />
      <Hotspot label="Family Pairing" x={7} y={437} w={388} h={42} radius={0}
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p3' })} />
    </div>
  )
}

/** P3, Family Pairing with Sam connected (Figma "Paired/Connceted"). */
export function P3Pairing() {
  const { dispatch } = usePact()
  return (
    <div className={s.flat}>
      <img className={s.bg} src={pairingImg} alt="" />
      <Hotspot label="Back" x={4} y={60} w={40} h={40}
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p2' })} />
      <button type="button" className={s.pairedRow} aria-label="Sam, @samstiktok"
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p4' })}>
        <img className={s.pairedAvatar} src={samSmall} alt="" />
        <span className={s.pairedText}>
          <span className={s.pairedName}>Sam</span>
          <span className={s.pairedHandle}>@samstiktok</span>
        </span>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M6.75 3.75L12 9L6.75 14.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#858585" />
        </svg>
      </button>
    </div>
  )
}
