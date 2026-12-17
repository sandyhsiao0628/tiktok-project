// P10 content filters. GUESS: built from PRD FR-14 and FR-15 until the Figma export arrives.
import { useState } from 'react'
import type { FeedRule } from '../../state/pact'
import { Toggle } from '../../ui/Buttons'
import ui from '../../ui/ui.module.css'
import s from './pact.module.css'

export function FeedFilters({ value, onChange }: { value: FeedRule; onChange: (v: FeedRule) => void }) {
  const [word, setWord] = useState('')
  const set = (patch: Partial<FeedRule>) => onChange({ ...value, ...patch })

  const add = () => {
    const w = word.trim()
    // FR-15: ignore blanks and duplicates.
    if (w && !value.words.some((x) => x.toLowerCase() === w.toLowerCase())) set({ words: [...value.words, w] })
    setWord('')
  }

  return (
    <div className={ui.group}>
      <Row title="Restricted mode" helper="Limits content that may not be right for teens"
        on={value.restricted} onChange={(restricted) => set({ restricted })} />
      <div className={ui.divider} aria-hidden="true" />
      <Row title="Filter words" helper="Hide videos with words or hashtags you choose"
        on={value.filterWordsOn} onChange={(filterWordsOn) => set({ filterWordsOn })} />
      {value.filterWordsOn && (
        <div className={s.words}>
          <form className={s.wordForm} onSubmit={(e) => { e.preventDefault(); add() }}>
            <input className={s.wordInput} value={word} onChange={(e) => setWord(e.target.value)}
              placeholder="Add a word or #hashtag" aria-label="Filter word" />
            <button type="submit" className={s.wordAdd} aria-label="Add word">+</button>
          </form>
          {value.words.length > 0 && (
            <ul className={s.chips}>
              {value.words.map((w) => (
                <li key={w} className={s.chip}>
                  {w}
                  <button type="button" aria-label={`Remove ${w}`} className={s.chipX}
                    onClick={() => set({ words: value.words.filter((x) => x !== w) })}>×</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className={ui.divider} aria-hidden="true" />
      <Row title="Sam chooses their own topics" helper="Sam can still explore the topics they enjoy"
        on={value.teenPicksTopics} onChange={(teenPicksTopics) => set({ teenPicksTopics })} />
    </div>
  )
}

function Row({ title, helper, on, onChange }: { title: string; helper: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <div className={s.toggleRow}>
      <span className={ui.rowText}>
        <span className={ui.rowTitle}>{title}</span>
        <span className={ui.rowHelper}>{helper}</span>
      </span>
      <Toggle on={on} label={title} onChange={onChange} />
    </div>
  )
}
