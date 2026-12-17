// T2, Sam reviews Mom's four rules as swipeable cards (Figma "Rule-cards", deal state "Frame 90").
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { RULE_KEYS, SUGGESTION_LIMIT, type RuleKey } from '../../state/pact'
import { MESSAGES_CARD, POSTS_CARD, feedCard, screenTimeCard, type CardCopy } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { Scrim } from '../../ui/Sheet'
import { SuggestSheet } from './SuggestSheet'
import { HoldDeal } from './HoldDeal'
import { MainButton } from '../../ui/Buttons'
import { FeedArt, MessagesArt, PostsArt, ScreenTimeArt } from './cards/CardArt'
import ui from '../../ui/ui.module.css'
import s from './cards.module.css'

const STEP = 370 // card width 362 + gap 8
// tagBg = the illustration's background, tagInk = the house mascot's body colour (Sandy, Dec 17).
const META: Record<RuleKey, { tag: string; color: string; tagBg: string; tagInk: string; Art: (p: { play: boolean }) => React.JSX.Element }> = {
  screenTime: { tag: 'Screen time', color: '#008DDB', tagBg: '#DEF4FF', tagInk: '#0A8BDB', Art: ScreenTimeArt },
  messages: { tag: 'Messages', color: '#C98500', tagBg: '#FFEED2', tagInk: '#C98500', Art: MessagesArt },
  posts: { tag: 'Posts', color: '#00A84F', tagBg: '#D7FFEE', tagInk: '#00A84F', Art: PostsArt },
  feed: { tag: 'Your feed', color: '#EB6500', tagBg: '#FFECDB', tagInk: '#EB6500', Art: FeedArt },
}

type CardState = 'open' | 'dealt' | 'pending'

