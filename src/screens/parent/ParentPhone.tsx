import { usePact } from '../../state/PactContext'
import { P1Menu, P2Settings, P3Pairing } from './FlatScreens'
import { P4Dashboard } from './P4Dashboard'
import { NotYetDesigned } from './NotYetDesigned'

export function ParentPhone() {
  const { state } = usePact()
  switch (state.screens.parent) {
    case 'p1': return <P1Menu />
    case 'p2': return <P2Settings />
    case 'p3': return <P3Pairing />
    case 'p4': return <P4Dashboard />
    default: return <NotYetDesigned />
  }
}
