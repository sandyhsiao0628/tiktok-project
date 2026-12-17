// P13, summary before sending (Figma "Review-pact").
import { usePact } from '../../state/PactContext'
import { MESSAGES_SUMMARY, POSTS_SUMMARY_PARENT, feedSummary, formatMinutes } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import { motion } from 'motion/react'
import { StampSlam, useImpactShake } from '../../ui/StampSlam'
import ui from '../../ui/ui.module.css'
import s from './stamp.module.css'
import { LockIcon } from '../../ui/LockIcon'

export function P13Summary() {
  const { state, dispatch } = usePact()
  const { rules, parent } = state.pact
  const play = state.stampDrop === 'parent'
  const shake = useImpactShake(play)
  const rows = [
    ['Daily screen time', `${formatMinutes(rules.screenTime)}/day`],
    ['Direct messages', MESSAGES_SUMMARY[rules.messages]],
    ['Post visibility', POSTS_SUMMARY_PARENT[rules.posts]],
    ['Content filters', feedSummary(rules.feed)],
  ]

  return (
    <div className={s.screen}>
      <PhoneHeader variant="pact" onBack={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p12' })} />
      <motion.div className={s.summaryBody} {...shake}>
        <div className={s.head}>
          <h3 className={s.title}>Your Family Pact</h3>
          <p className={s.sub}>Review your Pact before sharing it with Sam.</p>
          {/* FR-25: Mom's phone labels the stamps "Mom" and "Sam". */}
          <div className={s.signers}>
            <div className={s.signer}>
              {parent.stampId !== null && (
                <StampSlam id={parent.stampId} play={play} onDone={() => dispatch({ type: 'stampDropDone' })} />
              )}
              <span className={s.signerName}>{parent.name.trim() || 'Mom'}</span>
            </div>
            <div className={s.signer}>
              <span className={s.emptyStamp} aria-label="Sam hasn’t stamped yet" role="img" />
              <span className={`${s.signerName} ${s.signerPending}`}>Sam</span>
            </div>
          </div>
        </div>
        <dl className={s.summary}>
          {rows.map(([k, v]) => (
            <div key={k} className={s.summaryRow}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <p className={s.private}><LockIcon />Only you and Sam can see your Pact.</p>
      </motion.div>
      <div className={`${ui.footer} ${s.footer}`}>
        <MainButton onClick={() => dispatch({ type: 'sendPact' })}>Send to Sam</MainButton>
      </div>
    </div>
  )
}
