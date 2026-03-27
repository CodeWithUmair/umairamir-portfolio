// components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const links = [
  { href: "/#about",        label: "About" },
  { href: "/#services",     label: "Services" },
  { href: "/#projects",     label: "Work" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#skills",       label: "Stack" },
  { href: "/#contact",      label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "backdrop-blur-xl border-b"
            : "bg-transparent"
        )}
        style={scrolled ? {
          backgroundColor: "color-mix(in srgb, var(--color-background) 88%, transparent)",
          borderColor: "var(--color-border)",
        } : {}}
      >
        <div className="wrap flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading font-bold text-base tracking-tight transition-colors duration-200"
            style={{ color: "var(--color-foreground)" }}
          >
            umair<span style={{ color: "var(--color-accent)" }}>.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm rounded-lg transition-colors duration-200"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: theme toggle + hire me */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="mailto:codewithumair867@gmail.com"
              className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-foreground)",
              }}
            >
              Hire Me
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1 transition-colors"
              style={{ color: "var(--color-muted-foreground)" }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b md:hidden"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <nav className="wrap flex flex-col py-6 gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-base transition-colors"
                  style={{ color: "var(--color-muted-foreground)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="mailto:codewithumair867@gmail.com"
                className="mt-4 px-5 py-3 rounded-full text-sm font-medium text-center"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-accent-foreground)",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Hire Me
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
