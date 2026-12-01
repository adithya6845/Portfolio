import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Spark } from "./Spark";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="glow-gold pointer-events-none absolute -top-40 right-0 size-[680px] opacity-70 blur-3xl"
      />
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="mono text-[10px] tracking-[0.22em] text-gold">06</span>
              <span className="h-px w-10 bg-gold/40" />
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-mist">Contact</span>
            </div>

            <h2 className="mt-6 text-[clamp(2.6rem,6.6vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.04em] text-cream">
              Have a problem
              <br />
              <span className="serif normal-case text-gold-soft">worth 36 hours?</span>
            </h2>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-mist">
              I'm looking for internships, research collaborations and teams building at the edge of
              AI, AR/VR and product. If it needs to exist by Friday, that's my favourite kind of brief.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-[13px] font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-gold-soft"
              >
                Message me on LinkedIn
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-white/20 px-6 py-3.5 text-[13px] font-medium tracking-wide text-cream transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                github.com/{profile.githubHandle}
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-white/12 bg-ink-2 p-6 lg:p-7">
              <div className="flex items-center justify-between">
                <span className="eyebrow">At a glance</span>
                <Spark className="size-4 text-gold" strokeWidth={4} />
              </div>
              <dl className="mt-6 space-y-4">
                {[
                  { k: "Location", v: profile.location },
                  { k: "Studying", v: `${profile.degree}, ${profile.college}` },
                  { k: "Status", v: "Open to internships" },
                  { k: "Focus", v: "AI · AR/VR · Full-stack" },
                ].map((row) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-5 border-b border-white/8 pb-3">
                    <dt className="mono text-[9px] uppercase tracking-[0.16em] text-mist/60">{row.k}</dt>
                    <dd className="text-right text-[12.5px] leading-snug text-cream/90">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mono mt-6 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-signal/80">
                <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" />
                Replies fastest on LinkedIn
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="shell relative z-10 flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center border border-gold/40 text-gold">
            <Spark className="size-3.5" strokeWidth={4} />
          </span>
          <span className="mono text-[9px] uppercase tracking-[0.18em] text-mist/60">
            © 2026 {profile.name} · Bengaluru, IN
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="mono link-underline text-[10px] uppercase tracking-[0.16em] text-mist hover:text-gold">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="mono link-underline text-[10px] uppercase tracking-[0.16em] text-mist hover:text-gold">
            GitHub
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mono inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="relative select-none overflow-hidden">
        <div className="shell">
          <div
            className="translate-y-[16%] whitespace-nowrap text-center text-[clamp(2.4rem,9.2vw,8.4rem)] font-semibold uppercase leading-[0.8] tracking-[-0.05em] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(242,236,225,0.16)" }}
          >
            Adithya Kumar
          </div>
        </div>
      </div>
    </footer>
  );
}
