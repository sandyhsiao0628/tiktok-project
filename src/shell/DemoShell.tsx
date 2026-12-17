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
  const { scale, wide } = useFitScale()
  const turn = activePhone(state.pact)
  const dim = (id: PhoneId) => turn !== null && turn !== id

  const parent = (
    <Phone key="parent" label="Parent’s phone" scale={scale} dimmed={dim('parent')}>
      <ParentPhone />
    </Phone>
  )
  const teen = (
    <Phone key="teen" label="Teen’s phone" scale={scale} dimmed={dim('teen')} status={state.screens.teen === 'rest' ? 'lock' : 'dark'}>
      <TeenPhone />
    </Phone>
  )

  const guide = (
    <aside className={styles.guide} aria-label="How to use this demo">
      <h2 className={styles.guideTitle}>How to try it</h2>
      <ol className={styles.steps}>
        <li><b>Parent:</b> tap Sam, then <i>Create a Pact with Sam</i>. Set the 4 rules, then stamp and send.</li>
        <li><b>Teen:</b> tap the TikTok notification. Review each rule card and tap <i>Deal</i>.</li>
        <li><b>Seal it:</b> pick a stamp and tap <i>Agree &amp; stamp</i>.</li>
      </ol>
      <ul className={styles.tips}>
        <li>Swipe the cards, or tap their left and right sides.</li>
        <li>The phone that’s waiting dims.</li>
        <li><i>Restart demo</i> starts over anytime.</li>
      </ul>
    </aside>
  )

  return (
    <div className={styles.page}>
      <div className={styles.content}>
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
      <main className={styles.stage}>
        <div className={styles.phones}>{wide ? [parent, teen] : state.narrowView === 'parent' ? parent : teen}</div>
        {guide}
      </main>
      </div>
    </div>
  )
}

