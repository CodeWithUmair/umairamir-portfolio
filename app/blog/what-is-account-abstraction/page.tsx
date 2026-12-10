// app/blog/what-is-account-abstraction/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SITE_NAME, SITE_URL, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "What Is Account Abstraction?",
  description:
    "ERC-4337 breaks the traditional EOA model. Here's what account abstraction actually means, how it works under the hood, and why it matters.",
  openGraph: {
    type: "article",
    title: "What Is Account Abstraction? — Umair Amir",
    description:
      "ERC-4337 breaks the traditional EOA model. Here's what account abstraction actually means, how it works under the hood, and why it matters.",
    authors: ["Umair Amir"],
  },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "What Is Account Abstraction?",
  description:
    "ERC-4337 breaks the traditional EOA model. Here's what account abstraction actually means, how it works under the hood, and why it matters.",
  mainEntityOfPage: `${SITE_URL}/blog/what-is-account-abstraction`,
  author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
};

export default function AccountAbstractionPost() {
  return (
    <div className="pt-[clamp(52px,6vw,100px)] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }}
      />
      <div className="wrap max-w-2xl">
        {/* Back */}
        <AnimatedSection className="mb-6">
          <Link
            href="/blogs"
            className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            All posts
          </Link>
        </AnimatedSection>

        {/* Header */}
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {["Web3", "Ethereum", "ERC-4337"].map((t) => (
              <span key={t} className="tag text-[11px] px-2.5 py-1">
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mb-4">
            What Is Account Abstraction?
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-10">
            <span>Umair Amir</span>
            <span>·</span>
            <span>March 2026</span>
            <span>·</span>
            <span>8 min read</span>
          </div>
        </AnimatedSection>

        {/* Content */}
        <AnimatedSection delay={0.1}>
          <div className="prose-custom space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-lg text-foreground">
              If you&apos;ve spent any time in Ethereum lately, you&apos;ve heard the term
              &ldquo;account abstraction.&rdquo; It gets thrown around a lot. Most explanations either
              oversimplify it into &ldquo;better UX for wallets&rdquo; or go so deep into the
              EIP spec that you lose the thread halfway through. Let me try to give you
              the version I wish I&apos;d read first.
            </p>

            <h2 className="font-heading font-semibold text-xl text-foreground mt-10">
              First: how Ethereum accounts actually work today
            </h2>
            <p>
              Ethereum has two types of accounts. Externally Owned Accounts (EOAs) —
              your MetaMask wallet, basically — and contract accounts. EOAs are controlled
              by a private key. If you lose the key, you lose everything. If you want to
              sign a transaction, you need that key, full stop.
            </p>
            <p>
              This creates a bunch of problems. You can&apos;t set spending limits. You
              can&apos;t have multi-sig natively. You can&apos;t pay gas in tokens other than ETH.
              You can&apos;t recover your account if you lose your seed phrase. Every single
              wallet on Ethereum today has these same limitations because they all start
              from the same EOA foundation.
            </p>

            <h2 className="font-heading font-semibold text-xl text-foreground mt-10">
              What account abstraction actually changes
            </h2>
            <p>
              Account abstraction means treating every account like a smart contract.
              Instead of your wallet being a dumb key-pair, it becomes programmable. You
              define the rules. You decide what a valid transaction looks like. You control
              the logic that says &ldquo;yes, this is authorized&rdquo; or &ldquo;no, it isn&apos;t.&rdquo;
            </p>
            <p>
              That sounds abstract (pun intended), but the practical implications are
              huge. You could set daily spending limits. You could require 2-of-3
              approvals for transactions above a threshold. You could pay gas fees in
              USDC instead of ETH. You could let someone recover your wallet through a
              social recovery mechanism without ever having a seed phrase.
            </p>

            <h2 className="font-heading font-semibold text-xl text-foreground mt-10">
              ERC-4337: how it gets implemented without changing Ethereum itself
            </h2>
            <p>
              The elegant part of ERC-4337 is that it doesn&apos;t require a protocol-level
              change to Ethereum. It builds the whole system on top using smart contracts
              and a new parallel mempool.
            </p>
            <p>
              Here&apos;s the rough flow: instead of sending a transaction, you send a
              &ldquo;UserOperation&rdquo; — a signed intent that describes what you want to do. This
              goes into a separate mempool. Specialized nodes called Bundlers pick up
              these UserOperations, bundle them together, and submit them as a single
              regular transaction to a contract called the EntryPoint.
            </p>
            <p>
              The EntryPoint contract handles validation and execution. Your smart account
              defines its own validation logic — it decides whether a UserOperation is
              valid. There&apos;s also a Paymaster contract that can sponsor gas fees on your
              behalf, which is how you get &ldquo;gasless&rdquo; transactions or gas paid in tokens.
            </p>

            <h2 className="font-heading font-semibold text-xl text-foreground mt-10">
              Why this matters for onboarding
            </h2>
            <p>
              The biggest barrier to crypto adoption isn&apos;t price volatility or regulatory
              uncertainty. It&apos;s the UX. Seed phrases are a nightmare. Requiring ETH to
              pay gas before you can do anything with a new wallet is a nightmare. Losing
              access to your account permanently because you clicked the wrong thing is
              a nightmare.
            </p>
            <p>
              Account abstraction makes it possible to build wallets that work like normal
              apps. Sign in with Google, recover with your phone, pay fees transparently
              in the background. The crypto rails stay underneath — the user doesn&apos;t have
              to see them. That&apos;s the unlock.
            </p>

            <h2 className="font-heading font-semibold text-xl text-foreground mt-10">
              The current state
            </h2>
            <p>
              ERC-4337 is live on mainnet. Bundler infrastructure exists. Paymasters are
              being built. Projects like Safe, Alchemy&apos;s account kit, Biconomy, and
              ZeroDev are all building on top of it. It&apos;s early, but it&apos;s real.
            </p>
            <p>
              If you&apos;re building any kind of user-facing Web3 product in 2025 and beyond,
              you need to understand this. Not just as a concept — but at the level where
              you can actually integrate it. Start with the ERC-4337 spec, then look at
              Alchemy&apos;s account kit documentation. That&apos;s the most practical onramp I&apos;ve
              found.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
