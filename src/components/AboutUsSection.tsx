import { ArrowRight } from 'lucide-react'
import { BRAND } from './contact'
import { TEAM } from './team'

// About us: who the studio is, after About's statement and before Meet the team, and the target of the nav's About
// links. Dark, on the same 77vw column (88vw on phones) and centred grid line as Team and Contact: the heading fills
// the left half and the intro hangs off the grid line beside it; below, what the studio builds and who is on the
// team, one half each.
//
// Every line is something the page already says (the hero's lead, the capabilities statement, Square Share's and
// RootFlow's own copy, the team cards), so this section makes no claims of its own. Change the source copy first.

const LABEL = 'text-xs uppercase tracking-spaced text-paper/45'

const PROJECTS = [
  {
    name: 'Square Share',
    href: '#squareshare',
    body: 'Start taking payments anywhere people find you. Run it all from one dashboard.',
  },
  {
    name: 'RootFlow',
    href: '#work',
    body: 'Our systems studio. It takes over the office routine: back office, monitoring, integrations and reporting.',
  },
]

export function AboutUsSection() {
  return (
    <section
      id="about"
      data-snap="start"
      className="relative z-20 flex min-h-svh flex-col justify-center overflow-hidden bg-ink pt-[max(12vh,5rem)] pb-[10vh] text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" />

      <div className="relative mx-auto w-[88vw] md:w-[77vw]">
        {/* Two halves of the centred column, so the grid line runs between heading and intro. */}
        <div className="grid items-end gap-5 md:grid-cols-2 md:gap-0">
          {/* Ink backing so the grid line breaks around the heading where they cross (phones). */}
          <div className="w-fit bg-ink py-2 pr-6">
            <span className="inline-block rounded-full border border-paper px-3 py-0.5 text-xs font-medium uppercase tracking-spaced-sm">
              About us
            </span>
            <h2 className="mt-3 max-w-[12em] text-[clamp(2rem,4.2vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
              Design, engineering and motion, rooted in craft.
            </h2>
          </div>

          <p className="max-w-[34ch] bg-ink py-1 text-[clamp(1.0625rem,1.35vw,1.3125rem)] leading-snug text-paper/60 md:mb-[0.6vw] md:bg-transparent md:pl-[2vw]">
            {BRAND} exists to make the hard stuff easy. We modernize your digital operations in one place: AI
            automations, modular infrastructure and a network of innovators who actually get it.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,8vh,5.5rem)] grid gap-10 md:grid-cols-2 md:gap-0">
          <div className="border-t border-line bg-ink pt-6 md:pr-[2vw]">
            <h3 className={LABEL}>What we build</h3>
            <ul className="mt-5 space-y-5">
              {PROJECTS.map((project) => (
                <li key={project.name}>
                  <a href={project.href} className="group inline-flex items-center gap-2 text-lg font-semibold tracking-tight md:text-xl">
                    {project.name}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-paper/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-paper"
                      strokeWidth={1.75}
                    />
                  </a>
                  <p className="mt-1 max-w-[44ch] text-[15px] leading-relaxed text-paper/60">{project.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line bg-ink pt-6 md:bg-transparent md:pl-[2vw]">
            <h3 className={LABEL}>Who we are</h3>
            <ul className="mt-5 space-y-3">
              {TEAM.map((member) => (
                <li key={member.handle} className="flex items-baseline gap-3 text-lg tracking-tight md:text-xl">
                  <span className="font-semibold">{member.name}</span>
                  {member.title && <span className="text-[15px] text-paper/50">{member.title}</span>}
                </li>
              ))}
            </ul>
            <a
              href="#team"
              className="group mt-6 inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-paper"
            >
              Meet the team
              <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
