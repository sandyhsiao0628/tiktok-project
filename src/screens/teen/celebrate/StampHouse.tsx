// The hugging houses on T6 take the colour and face of the stamp each person picked (Sandy, Dec 17).
// Faces are lifted from the stamp SVGs (assets/figma/stamp-N.svg) and turned upright.
import type { JSX } from 'react'

type Look = { top: string; bottom: string; glow: string; face: { cx: number; cy: number; turn: number; el: JSX.Element } }

const INK = '#191919'
const line = { strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, stroke: INK, fill: 'none' }

export const LOOKS: Record<number, Look> = {
  1: { top: '#FF9A3D', bottom: '#FF7300', glow: '#FFB37A', face: { cx: 32.7, cy: 66.5, turn: 12.7, el: <>
    <circle cx="25.6" cy="64.7" r="2.3" fill={INK} /><circle cx="39.8" cy="61.5" r="2.3" fill={INK} />
    <path d="M29.2529 70.5192C33.6449 73.2637 37.2132 72.4399 39.9576 68.0479" {...line} /></> } },
  2: { top: '#2BB4F5', bottom: '#0088D6', glow: '#7ACDF5', face: { cx: 43.9, cy: 24.5, turn: 180, el: <>
    <path d="M53.7227 31.1437L48.6114 27.5894L53.7227 24.035M34.236 31.1437L39.3473 27.5894L34.236 24.035" {...line} />
    <path d="M48.9309 19.1881C45.3104 15.3106 41.69 15.3106 38.0695 19.1881" {...line} /></> } },
  3: { top: '#FF5ADB', bottom: '#E11BB8', glow: '#F7A0E6', face: { cx: 55, cy: 68.5, turn: -12, el: <>
    <path d="M44.3801 60.7164C46.1605 63.7375 48.4783 64.2302 51.3335 62.1944M58.603 63.7395C60.3834 66.7607 62.7012 67.2534 65.5564 65.2175" {...line} />
    <path d="M48.3897 69.8272C52.1061 69.9565 55.6882 70.7179 59.1359 72.1114C57.608 76.1912 55.3691 77.9176 52.4192 77.2906C49.4692 76.6636 48.1261 74.1758 48.3897 69.8272Z" fill={INK} /></> } },
  4: { top: '#FFE000', bottom: '#FFC426', glow: '#FFD33C', face: { cx: 43.5, cy: 74, turn: 0, el: <>
    <circle cx="36.245" cy="68.9" r="2.26" fill={INK} /><circle cx="50.786" cy="68.9" r="2.26" fill={INK} />
    <path d="M42.7075 74.3306C46.3696 74.3306 46.9081 75.2889 44.3231 77.2056C47.339 79.1224 47.0159 80.5067 43.3538 81.3585" {...line} /></> } },
  5: { top: '#2EDB86', bottom: '#00B55F', glow: '#7EE8B4', face: { cx: 54.5, cy: 69, turn: 12, el: <>
    <path d="M46.7272 61.8673L48.5084 64.1014L51.3871 63.8162L49.9772 66.402L50.8874 69.1478L48.122 68.4293L45.8879 70.2105L45.6026 67.3318L43.2628 65.543L46.0086 64.6328L46.7272 61.8673Z" fill={INK} />
    <path d="M60.7885 58.8785L62.5697 61.1126L65.4484 60.8273L64.0385 63.4131L64.9487 66.159L62.1832 65.4404L59.9491 67.2217L59.6638 64.343L57.3241 62.5542L60.0699 61.644L60.7885 58.8785Z" fill={INK} />
    <path d="M50.6807 72.7842C54.4616 71.1097 58.5237 70.2463 62.8671 70.1939C62.7554 74.7899 61.1372 77.42 58.0124 78.0842C55.096 78.7041 52.6521 76.9375 50.6807 72.7842Z" fill={INK} /></> } },
  6: { top: '#9A77FF', bottom: '#6F43E6', glow: '#B9A1FA', face: { cx: 43.5, cy: 72, turn: 0, el: <>
    <path d="M32.6907 67.2007H39.7994M47.2313 67.2007H54.34M39.4763 76.7843H48.2007" {...line} /></> } },
}

const BODY = 'M57.3713 21.5183C51.8839 16.761 48.2257 13.4674 48.2257 9.07601C48.2257 -0.804622 60.2979 -4.46412 68.7118 7.61221C77.1258 -4.46412 89.198 -0.804622 89.198 9.07601C89.198 14.1993 85.1739 17.8588 79.6866 21.5183L133.829 65.4322C137.731 68.6038 137.975 72.1413 134.56 76.0448C131.39 78.9724 127.366 78.1185 122.488 73.4831V128.376C122.488 136.182 118.586 140.086 110.782 140.086H26.2763C18.472 140.086 14.5699 136.182 14.5699 128.376V73.4831C9.69223 78.1185 5.54623 78.9724 2.13187 76.0448C-1.0386 72.1413 -0.67278 68.6038 3.22934 65.4322L57.3713 21.5183Z'
// Where the face sits on the body and how big it is, tuned by eye against the Figma hug frame.
const FACE_X = 68.5, FACE_Y = 92, FACE_SCALE = 2.1

/** Body plus face, drawn in the Figma body's own 137×140 box. `mirror` undoes the flipped right-hand house. */
export function HouseBody({ stamp, mirror = false }: { stamp: number; mirror?: boolean }) {
  const look = LOOKS[stamp] ?? LOOKS[1]
  const { cx, cy, turn, el } = look.face
  const id = `houseGrad${stamp}${mirror ? 'm' : ''}`
  return (
    <svg viewBox="0 0 136.95 140.086" preserveAspectRatio="none" overflow="visible" fill="none"
      style={{ position: 'absolute', display: 'block', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="140.086" gradientUnits="userSpaceOnUse">
          <stop stopColor={look.top} /><stop offset="1" stopColor={look.bottom} />
        </linearGradient>
      </defs>
      <path d={BODY} fill={`url(#${id})`} />
      <g transform={`translate(${FACE_X} ${FACE_Y}) scale(${mirror ? -FACE_SCALE : FACE_SCALE} ${FACE_SCALE}) rotate(${turn}) translate(${-cx} ${-cy})`}>{el}</g>
    </svg>
  )
}

/** The soft glow under each house, in the stamp's colour. */
export function HouseGlow({ stamp, opacity }: { stamp: number; opacity: number }) {
  const c = (LOOKS[stamp] ?? LOOKS[1]).glow
  const id = `houseGlow${stamp}${opacity}`
  return (
    <svg viewBox="0 0 112.629 26.0035" preserveAspectRatio="none" overflow="visible" fill="none"
      style={{ position: 'absolute', display: 'block', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(56.3147 13.0017) scale(56.3147 13.0017)">
          <stop stopColor={c} stopOpacity={opacity} /><stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M56.3147 26.0035C87.4164 26.0035 112.629 20.1824 112.629 13.0017C112.629 5.82108 87.4164 0 56.3147 0C25.2129 0 0 5.82108 0 13.0017C0 20.1824 25.2129 26.0035 56.3147 26.0035Z" fill={`url(#${id})`} />
    </svg>
  )
}
