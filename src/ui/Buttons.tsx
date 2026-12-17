import type { ButtonHTMLAttributes } from 'react'
import s from './ui.module.css'

export function MainButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className={s.mainButton} />
}

export function SheetButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className={s.sheetButton} />
}

export function Toggle({ on, label, onChange }: { on: boolean; label: string; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label}
      className={`${s.toggle} ${on ? s.toggleOn : ''}`} onClick={() => onChange(!on)} />
  )
}

export function Checkbox({ on, label, onChange }: { on: boolean; label: string; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="checkbox" aria-checked={on}
      className={`${s.checkRow} ${on ? s.checkRowOn : ''}`} onClick={() => onChange(!on)}>
      {on ? (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect width="20" height="20" rx="5.5" fill="#161823" />
          <path d="M6 10.6L9.2 14L14 6.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
      ) : (
        <span className={s.checkbox} aria-hidden="true" />
      )}
      {label}
    </button>
  )
}
