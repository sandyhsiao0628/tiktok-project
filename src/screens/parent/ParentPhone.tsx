import { usePact } from '../../state/PactContext'
import { P1Menu, P2Settings, P3Pairing } from './FlatScreens'
import { P4Dashboard } from './P4Dashboard'
import { NotYetDesigned } from './NotYetDesigned'
import { P5Intro } from './P5Intro'
import { P6Overview } from './P6Overview'

export function ParentPhone() {
  const { state } = usePact()
  switch (state.screens.parent) {
    case 'p1': return <P1Menu />
    case 'p2': return <P2Settings />
    case 'p3': return <P3Pairing />
    case 'p4': return <P4Dashboard />
    case 'p5': return <P5Intro />
    case 'p6': return <P6Overview />
    default: return <NotYetDesigned />
  }
}
