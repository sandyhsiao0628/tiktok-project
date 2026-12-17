import s1 from '../assets/figma/stamp-1.svg'
import s2 from '../assets/figma/stamp-2.svg'
import s3 from '../assets/figma/stamp-3.svg'
import s4 from '../assets/figma/stamp-4.svg'
import s5 from '../assets/figma/stamp-5.svg'
import s6 from '../assets/figma/stamp-6.svg'

const SRC: Record<number, string> = { 1: s1, 2: s2, 3: s3, 4: s4, 5: s5, 6: s6 }

export function StampImage({ id, size = 88, className }: { id: number; size?: number; className?: string }) {
  return <img src={SRC[id]} width={size} height={size} alt="" className={className} draggable={false} />
}
