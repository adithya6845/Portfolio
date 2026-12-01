import { Spark } from "@/components/site/Spark";
import { useEffect } from "react";
import { useLocation } from "wouter";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

export default function NotFound() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <div className="grain flex min-h-screen items-center justify-center bg-ink px-6">
      <div className="relative w-full max-w-lg border border-white/12 bg-ink-2 p-10 text-center">
        <span className="mx-auto grid size-10 place-items-center border border-gold/40 text-gold">
          <Spark className="size-4" strokeWidth={4} />
        </span>
        <div className="mono mt-6 text-[9px] uppercase tracking-[0.22em] text-mist">Error 404</div>
        <h1 className="display mt-3 text-[4.5rem] text-cream">Lost</h1>
        <p className="mx-auto mt-4 max-w-sm text-[14px] leading-relaxed text-mist">
          This page never made it out of the prototype. The work that did ship is one click away.
        </p>
        <button
          type="button"
          onClick={() => setLocation("/")}
          className="mt-8 inline-flex items-center gap-3 bg-gold px-6 py-3 text-[12px] font-semibold tracking-wide text-ink transition-colors hover:bg-gold-soft"
        >
          Back to the portfolio
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
