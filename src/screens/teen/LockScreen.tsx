// Sam's iPhone lock screen. Figma has no design for it: drawn to look like iOS 18.
// After Mom sends the pact, a TikTok notification slides in (Sandy's copy).
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import s from './lock.module.css'


/** Simple music-note mark on black, standing in for the app icon. */
function AppIcon() {
  return (
    <svg className={s.appIcon} viewBox="0 0 38 38" aria-hidden>
      <rect width="38" height="38" rx="9" fill="#000"/>
      <g transform="translate(10 8)">
        <path d="M11.6 0h3.5c.3 2.6 2 4.6 4.6 4.9v3.6a8.6 8.6 0 0 1-4.6-1.5v7.6a6.9 6.9 0 1 1-6-6.8v3.7a3.3 3.3 0 1 0 2.5 3.1V0Z" fill="#25F4EE" transform="translate(-1 -0.8)"/>
        <path d="M11.6 0h3.5c.3 2.6 2 4.6 4.6 4.9v3.6a8.6 8.6 0 0 1-4.6-1.5v7.6a6.9 6.9 0 1 1-6-6.8v3.7a3.3 3.3 0 1 0 2.5 3.1V0Z" fill="#FE2C55" transform="translate(1 0.8)"/>
        <path d="M11.6 0h3.5c.3 2.6 2 4.6 4.6 4.9v3.6a8.6 8.6 0 0 1-4.6-1.5v7.6a6.9 6.9 0 1 1-6-6.8v3.7a3.3 3.3 0 1 0 2.5 3.1V0Z" fill="#fff"/>
      </g>
    </svg>
  )
}

export function LockScreen() {
  const { state, dispatch } = usePact()
  const reduce = useReducedMotion()
  const invited = state.pact.status !== 'draft'
  const who = state.pact.parent.name.trim() || 'Mom'

  return (
    <div className={s.lock}>
      {/* Status bar icons come from the shared StatusBar in the phone frame. */}
      <svg className={s.padlock} width="14" height="19" viewBox="0 0 14 19" aria-hidden><path d="M3 8V5a4 4 0 0 1 8 0v3" stroke="#fff" strokeWidth="2" fill="none"/><rect x="0" y="8" width="14" height="11" rx="2.5" fill="#fff"/></svg>
      <div className={s.date}>Thursday, December 17</div>
      <div className={s.clock}>3:38</div>

      <div className={s.stack}>
        <AnimatePresence>
          {invited && (
            <motion.button
              type="button"
              className={s.notif}
              aria-label={`TikTok notification: ${who} invited you to make a Pact.`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={reduce ? { duration: 0.3, delay: 0.6 } : { type: 'spring', stiffness: 320, damping: 26, delay: 0.6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't1' })}
            >
              <AppIcon />
              <span className={s.notifText}>
                <span className={s.notifHead}><span className={s.app}>TikTok</span><span className={s.when}>now</span></span>
                <span className={s.body}>{who} invited you to make a Pact.</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className={s.quick} aria-hidden>
        <span className={s.quickBtn}>
          <svg width="16" height="24" viewBox="0 0 16 24"><path d="M2 1h12v4l-3 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9L2 5V1Z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/><circle cx="8" cy="14" r="1.6" fill="#fff"/></svg>
        </span>
        <span className={s.quickBtn}>
          <svg width="26" height="20" viewBox="0 0 26 20"><path d="M9 1h8l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2-3Z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/><circle cx="13" cy="11" r="4.2" fill="none" stroke="#fff" strokeWidth="1.6"/></svg>
        </span>
      </div>
      <div className={s.homeBar} aria-hidden />
    </div>
  )
}
