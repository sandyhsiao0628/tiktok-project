import { usePact } from '../../state/PactContext'
import { LockScreen } from './LockScreen'
import { T1Welcome } from './T1Welcome'

/** Sam's phone. Starts on the lock screen; the TikTok notification appears once Mom sends the pact. */
export function TeenPhone() {
  const { state } = usePact()
  switch (state.screens.teen) {
    case 't1':
      return <T1Welcome />
    default:
      return <LockScreen />
  }
}
