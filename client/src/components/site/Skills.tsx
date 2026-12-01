import { skillGroups } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="toolkit" className="relative scroll-mt-20 border-t border-white/10 bg-ink py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            label="Toolkit"
            title={
              <>
                The stack behind
                <br />
                <span className="serif normal-case text-gold-soft">the wins.</span>
              </>
            }
            aside={
              <p>
                Full-stack by training, computer-vision and AR by obsession. I pick the tool that
                gets a working demo in front of a judge — then harden it.
              </p>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden border border-white/12 bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 50} className="h-full">
              <div className="group relative flex h-full flex-col bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 lg:p-7">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[15px] font-medium tracking-tight text-cream">{group.label}</h3>
                  <span className="mono text-[9px] text-mist/40">0{index + 1}</span>
                </div>
                <span className="mt-4 h-px w-8 bg-gold/50 transition-all duration-500 group-hover:w-16" />
                <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="mono border border-white/10 px-2.5 py-1 text-[10.5px] leading-none text-mist transition-colors duration-300 group-hover:border-white/20 group-hover:text-cream/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mono mt-6 text-[9px] uppercase tracking-[0.16em] text-mist/40">
            Also comfortable with · Git workflows · API design · rapid prototyping · demo-day pressure
          </p>
        </Reveal>
      </div>
    </section>
  );
}
