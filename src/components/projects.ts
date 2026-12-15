// The studio's projects, for the Projects section: one plain-words line each, so a stranger gets every project in
// one read. Facts come from the owner's brief (Adrian, Dec 2026) and, for Square Share, from its own copy on this
// page (SquareShareIntro, squareshare/data.ts). Lines that are inferred rather than stated are marked TODO(guess):
// Adrian to confirm them.

export type Project = {
  name: string
  /** What it is to us, e.g. our own product or a site built for a client. */
  kind: string
  /** Who on the team leads it, when known. */
  lead?: string
  body: string
  /** In-page section for our own products, the live site for client work. */
  href: string
  linkLabel: string
}

export const PROJECTS: Project[] = [
  {
    name: 'RootFlow',
    kind: 'Our product',
    lead: 'David',
    body: 'AI automation for businesses: chatbots, voice bots, AI assistants and AI receptionists. We connect the tools you already use, build the system and look after it every month.',
    href: '#work',
    linkLabel: 'More below',
  },
  {
    name: 'Square Share',
    kind: 'Our product',
    lead: 'Adrian',
    body: 'A platform for people who sell online. Put a store or a one-line buy button on any website, take payments with Stripe and run it all from one dashboard.',
    href: '#squareshare',
    linkLabel: 'More below',
  },
  {
    name: 'Prosumo',
    kind: 'Client website',
    body: 'Website for a Czech energy-tech company, in Czech and English. Their cloud platform uses AI to predict solar output, spot panel problems, balance energy use and sell a site’s energy flexibility to the grid.',
    href: 'https://prosumo.eu',
    linkLabel: 'prosumo.eu',
  },
  {
    name: 'Chalupa Heřmanka',
    // TODO(guess): "Client website". The brief only says we built it; Adrian to confirm it was client work.
    kind: 'Client website',
    body: 'Website for a holiday cottage.',
    href: 'https://chalupahermanka.cz',
    linkLabel: 'chalupahermanka.cz',
  },
]
