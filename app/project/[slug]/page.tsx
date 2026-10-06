// app/project/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, User } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { getProjectDetail } from "@/lib/data/projectDetails";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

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
  const base = projects.find((p) => p.slug === slug);
  if (!base) notFound();

  const detail = getProjectDetail(slug);

  return (
    <div className="pt-28 pb-24">
      <div className="wrap">
        {/* Back */}
        <AnimatedSection className="mb-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            All projects
          </Link>
        </AnimatedSection>

        {/* Hero */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-8">
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: `${base.accent}18`,
                    color: base.accent,
                    border: `1px solid ${base.accent}30`,
                  }}
                >
                  {base.type}
                </span>
                <span className="text-xs text-muted-foreground">{base.year}</span>
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground leading-tight mb-6">
                {base.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {detail?.summary ?? base.description}
              </p>
            </AnimatedSection>
          </div>

          {/* Meta sidebar */}
          <div className="lg:col-span-4">
            <AnimatedSection delay={0.12}>
              <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
                {detail?.role && (
                  <div className="flex items-start gap-3">
                    <User size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Role</p>
                      <p className="text-sm text-foreground">{detail.role}</p>
                    </div>
                  </div>
                )}
                {detail?.duration && (
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="text-sm text-foreground">{detail.duration}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <Calendar size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Year</p>
                    <p className="text-sm text-foreground">{base.year}</p>
                  </div>
                </div>
                {base.url && (
                  <div className="pt-3 border-t border-border">
                    <a
                      href={base.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-accent hover:underline"
                    >
                      Live project
                      <ArrowUpRight
                        size={13}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Colored banner strip */}
        <AnimatedSection>
          <div
            className="rounded-2xl h-40 mb-16 border border-border"
            style={{
              background: `linear-gradient(135deg, ${base.bgFrom ?? "var(--color-card)"} 0%, ${base.bgTo ?? "var(--color-card)"} 100%)`,
            }}
          />
        </AnimatedSection>

        {detail ? (
          <>
            {/* Overview */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-5">
                Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base max-w-3xl">
                {detail.overview}
              </p>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                What I built
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {detail.features.map((f, i) => (
                  <AnimatedSection key={f.title} delay={i * 0.07}>
                    <div className="rounded-xl border border-border bg-card p-5 h-full">
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: detail.accent }}
                        />
                        <p className="font-medium text-sm text-foreground">{f.title}</p>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Challenges */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                Challenges solved
              </h2>
              <div className="space-y-4 max-w-3xl">
                {detail.challenges.map((c, i) => (
                  <AnimatedSection key={i} delay={i * 0.06}>
                    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                      <span
                        className="font-heading font-bold text-2xl shrink-0 leading-none"
                        style={{ color: `${detail.accent}35` }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                        {c}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Stack */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                Tech stack
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {detail.stack.map((s) => (
                  <div key={s.category} className="rounded-xl border border-border bg-card p-5">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: detail.accent }}
                    >
                      {s.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span key={item} className="tag text-[11px] px-2 py-1">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </>
        ) : (
          /* Fallback for projects without detail data */
          <AnimatedSection className="mb-16">
            <div className="rounded-2xl border border-border bg-card p-8">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {base.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* CTA */}
        <AnimatedSection>
          <div className="rounded-2xl border border-border bg-card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-heading font-semibold text-lg text-foreground mb-1">
                Need something built?
              </p>
              <p className="text-sm text-muted-foreground">
                I&apos;m open to new projects. Let&apos;s talk about what you&apos;re building.
              </p>
            </div>
            <a
              href="mailto:codewithumair867@gmail.com"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-all duration-200"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
