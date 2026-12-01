import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/portfolio";
import { Spark } from "./Spark";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("work");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, y / height) : 0);

      let current = "";
      navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = item.id;
        }
      });
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className="absolute left-0 top-0 h-px origin-left bg-gold transition-transform duration-150"
          style={{ width: "100%", transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-3"
            aria-label="Adithya Kumar — back to top"
          >
            <span className="grid size-9 place-items-center border border-gold/40 bg-gold/5 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
              <Spark className="size-4" strokeWidth={4} />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-[13px] font-semibold tracking-[0.16em]">ADITHYA KUMAR</span>
              <span className="mono mt-1 text-[9px] tracking-[0.22em] text-mist">
                AI · AR/VR · FULL-STACK
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative flex items-baseline gap-2 px-4 py-2 text-[13px] transition-colors duration-300 ${
                    isActive ? "text-cream" : "text-mist hover:text-cream"
                  }`}
                >
                  <span className={`mono text-[9px] ${isActive ? "text-gold" : "text-mist/60"}`}>
                    {item.index}
                  </span>
                  {item.label}
                  <span
                    className={`absolute inset-x-3 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 border border-gold/50 px-5 py-2.5 text-[12px] font-medium tracking-wide text-gold transition-colors duration-300 hover:bg-gold hover:text-ink sm:inline-flex"
            >
              Let's talk
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center border border-white/15 text-cream md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px w-4 bg-current transition-all duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-ink transition-opacity duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex h-full flex-col justify-between pb-10 pt-28">
          <nav className="flex flex-col" aria-label="Mobile sections">
            {navItems.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="group flex items-baseline justify-between border-b border-white/10 py-5 text-left"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="mono text-[10px] text-gold">{item.index}</span>
                  <span className="text-3xl font-medium tracking-tight group-hover:text-gold">
                    {item.label}
                  </span>
                </span>
                <span className="text-mist transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-gold">
                  ↗
                </span>
              </button>
            ))}
          </nav>
          <div className="flex flex-col gap-4">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-mist">
              {profile.location} · {profile.college}
            </p>
            <div className="flex gap-6 text-sm">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-underline text-gold">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline text-gold">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
