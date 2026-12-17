import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { formatMinutes } from '../state/copy'
import s from './DurationSlider.module.css'

// Figma: 0 at x=8, 1h at 103, 2h at 198, 3h at 294 (about 95.3 px an hour).
const X0 = 8
const X3H = 294
const MIN = 15
const MAX = 180
const STEP = 15
const toX = (min: number) => X0 + ((X3H - X0) * min) / MAX
const TICKS = Array.from({ length: 13 }, (_, i) => i * 15)

/** FR-11: 15 min to 3 h in 15-minute steps. */
export function DurationSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)

  const fromPointer = (e: PointerEvent) => {
    const box = ref.current!.getBoundingClientRect()
    const scale = box.width / 372 // the phone is scaled down to fit the window
    const x = (e.clientX - box.left) / scale
    const raw = ((x - X0) / (X3H - X0)) * MAX
    onChange(Math.min(MAX, Math.max(MIN, Math.round(raw / STEP) * STEP)))
  }

  const onKey = (e: KeyboardEvent) => {
    const delta = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP, PageUp: 60, PageDown: -60 }[e.key]
    if (e.key === 'Home') onChange(MIN)
    else if (e.key === 'End') onChange(MAX)
    else if (delta) onChange(Math.min(MAX, Math.max(MIN, value + delta)))
    else return
    e.preventDefault()
  }

  return (
    <div ref={ref} className={s.slider}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e) }}
      onPointerMove={(e) => e.buttons && fromPointer(e)}>
      <div className={s.track} />
      <div className={s.fill} style={{ width: toX(value) - X0 }} />
      {TICKS.map((t) => (
        <div key={t} className={t % 60 ? s.tick : s.tickMajor} style={{ left: toX(t) }} />
      ))}
      {[0, 60, 120, 180].map((t) => (
        <span key={t} className={s.label} style={{ left: toX(t) }}>{t ? `${t / 60}h` : '0'}</span>
      ))}
      <div className={s.thumb} style={{ left: toX(value) - 8 }}
        role="slider" tabIndex={0} aria-label="Daily screen time"
        aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={value} aria-valuetext={`${formatMinutes(value)} a day`}
        onKeyDown={onKey} />
    </div>
  )
}
