// Sam's iPhone lock screen. Figma has no design for it: drawn to look like iOS 18.
// After Mom sends the pact, a TikTok notification slides in (Sandy's copy).
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import s from './lock.module.css'

function StatusIcons() {
  return (
    <div className={s.statusIcons} aria-hidden>
      <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#fff"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#fff"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#fff"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#fff"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .9 10.2 10.2 0 0 0 .8 3.8L2 5c1.6-1.5 3.7-2.4 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A7 7 0 0 0 8 4.3a7 7 0 0 0-4.8 1.9l1.2 1.2C5.4 6.5 6.6 6 8 6Zm0 3.3c.5 0 1 .2 1.3.5L8 11.2 6.7 9.8c.3-.3.8-.5 1.3-.5Z" fill="#fff"/></svg>
      <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" stroke="#fff" strokeOpacity=".4" fill="none"/><rect x="2" y="2" width="19" height="9" rx="2.5" fill="#fff"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="#fff" fillOpacity=".4"/></svg>
    </div>
  )
}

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
      <div className={s.status}><span /><StatusIcons /></div>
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
