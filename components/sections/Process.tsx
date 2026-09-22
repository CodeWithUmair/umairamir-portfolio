// components/sections/Process.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section id="process" className="section-pad">
      <div className="wrap">
        <AnimatedSection className="max-w-lg mb-12 text-center mx-auto">
          <p className="section-label mb-4 justify-center flex">How I work</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
            A tight loop, idea to production.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <AnimatedSection key={step.no} delay={i * 0.07} className="text-center px-1.5">
              <div
                className="mx-auto mb-5 grid place-items-center size-15 border-2 border-foreground bg-accent text-accent-foreground font-heading text-[22px] font-extrabold rounded-full shadow-brutal-sm"
              >
                {step.no}
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-[14.5px] leading-relaxed mt-2 text-muted-foreground">
                {step.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
