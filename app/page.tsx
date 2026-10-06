// app/page.tsx
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Chains } from "@/components/sections/Chains";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { SITE_NAME, SITE_URL, SOCIAL_PROFILES, jsonLd } from "@/lib/seo";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle: "Full-Stack AI & Web3 Developer",
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    sameAs: SOCIAL_PROFILES,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#person` },
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({ "@graph": structuredData }) }}
      />
      <Hero />
      <Stats />
      <Services />
      <Chains />
      <Projects />
      <Process />
      <Experience />
      <Skills />
      <Testimonials />
      <Contact />
    </>
  );
}
