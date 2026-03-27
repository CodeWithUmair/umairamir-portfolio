// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, Briefcase } from "lucide-react";

const socials = [
  { href: "https://github.com/CodeWithUmair",        icon: Github,    label: "GitHub" },
  { href: "https://www.linkedin.com/in/umair-amir/",  icon: Linkedin,  label: "LinkedIn" },
  { href: "https://x.com/Umair__Amir",                icon: Twitter,   label: "Twitter / X" },
  { href: "mailto:codewithumair867@gmail.com",        icon: Mail,      label: "Email" },
  { href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1", icon: Briefcase, label: "Upwork" },
];

const footerLinks = [
  { href: "/#about",        label: "About" },
  { href: "/#services",     label: "Services" },
  { href: "/#projects",     label: "Work" },
  { href: "/projects",      label: "All Projects" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#skills",       label: "Stack" },
  { href: "/blogs",         label: "Blog" },
  { href: "/#contact",      label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t mt-0" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-heading font-bold text-xl tracking-tight" style={{ color: "var(--color-foreground)" }}>
              umair<span style={{ color: "var(--color-accent)" }}>.</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--color-muted-foreground)" }}>
              Full-stack developer specializing in MERN, Web3, and AI integrations. Building production-grade products for clients worldwide.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-200"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)" }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = "var(--color-foreground)";
                    e.currentTarget.style.borderColor = "var(--color-border-strong)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = "var(--color-muted-foreground)";
                    e.currentTarget.style.borderColor = "var(--color-border)";
                  }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--color-accent)" }}>Navigation</p>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors w-fit"
                  style={{ color: "var(--color-muted-foreground)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--color-accent)" }}>Get in Touch</p>
            <div className="space-y-3">
              <a
                href="mailto:codewithumair867@gmail.com"
                className="block text-sm transition-colors"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                codewithumair867@gmail.com
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm transition-colors"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                Hire on Upwork →
              </a>
              <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                Based in Karachi, Pakistan
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--color-accent)" }} />
                <span className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                  Available for new projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderColor: "var(--color-border)" }}>
          <p className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>
            © {new Date().getFullYear()} Umair Amir. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>
            umairamir.com — built with Next.js & TailwindCSS v4
          </p>
        </div>
      </div>
    </footer>
  );
}
