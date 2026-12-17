import welcomeImg from '../assets/figma/header-welcome.png'
import pactImg from '../assets/figma/header-pact.png'
import teenImg from '../assets/figma/header-teen.png'
import teenPactImg from '../assets/figma/header-teen-pact.png'
import teenStampImg from '../assets/figma/header-teen-stamp.png'
import s from './ui.module.css'

/**
 * Top of the pact screens. Figma uses a header screenshot whose title ("Filter keywords")
 * is covered by a box, so we do the same and draw our own title.
 */
export function PhoneHeader({ variant, title, onBack }: { variant: 'welcome' | 'welcomeTeen' | 'pact' | 'pactTeen' | 'stampTeen' | 'celebrateTeen'; title?: string; onBack: () => void }) {
  const welcome = variant === 'welcome' || variant === 'welcomeTeen' || variant === 'celebrateTeen'
  return (
    <div className={s.header} style={{ background: welcome ? '#fff' : 'var(--screen-bg)' }}>
      <img src={{ welcome: welcomeImg, welcomeTeen: teenImg, pact: pactImg, pactTeen: teenPactImg, stampTeen: teenStampImg, celebrateTeen: teenImg }[variant]} alt="" style={{ left: welcome ? 0 : -1 }} />
      <div className={s.headerCover}
        style={welcome ? { left: 136, top: 67, width: 130, background: '#fff' } : { left: 74, top: 70, width: 270, background: 'var(--screen-bg)' }} />
      {title && <h3 className={s.headerTitle}>{title}</h3>}
      <button type="button" className={s.back} aria-label="Back" onClick={onBack} />
    </div>
  )
}
