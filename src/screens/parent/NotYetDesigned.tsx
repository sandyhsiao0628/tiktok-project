import { usePact } from '../../state/PactContext'
import s from './screens.module.css'

/** Stand-in for parent screens whose Figma export hasn't arrived yet. */
export function NotYetDesigned() {
  const { state, dispatch } = usePact()
  return (
    <div className={s.todo}>
      <button type="button" className={s.todoBack} aria-label="Back"
        onClick={() => dispatch({ type: 'navigate', phone: 'parent', screen: 'p4' })}>‹</button>
      <h3 className={s.todoTitle}>Family Pact intro</h3>
      <p className={s.todoNote}>Screen {state.screens.parent.toUpperCase()} is next. It gets built once its Figma export arrives.</p>
    </div>
  )
}
