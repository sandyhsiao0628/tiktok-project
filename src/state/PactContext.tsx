import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
import { initialState, reducer, type Action, type AppState } from './pact'

const Ctx = createContext<{ state: AppState; dispatch: Dispatch<Action> } | null>(null)

export function PactProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

export function usePact() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('usePact must be used inside PactProvider')
  return ctx
}
