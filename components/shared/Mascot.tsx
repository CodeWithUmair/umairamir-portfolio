// components/shared/Mascot.tsx
"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

/** The logo's two triangles as a character. Pupils follow the pointer; blink is CSS. */
export function Mascot({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      el.style.setProperty("--px", `${clamp(dx * 22, 9)}px`);
      el.style.setProperty("--py", `${clamp(dy * 22, 8)}px`);
      el.style.setProperty("--px2", `${clamp(dx * 13, 5)}px`);
      el.style.setProperty("--py2", `${clamp(dy * 13, 4)}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 260"
      className={className}
      role="img"
      aria-label="Two triangle mascots whose eyes follow your cursor"
    >
      <polygon points="170,110 236,235 104,235" fill="var(--color-accent)" />
      <polygon points="95,50 190,235 0,235" fill="var(--color-foreground)" />
      {[66, 124].map((cx) => (
        <g key={cx} className="eye">
          <circle cx={cx} cy="170" r="17" fill="var(--color-background)" />
          <circle className="pupil" cx={cx} cy="170" r="7" fill="var(--color-foreground)" />
        </g>
      ))}
      <path d="M82 206 Q95 218 108 206" stroke="var(--color-background)" strokeWidth="5" strokeLinecap="round" fill="none" />
      {[152, 190].map((cx) => (
        <g key={cx} className="eye">
          <circle cx={cx} cy="198" r="12" fill="var(--color-foreground)" />
          <circle className="pupil2" cx={cx} cy="198" r="5" fill="var(--color-background)" />
        </g>
      ))}
    </svg>
  );
}
