// lib/data/caseStudies.ts
export type CaseStudy = {
  slug: string;
  number: string;
  client: string;
  title: string;
  type: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  highlights: string[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lightnx-defence",
    number: "01",
    client: "LightNX Defence",
    title: "Digitizing a Defence Procurement Workflow",
    type: "B2B SaaS Platform",
    year: "2025",
    summary:
      "A UK-based defence contractor was running procurement through email chains and spreadsheets. Built them a full-stack platform that handles the entire lifecycle — from RFQ creation to vendor selection.",
    problem:
      "Procurement was a mess. RFQs went out as PDFs via email. Vendors replied with attachments. Compliance docs got lost. Negotiations happened over phone calls with no record. There was no single source of truth, and audits were painful.",
    solution:
      "Built a full-stack platform on Next.js and NestJS. Admins create RFQs with line items, deadlines, and compliance requirements. Vendors log in, review RFQs, and submit structured proposals. A built-in chat component handles negotiations with full message history. Compliance documents are uploaded and tracked per vendor. The admin panel gives full visibility into every active procurement.",
    outcome:
      "The entire procurement cycle — from RFQ to vendor selection — now runs through the platform. Zero emails exchanged for routine procurement. Every interaction is logged. Admins can track compliance status in real time and export audit trails on demand.",
    stack: [
      "Next.js 16",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "GSAP",
      "Lenis",
      "Recharts",
      "Shadcn/UI",
      "TailwindCSS",
      "DigitalOcean",
    ],
    highlights: [
      "GSAP + Lenis powered landing page with scroll-triggered animations",
      "SVG capsule bar charts in Recharts for procurement analytics",
      "Sheet-based negotiation chat with full message persistence",
      "Compliance document tracking per vendor per RFQ",
      "Admin proposal review and approval workflows",
    ],
    accent: "#4FC3F7",
  },
  {
    slug: "imdivinity",
    number: "02",
    client: "IAMDivinity",
    title: "Fiat Payments & Subscription Billing for an MLM Platform",
    type: "FinTech / Web3 Platform",
    year: "2025",
    summary:
      "Migrated a crypto-only MLM platform to accept fiat payments via Authorize.net, fixed broken subscription billing, got rank tracking working correctly, and stood up a full staging environment.",
    problem:
      "The platform only accepted crypto. A large portion of users wanted to pay with cards. Authorize.net was partially integrated but kept throwing testRequest errors — turned out the team had mixed demo and sandbox credentials. On top of that, personalVolume wasn't tracking correctly for MLM rank calculation, and there was no safe place to test changes without risking production.",
    solution:
      "Diagnosed the Authorize.net credential mismatch — demo accounts don't work in the sandbox environment, full stop. Rebuilt the payment flow using createCustomerProfileFromTransaction so the first real charge also creates a Customer Information Manager (CIM) profile for recurring billing. Set short subscription expiry cycles in test mode to verify the billing loop. Fixed the personalVolume tracking logic in the rank calculation service. Provisioned a separate DigitalOcean droplet for staging with its own subdomain, MongoDB seed data, PM2 config, and Nginx reverse proxy.",
    outcome:
      "Fiat payment processing is live. Subscription renewals fire correctly on schedule. Rank advancement works as expected based on real volume data. The staging environment is isolated from production and used for all new feature testing before deployment.",
    stack: [
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Authorize.net SDK",
      "Solidity",
      "PM2",
      "Nginx",
      "DigitalOcean",
    ],
    highlights: [
      "createCustomerProfileFromTransaction for first-charge CIM setup",
      "Resolved demo vs sandbox Authorize.net credential mismatch",
      "Short-cycle test mode billing to verify subscription loop",
      "personalVolume rank tracking fix in MLM commission engine",
      "Full staging environment with isolated DB, PM2 cluster, and subdomain",
    ],
    accent: "#B39DDB",
  },
  {
    slug: "devpost-ai",
    number: "03",
    client: "Personal SaaS",
    title: "Automated LinkedIn Content from GitHub Commits",
    type: "AI Developer Tool",
    year: "2025",
    summary:
      "Developers do interesting work every day and never talk about it. Built a tool that reads your GitHub commits, uses OpenAI to write developer-voice LinkedIn posts, and publishes them on a schedule.",
    problem:
      "Most developers are too deep in the work to think about personal branding. Writing LinkedIn posts about what you built is time-consuming, and most people just don't do it. The knowledge stays locked in commit messages that nobody outside the repo ever sees.",
    solution:
      "Users connect GitHub and LinkedIn via OAuth (NextAuth v5). The app pulls recent commits, sends them to OpenAI with a prompt tuned for developer voice — not corporate speak — and generates post drafts. Users can review and edit before scheduling. BullMQ with Upstash Redis handles the background job queue. Posts go out at the time the user sets, adjusted for their timezone. Deployed to Vercel with a background worker running separately.",
    outcome:
      "An automated personal branding pipeline that runs on its own once connected. Users get consistent LinkedIn presence reflecting their actual work, without writing a single post manually.",
    stack: [
      "Next.js 16",
      "NextAuth v5",
      "OpenAI API",
      "BullMQ",
      "Upstash Redis",
      "LinkedIn API",
      "MongoDB",
      "Vercel",
      "TypeScript",
    ],
    highlights: [
      "NextAuth v5 with GitHub + LinkedIn OAuth provider setup",
      "OpenAI prompt engineering for developer-voice content generation",
      "BullMQ delayed job scheduling with Upstash Redis on Vercel Edge",
      "Timezone-aware scheduling with user-configurable posting windows",
      "Post draft review flow before committing to the schedule",
    ],
    accent: "#C4FF4D",
  },
];
