// components/sections/Projects.tsx
import Link from "next/link";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const featured = projects.filter((p) => p.featured);

export function Projects() {
  return (
    <section id="work" className="section-pad">
      <div className="wrap">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-11">
          <AnimatedSection className="max-w-xl">
            <p className="section-label mb-4">Selected work</p>
            <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
              Products I&rsquo;ve shipped.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <Link href="/projects" className="btn btn-secondary text-[15px]" style={{ padding: "12px 22px" }}>
              View all projects →
            </Link>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {featured.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.07}>
              <Link
                href={project.caseStudySlug ? `/case-studies#${project.caseStudySlug}` : "/case-studies"}
                className="card block overflow-hidden p-0"
              >
                <div
                  className="flex items-center justify-between gap-4 border-b-2 border-foreground p-6"
                  style={{ backgroundImage: `linear-gradient(135deg, ${project.bgFrom}, ${project.bgTo})` }}
                >
                  <div>
                    <span className="inline-block mb-3.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-white/85">
                      {project.type}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-white m-0">{project.title}</h3>
                  </div>
                  {project.metric && (
                    <div className="text-right shrink-0">
                      <div className="font-heading text-[2rem] font-extrabold leading-none text-white">
                        {project.metric}
                      </div>
                      <div className="text-[12px] text-white/80 max-w-[17ch]">
                        {project.metricLabel}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <p className="text-[14.5px] leading-snug text-muted-foreground m-0">
                    {project.description}
                  </p>
                  <svg
                    width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="shrink-0 text-accent"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