function Card({ k, copy, status, active, left }: { k: RuleKey; copy: CardCopy; status: CardState; active: boolean; left: number }) {
  const dealt = status === 'dealt'
  const { tag, color, tagBg, tagInk, Art } = META[k]
  return (
    <article className={s.card} aria-roledescription="slide" aria-label={tag} aria-hidden={!active}>
      <div className={s.cardTop}>
        <div className={s.tags} data-tags>
          <span className={s.tag} style={{ background: tagBg, color: tagInk }}>{tag}</span>
          {/* Suggestions left, top right (Sandy, Dec 17). The Deal pill takes its place once dealt. */}
          {!dealt && <span className={s.leftCount}>{left}/{SUGGESTION_LIMIT} Changes left</span>}
          <AnimatePresence>
            {dealt && (
              <motion.span className={s.deal} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}>
                {/* TikTok-style confirmed state: brand red, check leading, like "✓ Following" (Sandy, Dec 17). */}
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d="M15.1875 5.06274L7.3125 12.9374L3.375 9.00024" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
                </svg>
                Deal
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className={s.copy} style={k === 'messages' ? { gap: 17 } : undefined}>
          <h3 className={s.headline}>{copy.pre}<span style={{ color }}>{copy.hi}</span>{copy.post}</h3>
          <p className={s.body}>{copy.body}</p>
        </div>
      </div>
      <div className={s.art} data-rule={k}><Art play={active} /></div>
    </article>
  )
}

export function T2Cards() {
  const { state, dispatch } = usePact()
  const reduce = useReducedMotion()
  const { rules, agreed, suggestions, suggestionsUsed } = state.pact
  // Back from the stamp screen: open on the last card, the one Sam saw before leaving (Sandy, Dec 17).
  const [index, setIndex] = useState(() => (RULE_KEYS.every((k) => agreed[k]) ? RULE_KEYS.length - 1 : 0))
  const [suggesting, setSuggesting] = useState(false)
  // "Suggestion sent" toast with Undo (Sandy, Dec 17). Holds the rule it's about.
  const [toast, setToast] = useState<RuleKey | null>(null)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast])
  const undo = () => {
    if (!toast) return
    dispatch({ type: 'undoSuggestion', key: toast })
    setIndex(RULE_KEYS.indexOf(toast))
    setToast(null)
  }
  const statusOf = (k: RuleKey): CardState =>
    k in suggestions ? 'pending' : agreed[k] ? 'dealt' : 'open'
  const handled = (k: RuleKey) => agreed[k] || k in suggestions
  const viewport = useRef<HTMLDivElement>(null)

  const copy: Record<RuleKey, CardCopy> = {
    screenTime: screenTimeCard(rules.screenTime),
    messages: MESSAGES_CARD[rules.messages],
    posts: POSTS_CARD[rules.posts],
    feed: feedCard(rules.feed),
  }
  const go = (i: number) => setIndex(Math.max(0, Math.min(RULE_KEYS.length - 1, i)))

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2
    if (swipe < -60) go(index + 1)
    else if (swipe > 60) go(index - 1)
  }

  // Move on to the next card Sam still has to answer (after this one, then from the start).
  const advance = (done: RuleKey) => {
    const open = (k: RuleKey) => k !== done && !handled(k)
    const next = [...RULE_KEYS.slice(index + 1), ...RULE_KEYS.slice(0, index)].find(open)
    if (next) setTimeout(() => setIndex(RULE_KEYS.indexOf(next)), reduce ? 0 : 650)
  }

  const deal = (key: RuleKey) => {
    dispatch({ type: 'agreeToRule', key })
    advance(key)
  }
  const onCommit = () => deal(RULE_KEYS[index])

  // All four handled (Deal, or a suggestion sent): on to the stamp picker once the pill has shown.
  const allAgreed = RULE_KEYS.every((k) => agreed[k])
  // Came back from the stamp screen with everything answered: stay here, with Continue (Sandy, Dec 17).
  const doneOnArrival = useRef(allAgreed).current
  // Wait for the toast to go, so Sam can still undo the last suggestion.
  useEffect(() => {
    if (!allAgreed || toast || doneOnArrival) return
    const t = setTimeout(() => dispatch({ type: 'navigate', phone: 'teen', screen: 't4' }), reduce ? 0 : 650)
    return () => clearTimeout(t)
  }, [allAgreed, toast, doneOnArrival, dispatch, reduce])

  const current = RULE_KEYS[index]
  const status = statusOf(current)
  const left = SUGGESTION_LIMIT - suggestionsUsed
  const canSuggest = status === 'open' && left > 0

  return (
    <div className={s.screen}>
      <PhoneHeader variant="pactTeen" title="Family Pact"
        onBack={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't1' })} />
      <div ref={viewport} className={s.viewport} aria-roledescription="carousel" aria-label="Pact rules"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(index + 1); if (e.key === 'ArrowLeft') go(index - 1) }} tabIndex={0}>
        <motion.div className={s.track} drag="x" dragElastic={0.18} dragMomentum={false}
          dragConstraints={{ left: -STEP * (RULE_KEYS.length - 1), right: 0 }}
          animate={{ x: -index * STEP }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32 }}
          onDragEnd={onDragEnd}
          onTap={(e) => {
            // Tap the right half of the screen for the next card, the left half for the previous one.
            const box = viewport.current?.getBoundingClientRect()
            if (!box || !('clientX' in e)) return
            go(e.clientX > box.left + box.width / 2 ? index + 1 : index - 1)
          }}>
          {RULE_KEYS.map((k, i) => <Card key={k} k={k} copy={copy[k]} status={statusOf(k)} active={i === index} left={SUGGESTION_LIMIT - suggestionsUsed} />)}
        </motion.div>
      </div>
      <div className={s.dots} role="tablist" aria-label="Choose a rule">
        {RULE_KEYS.map((k, i) => (
          <button key={k} type="button" role="tab" aria-selected={i === index} aria-label={META[k].tag}
            className={s.dotHit} onClick={() => go(i)}>
            <motion.span className={s.dot} animate={{ width: i === index ? 14 : 6, backgroundColor: i === index ? '#161823' : '#999999' }}
              transition={{ duration: reduce ? 0 : 0.25 }} />
          </button>
        ))}
      </div>
      <div className={`${ui.footer} ${s.actions}`}>
        {doneOnArrival && allAgreed ? (
          <MainButton onClick={() => dispatch({ type: 'navigate', phone: 'teen', screen: 't4' })}>Continue</MainButton>
        ) : (
          <HoldDeal disabled={status !== 'open'} teach={!RULE_KEYS.some((k) => agreed[k])} onCommit={onCommit} />
        )}
        {/* Secondary action as a text link under Deal, like TikTok's "Not now" (Sandy, Dec 17). */}
        {status === 'pending' ? (
          // Sent is final: no unsending (Sandy, Dec 17). The quiet grey label shows why the card is locked.
          <button type="button" className={s.link} disabled>Suggestion sent</button>
        ) : (
          <button type="button" className={s.link} disabled={!canSuggest} onClick={() => setSuggesting(true)}
            style={status === 'dealt' ? { visibility: 'hidden' } : undefined}
            aria-label={left > 0 ? `Suggest a change, ${left} left` : 'No suggestions left'}>
            Suggest a change
          </button>
        )}
      </div>
      <AnimatePresence>
        {suggesting && <Scrim key="scrim" onClose={() => setSuggesting(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {suggesting && (
          <SuggestSheet key="suggest" ruleKey={current} onClose={() => setSuggesting(false)}
            onSent={() => { setSuggesting(false); setToast(current); advance(current) }} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div key={toast} className={s.toast} role="status"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            transition={{ duration: reduce ? 0 : 0.2 }}>
            <span>Suggestion sent</span>
            <button type="button" className={s.undo} onClick={undo}>Undo</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

