// components/sections/Services.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="wrap">
        <AnimatedSection className="max-w-2xl mb-14">
          <p className="section-label mb-4">What I build</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
            Four disciplines. One engineer.
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.07}>
              <div className="card h-full p-6">
                <div className="flex items-center justify-between gap-4 mb-1">
                  <span
                    className="grid place-items-center size-11 border-2 border-foreground font-heading text-base font-bold shrink-0"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      background: i < 2 ? "var(--color-accent-200)" : "var(--color-muted)",
                    }}
                  >
                    {service.no}
                  </span>
                  <span className="font-mono text-[11px] tracking-wide text-muted-foreground text-right">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-tight mt-1">{service.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted-foreground mt-1">
                  {service.description}
                </p>
                <ul className="flex-1 space-y-2 mt-1 list-none p-0">
                  {service.points.map((pt) => (
                    <li key={pt} className="relative pl-5 text-[13.5px] leading-snug text-foreground/80">
                      <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="text-[12.5px] pt-3.5 mt-auto border-t border-border text-muted-foreground/80">
                  {service.tags}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
