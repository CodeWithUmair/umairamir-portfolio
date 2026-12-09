// app/projects/ProjectsClient.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects, type Project } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { CtaBand } from "@/components/shared/CtaBand";
import { Mascot } from "@/components/shared/Mascot";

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
      <div className="wrap relative" style={{ paddingTop: "clamp(52px,6vw,100px)", paddingBottom: "clamp(32px,4vw,52px)" }}>
        <div className="mascot-pop absolute right-12 top-14 hidden w-[230px] lg:block">
          <Mascot className="block h-auto w-full" />
        </div>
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

      <section className="wrap" style={{ paddingTop: "clamp(32px,4vw,52px)", paddingBottom: "clamp(72px,9vw,128px)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {shown.map((project, i) => (
            <AnimatedSection key={project.slug} delay={Math.min(i, 8) * 0.05}>
              <Link
                href={`/project/${project.slug}`}
                className="card group h-full overflow-hidden p-0"
              >
                <div className="relative h-[150px] overflow-hidden border-b-2 border-foreground" style={{ background: project.accent }}>
                  <svg width="150" height="135" viewBox="0 0 20 18" aria-hidden="true" className="absolute -bottom-6 -right-4"><polygon points="11,1 19,16 3,16" fill="var(--color-foreground)" /><polygon points="7,4 13,16 1,16" fill="var(--color-background)" /></svg>
                  <div className="absolute left-5 top-4 max-w-[11em] font-heading text-[34px] font-extrabold leading-none tracking-[-0.03em] text-white">
                    {project.title.length > 16 ? project.title.split(" ")[0] : project.title}
                  </div>
                  {project.metric && (
                    <span className="absolute bottom-4 left-5 rounded-full border-2 border-foreground bg-background px-3 py-1 text-[12.5px] font-bold">
                      {project.metric}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="tag">{project.type}</span>
                    <span className="text-[13px] text-foreground/55">{project.year}</span>
                  </div>
                  <h3 className="m-0 text-[26px] leading-[1.05]">{project.title}</h3>
                  <p className="m-0 flex-1 text-[15.5px] leading-[1.5] text-foreground/78">{project.problem.replace(/^Problem:\s*/, "").replace(/^./, (c) => c.toUpperCase())}</p>
                  <div className="text-sm font-bold">See the build →</div>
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
