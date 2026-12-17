import { usePact } from '../../state/PactContext'
import { LockScreen } from './LockScreen'

/** Sam's phone. Starts on the lock screen; the TikTok notification appears once Mom sends the pact. */
export function TeenPhone() {
  const { state } = usePact()
  switch (state.screens.teen) {
    default:
      return <LockScreen />
  }
}
