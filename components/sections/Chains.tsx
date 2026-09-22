// components/sections/Chains.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { chains } from "@/lib/data/chains";

const badgeStyles: Record<string, { bg: string; fg: string }> = {
  ETH: { bg: "#dce8fb", fg: "#1e4f9c" },
  BNB: { bg: "#faeec0", fg: "#8a6d0a" },
  ALGO: { bg: "#d8ecec", fg: "#146464" },
};

export function Chains() {
  return (
    <section id="chains" className="section-pad bg-surface border-y-2 border-foreground">
      <div className="wrap">
        <AnimatedSection className="max-w-xl mb-12">
          <p className="section-label mb-4">Real world assets</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.08] tracking-[-0.028em]">
            Three RWA platforms. Three different chains.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Tokenizing real assets means the contract, the compliance and the
            money flow all have to be right. I have done it end to end on
            three networks, each with its own tooling and its own constraints.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chains.map((chain, i) => {
            const badge = badgeStyles[chain.sym] ?? { bg: "var(--color-accent-200)", fg: "var(--color-accent-900)" };
            return (
              <AnimatedSection key={chain.sym} delay={i * 0.07}>
                <div className="card h-full p-7">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-12 h-12 rounded-full grid place-content-center font-heading text-[13px] font-bold shrink-0"
                      style={{ background: badge.bg, color: badge.fg }}
                    >
                      {chain.sym}
                    </span>
                    <div>
                      <div className="font-heading text-xl font-bold leading-tight">{chain.name}</div>
                      <div className="text-[12.5px] text-muted-foreground mt-0.5">{chain.stack}</div>
                    </div>
                  </div>
                  <div className="font-heading text-lg font-bold text-accent mt-4">{chain.asset}</div>
                  <p className="text-[14px] leading-relaxed text-foreground/80 flex-1 mt-2">
                    {chain.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {chain.tags.map((tag) => (
                      <span key={tag} className="tag tag-neutral">{tag}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
