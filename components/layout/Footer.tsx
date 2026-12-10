// components/layout/Footer.tsx
import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

const exploreLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
];

const pageLinks = [
  { href: "/projects", label: "All projects" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

const connectLinks = [
  { href: "mailto:codewithumair867@gmail.com", label: "Email", icon: Mail },
  { href: "https://github.com/CodeWithUmair", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com/in/umair-amir/", label: "LinkedIn", icon: Linkedin },
  { href: "https://x.com/Umair__Amir", label: "X", icon: Twitter },
];

export function Footer() {
  return (
    <footer className="border-t border-background/20 bg-foreground text-background/75 overflow-hidden">
      <div className="wrap pb-24 md:pb-7" style={{ paddingTop: "clamp(52px,6vw,80px)" }}>
        <div className="grid grid-cols-2 md:grid-cols-[1.8fr_1fr_1fr_1fr] gap-x-6 gap-y-9 border-b border-background/10" style={{ paddingBottom: 40 }}>
          <div className="col-span-2 max-w-[38ch] md:col-span-1">
            <Logo markSize={28} wordClassName="text-xl text-background" />
            <p className="text-[15.5px] leading-relaxed mt-3.5 text-background/55">
              AI and blockchain engineer. I build agents, RAG pipelines and RWA
              tokenization platforms that run in production for clients worldwide.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">Explore</div>
            <div className="flex flex-col lg:gap-2.5 text-[14.5px]">
              {exploreLinks.map((l) => (
                <Link key={l.href} href={l.href} className="py-3 lg:py-0 text-background/70 hover:text-background transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">Pages</div>
            <div className="flex flex-col lg:gap-2.5 text-[14.5px]">
              {pageLinks.map((l) => (
                <Link key={l.href} href={l.href} className="py-3 lg:py-0 text-background/70 hover:text-background transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">Connect</div>
            <div className="flex flex-col lg:gap-2.5 text-[14.5px]">
              {connectLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="py-3 lg:py-0 text-background/70 hover:text-background transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-14 mb-3.5 font-heading font-extrabold text-background/6 whitespace-nowrap"
          style={{ fontSize: "clamp(3.25rem,12vw,9.375rem)", lineHeight: 0.86, letterSpacing: "-0.04em" }}
        >
          umair
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 text-[13.5px] text-background/55">
          <span>© {new Date().getFullYear()} Umair Amir. Karachi, Pakistan. Available for new projects.</span>
        </div>
      </div>
    </footer>
  );
}
