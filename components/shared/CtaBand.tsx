// components/shared/CtaBand.tsx
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

interface CtaBandProps {
  title: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function CtaBand({ title, secondaryLabel, secondaryHref }: CtaBandProps) {
  return (
    <section className="wrap" style={{ paddingBottom: "clamp(64px,8vw,96px)" }}>
      <div
        className="flex flex-col items-center gap-6 text-center border-2 border-foreground bg-foreground shadow-brutal-accent"
        style={{ borderRadius: "var(--radius-lg)", padding: "clamp(56px,7vw,88px) 32px" }}
      >
        <AnimatedSection>
          <span
            className="inline-flex items-center gap-2.5 px-4 py-1.5 text-[13px] font-semibold border"
            style={{
              borderRadius: "var(--radius-full)",
              borderColor: "color-mix(in srgb, var(--color-background) 25%, transparent)",
              background: "color-mix(in srgb, var(--color-background) 10%, transparent)",
              color: "var(--color-background)",
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--color-accent)" }} />
            Available now for AI and blockchain projects
          </span>
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <h2
            className="max-w-2xl font-heading font-extrabold"
            style={{ fontSize: "clamp(32px,3.9vw,52px)", lineHeight: 1, letterSpacing: "-0.03em", color: "var(--color-background)" }}
          >
            {title}
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.14} className="flex gap-3.5 flex-wrap justify-center">
          <Link
            href="/#contact"
            className="btn"
            style={{
              fontSize: 16,
              padding: "14px 28px",
              background: "var(--color-accent)",
              color: "var(--color-accent-foreground)",
              borderColor: "var(--color-accent)",
            }}
          >
            Hire me for your build
          </Link>
          <Link
            href={secondaryHref}
            className="btn"
            style={{
              fontSize: 16,
              padding: "14px 28px",
              background: "var(--color-background)",
              color: "var(--color-foreground)",
              borderColor: "var(--color-background)",
            }}
          >
            {secondaryLabel}
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
