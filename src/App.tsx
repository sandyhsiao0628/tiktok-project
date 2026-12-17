import { PactProvider } from './state/PactContext'
import { DemoShell } from './shell/DemoShell'

export default function App() {
  return (
    <PactProvider>
      <DemoShell />
    </PactProvider>
  )
}
