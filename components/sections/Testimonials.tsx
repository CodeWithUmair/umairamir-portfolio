// components/sections/Testimonials.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { testimonials } from "@/lib/data/testimonials";

interface TestimonialsProps {
  show?: boolean;
}

export function Testimonials({ show = true }: TestimonialsProps) {
  if (!show) return null;

  return (
    <section id="testimonials" className="wrap" style={{ paddingBlock: "clamp(72px,9vw,110px)" }}>
      <AnimatedSection>
        <h2 className="mb-14 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">What clients say.</h2>
      </AnimatedSection>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.07}>
            <figure className="m-0 flex h-full flex-col justify-between gap-7 rounded-3xl border-2 border-foreground bg-card p-7">
              <blockquote className="m-0 font-heading text-[clamp(20px,2vw,24px)] font-bold leading-[1.2] tracking-[-0.02em]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="text-[15px] leading-snug">
                <span className="font-semibold">{t.name}</span>
                <br />
                <span className="text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
