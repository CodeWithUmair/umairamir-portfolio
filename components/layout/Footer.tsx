import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socials = [
  {
    href: "https://github.com/umairamirdev",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://linkedin.com/in/umair-amir",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/umairamirdev",
    icon: Twitter,
    label: "Twitter",
  },
  {
    href: "mailto:hello@umairamir.com",
    icon: Mail,
    label: "Email",
  },
];

const footerLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#skills", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-0">
      <div className="wrap py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              href="/"
              className="font-heading font-bold text-xl tracking-tight text-foreground"
            >
              umair<span className="text-accent">.</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Full-stack developer. Building real products for real clients.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-border-strong transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Umair Amir. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            umairamir.com — built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
