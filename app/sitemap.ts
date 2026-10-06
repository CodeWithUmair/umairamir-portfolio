// app/sitemap.ts
import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { SITE_URL } from "@/lib/seo";

// Google ignores <priority>/<changefreq> and distrusts a <lastmod> that is always "now",
// so only list URLs. Add a real lastModified per entry once a page has a genuine edit date.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/case-studies",
    "/blogs",
    "/blog/what-is-account-abstraction",
  ];

  return [
    ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...projects.map((p) => ({ url: `${SITE_URL}/project/${p.slug}` })),
  ];
}
