// Press-and-hold Deal (Sandy, Dec 17). Holding fills the button; letting go early springs it back.
// Makes agreeing deliberate, echoes the stamp, and stops Sam mashing through the cards.
//   Timing: a short dead zone so taps and swipes never flicker, then an ease-in fill that feels like
//   pressure building. Release is quick and forgiving.
//   Commit: a stamp-like squash, then the parent flies a "Deal ✓" pill up to the card (onCommit).
//   Teaching: "Hold to Deal" and one idle peek of the fill until Sam's first Deal; a quick tap nudges.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react'
import s from './cards.module.css'

const DEAD_ZONE_MS = 120
const HOLD_MS = 650

export function HoldDeal({ disabled, teach, onCommit }: {
  disabled: boolean
  teach: boolean
  onCommit: (button: HTMLButtonElement) => void
}) {
  const [scope, animate] = useAnimate<HTMLButtonElement>()
  const reduce = useReducedMotion()
  const holding = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const filling = useRef(false)
  const peeked = useRef(false)
  const [hint, setHint] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!hint) return
    const t = setTimeout(() => setHint(false), 1600)
    return () => clearTimeout(t)
  }, [hint])

  // Fresh button for each open card.
  useEffect(() => {
    if (disabled) return
    setDone(false)
    animate('[data-fill]', { scaleX: 0 }, { duration: 0 })
  }, [disabled, animate])

  // Until Sam's first Deal, the fill peeks in and out once so the hold reads as a hold.
  useEffect(() => {
    if (!teach || disabled || reduce || peeked.current) return
    const t = setTimeout(() => {
      if (holding.current) return
      peeked.current = true
      animate('[data-fill]', { scaleX: [0, 0.24, 0] }, { duration: 1.1, ease: 'easeInOut' })
    }, 900)
    return () => clearTimeout(t)
  }, [teach, disabled, reduce, animate])

  const fill = async () => {
    filling.current = true
    try {
      await animate('[data-fill]', { scaleX: 1 }, { duration: HOLD_MS / 1000, ease: [0.45, 0, 0.8, 0.4] })
    } catch { return }
    if (!holding.current) return
    holding.current = false
    filling.current = false
    setDone(true)
    // Stamp landing: squash, then settle.
    if (!reduce) await animate(scope.current, { scaleX: [1, 1.03, 1], scaleY: [1, 0.92, 1] }, { duration: 0.22, ease: 'easeOut' })
    onCommit(scope.current)
  }

  const start = () => {
    if (disabled || holding.current) return
    holding.current = true
    setHint(false)
    timer.current = setTimeout(() => { timer.current = null; fill() }, DEAD_ZONE_MS)
  }
  const stop = () => {
    if (!holding.current) return
    holding.current = false
    if (timer.current) {
      // Released inside the dead zone: a tap. Nudge and say how it works.
      clearTimeout(timer.current); timer.current = null
      setHint(true)
      if (!reduce) animate(scope.current, { x: [0, -6, 6, -4, 4, 0] }, { duration: 0.35 })
      return
    }
    filling.current = false
    animate('[data-fill]', { scaleX: 0 }, { duration: reduce ? 0 : 0.18, ease: 'easeOut' })
  }

  const label = done ? 'Deal' : hint || teach ? 'Hold to Deal' : 'Deal'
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
        <motion.span key={done ? 'done' : label} className={s.holdLabel}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0 : 0.15 }}>
          {done && <Check />}
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export function Check({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M15.1875 5.06274L7.3125 12.9374L3.375 9.00024" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
    </svg>
  )
}
