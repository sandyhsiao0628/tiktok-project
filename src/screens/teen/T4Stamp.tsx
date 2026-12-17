// T4, Sam's stamp picker (Figma "Stamp" 132:22727 and "empty search" 132:22636).
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { STAMPS } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import { StampImage } from '../../ui/Stamp'
import ui from '../../ui/ui.module.css'
import s from '../parent/stamp.module.css'

export function T4Stamp() {
  const { state, dispatch } = usePact()
  const { name, stampId } = state.pact.teen
  const momStamp = state.pact.parent.stampId
  const mom = state.pact.parent.name.trim() || 'Mom'
  const reduce = useReducedMotion()
  // Same as Mom's picker: the chosen stamp lifts and presses down, then the review takes over.
  const [pressing, setPressing] = useState(false)
  const goReview = () => dispatch({ type: 'navigate', phone: 'teen', screen: 't5' })
  const onStamp = () => {
    if (pressing) return
    if (reduce) { goReview(); return }
    setPressing(true)
  }
  const set = (patch: { name?: string; stampId?: number | null }) =>
    dispatch({ type: 'setSigner', who: 'teen', name: patch.name ?? name, stampId: patch.stampId !== undefined ? patch.stampId : stampId })

  return (
    <div className={s.screen}>
      <PhoneHeader variant="stampTeen" onBack={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't2' })} />
      <div className={s.body}>
        <div className={s.head}>
          <h3 className={s.title}>Make it yours</h3>
          <p className={s.sub}>Pick a stamp that feels like you.</p>
          <label className={s.field}>
            <input className={s.name} value={name} maxLength={24} placeholder="What should we call you?"
              aria-label="What should we call you?" onChange={(e) => set({ name: e.target.value })} />
            <span className={s.count} aria-hidden="true">{name.length}/24</span>
          </label>
        </div>
        {/* FR-24: Sam can't use Mom's stamp. GUESS: it's faded and can't be picked (Figma doesn't show this). */}
        <div className={s.grid} role="radiogroup" aria-label="Stamp">
          {STAMPS.map((st) => {
            const taken = st.id === momStamp
            return (
              <button key={st.id} type="button" role="radio" aria-checked={stampId === st.id}
                aria-label={taken ? `${st.name}, ${mom}’s stamp` : st.name} aria-disabled={taken || undefined}
                title={taken ? `${mom}’s stamp` : undefined}
                className={`${s.stamp} ${stampId === st.id ? s.stampOn : ''} ${(stampId !== null && stampId !== st.id) || taken ? s.stampOff : ''} ${taken ? s.stampTaken : ''}`}
                onClick={() => !taken && set({ stampId: st.id })}>
                <motion.span className={s.stampInner}
                  animate={pressing && stampId === st.id ? { y: [0, -14, 4, 0], scale: [1, 1.16, 0.9, 0.96], rotate: [0, -6, 2, 0] } : { y: 0, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.42, times: [0, 0.45, 0.8, 1], ease: 'easeInOut' }}
                  onAnimationComplete={() => pressing && stampId === st.id && goReview()}>
                  <StampImage id={st.id} />
                </motion.span>
                {taken && <span className={s.takenTag}>{mom}</span>}
                {stampId === st.id && (
                  <span className={s.check} aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M5 10.6L8.6 14L15 6.5" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" stroke="white" /></svg>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
      <div className={`${ui.footer} ${s.footer}`}>
        <MainButton disabled={!name.trim() || stampId === null}
          onClick={onStamp}>Stamp</MainButton>
      </div>
    </div>
  )
}
