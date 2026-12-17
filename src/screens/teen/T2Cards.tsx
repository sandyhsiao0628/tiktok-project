// T2, Sam reviews Mom's four rules as swipeable cards (Figma "Rule-cards", deal state "Frame 90").
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react'
import { usePact } from '../../state/PactContext'
import { RULE_KEYS, type RuleKey } from '../../state/pact'
import { MESSAGES_CARD, POSTS_CARD, feedCard, screenTimeCard, type CardCopy } from '../../state/copy'
import { PhoneHeader } from '../../ui/PhoneHeader'
import { MainButton } from '../../ui/Buttons'
import { FeedArt, MessagesArt, PostsArt, ScreenTimeArt } from './cards/CardArt'
import ui from '../../ui/ui.module.css'
import s from './cards.module.css'

const STEP = 370 // card width 362 + gap 8
const META: Record<RuleKey, { tag: string; color: string; Art: (p: { play: boolean }) => React.JSX.Element }> = {
  screenTime: { tag: 'Screen time', color: '#008DDB', Art: ScreenTimeArt },
  messages: { tag: 'Messages', color: '#FFB200', Art: MessagesArt },
  posts: { tag: 'Posts', color: '#00CD63', Art: PostsArt },
  feed: { tag: 'Your feed', color: '#FF7100', Art: FeedArt },
}

function Card({ k, copy, dealt, active }: { k: RuleKey; copy: CardCopy; dealt: boolean; active: boolean }) {
  const { tag, color, Art } = META[k]
  return (
    <article className={s.card} aria-roledescription="slide" aria-label={tag} aria-hidden={!active}>
      <div className={s.cardTop}>
        <div className={s.tags}>
          <span className={s.tag}>{tag}</span>
          <AnimatePresence>
            {dealt && (
              <motion.span className={s.deal} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}>
                Deal
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d="M15.1875 5.06274L7.3125 12.9374L3.375 9.00024" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
                </svg>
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
  const { rules, agreed } = state.pact
  const [index, setIndex] = useState(0)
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

  const onDeal = () => {
    const key = RULE_KEYS[index]
    dispatch({ type: 'agreeToRule', key })
    // Move on to the next card Sam hasn't agreed to yet.
    const next = RULE_KEYS.findIndex((k, i) => i > index && !agreed[k] && k !== key)
    if (next !== -1) setTimeout(() => setIndex(next), reduce ? 0 : 650)
    // All four agreed: on to Sam's stamp picker once the pill has shown.
    else if (RULE_KEYS.every((k) => agreed[k] || k === key)) setTimeout(() => dispatch({ type: 'navigate', phone: 'teen', screen: 't4' }), reduce ? 0 : 650)
  }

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
          {RULE_KEYS.map((k, i) => <Card key={k} k={k} copy={copy[k]} dealt={agreed[k]} active={i === index} />)}
        </motion.div>
      </div>
      <div className={s.dots} role="tablist" aria-label="Choose a rule">
        {RULE_KEYS.map((k, i) => (
          <button key={k} type="button" role="tab" aria-selected={i === index} aria-label={META[k].tag}
            className={s.dotHit} onClick={() => go(i)}>
            <motion.span className={s.dot} animate={{ width: i === index ? 14 : 6, backgroundColor: i === index ? '#FE2C55' : '#999999' }}
              transition={{ duration: reduce ? 0 : 0.25 }} />
          </button>
        ))}
      </div>
      <div className={ui.footer}>
        <MainButton onClick={onDeal}>Deal</MainButton>
      </div>
    </div>
  )
}
