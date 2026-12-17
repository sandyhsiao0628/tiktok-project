import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { formatMinutes } from '../state/copy'
import s from './DurationSlider.module.css'

// Sandy (Dec 17): a teen-sized scale, 15 min to 2 h in 15-minute steps.
// TikTok's own default for under-18s is 60 min a day, and US teens average about 1.5 h a day
// on TikTok (Gallup, 2023), so 2 h covers today's habit without making 3 h look normal.
const X0 = 12
const XMAX = 360
const MIN = 15
const MAX = 120
const STEP = 15
const toX = (min: number) => X0 + ((XMAX - X0) * min) / MAX
const TICKS = Array.from({ length: MAX / STEP + 1 }, (_, i) => i * STEP)
const LABELS: [number, string][] = [[0, '0'], [30, '30m'], [60, '1h'], [90, '1.5h'], [120, '2h']]

/** FR-11 (scale changed by Sandy): 15 min to 2 h in 15-minute steps. */
export function DurationSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)

  const fromPointer = (e: PointerEvent) => {
    const box = ref.current!.getBoundingClientRect()
    const scale = box.width / 372 // the phone is scaled down to fit the window
    const x = (e.clientX - box.left) / scale
    const raw = ((x - X0) / (XMAX - X0)) * MAX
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
        <div key={t} className={t % 30 ? s.tick : s.tickMajor} style={{ left: toX(t) }} />
      ))}
      {LABELS.map(([t, text]) => (
        <span key={t} className={s.label} style={{ left: toX(t) }}>{text}</span>
      ))}
      <div className={s.thumb} style={{ left: toX(value) - 12 }}
        role="slider" tabIndex={0} aria-label="Daily screen time"
        aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={value} aria-valuetext={`${formatMinutes(value)} a day`}
        onKeyDown={onKey} />
    </div>
  )
}
