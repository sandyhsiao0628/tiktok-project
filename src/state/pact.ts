// Shared pact state. Both phones read this one object, so they can never disagree (FR-29).
// Field names follow the PRD data model (section 8).

export type PactStatus = 'draft' | 'sent' | 'sealed'
export type MessagesRule = 'noOne' | 'friends' | 'everyone'
export type PostsRule = 'onlyTeen' | 'friends' | 'approvedFollowers' | 'everyone'
export type RuleKey = 'screenTime' | 'messages' | 'posts' | 'feed'
export const RULE_KEYS: RuleKey[] = ['screenTime', 'messages', 'posts', 'feed']

export interface FeedRule {
  restricted: boolean
  filterWordsOn: boolean
  words: string[]
  teenPicksTopics: boolean
}

export interface Rules {
  screenTime: number // minutes, 15 to 120
  messages: MessagesRule
  posts: PostsRule
  feed: FeedRule
}

export interface Signer {
  name: string
  stampId: number | null
  stamped: boolean
}

export interface Pact {
  status: PactStatus
  rules: Rules
  added: Record<RuleKey, boolean>
  agreed: Record<RuleKey, boolean>
  useRecommended: boolean
  parent: Signer
  teen: Signer
  /** Sam's changes waiting for Mom (Sandy, Dec 17: at most SUGGESTION_LIMIT per Pact). */
  suggestions: Partial<Rules>
  suggestionsUsed: number
}

export const SUGGESTION_LIMIT = 2

// Screen ids. P1 to P14 and T1 to T7 match the PRD flow numbering.
// P6 and P11 are the same overview screen; P7 to P10 are sheets over it (parentSheet).
export type ParentScreen = 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6' | 'p12' | 'p13'
export type TeenScreen = 'rest' | 't1' | 't2' | 't4' | 't5' | 't6'
export type PhoneId = 'parent' | 'teen'

export interface AppState {
  pact: Pact
  screens: { parent: ParentScreen; teen: TeenScreen }
  /** Rule sheet open over the overview on Mom's phone (P7 to P10). */
  parentSheet: RuleKey | null
  /** Set when someone taps Stamp, so their summary plays the stamp-down animation once. */
  stampDrop: PhoneId | null
  /** Which phone shows below 900 px (FR-2). */
  narrowView: PhoneId
}

// Suggested values. Figma wins over the PRD: 45 min suggestion, Friends for posts, topics off.
export const SUGGESTED: Rules = {
  screenTime: 45,
  messages: 'friends',
  posts: 'friends',
  feed: { restricted: true, filterWordsOn: false, words: [], teenPicksTopics: false },
}

// Where a fresh draft starts. Figma's screen time sheet opens at 1h.
export const DEFAULT_RULES: Rules = { ...structuredClone(SUGGESTED), screenTime: 60 }

const none = (): Record<RuleKey, boolean> => ({ screenTime: false, messages: false, posts: false, feed: false })

export const initialState: AppState = {
  pact: {
    status: 'draft',
    rules: structuredClone(DEFAULT_RULES),
    added: none(),
    agreed: none(),
    useRecommended: false,
    parent: { name: '', stampId: null, stamped: false },
    teen: { name: '', stampId: null, stamped: false },
    suggestions: {},
    suggestionsUsed: 0,
  },
  // Sandy (Dec 17): the demo opens on Family Pairing with Sam connected. P1 and P2 stay reachable with the back arrow.
  screens: { parent: 'p3', teen: 'rest' },
  parentSheet: null,
  stampDrop: null,
  narrowView: 'parent',
}

export function isSuggested<K extends RuleKey>(key: K, value: Rules[K]): boolean {
  return JSON.stringify(value) === JSON.stringify(SUGGESTED[key])
}

export type Action =
  | { type: 'navigate'; phone: 'parent'; screen: ParentScreen }
  | { type: 'navigate'; phone: 'teen'; screen: TeenScreen }
  | { type: 'setNarrowView'; view: PhoneId }
  | { type: 'openSheet'; key: RuleKey | null }
  | { type: 'saveRule'; key: RuleKey; value: Rules[RuleKey] }
  | { type: 'useSuggestions'; on: boolean }
  | { type: 'startPact' }
  | { type: 'stamp'; who: PhoneId }
  | { type: 'stampDropDone' }
  | { type: 'setSigner'; who: PhoneId; name: string; stampId: number | null }
  | { type: 'sendPact' }
  | { type: 'agreeToRule'; key: RuleKey }
  | { type: 'suggestChange'; key: RuleKey; value: Rules[RuleKey] }
  | { type: 'undoSuggestion'; key: RuleKey }
  | { type: 'stampPact' }
  | { type: 'restart' }

