import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Load and decode every screen image up front, so screens (Sam's dashboard especially)
// don't pop in or jump while their images arrive.
const images = import.meta.glob('./assets/**/*.{png,svg}', { eager: true, query: '?url', import: 'default' })
const keep: HTMLImageElement[] = []
for (const url of Object.values(images) as string[]) {
  const img = new Image()
  img.src = url
  keep.push(img)
  img.decode?.().catch(() => {})
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
