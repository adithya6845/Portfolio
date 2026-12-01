import { profile, projects, type Project } from "@/data/portfolio";
import { ProjectGlyph } from "./ProjectGlyph";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="group/visual relative overflow-hidden border border-white/12 bg-gradient-to-br from-ink-3 via-ink-2 to-ink">
      <div className="hairline-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 size-64 rounded-full opacity-40 blur-3xl"
        style={{ background: `radial-gradient(circle, ${project.accent}55, transparent 70%)` }}
        aria-hidden="true"
      />
      <div className="relative flex aspect-[4/3] flex-col p-5 sm:p-6">
        <div className="mono flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-mist/70">
          <span>AK/{project.year}/{project.index}</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full" style={{ background: project.accent }} />
            live build
          </span>
        </div>

        <div className="grid flex-1 place-items-center py-2">
          <ProjectGlyph
            variant={project.id}
            className="h-[92%] w-[94%] text-gold transition-transform duration-700 ease-out group-hover/visual:scale-[1.04]"
          />
        </div>

        <div className="mono flex items-end justify-between text-[9px] uppercase tracking-[0.18em] text-mist/70">
          <span className="text-gold/80">{project.stack[0]}</span>
          <span>fig. {project.index}</span>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-2 select-none text-[8rem] font-semibold leading-none tracking-tighter text-white/[0.035] sm:text-[10rem]"
      >
        {project.index}
      </span>
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="group grid gap-8 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className={`lg:col-span-6 ${flipped ? "lg:order-2" : ""}`}>
          <ProjectVisual project={project} />
        </div>

        <div className={`flex flex-col justify-center lg:col-span-6 ${flipped ? "lg:order-1" : ""}`}>
          <div className="flex items-center gap-4">
            <span className="mono text-[10px] tracking-[0.22em] text-gold">{project.index}</span>
            <span className="h-px w-8 bg-gold/40" />
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-mist">{project.year}</span>
          </div>

          <h3 className="mt-4 text-[2rem] font-medium leading-none tracking-[-0.03em] text-cream transition-colors duration-300 group-hover:text-gold-soft sm:text-[2.5rem]">
            {project.title}
          </h3>
          <p className="mono mt-3 text-[10px] uppercase tracking-[0.2em] text-gold/80">{project.kicker}</p>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-mist">{project.summary}</p>

          <ul className="mt-6 space-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[13px] leading-relaxed text-cream/80">
                <span aria-hidden="true" className="mt-[3px] text-gold">
                  +
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="mono border border-white/12 px-2.5 py-1 text-[10px] tracking-wide text-mist transition-colors duration-300 group-hover:border-gold/25 group-hover:text-cream/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="link-underline mt-7 w-fit text-[13px] font-medium text-gold"
            aria-label={`View ${project.title} source on GitHub`}
          >
            View source on GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-20 bg-ink py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title={
              <>
                Six systems,
                <br />
                <span className="serif normal-case text-gold-soft">actually shipped.</span>
              </>
            }
            aside={
              <>
                <p>
                  No concept decks. Each of these runs — a menu you can hold in AR, a camera that
                  understands a zone, a patient twin you can query.
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline mt-5 inline-flex text-[12px] font-medium text-gold"
                >
                  All repositories on GitHub
                  <span aria-hidden="true">↗</span>
                </a>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 lg:mt-16">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="border-t border-white/10" />
      </div>
    </section>
  );
}
