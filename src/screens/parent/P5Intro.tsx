// P5, parent intro (Figma "Welcome-parent").
import { usePact } from '../../state/PactContext'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import house from '../../assets/figma/house.svg'
import pencil from '../../assets/figma/icon-NotePencil.svg'
import phone from '../../assets/figma/icon-DeviceMobile.svg'
import handshake from '../../assets/figma/icon-Handshake.svg'
import ui from '../../ui/ui.module.css'
import s from './pact.module.css'

const POINTS = [
  { icon: pencil, text: 'Pick the rules you’d like Sam to agree to on TikTok.' },
  { icon: phone, text: 'Stamp your Pact and send it to Sam.' },
  { icon: handshake, text: 'Sam can agree to each rule or suggest a change, then stamps it to make it official.' },
]

export function P5Intro() {
  const { dispatch } = usePact()
  return (
    <div className={s.welcome}>
      <PhoneHeader variant="welcome" title="Family Pact"
        onBack={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p4' })} />
      <div className={s.welcomeBody}>
        <div className={s.hero}>
          <img className={s.house} src={house} alt="" />
          <h3 className={s.welcomeTitle}>Create a Family Pact with Sam</h3>
        </div>
        <ul className={s.points}>
          {POINTS.map((p) => (
            <li key={p.text}><img src={p.icon} width={20} height={20} alt="" />{p.text}</li>
          ))}
        </ul>
      </div>
      <div className={ui.footer}>
        <MainButton onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p6' })}>Create a pact</MainButton>
      </div>
    </div>
  )
}
