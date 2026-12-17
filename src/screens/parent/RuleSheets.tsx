// P7 to P10: one sheet per rule. Each sheet edits a local draft; only "Save & continue" writes to the pact (FR-16).
import { useState } from 'react'
import { usePact } from '../../state/PactContext'
import { RULE_KEYS, SUGGESTED, type FeedRule, type RuleKey, type Rules } from '../../state/pact'
import { MESSAGE_OPTIONS, POST_OPTIONS, formatMinutes } from '../../state/copy'
import { Sheet, RadioList } from '../../ui/Sheet'
import { SheetButton } from '../../ui/Buttons'
import { DurationSlider } from '../../ui/DurationSlider'
import { FeedFilters } from './FeedFilters'
import ui from '../../ui/ui.module.css'
import s from './pact.module.css'

const SHEET_COPY: Record<RuleKey, { title: string; subtitle: string }> = {
  screenTime: { title: 'Daily screen time', subtitle: 'How much time feels right for Sam?' },
  messages: { title: 'Direct message', subtitle: 'Who can message Sam?' },
  posts: { title: 'Post visibility', subtitle: 'Who can see Sam’s posts?' },
  feed: { title: 'Content filters', subtitle: 'What content feels right for Sam?' },
}

export function RuleSheet({ ruleKey }: { ruleKey: RuleKey }) {
  const { state, dispatch } = usePact()
  const { pact } = state
  const [draft, setDraft] = useState<Rules[RuleKey]>(() => structuredClone(pact.rules[ruleKey]))
  // FR-7 / FR-8: decided when the sheet opens.
  const [firstSetup] = useState(() => !pact.added[ruleKey])

  const close = () => dispatch({ type: 'openSheet', key: null })
  const save = () => {
    dispatch({ type: 'saveRule', key: ruleKey, value: draft })
    const next = firstSetup ? RULE_KEYS.find((k) => k !== ruleKey && !pact.added[k]) : undefined
    dispatch({ type: 'openSheet', key: next ?? null })
  }

  const { title, subtitle } = SHEET_COPY[ruleKey]
  return (
    <Sheet title={title} subtitle={subtitle} onClose={close} roomySubtitle={ruleKey === 'screenTime'}
      footer={<SheetButton onClick={save}>Save &amp; continue</SheetButton>}>
      {ruleKey === 'screenTime' && <ScreenTime value={draft as number} onChange={setDraft} />}
      {ruleKey === 'messages' && (
        <>
          <RadioList name="Who can message Sam" options={MESSAGE_OPTIONS} value={draft as Rules['messages']}
            suggested={SUGGESTED.messages} onChange={setDraft} />
          <Note />
        </>
      )}
      {ruleKey === 'posts' && (
        <>
          <RadioList name="Who can see Sam’s posts" options={POST_OPTIONS} value={draft as Rules['posts']}
            suggested={SUGGESTED.posts} onChange={setDraft} />
          <Note />
        </>
      )}
      {ruleKey === 'feed' && (
        <>
          <FeedFilters value={draft as FeedRule} onChange={setDraft} />
          <Note />
        </>
      )}
    </Sheet>
  )
}

function ScreenTime({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className={s.screenTime}>
      <div className={s.duration} aria-live="polite">{formatMinutes(value)} / day</div>
      <DurationSlider value={value} onChange={onChange} />
      <div className={s.suggestion}>
        {/* Outline bulb with round caps, matching the other small inline icons (lock, clock) in this prototype. */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ color: '#737373', flex: 'none' }}>
          <path d="M5.75 11.25c0-.9-.42-1.55-1-2.2A4.5 4.5 0 1 1 11.25 9.05c-.58.65-1 1.3-1 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 13.75h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5.9 11.25h4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>Suggested for 16-year-olds: <strong>{formatMinutes(SUGGESTED.screenTime)}</strong></span>
      </div>
    </div>
  )
}

function Note() {
  return (
    <div className={ui.note}>
      Options vary by age. Safety protections always stay on. <span className={ui.noteLink}>Learn more</span>
    </div>
  )
}
