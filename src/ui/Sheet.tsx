import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import s from './ui.module.css'

/** Bottom sheet: 24 px top corners, 40 × 5 handle. Escape or the scrim closes it without saving (FR-16). */
export function Sheet({ title, subtitle, onClose, children, footer, roomySubtitle }: {
  title: string; subtitle: string; onClose: () => void; children: ReactNode; footer: ReactNode; roomySubtitle?: boolean
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // preventScroll: focusing the sheet while it is still below the screen would scroll the
    // phone's clipped screen instead, so the sheet seemed to jump in rather than slide.
    ref.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      <motion.div ref={ref} className={s.sheet} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}
        initial={reduce ? { opacity: 0 } : { y: '100%' }}
        animate={reduce ? { opacity: 1 } : { y: 0 }}
        exit={reduce ? { opacity: 0 } : { y: '100%', transition: { type: 'tween', ease: [0.4, 0, 1, 1], duration: 0.22 } }}
        transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 40, mass: 0.9 }}>
        <div className={s.handle} aria-hidden="true" />
        <div className={s.sheetBody}>
          <div className={s.sheetHead}>
            <h3 className={s.sheetTitle}>{title}</h3>
            <p className={s.sheetSub} style={roomySubtitle ? { lineHeight: '22.5px' } : undefined}>{subtitle}</p>
          </div>
          {children}
          {footer}
        </div>
      </motion.div>
    </>
  )
}

/** Dimmed backdrop behind a sheet. Tapping it closes the sheet without saving. */
export function Scrim({ onClose }: { onClose: () => void }) {
  return (
    <motion.div className={s.scrim} onClick={onClose}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
  )
}

export function RadioList<T extends string>({ options, value, suggested, onChange, name, suggestedLabel = 'Suggested' }: {
  options: { value: T; label: string; helper?: string }[]; value: T; suggested: T; onChange: (v: T) => void; name: string; suggestedLabel?: string
}) {
  return (
    <div className={s.group} role="radiogroup" aria-label={name}>
      {options.map((o, i) => (
        <RadioItem key={o.value} first={i === 0} {...o} checked={o.value === value} suggested={o.value === suggested} tagLabel={suggestedLabel}
          onSelect={() => onChange(o.value)} />
      ))}
    </div>
  )
}

function RadioItem({ label, helper, checked, suggested, first, onSelect, tagLabel }: {
  label: string; helper?: string; checked: boolean; suggested: boolean; first: boolean; onSelect: () => void; tagLabel: string
}) {
  return (
    <>
      {!first && <div className={s.divider} aria-hidden="true" />}
      <button type="button" role="radio" aria-checked={checked} className={s.radioRow} onClick={onSelect}>
        <span className={s.rowText}>
          <span className={s.rowTitleLine}>
            <span className={s.rowTitle}>{label}</span>
            {suggested && <span className={s.suggested}>{tagLabel}</span>}
          </span>
          {helper && <span className={s.rowHelper}>{helper}</span>}
        </span>
        <span className={`${s.radio} ${checked ? s.radioOn : ''}`} aria-hidden="true" />
      </button>
    </>
  )
}
