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
  messages: { title: 'Direct messages', subtitle: 'Who can message Sam?' }, // 6.6: plural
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
    <Sheet title={title} subtitle={subtitle} onClose={close}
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
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M7 12.5C7 10.6 4.5 9.6 4.5 6.5C4.5 5.30653 4.97411 4.16193 5.81802 3.31802C6.66193 2.47411 7.80653 2 9 2C10.1935 2 11.3381 2.47411 12.182 3.31802C13.0259 4.16193 13.5 5.30653 13.5 6.5C13.5 9.6 11 10.6 11 12.5V14.5C11 15.33 10.33 16 9.5 16H8.5C7.67 16 7 15.33 7 14.5V12.5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#737373" />
          <path d="M7 12.5H11" strokeWidth="1.5" strokeLinecap="round" stroke="#737373" />
        </svg>
        {/* 6.6: suggestion is 1h, not Figma's 45 min */}
        <span>Suggested for 16-year-olds: {formatMinutes(SUGGESTED.screenTime)}</span>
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
