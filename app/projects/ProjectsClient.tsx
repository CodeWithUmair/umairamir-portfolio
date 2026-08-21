// app/projects/ProjectsClient.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects, type Project } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { CtaBand } from "@/components/shared/CtaBand";

const GROUP_LABELS: Record<Project["group"], string> = {
  ai: "AI",
  blockchain: "Blockchain",
  web: "Web",
};

type Filter = "All" | Project["group"];

export default function ProjectsClient() {
  const [filter, setFilter] = useState<Filter>("All");

  const groups: Filter[] = ["All", "ai", "blockchain", "web"];
  const options = groups.map((g) => ({
    label: g === "All" ? "All" : GROUP_LABELS[g],
    value: g,
    count: g === "All" ? projects.length : projects.filter((p) => p.group === g).length,
  }));

  const shown = filter === "All" ? projects : projects.filter((p) => p.group === filter);

  return (
    <div>
      <div className="wrap" style={{ padding: "clamp(52px,6vw,100px) 0 clamp(32px,4vw,52px)" }}>
        <AnimatedSection>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-foreground">
            <ArrowLeft size={14} />
            Back home
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="mt-5.5">
          <h1 className="font-extrabold text-[clamp(44px,4.8vw,80px)] leading-[0.98] tracking-[-0.035em] max-w-[18ch]">
            Everything I have shipped.
          </h1>
          <p className="mt-6 text-xl leading-relaxed max-w-[60ch] text-foreground/82">
            AI systems, blockchain platforms and the full stack products
            around them. Every one of these went to production and stayed
            there.
          </p>
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.14} className="wrap pt-2">
        <SegmentedControl options={options} value={filter} onChange={(v) => setFilter(v as Filter)} name="project-filter" />
      </AnimatedSection>

      <section className="wrap" style={{ padding: "clamp(32px,4vw,52px) 0 clamp(72px,9vw,128px)" }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {shown.map((project, i) => (
            <AnimatedSection key={project.slug} delay={Math.min(i, 8) * 0.05}>
              <Link
                href={`/project/${project.slug}`}
                className="card group h-full gap-3.5 p-8"
              >
                <div className="flex justify-between items-start gap-3.5">
                  <span className="tag tag-accent">{project.type}</span>
                  <span className="text-[13px] text-foreground/52">{project.year}</span>
                </div>
                <h3 className="text-[27px] mt-1">{project.title}</h3>
                <div className="text-[13.5px] font-bold text-accent-2-700">{project.problem}</div>
                <p className="text-[15px] leading-relaxed text-foreground/78 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.75 pt-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag tag-neutral">{tag}</span>
                  ))}
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <CtaBand
        title="Want yours on this page next?"
        secondaryLabel="Read the case studies →"
        secondaryHref="/case-studies"
      />
    </div>
  );
}
