// components/sections/Experience.tsx
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Building2, GraduationCap, Laptop, Store } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { IconTile } from "@/components/shared/IconTile";

// Current roles first, then past roles, then education.
const experiences = [
  {
    icon: Building2,
    role: "Full Stack Engineer",
    org: "Decrypted Labs",
    period: "Jun 2024 to Present",
    type: "Full time",
    points: [
      "Built three RWA tokenization platforms on Ethereum, BNB Chain and Algorand",
      "Shipped an embeddable RAG chat widget and AI agents into live client products",
      "Delivered LightNX, a full defence procurement platform",
      "IAMDivinity billing platform joining fiat and on chain payments",
      "Built TOWINTEL, a live dispatch platform for a real towing company",
      "StablePal, a Solana payments platform for freelancers and gig workers",
      "Owned deployment, CI/CD and staging pipelines end to end",
    ],
  },
  {
    icon: Laptop,
    role: "Freelance Engineer",
    org: "Upwork and direct clients",
    period: "2021 to Present",
    type: "Freelance",
    points: [
      "AI automation builds for small teams and founders",
      "Smart contract development and dApp integration",
      "Practice management CRMs for a chiropractic clinic and a medical billing office",
      "Shopify and storefront builds for UAE and European clients",
    ],
  },
  {
    icon: Store,
    role: "MERN Stack Engineer",
    org: "Ecommerce Inside",
    period: "Jul 2022 to Jun 2024",
    type: "Full time",
    points: [
      "Built responsive websites with React, Tailwind and Bootstrap",
      "Wrote Express APIs with MongoDB behind the frontend features",
      "Debugged UI issues and made pages render faster across devices",
    ],
  },
  {
    icon: GraduationCap,
    role: "Computer Science",
    org: "Virtual University of Pakistan",
    period: "2022 to Present",
    type: "Education",
    points: [
      "Studying computer science alongside full time engineering work",
      "Currently going deeper on agent orchestration with LangGraph",
    ],
  },
];

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // The line grows and shrinks with the scroll position, so it follows the reader both ways.
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section id="experience" className="bg-surface border-y-2 border-foreground" style={{ paddingBlock: "clamp(56px,9vw,110px)" }}>
      <div className="wrap">
        <AnimatedSection className="mb-9 md:mb-12">
          <h2 className="m-0 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">Where I&apos;ve worked.</h2>
        </AnimatedSection>

        <div ref={timeline} className="relative">
          <div aria-hidden="true" className="absolute inset-y-0 left-[22px] w-1 rounded-full bg-foreground/12">
            <motion.div className="h-full w-full origin-top rounded-full bg-accent" style={{ scaleY: reduceMotion ? 1 : progress }} />
          </div>

          <ol className="m-0 list-none p-0">
            {experiences.map((exp, i) => (
              <li key={exp.org} className="pb-11 last:pb-0 md:pb-16">
                <AnimatedSection
                  delay={i * 0.05}
                  className="grid grid-cols-[48px_1fr] gap-x-4 md:grid-cols-[48px_240px_1fr] md:gap-x-8"
                >
                  <IconTile icon={exp.icon} className="relative row-span-2 md:row-span-1" />
                  <div>
                    <div className="font-heading text-[19px] font-extrabold leading-tight md:text-[22px]">{exp.period}</div>
                    <div className="mt-1 text-[13px] text-foreground/55">{exp.type}</div>
                  </div>
                  <div className="col-start-2 mt-4 min-w-0 md:col-start-3 md:mt-0">
                    <h3 className="m-0 text-[26px] leading-[1.05] md:text-[30px]">{exp.role}</h3>
                    <div className="mt-1.5 text-[16px] font-semibold">{exp.org}</div>
                    <ul className="mt-4.5 grid list-none grid-cols-1 gap-x-8 gap-y-2.5 p-0 lg:grid-cols-2">
                      {exp.points.map((pt) => (
                        <li key={pt} className="relative pl-5.5 text-[15.5px] leading-snug text-foreground/80">
                          <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-accent" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
