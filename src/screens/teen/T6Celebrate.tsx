// T6, the end of the demo (Figma "Celecbrate" 132:18696): the two houses hug on a loop.
import { motion, useReducedMotion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { HugArt } from './celebrate/HugArt'
import s from './celebrate.module.css'

export function T6Celebrate() {
  const { state, dispatch } = usePact()
  const reduce = useReducedMotion()
  const mom = state.pact.parent.name.trim() || 'Mom'
  return (
    <div className={s.screen}>
      <HugArt play={!reduce} left={state.pact.parent.stampId ?? 1} right={state.pact.teen.stampId ?? 4} />
      <motion.div className={s.copy} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}>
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
