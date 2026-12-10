// components/sections/About.tsx
import { Briefcase, Globe, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { IconTile } from "@/components/shared/IconTile";

const highlights = [
  "Full-Stack MERN Developer",
  "Web3 & Blockchain",
  "AI Integrations",
  "Open to Remote Work",
];

export function About() {
  return (
    <section id="about" className="pt-8 pb-14 md:pt-16 md:pb-28">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start">
          {/* Left: label + tags */}
          <div className="lg:col-span-4 min-w-0">
            <AnimatedSection>
              <p className="section-label mb-8">About</p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <span key={h} className="tag tag-neutral">
                    {h}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: bio */}
          <div className="lg:col-span-8 space-y-6 min-w-0">
            <AnimatedSection delay={0.1}>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-foreground leading-[1.04] tracking-[-0.025em]">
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
                My work spans a pretty wide range, but a pattern keeps showing up: someone
                is running a real business on spreadsheets, radio calls or a paper form,
                and needs it turned into software that doesn&apos;t fall over. I&apos;ve
                built dispatch software a towing company runs its daily jobs on, fiat
                and on-chain payment rails for an MLM platform, RWA tokenization contracts
                across three different blockchains, and practice management CRMs for two
                separate healthcare businesses.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                On the AI side, I&apos;m past the tutorial stage — I&apos;ve shipped a RAG
                chat widget that reads a website&apos;s own content and answers visitor
                questions from it, and I use LangChain and LangGraph for agent work day to
                day, not as something I&apos;m still learning. Outside client work, I&apos;m
                a CS student at Virtual University and I&apos;m building toward my own
                SaaS products in whatever time is left over.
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
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t-2 border-foreground">
                {[
                  { icon: MapPin, label: "Location", value: "Karachi, Pakistan" },
                  { icon: Briefcase, label: "Current role", value: "Full-Stack Dev @ Decrypted Labs" },
                  { icon: Globe, label: "Open to", value: "Remote roles & freelance" },
                ].map((fact) => (
                  <div key={fact.label} className="flex items-center gap-4 bg-surface border-2 border-foreground p-4 sm:block sm:p-5" style={{ borderRadius: "var(--radius-md)" }}>
                    <IconTile icon={fact.icon} className="sm:mb-3" />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
                        {fact.label}
                      </p>
                      <p className="text-sm text-foreground">{fact.value}</p>
                    </div>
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
