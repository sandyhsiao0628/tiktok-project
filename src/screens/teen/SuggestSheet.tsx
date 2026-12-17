// Sam's "Suggest a change" sheet (Sandy, Dec 17). Sam proposes one new value for a rule;
// Mom accepts it or keeps hers. Each Pact allows SUGGESTION_LIMIT suggestions in total.
import { useState } from 'react'
import { usePact } from '../../state/PactContext'
import { SUGGESTION_LIMIT, type FeedRule, type RuleKey, type Rules } from '../../state/pact'
import { TEEN_MESSAGE_OPTIONS, TEEN_POST_OPTIONS, formatMinutes } from '../../state/copy'
import { RadioList, Sheet } from '../../ui/Sheet'
import { SheetButton, Toggle } from '../../ui/Buttons'
import { DurationSlider } from '../../ui/DurationSlider'
import ui from '../../ui/ui.module.css'
import ps from '../parent/pact.module.css'
import s from './cards.module.css'

// Sheet titles ask Sam the rule as a question (Sandy, Dec 17).
const SUGGEST_TITLES: Record<RuleKey, string> = {
  screenTime: 'How much screen time a day?',
  messages: 'Who can message you?',
  posts: 'Who can see your posts?',
  feed: 'What shows up in your feed?',
}

export function SuggestSheet({ ruleKey, onClose, onSent }: { ruleKey: RuleKey; onClose: () => void; onSent: () => void }) {
  const { state, dispatch } = usePact()
  const { pact } = state
  const mom = pact.parent.name.trim() || 'Mom'
  const current = pact.rules[ruleKey]
  const [draft, setDraft] = useState<Rules[RuleKey]>(() => structuredClone(current))
  const changed = JSON.stringify(draft) !== JSON.stringify(current)
  const left = SUGGESTION_LIMIT - pact.suggestionsUsed

  const send = () => {
    dispatch({ type: 'suggestChange', key: ruleKey, value: draft })
    onSent()
  }

  return (
    <Sheet title={SUGGEST_TITLES[ruleKey]}
      subtitle={`${mom} will review your suggestion. ${left}/${SUGGESTION_LIMIT} suggestions left.`}
      onClose={onClose}
      footer={<SheetButton disabled={!changed} onClick={send}>Send suggestion</SheetButton>}>
      {ruleKey === 'screenTime' && (
        <div className={ps.screenTime}>
          <div className={ps.duration} aria-live="polite">{formatMinutes(draft as number)} / day</div>
          <DurationSlider value={draft as number} onChange={setDraft} />
          <p className={s.was}>{mom} set {formatMinutes(current as number)}</p>
        </div>
      )}
      {ruleKey === 'messages' && (
        <RadioList name="Who can message you" options={TEEN_MESSAGE_OPTIONS} value={draft as Rules['messages']}
          suggested={current as Rules['messages']} suggestedLabel={`${mom}’s pick`} onChange={setDraft} />
      )}
      {ruleKey === 'posts' && (
        <RadioList name="Who can see your posts" options={TEEN_POST_OPTIONS} value={draft as Rules['posts']}
          suggested={current as Rules['posts']} suggestedLabel={`${mom}’s pick`} onChange={setDraft} />
      )}
      {ruleKey === 'feed' && <TeenFeed value={draft as FeedRule} onChange={setDraft} />}
    </Sheet>
  )
}

function TeenFeed({ value, onChange }: { value: FeedRule; onChange: (v: FeedRule) => void }) {
  const set = (patch: Partial<FeedRule>) => onChange({ ...value, ...patch })
  return (
    <div className={ui.group}>
      <div className={ps.toggleRow}>
        <Row title="Restricted mode" helper="Limits mature content in your feed." />
        <Toggle on={value.restricted} label="Restricted mode" onChange={(restricted) => set({ restricted })} />
      </div>
      <div className={ui.divider} aria-hidden="true" />
      <div className={ps.toggleRow}>
        <Row title="Let me choose my topics" helper="Pick what shows up in your For You feed." />
        <Toggle on={value.teenPicksTopics} label="Let me choose my topics" onChange={(teenPicksTopics) => set({ teenPicksTopics })} />
      </div>
    </div>
  )
}

function Row({ title, helper }: { title: string; helper: string }) {
  return (
    <span className={ui.rowText}>
      <span className={ui.rowTitle}>{title}</span>
      <span className={ui.rowHelper}>{helper}</span>
    </span>
  )
}
