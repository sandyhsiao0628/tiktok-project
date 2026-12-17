import { usePact } from '../../state/PactContext'
import { LockScreen } from './LockScreen'
import { T1Welcome } from './T1Welcome'
import { T2Cards } from './T2Cards'

/** Sam's phone. Starts on the lock screen; the TikTok notification appears once Mom sends the pact. */
export function TeenPhone() {
  const { state } = usePact()
  switch (state.screens.teen) {
    case 't1':
      return <T1Welcome />
    case 't2':
      return <T2Cards />
    default:
      return <LockScreen />
  }
}
