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
  accent: string;
  bgFrom: string;
  bgTo: string;
  bgFromLight: string;
  bgToLight: string;
};

export const projects: Project[] = [
  {
    slug: "lightnx-defence",
    title: "LightNX Defence",
    description:
      "Full-stack B2B procurement platform for a UK-based defence contractor. Built with Next.js and NestJS — handles RFQ management, vendor submissions, compliance tracking, and real-time negotiation via chat.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "GSAP", "Lenis", "Recharts"],
    featured: true,
    year: "2025",
    type: "B2B Platform",
    accent: "#0288D1",
    bgFrom: "#0D1B2A",
    bgTo: "#1A2E44",
    bgFromLight: "#E1F0FA",
    bgToLight: "#C8E3F5",
  },
  {
    slug: "imdivinity",
    title: "IAMDivinity",
    description:
      "MLM platform with Authorize.net fiat payment integration, CIM-based subscription billing, smart contract rank distribution, and a dedicated staging environment on DigitalOcean.",
    tags: ["Next.js", "Node.js", "MongoDB", "Authorize.net", "Solidity"],
    featured: true,
    year: "2025",
    type: "FinTech / Web3",
    accent: "#7B52AB",
    bgFrom: "#160D2A",
    bgTo: "#2A1645",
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
    accent: "#558B2F",
    bgFrom: "#0A1A0D",
    bgTo: "#122010",
    bgFromLight: "#E8F5E9",
    bgToLight: "#D0EBD3",
  },
  {
    slug: "bit-stake-property-marketplace-dapp",
    title: "BitStake RWA Platform",
    description:
      "Real-world asset tokenization on Ethereum. Investors buy fractional ownership of real estate properties via ERC-20 tokens. Includes admin workflows, campaign pages, and smart contract deployment.",
    tags: ["Solidity", "Next.js", "Ethers.js", "Algorand", "Hardhat"],
    featured: true,
    year: "2024",
    type: "Web3 / DeFi",
    accent: "#E65100",
    bgFrom: "#1A1200",
    bgTo: "#2A1E00",
    bgFromLight: "#FFF3E0",
    bgToLight: "#FFE0B2",
  },
  {
    slug: "decrypted-labs",
    title: "Decrypted Labs",
    description:
      "Corporate website for a Web3 and AI dev company. Headless WordPress via WPGraphQL, full SEO pipeline (sitemaps, robots.txt, canonical URLs, H1 SSR), ISR, and restructured navigation dropdowns.",
    tags: ["Next.js", "WordPress", "WPGraphQL", "SEO", "TypeScript"],
    featured: false,
    year: "2025",
    type: "Corporate Website",
    accent: "#00838F",
    bgFrom: "#001A1C",
    bgTo: "#002B2E",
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
    accent: "#00695C",
    bgFrom: "#001A18",
    bgTo: "#002825",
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
    accent: "#AD1457",
    bgFrom: "#1A001A",
    bgTo: "#2A0025",
    bgFromLight: "#FCE4EC",
    bgToLight: "#F8BBD9",
  },
  {
    slug: "stable-pal",
    title: "Stable Pal",
    description:
      "Stable management SaaS for equestrian businesses. Handles bookings, billing, horse health tracking, and client management.",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    featured: false,
    year: "2024",
    type: "SaaS",
    accent: "#2E7D32",
    bgFrom: "#001A03",
    bgTo: "#002808",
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
    accent: "#6A1B9A",
    bgFrom: "#1A001A",
    bgTo: "#28002B",
    bgFromLight: "#F3E5F5",
    bgToLight: "#E1BEE7",
  },
  {
    slug: "degen-forest",
    title: "Degen Forest",
    description:
      "NFT collection minting platform with on-chain metadata, whitelist management, and animated landing page.",
    tags: ["Solidity", "Next.js", "Ethers.js", "IPFS"],
    featured: false,
    year: "2023",
    type: "Web3 / NFT",
    accent: "#1B5E20",
    bgFrom: "#001A0A",
    bgTo: "#002812",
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
    accent: "#01579B",
    bgFrom: "#00101A",
    bgTo: "#00182A",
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
    accent: "#F57F17",
    bgFrom: "#1A1000",
    bgTo: "#281A00",
    bgFromLight: "#FFFDE7",
    bgToLight: "#FFF9C4",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
