import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  tone?: "dark" | "light";
};

export function SectionHeading({ index, label, title, aside, tone = "dark" }: SectionHeadingProps) {
  const isLight = tone === "light";
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
      <div>
        <div className="flex items-center gap-4">
          <span className={`mono text-[10px] tracking-[0.22em] ${isLight ? "text-gold-deep" : "text-gold"}`}>
            {index}
          </span>
          <span className={`h-px w-10 ${isLight ? "bg-ink/25" : "bg-gold/40"}`} />
          <span
            className={`mono text-[10px] uppercase tracking-[0.22em] ${
              isLight ? "text-ink/60" : "text-mist"
            }`}
          >
            {label}
          </span>
        </div>
        <h2 className={`h-section mt-6 ${isLight ? "text-ink" : "text-cream"}`}>{title}</h2>
      </div>
      {aside ? (
        <div className={`max-w-md text-[14px] leading-relaxed lg:justify-self-end ${isLight ? "text-ink/65" : "text-mist"}`}>
          {aside}
        </div>
      ) : null}
    </div>
  );
}
