// components/sections/Statement.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function Statement() {
  return (
    <section className="wrap" style={{ paddingBlock: "clamp(72px,10vw,130px)" }}>
      <AnimatedSection>
        <p className="m-0 max-w-[1120px] font-heading text-[clamp(28px,4.2vw,54px)] font-bold leading-[1.1] tracking-[-0.03em]">
          Four years in, <span className="text-accent">three tokenization platforms</span> are live on three
          chains. I&apos;ve delivered <span className="text-accent">30+ products</span> for{" "}
          <span className="text-accent">15+ clients</span> in the UK, UAE, US and Europe.
        </p>
      </AnimatedSection>
    </section>
  );
}
