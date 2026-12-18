import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { PHONE_H, PHONE_W } from './Phone'

/**
 * Three page layouts, so the demo looks composed at every size (Sandy, Dec 17):
 * - split: text column on the left, both phones on the right (laptops and desktops)
 * - stack: centred text on top, both phones below (tablets, small laptops)
 * - narrow: centred text, a Parent/Teen switch and one phone (phones); the page may scroll
 */
export type Layout = 'split' | 'stack' | 'narrow'

const FRAME_W = PHONE_W + 20
const FRAME_H = PHONE_H + 20
const PHONE_GAP = 48
const LABEL = 30 // phone label plus its gap
const MAX_SCALE = 1.3 // big monitors may show phones a little above real size

/** Text scale for the split layout: 1 up to 900px tall, growing with taller screens (max 1.45). */
function textScale(H: number) {
  return Math.min(1.45, Math.max(1, H / 900))
}

function measure(headerH: number | null) {
  const W = window.innerWidth
  const H = window.innerHeight
  const k = textScale(H)

  // Split: 64px top/bottom and 32px side padding (80/40 less 20%, Sandy, Dec 17). The text column and its gap grow with k.
  const col = 330 * k
  const gap = 64 * k
  const split = Math.min(
    (H - 128 - LABEL * k) / FRAME_H,
    (W - 64 - col - gap - PHONE_GAP) / 2 / FRAME_W,
  )
  // Stack: the centred text (measured once rendered) above the phones, 38px top/bottom padding.
  const stackHeader = headerH ?? 250
  const stack = Math.min((H - 76 - stackHeader - 28 - LABEL) / FRAME_H, (W - 52 - PHONE_GAP) / 2 / FRAME_W)

  let layout: Layout
  let scale: number
  if (W >= 860 && split >= 0.45) [layout, scale] = ['split', split]
  else if (W >= 600 && stack >= 0.34) [layout, scale] = ['stack', stack]
  else if (W >= 860) [layout, scale] = ['split', split]
  else {
    // One phone below the text, sized so the whole page fits the screen without scrolling.
    // Only when that would make the phone too small to use (under 0.3) does the page scroll.
    layout = 'narrow'
    const fit = (H - 40 - (headerH ?? 300) - 16 - LABEL) / FRAME_H
    scale = Math.min((W - 32) / FRAME_W, Math.max(0.3, fit))
  }
  return { layout, text: layout === 'split' ? k : 1, wide: layout !== 'narrow', scale: Math.max(0.3, Math.min(MAX_SCALE, scale)) }
}

/** Scale and layout so the phones fit the window, whatever its size. */
export function useFitScale(headerRef: RefObject<HTMLElement | null>) {
  const [fit, setFit] = useState(() => measure(null))
  const header = () => headerRef.current?.offsetHeight ?? null
  // Re-measure once the header has rendered, whenever the window resizes, and whenever the
  // header's own height changes (its text wraps differently per layout).
  useLayoutEffect(() => {
    setFit(measure(header()))
  }, [fit.layout])
  useEffect(() => {
    const update = () => setFit(measure(header()))
    window.addEventListener('resize', update)
    const ro = headerRef.current ? new ResizeObserver(update) : null
    if (ro && headerRef.current) ro.observe(headerRef.current)
    return () => {
      window.removeEventListener('resize', update)
      ro?.disconnect()
    }
  }, [])
  return fit
}