export function reducer(state: AppState, action: Action): AppState {
  const { pact } = state
  switch (action.type) {
    case 'navigate':
      return { ...state, parentSheet: null, screens: { ...state.screens, [action.phone]: action.screen } }
    case 'openSheet':
      return { ...state, parentSheet: action.key }
    case 'setNarrowView':
      return { ...state, narrowView: action.view }
    case 'saveRule': {
      if (pact.status !== 'draft') return state
      const rules = { ...pact.rules, [action.key]: action.value }
      // FR-10: changing a rule away from its suggestion unticks "Use recommended settings".
      const useRecommended = pact.useRecommended && isSuggested(action.key, action.value)
      return { ...state, pact: { ...pact, rules, useRecommended, added: { ...pact.added, [action.key]: true } } }
    }
    case 'useSuggestions': {
      if (pact.status !== 'draft') return state
      // Unticking means nothing is set yet: back to defaults, no Added tags.
      if (!action.on) {
        return { ...state, pact: { ...pact, useRecommended: false, rules: structuredClone(DEFAULT_RULES), added: none() } }
      }
      // FR-9: fills all four rules and marks them Added.
      return {
        ...state,
        pact: {
          ...pact,
          useRecommended: true,
          rules: structuredClone(SUGGESTED),
          added: { screenTime: true, messages: true, posts: true, feed: true },
        },
      }
    }
    case 'setSigner': {
      const key = action.who === 'parent' ? 'parent' : 'teen'
      // FR-24: Sam cannot pick Mom's stamp.
      if (key === 'teen' && action.stampId !== null && action.stampId === pact.parent.stampId) return state
      return { ...state, pact: { ...pact, [key]: { ...pact[key], name: action.name, stampId: action.stampId } } }
    }
    case 'sendPact': {
      const ready = RULE_KEYS.every((k) => pact.added[k]) && pact.parent.name.trim() && pact.parent.stampId !== null
      if (pact.status !== 'draft' || !ready) return state
      return {
        ...state,
        pact: { ...pact, status: 'sent', parent: { ...pact.parent, stamped: true } },
        screens: { ...state.screens, parent: 'p4' }, // P14: back to the dashboard, waiting
      }
    }
    case 'agreeToRule': {
      if (pact.status !== 'sent') return state
      // Deal on a card Sam had suggested a change to withdraws the suggestion and gives it back.
      const had = action.key in pact.suggestions
      const suggestions = { ...pact.suggestions }
      delete suggestions[action.key]
      return {
        ...state,
        pact: {
          ...pact,
          suggestions,
          suggestionsUsed: had ? pact.suggestionsUsed - 1 : pact.suggestionsUsed,
          agreed: { ...pact.agreed, [action.key]: true },
        },
      }
    }
    case 'suggestChange': {
      const { key } = action
      const allowed = pact.status === 'sent' && pact.suggestionsUsed < SUGGESTION_LIMIT && !pact.agreed[key]
        && !(key in pact.suggestions)
      if (!allowed || JSON.stringify(action.value) === JSON.stringify(pact.rules[key])) return state
      return {
        ...state,
        // Mom's review of suggestions is out of scope for now (Sandy, Dec 17): sending one closes the card.
        // Mom's rule stands; the suggestion is only recorded.
        pact: {
          ...pact,
          suggestions: { ...pact.suggestions, [key]: action.value },
          suggestionsUsed: pact.suggestionsUsed + 1,
          agreed: { ...pact.agreed, [key]: true },
        },
      }
    }
    case 'undoSuggestion': {
      // Undo from the "Suggestion sent" toast: the card reopens and Sam gets the suggestion back.
      const { key } = action
      if (pact.status !== 'sent' || !(key in pact.suggestions)) return state
      const suggestions = { ...pact.suggestions }
      delete suggestions[key]
      return {
        ...state,
        pact: { ...pact, suggestions, suggestionsUsed: pact.suggestionsUsed - 1, agreed: { ...pact.agreed, [key]: false } },
      }
    }
    case 'stampPact': {
      const ready = RULE_KEYS.every((k) => pact.agreed[k]) && pact.teen.name.trim() && pact.teen.stampId !== null
      if (pact.status !== 'sent' || !ready) return state
      return { ...state, pact: { ...pact, status: 'sealed', teen: { ...pact.teen, stamped: true } } }
    }
    case 'stamp':
      // Parent: P12 → P13 with the stamp-down animation queued. Teen: the stamp lands on T5 in place.
      if (action.who === 'teen') return { ...state, stampDrop: 'teen' }
      return { ...state, stampDrop: action.who, screens: { ...state.screens, parent: 'p13' } }
    case 'stampDropDone':
      return { ...state, stampDrop: null }
    case 'startPact':
      // "Create a Pact with Sam" always starts a fresh draft, so repeat runs don't keep old values.
      if (pact.status !== 'draft') return state
      return {
        ...state,
        pact: structuredClone(initialState.pact),
        parentSheet: null,
        screens: { ...state.screens, parent: 'p5' },
      }
    case 'restart':
      return structuredClone(initialState)
  }
}

/** Whose turn it is (FR-3). Null when both phones are active. */
export function activePhone(pact: Pact): PhoneId | null {
  if (pact.status === 'draft') return 'parent'
  // Mom's side of the prototype ends at "Waiting for Sam", so her phone stays dimmed after sealing too (Sandy, Dec 17).
  return 'teen'
}
