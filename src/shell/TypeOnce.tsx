import { useEffect, useState } from 'react'
import styles from './DemoShell.module.css'

const STEP_MS = 85
const DELAY_MS = 350

/**
 * Types its text letter by letter once, when the page first loads (Sandy, Dec 17).
 * It never loops, and Restart demo doesn't replay it because the shell stays mounted.
 * Hidden letters keep their space, so the headline doesn't reflow while typing.
 */
export function TypeOnce({ text, className }: { text: string; className?: string }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [shown, setShown] = useState(reduced ? text.length : 0)

  useEffect(() => {
    if (shown >= text.length) return
    const t = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? DELAY_MS : STEP_MS)
    return () => window.clearTimeout(t)
  }, [shown, text.length])

  const typing = shown < text.length
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true">
          {/* The caret sits right before the next letter to type. */}
          {typing && i === shown && <span className={styles.caret} />}
          <span className={i < shown ? undefined : styles.typeHidden}>{ch}</span>
        </span>
      ))}
    </span>
  )
}
