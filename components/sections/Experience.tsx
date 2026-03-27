// components/sections/Experience.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "Decrypted Labs",
    period: "2022 — Present",
    type: "Full-time",
    description:
      "Building production apps for clients across Web3, AI, and e-commerce. Handling everything from architecture to deployment — MERN stack, blockchain integrations, Shopify, and AI-powered tooling.",
    highlights: [
      "LightNX Defence — full procurement platform (Next.js + NestJS)",
      "IAMDivinity — MLM platform with Authorize.net fiat billing",
      "Decrypted Labs website — headless WordPress + SEO pipeline",
      "Multiple NFT dApps, DeFi tools, and Shopify theme builds",
    ],
    accent: "#C4FF4D",
  },
  {
    role: "Freelance Developer",
    company: "Upwork",
    period: "2021 — Present",
    type: "Freelance",
    description:
      "Taking on client work in parallel — mostly MERN stack projects, Shopify customizations, and Web3 builds for international clients.",
    highlights: [
      "StablePal equestrian management SaaS",
      "Shopify theme builds for UAE and European clients",
      "REST API integrations and dashboard builds",
    ],
    accent: "#4FC3F7",
  },
  {
    role: "CS Student",
    company: "Virtual University of Pakistan",
    period: "2022 — Present",
    type: "Education",
    description:
      "Studying computer science alongside full-time work. Theory reinforces the practical side; the practical side keeps the theory grounded.",
    highlights: [],
    accent: "#B39DDB",
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="section-label mb-4">Experience</p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight">
                Where I&apos;ve been working.
              </h2>
            </AnimatedSection>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px hidden sm:block"
                style={{ background: "var(--color-border)" }}
              />

              <div className="space-y-10">
                {experiences.map((exp, i) => (
                  <AnimatedSection key={exp.company} delay={i * 0.1}>
                    <div className="sm:pl-10 relative">
                      {/* Dot on timeline */}
                      <div
                        className="absolute left-0 top-2 w-2 h-2 rounded-full -translate-x-[3px] hidden sm:block"
                        style={{ background: exp.accent }}
                      />

                      {/* Card */}
                      <div className="glass-card rounded-2xl p-6 hover:bg-card-hover transition-colors duration-200">
                        {/* Top row */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <h3 className="font-heading font-semibold text-lg text-foreground">
                              {exp.role}
                            </h3>
                            <p
                              className="text-sm font-medium mt-0.5"
                              style={{ color: exp.accent }}
                            >
                              {exp.company}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span
                              className="text-xs px-2.5 py-1 rounded-full border"
                              style={{
                                background: `${exp.accent}12`,
                                color: exp.accent,
                                borderColor: `${exp.accent}28`,
                              }}
                            >
                              {exp.type}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {exp.period}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        {exp.highlights.length > 0 && (
                          <ul className="space-y-1.5">
                            {exp.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2 text-xs text-muted-foreground"
                              >
                                <span
                                  className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                                  style={{ background: exp.accent }}
                                />
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
