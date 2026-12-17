import type { ReactNode } from 'react'
import styles from './Phone.module.css'
import statusBar from '../assets/figma/status-bar.png'

export const PHONE_W = 402
export const PHONE_H = 874

/** A 402 × 874 phone screen, scaled down to fit (PRD section 7, Responsiveness). */
/** 'lock': white icons and no time, as on the iOS lock screen (the big clock shows it). */
export type StatusTone = 'dark' | 'lock'

export function Phone({ label, scale, dimmed, status = 'dark', children }: { label: string; scale: number; dimmed: boolean; status?: StatusTone; children: ReactNode }) {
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
            {/* One status bar for every screen on both phones: 3:38, full signal, Wi-Fi, 70%. */}
            <img className={`${styles.statusBar} ${status === 'lock' ? styles.statusLock : ''}`} src={statusBar} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
