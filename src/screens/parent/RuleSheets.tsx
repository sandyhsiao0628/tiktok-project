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
        {/* Solid, rounded glyph in the style of TikTok's TUX icon set. */}
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#737373" fillRule="evenodd" d="M12 2.5a7 7 0 0 0-4.6 12.28c.6.52.97 1.2.97 1.92v.3c0 .55.45 1 1 1h5.26c.55 0 1-.45 1-1v-.3c0-.72.37-1.4.97-1.92A7 7 0 0 0 12 2.5Zm-.1 3.4a.95.95 0 0 1 .1 1.9 1.9 1.9 0 0 0-1.9 1.9.95.95 0 1 1-1.9 0 3.8 3.8 0 0 1 3.7-3.8Z" />
          <rect x="9.25" y="19.4" width="5.5" height="2.1" rx="1.05" fill="#737373" />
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
