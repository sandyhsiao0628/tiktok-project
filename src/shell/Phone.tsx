import type { ReactNode } from 'react'
import styles from './Phone.module.css'

export const PHONE_W = 402
export const PHONE_H = 874

/** A 402 × 874 phone screen, scaled down to fit (PRD section 7, Responsiveness). */
export function Phone({ label, scale, dimmed, children }: { label: string; scale: number; dimmed: boolean; children: ReactNode }) {
  return (
    <section className={styles.wrap} aria-label={label}>
      <h2 className={styles.label}>{label}</h2>
      <div
        className={`${styles.frame} ${dimmed ? styles.dimmed : ''}`}
        style={{ width: PHONE_W * scale + 20 * scale, height: PHONE_H * scale + 20 * scale, borderRadius: 56 * scale, padding: 10 * scale }}
      >
        <div className={styles.clip} style={{ width: PHONE_W * scale, height: PHONE_H * scale, borderRadius: 46 * scale }}>
          <div className={styles.screen} style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})` }}>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
