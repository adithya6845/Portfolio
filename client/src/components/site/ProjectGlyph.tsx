type GlyphProps = {
  variant: string;
  className?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/**
 * Code-drawn schematics — one per project. Deliberately diagrammatic rather
 * than photographic: these are systems, not stock imagery.
 */
export function ProjectGlyph({ variant, className = "" }: GlyphProps) {
  return (
    <svg viewBox="0 0 360 270" className={className} aria-hidden="true">
      {variant === "arbites" && (
        <g {...stroke}>
          {/* table plane */}
          <ellipse cx="180" cy="212" rx="112" ry="26" strokeOpacity="0.5" />
          <ellipse cx="180" cy="212" rx="74" ry="17" strokeOpacity="0.22" strokeDasharray="3 6" />
          {/* floating dish */}
          <path d="M124 156 A56 56 0 0 1 236 156" strokeWidth="1.4" />
          <ellipse cx="180" cy="156" rx="56" ry="13" strokeWidth="1.4" />
          <ellipse cx="180" cy="156" rx="36" ry="8" strokeOpacity="0.45" />
          <path d="M180 124 v-14" strokeOpacity="0.6" />
          <circle cx="180" cy="106" r="4" fill="currentColor" stroke="none" />
          {/* AR cube */}
          <g transform="translate(262 86)" strokeWidth="1.2">
            <path d="M0 -18 L20 -7 L20 13 L0 24 L-20 13 L-20 -7 Z" />
            <path d="M-20 -7 L0 4 L20 -7 M0 4 V24" strokeOpacity="0.55" />
          </g>
          {/* projection rays */}
          <g strokeDasharray="2 7" strokeOpacity="0.6">
            <path d="M124 156 L86 196" />
            <path d="M236 156 L274 196" />
            <path d="M180 143 L180 186" />
          </g>
          {/* phone frame */}
          <g transform="translate(44 74)" strokeWidth="1.3">
            <rect x="0" y="0" width="40" height="70" rx="5" />
            <path d="M14 8 h12" strokeOpacity="0.5" />
            <path d="M8 30 h24 M8 40 h18 M8 50 h24" strokeOpacity="0.35" />
          </g>
        </g>
      )}

      {variant === "sentinel" && (
        <g {...stroke}>
          {/* viewfinder corners */}
          <g strokeWidth="1.6" strokeOpacity="0.8">
            <path d="M48 62 v-22 h22" />
            <path d="M312 62 v-22 h-22" />
            <path d="M48 208 v22 h22" />
            <path d="M312 208 v22 h-22" />
          </g>
          {/* zone polygon */}
          <path
            d="M96 92 L244 78 L286 168 L196 216 L104 186 Z"
            strokeDasharray="5 6"
            strokeOpacity="0.55"
          />
          {/* target box */}
          <rect x="146" y="104" width="76" height="96" strokeWidth="1.6" />
          <g strokeOpacity="0.45">
            <path d="M146 104 h-12 v12 M222 104 h12 v12 M146 200 h-12 v-12 M222 200 h12 v-12" />
          </g>
          {/* person */}
          <circle cx="184" cy="126" r="12" />
          <path d="M184 140 v34 M184 150 l-14 8 M184 150 l14 8 M184 174 l-11 24 M184 174 l11 24" />
          {/* scan line */}
          <path d="M60 158 h240" strokeOpacity="0.35" strokeDasharray="2 8" />
          <circle cx="184" cy="158" r="3" fill="currentColor" stroke="none" />
          {/* HUD ticks */}
          <g strokeOpacity="0.35">
            <path d="M60 92 h26 M60 92 v10" />
            <path d="M286 78 h14 M300 78 v12" />
          </g>
        </g>
      )}

      {variant === "meditwin" && (
        <g {...stroke}>
          {/* body silhouette */}
          <circle cx="180" cy="76" r="20" strokeWidth="1.4" />
          <path
            d="M180 98 v52 M180 108 L142 132 M180 108 L218 132 M180 150 L158 212 M180 150 L202 212"
            strokeWidth="1.4"
          />
          <path d="M158 98 q22 -10 44 0" strokeOpacity="0.4" />
          {/* ECG */}
          <path
            d="M40 186 h46 l10 -26 l14 46 l12 -20 h28 l8 -14 h34 l10 18 h40 l9 -12 h71"
            strokeWidth="1.6"
          />
          {/* nodes */}
          <g strokeOpacity="0.5">
            <circle cx="262" cy="96" r="5" />
            <circle cx="286" cy="132" r="5" />
            <circle cx="74" cy="112" r="5" />
            <path d="M262 96 L218 108 M286 132 L262 96 M74 112 L142 132" strokeDasharray="3 5" />
          </g>
          {/* data ticks */}
          <g strokeOpacity="0.3">
            <path d="M60 60 h18 M60 70 h10 M282 60 h18 M290 70 h10" />
          </g>
        </g>
      )}

      {variant === "phishing" && (
        <g {...stroke}>
          <g transform="translate(64 78)" strokeWidth="1.5">
            <rect x="0" y="0" width="150" height="98" rx="3" />
            <path d="M0 0 L75 58 L150 0" />
            <path d="M0 98 L54 42 M150 98 L96 42" strokeOpacity="0.35" />
          </g>
          {/* hook */}
          <path
            d="M214 44 v62 a18 18 0 0 0 36 0 v-16"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          <path d="M241 90 h18 M241 90 l7 -8" strokeOpacity="0.7" />
          {/* warning */}
          <g transform="translate(268 158)" strokeWidth="1.5">
            <path d="M22 0 L44 40 H0 Z" />
            <path d="M22 15 v12" />
            <circle cx="22" cy="33" r="1.4" fill="currentColor" stroke="none" />
          </g>
          <path d="M214 44 l-14 -8" strokeOpacity="0.4" strokeDasharray="3 5" />
        </g>
      )}

      {variant === "voice" && (
        <g {...stroke}>
          {/* waveform bars */}
          {Array.from({ length: 27 }).map((_, i) => {
            const x = 34 + i * 11;
            const h = 12 + Math.abs(Math.sin(i * 0.9)) * 66 + (i % 3) * 8;
            return (
              <line
                key={i}
                x1={x}
                y1={135 - h / 2}
                x2={x}
                y2={135 + h / 2}
                strokeWidth="2"
                strokeOpacity={i > 8 && i < 18 ? 0.95 : 0.4}
              />
            );
          })}
          {/* mic capsule */}
          <g transform="translate(180 58)" strokeWidth="1.5">
            <rect x="-11" y="-14" width="22" height="38" rx="11" />
            <path d="M-20 6 a20 20 0 0 0 40 0 M0 26 v12 M-9 38 h18" />
          </g>
          <circle cx="180" cy="135" r="4" fill="currentColor" stroke="none" />
          <g strokeOpacity="0.3" strokeDasharray="2 6">
            <path d="M180 110 v-26" />
            <path d="M180 160 v26" />
          </g>
        </g>
      )}

      {variant === "inventory" && (
        <g {...stroke}>
          {/* isometric crates */}
          <g strokeWidth="1.3">
            <g transform="translate(122 96)">
              <path d="M0 -26 L34 -10 L34 26 L0 42 L-34 26 L-34 -10 Z" />
              <path d="M-34 -10 L0 6 L34 -10 M0 6 V42" strokeOpacity="0.5" />
              <path d="M-17 -18 L17 -2" strokeOpacity="0.4" />
            </g>
            <g transform="translate(196 140)" strokeOpacity="0.75">
              <path d="M0 -20 L26 -8 L26 20 L0 32 L-26 20 L-26 -8 Z" />
              <path d="M-26 -8 L0 4 L26 -8 M0 4 V32" strokeOpacity="0.4" />
            </g>
            <g transform="translate(196 62)" strokeOpacity="0.55">
              <path d="M0 -20 L26 -8 L26 20 L0 32 L-26 20 L-26 -8 Z" />
              <path d="M-26 -8 L0 4 L26 -8 M0 4 V32" strokeOpacity="0.4" />
            </g>
          </g>
          {/* motion arrows */}
          <g strokeOpacity="0.55" strokeDasharray="4 5">
            <path d="M96 150 h-30 M66 150 l8 -6 M66 150 l8 6" />
            <path d="M244 92 h28 M272 92 l-8 -6 M272 92 l-8 6" />
          </g>
          {/* baseline */}
          <path d="M46 224 h268" strokeOpacity="0.25" />
          <g strokeOpacity="0.3">
            <path d="M46 218 v12 M180 218 v12 M314 218 v12" />
          </g>
        </g>
      )}
    </svg>
  );
}
