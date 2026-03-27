// components/shared/Marquee.tsx
"use client";

import { useRef } from "react";

const items = [
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "Solidity",
  "Ethers.js",
  "Tailwind CSS",
  "NestJS",
  "OpenAI",
  "LangChain",
  "GSAP",
  "Framer Motion",
  "Shopify Liquid",
  "DigitalOcean",
  "Vercel",
  "Hardhat",
  "Redis",
  "GraphQL",
];

// Double for seamless loop
const doubled = [...items, ...items];

export function Marquee() {
  const pausedRef = useRef(false);

  return (
    <div
      className="relative overflow-hidden py-5 border-y border-border"
      style={{ background: "var(--color-surface)" }}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
        style={{
          background:
            "linear-gradient(90deg, var(--color-surface) 0%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
        style={{
          background:
            "linear-gradient(270deg, var(--color-surface) 0%, transparent 100%)",
        }}
      />

      <div
        className="flex gap-8 w-max"
        style={{ animation: "marquee 40s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-2 shrink-0"
          >
            <span
              className="w-1 h-1 rounded-full shrink-0"
              style={{ background: "var(--color-accent)" }}
            />
            <span
              className="text-sm font-medium whitespace-nowrap"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
