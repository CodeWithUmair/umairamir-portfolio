// components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#services", label: "What I do" },
  { href: "/#work", label: "Work" },
  { href: "/#chains", label: "Chains" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
        <nav className="nav mx-auto" style={{ maxWidth: 1180 }}>
          <Link href="/" className="nav-brand inline-flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 30 30" fill="none" aria-hidden="true">
              <path d="M15 3 L25 21 H5 Z" fill="var(--color-accent)" />
              <path d="M15 11 L20 21 H10 Z" fill="var(--color-foreground)" />
            </svg>
            umair<span className="text-accent">.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="px-3.5 py-2 text-[13.5px]">
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/#contact" className="btn btn-primary hidden lg:inline-flex ml-1">
            Hire me
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10 place-items-center rounded-full border-2 border-foreground bg-card transition-colors hover:bg-surface lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-19 z-40 mx-auto flex flex-col gap-1 rounded-2xl border-2 border-foreground bg-card p-3 shadow-brutal-sm sm:inset-x-6 lg:hidden"
            style={{ maxWidth: 1180 - 32 }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-foreground transition-colors hover:bg-surface"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="btn btn-primary btn-block text-center mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Hire me
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
