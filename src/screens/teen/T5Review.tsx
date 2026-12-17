// T5, Sam's summary (Figma "Review-pact" 165:38620 and "Stamp-added" 132:25793).
// "Agree & stamp" drops Sam's stamp next to Mom's and seals the pact.
import { motion } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { MESSAGES_SUMMARY, POSTS_SUMMARY_TEEN, feedSummary, formatMinutes } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import { StampImage } from '../../ui/Stamp'
import { StampSlam, useImpactShake } from '../../ui/StampSlam'
import ui from '../../ui/ui.module.css'
import s from '../parent/stamp.module.css'
import { LockIcon } from '../../ui/LockIcon'

export function T5Review() {
  const { state, dispatch } = usePact()
  const { rules, parent, teen, status } = state.pact
  const play = state.stampDrop === 'teen'
  const shake = useImpactShake(play)
  const mom = parent.name.trim() || 'Mom'
  const rows = [
    ['Daily screen time', `${formatMinutes(rules.screenTime)}/day`],
    ['Direct messages', MESSAGES_SUMMARY[rules.messages]],
    ['Post visibility', POSTS_SUMMARY_TEEN[rules.posts]],
    ['Content filters', feedSummary(rules.feed)],
  ]

  return (
    <div className={s.screen}>
      <PhoneHeader variant="pactTeen"
        onBack={() => status !== 'sealed' && dispatch({ type: 'navigate', phone: 'teen', screen: 't4' })} />
      <motion.div className={s.summaryBody} {...shake}>
        <div className={s.head}>
          <h3 className={s.title}>Your Family Pact</h3>
          <p className={s.sub}>{mom} has signed. Review your Pact and add your stamp if you agree.</p>
          <div className={s.signers}>
            <div className={s.signer}>
              {parent.stampId !== null && <StampImage id={parent.stampId} />}
              <span className={s.signerName}>{mom}</span>
            </div>
            <div className={s.signer}>
              {teen.stamped && teen.stampId !== null
                ? <StampSlam id={teen.stampId} play={play} onDone={() => {
                    dispatch({ type: 'stampDropDone' })
                    // Let the stamp sit for a beat, then celebrate.
                    setTimeout(() => dispatch({ type: 'navigate', phone: 'teen', screen: 't6' }), 900)
                  }} />
                : <span className={s.emptyStamp} aria-label="You haven’t stamped yet" role="img" />}
              <span className={`${s.signerName} ${s.signerPending}`}>{teen.stamped ? '(You)' : teen.name.trim() || 'Sam'}</span>
            </div>
          </div>
        </div>
        <dl className={s.summary}>
          {rows.map(([k, v]) => (
            <div key={k} className={s.summaryRow}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <p className={s.private}><LockIcon />Only you and {mom} can see this.</p>
      </motion.div>
      <div className={`${ui.footer} ${s.footer}`}>
        <MainButton disabled={status === 'sealed'}
          onClick={() => { dispatch({ type: 'stampPact' }); dispatch({ type: 'stamp', who: 'teen' }) }}>Agree &amp; stamp</MainButton>
      </div>
    </div>
  )
}
