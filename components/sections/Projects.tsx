// components/sections/Projects.tsx
import Link from "next/link";
import { caseStudies } from "@/lib/data/caseStudies";
import { projectSlugForCaseStudy } from "@/lib/data/projects";
import { ProjectVisual } from "@/components/shared/ProjectVisual";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { TiltTile } from "@/components/shared/TiltTile";

const TILES = [
  "bg-foreground text-background",
  "bg-accent-200 text-foreground",
  "bg-accent text-accent-foreground",
  "bg-card text-foreground",
  "bg-foreground text-background",
  "bg-accent text-accent-foreground",
];

export function Projects() {
  return (
    <section id="work" className="wrap" style={{ paddingBlock: "clamp(48px,6vw,80px) clamp(56px,9vw,110px)" }}>
      <AnimatedSection className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="m-0 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">Work I&apos;m happy to talk about.</h2>
        <Link href="/projects" className="btn btn-secondary text-[15px]" style={{ padding: "12px 22px" }}>
          All 18 projects →
        </Link>
      </AnimatedSection>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {caseStudies.map((cs, i) => (
          <AnimatedSection key={cs.slug} delay={(i % 2) * 0.08}>
            <Link href={`/case-studies#${cs.slug}`} className="group block text-foreground no-underline hover:text-foreground">
              <TiltTile className={`flex flex-col gap-5 rounded-3xl border-2 border-foreground p-4 md:p-5 ${TILES[i % TILES.length]}`}>
                <div className="relative">
                  <ProjectVisual
                    slug={projectSlugForCaseStudy(cs.slug)}
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="rounded-2xl border-2 border-foreground"
                  />
                  {cs.metrics[1] && (
                    <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] translate-y-2 rounded-full border-2 border-foreground bg-background px-3.5 py-1 text-[13px] font-semibold text-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {cs.metrics[1].value} · {cs.metrics[1].label}
                    </span>
                  )}
                </div>
                <div className="relative px-2 pb-1">
                  <div className="mb-2 text-[12.5px] font-semibold uppercase tracking-[0.08em]">
                    {cs.client} · {cs.year}
                  </div>
                  <div className="font-heading text-[clamp(26px,2.6vw,34px)] font-extrabold leading-[1.04] tracking-[-0.03em] md:min-h-[2.1em]">{cs.title}</div>
                </div>
              </TiltTile>
              <p className="mt-4.5 line-clamp-3 max-w-[54ch] text-[16.5px] leading-[1.55] text-foreground/78">{cs.summary}</p>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
