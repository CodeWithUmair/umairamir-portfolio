"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Github, Linkedin, ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: "easeOut", delay: 0.85 } },
};

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(196,255,77,0.028) 0%, transparent 65%)",
        transition: "left 0.18s ease-out, top 0.18s ease-out",
        top: "50%",
        left: "50%",
      }}
    />
  );
}

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      id="hero"
    >
      {/* Subtle cursor glow — desktop only */}
      <div className="hidden md:block">
        <CursorGlow />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

      {/* Static radial glows */}
      <div
        className="absolute -left-60 top-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,255,77,0.045) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute -right-80 bottom-0 w-[800px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(79,195,247,0.032) 0%, transparent 65%)",
        }}
      />

      <div className="wrap pt-28 pb-16 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-5xl"
        >
          {/* Availability + location pill row */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Available for new projects
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
              🇵🇰 Karachi · Remote-first
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="font-heading font-bold leading-[1.06] tracking-tight text-foreground mb-7"
            style={{ fontSize: "clamp(2.9rem, 6.8vw, 5.8rem)" }}
          >
            I build{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C4FF4D 0%, #8FB82A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              production-grade
            </span>
            <br />
            web apps that{" "}
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-foreground) 0%, var(--color-muted-foreground) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              actually ship.
            </em>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10 text-balance"
          >
            Full-stack developer with 4+ years building MERN apps, Web3 platforms,
            and AI-powered tools. I work at Decrypted Labs and take on select clients
            through Upwork. If it needs to be built right — I&apos;m the one to call.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium text-sm hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/10"
            >
              See My Work
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-foreground font-medium text-sm hover:border-border-strong hover:bg-card transition-all duration-200"
            >
              Let&apos;s Talk
            </Link>
            <a
              href="mailto:codewithumair867@gmail.com"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ml-1"
            >
              codewithumair867@gmail.com
              <ArrowUpRight
                size={13}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </a>
          </motion.div>

          {/* Social + location row */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-5">
            <a
              href="https://github.com/CodeWithUmair"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={15} />
              GitHub
            </a>
            <span className="w-px h-4 bg-border" />
            <a
              href="https://www.linkedin.com/in/umair-amir/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <span className="w-px h-4 bg-border" />
            <a
              href="https://upwork.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Upwork
            </a>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="mt-20 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "4+", label: "Years of experience" },
            { number: "30+", label: "Projects shipped" },
            { number: "15+", label: "Happy clients" },
            { number: "3", label: "Core domains" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading font-bold text-4xl text-foreground leading-none">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground tracking-[0.18em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-border to-transparent" />
      </motion.div>
    </section>
  );
}