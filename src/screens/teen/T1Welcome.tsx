// T1, Sam's intro (Figma "Welcome-teen"). Opened from the lock screen notification.
import { usePact } from '../../state/PactContext'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import house from '../../assets/figma/house-teen.svg'
import pencil from '../../assets/figma/icon-NotePencil.svg'
import phone from '../../assets/figma/icon-DeviceMobile.svg'
import handshake from '../../assets/figma/icon-Handshake.svg'
import ui from '../../ui/ui.module.css'
import s from '../parent/pact.module.css'

export function T1Welcome() {
  const { state, dispatch } = usePact()
  const who = state.pact.parent.name.trim() || 'Mom'
  const points = [
    { icon: pencil, text: `See the rules ${who} picked for your TikTok.` },
    { icon: phone, text: 'Hold Deal to agree, or suggest a change on up to 2 rules.' },
    { icon: handshake, text: `Add your stamp to seal the Pact with ${who}.` },
  ]
  return (
    <div className={s.welcome}>
      <PhoneHeader variant="welcomeTeen" title="Family Pact"
        onBack={() => dispatch({ type: 'navigate', phone: 'teen', screen: 'rest' })} />
      <div className={s.welcomeBody}>
        <div className={s.hero}>
          <img className={s.house} src={house} alt="" />
          <h3 className={s.welcomeTitle}>{who} invited you to make a Pact</h3>
        </div>
        <ul className={s.points}>
          {points.map((p) => (
            <li key={p.text}><img src={p.icon} width={20} height={20} alt="" />{p.text}</li>
          ))}
        </ul>
      </div>
      <div className={ui.footer}>
        <MainButton onClick={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't2' })}>Review pact</MainButton>
      </div>
    </div>
  )
}
