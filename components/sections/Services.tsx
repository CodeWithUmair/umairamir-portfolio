// components/sections/Services.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { services } from "@/lib/data/services";
import { ProjectArt } from "@/components/shared/ProjectArt";

export function Services() {
  return (
    <section id="services" className="bg-foreground text-background">
      <div className="wrap" style={{ paddingBlock: "clamp(56px,9vw,110px)" }}>
        <AnimatedSection>
          <h2 className="mb-9 md:mb-14 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em] text-background">What I build.</h2>
        </AnimatedSection>
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.05}>
            <div className="grid grid-cols-1 gap-5 border-t-2 border-background/30 py-9 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="m-0 text-[clamp(28px,3.4vw,42px)] leading-[1.04] tracking-[-0.03em] text-background">{s.title}</h3>
                <ProjectArt slug={s.art} className="mt-6 block aspect-[16/10] w-full max-w-[340px] rounded-2xl border-2 border-background/40 [&_.art-chain]:hidden" />
              </div>
              <div>
                <p className="m-0 max-w-[50ch] text-[17.5px] leading-[1.55] text-background/80">{s.description}</p>
                <p className="mt-3.5 text-[14px] font-semibold text-accent-400">{s.tags}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
