import { useEffect, useState } from 'react'
import { PHONE_H, PHONE_W } from './Phone'

const WIDE = 900 // FR-1 / FR-2 breakpoint

function measure() {
  const wide = window.innerWidth >= WIDE
  // Room taken by the page header, phone label and padding.
  const reserved = wide ? 194 : 560
  const byHeight = (window.innerHeight - reserved) / (PHONE_H + 20)
  // Wide: the 330px text column, a 64px gap, two phones with a 48px gap and 40px side padding share the width.
  const byWidth = wide ? (window.innerWidth - 80 - 330 - 64 - 48) / 2 / (PHONE_W + 20) : (window.innerWidth - 32) / (PHONE_W + 20)
  // Phones are the priority; hero text stays small (Sandy, Dec 17).
  const SIZE = 1
  return { wide, scale: Math.max(wide ? 0.34 : 0.4, Math.min(1, byHeight, byWidth) * SIZE) }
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
