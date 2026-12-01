import { marqueeWords, profile } from "@/data/portfolio";
import { Spark } from "./Spark";

function WinnerSeal() {
  return (
    <div className="absolute -left-6 -top-7 z-20 size-[112px] sm:-left-9 sm:-top-9 sm:size-[132px]">
      <div className="absolute inset-0 rounded-full bg-ink/90 backdrop-blur-sm" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path
            id="winner-ring"
            d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
          />
        </defs>
        <circle cx="100" cy="100" r="94" fill="none" stroke="rgba(233,180,76,0.55)" strokeWidth="1" />
        <text
          fill="#E9B44C"
          fontSize="12.5"
          letterSpacing="6.2"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          <textPath href="#winner-ring" startOffset="0%">
            12× HACKATHON WINNER · AI · AR/VR · FULL-STACK ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="serif text-[2rem] leading-none text-gold-soft sm:text-[2.4rem]">12×</div>
          <div className="mono mt-1 text-[7px] uppercase tracking-[0.2em] text-mist">wins</div>
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative mt-16 overflow-hidden border-y border-white/10 bg-ink-2/60 py-4 lg:mt-20">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center gap-8">
            <span className="mono text-[11px] uppercase tracking-[0.24em] text-mist">{word}</span>
            <Spark className="size-2.5 text-gold/70" strokeWidth={5} />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="hairline-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_60%_20%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="glow-gold absolute -right-52 -top-56 size-[760px] opacity-80 blur-3xl"
      />

      <div className="shell relative">
        <div className="grid items-center gap-14 pb-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:pb-20">
          <div className="animate-rise">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2.5 border border-white/12 bg-white/[0.03] px-3 py-1.5">
                <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" />
                <span className="mono text-[10px] uppercase tracking-[0.18em] text-cream/80">
                  Open to internships
                </span>
              </span>
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-mist">
                {profile.location}
              </span>
            </div>

            <h1 className="display mt-8 text-[clamp(3.6rem,10.5vw,8.2rem)]">
              <span className="block text-cream">Adithya</span>
              <span className="serif block normal-case text-gold-soft">Kumar</span>
            </h1>

            <div className="mt-7 flex items-center gap-3">
              <Spark className="size-4 shrink-0 text-gold" strokeWidth={4} />
              <p className="text-lg font-medium tracking-tight text-cream sm:text-xl">
                AI &amp; AR/VR engineer · Full-stack builder
              </p>
            </div>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">
              Third-year Computer Science (AI &amp; ML) student at AMC Engineering College, Bengaluru.
              I turn prototypes into systems people can actually use — WebAR menus, AI surveillance,
              digital-twin healthcare — then take them to hackathons and come home with the trophy.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-[13px] font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-gold-soft"
              >
                Explore selected work
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-white/20 px-6 py-3.5 text-[13px] font-medium tracking-wide text-cream transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                Connect on LinkedIn
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {[
                { k: "Currently", v: "CSE (AI & ML), 3rd year" },
                { k: "Last role", v: "Engineer Intern, Vayu Aarambh" },
                { k: "Based in", v: "Bengaluru, India" },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="mono text-[9px] uppercase tracking-[0.2em] text-gold/80">{item.k}</dt>
                  <dd className="mt-2 text-[12px] leading-snug text-cream/85">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade relative mx-auto w-full max-w-[430px] [animation-delay:250ms] lg:mx-0 lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-3 border border-gold/15 sm:-inset-5" />
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-white/10" aria-hidden="true" />

            <div className="relative rotate-[-2deg] border border-cream/25 bg-paper p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:rotate-0">
              <img
                src="/images/adithya-portrait.webp"
                alt="Adithya Kumar standing in a navy blazer in front of an orange asterisk installation"
                width={1034}
                height={1128}
                className="aspect-[11/12] w-full object-cover"
                fetchPriority="high"
              />
              <div className="flex items-center justify-between px-1 pb-0.5 pt-3">
                <span className="mono text-[9px] uppercase tracking-[0.2em] text-ink/55">
                  Fig. 01 — Bengaluru
                </span>
                <span className="mono text-[9px] uppercase tracking-[0.2em] text-ink/55">2026</span>
              </div>
            </div>

            <WinnerSeal />

            <div className="absolute -bottom-6 -right-2 z-20 rotate-[2deg] border border-gold/40 bg-ink px-4 py-3 sm:-right-6">
              <div className="mono text-[8px] uppercase tracking-[0.22em] text-mist">Dream · Build</div>
              <div className="serif text-lg leading-tight text-gold-soft">Achieve.</div>
            </div>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
