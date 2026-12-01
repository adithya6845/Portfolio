import { useEffect, useMemo, useState } from "react";
import { awardTotals, awards, type Award } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Spark } from "./Spark";

const filters = [
  { id: "all", label: "All", count: awards.length },
  { id: "1", label: "First", count: awardTotals.first },
  { id: "2", label: "Second", count: awardTotals.second },
  { id: "3", label: "Third", count: awardTotals.third },
] as const;

type FilterId = (typeof filters)[number]["id"];

const placeLabel = { 1: "1st", 2: "2nd", 3: "3rd" } as const;

function PlaceBadge({ place }: { place: Award["place"] }) {
  const isFirst = place === 1;
  return (
    <span
      className={`mono inline-flex w-[3.2rem] items-center justify-center gap-1 border px-1 py-1.5 text-[10px] uppercase tracking-[0.08em] ${
        isFirst ? "border-ink bg-ink text-gold" : "border-ink/25 text-ink/65"
      }`}
    >
      {isFirst && <Spark className="size-2" strokeWidth={6} />}
      {placeLabel[place]}
    </span>
  );
}

function LedgerRow({ award, position }: { award: Award; position: number }) {
  return (
    <li className="group grid grid-cols-[2rem_3.6rem_1fr] items-center gap-x-3 gap-y-1 border-b border-ink/12 py-4 transition-colors duration-300 hover:bg-ink/[0.035] md:grid-cols-[2rem_3.8rem_1.5fr_1.25fr_auto] md:gap-x-5 md:py-5">
      <span className="mono text-[10px] text-ink/35">{String(position).padStart(2, "0")}</span>
      <PlaceBadge place={award.place} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[14px] font-medium leading-snug tracking-tight text-ink">{award.event}</span>
          {award.track && (
            <span className="mono text-[9px] uppercase tracking-[0.1em] text-ink/45">· {award.track}</span>
          )}
        </div>
        <div className="mono mt-1 text-[10px] leading-snug text-ink/50 md:hidden">{award.host}</div>
      </div>
      <div className="mono hidden text-[10px] leading-snug text-ink/50 md:block">{award.host}</div>
      <div className="col-start-3 row-start-2 text-left md:col-start-auto md:row-start-auto md:text-right">
        <div className="text-[13px] font-medium tabular-nums text-ink">{award.prize}</div>
        {award.prizeNote && (
          <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.06em] text-ink/45">{award.prizeNote}</div>
        )}
      </div>
    </li>
  );
}

function PosterLightbox({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-[70] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Adithya Kumar — 12x hackathon winner award poster"
      onClick={onClose}
    >
      <div className="relative max-h-full w-full max-w-[560px]" onClick={(event) => event.stopPropagation()}>
        <img
          src="/images/adithya-awards.webp"
          alt="Award poster listing Adithya Kumar's twelve hackathon wins, placements and prizes"
          className="max-h-[82vh] w-full border border-white/15 object-contain"
        />
        <div className="mt-4 flex items-center justify-between">
          <span className="mono text-[9px] uppercase tracking-[0.2em] text-mist">
            The 2026 season, on one wall
          </span>
          <button
            type="button"
            onClick={onClose}
            className="mono border border-white/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-cream hover:border-gold hover:text-gold"
          >
            Close ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export function Achievements() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [posterOpen, setPosterOpen] = useState(false);

  const visible = useMemo(
    () => (filter === "all" ? awards : awards.filter((award) => String(award.place) === filter)),
    [filter],
  );

  return (
    <section id="wins" className="relative scroll-mt-20 overflow-hidden bg-paper py-20 text-ink lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 size-[520px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(233,180,76,0.35), transparent 70%)" }}
      />
      <div className="shell relative">
        <Reveal>
          <SectionHeading
            tone="light"
            index="02"
            label="The ledger"
            title={
              <>
                Twelve podiums.
                <br />
                <span className="serif normal-case text-gold-deep">One season.</span>
              </>
            }
            aside={
              <p>
                Every win from 2026, in one place — agentic AI, healthcare, AR, security and startup
                pitching. Four first places, six second places, two third places, and ₹1.17 lakh in
                cash prizes.
              </p>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by placement">
                {filters.map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      aria-pressed={active}
                      className={`mono inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                        active
                          ? "border-ink bg-ink text-gold"
                          : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span className={active ? "text-gold/70" : "text-ink/40"}>{String(item.count).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mono mt-8 hidden grid-cols-[2rem_3.8rem_1.5fr_1.25fr_auto] gap-x-5 border-b border-ink/30 pb-3 text-[9px] uppercase tracking-[0.18em] text-ink/40 md:grid">
                <span>#</span>
                <span>Result</span>
                <span>Event</span>
                <span>Host</span>
                <span className="text-right">Prize</span>
              </div>

              <ul aria-live="polite">
                {visible.map((award, i) => (
                  <LedgerRow key={`${award.event}-${award.place}`} award={award} position={i + 1} />
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-6 border border-ink/15 p-5 sm:grid-cols-4 sm:p-6">
                {[
                  { v: "12", l: "Podium finishes" },
                  { v: "₹1,17,500", l: "Cash prizes" },
                  { v: "₹20,000", l: "In credits" },
                  { v: "02", l: "Arduino Uno Q boards" },
                ].map((item) => (
                  <div key={item.l}>
                    <div className="text-xl font-medium tracking-tight text-ink">{item.v}</div>
                    <div className="mono mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/45">{item.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={120}>
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="group relative block w-full border border-ink/15 bg-ink p-3 text-left"
                aria-label="Expand the award poster"
              >
                <div className="overflow-hidden">
                  <img
                    src="/images/adithya-awards.webp"
                    alt="Poster celebrating Adithya Kumar as a 12x hackathon winner"
                    loading="lazy"
                    className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between px-1 pb-0.5 pt-3">
                  <span className="mono text-[9px] uppercase tracking-[0.16em] text-cream/60">
                    Artifact — 12× poster
                  </span>
                  <span className="mono text-[9px] uppercase tracking-[0.16em] text-gold">Expand ⤢</span>
                </div>
              </button>
              <p className="mono mt-4 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-ink/40">
                “Dream, build, achieve” — the wall at AMC Engineering College.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <PosterLightbox open={posterOpen} onClose={() => setPosterOpen(false)} />
    </section>
  );
}
