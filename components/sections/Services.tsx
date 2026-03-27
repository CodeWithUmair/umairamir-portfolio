// components/sections/Services.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import {
  Code2,
  Blocks,
  Bot,
  ShoppingBag,
  Rocket,
  Settings2,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Web Apps",
    description:
      "End-to-end MERN/Next.js applications. From database schema to deployed product. I handle the full stack so you don't have to coordinate between multiple devs.",
    tags: ["Next.js", "Node.js", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Blocks,
    title: "Web3 & Blockchain",
    description:
      "Smart contracts, DeFi platforms, NFT dApps, tokenization. EVM-compatible chains plus Algorand. I write the contracts and wire them to the frontend.",
    tags: ["Solidity", "Ethers.js", "Hardhat", "ERC-20"],
  },
  {
    icon: Bot,
    title: "AI Integrations",
    description:
      "LLM-powered features, automation pipelines, OpenAI integrations, and agent tooling. I build AI into your product — not as a gimmick, but where it actually helps.",
    tags: ["OpenAI", "LangChain", "LangGraph", "Automation"],
  },
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Custom Liquid sections, theme customization, metafield-driven content, and Dawn/Horizon modifications. Storefront work that doesn't break on the next theme update.",
    tags: ["Liquid", "Dawn", "Horizon", "Metafields"],
  },
  {
    icon: Rocket,
    title: "B2B SaaS Platforms",
    description:
      "Complex business applications — admin panels, multi-role auth, data workflows, and integrations. Built to scale and maintained long-term.",
    tags: ["NestJS", "Prisma", "Role-based Auth"],
  },
  {
    icon: Settings2,
    title: "DevOps & Deployment",
    description:
      "DigitalOcean, Vercel, PM2, Nginx. I deploy, configure, and maintain. Staging environments, CI/CD, domain setup — the infrastructure side of shipping.",
    tags: ["DigitalOcean", "Vercel", "PM2", "Nginx"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Services</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-md">
              What I can build for you.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              I work across the full stack. Below is what I do and what kind of
              projects I take on.
            </p>
          </AnimatedSection>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.07}>
                <div className="group glass-card rounded-2xl p-6 h-full hover:bg-card-hover hover:border-border-strong transition-all duration-200">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center mb-5 group-hover:border-border-strong transition-colors">
                    <Icon size={18} className="text-accent" />
                  </div>

                  <h3 className="font-heading font-semibold text-base text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {service.tags.map((t) => (
                      <span key={t} className="tag text-[11px] px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
