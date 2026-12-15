import { TESTIMONIALS } from './testimonials'

// Client references, after Meet the team. Dark, on the same 77vw column (88vw on phones) and centred grid line as
// About us, Team and Contact: a short heading, then the quotes two by two, one per half of the column.
//
// Only references with a quote are shown, and the whole section is left out until there is at least one, so the
// placeholders in testimonials.ts can never reach the page.

export function TestimonialsSection() {
  const quotes = TESTIMONIALS.filter((t) => t.quote.trim())
  if (quotes.length === 0) return null

  return (
    <section
      id="testimonials"
      data-snap="start"
      className="relative z-20 flex min-h-svh flex-col justify-center overflow-hidden bg-ink pt-[max(12vh,5rem)] pb-[10vh] text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" />

      <div className="relative mx-auto w-[88vw] md:w-[77vw]">
        {/* Ink backing so the grid line breaks around the heading. */}
        <div className="w-fit bg-ink py-2 pr-6">
          <span className="inline-block rounded-full border border-paper px-3 py-0.5 text-xs font-medium uppercase tracking-spaced-sm">
            References
          </span>
          <h2 className="mt-3 text-[clamp(2rem,4.2vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
            What clients say
          </h2>
        </div>

        <ul className="mt-[clamp(2rem,6vh,4.5rem)] grid gap-10 md:grid-cols-2 md:gap-x-0 md:gap-y-12">
          {quotes.map((t) => (
            <li key={t.client} className="border-t border-line bg-ink pt-6 md:odd:pr-[2vw] md:even:bg-transparent md:even:pl-[2vw]">
              <figure>
                <blockquote className="text-[clamp(1.125rem,1.6vw,1.625rem)] leading-snug tracking-tight text-paper/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-paper/50">
                  {t.person && <span className="text-paper">{t.person} · </span>}
                  {[t.role, t.client].filter(Boolean).join(' · ')}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
