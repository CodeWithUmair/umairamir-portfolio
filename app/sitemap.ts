// app/sitemap.ts
import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://umairamir.com";
  const now = new Date();

  const projectRoutes = projects.map((p) => ({
    url: `${base}/project/${p.slug}`,
    lastModified: now,
    priority: 0.6 as const,
  }));

  return [
    { url: base, lastModified: now, priority: 1 },
    { url: `${base}/about`, lastModified: now, priority: 0.8 },
    { url: `${base}/projects`, lastModified: now, priority: 0.8 },
    { url: `${base}/case-studies`, lastModified: now, priority: 0.8 },
    { url: `${base}/blogs`, lastModified: now, priority: 0.7 },
    {
      url: `${base}/blog/what-is-account-abstraction`,
      lastModified: now,
      priority: 0.6,
    },
    ...projectRoutes,
  ];
}
