// app/page.tsx
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { KNOWS_ABOUT, PERSON_SUMMARY, SITE_NAME, SITE_URL, SOCIAL_PROFILES, jsonLd } from "@/lib/seo";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle: "Full-Stack AI & Web3 Developer",
    description: PERSON_SUMMARY,
    knowsAbout: KNOWS_ABOUT,
    worksFor: { "@type": "Organization", name: "Decrypted Labs" },
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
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
      <Statement />
      <Projects />
      <Services />
      <Process />
      <Experience />
      <Testimonials />
      <Contact />
    </>
  );
}
