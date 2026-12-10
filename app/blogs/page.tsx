// app/blogs/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on Web3, full-stack development, and building products.",
};

const posts = [
  {
    slug: "what-is-account-abstraction",
    title: "What Is Account Abstraction?",
    excerpt:
      "ERC-4337 breaks the traditional EOA model. Here's what it actually means, how it works under the hood, and why it matters for onboarding the next billion users to Web3.",
    date: "March 2026",
    readTime: "8 min read",
    tags: ["Web3", "Ethereum", "ERC-4337"],
  },
];

export default function BlogPage() {
  return (
    <div className="pt-[clamp(52px,6vw,100px)] pb-20">
      <div className="wrap">
        {/* Back */}
        <AnimatedSection className="mb-6">
          <Link
            href="/"
            className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back home
          </Link>
        </AnimatedSection>

        {/* Header */}
        <AnimatedSection className="mb-14">
          <p className="section-label mb-3">Blog</p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground leading-tight">
            Writing.
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl leading-relaxed">
            I write occasionally about Web3, full-stack development, and building things
            on the internet. No fluff, no hot takes — just things I actually learned.
          </p>
        </AnimatedSection>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col sm:flex-row sm:items-start justify-between gap-6 p-6 rounded-2xl border border-border bg-card hover:bg-card-hover hover:border-border-strong transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    {post.tags.map((t) => (
                      <span key={t} className="tag text-[11px] px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-heading font-semibold text-lg text-foreground group-hover:text-accent transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 shrink-0">
                  <p className="text-xs text-muted-foreground">{post.date}</p>
                  <p className="text-xs text-muted-foreground">{post.readTime}</p>
                  <ArrowUpRight
                    size={15}
                    className="text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        {/* Empty state if no more posts */}
        <AnimatedSection delay={0.2} className="mt-14 text-center">
          <p className="text-sm text-muted-foreground">
            More posts coming soon.
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
}
