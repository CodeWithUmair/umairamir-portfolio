// components/sections/Experience.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const experiences = [
  {
    role: "Full Stack and AI Engineer",
    org: "Decrypted Labs",
    period: "2022 to Present",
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
  return (
    <section id="experience" className="bg-surface border-y-2 border-foreground" style={{ paddingBlock: "clamp(72px,9vw,110px)" }}>
      <div className="wrap">
        <AnimatedSection className="mb-12">
          <h2 className="m-0 text-[clamp(36px,5vw,64px)] leading-none tracking-[-0.035em]">Where I&apos;ve worked.</h2>
        </AnimatedSection>

        <div className="flex flex-col">
          {experiences.map((exp, i) => (
            <AnimatedSection key={exp.org} delay={i * 0.07}>
              <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6 md:gap-14 border-t-2 border-foreground" style={{ padding: "38px 0" }}>
                <div>
                  <div className="font-heading text-[24px] font-extrabold">{exp.period}</div>
                  <div className="text-[13px] text-foreground/55 mt-1.5">{exp.type}</div>
                </div>
                <div>
                  <h3 className="m-0 text-[30px] leading-[1.05]">{exp.role}</h3>
                  <div className="text-[16px] font-semibold mt-1.5">{exp.org}</div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 mt-4.5 list-none p-0">
                    {exp.points.map((pt) => (
                      <li key={pt} className="relative pl-5.5 text-[15.5px] leading-snug text-foreground/80">
                        <span className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
