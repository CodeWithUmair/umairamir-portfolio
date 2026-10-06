// lib/seo.ts
// Must match the host the deployment actually serves: umairamir.com 307-redirects to www.umairamir.com.
// If the primary domain in the host's settings is ever flipped to the bare domain, change this too.
export const SITE_URL = "https://www.umairamir.com";
export const SITE_NAME = "Umair Amir";

export const SOCIAL_PROFILES = [
  "https://github.com/CodeWithUmair",
  "https://www.linkedin.com/in/umair-amir/",
  "https://x.com/Umair__Amir",
];

/** Serialise a JSON-LD object for a <script type="application/ld+json"> tag. */
export function jsonLd(data: Record<string, unknown>) {
  // Escape "<" so content can never close the script tag early.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
