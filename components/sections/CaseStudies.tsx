// components/sections/CaseStudies.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/data/caseStudies";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function CaseStudies() {
  const [open, setOpen] = useState<string | null>(caseStudies[0].slug);

  return (
    <section
      id="case-studies"
      className="section-pad border-t border-border"
      style={{
        background:
          "linear-gradient(180deg, var(--color-background) 0%, var(--color-surface) 50%, var(--color-background) 100%)",
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Case Studies</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-xl">
              The full story behind the work that mattered most.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed">
              Not just what I built, but why it was needed, what problems I actually
              had to solve, and what the outcome looked like.
            </p>
          </AnimatedSection>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {caseStudies.map((cs, i) => {
            const isOpen = open === cs.slug;
            return (
              <AnimatedSection key={cs.slug} delay={i * 0.08}>
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-border-strong bg-card"
                      : "border-border bg-surface hover:border-border-strong hover:bg-card"
                  }`}
                >
                  {/* Trigger */}
                  <button
                    onClick={() => setOpen(isOpen ? null : cs.slug)}
                    className="w-full text-left px-7 py-6 flex items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-6 min-w-0">
                      <span
                        className="font-heading font-bold text-4xl shrink-0"
                        style={{ color: `${cs.accent}30` }}
                      >
                        {cs.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                            style={{
                              background: `${cs.accent}15`,
                              color: cs.accent,
                              border: `1px solid ${cs.accent}28`,
                            }}
                          >
                            {cs.type}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {cs.client} · {cs.year}
                          </span>
                        </div>
                        <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground truncate">
                          {cs.title}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-7 pb-8 border-t border-border pt-6">
                          {/* Summary */}
                          <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
                            {cs.summary}
                          </p>

                          {/* Three columns: problem / solution / outcome */}
                          <div className="grid md:grid-cols-3 gap-6 mb-8">
                            {[
                              {
                                label: "The Problem",
                                content: cs.problem,
                                color: "#F87171",
                              },
                              {
                                label: "The Solution",
                                content: cs.solution,
                                color: cs.accent,
                              },
                              {
                                label: "The Outcome",
                                content: cs.outcome,
                                color: "#4ADE80",
                              },
                            ].map((block) => (
                              <div
                                key={block.label}
                                className="rounded-xl p-5 bg-background border border-border"
                              >
                                <p
                                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                                  style={{ color: block.color }}
                                >
                                  {block.label}
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {block.content}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Stack + highlights row */}
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Stack */}
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                                Tech Stack
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {cs.stack.map((s) => (
                                  <span key={s} className="tag">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                            {/* Highlights */}
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                                Key Highlights
                              </p>
                              <ul className="space-y-2">
                                {cs.highlights.map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                  >
                                    <span
                                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                                      style={{ background: cs.accent }}
                                    />
                                    {h}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Footer CTA */}
        <AnimatedSection delay={0.1}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Have a project in mind?{" "}
              <span className="text-accent">Let&apos;s talk</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform text-accent"
              />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
