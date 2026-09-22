// components/sections/Testimonials.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { testimonials } from "@/lib/data/testimonials";

interface TestimonialsProps {
  show?: boolean;
}

export function Testimonials({ show = true }: TestimonialsProps) {
  if (!show) return null;

  return (
    <section id="testimonials" className="section-pad">
      <div className="wrap">
        <AnimatedSection className="max-w-lg mb-12">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
            Clients keep coming back.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.07}>
              <figure className="card h-full p-7 m-0">
                <span aria-hidden="true" className="font-heading font-extrabold text-accent" style={{ fontSize: 46, lineHeight: 0.5 }}>
                  &ldquo;
                </span>
                <blockquote className="m-0 text-[16px] leading-snug font-medium text-foreground/90">{t.quote}</blockquote>
                <figcaption className="flex items-center gap-3 mt-auto">
                  <span
                    className="w-11 h-11 rounded-full border-2 border-foreground grid place-content-center font-heading text-sm font-bold shrink-0"
                    style={{ background: "var(--color-accent-200)" }}
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-semibold text-[14.5px]">{t.name}</span>
                    <span className="block text-[12.5px] text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
