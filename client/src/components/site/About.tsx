import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const values = [
  {
    title: "Ship over slide",
    detail: "If it doesn't run in front of someone, it doesn't count yet.",
  },
  {
    title: "Demo over deck",
    detail: "Build the smallest version that proves the idea — then make it real.",
  },
  {
    title: "Constraints are the brief",
    detail: "36 hours and a laptop is a feature, not a limitation.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="glow-gold pointer-events-none absolute -bottom-40 left-1/4 size-[600px] opacity-50 blur-3xl"
      />
      <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="mono text-[10px] tracking-[0.22em] text-gold">05</span>
              <span className="h-px w-10 bg-gold/40" />
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-mist">Profile</span>
            </div>

            <figure className="relative mt-8 w-full max-w-[380px]">
              <div aria-hidden="true" className="absolute -inset-2 border border-gold/15" />
              <div className="relative rotate-[1.5deg] border border-cream/20 bg-paper p-2">
                <img
                  src="/images/adithya-portrait.webp"
                  alt="Adithya Kumar, photographed in Bengaluru"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_18%]"
                />
              </div>
              <figcaption className="mono mt-4 flex justify-between text-[9px] uppercase tracking-[0.16em] text-mist/50">
                <span>Bengaluru, IN</span>
                <span>2026</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={80}>
            <p className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.02em] text-cream">
              <span className="serif normal-case text-gold-soft">Dream it. Build it. Achieve it.</span>{" "}
              In that order — I don't skip the middle step.
            </p>
          </Reveal>

          <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-relaxed text-mist">
            <Reveal delay={120}>
              <p>
                I'm a third-year Computer Science (AI &amp; ML) student at AMC Engineering College,
                Bengaluru. My work sits where applied AI meets an interface people can actually touch:
                a WebAR plate on a restaurant table, a camera that understands a restricted zone, a
                patient twin that answers “what happens if I change this?”
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                In 2026 I collected twelve podium finishes — four first places,
                six second places and two third places, plus ₹1.17 lakh in prize money. Those weekends
                taught me more about scoping, pitching and shipping under pressure than any single
                course could.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p>
                Outside the clock, I've worked as a full-stack engineer intern at Vayu Aarambh
                Innovations, building production features with React, Node.js and MongoDB. I'm now
                looking for internships and collaborations where AI, AR/VR and product engineering meet.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={240 + i * 60} className="h-full">
                <div className="flex h-full flex-col bg-ink p-5">
                  <span className="mono text-[9px] text-gold/70">0{i + 1}</span>
                  <h3 className="mt-3 text-[13px] font-medium text-cream">{value.title}</h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-mist/80">{value.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <p className="mono mt-8 text-[10px] uppercase tracking-[0.16em] text-mist/40">
              {profile.college} · {profile.degree} · 2024 — 2028
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
