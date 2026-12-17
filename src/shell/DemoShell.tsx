import { usePact } from '../state/PactContext'
import { activePhone, type PhoneId } from '../state/pact'
import { Phone } from './Phone'
import { useFitScale } from './useFitScale'
import { ParentPhone } from '../screens/parent/ParentPhone'
import { TeenPhone } from '../screens/teen/TeenPhone'
import styles from './DemoShell.module.css'

const PROBLEM =
  'Parental controls are set for teens rather than with them, so they feel like surveillance to work around instead of a commitment both sides made and will keep.'

export function DemoShell() {
  const { state, dispatch } = usePact()
  const { scale, wide } = useFitScale(reservedHeight())
  const turn = activePhone(state.pact)
  const dim = (id: PhoneId) => turn !== null && turn !== id

  const parent = (
    <Phone key="parent" label="Mom’s phone" scale={scale} dimmed={dim('parent')}>
      <ParentPhone />
    </Phone>
  )
  const teen = (
    <Phone key="teen" label="Sam’s phone" scale={scale} dimmed={dim('teen')}>
      <TeenPhone />
    </Phone>
  )

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Family Pact</h1>
          <p className={styles.problem}>{PROBLEM}</p>
        </div>
        <div className={styles.controls}>
          {!wide && (
            <div className={styles.switch} role="tablist" aria-label="Show phone">
              {(['parent', 'teen'] as const).map((v) => (
                <button
                  key={v}
                  role="tab"
                  aria-selected={state.narrowView === v}
                  className={state.narrowView === v ? styles.switchOn : ''}
                  onClick={() => dispatch({ type: 'setNarrowView', view: v })}
                >
                  {v === 'parent' ? 'Parent' : 'Teen'}
                </button>
              ))}
            </div>
          )}
          <button className={styles.restart} onClick={() => dispatch({ type: 'restart' })}>
            Restart demo
          </button>
        </div>
      </header>
      <main className={styles.phones}>{wide ? [parent, teen] : state.narrowView === 'parent' ? parent : teen}</main>
    </div>
  )
}

function reservedHeight() {
  // Header height plus phone label and page padding.
  return window.innerWidth >= 900 ? 150 : 240
}
