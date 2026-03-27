// components/sections/Projects.tsx
"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

function useIsDark() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return true;
  return theme === "dark";
}

export function Projects() {
  const isDark = useIsDark();

  return (
    <section id="projects" className="section-pad border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Work</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight max-w-md" style={{ color: "var(--color-foreground)" }}>
              Projects I&apos;ve shipped — from idea to production.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm transition-colors"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              All projects
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>

        {/* Featured — large cards */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          {featured.slice(0, 2).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1}>
              <div
                className="group relative rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight} 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--color-border-strong)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--color-border)")}
              >
                <div className="p-7 flex flex-col min-h-[280px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: `${project.accent}20`,
                          color: project.accent,
                          border: `1px solid ${project.accent}40`,
                        }}
                      >
                        {project.type}
                      </span>
                      <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)", background: "var(--color-card)" }}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-heading font-bold text-2xl mb-3" style={{ color: "var(--color-foreground)" }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-5 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* 3rd + 4th featured */}
        <div className="grid lg:grid-cols-2 gap-5 mb-14">
          {featured.slice(2, 4).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1 + 0.2}>
              <div
                className="group relative rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight} 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--color-border-strong)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--color-border)")}
              >
                <div className="p-7 flex flex-col min-h-[240px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: `${project.accent}20`,
                          color: project.accent,
                          border: `1px solid ${project.accent}40`,
                        }}
                      >
                        {project.type}
                      </span>
                      <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)", background: "var(--color-card)" }}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading font-bold text-xl mb-2" style={{ color: "var(--color-foreground)" }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Rest: compact grid */}
        <AnimatedSection delay={0.1}>
          <p className="section-label mb-6">More projects</p>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.07}>
              <div
                className="group rounded-xl p-5 border transition-all duration-200 cursor-default"
                style={{
                  background: "var(--color-card)",
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "var(--color-card-hover)";
                  e.currentTarget.style.borderColor = "var(--color-border-strong)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "var(--color-card)";
                  e.currentTarget.style.borderColor = "var(--color-border)";
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${project.accent}18`,
                      color: project.accent,
                      border: `1px solid ${project.accent}35`,
                    }}
                  >
                    {project.type}
                  </span>
                  <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                </div>
                <h3 className="font-heading font-semibold text-base mb-2" style={{ color: "var(--color-foreground)" }}>
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag text-[11px] px-2 py-0.5">{tag}</span>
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
