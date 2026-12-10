// components/sections/Skills.tsx
import { skillCategories } from "@/lib/data/skills";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Marquee } from "@/components/shared/Marquee";
import { IconTile } from "@/components/shared/IconTile";

const marqueeTop = [
  "AI Agents", "LangGraph", "RAG", "OpenAI", "LangChain", "Vector Search",
  "Automation", "LLM Ops", "Next.js", "TypeScript", "NestJS", "PostgreSQL",
];
const marqueeBottom = [
  "RWA Tokenization", "Solidity", "Ethereum", "BNB Chain", "Algorand",
  "Smart Contracts", "Ethers.js", "Hardhat", "DeFi", "IPFS", "Web3", "Medical CRM",
];

export function Skills() {
  return (
    <section id="skills" className="bg-surface border-y-2 border-foreground">
      <div className="flex flex-col gap-4.5 overflow-hidden" style={{ padding: "clamp(36px,4vw,56px) 0" }}>
        <Marquee items={marqueeTop} direction="left" tone="accent" durationSec={42} />
        <Marquee items={marqueeBottom} direction="right" tone="accent-2" durationSec={48} />
      </div>

      <div className="wrap border-t border-border" style={{ paddingBlock: "clamp(48px,8vw,112px)" }}>
        <AnimatedSection className="max-w-xl mb-12">
          <p className="section-label mb-4">Stack</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
            What I reach for when it has to work.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-9">
          {skillCategories.map((group, i) => (
            <AnimatedSection key={group.name} delay={i * 0.07}>
              <div className="border-t-2 border-foreground pt-5">
                <div className="mb-4 flex items-center gap-3">
                  <IconTile icon={group.icon} />
                  <div className="font-heading text-[21px] font-bold">{group.name}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tag tag-neutral">{skill}</span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
