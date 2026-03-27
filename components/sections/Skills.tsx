// components/sections/Skills.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Link,
  Zap,
  Settings,
  Layout,
} from "lucide-react";
import { skillCategories } from "@/lib/data/skills";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const iconMap: Record<string, React.ElementType> = {
  monitor: Monitor,
  server: Server,
  database: Database,
  link: Link,
  zap: Zap,
  settings: Settings,
  layout: Layout,
};

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].name);

  const current = skillCategories.find((c) => c.name === active)!;

  return (
    <section id="skills" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Stack</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-xl">
              Tools I reach for when things need to get built.
            </h2>
          </AnimatedSection>
        </div>

        {/* Layout: category tabs on left, skills on right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Category tabs */}
          <AnimatedSection className="lg:col-span-4">
            <div className="space-y-1">
              {skillCategories.map((cat) => {
                const Icon = iconMap[cat.icon];
                const isActive = cat.name === active;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setActive(cat.name)}
                    className={`w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-card border border-border text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={`shrink-0 transition-colors ${
                        isActive ? "text-accent" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span className="text-sm font-medium">{cat.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Skills grid */}
          <div className="lg:col-span-8">
            <AnimatedSection>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3"
              >
                {current.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex items-center px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground hover:border-border-strong hover:bg-card-hover transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatedSection>

            {/* Progress bars — visual weight of each category */}
            <AnimatedSection delay={0.15} className="mt-12 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-5">
                Experience depth
              </p>
              <div className="space-y-3">
                {[
                  { label: "Frontend", pct: 92 },
                  { label: "Backend / APIs", pct: 88 },
                  { label: "Blockchain / Web3", pct: 78 },
                  { label: "AI & Automation", pct: 65 },
                  { label: "DevOps", pct: 70 },
                ].map((bar) => (
                  <div key={bar.label} className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground w-32 shrink-0">
                      {bar.label}
                    </span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
