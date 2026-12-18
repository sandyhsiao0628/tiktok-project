import { useRef } from 'react'
import type React from 'react'
import { usePact } from '../state/PactContext'
import { activePhone, type PhoneId } from '../state/pact'
import { Phone } from './Phone'
import { useFitScale } from './useFitScale'
import { TypeOnce } from './TypeOnce'
import { ParentPhone } from '../screens/parent/ParentPhone'
import { TeenPhone } from '../screens/teen/TeenPhone'
import styles from './DemoShell.module.css'

const PROBLEM =
  'Parents want to keep their teens safe on TikTok, while teens want greater independence, yet Family Pairing is designed primarily around parental oversight rather than shared understanding and agreement on digital boundaries.'

export function DemoShell() {
  const { state, dispatch } = usePact()
  const headerRef = useRef<HTMLElement>(null)
  const { scale, wide, layout, text } = useFitScale(headerRef)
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

  return (
    <div className={styles.page} data-layout={layout} style={{ '--k': text } as React.CSSProperties}>
      <div className={styles.content}>
        {/* Trial (Sandy, Dec 17): text column on the left, both phones on the right. */}
        <header className={styles.header} ref={headerRef}>
          <p className={styles.eyebrow}>Teen/parent experience</p>
          <h1 className={styles.title}>
            Turning parental controls into shared commitments with <TypeOnce className={styles.brand} text="Family Pact" />
          </h1>
          <p className={styles.problem}>{PROBLEM}</p>
          <div className={styles.headerRestart}>{restart}</div>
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
        </main>
        {/* Steps card hidden for now (Sandy, Dec 17); GuidePanel.tsx is kept for later. */}
      </div>
    </div>
  )
}

