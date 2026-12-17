// Small outline lock for the privacy note, drawn in the text colour (replaces the 🔒 emoji).
export function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"
      style={{ verticalAlign: '-2px', marginRight: 4 }}>
      <rect x="3" y="7" width="10" height="7.5" rx="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.25 7V5a2.75 2.75 0 0 1 5.5 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
