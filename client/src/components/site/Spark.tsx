type SparkProps = {
  className?: string;
  strokeWidth?: number;
  rays?: number;
};

/**
 * The eight-ray spark used as the site's mark — a nod to the asterisk
 * of "something beginning". Alternating ray lengths keep it from looking
 * like a generic star.
 */
export function Spark({ className = "", strokeWidth = 3.2, rays = 8 }: SparkProps) {
  const items = Array.from({ length: rays }, (_, i) => {
    const angle = (i * 360) / rays - 90;
    const outer = i % 2 === 0 ? 15 : 11.5;
    const rad = (angle * Math.PI) / 180;
    return {
      x: 20 + Math.cos(rad) * outer,
      y: 20 + Math.sin(rad) * outer,
    };
  });

  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round">
        {items.map((point, i) => (
          <line key={i} x1="20" y1="20" x2={point.x} y2={point.y} />
        ))}
      </g>
    </svg>
  );
}
