import { useEffect, useState } from 'react'
import { PHONE_H, PHONE_W } from './Phone'

/** Scale so the phone plus the page header fits the window height (nothing cut off at 1280 × 720). */
export function useFitScale(reserved: number) {
  const calc = () =>
    Math.min(1, Math.max(0.4, Math.min((window.innerHeight - reserved) / (PHONE_H + 20), (window.innerWidth - 32) / (PHONE_W + 20))))
  const [scale, setScale] = useState(calc)
  const [wide, setWide] = useState(() => window.innerWidth >= 900)
  useEffect(() => {
    const onResize = () => {
      setScale(calc())
      setWide(window.innerWidth >= 900)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  })
  return { scale, wide }
}
