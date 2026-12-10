// lib/data/projects.ts
export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github?: string;
  featured: boolean;
  year: string;
  type: string;
  group: "ai" | "blockchain" | "web";
  problem: string;
  metric?: string;
  metricLabel?: string;
  /** Slug into lib/data/caseStudies.ts, when this project's story is told there. */
  caseStudySlug?: string;
  accent: string;
  /** Capture of the public site, saved as public/projects/<slug>.webp. Without it the project shows its ProjectArt illustration. */
  shot?: { domain: string; alt: string };
  bgFromLight: string;
  bgToLight: string;
};

export const projects: Project[] = [
  {
    slug: "towintel",
    title: "TOWINTEL",
    description:
      "Dispatch admin platform for a real towing company in Jacksonville, FL. A live map shows every truck and job, drivers pull work from a shared queue, and billing closes out the moment a job finishes.",
    tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Leaflet"],
    featured: true,
    year: "2025 to present",
    type: "Dispatch SaaS",
    group: "web",
    problem: "Problem: dispatch running on radio calls with no shared view of the fleet.",
    caseStudySlug: "towintel",
    metric: "Live",
    metricLabel: "map of every truck and job, not a spreadsheet",
    accent: "#D84315",
    bgFromLight: "#FBE9E7",
    bgToLight: "#FFCCBC",
  },
  {
    slug: "dl-chat-rag",
    title: "RAG Chat Widget",
    description:
      "An embeddable chat widget a business drops into its own site. It reads the site's real content and answers visitor questions from it, with a self-hosted model option via Ollama for teams that don't want their data going to a third-party API.",
    tags: ["Node.js", "PostgreSQL", "Prisma", "Ollama"],
    featured: true,
    year: "2025",
    type: "AI Product",
    group: "ai",
    problem: "Problem: visitors leave a site instead of digging around for an answer.",
    metric: "RAG",
    metricLabel: "pipeline: read the site, answer with sources",
    accent: "#5E35B1",
    bgFromLight: "#EDE7F6",
    bgToLight: "#D1C4E9",
  },
  {
    slug: "eye-coin",
    shot: { domain: "geteyecoin.com", alt: "Eye Coin page for buying EyeCoin tokens in packs" },
    title: "Eye Coin",
    description:
      "A rewards-token ecosystem for the eye-care industry. Partner clinics earn commissions for referrals, users buy and sell the token through a real fiat on-ramp (AlchemyPay), and a marketplace and match-based game keep people coming back. I owned the backend API integration and the system design end to end.",
    tags: ["Node.js", "Express", "MongoDB", "AlchemyPay", "Stripe"],
    featured: false,
    year: "2025",
    type: "Crypto / Loyalty Platform",
    group: "blockchain",
    problem: "Problem: a rewards token with no simple way to buy, spend or earn it.",
    metric: "Live",
    metricLabel: "fiat-to-crypto on-ramp via AlchemyPay",
    accent: "#00ACC1",
    bgFromLight: "#E0F7FA",
    bgToLight: "#B2EBF2",
  },
  {
    slug: "lightnx-defence",
    title: "LightNX Defence",
    description:
      "Full-stack B2B procurement platform for a UK-based defence contractor. Built with Next.js and NestJS — handles RFQ management, vendor submissions, compliance tracking, and real-time negotiation via chat.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "GSAP", "Lenis", "Recharts"],
    featured: true,
    year: "2025",
    type: "B2B Platform",
    group: "web",
    problem: "Problem: procurement running on email threads.",
    caseStudySlug: "lightnx-defence",
    metric: "100%",
    metricLabel: "of procurement off email",
    accent: "#0288D1",
    bgFromLight: "#E1F0FA",
    bgToLight: "#C8E3F5",
  },
  {
    slug: "imdivinity",
    shot: { domain: "iamdivinity.io", alt: "IAMDIVINITY packages section with three membership options" },
    title: "IAMDivinity",
    description:
      "MLM platform with Authorize.net fiat payment integration, CIM-based subscription billing, smart contract rank distribution, and a dedicated staging environment on DigitalOcean.",
    tags: ["Next.js", "Node.js", "MongoDB", "Authorize.net", "Solidity"],
    featured: true,
    year: "2025",
    type: "FinTech / Web3",
    group: "blockchain",
    problem: "Problem: card billing and on chain rewards, one system.",
    accent: "#7B52AB",
    bgFromLight: "#EDE7F6",
    bgToLight: "#D8CCF0",
  },
  {
    slug: "devpost-ai",
    title: "DevPost AI",
    description:
      "Turns your GitHub commits into LinkedIn posts using OpenAI. OAuth for both GitHub and LinkedIn, BullMQ + Upstash Redis for background scheduling, and a clean Next.js interface.",
    tags: ["Next.js", "OpenAI", "BullMQ", "Redis", "NextAuth v5"],
    featured: true,
    year: "2025",
    type: "AI SaaS Tool",
    group: "ai",
    problem: "Problem: developers ship constantly but never share it.",
    caseStudySlug: "devpost-ai",
    metric: "1 click",
    metricLabel: "commits into published posts",
    accent: "#558B2F",
    bgFromLight: "#E8F5E9",
    bgToLight: "#D0EBD3",
  },
  {
    slug: "bit-stake-property-marketplace-dapp",
    shot: { domain: "penthian.com", alt: "Penthian home page, a property marketplace for co-owning income-generating assets" },
    title: "BitStake RWA Platform",
    description:
      "Real-world asset tokenization on Ethereum. Investors buy fractional ownership of real estate properties via ERC-20 tokens. Includes admin workflows, campaign pages, and smart contract deployment.",
    tags: ["Solidity", "Next.js", "Ethers.js", "Algorand", "Hardhat"],
    featured: true,
    year: "2024",
    type: "Web3 / DeFi",
    group: "blockchain",
    problem: "Problem: real assets locked away from ordinary investors.",
    caseStudySlug: "rwa",
    metric: "3",
    metricLabel: "chains, three live platforms",
    accent: "#E65100",
    bgFromLight: "#FFF3E0",
    bgToLight: "#FFE0B2",
  },
  {
    slug: "decrypted-labs",
    shot: { domain: "decryptedlabs.io", alt: "Decrypted Labs home page: AI and blockchain products for enterprise" },
    title: "Decrypted Labs",
    description:
      "Corporate website for a Web3 and AI dev company. Headless WordPress via WPGraphQL, full SEO pipeline (sitemaps, robots.txt, canonical URLs, H1 SSR), ISR, and restructured navigation dropdowns.",
    tags: ["Next.js", "WordPress", "WPGraphQL", "SEO", "TypeScript"],
    featured: false,
    year: "2025",
    type: "Corporate Website",
    group: "web",
    problem: "Problem: a slow marketing site invisible to search.",
    accent: "#00838F",
    bgFromLight: "#E0F7FA",
    bgToLight: "#B2EBF2",
  },
  {
    slug: "chat-note-ai",
    title: "Chat Note AI",
    description:
      "AI-powered note-taking app with a real-time chat interface. Intelligent summarization, full CRUD for notes, and a clean, minimal UI.",
    tags: ["React", "OpenAI", "Node.js", "MongoDB"],
    featured: false,
    year: "2024",
    type: "AI Tool",
    group: "ai",
    problem: "Problem: notes pile up faster than anyone can organize them.",
    accent: "#00695C",
    bgFromLight: "#E0F2F1",
    bgToLight: "#B2DFDB",
  },
  {
    slug: "alpha-network",
    title: "Alpha Network",
    description:
      "Social networking platform for crypto traders and investors. Real-time market feeds, user profiles, following system, and community posts.",
    tags: ["Next.js", "Socket.io", "MongoDB", "React"],
    featured: false,
    year: "2024",
    type: "Web Platform",
    group: "web",
    problem: "Problem: crypto traders had no dedicated place to compare notes in real time.",
    accent: "#AD1457",
    bgFromLight: "#FCE4EC",
    bgToLight: "#F8BBD9",
  },
  {
    slug: "stable-pal",
    shot: { domain: "stable-pal.vercel.app", alt: "StablePal home page with a form for sending stablecoin payments" },
    title: "StablePal",
    description:
      "Solana-powered payments platform for freelancers and gig workers. Send and receive stablecoins (USDT, USDC, DAI), set up recurring payments and invoices, and cash out to fiat — with a gasless relayer so users never need to hold crypto just to pay gas.",
    tags: ["Next.js", "Node.js", "MongoDB", "Solana", "SendGrid"],
    featured: false,
    year: "2025",
    type: "FinTech / Web3",
    group: "blockchain",
    problem: "Problem: gig workers get paid in crypto but still need to spend like cash.",
    accent: "#2E7D32",
    bgFromLight: "#E8F5E9",
    bgToLight: "#C8E6C9",
  },
  {
    slug: "automation-tool",
    title: "Social Scheduler",
    description:
      "Instagram and TikTok content scheduler. Automated posting queue, media upload, DigitalOcean deployment with PM2, and CORS-hardened API.",
    tags: ["Next.js", "Node.js", "DigitalOcean", "Cron", "MongoDB"],
    featured: false,
    year: "2025",
    type: "Automation Tool",
    group: "web",
    problem: "Problem: consistent posting took more manual effort than the content itself.",
    accent: "#6A1B9A",
    bgFromLight: "#F3E5F5",
    bgToLight: "#E1BEE7",
  },
  {
    slug: "degen-forest",
    shot: { domain: "degenforest.com", alt: "Degen Forest landing page with its headline and NFT artwork" },
    title: "Degen Forest",
    description:
      "NFT collection minting platform with on-chain metadata, whitelist management, and animated landing page.",
    tags: ["Solidity", "Next.js", "Ethers.js", "IPFS"],
    featured: false,
    year: "2023",
    type: "Web3 / NFT",
    group: "blockchain",
    problem: "Problem: fair NFT launches need whitelist control the chain doesn't give for free.",
    accent: "#1B5E20",
    bgFromLight: "#E8F5E9",
    bgToLight: "#C8E6C9",
  },
  {
    slug: "nightkids-nft",
    title: "NightKids NFT",
    description:
      "NFT minting dApp with animated landing page, reveal mechanics, and smart contract integration.",
    tags: ["Solidity", "React", "Ethers.js", "GSAP"],
    featured: false,
    year: "2023",
    type: "Web3 / NFT",
    group: "blockchain",
    problem: "Problem: mint day chaos without a reveal mechanic and a contract that holds up.",
    accent: "#01579B",
    bgFromLight: "#E3F2FD",
    bgToLight: "#BBDEFB",
  },
  {
    slug: "crypto-on-discounts",
    title: "Crypto on Discounts",
    description:
      "Crypto cashback and discount aggregator for DeFi users. Connect wallet, browse deals, and earn.",
    tags: ["React", "Node.js", "Web3.js", "MongoDB"],
    featured: false,
    year: "2024",
    type: "DeFi Tool",
    group: "blockchain",
    problem: "Problem: DeFi users had no simple way to turn spending into cashback.",
    accent: "#F57F17",
    bgFromLight: "#FFFDE7",
    bgToLight: "#FFF9C4",
  },
  {
    slug: "medical",
    title: "Practice Management CRM",
    description:
      "A CRM backend for healthcare businesses — built once for a chiropractic practice, then reused for a medical billing office. Scanned intake and billing paperwork gets read automatically with AWS Textract instead of retyped by hand.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS Textract"],
    featured: true,
    year: "2025",
    type: "Healthcare SaaS",
    group: "ai",
    problem: "Problem: staff retyping scanned paperwork by hand.",
    caseStudySlug: "medical",
    metric: "2",
    metricLabel: "healthcare businesses running on one backend",
    accent: "#00897B",
    bgFromLight: "#E0F2F1",
    bgToLight: "#B2DFDB",
  },
  {
    slug: "rwa-bnb-chain",
    title: "RWA Platform on BNB Chain",
    description:
      "Asset-backed tokenization platform built for low-fee transactions on BNB Chain, with distribution logic and investor flow designed around that constraint.",
    tags: ["Solidity", "BEP-20", "BNB Chain"],
    featured: false,
    year: "2024",
    type: "RWA / BNB Chain",
    group: "blockchain",
    problem: "Problem: fees ate the economics of small investments.",
    accent: "#F0B90B",
    bgFromLight: "#FFF8E1",
    bgToLight: "#FFECB3",
  },
  {
    slug: "rwa-algorand",
    title: "RWA Platform on Algorand",
    description:
      "Real-world asset tokenization on Algorand using ASA, where instant finality and built-in asset controls mattered more than ecosystem size.",
    tags: ["Algorand", "ASA", "TEAL"],
    featured: false,
    year: "2025",
    type: "RWA / Algorand",
    group: "blockchain",
    problem: "Problem: compliance rules the chain had to enforce.",
    accent: "#546E7A",
    bgFromLight: "#ECEFF1",
    bgToLight: "#CFD8DC",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** The project whose picture illustrates a case study (case study slugs differ for some, e.g. "rwa"). */
export const projectSlugForCaseStudy = (caseStudySlug: string) =>
  projects.find((p) => p.caseStudySlug === caseStudySlug)?.slug ?? caseStudySlug;
