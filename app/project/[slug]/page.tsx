// app/project/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { getProjectDetail } from "@/lib/data/projectDetails";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CtaBand } from "@/components/shared/CtaBand";
import { LogoMark } from "@/components/shared/Logo";
import { Mascot } from "@/components/shared/Mascot";
import { ProjectVisual } from "@/components/shared/ProjectVisual";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      type: "article",
      title: `${project.title} — Umair Amir`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const base = projects[index];
  if (!base) notFound();

  const detail = getProjectDetail(slug);
  const next = projects[(index + 1) % projects.length];
  const facts = [
    { label: "Role", value: detail?.role },
    { label: "Duration", value: detail?.duration },
    { label: "Year", value: base.year },
  ].filter((f) => f.value);

  return (
    <div>
      <div className="wrap relative" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        <AnimatedSection>
          <Link href="/projects" className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm font-bold text-foreground">
            <ArrowLeft size={14} />
            All projects
          </Link>
        </AnimatedSection>

        <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_.6fr]">
          <div>
            <AnimatedSection delay={0.08}>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="tag tag-accent">{base.type}</span>
                <span className="text-sm text-foreground/55">{base.year}</span>
              </div>
              <h1 className="m-0 text-[clamp(44px,6vw,84px)] leading-[0.98] tracking-[-0.035em]">{base.title}</h1>
              <p className="mt-6 max-w-[58ch] text-xl leading-relaxed text-foreground/82">{detail?.summary ?? base.description}</p>
            </AnimatedSection>
          </div>
          <div className="mascot-pop hidden w-[240px] justify-self-end lg:block">
            <Mascot className="block h-auto w-full" />
          </div>
        </div>

        <AnimatedSection delay={0.14} className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_340px]">
          <ProjectVisual
            slug={slug}
            priority
            sizes="(min-width: 1024px) 860px, 100vw"
            className="rounded-[22px] border-2 border-foreground shadow-brutal"
          />
          <div className="flex flex-col gap-5 rounded-3xl bg-foreground p-7 text-background">
            {base.metric && (
              <div className="border-b border-background/25 pb-5">
                <div className="font-heading text-[40px] font-extrabold leading-none tracking-[-0.03em] text-accent">{base.metric}</div>
                {base.metricLabel && <div className="mt-2 text-sm leading-snug text-background/80">{base.metricLabel}</div>}
              </div>
            )}
            {facts.map((f) => (
              <div key={f.label}>
                <div className="text-[12.5px] text-background/65">{f.label}</div>
                <div className="mt-1 text-[16px] font-semibold">{f.value}</div>
              </div>
            ))}
            {base.url && (
              <a href={base.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-1 text-[15px]" style={{ boxShadow: "none", borderColor: "var(--color-accent)" }}>
                Live project <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </AnimatedSection>
      </div>

      {detail ? (
        <>
          <section className="wrap" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
            <AnimatedSection className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
              <h2 className="m-0 text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.035em]">What this was about.</h2>
              <p className="m-0 text-lg leading-[1.6] text-foreground/78">{detail.overview}</p>
            </AnimatedSection>
          </section>

          <section className="wrap" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
            <AnimatedSection>
              <h2 className="mb-10 text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.035em]">What I built.</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {detail.features.map((f, i) => (
                <AnimatedSection key={f.title} delay={Math.min(i, 5) * 0.06}>
                  <div className="card h-full p-7">
                    <LogoMark size={32} />
                    <h3 className="mt-4 text-[24px] leading-[1.05]">{f.title}</h3>
                    <p className="m-0 text-[15.5px] leading-[1.55] text-foreground/78 [overflow-wrap:anywhere]">{f.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </section>

          <section className="wrap" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
            <AnimatedSection className="rounded-[28px] bg-foreground p-6 text-background md:p-14">
              <h2 className="mb-8 text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.035em] text-background">Problems I had to solve.</h2>
              {detail.challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-3 border-t border-background/25 py-5 md:gap-5">
                  <LogoMark size={22} className="mt-1" />
                  <p className="m-0 min-w-0 text-[17px] leading-relaxed [overflow-wrap:anywhere]">{c}</p>
                </div>
              ))}
            </AnimatedSection>
          </section>

          <section className="wrap" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
            <AnimatedSection>
              <h2 className="mb-8 text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.035em]">The stack.</h2>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {detail.stack.map((st) => (
                  <div key={st.category}>
                    <div className="mb-3.5 text-[15px] font-bold">{st.category}</div>
                    <div className="flex flex-wrap gap-2">
                      {st.items.map((item) => (
                        <span key={item} className="tag">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </section>
        </>
      ) : (
        <section className="wrap" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
          <AnimatedSection>
            <h2 className="mb-6 text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.035em]">The stack.</h2>
            <div className="flex flex-wrap gap-2">
              {base.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </AnimatedSection>
        </section>
      )}

      <section className="wrap" style={{ paddingBlock: "clamp(64px,8vw,100px)" }}>
        <AnimatedSection>
          <Link
            href={`/project/${next.slug}`}
            className="card flex items-center justify-between gap-6 bg-accent px-8 py-9 text-foreground no-underline hover:text-foreground md:px-11"
          >
            <span>
              <span className="mb-2 block text-sm font-bold">Next project</span>
              <span className="block font-heading text-[clamp(32px,4vw,48px)] font-extrabold leading-none tracking-[-0.03em]">{next.title}</span>
            </span>
            <span className="font-heading text-5xl font-extrabold">→</span>
          </Link>
        </AnimatedSection>
      </section>

      <CtaBand title="Got a project like this one?" secondaryLabel="All projects →" secondaryHref="/projects" />
    </div>
  );
}
