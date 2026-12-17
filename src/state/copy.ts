// Copy that depends on the pact's values. PRD section 6.6 wins over Figma.
import type { MessagesRule, PostsRule, RuleKey, Rules, FeedRule } from './pact'

export function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h}h ${m} min` : `${h}h`
}

export const MESSAGE_OPTIONS: { value: MessagesRule; label: string; helper?: string }[] = [
  { value: 'noOne', label: 'No one' },
  { value: 'friends', label: 'Friends', helper: 'Followers Sam follows back' },
  { value: 'everyone', label: 'Everyone' },
]

// Figma order and copy (Figma wins over the PRD).
export const POST_OPTIONS: { value: PostsRule; label: string; helper?: string }[] = [
  { value: 'approvedFollowers', label: 'Followers Sam approves' },
  { value: 'friends', label: 'Friends', helper: 'Followers Sam follows back' },
  { value: 'onlyTeen', label: 'Only Sam' },
  { value: 'everyone', label: 'Everyone' },
]

// ink: each stamp's main colour, taken from its Figma SVG (used for the stamp splash).
export const STAMPS = [
  { id: 1, name: 'Happy', ink: '#FF8200' },
  { id: 2, name: 'Giggly', ink: '#009CE3' },
  { id: 3, name: 'Relaxed', ink: '#F32CCB' },
  { id: 4, name: 'Kissy', ink: '#FFD329' },
  { id: 5, name: 'Starstruck', ink: '#00C76A' },
  { id: 6, name: 'Unimpressed', ink: '#8054F5' },
]

// Summary values on Mom's phone (P13), worded as in Figma's Review-pact frame.
export const MESSAGES_SUMMARY: Record<MessagesRule, string> = { noOne: 'No one', friends: 'Friends only', everyone: 'Everyone' }
export const POSTS_SUMMARY_PARENT: Record<PostsRule, string> = {
  onlyTeen: 'Only Sam', friends: 'Friends only', approvedFollowers: 'Followers you approved', everyone: 'Everyone',
}
export const POSTS_SUMMARY_TEEN: Record<PostsRule, string> = {
  onlyTeen: 'Only you', friends: 'Friends only', approvedFollowers: 'Followers you approved', everyone: 'Everyone',
}

/** GUESS: Figma only shows "Restricted mode"; the other combinations are ours. */
export function feedSummary(feed: { restricted: boolean; filterWordsOn: boolean; words: string[] }): string {
  const parts: string[] = []
  if (feed.restricted) parts.push('Restricted mode')
  const n = feed.filterWordsOn ? feed.words.length : 0
  if (n) parts.push(`${n} filter word${n > 1 ? 's' : ''}`)
  return parts.length ? parts.join(', ') : 'No extra filters'
}

// Sam's rule cards (T2). Figma shows one value per card; the other values are GUESSES in the same voice.
export interface CardCopy { pre: string; hi: string; post: string; body: string }

/** "1 hr", "45 min", "1 hr 30 min", "2 hrs": Figma writes "1 hr a day". */
export function formatHours(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (!h) return `${m} min`
  const hs = `${h} ${h > 1 ? 'hrs' : 'hr'}`
  return m ? `${hs} ${m} min` : hs
}

export function screenTimeCard(min: number): CardCopy {
  return { pre: 'You’ll have ', hi: `${formatHours(min)} a day`, post: ' of TikTok', body: 'When you reach your limit, it’s time to take a break.' }
}
export const MESSAGES_CARD: Record<MessagesRule, CardCopy> = {
  friends: { pre: 'Only', hi: ' friends', post: ' can send you DMs', body: 'These are people you follow who follow you back.' },
  noOne: { pre: '', hi: 'No one', post: ' can send you DMs for now', body: 'Your inbox stays quiet. You can still message from shared videos.' },
  everyone: { pre: '', hi: 'Anyone', post: ' can send you DMs', body: 'Messages from people you don’t know go to requests first.' },
}
export const POSTS_CARD: Record<PostsRule, CardCopy> = {
  approvedFollowers: { pre: 'Only ', hi: 'approved followers', post: ' can see your posts.', body: 'You choose who follows you and who sees each post, within your privacy settings.' },
  friends: { pre: 'Only ', hi: 'friends', post: ' can see your posts.', body: 'These are people you follow who follow you back.' },
  onlyTeen: { pre: 'Only ', hi: 'you', post: ' can see your posts.', body: 'Your posts stay private until you both decide otherwise.' },
  everyone: { pre: '', hi: 'Everyone', post: ' can see your posts.', body: 'Anyone on TikTok can find and watch what you post.' },
}
export function feedCard(feed: { restricted: boolean; filterWordsOn: boolean; words: string[] }): CardCopy {
  const n = feed.filterWordsOn ? feed.words.length : 0
  if (feed.restricted) return { pre: '', hi: 'Restricted mode', post: ' helps filter out mature content.', body: n ? `Plus ${n} filtered word${n > 1 ? 's' : ''}. You can still explore the topics you enjoy.` : 'You can still explore the topics you enjoy.' }
  if (n) return { pre: '', hi: `${n} filter word${n > 1 ? 's' : ''}`, post: ' keep things out of your feed.', body: 'Everything else stays the same. You can still explore the topics you enjoy.' }
  return { pre: 'Your feed ', hi: 'stays as it is', post: '.', body: 'No extra filters. You can still explore the topics you enjoy.' }
}

// Sam's "Suggest a change" (Sandy, Dec 17). Options are reworded for Sam.
export const TEEN_MESSAGE_OPTIONS = MESSAGE_OPTIONS.map((o) => ({ ...o, helper: o.helper && 'People you follow who follow you back' }))
export const TEEN_POST_OPTIONS = POST_OPTIONS.map((o) => ({
  ...o,
  label: { approvedFollowers: 'Followers you approve', friends: 'Friends', onlyTeen: 'Only you', everyone: 'Everyone' }[o.value],
  helper: o.helper && 'People you follow who follow you back',
}))
export const RULE_NAMES: Record<RuleKey, string> = { screenTime: 'Screen time', messages: 'Messages', posts: 'Posts', feed: 'Your feed' }

/** One-line value for Mom's "Sam suggested a change" card. */
export function ruleValueText<K extends RuleKey>(key: K, value: Rules[K]): string {
  if (key === 'screenTime') return `${formatMinutes(value as number)} a day`
  if (key === 'messages') return MESSAGES_SUMMARY[value as MessagesRule]
  if (key === 'posts') return POSTS_SUMMARY_PARENT[value as PostsRule]
  const f = value as FeedRule
  const base = feedSummary(f)
  return f.teenPicksTopics ? `${base}, Sam picks topics` : base
}
