import { usePact } from '../../state/PactContext'
import s from './teen.module.css'

/** Sam's phone. Only the resting state exists until the teen path is built (phase 3). */
export function TeenPhone() {
  const { state } = usePact()
  const waiting = state.pact.status === 'draft'
  return (
    <div className={s.rest}>
      <div className={s.clock}>9:41</div>
      <div className={s.date}>Thursday, December 17</div>
      {waiting && <p className={s.hint}>No notifications</p>}
    </div>
  )
}
