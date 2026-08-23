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
  hardPart: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  highlights: string[];
  image?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rwa",
    number: "01",
    client: "Decrypted Labs",
    title: "Three RWA Platforms, Three Chains",
    type: "RWA · Multi chain",
    year: "2023 to 2025",
    summary:
      "Tokenizing real world assets on Ethereum, BNB Chain and Algorand. Same goal each time, three very different sets of constraints, and every one of them shipped to mainnet.",
    problem:
      "Real assets like property are high value and illiquid, so ordinary investors are locked out. Tokenizing them sounds simple until you hit compliance, issuance control, and the fact that a bug in a contract is permanent.",
    solution:
      "For each chain I built the token contracts, the issuance and distribution logic, investor onboarding with KYC gates, campaign pages, investor dashboards and an admin panel for the issuer. Ethereum used ERC-20 fractional ownership with IPFS metadata, BNB Chain was chosen where the economics only worked on low fees, and Algorand used ASA with instant finality and built in asset controls for the compliance heavy case.",
    outcome:
      "Three working platforms where investors buy fractional ownership of real assets, issuers control supply and compliance, and the whole flow from signup to token holding runs without manual intervention.",
    hardPart:
      "Every chain has a different toolchain, a different fee model and different assumptions about compliance. The real work was not writing three sets of contracts, it was deciding which chain fitted each business case and then designing the money flow so that a mistake could not become permanent. Testing, staging and audit discipline mattered more than the code itself.",
    metrics: [
      { value: "3", label: "platforms live across three networks" },
      { value: "Fractional", label: "ownership of real assets on chain" },
      { value: "End to end", label: "contracts, frontend and admin" },
      { value: "Mainnet", label: "deployed, not left on testnet" },
    ],
    stack: ["Solidity", "Ethereum", "BNB Chain", "Algorand", "Next.js"],
    highlights: [
      "ERC-20 fractional ownership with IPFS metadata on Ethereum",
      "BEP-20 tokenization tuned for low-fee economics on BNB Chain",
      "ASA issuance with instant finality on Algorand",
      "Investor onboarding, KYC gates and issuer admin panel on each chain",
    ],
  },
  {
    slug: "medical",
    number: "02",
    client: "Chiro360",
    title: "One CRM Backend, Two Healthcare Businesses",
    type: "Healthcare SaaS",
    year: "2025",
    summary:
      "Built a practice management CRM for a chiropractic clinic, then reused the same backend for a second client — a medical equipment billing office. Both were drowning in the same problem: paperwork that had to be retyped by hand.",
    problem:
      "Intake forms, insurance documents and billing paperwork arrived as scans and PDFs. Someone had to open each one and retype it into the system before any work could actually start. That's slow, and it's the kind of job people make mistakes on by the fiftieth form of the day.",
    solution:
      "A NestJS and Prisma backend where uploaded documents go through AWS Textract, which reads the scan and pulls out the structured fields automatically — no manual retyping. On top of that: role-based login, PDF generation for billing, CSV export for reporting, and scheduled jobs for the recurring stuff nobody wants to remember to do manually. Once the chiropractic clinic (Chiro360) was live in production, I reused the same backend architecture for a second, unrelated healthcare client doing medical equipment billing — same document pipeline, different business.",
    outcome:
      "Two healthcare businesses run on this now, not one prototype. Staff upload a document instead of typing it out, billing PDFs and reports come out in one click, and the second client shipped faster because the hard part — the document pipeline and the auth — was already built and proven.",
    hardPart:
      "OCR is never perfect, and healthcare staff won't trust a system that quietly gets a number wrong on a billing document. The real work was making Textract's output easy to spot-check — clear enough that a human glances and confirms in seconds, instead of re-typing the whole form just to be safe.",
    metrics: [
      { value: "2", label: "healthcare businesses on one backend" },
      { value: "Textract", label: "auto-reads scanned intake & billing docs" },
      { value: "Live", label: "in production, not a demo" },
      { value: "1 pipeline", label: "reused end to end for the second client" },
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "AWS Textract", "AWS S3", "Next.js"],
    highlights: [
      "AWS Textract pipeline auto-extracts data from scanned intake and billing documents",
      "PDF generation and CSV export for billing and reporting",
      "Same backend architecture reused end to end for a second healthcare client",
      "Real production deployment with live authentication, not a prototype",
    ],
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
    hardPart:
      "Commit messages are terrible source material. Getting from raw diffs to something worth reading meant shaping the prompt around what was actually interesting in the work, and giving the user an edit step before anything reached their public profile.",
    metrics: [
      { value: "1 click", label: "from commits to a finished post" },
      { value: "2 OAuth", label: "GitHub and LinkedIn connected" },
      { value: "Scheduled", label: "background publishing on a queue" },
      { value: "Queued", label: "BullMQ jobs on Upstash Redis" },
    ],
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
  },
  {
    slug: "lightnx-defence",
    number: "04",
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
    hardPart:
      "In defence procurement the audit trail is the product. Every state change needed to be recorded, attributable and impossible to quietly edit later, which shaped the data model far more than the interface did.",
    metrics: [
      { value: "100%", label: "of RFQs moved off email" },
      { value: "Real time", label: "vendor negotiation and bidding" },
      { value: "1", label: "source of truth for compliance" },
      { value: "3 roles", label: "buyer, vendor and admin flows" },
    ],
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
  },
  {
    slug: "imdivinity",
    number: "05",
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
    hardPart:
      "Two payment worlds with completely different failure modes. A card charge can be refunded, an on chain distribution cannot, so the system had to treat the chain as the final step and never the first one.",
    metrics: [
      { value: "2 rails", label: "fiat and on chain, unified" },
      { value: "Auto", label: "recurring CIM subscriptions" },
      { value: "On chain", label: "rank reward distribution" },
      { value: "CI/CD", label: "dedicated staging pipeline" },
    ],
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
  },
  {
    slug: "towintel",
    number: "06",
    client: "TOWINTEL",
    title: "Putting a Towing Company's Dispatch on a Map",
    type: "Dispatch / Logistics SaaS",
    year: "2025 to present",
    summary:
      "A towing company in Jacksonville, FL was dispatching trucks over the radio with no shared view of who was where. Building them an admin platform that puts every truck, job and invoice on one screen.",
    problem:
      "Dispatch ran on radio calls and phone memory. Nobody had a live view of which truck was free, which job was in progress, or what a job should be billed once it closed. Everything lived in someone's head or a notebook.",
    solution:
      "A Next.js dispatch dashboard with a live map (built on Leaflet) showing every truck and active job, a job board drivers pull work from, a driver queue, and a charges panel that builds the invoice as a job closes out. It's backed by a NestJS and Prisma API on Postgres. Every screen reads and writes real data — there's no mock data left anywhere in the flow, because the company is actually using it to run their day.",
    outcome:
      "A dispatcher can see the whole fleet on a map instead of asking over the radio, and a job goes from created to billed inside one system. It's still actively being built out — new flows go in as the business needs them, tested against how the company actually dispatches, not a spec written up front.",
    hardPart:
      "Dispatch software has to be right in real time. If the map shows a truck on the wrong job, or the queue is stale by even a minute, someone's actual day breaks. The hard part wasn't any single screen — it was keeping the map, the queue and the billing state honest with each other while the underlying data keeps changing.",
    metrics: [
      { value: "1", label: "real towing company dispatching on it" },
      { value: "Live", label: "map of every truck and active job" },
      { value: "3", label: "core flows: dispatch, jobs, billing" },
      { value: "Real data", label: "every screen, no mock data left in" },
    ],
    stack: ["Next.js 16", "NestJS", "Prisma", "PostgreSQL", "Leaflet", "TanStack Query"],
    highlights: [
      "Live Leaflet map showing every truck and active job",
      "Driver queue and job board dispatchers use for real work",
      "Billing and charges generated as a job closes",
      "Built for one real towing company's day-to-day dispatch, not a demo",
    ],
  },
];
