// Press-and-hold Deal (Sandy, Dec 17). Holding fills the button left to right; letting go early
// rolls it back. Makes agreeing deliberate, echoes the stamp, and stops Sam mashing through the cards.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react'
import s from './cards.module.css'

const HOLD_MS = 700

export function HoldDeal({ disabled, onDeal }: { disabled: boolean; onDeal: () => void }) {
  const [scope, animate] = useAnimate()
  const reduce = useReducedMotion()
  const holding = useRef(false)
  const [hint, setHint] = useState(false)
  const [done, setDone] = useState(false)
  const startedAt = useRef(0)

  useEffect(() => {
    if (!hint) return
    const t = setTimeout(() => setHint(false), 1600)
    return () => clearTimeout(t)
  }, [hint])

  // Reset the fill whenever the card changes state (e.g. moving on to the next card).
  useEffect(() => {
    if (disabled) return
    setDone(false)
    animate('[data-fill]', { scaleX: 0 }, { duration: 0 })
  }, [disabled, animate])

  const start = async () => {
    if (disabled || holding.current) return
    holding.current = true
    startedAt.current = performance.now()
    setHint(false)
    try {
      await animate('[data-fill]', { scaleX: 1 }, { duration: HOLD_MS / 1000, ease: 'linear' })
    } catch { return }
    if (!holding.current) return
    holding.current = false
    setDone(true)
    // A small pop as it locks in, like a stamp landing.
    if (!reduce) animate(scope.current, { scale: [1, 1.04, 1] }, { duration: 0.3, ease: 'easeOut' })
    onDeal()
  }
  const stop = () => {
    if (!holding.current) return
    holding.current = false
    // A quick tap: tell Sam how this button works.
    if (performance.now() - startedAt.current < 250) setHint(true)
    animate('[data-fill]', { scaleX: 0 }, { duration: reduce ? 0 : 0.2, ease: 'easeOut' })
  }

  return (
    <motion.button ref={scope} type="button" className={`${s.hold} ${done ? s.holdDone : ''}`} disabled={disabled}
      aria-label="Deal" aria-description="Press and hold to agree"
      whileTap={disabled || reduce ? undefined : { scale: 0.97 }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start() }}
      onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start() } }}
      onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') stop() }}
      onContextMenu={(e) => e.preventDefault()}>
      <span data-fill className={s.holdFill} aria-hidden="true" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={done ? 'done' : hint ? 'hint' : 'deal'} className={s.holdLabel}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0 : 0.15 }}>
          {done && (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M15.1875 5.06274L7.3125 12.9374L3.375 9.00024" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            </svg>
          )}
          {done ? 'Deal' : hint ? 'Hold to deal' : 'Deal'}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
