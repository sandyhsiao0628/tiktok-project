// P6 and P11: the four rules, each showing its chosen value once saved, plus the rule sheets (P7 to P10).
import { AnimatePresence } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { RULE_KEYS, type RuleKey, type Rules } from '../../state/pact'
import { formatMinutes } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton, Checkbox } from '../../ui/Buttons'
import { RuleSheet } from './RuleSheets'
import { Scrim } from '../../ui/Sheet'
import ui from '../../ui/ui.module.css'
import s from './pact.module.css'

const ROWS: Record<RuleKey, { title: string; helper: string }> = {
  screenTime: { title: 'Daily screen time', helper: 'Choose Sam’s daily limit.' },
  messages: { title: 'Direct messages', helper: 'Choose who can message Sam.' },
  posts: { title: 'Post visibility', helper: 'Choose who can see Sam’s posts.' },
  feed: { title: 'Content filters', helper: 'Manage the content Sam can see.' },
}

/**
 * Short value shown before the chevron once a rule is set, the way TikTok's Settings rows show
 * "Friends" or "On" in grey (Sandy chose this over an "Added" tag, Dec 17).
 */
function rowValue(k: RuleKey, rules: Rules): string {
  if (k === 'screenTime') return formatMinutes(rules.screenTime)
  if (k === 'messages') return { noOne: 'No one', friends: 'Friends', everyone: 'Everyone' }[rules.messages]
  if (k === 'posts') return { onlyTeen: 'Only Sam', friends: 'Friends', approvedFollowers: 'Approved', everyone: 'Everyone' }[rules.posts]
  const f = rules.feed
  if (f.restricted) return 'Restricted'
  const n = f.filterWordsOn ? f.words.length : 0
  return n ? `${n} word${n > 1 ? 's' : ''}` : 'Off'
}

export function P6Overview() {
  const { state, dispatch } = usePact()
  const { pact, parentSheet } = state
  const allAdded = RULE_KEYS.every((k) => pact.added[k])

  return (
    <div className={s.overview}>
      <PhoneHeader variant="pact" onBack={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p5' })} />
      <div className={s.overviewBody} aria-hidden={parentSheet ? true : undefined}>
        {/* Sandy: the title stays "Build your Pact" throughout, including behind an open sheet. */}
        <h3 className={s.overviewTitle}>Build your Pact</h3>
        <p className={s.overviewSub}>Set boundaries, agree together. Age-based safety protections always stay on.</p>
        <div className={`${ui.group} ${s.rules}`}>
          {RULE_KEYS.map((k) => (
            <button key={k} type="button" className={s.ruleRow} onClick={() => dispatch({ type: 'openSheet', key: k })}>
              <span className={ui.rowText}>
                <span className={ui.rowTitle}>{ROWS[k].title}</span>
                <span className={s.rowHelper}>{ROWS[k].helper}</span>
              </span>
              {pact.added[k] && <span className={s.added}>{rowValue(k, pact.rules)}</span>}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M6.75 3.75L12 9L6.75 14.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#858585" />
              </svg>
            </button>
          ))}
        </div>
        <div className={s.checkWrap}>
          <Checkbox on={pact.useRecommended} label="Use recommended settings"
            onChange={(on) => dispatch({ type: 'useSuggestions', on })} />
        </div>
      </div>
      <div className={ui.footer}>
        {/* FR-6: disabled until all four rules are added. */}
        <MainButton disabled={!allAdded} onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p12' })}>
          Continue
        </MainButton>
      </div>
      <AnimatePresence>
        {parentSheet && <Scrim key="scrim" onClose={() => dispatch({ type: 'openSheet', key: null })} />}
      </AnimatePresence>
      {/* wait: the saved sheet slides down before the next rule's sheet slides up (FR-7) */}
      <AnimatePresence mode="wait">{parentSheet && <RuleSheet key={parentSheet} ruleKey={parentSheet} />}</AnimatePresence>
    </div>
  )
}
