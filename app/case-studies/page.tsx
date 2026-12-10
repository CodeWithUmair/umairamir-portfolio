// app/case-studies/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { caseStudies } from "@/lib/data/caseStudies";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ProjectVisual } from "@/components/shared/ProjectVisual";
import { projectSlugForCaseStudy } from "@/lib/data/projects";
import { CtaBand } from "@/components/shared/CtaBand";
import { Mascot } from "@/components/shared/Mascot";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real builds told properly. What was broken, the decisions made, what shipped, and what changed for the business afterwards.",
};

export default function CaseStudiesPage() {
  return (
    <div>
      <div className="wrap relative" style={{ paddingTop: "clamp(52px,6vw,100px)", paddingBottom: "clamp(28px,3vw,44px)" }}>
        <div className="mascot-pop absolute right-12 top-14 hidden w-[230px] lg:block">
          <Mascot className="block h-auto w-full" />
        </div>
        <AnimatedSection>
          <Link href="/" className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm font-bold text-foreground">
            <ArrowLeft size={14} />
            Back home
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="mt-5.5">
          <h1 className="font-extrabold text-[clamp(44px,4.8vw,80px)] leading-[0.98] tracking-[-0.035em] max-w-[20ch]">
            The problems, and how I solved them.
          </h1>
          <p className="mt-6 text-xl leading-relaxed max-w-[62ch] text-foreground/82">
            Real builds told properly. What was broken, the decisions I made,
            what I actually shipped, and what changed for the business
            afterwards.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.14} className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 mt-7">
          {caseStudies.map((cs) => (
            <a key={cs.slug} href={`#${cs.slug}`} className="btn btn-secondary text-center text-[14.5px] px-5 py-2.75">
              {cs.title}
            </a>
          ))}
        </AnimatedSection>
      </div>

      {caseStudies.map((cs, i) => (
        <section
          key={cs.slug}
          id={cs.slug}
          className={`border-t-2 border-foreground ${i % 2 === 1 ? "bg-surface" : ""}`}
        >
          <div className="wrap" style={{ paddingBlock: "clamp(64px,8vw,120px)" }}>
            <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-14 items-center mb-11 lg:mb-16">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <span className="font-heading text-2xl text-accent">{cs.number}</span>
                  <span className="tag tag-accent">{cs.type}</span>
                  <span className="text-[13px] text-foreground/52">{cs.year}</span>
                </div>
                <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em] m-0">
                  {cs.title}
                </h2>
                <p className="mt-5.5 text-lg leading-relaxed text-foreground/84">{cs.summary}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {cs.stack.map((tag) => (
                    <span key={tag} className="tag tag-neutral">{tag}</span>
                  ))}
                </div>
              </div>
              <ProjectVisual
                slug={projectSlugForCaseStudy(cs.slug)}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="rounded-[22px] border-2 border-foreground shadow-brutal"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.06} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5.5 mb-11 lg:mb-16">
              {cs.metrics.map((m) => (
                <div key={m.label} className="bg-card border-2 border-foreground p-3 sm:p-7" style={{ borderRadius: 20 }}>
                  <div className="font-heading text-[clamp(17px,5.4vw,20px)] sm:text-[clamp(30px,3.2vw,44px)] leading-none text-accent">
                    {m.value}
                  </div>
                  <div className="text-sm leading-snug mt-3 text-foreground/64">{m.label}</div>
                </div>
              ))}
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-14">
              <div>
                <div className="text-[13px] tracking-wide uppercase font-bold text-accent-700 mb-4">
                  The problem
                </div>
                <p className="text-[16.5px] leading-relaxed m-0 text-foreground/82">{cs.problem}</p>
              </div>
              <div>
                <div className="text-[13px] tracking-wide uppercase font-bold text-accent-700 mb-4">
                  What I built
                </div>
                <p className="text-[16.5px] leading-relaxed m-0 text-foreground/82">{cs.solution}</p>
              </div>
              <div>
                <div className="text-[13px] tracking-wide uppercase font-bold text-accent-700 mb-4">
                  The outcome
                </div>
                <p className="text-[16.5px] leading-relaxed m-0 text-foreground/82">{cs.outcome}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.18} className="mt-9 lg:mt-14 rounded-[22px] bg-foreground px-8 py-7 text-background">
              <div className="mb-2.5 font-heading text-2xl font-bold text-accent">The hard part</div>
              <p className="m-0 max-w-[92ch] text-[17.5px] leading-relaxed">
                {cs.hardPart}
              </p>
            </AnimatedSection>
          </div>
        </section>
      ))}

      <CtaBand
        title="Your build could be the next one on this page."
        secondaryLabel="See all projects →"
        secondaryHref="/projects"
      />
    </div>
  );
}
