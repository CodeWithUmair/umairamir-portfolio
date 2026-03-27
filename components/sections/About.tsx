// components/sections/About.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/badge";

const highlights = [
  "Full-Stack MERN Developer",
  "Web3 & Blockchain",
  "AI Integrations",
  "Open to Remote Work",
];

export function About() {
  return (
    <section id="about" className="section-pad border-t border-border">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left: label + tags */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="section-label mb-8">About</p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <Badge key={h} variant="outline">
                    {h}
                  </Badge>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: bio */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatedSection delay={0.1}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight">
                I write code that gets used by real people, for real businesses.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.18}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                I&apos;m Umair — a full-stack developer based in Pakistan with 4+ years
                building production apps. I currently work at{" "}
                <span className="text-foreground">Decrypted Labs</span>, a Web3 and AI
                development company, where I handle everything from Next.js frontends to
                blockchain integrations to deploying on DigitalOcean.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.24}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                My work spans a pretty wide range — MERN stack applications, DeFi
                platforms, AI-powered tools, Shopify themes, and B2B SaaS products.
                I&apos;ve built MLM billing systems, defence procurement platforms,
                NFT dApps, and social scheduling tools. Not because I chase trends, but
                because clients come with real problems and I figure out how to solve them.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Outside client work, I&apos;m a CS student at Virtual University and
                actively building toward my own SaaS products. I&apos;m currently
                learning LangChain and LangGraph to add AI agent development to my stack
                — not for the resume bullet, but because I see where the market is going.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.36}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                If you need someone who can scope a project, build it, debug it, and deploy
                it without hand-holding — I&apos;m the person.
              </p>
            </AnimatedSection>

            {/* Quick facts */}
            <AnimatedSection delay={0.42}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border">
                {[
                  { label: "Location", value: "Karachi, Pakistan" },
                  { label: "Current role", value: "Full-Stack Dev @ Decrypted Labs" },
                  { label: "Open to", value: "Remote roles & freelance" },
                ].map((fact) => (
                  <div key={fact.label}>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {fact.label}
                    </p>
                    <p className="text-sm text-foreground">{fact.value}</p>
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
