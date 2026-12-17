// The stamp coming down onto the pact: lifts in big and tilted, slams down, squashes,
// bursts ink in the stamp's colour and leaves a faint ink ring behind.
import { motion, useReducedMotion } from 'motion/react'
import { STAMPS } from '../state/copy'
import { StampImage } from './Stamp'
import s from './StampSlam.module.css'

const DROP = 0.42 // seconds until impact
const SPLATS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2 + (i % 2 ? 0.25 : -0.1)
  const dist = 58 + (i % 3) * 12
  return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, size: 5 + (i % 3) * 3 }
})

export function StampSlam({ id, play, onDone }: { id: number; play: boolean; onDone?: () => void }) {
  const reduce = useReducedMotion()
  const ink = STAMPS.find((st) => st.id === id)?.ink ?? '#FE2C55'

  if (!play) return <div className={s.wrap}><StampImage id={id} /></div>

  if (reduce) {
    return (
      <motion.div className={s.wrap} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} onAnimationComplete={onDone}>
        <StampImage id={id} />
      </motion.div>
    )
  }

  return (
    <div className={s.wrap}>
      {/* shadow that tightens as the stamp comes down */}
      <motion.div className={s.shadow} initial={{ opacity: 0, scale: 1.8 }} animate={{ opacity: [0, 0.25, 0], scale: [1.8, 0.9, 1] }}
        transition={{ duration: DROP + 0.25, times: [0, DROP / (DROP + 0.25), 1] }} />
      {/* ink ring left on the paper */}
      <motion.div className={s.ring} style={{ borderColor: ink }} initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: [0, 0.55, 0], scale: [0.7, 1.15, 1.6] }}
        transition={{ delay: DROP, duration: 0.6, ease: 'easeOut' }} />
      {SPLATS.map((p, i) => (
        <motion.span key={i} className={s.splat} style={{ background: ink, width: p.size, height: p.size }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
          animate={{ x: [0, p.x], y: [0, p.y], opacity: [0, 1, 0], scale: [0.4, 1, 0.6] }}
          transition={{ delay: DROP, duration: 0.55, ease: [0.2, 0.8, 0.3, 1] }} />
      ))}
      {/* the stamp itself */}
      <motion.div className={s.stamp}
        initial={{ y: -150, scale: 2.3, rotate: -16, opacity: 0 }}
        animate={{ y: [-150, 0, 0, 0], scale: [2.3, 0.84, 1.07, 1], rotate: [-16, 3, -1.5, 0], opacity: [0, 1, 1, 1] }}
        transition={{ duration: DROP + 0.38, times: [0, DROP / (DROP + 0.38), 0.75, 1], ease: ['easeIn', 'easeOut', 'easeOut'] }}
        onAnimationComplete={onDone}>
        <StampImage id={id} />
      </motion.div>
    </div>
  )
}

/** Small jolt for whatever the stamp lands on. Spread onto a motion element. */
export function useImpactShake(play: boolean) {
  const reduce = useReducedMotion()
  if (!play || reduce) return {}
  return {
    animate: { x: [0, -3, 3, -2, 1, 0], y: [0, 2, -1, 1, 0, 0] },
    transition: { delay: DROP, duration: 0.32 },
  }
}
