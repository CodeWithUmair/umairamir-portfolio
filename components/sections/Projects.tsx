import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

export function Projects() {
  return (
    <section id="projects" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Work</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-md">
              Projects I&apos;ve shipped — from idea to production.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              All projects
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </AnimatedSection>
        </div>

        {/* Featured projects — large cards */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          {featured.slice(0, 2).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1}>
              <div
                className="group relative rounded-2xl overflow-hidden border border-border hover:border-border-strong transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${project.bgFrom} 0%, ${project.bgTo} 100%)`,
                }}
              >
                <div className="p-7 flex flex-col h-full min-h-[280px]">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-auto">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{
                            background: `${project.accent}18`,
                            color: project.accent,
                            border: `1px solid ${project.accent}30`,
                          }}
                        >
                          {project.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {project.year}
                        </span>
                      </div>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border border-border bg-card/40 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  {/* Bottom content */}
                  <div className="mt-8">
                    <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* 3rd and 4th featured projects — side by side */}
        <div className="grid lg:grid-cols-2 gap-5 mb-14">
          {featured.slice(2, 4).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1 + 0.2}>
              <div
                className="group relative rounded-2xl overflow-hidden border border-border hover:border-border-strong transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${project.bgFrom} 0%, ${project.bgTo} 100%)`,
                }}
              >
                <div className="p-7 flex flex-col min-h-[240px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: `${project.accent}18`,
                          color: project.accent,
                          border: `1px solid ${project.accent}30`,
                        }}
                      >
                        {project.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {project.year}
                      </span>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border border-border bg-card/40 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Rest: compact list */}
        <AnimatedSection delay={0.1}>
          <p className="section-label mb-6">More projects</p>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.07}>
              <div className="group glass-card rounded-xl p-5 hover:bg-card-hover transition-all duration-200 cursor-default">
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${project.accent}15`,
                      color: project.accent,
                      border: `1px solid ${project.accent}28`,
                    }}
                  >
                    {project.type}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-base text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag text-[11px] px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
