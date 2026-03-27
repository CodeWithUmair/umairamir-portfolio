"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

function useIsDark() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return true;
    return theme === "dark";
}

export default function ProjectsClient() {
    const isDark = useIsDark();

    return (
        <div className="pt-28 pb-20">
            <div className="wrap">
                <AnimatedSection className="mb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm transition-colors"
                        style={{ color: "var(--color-muted-foreground)" }}
                    >
                        <ArrowLeft size={14} />
                        Back home
                    </Link>
                </AnimatedSection>

                <AnimatedSection className="mb-14">
                    <p className="section-label mb-3">All Work</p>
                    <h1
                        className="font-heading font-bold text-4xl md:text-5xl leading-tight"
                        style={{ color: "var(--color-foreground)" }}
                    >
                        Every project I&apos;ve shipped.
                    </h1>
                    <p
                        className="mt-4 max-w-xl leading-relaxed"
                        style={{ color: "var(--color-muted-foreground)" }}
                    >
                        {projects.length} projects across Web3, AI tools, SaaS platforms,
                        and e-commerce. Ranging from solo builds to multi-month client
                        engagements.
                    </p>
                </AnimatedSection>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, i) => (
                        <AnimatedSection key={project.slug} delay={i * 0.06}>
                            <Link
                                href={`/project/${project.slug}`}
                                className="group relative rounded-2xl overflow-hidden border flex flex-col min-h-[220px] p-6 transition-all duration-300"
                                style={{
                                    background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight
                                        } 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                                    borderColor: "var(--color-border)",
                                    display: "flex",
                                }}
                                onMouseEnter={(e) =>
                                (e.currentTarget.style.borderColor =
                                    "var(--color-border-strong)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.borderColor = "var(--color-border)")
                                }
                            >
                                {/* Top row */}
                                <div className="flex items-start justify-between mb-auto">
                                    <div className="flex items-center gap-2 flex-wrap">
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
                                        <span
                                            className="text-xs"
                                            style={{ color: "var(--color-muted-foreground)" }}
                                        >
                                            {project.year}
                                        </span>
                                    </div>
                                    <span
                                        className="w-8 h-8 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200 shrink-0"
                                        style={{
                                            borderColor: "var(--color-border)",
                                            color: "var(--color-muted-foreground)",
                                            background: "var(--color-card)",
                                        }}
                                    >
                                        <ArrowUpRight size={13} />
                                    </span>
                                </div>

                                {/* Bottom */}
                                <div className="mt-5">
                                    <h2
                                        className="font-heading font-semibold text-lg mb-2"
                                        style={{ color: "var(--color-foreground)" }}
                                    >
                                        {project.title}
                                    </h2>
                                    <p
                                        className="text-sm leading-relaxed mb-4 line-clamp-2"
                                        style={{ color: "var(--color-muted-foreground)" }}
                                    >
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
                            </Link>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
}