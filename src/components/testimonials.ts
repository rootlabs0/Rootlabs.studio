// Client references for the Testimonials section, one entry per client.
//
// TODO(content): every quote below is still missing. Fill in `quote`, `person` and `role` with the client's real
// words and the name and role of the person who gave them, exactly as approved by the client. Only entries with a
// quote are shown, and the section stays hidden until at least one has one, so nothing made up can go live.

export type Testimonial = {
  /** The client's company or project name. */
  client: string
  /** Their words, verbatim. Leave empty until approved. */
  quote: string
  /** Who said it. */
  person: string
  /** Their role at the client. */
  role: string
}

export const TESTIMONIALS: Testimonial[] = [
  { client: 'Prosumo', quote: '', person: '', role: '' }, // TODO(content): quote, person, role
  { client: 'Hermanka', quote: '', person: '', role: '' }, // TODO(content): quote, person, role
  { client: 'Jump-Tandem', quote: '', person: '', role: '' }, // TODO(content): quote, person, role
  { client: 'Lomnice', quote: '', person: '', role: '' }, // TODO(content): quote, person, role
]
