// P4, Sam's dashboard on Mom's phone (Figma "Teen-dashboard"). Also P14 (waiting) and the sealed state.
import { AnimatePresence, motion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { RULE_KEYS, type RuleKey, type Rules } from '../../state/pact'
import { RULE_NAMES, ruleValueText } from '../../state/copy'
import { Hotspot } from '../../ui/Hotspot'
import top from '../../assets/figma/p4-top.png'
import screenTime from '../../assets/figma/p4-mid1.png'
import interests from '../../assets/figma/p4-mid2.png'
import posts from '../../assets/figma/p4-mid3.png'
import samLarge from '../../assets/figma/avatar-sam-large.png'
import s from './screens.module.css'

export function P4Dashboard() {
  const { state, dispatch } = usePact()
  const { status, suggestions, rules } = state.pact
  const pending = RULE_KEYS.filter((k) => k in suggestions)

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
            {/* Sam's suggestions (Sandy, Dec 17): Mom accepts or keeps her rule. */}
            <AnimatePresence initial={false}>
              {pending.map((k) => (
                <motion.div key={k} className={s.suggestion} layout
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, marginTop: -12 }}
                  transition={{ duration: 0.25 }}>
                  <p className={s.suggestionHead}><span className={s.suggestionDot} aria-hidden="true" />Sam suggested a change</p>
                  <p className={s.suggestionRule}>{RULE_NAMES[k]}</p>
                  <p className={s.suggestionValues}>
                    <span className={s.was}>{valueText(k, rules[k])}</span>
                    <span aria-label="to"> → </span>
                    <strong>{valueText(k, suggestions[k]!)}</strong>
                  </p>
                  <div className={s.suggestionActions}>
                    <button type="button" className={s.keep} onClick={() => dispatch({ type: 'answerSuggestion', key: k, accept: false })}>Keep mine</button>
                    <button type="button" className={s.accept} onClick={() => dispatch({ type: 'answerSuggestion', key: k, accept: true })}>Accept</button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {/* P14 / A5: looks like a disabled button but is a status, so it can't be tapped (FR-27). */}
            {status === 'sent' && !pending.length && <div className={s.pactWaiting} role="status">Waiting for Sam</div>}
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

const valueText = <K extends RuleKey>(k: K, v: Rules[K]) => ruleValueText(k, v)
