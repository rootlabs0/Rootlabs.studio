import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from './projects'

// Projects: every project in one plain line, after the capabilities statement and before the Square Share and RootFlow
// case studies, and the target of the nav's Work links. Dark, on the same 77vw column (88vw on phones) and centred grid
// line as About us and Team: a short heading, then the projects two by two, one per half of the column. Our own
// products link to their case study further down; client work links to the live site.

const LABEL = 'text-xs uppercase tracking-spaced text-paper/45'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      data-snap="start"
      className="relative z-20 flex min-h-svh flex-col justify-center overflow-hidden bg-ink pt-[max(12vh,5rem)] pb-[10vh] text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" />

      <div className="relative mx-auto w-[88vw] md:w-[77vw]">
        {/* Ink backing so the grid line breaks around the heading. */}
        <div className="w-fit bg-ink py-2 pr-6">
          <span className="inline-block rounded-full border border-paper px-3 py-0.5 text-xs font-medium uppercase tracking-spaced-sm">
            Projects
          </span>
          <h2 className="mt-3 text-[clamp(2rem,4.2vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
            What we’ve built
          </h2>
        </div>

        <ul className="mt-[clamp(2rem,6vh,4.5rem)] grid gap-10 md:grid-cols-2 md:gap-x-0 md:gap-y-12">
          {PROJECTS.map((project) => {
            const external = project.href.startsWith('http')
            const Arrow = external ? ArrowUpRight : ArrowDown
            return (
              <li
                key={project.name}
                className="border-t border-line bg-ink pt-6 md:odd:pr-[2vw] md:even:bg-transparent md:even:pl-[2vw]"
              >
                <p className={LABEL}>
                  {project.kind}
                  {project.lead && ` · Led by ${project.lead}`}
                </p>
                <h3 className="mt-3 text-[clamp(1.5rem,2.2vw,2.25rem)] font-semibold leading-none tracking-tight">
                  {project.name}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-paper/65 md:text-base">{project.body}</p>
                <a
                  href={project.href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="hit-area group mt-4 inline-flex items-center gap-1.5 text-sm text-paper/60 transition-colors hover:text-paper"
                >
                  {project.linkLabel}
                  <Arrow
                    aria-hidden
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
