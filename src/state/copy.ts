// Copy that depends on the pact's values. PRD section 6.6 wins over Figma.
import type { MessagesRule, PostsRule } from './pact'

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

// FR-13 order. Helper text from the post visibility table in 6.6.
export const POST_OPTIONS: { value: PostsRule; label: string; helper: string }[] = [
  { value: 'onlyTeen', label: 'Only Sam', helper: 'Nobody else can see them' },
  { value: 'friends', label: 'Friends', helper: 'Followers Sam follows back' },
  { value: 'approvedFollowers', label: 'Followers Sam approves', helper: 'Sam accepts or declines each request' },
  { value: 'everyone', label: 'Everyone', helper: 'Anyone on TikTok' },
]

export const STAMPS = [
  { id: 1, name: 'Happy' },
  { id: 2, name: 'Giggly' },
  { id: 3, name: 'Relaxed' },
  { id: 4, name: 'Kissy' },
  { id: 5, name: 'Starstruck' },
  { id: 6, name: 'Unimpressed' },
]

// Summary values on Mom's phone (P13). Post wording follows the 6.6 "Summary on Mom's phone" column.
export const MESSAGES_SUMMARY: Record<MessagesRule, string> = { noOne: 'No one', friends: 'Friends only', everyone: 'Everyone' }
export const POSTS_SUMMARY_PARENT: Record<PostsRule, string> = {
  onlyTeen: 'Only Sam', friends: 'Friends only', approvedFollowers: 'Followers Sam approves', everyone: 'Everyone',
}
export const POSTS_SUMMARY_TEEN: Record<PostsRule, string> = {
  onlyTeen: 'Only you', friends: 'Friends only', approvedFollowers: 'Followers you approve', everyone: 'Everyone',
}

/** GUESS: Figma only shows "Restricted mode"; the other combinations are ours. */
export function feedSummary(feed: { restricted: boolean; filterWordsOn: boolean; words: string[] }): string {
  const parts: string[] = []
  if (feed.restricted) parts.push('Restricted mode')
  const n = feed.filterWordsOn ? feed.words.length : 0
  if (n) parts.push(`${n} filter word${n > 1 ? 's' : ''}`)
  return parts.length ? parts.join(', ') : 'No extra filters'
}
