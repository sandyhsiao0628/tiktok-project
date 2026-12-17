// P12, parent stamp picker (Figma "Stamp-parent" and "empty search").
import { usePact } from '../../state/PactContext'
import { STAMPS } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import { StampImage } from '../../ui/Stamp'
import ui from '../../ui/ui.module.css'
import s from './stamp.module.css'

export function P12Stamp() {
  const { state, dispatch } = usePact()
  const { name, stampId } = state.pact.parent
  const set = (patch: { name?: string; stampId?: number | null }) =>
    dispatch({ type: 'setSigner', who: 'parent', name: patch.name ?? name, stampId: patch.stampId !== undefined ? patch.stampId : stampId })

  return (
    <div className={s.screen}>
      <PhoneHeader variant="pact" onBack={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p6' })} />
      <div className={s.body}>
        <div className={s.head}>
          <h3 className={s.title}>Make it yours</h3>
          <p className={s.sub}>Pick a stamp that feels like you.</p>
          <input className={s.name} value={name} maxLength={24} placeholder="What does Sam call you?"
            aria-label="What does Sam call you?" onChange={(e) => set({ name: e.target.value })} />
        </div>
        {/* FR-23: selected state isn't in Figma yet. GUESS: red ring and check badge. */}
        <div className={s.grid} role="radiogroup" aria-label="Stamp">
          {STAMPS.map((st) => (
            <button key={st.id} type="button" role="radio" aria-checked={stampId === st.id} aria-label={st.name}
              className={`${s.stamp} ${stampId === st.id ? s.stampOn : ''} ${stampId !== null && stampId !== st.id ? s.stampOff : ''}`}
              onClick={() => set({ stampId: st.id })}>
              <StampImage id={st.id} />
              {stampId === st.id && (
                <span className={s.check} aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M5 10.6L8.6 14L15 6.5" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" stroke="white" /></svg>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className={`${ui.footer} ${s.footer}`}>
        {/* FR-22: needs a name and a stamp. Sandy chose "Stamp" (Figma) over the PRD's "Continue". */}
        <MainButton disabled={!name.trim() || stampId === null}
          onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p13' })}>Stamp</MainButton>
      </div>
    </div>
  )
}
