// P4, Sam's dashboard on Mom's phone (Figma "Teen-dashboard"). Also P14 (waiting) and the sealed state.
import { usePact } from '../../state/PactContext'
import { Hotspot } from '../../ui/Hotspot'
import top from '../../assets/figma/p4-top.png'
import screenTime from '../../assets/figma/p4-mid1.png'
import interests from '../../assets/figma/p4-mid2.png'
import posts from '../../assets/figma/p4-mid3.png'
import samLarge from '../../assets/figma/avatar-sam-large.png'
import s from './screens.module.css'

export function P4Dashboard() {
  const { state, dispatch } = usePact()
  const { status } = state.pact

  return (
    <div className={s.scroll}>
      <div className={s.dash}>
        <img className={s.band} src={top} width={402} height={281} decoding="sync" alt="" />
        <img className={s.dashAvatar} src={samLarge} alt="Sam" />
        <div className={s.dashNameCover} aria-hidden="true" />
        <div className={s.dashName}>Sam</div>
        <Hotspot label="Back" x={4} y={54} w={40} h={40}
          onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p3' })} />

        <div className={s.pactWrap}>
          <div className={s.pactCard}>
            <div className={s.pactHead}>
              <h3 className={s.pactTitle}>Family Pact</h3>
              {status === 'draft' && <span className={s.pactNew}>New</span>}
              {/* Pending is a passive state, so it sits in the status slot in grey rather than as a dead button (Sandy, Dec 17). */}
              {status === 'sent' && (
                <span className={s.pactWaiting} role="status">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.75V8l2.25 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Waiting for Sam
                </span>
              )}
            </div>
            <p className={s.pactDesc}>
              {status === 'sent' ? 'Your Pact has been sent. Waiting for review.' : 'Build healthier habits by setting boundaries together.'}
            </p>
            {status === 'draft' && (
              <button type="button" className={s.pactButton}
                onClick={() => dispatch({ type: 'startPact' })}>
                Create a Pact with Sam
              </button>
            )}
            {/* GUESS: sealed card has no Figma yet; stamps get added with the stamp screens. */}
            {status === 'sealed' && (
              <div className={`${s.pactStatus} ${s.pactSealed}`} role="status">Pact sealed</div>
            )}
          </div>
        </div>

        <img className={s.band} src={screenTime} width={402} height={528} decoding="sync" alt="" />
        <img className={s.band} src={interests} width={402} height={285} decoding="sync" alt="" />
        <img className={s.band} src={posts} width={402} height={320} decoding="sync" alt="" />
      </div>
    </div>
  )
}
