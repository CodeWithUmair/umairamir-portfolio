import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const socials = [
  {
    label: "Email",
    value: "hello@umairamir.com",
    href: "mailto:hello@umairamir.com",
    icon: Mail,
    description: "Best for project inquiries",
  },
  {
    label: "GitHub",
    value: "github.com/umairamirdev",
    href: "https://github.com/umairamirdev",
    icon: Github,
    description: "See what I'm building",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/umair-amir",
    href: "https://linkedin.com/in/umair-amir",
    icon: Linkedin,
    description: "Connect professionally",
  },
  {
    label: "Twitter / X",
    value: "@umairamirdev",
    href: "https://twitter.com/umairamirdev",
    icon: Twitter,
    description: "Follow along",
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad border-t border-border">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-6">
            <AnimatedSection>
              <p className="section-label mb-4">Contact</p>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mb-6">
                Got a project?
                <br />
                Let&apos;s get it built.
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.14}>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
                I&apos;m open to new client work, remote roles, and interesting
                long-term collaborations. Send me a message with what you&apos;re working
                on and I&apos;ll get back within 24 hours.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <a
                href="mailto:hello@umairamir.com"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium text-base hover:bg-accent/90 transition-all duration-200 glow-accent"
              >
                Send me an email
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </AnimatedSection>

            {/* Upwork callout */}
            <AnimatedSection delay={0.26}>
              <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Also available on{" "}
                <a
                  href="https://upwork.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors"
                >
                  Upwork
                </a>{" "}
                for contract work
              </div>
            </AnimatedSection>
          </div>

          {/* Right: social cards */}
          <div className="lg:col-span-6">
            <div className="space-y-3">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <AnimatedSection key={s.label} delay={i * 0.08} direction="right">
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-5 rounded-xl border border-border bg-card hover:bg-card-hover hover:border-border-strong transition-all duration-200"
                    >
                      <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-foreground group-hover:border-border-strong transition-all">
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground mb-0.5">
                          {s.label}
                        </p>
                        <p className="text-sm text-foreground font-medium truncate">
                          {s.value}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
