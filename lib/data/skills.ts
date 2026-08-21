// lib/data/skills.ts
export type SkillCategory = {
  name: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "AI and Agents",
    skills: [
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "RAG",
      "Vector DBs",
      "Prompt Engineering",
      "OAuth Integrations",
      "LinkedIn API",
      "GitHub API",
    ],
  },
  {
    name: "Blockchain",
    skills: [
      "Solidity",
      "Ethereum",
      "Ethers.js",
      "Web3.js",
      "Hardhat",
      "ERC-20 / ERC-721",
      "ASA",
      "Algorand SDK",
      "Smart Contract Deployment",
      "Commit-Reveal Schemes",
      "IPFS",
    ],
  },
  {
    name: "Frontend",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "Radix UI",
      "Recharts",
      "Shopify Liquid",
      "Shopify Dawn / Horizon",
      "WordPress",
      "WPGraphQL",
      "Prismic",
      "Headless CMS",
      "Metafields",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "WebSockets",
      "BullMQ",
      "Cron Jobs",
      "Nodemailer",
      "JWT / Auth",
      "Prisma",
    ],
  },
  {
    name: "Data",
    skills: ["MongoDB", "PostgreSQL", "Redis", "Upstash Redis", "Mongoose", "SQL"],
  },
  {
    name: "Infrastructure",
    skills: [
      "DigitalOcean",
      "Vercel",
      "PM2",
      "Nginx",
      "Git",
      "Docker (basics)",
      "Linux CLI",
      "CI/CD",
    ],
  },
];
