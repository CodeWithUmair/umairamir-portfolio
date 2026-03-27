// lib/data/skills.ts
export type SkillCategory = {
  name: string;
  icon: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    icon: "monitor",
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
    ],
  },
  {
    name: "Backend",
    icon: "server",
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
    name: "Databases",
    icon: "database",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Upstash Redis",
      "Mongoose",
      "SQL",
    ],
  },
  {
    name: "Blockchain",
    icon: "link",
    skills: [
      "Solidity",
      "Ethers.js",
      "Web3.js",
      "Hardhat",
      "ERC-20 / ERC-721",
      "Algorand SDK",
      "Smart Contract Deployment",
      "Commit-Reveal Schemes",
      "IPFS",
    ],
  },
  {
    name: "AI & Automation",
    icon: "zap",
    skills: [
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
      "OAuth Integrations",
      "LinkedIn API",
      "GitHub API",
    ],
  },
  {
    name: "DevOps & Tools",
    icon: "settings",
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
  {
    name: "CMS & E-commerce",
    icon: "layout",
    skills: [
      "Shopify Liquid",
      "Shopify Dawn / Horizon",
      "WordPress",
      "WPGraphQL",
      "Prismic",
      "Headless CMS",
      "Metafields",
    ],
  },
];
