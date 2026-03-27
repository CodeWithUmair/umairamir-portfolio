// app/about/page.tsx
import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { BackToTop } from "@/components/shared/BackToTop";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full-stack developer based in Pakistan. 4+ years building MERN apps, Web3 platforms, and AI integrations.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About />
      <Experience />
      <Skills />
      <Contact />
      <BackToTop />
    </div>
  );
}
