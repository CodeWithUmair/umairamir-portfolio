// components/sections/Projects.tsx
import Link from "next/link";
import { caseStudies } from "@/lib/data/caseStudies";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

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
    <section id="work" className="wrap" style={{ paddingBlock: "clamp(48px,6vw,80px) clamp(72px,9vw,110px)" }}>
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
              <div
                className={`flex min-h-[220px] flex-col justify-between rounded-3xl border-2 border-foreground p-7 transition-transform duration-300 group-hover:-translate-y-1 md:h-[260px] ${TILES[i % TILES.length]}`}
              >
                <div className="text-[12.5px] font-semibold uppercase tracking-[0.08em]">
                  {cs.client} · {cs.year}
                </div>
                <div className="max-w-[15em] font-heading text-[clamp(28px,3vw,38px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                  {cs.title}
                </div>
              </div>
              <p className="mt-4.5 line-clamp-3 max-w-[54ch] text-[16.5px] leading-[1.55] text-foreground/78">{cs.summary}</p>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
