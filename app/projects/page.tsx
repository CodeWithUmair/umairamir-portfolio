import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Projects — Umair Amir",
  description:
    "All projects built by Umair Amir — MERN, Web3, AI integrations, Shopify, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="wrap">
        {/* Back */}
        <AnimatedSection className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back home
          </Link>
        </AnimatedSection>

        {/* Header */}
        <AnimatedSection className="mb-14">
          <p className="section-label mb-3">All Work</p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground leading-tight">
            Every project I&apos;ve shipped.
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl leading-relaxed">
            {projects.length} projects across Web3, AI tools, SaaS platforms, and
            e-commerce. Ranging from solo builds to multi-month client engagements.
          </p>
        </AnimatedSection>

        {/* All projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.06}>
              <div
                className="group relative rounded-2xl overflow-hidden border border-border hover:border-border-strong transition-all duration-300 cursor-default"
                style={{
                  background: `linear-gradient(135deg, ${project.bgFrom || "var(--color-card)"} 0%, ${project.bgTo || "var(--color-card)"} 100%)`,
                }}
              >
                <div className="p-6 flex flex-col min-h-[220px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-2 flex-wrap">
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
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-border bg-card/30 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all duration-200"
                      >
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <div className="mt-5">
                    <h2 className="font-heading font-semibold text-lg text-foreground mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag text-[11px] px-2 py-0.5">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="tag text-[11px] px-2 py-0.5">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
