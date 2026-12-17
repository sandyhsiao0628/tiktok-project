// T6, the end of the demo (Figma "Celecbrate" 132:18696): the two houses hug on a loop.
import { motion, useReducedMotion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { HugArt } from './celebrate/HugArt'
import { StampImage } from '../../ui/Stamp'
import s from './celebrate.module.css'

export function T6Celebrate() {
  const { state, dispatch } = usePact()
  const reduce = useReducedMotion()
  const mom = state.pact.parent.name.trim() || 'Mom'
  return (
    <div className={s.screen}>
      <HugArt play={!reduce} />
      <motion.div className={s.copy} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}>
        {/* The two chosen stamps as a small overlapping seal, so the stamp pick pays off at the end (Sandy trial, Dec 17). */}
        <div className={s.seal} aria-label={`${mom}’s and your stamps`} role="img">
          {[state.pact.parent.stampId ?? 1, state.pact.teen.stampId ?? 4].map((id, i) => (
            <motion.span key={i} className={s.sealStamp}
              initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: i ? 24 : -24 }}
              animate={{ scale: 1, opacity: 1, rotate: i ? 6 : -6 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.15 + i * 0.12 }}>
              <StampImage id={id} size={56} />
            </motion.span>
          ))}
        </div>
        <h3 className={s.title}>It’s a Pact!</h3>
        <p className={s.body}>You and {mom} made it official. As you grow, your Pact can grow with you. You can always ask {mom} to revisit it together.</p>
      </motion.div>
      <div className={s.header}>
        <PhoneHeader variant="celebrateTeen" onBack={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't5' })} />
      </div>
      <div className={s.footer}>
        <button type="button" className={s.restart} onClick={() => dispatch({ type: 'restart' })}>Restart demo</button>
      </div>
    </div>
  )
}
