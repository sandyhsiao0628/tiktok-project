import { usePact } from '../../state/PactContext'
import { LockScreen } from './LockScreen'
import { T1Welcome } from './T1Welcome'
import { T2Cards } from './T2Cards'
import { T4Stamp } from './T4Stamp'
import { T5Review } from './T5Review'
import { T6Celebrate } from './T6Celebrate'

/** Sam's phone. Starts on the lock screen; the TikTok notification appears once Mom sends the pact. */
export function TeenPhone() {
  const { state } = usePact()
  switch (state.screens.teen) {
    case 't1':
      return <T1Welcome />
    case 't2':
      return <T2Cards />
    case 't4':
      return <T4Stamp />
    case 't5':
      return <T5Review />
    case 't6':
      return <T6Celebrate />
    default:
      return <LockScreen />
  }
}
