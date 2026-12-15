// References from clients: a dark section after Meet the team, on the same 77vw column (88vw on phones) and centred
// grid line. A short heading above one card per client: the quote, then who said it.
//
// TODO(content): none of these quotes exist yet. Each card shows a clearly marked placeholder until its `quote`
// (and, if they agree to be named, `author` and `role`) is filled in with the client's own, approved words.

type Testimonial = {
  client: string
  quote: string | null
  author: string | null
  role: string | null
}

const TESTIMONIALS: Testimonial[] = [
  { client: 'Prosumo', quote: null, author: null, role: null },
  { client: 'Hermanka', quote: null, author: null, role: null },
  { client: 'Jump-Tandem', quote: null, author: null, role: null },
  { client: 'Lomnice', quote: null, author: null, role: null },
]

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-snap="start"
      className="relative z-20 flex min-h-svh flex-col justify-center overflow-hidden bg-ink pt-[max(12vh,5rem)] pb-[12vh] text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" />

      <div className="relative mx-auto w-[88vw] lg:w-[77vw]">
        {/* Ink backing so the grid line breaks around the heading. */}
        <div className="w-fit bg-ink py-2 pr-6">
          <span className="inline-block rounded-full border border-paper px-3 py-0.5 text-xs font-medium uppercase tracking-spaced-sm">
            Testimonials
          </span>
          <h2 className="mt-3 text-[clamp(2rem,4.2vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
            What clients say
          </h2>
        </div>

        <ul className="mt-[4vh] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[2vw]">
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.client}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial: { client, quote, author, role } }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between gap-8 border border-line bg-ink p-6 md:p-7">
      {quote ? (
        <blockquote className="text-[clamp(1.0625rem,1.2vw,1.25rem)] leading-snug text-paper/85">“{quote}”</blockquote>
      ) : (
        // Placeholder until the client's real words are in: marked as such on the page too, never passed off as a quote.
        <p className="text-[clamp(1.0625rem,1.2vw,1.25rem)] leading-snug text-paper/40 italic">
          <span className="mb-3 block w-fit rounded-full border border-dashed border-paper/30 px-2.5 py-0.5 text-[11px] not-italic uppercase tracking-spaced-sm text-paper/50">
            Placeholder
          </span>
          Testimonial from {client} coming soon.
        </p>
      )}
      <figcaption className="border-t border-line pt-4">
        <span className="block text-lg font-semibold tracking-tight">{client}</span>
        {(author || role) && (
          <span className="mt-1 block text-sm text-paper/55">{[author, role].filter(Boolean).join(', ')}</span>
        )}
      </figcaption>
    </figure>
  )
}
