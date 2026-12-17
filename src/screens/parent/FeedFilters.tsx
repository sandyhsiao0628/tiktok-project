// P10 content filters (Figma "Content filters" and its filter-word states). Behaviour from FR-14 and FR-15.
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
    // FR-15: ignore blanks and duplicates (spelling isn't case-sensitive).
    if (w && !value.words.some((x) => x.toLowerCase() === w.toLowerCase())) set({ words: [...value.words, w] })
    setWord('')
  }

  return (
    <div className={ui.group}>
      <div className={s.toggleRow}>
        <RowText title="Restricted mode" suggested helper="Limit exposure to mature content." />
        <Toggle on={value.restricted} label="Restricted mode" onChange={(restricted) => set({ restricted })} />
      </div>
      <div className={ui.divider} aria-hidden="true" />
      <div className={s.wordsBlock}>
        <div className={s.toggleLine}>
          <RowText title="Filter words" helper="Enter a single word or hashtag to filter from selected feeds. Spelling isn’t case-sensitive." />
          <Toggle on={value.filterWordsOn} label="Filter words" onChange={(filterWordsOn) => set({ filterWordsOn })} />
        </div>
        {value.filterWordsOn && (
          <>
            <form className={s.wordField} onSubmit={(e) => { e.preventDefault(); add() }}>
              <input className={s.wordInput} value={word} onChange={(e) => setWord(e.target.value)}
                placeholder="Enter a word or hashtag" aria-label="Filter word" />
              <button type="submit" className={s.wordAdd} aria-label="Add word">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M2.8125 9H15.1875" strokeWidth="1.5" strokeLinecap="round" stroke="#161616" />
                  <path d="M9 2.8125V15.1875" strokeWidth="1.5" strokeLinecap="round" stroke="#161616" />
                </svg>
              </button>
            </form>
            {value.words.length > 0 && (
              <ul className={s.chips}>
                {value.words.map((w) => (
                  <li key={w} className={s.chip}>
                    {w}
                    <button type="button" aria-label={`Remove ${w}`} className={s.chipX}
                      onClick={() => set({ words: value.words.filter((x) => x !== w) })}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M12.5 3.5L3.5 12.5M12.5 12.5L3.5 3.5" strokeWidth="1.5" strokeLinecap="round" stroke="#161616" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
      <div className={s.toggleRow}>
        <RowText title="Sam chooses their own topics" helper="Sam picks what they’re into." />
        <Toggle on={value.teenPicksTopics} label="Sam chooses their own topics" onChange={(teenPicksTopics) => set({ teenPicksTopics })} />
      </div>
    </div>
  )
}

function RowText({ title, helper, suggested }: { title: string; helper: string; suggested?: boolean }) {
  return (
    <span className={s.feedText}>
      <span className={ui.rowTitleLine}>
        <span className={ui.rowTitle}>{title}</span>
        {suggested && <span className={s.suggestedLight}>Suggested</span>}
      </span>
      <span className={ui.rowHelper}>{helper}</span>
    </span>
  )
}
