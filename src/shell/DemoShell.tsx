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
    <Phone key="teen" label="Teen’s phone (Sam)" scale={scale} dimmed={dim('teen')} status={state.screens.teen === 'rest' ? 'lock' : 'dark'}>
      <TeenPhone />
    </Phone>
  )

  const guide = (
    <aside className={styles.guide} aria-label="How to use this demo">
      <div className={styles.block}>
        <p className={styles.kicker}>Start here</p>
        <h2 className={styles.blockTitle}>On the parent’s phone</h2>
        <ol className={styles.steps}>
          <li>The parent’s phone is already paired with Sam’s.</li>
          <li>Tap <b>Sam</b>.</li>
          <li>Tap <b>Create a Pact with Sam</b> and follow the flow.</li>
        </ol>
      </div>
      <div className={styles.block}>
        <p className={styles.kicker}>Then</p>
        <h2 className={styles.blockTitle}>On the teen’s phone</h2>
        <ol className={styles.steps}>
          <li>Tap the TikTok notification.</li>
          <li>Swipe or tap through the 4 rule cards, and tap <b>Deal</b> on each.</li>
          <li>Pick a stamp, then tap <b>Agree &amp; stamp</b> to seal the Pact.</li>
        </ol>
      </div>
      <div className={styles.block}>
        <h2 className={styles.blockTitle}>Good to know</h2>
        <ul className={styles.notes}>
          <li>The phone that’s waiting dims.</li>
          <li><b>Restart demo</b> starts over anytime.</li>
        </ul>
      </div>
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

