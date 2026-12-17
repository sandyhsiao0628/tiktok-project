import styles from './Hotspot.module.css'

/** Invisible, keyboard-reachable tap area over a flat Figma screenshot (P1 to P3). */
export function Hotspot({ label, onClick, x, y, w, h, radius = 8 }: {
  label: string; onClick: () => void; x: number; y: number; w: number; h: number; radius?: number
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={styles.hotspot}
      style={{ left: x, top: y, width: w, height: h, borderRadius: radius }}
      onClick={onClick}
    />
  )
}
