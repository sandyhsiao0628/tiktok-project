import { useEffect, useState } from 'react'
import { PHONE_H, PHONE_W } from './Phone'

const WIDE = 900 // FR-1 / FR-2 breakpoint

function measure() {
  const wide = window.innerWidth >= WIDE
  // Room taken by the page header, phone label and padding.
  const reserved = wide ? 218 : 500
  const byHeight = (window.innerHeight - reserved) / (PHONE_H + 20)
  // Wide: two phones, the 260px guide, two 48px gaps and 80px side padding share the width.
  const byWidth = wide ? (window.innerWidth - 160 - 260 - 96) / 2 / (PHONE_W + 20) : (window.innerWidth - 32) / (PHONE_W + 20)
  return { wide, scale: Math.min(1, Math.max(0.4, Math.min(byHeight, byWidth))) }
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
