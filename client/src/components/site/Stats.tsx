import { useEffect, useRef, useState } from "react";
import { awardTotals } from "@/data/portfolio";

type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
  format?: "lakh" | "pad";
};

const stats: Stat[] = [
  { value: 12, label: "Hackathon wins", note: "in a single 2026 season" },
  { value: awardTotals.first, format: "pad", label: "First-place finishes", note: "of 12 podiums" },
  { value: awardTotals.cash, prefix: "₹", format: "lakh", label: "Cash prize value", note: "plus ₹20k in credits" },
  { value: 6, format: "pad", label: "Projects shipped", note: "public on GitHub" },
];

function formatValue(stat: Stat, current: number) {
  if (stat.format === "lakh") {
    return `${stat.prefix ?? ""}${(current / 100000).toFixed(2)}L`;
  }
  const rounded = Math.round(current);
  const text = stat.format === "pad" ? String(rounded).padStart(2, "0") : String(rounded);
  return `${text}${stat.suffix ?? ""}`;
}

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}

function StatCell({ stat, index, start }: { stat: Stat; index: number; start: boolean }) {
  const value = useCountUp(stat.value, start, 1400 + index * 160);
  return (
    <div className="group relative border-t border-white/10 px-1 pt-7 md:border-l md:border-t-0 md:px-7 md:pt-0 lg:px-9">
      <span className="mono absolute left-0 top-0 -translate-y-1/2 bg-ink pr-3 text-[9px] uppercase tracking-[0.2em] text-gold/70 md:left-7 md:bg-transparent lg:left-9">
        0{index + 1}
      </span>
      <div className="flex items-baseline">
        <span className="text-[clamp(2.7rem,4.8vw,4.1rem)] font-medium leading-none tracking-[-0.05em] text-cream tabular-nums">
          {formatValue(stat, value)}
        </span>
      </div>
      <div className="mt-4 text-[13px] font-medium text-cream/90">{stat.label}</div>
      <div className="mono mt-1 text-[10px] uppercase tracking-[0.12em] text-mist/70">{stat.note}</div>
      <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full md:bottom-[-1px]" />
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Impact at a glance" className="relative bg-ink">
      <div ref={ref} className="shell grid gap-8 py-14 md:grid-cols-2 md:gap-y-12 lg:grid-cols-4 lg:py-16">
        {stats.map((stat, i) => (
          <StatCell key={stat.label} stat={stat} index={i} start={start} />
        ))}
      </div>
    </section>
  );
}
