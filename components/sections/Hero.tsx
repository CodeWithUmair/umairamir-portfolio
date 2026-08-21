// components/sections/Hero.tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ROTATING_WORDS = ["go live", "stay live", "ship fast", "hold up"];

interface HeroProps {
  showPortrait?: boolean;
}

const tiles = [
  { kicker: "LLMs · Agents", label: "AI & RAG", className: "mt-5 bg-accent text-accent-foreground shadow-brutal" },
  { kicker: "ETH · BNB · Algorand", label: "RWA / Web3", className: "bg-foreground text-background shadow-brutal-accent" },
  { kicker: "Next.js · Node", label: "Full Stack", className: "-mt-0.5 bg-accent-200 text-accent-900 shadow-brutal" },
  { kicker: "Automation · AI", label: "Medical CRM", className: "-mt-5 bg-card text-foreground shadow-brutal" },
];

export function Hero({ showPortrait = true }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2300);
    return () => clearInterval(id);
  }, []);

  const word = ROTATING_WORDS[wordIndex];

  return (
    <header id="top" className="relative overflow-hidden">
      <div
        className="wrap relative z-10 grid items-center gap-9 lg:gap-16"
        style={{
          padding: "clamp(48px,5.5vw,88px) 0 clamp(56px,7vw,108px)",
          gridTemplateColumns: showPortrait ? "minmax(0,1.05fr) minmax(0,.95fr)" : "minmax(0,1fr)",
        }}
      >
        <div className="min-w-0">
          <AnimatedSection>
            <span
              className="inline-flex items-center gap-2 mb-7 text-[12px] font-mono tracking-wide px-3.5 py-1.5"
              style={{ borderRadius: "var(--radius-full)", border: "1px solid color-mix(in srgb, var(--color-accent) 25%, transparent)", background: "var(--color-accent-200)", color: "var(--color-accent-900)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              AI Agents &middot; RAG &middot; RWA &middot; Smart Contracts
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.06}>
            <h1 className="font-heading font-extrabold text-[clamp(44px,5vw,76px)] leading-[0.98] tracking-[-0.035em] m-0">
              <span className="block">I build software that</span>
              <span className="block relative whitespace-nowrap" style={{ minHeight: "1.04em" }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: "0.45em" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="inline-block text-accent relative"
                  >
                    {word}
                    <span className="absolute inset-x-0 bottom-2 -z-10 h-3 rounded-sm bg-accent/20" />
                  </motion.span>
                </AnimatePresence>
                .
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <p className="text-xl leading-[1.58] max-w-[56ch] mt-7.5 text-foreground/84">
              Four years deep in two hard things: AI systems that do real work,
              and blockchain platforms that move real money. I have shipped
              three RWA tokenization platforms across Ethereum, BNB Chain and
              Algorand, plus AI agents, RAG pipelines and medical CRMs running
              automation in production.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.18}>
            <p className="text-lg leading-[1.55] max-w-[52ch] mt-4 text-foreground/70">
              Bring me the problem everyone else called complicated. I scope
              it, build it, deploy it, and stay until it works.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.24} className="flex flex-wrap gap-3.5 mt-9">
            <Link href="/#contact" className="btn btn-primary text-[16px]" style={{ padding: "14px 28px" }}>
              Hire me for your build
            </Link>
            <Link href="/case-studies" className="btn btn-secondary text-[16px]" style={{ padding: "14px 28px" }}>
              See what I solved
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className="flex flex-wrap items-center gap-2.5 mt-7.5">
            <span className="text-sm text-muted-foreground">
              Currently Full Stack and AI Engineer at Decrypted Labs
            </span>
            <span className="tag tag-accent">AI Agents</span>
            <span className="tag tag-accent">RAG</span>
            <span className="tag tag-neutral">RWA</span>
            <span className="tag tag-neutral">Smart Contracts</span>
          </AnimatedSection>
        </div>

        {showPortrait && (
          <AnimatedSection delay={0.15} className="relative grid grid-cols-2 gap-4">
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className={`flex min-h-[148px] flex-col justify-between rounded-[20px] border-2 border-foreground p-5 ${tile.className}`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] opacity-70">
                  {tile.kicker}
                </span>
                <span className="font-heading text-2xl font-bold leading-none">
                  {tile.label}
                </span>
              </div>
            ))}

            <div
              className="absolute -top-4 -right-2.5 flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-3.5 py-2 shadow-brutal-sm"
              style={{ animation: "floaty 4s ease-in-out infinite" }}
            >
              <span className="size-2 rounded-full bg-accent" style={{ animation: "pulsey 1.8s ease-in-out infinite" }} />
              <span className="text-[13px] font-semibold">Shipping in production</span>
            </div>
          </AnimatedSection>
        )}
      </div>
    </header>
  );
}
