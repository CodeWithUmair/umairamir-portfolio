// components/shared/Marquee.tsx
"use client";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  tone?: "accent" | "accent-2" | "ink";
  durationSec?: number;
}

export function Marquee({
  items,
  direction = "left",
  tone = "accent",
  durationSec = 42,
}: MarqueeProps) {
  const doubled = [...items, ...items];
  const dotColor = tone === "accent" || tone === "ink" ? "var(--color-accent)" : "var(--color-accent-2-600)";
  const textColor =
    tone === "ink"
      ? "var(--color-background)"
      : tone === "accent"
      ? "color-mix(in srgb, var(--color-foreground) 62%, transparent)"
      : "color-mix(in srgb, var(--color-accent-2) 62%, transparent)";

  return (
    <div className="marquee-row" aria-hidden="true">
      <div
        className="flex w-max"
        style={{
          animation: `${direction === "left" ? "marquee" : "marqueeRev"} ${durationSec}s linear infinite`,
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-6 px-6 font-heading whitespace-nowrap"
            style={{ fontSize: 28, color: textColor }}
          >
            {item}
            <span
              className="w-1.75 h-1.75 rounded-full shrink-0"
              style={{ background: dotColor }}
            />
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marqueeRev {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .marquee-row:hover > div {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
