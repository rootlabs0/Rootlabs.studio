// The Root Labs mark (public/logo.png, traced): a stepped L with a detached corner bracket. Drawn in currentColor so
// it sits white on the dark header and footer. Same geometry as public/favicon.svg.
export function RootLabsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="225 228 630 624" fill="currentColor" aria-hidden className={className}>
      <path d="M225 312H495V582H765V852H225Z" />
      <path d="M585 228H855V498H772V311H585Z" />
    </svg>
  )
}
