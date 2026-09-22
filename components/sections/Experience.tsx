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
    <section id="experience" className="section-pad">
      <div className="wrap">
        <AnimatedSection className="max-w-xl mb-13">
          <p className="section-label mb-4">Experience</p>
          <h2 className="text-[clamp(34px,3.7vw,54px)] leading-[1.04] tracking-[-0.028em]">
            Four years, shipping the hard parts.
          </h2>
        </AnimatedSection>

        <div className="flex flex-col">
          {experiences.map((exp, i) => (
            <AnimatedSection key={exp.org} delay={i * 0.07}>
              <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6 md:gap-14 border-t-2 border-foreground" style={{ padding: "38px 0" }}>
                <div>
                  <div className="text-[14.5px] font-bold text-accent-700">{exp.period}</div>
                  <div className="text-[13px] text-foreground/55 mt-1.5">{exp.type}</div>
                </div>
                <div>
                  <h3 className="text-[28px]">{exp.role}</h3>
                  <div className="text-[15.5px] font-bold text-accent-2-700 mt-1.5">{exp.org}</div>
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
