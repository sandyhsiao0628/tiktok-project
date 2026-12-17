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
