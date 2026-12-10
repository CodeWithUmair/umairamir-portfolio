// components/sections/Process.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { IconTile } from "@/components/shared/IconTile";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section id="process" className="wrap" style={{ paddingBlock: "clamp(56px,9vw,110px)" }}>
      <AnimatedSection>
        <h2 className="mb-9 md:mb-14 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">How a project runs.</h2>
      </AnimatedSection>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <AnimatedSection key={step.no} delay={i * 0.07}>
            <div className="border-t-2 border-foreground pt-5">
              <div className="flex items-center gap-4 sm:block">
                <IconTile icon={step.icon} className="sm:mb-4" />
                <h3 className="m-0 text-[28px] leading-[1.05]">{step.title}</h3>
              </div>
              <p className="mt-3 text-[16px] leading-[1.55] text-foreground/78">{step.description}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
