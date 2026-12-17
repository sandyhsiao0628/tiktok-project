// P12, parent stamp picker (Figma "Stamp-parent" and "empty search").
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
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
  const reduce = useReducedMotion()
  // Tapping Stamp: the chosen stamp lifts and presses down, then the summary takes over.
  const [pressing, setPressing] = useState(false)
  const onStamp = () => {
    if (pressing) return
    if (reduce) { dispatch({ type: 'stamp', who: 'parent' }); return }
    setPressing(true)
  }
  const set = (patch: { name?: string; stampId?: number | null }) =>
    dispatch({ type: 'setSigner', who: 'parent', name: patch.name ?? name, stampId: patch.stampId !== undefined ? patch.stampId : stampId })

  return (
    <div className={s.screen}>
      <PhoneHeader variant="pact" onBack={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p6' })} />
      <div className={s.body}>
        <div className={s.head}>
          <h3 className={s.title}>Make it yours</h3>
          <p className={s.sub}>Pick a stamp that feels like you.</p>
          <label className={s.field}>
            <input className={s.name} value={name} maxLength={24} placeholder="What does Sam call you?"
              aria-label="What does Sam call you?" onChange={(e) => set({ name: e.target.value })} />
            <span className={s.count} aria-hidden="true">{name.length}/24</span>
          </label>
        </div>
        {/* Selected state isn't in Figma: TikTok-red 2px ring plus red check badge, like the album picker (Sandy, Dec 17). */}
        <div className={s.grid} role="radiogroup" aria-label="Stamp">
          {STAMPS.map((st) => (
            <button key={st.id} type="button" role="radio" aria-checked={stampId === st.id} aria-label={st.name}
              className={`${s.stamp} ${stampId === st.id ? s.stampOn : ''} ${stampId !== null && stampId !== st.id ? s.stampOff : ''}`}
              onClick={() => set({ stampId: st.id })}>
              <motion.span className={s.stampInner}
                animate={pressing && stampId === st.id ? { y: [0, -14, 4, 0], scale: [1, 1.16, 0.9, 0.96], rotate: [0, -6, 2, 0] } : { y: 0, scale: 1, rotate: 0 }}
                transition={{ duration: 0.42, times: [0, 0.45, 0.8, 1], ease: 'easeInOut' }}
                onAnimationComplete={() => pressing && stampId === st.id && dispatch({ type: 'stamp', who: 'parent' })}>
                <StampImage id={st.id} />
              </motion.span>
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
        <MainButton disabled={!name.trim() || stampId === null} onClick={onStamp}>Stamp</MainButton>
      </div>
    </div>
  )
}
