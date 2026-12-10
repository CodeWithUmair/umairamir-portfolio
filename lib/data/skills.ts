// lib/data/skills.ts
import { Blocks, Bot, Cloud, Database, MonitorSmartphone, Server, type LucideIcon } from "lucide-react";

export type SkillCategory = {
  name: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "AI and Agents",
    icon: Bot,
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
    icon: Blocks,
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
    icon: MonitorSmartphone,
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
    icon: Server,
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
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Redis", "Upstash Redis", "Mongoose", "SQL"],
  },
  {
    name: "Infrastructure",
    icon: Cloud,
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
