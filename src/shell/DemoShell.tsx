import { usePact } from '../state/PactContext'
import { activePhone, type PhoneId } from '../state/pact'
import { Phone } from './Phone'
import { GuidePanel } from './GuidePanel'
import { useFitScale } from './useFitScale'
import { ParentPhone } from '../screens/parent/ParentPhone'
import { TeenPhone } from '../screens/teen/TeenPhone'
import styles from './DemoShell.module.css'

const PROBLEM =
  'When parental controls are imposed rather than discussed, teens may feel monitored instead of involved, making it harder to build trust and healthy digital habits.'

export function DemoShell() {
  const { state, dispatch } = usePact()
  const { scale, wide } = useFitScale()
  const turn = activePhone(state.pact)
  const dim = (id: PhoneId) => turn !== null && turn !== id

  const parent = (
    <Phone key="parent" label="Parent’s phone" scale={scale} dimmed={dim('parent')}>
      <ParentPhone />
    </Phone>
  )
  const teen = (
    <Phone key="teen" label="Teen’s phone (Sam)" scale={scale} dimmed={dim('teen')} status={state.screens.teen === 'rest' ? 'lock' : 'dark'}>
      <TeenPhone />
    </Phone>
  )

  const restart = (
    <button className={styles.restart} onClick={() => dispatch({ type: 'restart' })}>
      Restart demo
    </button>
  )

  const guide = (
    <aside className={styles.guide} aria-label="How to use this demo">
      <GuidePanel state={state} />
      {restart}
    </aside>
  )

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {/* Feature-release hero, centred (Sandy's reference, Dec 17). */}
        <header className={styles.header}>
          <p className={styles.eyebrow}>New in Family Pairing</p>
          <h1 className={styles.title}>
            Turning parental controls into shared commitments with <span className={styles.brand}>Family Pact</span>
          </h1>
          <p className={styles.problem}>{PROBLEM}</p>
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
        </header>
        <main className={styles.stage}>
          <div className={styles.phones}>{wide ? [parent, teen] : state.narrowView === 'parent' ? parent : teen}</div>
          {guide}
        </main>
      </div>
    </div>
  )
}

