// components/sections/Testimonials.tsx
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { testimonials } from "@/lib/data/testimonials";

interface TestimonialsProps {
  show?: boolean;
}

export function Testimonials({ show = true }: TestimonialsProps) {
  if (!show) return null;

  return (
    <section id="testimonials" className="wrap" style={{ paddingBlock: "clamp(56px,9vw,110px)" }}>
      <AnimatedSection>
        <h2 className="mb-9 md:mb-14 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">What clients say.</h2>
      </AnimatedSection>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.07}>
            <figure className="m-0 flex h-full flex-col justify-between gap-7 rounded-3xl border-2 border-foreground bg-card p-7">
              <blockquote className="m-0 font-heading text-[clamp(20px,2vw,24px)] font-bold leading-[1.2] tracking-[-0.02em]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3.5 text-[15px] leading-snug">
                {t.photo ? (
                  <Image src={t.photo} alt="" width={52} height={52} className="size-13 shrink-0 rounded-full border-2 border-foreground object-cover" />
                ) : (
                  <span aria-hidden="true" className="flex size-13 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent-300 font-heading text-[17px] font-bold">
                    {t.initials}
                  </span>
                )}
                <span>
                  <span className="font-semibold">{t.name}</span>
                  <br />
                  <span className="text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
