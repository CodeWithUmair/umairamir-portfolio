"use client";

import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Briefcase } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const socials = [
  {
    label: "Email",
    value: "codewithumair867@gmail.com",
    href: "mailto:codewithumair867@gmail.com",
    icon: Mail,
    description: "Best for project inquiries",
  },
  {
    label: "GitHub",
    value: "github.com/CodeWithUmair",
    href: "https://github.com/CodeWithUmair",
    icon: Github,
    description: "See what I'm building",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/umair-amir",
    href: "https://www.linkedin.com/in/umair-amir/",
    icon: Linkedin,
    description: "Connect professionally",
  },
  {
    label: "Twitter / X",
    value: "@Umair__Amir",
    href: "https://x.com/Umair__Amir",
    icon: Twitter,
    description: "Follow along",
  },
  {
    label: "Upwork",
    value: "Hire me on Upwork",
    href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1",
    icon: Briefcase,
    description: "Contract work",
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-6">
            <AnimatedSection>
              <p className="section-label mb-4">Contact</p>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-6" style={{ color: "var(--color-foreground)" }}>
                Got a project?
                <br />
                Let&apos;s get it built.
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.14}>
              <p className="leading-relaxed mb-8 max-w-md" style={{ color: "var(--color-muted-foreground)" }}>
                I&apos;m open to new client work, remote roles, and interesting
                long-term collaborations. Send me a message with what you&apos;re working
                on and I&apos;ll get back within 24 hours.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <a
                href="mailto:codewithumair867@gmail.com"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-base transition-all duration-200 glow-accent"
                style={{ background: "var(--color-accent)", color: "var(--color-accent-foreground)" }}
              >
                Send me an email
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </AnimatedSection>

            <AnimatedSection delay={0.26}>
              <div className="mt-8 flex items-center gap-3 text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--color-accent)" }} />
                Also available on{" "}
                <a
                  href="https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors font-medium"
                  style={{ color: "var(--color-foreground)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--color-accent)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--color-foreground)")}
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
                  <AnimatedSection key={s.label} delay={i * 0.07} direction="right">
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-5 rounded-xl border transition-all duration-200"
                      style={{ background: "var(--color-card)", borderColor: "var(--color-border)" }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = "var(--color-card-hover)";
                        e.currentTarget.style.borderColor = "var(--color-border-strong)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "var(--color-card)";
                        e.currentTarget.style.borderColor = "var(--color-border)";
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-full border flex items-center justify-center transition-all"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)" }}
                      >
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs mb-0.5" style={{ color: "var(--color-muted-foreground)" }}>{s.label}</p>
                        <p className="text-sm font-medium truncate" style={{ color: "var(--color-foreground)" }}>{s.value}</p>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        style={{ color: "var(--color-muted-foreground)" }}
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
