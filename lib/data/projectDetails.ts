// lib/data/projectDetails.ts
export type ProjectDetail = {
  slug: string;
  title: string;
  type: string;
  year: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  summary: string;
  url?: string;
  github?: string;
  tags: string[];
  role: string;
  duration: string;
  overview: string;
  challenges: string[];
  features: { title: string; description: string }[];
  stack: { category: string; items: string[] }[];
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: "lightnx-defence",
    title: "LightNX Defence",
    type: "B2B SaaS Platform",
    year: "2025",
    accent: "#4FC3F7",
    bgFrom: "#0D1B2A",
    bgTo: "#1A2E44",
    role: "Lead Full-Stack Developer",
    duration: "4 months (ongoing)",
    summary:
      "Full-stack B2B procurement platform built for a UK-based defence contractor. Replaces email-and-spreadsheet procurement with a structured digital workflow covering RFQs, vendor submissions, compliance, and real-time negotiation.",
    overview:
      "LightNX needed to modernize how they run procurement. The old process involved PDF RFQs sent over email, vendor replies buried in inboxes, compliance documents scattered across shared drives, and negotiations happening over phone calls with no paper trail. I built a platform that handles the entire lifecycle in one place — from creating an RFQ to selecting a vendor.",
    challenges: [
      "Designing a flexible RFQ schema that could accommodate line items with varying compliance requirements per item",
      "Building a real-time negotiation layer that felt like chat but retained a full auditable history",
      "Lenis and ScrollTrigger conflicting on the marketing landing page — resolved by registering Lenis RAF with GSAP's ticker",
      "SVG capsule bar charts in Recharts required a custom shape renderer to get the rounded ends right",
      "Mobile layout issues with the multi-column admin table — solved with a collapsible row pattern",
    ],
    features: [
      {
        title: "RFQ Management",
        description:
          "Admins create structured RFQs with line items, deadlines, required compliance documents, and vendor invite lists. Each RFQ has a full audit trail.",
      },
      {
        title: "Vendor Portal",
        description:
          "Vendors get their own login. They see active RFQs they've been invited to, review requirements, upload compliance docs, and submit itemized proposals.",
      },
      {
        title: "Negotiation Chat",
        description:
          "Built on a Sheet component pattern. Every RFQ has a message thread between the admin and each vendor. Full message history, timestamps, read receipts.",
      },
      {
        title: "Compliance Tracker",
        description:
          "Each vendor's compliance document status is tracked per RFQ. Admins can see at a glance who's submitted what, what's missing, and what's approved.",
      },
      {
        title: "Analytics Dashboard",
        description:
          "Admin dashboard with procurement analytics — active RFQs, proposal counts, vendor response rates, and spend breakdowns via custom Recharts visualizations.",
      },
      {
        title: "GSAP Landing Page",
        description:
          "Marketing landing page with scroll-triggered section reveals, parallax elements, and a Lenis-driven smooth scroll experience.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js 16", "TypeScript", "TailwindCSS", "Shadcn/UI", "GSAP", "Lenis", "Recharts"] },
      { category: "Backend", items: ["NestJS", "PostgreSQL", "Prisma", "REST API", "WebSockets"] },
      { category: "Auth & Infra", items: ["JWT Auth", "Role-based access", "DigitalOcean", "PM2", "Nginx"] },
    ],
    tags: ["Next.js", "NestJS", "PostgreSQL", "GSAP", "Lenis", "Recharts", "Shadcn/UI"],
  },
  {
    slug: "imdivinity",
    title: "IAMDivinity",
    type: "FinTech / Web3 Platform",
    year: "2025",
    accent: "#B39DDB",
    bgFrom: "#160D2A",
    bgTo: "#2A1645",
    role: "Full-Stack Developer",
    duration: "3 months (ongoing)",
    summary:
      "MLM platform with Authorize.net fiat payment integration, CIM-based subscription billing, smart contract rank distribution, and a complete isolated staging environment on DigitalOcean.",
    overview:
      "IAMDivinity came to me with a partially broken Authorize.net integration, a subscription billing loop that wasn't completing, inaccurate rank tracking in the MLM engine, and no way to test changes safely. Over three months I resolved all of it — diagnosed the credential mismatch killing their payments, rebuilt the billing flow properly, fixed the commission engine, and stood up a full staging environment.",
    challenges: [
      "Demo Authorize.net accounts behave differently from sandbox — credentials are not interchangeable. The original integration mixed them, causing testRequest errors on every live attempt",
      "createCustomerProfile was being called separately from the first charge, causing timing issues. Switched to createCustomerProfileFromTransaction which atomically creates the CIM profile on first successful charge",
      "personalVolume wasn't accumulating correctly across downline tiers — the recursive aggregation query had an off-by-one in how it walked the tree",
      "Staging MongoDB needed rank data seeded correctly to test rank advancement — wrote a seed script that mirrors the production tier structure",
      "PM2 cluster mode on DigitalOcean was causing socket conflicts — moved to fork mode with a proper ecosystem.config.js",
    ],
    features: [
      {
        title: "Authorize.net Fiat Payments",
        description:
          "Full card payment processing via Authorize.net. First charge creates a CIM profile atomically using createCustomerProfileFromTransaction for seamless recurring billing.",
      },
      {
        title: "Subscription Billing Engine",
        description:
          "Recurring subscription cycles with configurable expiry. Test mode supports short cycles for verification. Renewal jobs run via Node.js cron.",
      },
      {
        title: "MLM Rank Engine",
        description:
          "personalVolume and downline volume tracked correctly across tiers. Rank advancement logic fires on volume thresholds and triggers smart contract rank updates.",
      },
      {
        title: "Smart Contract Integration",
        description:
          "Rank changes are written on-chain via Solidity contract calls. Ensures rank data is tamper-proof and auditable outside the platform's database.",
      },
      {
        title: "Staging Environment",
        description:
          "Isolated DigitalOcean droplet with separate subdomain, MongoDB instance, PM2 process manager, and Nginx reverse proxy. All changes go through staging before hitting production.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS"] },
      { category: "Backend", items: ["Node.js", "Express", "MongoDB", "Mongoose", "Cron Jobs"] },
      { category: "Payments", items: ["Authorize.net SDK", "CIM Profiles", "Subscription Billing"] },
      { category: "Blockchain", items: ["Solidity", "Ethers.js", "Smart Contract Deployment"] },
      { category: "DevOps", items: ["DigitalOcean", "PM2", "Nginx", "MongoDB Atlas"] },
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "Authorize.net", "Solidity", "PM2"],
  },
  {
    slug: "devpost-ai",
    title: "DevPost AI",
    type: "AI Developer Tool",
    year: "2025",
    accent: "#C4FF4D",
    bgFrom: "#0A1A0D",
    bgTo: "#122010",
    role: "Solo Builder",
    duration: "6 weeks",
    summary:
      "Converts your GitHub commits into LinkedIn posts using OpenAI. OAuth for both platforms, BullMQ + Upstash Redis for background scheduling, timezone-aware posting, and a clean review UI before anything goes live.",
    overview:
      "I built DevPost AI as a personal SaaS project after noticing that most developers — myself included — never talk publicly about what they're building. The knowledge stays locked in commit messages. This tool reads your recent commits, writes developer-voice LinkedIn posts using OpenAI, and schedules them at whatever time you want. You review before anything goes out.",
    challenges: [
      "NextAuth v5 has a significantly different config structure from v4 — the callbacks, adapter patterns, and session handling are all different. Spent a day migrating to the new pattern",
      "BullMQ on Vercel Edge doesn't have persistent workers. Solved by running the worker as a separate long-lived process alongside the Next.js app",
      "Timezone handling for scheduled posts — storing UTC in Redis but displaying and accepting user input in their local timezone required careful conversion",
      "OpenAI prompts for developer voice kept producing corporate-sounding copy. Iterated on the system prompt heavily to get output that sounds like a developer actually wrote it",
      "LinkedIn API rate limits on post creation — implemented exponential backoff in the BullMQ job processor",
    ],
    features: [
      {
        title: "GitHub OAuth + Commit Fetching",
        description:
          "Users connect GitHub via OAuth. The app fetches their recent commits across repos, filters out merge commits and dependabot noise, and groups by date.",
      },
      {
        title: "AI Post Generation",
        description:
          "Each commit group is sent to OpenAI with a carefully tuned system prompt. Output is conversational, first-person developer voice — not corporate speak.",
      },
      {
        title: "Draft Review UI",
        description:
          "Generated posts go into a review queue. Users can edit the copy, tweak the tone, or regenerate before scheduling. Nothing posts without explicit approval.",
      },
      {
        title: "Scheduled Publishing",
        description:
          "BullMQ delayed jobs handle publishing. Users pick a date and time in their local timezone. The scheduler converts to UTC and enqueues the job.",
      },
      {
        title: "LinkedIn OAuth Publishing",
        description:
          "Approved posts go live via LinkedIn's Share API using the user's connected OAuth token. Token refresh is handled automatically.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js 16", "TypeScript", "TailwindCSS"] },
      { category: "Backend", items: ["Node.js", "BullMQ", "Upstash Redis", "MongoDB"] },
      { category: "Auth", items: ["NextAuth v5", "GitHub OAuth", "LinkedIn OAuth"] },
      { category: "AI", items: ["OpenAI GPT-4o", "Prompt Engineering"] },
      { category: "Infra", items: ["Vercel", "Background Worker", "Cron"] },
    ],
    tags: ["Next.js", "OpenAI", "BullMQ", "Redis", "NextAuth v5", "LinkedIn API"],
  },
  {
    slug: "bit-stake-property-marketplace-dapp",
    title: "BitStake RWA Platform",
    type: "Web3 / DeFi",
    year: "2024",
    accent: "#FFAB40",
    bgFrom: "#1A1200",
    bgTo: "#2A1E00",
    role: "Blockchain + Full-Stack Developer",
    duration: "5 months",
    summary:
      "Real-world asset tokenization platform on Ethereum. Investors buy fractional ERC-20 ownership of real estate properties. Includes property listing, smart contract deployment, investor dashboards, and admin workflows.",
    overview:
      "BitStake is a platform for fractional real estate investment on Ethereum. Property owners list assets, the platform deploys an ERC-20 token contract representing shares, and investors buy in. I built the smart contract layer, the Next.js frontend, and the admin workflows for managing listings and investor activity.",
    challenges: [
      "Each property needs its own ERC-20 contract deployed at listing time — built a factory pattern to handle this cleanly",
      "Hardhat deployment scripts needed to handle both testnet and mainnet with different gas configurations",
      "Investor dashboard needed to read on-chain balance data without hammering the RPC — used multicall to batch balance reads",
      "Admin panel for managing properties, reviewing KYC documents, and tracking investment targets",
    ],
    features: [
      {
        title: "Property Tokenization",
        description: "Each listed property gets its own ERC-20 contract deployed via a factory. Tokens represent fractional ownership shares with configurable supply.",
      },
      {
        title: "Investment Flow",
        description: "Investors connect wallet, review property details, and purchase tokens. Smart contract handles fund collection and token distribution atomically.",
      },
      {
        title: "Investor Dashboard",
        description: "Shows portfolio holdings, token balances read on-chain via multicall, investment history, and projected returns.",
      },
      {
        title: "Admin Panel",
        description: "Property management, KYC document review, investment progress tracking, and payout workflows for property returns.",
      },
    ],
    stack: [
      { category: "Smart Contracts", items: ["Solidity", "Hardhat", "ERC-20", "Factory Pattern", "OpenZeppelin"] },
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS", "Ethers.js", "wagmi"] },
      { category: "Backend", items: ["Node.js", "MongoDB", "Express"] },
    ],
    tags: ["Solidity", "Next.js", "Ethers.js", "Hardhat", "ERC-20", "MongoDB"],
  },
  {
    slug: "decrypted-labs",
    title: "Decrypted Labs Website",
    type: "Corporate Website",
    year: "2025",
    accent: "#4DD0E1",
    bgFrom: "#001A1C",
    bgTo: "#002B2E",
    role: "Full-Stack Developer",
    duration: "2 months",
    summary:
      "Corporate website for a Web3 and AI dev company with headless WordPress CMS, full SEO pipeline, ISR, and restructured navigation.",
    overview:
      "Rebuilt the Decrypted Labs site as a headless Next.js app pulling content from WordPress via WPGraphQL. Focus was on SEO performance and content flexibility — the team needed to publish without touching code.",
    challenges: [
      "H1 tags were rendering client-side, hurting SEO — moved to SSR with generateMetadata for all dynamic pages",
      "WPGraphQL pagination for large post archives needed cursor-based implementation",
      "Navigation dropdown structure needed a full rebuild — the old flat nav didn't reflect the service categories",
    ],
    features: [
      { title: "Headless WordPress CMS", description: "Content managed in WordPress, delivered via WPGraphQL. Writers publish without touching the codebase." },
      { title: "SEO Pipeline", description: "robots.txt, XML sitemaps, canonical URLs, Open Graph tags, and H1 server-side rendering for full crawler visibility." },
      { title: "ISR", description: "Incremental Static Regeneration keeps pages fast while staying fresh with new content." },
      { title: "Navigation Overhaul", description: "Restructured navigation with proper service category dropdowns and mobile-responsive behavior." },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS"] },
      { category: "CMS", items: ["WordPress", "WPGraphQL", "ISR"] },
      { category: "SEO", items: ["robots.txt", "XML Sitemap", "Canonical URLs", "Open Graph"] },
    ],
    tags: ["Next.js", "WordPress", "WPGraphQL", "SEO", "TypeScript", "ISR"],
  },
];

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails.find((p) => p.slug === slug);
}
