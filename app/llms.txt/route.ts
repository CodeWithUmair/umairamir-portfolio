// app/llms.txt/route.ts
// Plain-markdown summary for AI answer engines (the llms.txt convention). Generated from the same
// data files the site renders, so it can't drift from the page content.
import { projects } from "@/lib/data/projects";
import { caseStudies } from "@/lib/data/caseStudies";
import { services } from "@/lib/data/services";
import { PERSON_SUMMARY, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE_NAME}

> ${PERSON_SUMMARY}

## Services
${services.map((s) => `- ${s.title}: ${s.description}`).join("\n")}

## Case studies
${caseStudies.map((c) => `- [${c.title}](${SITE_URL}/case-studies#${c.slug}): ${c.summary}`).join("\n")}

## Projects
${projects.map((p) => `- [${p.title}](${SITE_URL}/project/${p.slug}): ${p.description}`).join("\n")}

## Optional
- [About](${SITE_URL}/about)
- [Blog](${SITE_URL}/blogs)
- [Contact](${SITE_URL}/#contact)
${SOCIAL_PROFILES.map((u) => `- ${u}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
