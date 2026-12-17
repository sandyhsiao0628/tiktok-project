import { useEffect, useState } from 'react'
import { PHONE_H, PHONE_W } from './Phone'

const WIDE = 900 // FR-1 / FR-2 breakpoint

function measure() {
  const wide = window.innerWidth >= WIDE
  // Room taken by the page header, phone label and padding.
  const reserved = wide ? 372 : 540
  const byHeight = (window.innerHeight - reserved) / (PHONE_H + 20)
  // Wide: two phones, the 260px guide, the phones container (96px padding, 48px gap), the guide plus a matching empty column (each 260 + 32px gap) and 80px side padding share the width.
  const byWidth = wide ? (window.innerWidth - 160 - 2 * (260 + 32) - 144) / 2 / (PHONE_W + 20) : (window.innerWidth - 32) / (PHONE_W + 20)
  // Phones sit a touch smaller than the space allows, so the page breathes (Sandy, Dec 17).
  const SIZE = 0.88
  return { wide, scale: Math.max(0.4, Math.min(1, byHeight, byWidth) * SIZE) }
}

/** Scale so the phones fit the window (nothing cut off at 1280 × 720). */
export function useFitScale() {
  const [fit, setFit] = useState(measure)
  useEffect(() => {
    const onResize = () => setFit(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return fit
}
