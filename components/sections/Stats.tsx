// components/sections/Stats.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CountUp } from "@/components/shared/CountUp";

const stats = [
  { value: 4, suffix: "+", label: "Years building AI and blockchain systems" },
  { value: 3, suffix: "", label: "RWA platforms live on Ethereum, BNB Chain and Algorand" },
  { value: 30, suffix: "+", label: "Products delivered end to end" },
  { value: 15, suffix: "+", label: "Clients across the UK, UAE, US and Europe" },
];

export function Stats() {
  return (
    <div className="wrap" style={{ paddingBottom: 24 }}>
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-2 border-foreground bg-foreground"
        style={{ borderRadius: "var(--radius-lg)", padding: "34px 36px" }}
      >
        {stats.map((stat, i) => (
          <AnimatedSection key={stat.label} delay={i * 0.07}>
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              className="font-heading font-extrabold text-[clamp(2.25rem,4vw,3.25rem)] leading-none text-accent"
            />
            <div className="mt-2 text-[14px] leading-snug text-background/70 max-w-[24ch]">
              {stat.label}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
