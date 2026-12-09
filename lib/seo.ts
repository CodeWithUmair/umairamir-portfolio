// lib/seo.ts
// Must match the host the deployment actually serves: umairamir.com 307-redirects to www.umairamir.com.
// If the primary domain in the host's settings is ever flipped to the bare domain, change this too.
export const SITE_URL = "https://www.umairamir.com";
export const SITE_NAME = "Umair Amir";

export const SOCIAL_PROFILES = [
  "https://github.com/CodeWithUmair",
  "https://www.linkedin.com/in/umair-amir/",
  "https://x.com/Umair__Amir",
];

// One factual statement, reused by the Person schema and llms.txt so every machine-readable surface agrees.
export const PERSON_SUMMARY =
  "Umair Amir is a full-stack and AI engineer based in Karachi, Pakistan, with 4+ years of experience. He builds AI agents, RAG pipelines, RWA tokenization platforms on Ethereum, BNB Chain and Algorand, and medical CRMs for clients in the UK, UAE, US and Europe. Currently Full Stack and AI Engineer at Decrypted Labs.";

export const KNOWS_ABOUT = [
  "AI agents",
  "Retrieval-augmented generation (RAG)",
  "Large language models",
  "Real-world asset (RWA) tokenization",
  "Smart contracts",
  "Solidity",
  "Next.js",
  "Node.js",
  "NestJS",
  "PostgreSQL",
];

/** Serialise a JSON-LD object for a <script type="application/ld+json"> tag. */
export function jsonLd(data: Record<string, unknown>) {
  // Escape "<" so content can never close the script tag early.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
