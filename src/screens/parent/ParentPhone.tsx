import { usePact } from '../../state/PactContext'
import { P1Menu, P2Settings, P3Pairing } from './FlatScreens'
import { P4Dashboard } from './P4Dashboard'
import { P5Intro } from './P5Intro'
import { P6Overview } from './P6Overview'
import { P12Stamp } from './P12Stamp'
import { P13Summary } from './P13Summary'

export function ParentPhone() {
  const { state } = usePact()
  switch (state.screens.parent) {
    case 'p1': return <P1Menu />
    case 'p2': return <P2Settings />
    case 'p3': return <P3Pairing />
    case 'p4': return <P4Dashboard />
    case 'p5': return <P5Intro />
    case 'p6': return <P6Overview />
    case 'p12': return <P12Stamp />
    case 'p13': return <P13Summary />
  }
}
