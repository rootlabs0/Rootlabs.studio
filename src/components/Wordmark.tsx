import { BRAND } from './contact'

// The Root Labs logo, for the header and the footer: the brand name set in type. The studio has no logo file of its
// own yet (public/logo.png is Square Share's mark), so the name itself is the mark until one exists.
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <a href="#top" aria-label={`${BRAND}, back to top`} className={`hit-area font-semibold tracking-tight ${className}`}>
      {BRAND}
    </a>
  )
}
