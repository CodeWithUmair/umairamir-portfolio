// components/sections/StuckPicker.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export interface StuckOption {
  label: string;
  slug: string;
  title: string;
}

/** "What's stuck?" chips: pick your situation, see the build that fixed it. The H1 stays fixed for SEO. */
export function StuckPicker({ options }: { options: StuckOption[] }) {
  const [active, setActive] = useState<StuckOption | null>(null);

  return (
    <div className="mt-6">
      <div aria-live="polite" className="mb-2.5 min-h-[24px] text-[15px]">
        {active ? (
          <Link href={`/case-studies#${active.slug}`} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-700">
            I fixed this: {active.title} →
          </Link>
        ) : (
          <span className="font-semibold text-foreground/70">What&apos;s stuck? Pick one.</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What's stuck?">
        {options.map((o) => {
          const on = active?.slug === o.slug;
          return (
            <button
              key={o.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(on ? null : o)}
              className={`rounded-full border-2 border-foreground px-3.5 py-1.5 text-[14px] font-semibold transition-colors ${
                on ? "bg-foreground text-background" : "bg-background hover:bg-surface"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
