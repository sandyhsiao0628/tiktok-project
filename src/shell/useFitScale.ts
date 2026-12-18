import { useEffect, useState } from 'react'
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

function measure() {
  const W = window.innerWidth
  const H = window.innerHeight
  const k = textScale(H)

  // Split: 80px top/bottom and 40px side padding (Sandy, Dec 17). The text column and its gap grow with k.
  const col = 330 * k
  const gap = 64 * k
  const split = Math.min(
    (H - 160 - LABEL * k) / FRAME_H,
    (W - 80 - col - gap - PHONE_GAP) / 2 / FRAME_W,
  )
  // Stack: about 250px of centred text above the phones, 48px top/bottom padding.
  const stack = Math.min((H - 96 - 250 - 32 - LABEL) / FRAME_H, (W - 64 - PHONE_GAP) / 2 / FRAME_W)

  let layout: Layout
  let scale: number
  if (W >= 1000 && split >= 0.55) [layout, scale] = ['split', split]
  else if (W >= 700 && stack >= 0.45) [layout, scale] = ['stack', stack]
  else if (W >= 1000) [layout, scale] = ['split', split]
  else {
    // One phone: as wide as the screen allows, and never taller than the screen, so it is
    // fully visible once scrolled to.
    layout = 'narrow'
    scale = Math.min((W - 32) / FRAME_W, (H - 24 - LABEL) / FRAME_H)
  }
  return { layout, text: layout === 'split' ? k : 1, wide: layout !== 'narrow', scale: Math.max(0.34, Math.min(MAX_SCALE, scale)) }
}

/** Scale and layout so the phones fit the window, whatever its size. */
export function useFitScale() {
  const [fit, setFit] = useState(measure)
  useEffect(() => {
    const onResize = () => setFit(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return fit
}
