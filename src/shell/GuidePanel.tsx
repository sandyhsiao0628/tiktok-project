// Live guide beside the phones: shows where the viewer is in the flow and what to tap next,
// so guidance follows them while they navigate (Sandy, Dec 17). Replaces the static step cards.
import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { AppState } from '../state/pact'
import styles from './DemoShell.module.css'

const STEPS = [
  { title: 'Create a Pact', phone: 'Parent’s phone' },
  { title: 'Stamp & send', phone: 'Parent’s phone' },
  { title: 'Review the Pact', phone: 'Sam’s phone' },
  { title: 'Seal it together', phone: 'Sam’s phone' },
]

/** Current step (0 to 3, or 4 when finished) and what to do next. */
export function guideFor(state: AppState): { step: number; hint: ReactNode } {
  const { parent, teen } = state.screens
  const status = state.pact.status
  if (status === 'draft') {
    switch (parent) {
      case 'p1': case 'p2': case 'p3': return { step: 0, hint: <>Both accounts are already paired. Tap <b>Sam</b> to get started.</> }
      case 'p4': return { step: 0, hint: <>Tap <b>Create a Pact with Sam</b>.</> }
      case 'p5': return { step: 0, hint: <>Tap <b>Start</b>.</> }
      case 'p6': return { step: 0, hint: <>Set all four rules, or tick <b>Use recommended settings</b>. Then tap <b>Continue</b>.</> }
      case 'p12': return { step: 1, hint: <>Add the name Sam calls you, pick a stamp, then tap <b>Stamp</b>.</> }
      default: return { step: 1, hint: <>Check the summary and tap <b>Send to Sam</b>.</> }
    }
  }
  if (status === 'sealed') return { step: 4, hint: <>You’ve completed the Family Pact experience. Tap <b>Restart demo</b> to try it again.</> }
  switch (teen) {
    case 'rest': return { step: 2, hint: <>Switch to Sam’s phone and open the <b>TikTok notification</b>.</> }
    case 't1': return { step: 2, hint: <>Tap <b>Review Pact</b>.</> }
    case 't2': return { step: 2, hint: <>Hold <b>Deal</b> to agree to each rule, or <b>Suggest a change</b> on up to two.</> }
    case 't4': return { step: 3, hint: <>Add Sam’s name, pick a stamp, then tap <b>Stamp</b>.</> }
    default: return { step: 3, hint: <>Tap <b>Agree &amp; stamp</b> to seal the Pact.</> }
  }
}

export function GuidePanel({ state }: { state: AppState }) {
  const reduce = useReducedMotion()
  const { step, hint } = guideFor(state)
  const id = `${state.pact.status}-${state.screens.parent}-${state.screens.teen}`
  const done = step >= STEPS.length
  // Instructions stay collapsed by default; the viewer opens them only if they need help (Sandy, Dec 17).
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.block} aria-live="polite">
      <p className={styles.kicker}>{done ? 'All done' : `Step ${step + 1} of ${STEPS.length}`}</p>
      <ol className={styles.track}>
        {STEPS.map((st, i) => {
          const state = i < step ? 'past' : i === step ? 'now' : 'next'
          return (
            <li key={st.title} className={`${styles.trackItem} ${styles[state]}`} aria-current={state === 'now' ? 'step' : undefined}>
              <span className={styles.dot} aria-hidden="true">
                {state === 'past'
                  ? <svg width="10" height="10" viewBox="0 0 20 20" fill="none"><path d="M5 10.6L8.6 14L15 6.5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" /></svg>
                  : i + 1}
              </span>
              <div className={styles.trackBody}>
                {state === 'now'
                  ? (
                    <button type="button" className={styles.titleToggle} aria-expanded={open} onClick={() => setOpen(o => !o)}>
                      <span className={styles.trackTitle}>{st.title}</span>
                      <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${styles.caret2} ${open ? styles.chevUp : ''}`}>
                        <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className={styles.srOnly}>{open ? 'Hide instructions' : 'Show instructions'}</span>
                    </button>
                  )
                  : <span className={styles.trackTitle}>{st.title}</span>}
                {state === 'now' && <span className={styles.trackPhone}>{st.phone}</span>}
                <AnimatePresence initial={false} mode="wait">
                  {state === 'now' && open && (
                    <motion.p key={id} className={styles.hint}
                      initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}>{hint}</motion.p>
                  )}
                </AnimatePresence>
              </div>
            </li>
          )
        })}
      </ol>
      {done && <p className={styles.hint}>{hint}</p>}
    </div>
  )
}
