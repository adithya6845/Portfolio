import { profile, timeline } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Spark } from "./Spark";

const kindLabel = {
  work: "Experience",
  study: "Education",
  milestone: "Milestone",
} as const;

export function Timeline() {
  return (
    <section id="path" className="relative scroll-mt-20 border-t border-white/10 bg-ink py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            label="The path"
            title={
              <>
                From classroom
                <br />
                <span className="serif normal-case text-gold-soft">to production.</span>
              </>
            }
            aside={
              <p>
                A short CV: one internship writing real software, one very loud hackathon season, and
                a degree that keeps the fundamentals honest.
              </p>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-7">
            {timeline.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 60}>
                <li className="relative grid grid-cols-[auto_1fr] gap-5 pb-10 sm:gap-7">
                  <div className="relative flex flex-col items-center">
                    <span
                      className={`mt-1 grid size-7 shrink-0 place-items-center border ${
                        entry.kind === "work"
                          ? "border-gold bg-gold text-ink"
                          : entry.kind === "milestone"
                            ? "border-gold/60 text-gold"
                            : "border-white/25 text-mist"
                      }`}
                    >
                      {entry.kind === "milestone" ? (
                        <Spark className="size-3" strokeWidth={5} />
                      ) : (
                        <span className="size-1.5 rounded-full bg-current" />
                      )}
                    </span>
                    {index < timeline.length - 1 && (
                      <span className="mt-2 w-px flex-1 bg-gradient-to-b from-white/20 to-white/5" aria-hidden="true" />
                    )}
                  </div>

                  <div className="pb-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="mono text-[10px] uppercase tracking-[0.16em] text-gold/80">
                        {entry.period}
                      </span>
                      <span className="mono text-[9px] uppercase tracking-[0.16em] text-mist/50">
                        {kindLabel[entry.kind]}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-medium tracking-tight text-cream sm:text-2xl">
                      {entry.title}
                    </h3>
                    <div className="mt-1 text-[13px] text-gold-soft/90">{entry.org}</div>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-mist">{entry.detail}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="mono border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-mist/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <aside className="relative border border-white/12 bg-ink-2 p-7 lg:sticky lg:top-28">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Currently</span>
                  <span className="flex items-center gap-2">
                    <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" />
                    <span className="mono text-[9px] uppercase tracking-[0.16em] text-mist">open</span>
                  </span>
                </div>

                <dl className="mt-7 space-y-5">
                  {[
                    { k: "Studying", v: `${profile.degree}, ${profile.year}` },
                    { k: "College", v: profile.college },
                    { k: "Focus", v: "Applied AI · Computer vision · AR/VR" },
                    { k: "Based in", v: profile.location },
                    { k: "Open to", v: "Internships & collaborations" },
                  ].map((row) => (
                    <div key={row.k} className="flex items-baseline justify-between gap-6 border-b border-white/8 pb-4">
                      <dt className="mono text-[9px] uppercase tracking-[0.16em] text-mist/60">{row.k}</dt>
                      <dd className="text-right text-[13px] leading-snug text-cream/90">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <blockquote className="mt-8">
                  <p className="serif text-2xl leading-tight text-gold-soft">
                    “Innovate. Build. Lead.”
                  </p>
                  <footer className="mono mt-3 text-[9px] uppercase tracking-[0.18em] text-mist/60">
                    The order that matters
                  </footer>
                </blockquote>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
