// lib/data/services.ts
export type Service = {
  no: string;
  badge: string;
  variant: "accent" | "accent-2" | "neutral";
  title: string;
  description: string;
  points: string[];
  tags: string;
  /** ProjectArt key for the drawing beside the service. */
  art: string;
};

export const services: Service[] = [
  {
    no: "01",
    badge: "Deep specialism",
    variant: "accent",
    title: "AI Agents and RAG Systems",
    art: "dl-chat-rag",
    description:
      "I build AI that does the work, not AI that demos well. Agents that take actions, pipelines that answer from your own data with citations you can trust.",
    points: [
      "Multi step agents with tools, memory and guardrails",
      "RAG pipelines with vector search and source citations",
      "Workflow automation that removes manual hours",
      "LLM cost and latency tuned for production traffic",
    ],
    tags: "OpenAI · LangChain · LangGraph · Vector DBs",
  },
  {
    no: "02",
    badge: "Deep specialism",
    variant: "accent-2",
    title: "RWA Tokenization and Web3",
    art: "rwa-bnb-chain",
    description:
      "Three real world asset platforms shipped across three chains. Contracts, compliance and money flow handled together, because on chain mistakes are expensive.",
    points: [
      "Fractional ownership of real assets via token standards",
      "Investor onboarding, KYC gates and admin workflows",
      "Contract development, testing and mainnet deployment",
      "Fiat and on chain payment rails in one system",
    ],
    tags: "Solidity · Ethereum · BNB Chain · Algorand",
  },
  {
    no: "03",
    badge: "Product layer",
    variant: "neutral",
    title: "Medical CRMs and Business Systems",
    art: "service-crm",
    description:
      "Complex internal systems with real users, real records and real compliance pressure, with AI automation wired in where it saves the most time.",
    points: [
      "Patient and practice CRMs with role based access",
      "AI automation for intake, notes and routing",
      "Billing, scheduling and reporting dashboards",
      "Integrations with the tools the team already uses",
    ],
    tags: "Next.js · NestJS · PostgreSQL · Automation",
  },
  {
    no: "04",
    badge: "Product layer",
    variant: "neutral",
    title: "Full Stack Product Engineering",
    art: "towintel",
    description:
      "The layer that turns a model or a contract into something people can actually use. Fast frontends, solid APIs, deployment that does not wake you up at night.",
    points: [
      "Next.js and MERN applications built to scale",
      "API design, auth, queues and background jobs",
      "Cloud deployment with CI/CD and staging",
      "Performance, SEO and analytics done properly",
    ],
    tags: "Next.js · Node.js · Docker · AWS",
  },
];
