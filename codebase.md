# Frontend Codebase

> Generated: 2026-05-23T08:26:30.815Z

> Total files: 50


## .env

```dotenv
GMAIL_USER="codewithumair867@gmail.com"
GMAIL_APP_PASSWORD="nnnu nmpi opzq bwsv"
```

## README.md

```markdown
# Umair Amir — Portfolio

A production-grade portfolio built with Next.js 15, Tailwind CSS v4, Framer Motion, and Lenis smooth scroll.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4 (CSS-based config — no `tailwind.config.js`)
- **Animations**: Framer Motion + Lenis smooth scroll
- **UI Components**: Custom shadcn-pattern components
- **Fonts**: Syne (headings) + DM Sans (body) via `next/font/google`
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  layout.tsx          # Root layout with fonts, navbar, footer
  page.tsx            # Landing page (all sections)
  globals.css         # Tailwind v4 theme + global styles
  about/page.tsx
  projects/page.tsx
  project/[slug]/page.tsx
  blogs/page.tsx
  blog/what-is-account-abstraction/page.tsx
  sitemap.ts
  robots.ts

components/
  layout/
    Navbar.tsx
    Footer.tsx
  sections/
    Hero.tsx
    About.tsx
    Projects.tsx
    CaseStudies.tsx
    Skills.tsx
    Contact.tsx
  shared/
    SmoothScroll.tsx   # Lenis provider
    AnimatedSection.tsx # Scroll-triggered Framer Motion wrapper
  ui/
    badge.tsx
    button.tsx
    card.tsx

lib/
  utils.ts            # cn() helper
  data/
    projects.ts       # All project data
    caseStudies.ts    # Case study data with problem/solution/outcome
    skills.ts         # Skills by category
```

## Customization

### Adding a new project
Edit `lib/data/projects.ts` — add an object following the `Project` type.

### Adding a new case study
Edit `lib/data/caseStudies.ts` — add an object following the `CaseStudy` type.

### Changing colors / theme
All colors are defined as CSS custom properties in `app/globals.css` inside the `@theme {}` block. Change them there and they propagate everywhere.

### Changing fonts
Update `app/layout.tsx` — swap out `Syne` / `DM_Sans` imports for any Google Font, then update the `--font-heading` and `--font-sans` variables in `globals.css`.

## Deployment

Works out of the box on Vercel. Push to GitHub and connect the repo — zero config needed.

```bash
# Or deploy manually
npm run build
npm run start
```

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--color-background` | `#07090F` | Page background |
| `--color-surface` | `#0B0F1A` | Slightly elevated surfaces |
| `--color-card` | `#0F1522` | Card backgrounds |
| `--color-foreground` | `#D8E0EF` | Primary text |
| `--color-muted-foreground` | `#4B5A73` | Secondary text |
| `--color-accent` | `#C4FF4D` | Brand accent (lime green) |
| `--color-border` | `rgba(255,255,255,6.5%)` | Subtle borders |
```

## app/about/page.tsx

```typescriptreact
// app/about/page.tsx
import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { BackToTop } from "@/components/shared/BackToTop";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full-stack developer based in Pakistan. 4+ years building MERN apps, Web3 platforms, and AI integrations.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About />
      <Experience />
      <Skills />
      <Contact />
      <BackToTop />
    </div>
  );
}
```

## app/api/contact/route.ts

```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, subject, message, budget } = body;

        // Basic validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Name, email, and message are required." },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: "Invalid email address." },
                { status: 400 }
            );
        }

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: subject
                ? `[Portfolio] ${subject}`
                : `[Portfolio] New message from ${name}`,
            html: `
        <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #07090F; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0F1522 0%, #1A2035 100%); padding: 32px 36px; border-bottom: 1px solid rgba(255,255,255,0.06);">
            <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: #C4FF4D;">
              New Message
            </p>
            <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #E4EAF6;">
              ${name} reached out
            </h1>
          </div>

          <!-- Body -->
          <div style="padding: 32px 36px;">
            
            <!-- Sender info -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tr>
                <td style="padding: 10px 14px; background: #0F1522; border-radius: 8px 8px 0 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">From</span>
                  <p style="margin: 3px 0 0; color: #E4EAF6; font-size: 15px;">${name}</p>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; background: #0F1522; border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Email</span>
                  <p style="margin: 3px 0 0; color: #C4FF4D; font-size: 15px;">
                    <a href="mailto:${email}" style="color: #C4FF4D; text-decoration: none;">${email}</a>
                  </p>
                </td>
              </tr>
              ${budget
                    ? `<tr>
                <td style="padding: 10px 14px; background: #0F1522; border-radius: 0 0 8px 8px;">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Budget</span>
                  <p style="margin: 3px 0 0; color: #E4EAF6; font-size: 15px;">${budget}</p>
                </td>
              </tr>`
                    : ""
                }
            </table>

            <!-- Message -->
            <div style="background: #0F1522; border-radius: 8px; padding: 20px 22px; border-left: 3px solid #C4FF4D;">
              <p style="margin: 0 0 8px; font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
              <p style="margin: 0; color: #D0D8EC; font-size: 15px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>

            <!-- Reply CTA -->
            <div style="margin-top: 28px; text-align: center;">
              <a href="mailto:${email}?subject=Re: ${subject || `Your message`}"
                style="display: inline-block; padding: 13px 32px; background: #C4FF4D; color: #07090F; font-weight: 700; font-size: 14px; border-radius: 100px; text-decoration: none; letter-spacing: 0.02em;">
                Reply to ${name.split(" ")[0]}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding: 18px 36px; background: #0B0F1A; border-top: 1px solid rgba(255,255,255,0.06);">
            <p style="margin: 0; font-size: 12px; color: #4B5A73; text-align: center;">
              Sent via umairamir.com contact form
            </p>
          </div>
        </div>
      `,
        });

        // Auto-reply to sender
        await transporter.sendMail({
            from: `"Umair Amir" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: `Got your message — I'll get back to you soon`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #333;">
          <h2 style="font-size: 22px; margin-bottom: 16px;">Hey ${name.split(" ")[0]}, thanks for reaching out.</h2>
          <p style="font-size: 15px; line-height: 1.7; color: #555; margin-bottom: 20px;">
            I've received your message and I'll get back to you within 24 hours. If it's urgent, you can also find me on 
            <a href="https://www.linkedin.com/in/umair-amir/" style="color: #558B2F;">LinkedIn</a>.
          </p>
          <p style="font-size: 15px; line-height: 1.7; color: #555;">
            — Umair
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 28px 0;" />
          <p style="font-size: 12px; color: #aaa;">umairamir.com</p>
        </div>
      `,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Contact form error:", err);
        return NextResponse.json(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}
```

## app/blog/page.tsx

```typescriptreact
// app/blog/page.tsx
import { redirect } from "next/navigation";

export default function BlogRedirect() {
  redirect("/blogs");
}
```

## app/blog/what-is-account-abstraction/page.tsx

```typescriptreact
// app/blog/what-is-account-abstraction/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "What Is Account Abstraction? — Umair Amir",
  description:
    "ERC-4337 breaks the traditional EOA model. Here's what account abstraction actually means, how it works under the hood, and why it matters.",
};

export default function AccountAbstractionPost() {
  return (
    <div className="pt-28 pb-20">
      <div className="wrap max-w-2xl">
        {/* Back */}
        <AnimatedSection className="mb-12">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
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
```

## app/blogs/page.tsx

```typescriptreact
// app/blogs/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Blog — Umair Amir",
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
    <div className="pt-28 pb-20">
      <div className="wrap">
        {/* Back */}
        <AnimatedSection className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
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
```

## app/globals.css

```css
/* // app/globals.css */
@import "tailwindcss";

/* ─────────────────────────────────────────────────────────────
   DARK THEME (default)
───────────────────────────────────────────────────────────── */
:root,
.dark {
  --color-background: #07090f;
  --color-surface: #0b0f1a;
  --color-card: #0f1522;
  --color-card-hover: #131c30;

  --color-foreground: #e4eaf6; /* brighter — was #D8E0EF */
  --color-muted: #1e2a3a;
  --color-muted-foreground: #7a90aa; /* lifted — was #4B5A73 */

  --color-accent: #c4ff4d;
  --color-accent-foreground: #07090f;
  --color-accent-dim: #8fb82a;

  --color-border: rgb(255 255 255 / 8%);
  --color-border-strong: rgb(255 255 255 / 16%);
  --color-ring: #c4ff4d;

  --dot-color: rgb(255 255 255 / 5%);
  --grain-opacity: 0.035;

  color-scheme: dark;
}

/* ─────────────────────────────────────────────────────────────
   LIGHT THEME
───────────────────────────────────────────────────────────── */
.light {
  --color-background: #f7f8fc;
  --color-surface: #eff1f8;
  --color-card: #ffffff;
  --color-card-hover: #f0f3fb;

  --color-foreground: #0d1117;
  --color-muted: #e2e6f0;
  --color-muted-foreground: #4a5568;

  --color-accent: #5b8a00; /* darker lime — readable on white */
  --color-accent-foreground: #ffffff;
  --color-accent-dim: #3d6200;

  --color-border: rgb(0 0 0 / 8%);
  --color-border-strong: rgb(0 0 0 / 16%);
  --color-ring: #5b8a00;

  --dot-color: rgb(0 0 0 / 5%);
  --grain-opacity: 0.02;

  color-scheme: light;
}

/* ─────────────────────────────────────────────────────────────
   @theme — Tailwind token bridge
───────────────────────────────────────────────────────────── */
@theme {
  --font-sans: "DM Sans", system-ui, sans-serif;
  --font-heading: "Syne", system-ui, sans-serif;
  --font-mono: "Fira Code", "Cascadia Code", ui-monospace, monospace;

  --color-background: var(--color-background);
  --color-surface: var(--color-surface);
  --color-card: var(--color-card);
  --color-card-hover: var(--color-card-hover);
  --color-foreground: var(--color-foreground);
  --color-muted: var(--color-muted);
  --color-muted-foreground: var(--color-muted-foreground);
  --color-accent: var(--color-accent);
  --color-accent-foreground: var(--color-accent-foreground);
  --color-border: var(--color-border);
  --color-border-strong: var(--color-border-strong);
  --color-ring: var(--color-ring);

  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-lg: 0.875rem;
  --radius-xl: 1.25rem;
  --radius-full: 9999px;
}

/* ─────────────────────────────────────────────────────────────
   BASE RESET
───────────────────────────────────────────────────────────── */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  /* Base font bumped to 18px (+2px from default 16px) */
  font-size: 18px;
}

body {
  background-color: var(--color-background);
  color: var(--color-foreground);
  font-family: var(--font-sans);
  font-size: 1rem; /* 18px */
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

/* Text selection */
::selection {
  background: var(--color-accent);
  color: var(--color-accent-foreground);
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 3px;
}
::-webkit-scrollbar-track {
  background: var(--color-background);
}
::-webkit-scrollbar-thumb {
  background: var(--color-muted);
  border-radius: 2px;
}

/* Grain texture */
body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: var(--grain-opacity);
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 200px 200px;
}

/* ─────────────────────────────────────────────────────────────
   UTILITIES
───────────────────────────────────────────────────────────── */
@layer utilities {
  .font-heading {
    font-family: var(--font-heading);
  }

  .dot-grid {
    background-image: radial-gradient(
      circle,
      var(--dot-color) 1px,
      transparent 1px
    );
    background-size: 28px 28px;
  }

  .section-pad {
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
  @media (min-width: 768px) {
    .section-pad {
      padding-top: 8rem;
      padding-bottom: 8rem;
    }
  }

  .wrap {
    max-width: 1280px;
    margin-inline: auto;
    padding-inline: 1.5rem;
  }
  @media (min-width: 768px) {
    .wrap {
      padding-inline: 3rem;
    }
  }

  .text-balance {
    text-wrap: balance;
  }

  .text-grad {
    background: linear-gradient(
      135deg,
      var(--color-foreground) 0%,
      var(--color-muted-foreground) 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glow-accent {
    box-shadow: 0 0 40px 0 rgb(196 255 77 / 15%);
  }
  .light .glow-accent {
    box-shadow: 0 0 40px 0 rgb(91 138 0 / 18%);
  }

  .glass-card {
    background: var(--color-card);
    border: 1px solid var(--color-border);
    backdrop-filter: blur(8px);
  }

  /* Smooth theme transitions on key properties */
  .theme-transition {
    transition:
      background-color 0.3s ease,
      border-color 0.3s ease,
      color 0.3s ease;
  }
}

/* ─────────────────────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────────────────────── */
@layer components {
  .tag {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.75rem;
    border-radius: var(--radius-full);
    border: 1px solid var(--color-border);
    font-size: 0.722rem; /* ~13px at 18px base */
    color: var(--color-muted-foreground);
    white-space: nowrap;
    transition:
      color 0.2s,
      border-color 0.2s;
  }
  .tag:hover {
    color: var(--color-foreground);
    border-color: var(--color-border-strong);
  }

  .section-label {
    font-size: 0.667rem; /* ~12px */
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--color-accent);
  }
}

/* ─────────────────────────────────────────────────────────────
   PAGE ENTRY
───────────────────────────────────────────────────────────── */
@keyframes page-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
main {
  animation: page-in 0.5s ease-out both;
}

/* ─────────────────────────────────────────────────────────────
   REDUCED MOTION
───────────────────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ── Spin keyframe (Tailwind v4 doesn't auto-inject this) ── */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.animate-spin {
  animation: spin 0.75s linear infinite;
}

button {
  cursor: pointer;
}
```

## app/layout.tsx

```typescriptreact
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Umair Amir — Full-Stack Developer",
  description:
    "Full-stack developer specializing in MERN, Web3, and AI integrations. Building production-grade apps for clients worldwide. Based in Pakistan.",
  metadataBase: new URL("https://umairamir.com"),
  keywords: ["Full-Stack Developer", "MERN Stack", "Web3 Developer", "Next.js", "React", "Node.js", "Blockchain", "Pakistan"],
  openGraph: {
    title: "Umair Amir — Full-Stack Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
    url: "https://umairamir.com",
    siteName: "Umair Amir",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Amir — Full-Stack Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
          <Toaster position="top-center" toastOptions={{ duration: 5000 }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## app/not-found.tsx

```typescriptreact
// app/not-found.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <p
          className="font-heading font-bold"
          style={{ fontSize: "8rem", lineHeight: 1, color: "var(--color-muted)" }}
        >
          404
        </p>
        <h1 className="font-heading font-bold text-2xl text-foreground">
          Page not found.
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          Whatever you were looking for isn&apos;t here. Maybe it moved, maybe it never
          existed — either way, here&apos;s a way back.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
      </div>
    </div>
  );
}
```

## app/opengraph-image.tsx

```typescriptreact
// app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Umair Amir — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#07090F",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Dot grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            left: -100,
            top: "30%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(196,255,77,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
          {/* Availability badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 100,
              padding: "8px 16px",
              width: "fit-content",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#C4FF4D",
              }}
            />
            <span style={{ color: "#4B5A73", fontSize: 14 }}>
              Available for new projects
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#D8E0EF",
              lineHeight: 1.05,
            }}
          >
            Umair Amir
          </div>

          {/* Role */}
          <div style={{ fontSize: 28, color: "#4B5A73", lineHeight: 1.4 }}>
            Full-Stack Developer ·{" "}
            <span style={{ color: "#C4FF4D" }}>MERN · Web3 · AI</span>
          </div>

          {/* URL */}
          <div style={{ marginTop: 16, fontSize: 18, color: "#2A3A52" }}>
            umairamir.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
```

## app/page.tsx

```typescriptreact
// app/page.tsx
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <CaseStudies />
      <Skills />
      <Contact />
    </>
  );
}
```

## app/project/[slug]/page.tsx

```typescriptreact
// app/project/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, User } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { getProjectDetail } from "@/lib/data/projectDetails";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Umair Amir`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const base = projects.find((p) => p.slug === slug);
  if (!base) notFound();

  const detail = getProjectDetail(slug);

  return (
    <div className="pt-28 pb-24">
      <div className="wrap">
        {/* Back */}
        <AnimatedSection className="mb-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            All projects
          </Link>
        </AnimatedSection>

        {/* Hero */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-8">
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: `${base.accent}18`,
                    color: base.accent,
                    border: `1px solid ${base.accent}30`,
                  }}
                >
                  {base.type}
                </span>
                <span className="text-xs text-muted-foreground">{base.year}</span>
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground leading-tight mb-6">
                {base.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {detail?.summary ?? base.description}
              </p>
            </AnimatedSection>
          </div>

          {/* Meta sidebar */}
          <div className="lg:col-span-4">
            <AnimatedSection delay={0.12}>
              <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
                {detail?.role && (
                  <div className="flex items-start gap-3">
                    <User size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Role</p>
                      <p className="text-sm text-foreground">{detail.role}</p>
                    </div>
                  </div>
                )}
                {detail?.duration && (
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="text-sm text-foreground">{detail.duration}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <Calendar size={15} className="text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Year</p>
                    <p className="text-sm text-foreground">{base.year}</p>
                  </div>
                </div>
                {base.url && (
                  <div className="pt-3 border-t border-border">
                    <a
                      href={base.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-accent hover:underline"
                    >
                      Live project
                      <ArrowUpRight
                        size={13}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Colored banner strip */}
        <AnimatedSection>
          <div
            className="rounded-2xl h-40 mb-16 border border-border"
            style={{
              background: `linear-gradient(135deg, ${base.bgFrom ?? "var(--color-card)"} 0%, ${base.bgTo ?? "var(--color-card)"} 100%)`,
            }}
          />
        </AnimatedSection>

        {detail ? (
          <>
            {/* Overview */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-5">
                Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base max-w-3xl">
                {detail.overview}
              </p>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                What I built
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {detail.features.map((f, i) => (
                  <AnimatedSection key={f.title} delay={i * 0.07}>
                    <div className="rounded-xl border border-border bg-card p-5 h-full">
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: detail.accent }}
                        />
                        <p className="font-medium text-sm text-foreground">{f.title}</p>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Challenges */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                Challenges solved
              </h2>
              <div className="space-y-4 max-w-3xl">
                {detail.challenges.map((c, i) => (
                  <AnimatedSection key={i} delay={i * 0.06}>
                    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                      <span
                        className="font-heading font-bold text-2xl shrink-0 leading-none"
                        style={{ color: `${detail.accent}35` }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                        {c}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Stack */}
            <AnimatedSection className="mb-16">
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-8">
                Tech stack
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {detail.stack.map((s) => (
                  <div key={s.category} className="rounded-xl border border-border bg-card p-5">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: detail.accent }}
                    >
                      {s.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span key={item} className="tag text-[11px] px-2 py-1">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </>
        ) : (
          /* Fallback for projects without detail data */
          <AnimatedSection className="mb-16">
            <div className="rounded-2xl border border-border bg-card p-8">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {base.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* CTA */}
        <AnimatedSection>
          <div className="rounded-2xl border border-border bg-card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-heading font-semibold text-lg text-foreground mb-1">
                Need something built?
              </p>
              <p className="text-sm text-muted-foreground">
                I&apos;m open to new projects. Let&apos;s talk about what you&apos;re building.
              </p>
            </div>
            <a
              href="mailto:codewithumair867@gmail.com"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-all duration-200"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
```

## app/projects/ProjectsClient.tsx

```typescriptreact
// app/projects/ProjectsClient.tsx
"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

function useIsDark() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return true;
    return theme === "dark";
}

export default function ProjectsClient() {
    const isDark = useIsDark();

    return (
        <div className="pt-28 pb-20">
            <div className="wrap">
                <AnimatedSection className="mb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm transition-colors"
                        style={{ color: "var(--color-muted-foreground)" }}
                    >
                        <ArrowLeft size={14} />
                        Back home
                    </Link>
                </AnimatedSection>

                <AnimatedSection className="mb-14">
                    <p className="section-label mb-3">All Work</p>
                    <h1
                        className="font-heading font-bold text-4xl md:text-5xl leading-tight"
                        style={{ color: "var(--color-foreground)" }}
                    >
                        Every project I&apos;ve shipped.
                    </h1>
                    <p
                        className="mt-4 max-w-xl leading-relaxed"
                        style={{ color: "var(--color-muted-foreground)" }}
                    >
                        {projects.length} projects across Web3, AI tools, SaaS platforms,
                        and e-commerce. Ranging from solo builds to multi-month client
                        engagements.
                    </p>
                </AnimatedSection>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, i) => (
                        <AnimatedSection key={project.slug} delay={i * 0.06}>
                            <Link
                                href={`/project/${project.slug}`}
                                className="group relative rounded-2xl overflow-hidden border flex flex-col min-h-[220px] p-6 transition-all duration-300"
                                style={{
                                    background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight
                                        } 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                                    borderColor: "var(--color-border)",
                                    display: "flex",
                                }}
                                onMouseEnter={(e) =>
                                (e.currentTarget.style.borderColor =
                                    "var(--color-border-strong)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.borderColor = "var(--color-border)")
                                }
                            >
                                {/* Top row */}
                                <div className="flex items-start justify-between mb-auto">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span
                                            className="text-xs font-medium px-2.5 py-1 rounded-full"
                                            style={{
                                                background: `${project.accent}20`,
                                                color: project.accent,
                                                border: `1px solid ${project.accent}40`,
                                            }}
                                        >
                                            {project.type}
                                        </span>
                                        <span
                                            className="text-xs"
                                            style={{ color: "var(--color-muted-foreground)" }}
                                        >
                                            {project.year}
                                        </span>
                                    </div>
                                    <span
                                        className="w-8 h-8 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200 shrink-0"
                                        style={{
                                            borderColor: "var(--color-border)",
                                            color: "var(--color-muted-foreground)",
                                            background: "var(--color-card)",
                                        }}
                                    >
                                        <ArrowUpRight size={13} />
                                    </span>
                                </div>

                                {/* Bottom */}
                                <div className="mt-5">
                                    <h2
                                        className="font-heading font-semibold text-lg mb-2"
                                        style={{ color: "var(--color-foreground)" }}
                                    >
                                        {project.title}
                                    </h2>
                                    <p
                                        className="text-sm leading-relaxed mb-4 line-clamp-2"
                                        style={{ color: "var(--color-muted-foreground)" }}
                                    >
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tags.slice(0, 3).map((tag) => (
                                            <span key={tag} className="tag text-[11px] px-2 py-0.5">
                                                {tag}
                                            </span>
                                        ))}
                                        {project.tags.length > 3 && (
                                            <span className="tag text-[11px] px-2 py-0.5">
                                                +{project.tags.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
}
```

## app/projects/page.tsx

```typescriptreact
// app/projects/page.tsx
import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — Umair Amir",
  description:
    "All projects built by Umair Amir — MERN, Web3, AI integrations, Shopify, and more.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
```

## app/robots.ts

```typescript
// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://umairamir.com/sitemap.xml",
  };
}
```

## app/sitemap.ts

```typescript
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
    { url: `${base}/blogs`, lastModified: now, priority: 0.7 },
    {
      url: `${base}/blog/what-is-account-abstraction`,
      lastModified: now,
      priority: 0.6,
    },
    ...projectRoutes,
  ];
}
```

## components.json

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

## components/layout/Footer.tsx

```typescriptreact
// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, Briefcase } from "lucide-react";

const socials = [
  { href: "https://github.com/CodeWithUmair",        icon: Github,    label: "GitHub" },
  { href: "https://www.linkedin.com/in/umair-amir/",  icon: Linkedin,  label: "LinkedIn" },
  { href: "https://x.com/Umair__Amir",                icon: Twitter,   label: "Twitter / X" },
  { href: "mailto:codewithumair867@gmail.com",        icon: Mail,      label: "Email" },
  { href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1", icon: Briefcase, label: "Upwork" },
];

const footerLinks = [
  { href: "/#about",        label: "About" },
  { href: "/#services",     label: "Services" },
  { href: "/#projects",     label: "Work" },
  { href: "/projects",      label: "All Projects" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#skills",       label: "Stack" },
  { href: "/blogs",         label: "Blog" },
  { href: "/#contact",      label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t mt-0" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-heading font-bold text-xl tracking-tight" style={{ color: "var(--color-foreground)" }}>
              umair<span style={{ color: "var(--color-accent)" }}>.</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--color-muted-foreground)" }}>
              Full-stack developer specializing in MERN, Web3, and AI integrations. Building production-grade products for clients worldwide.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-200"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)" }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = "var(--color-foreground)";
                    e.currentTarget.style.borderColor = "var(--color-border-strong)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = "var(--color-muted-foreground)";
                    e.currentTarget.style.borderColor = "var(--color-border)";
                  }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--color-accent)" }}>Navigation</p>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors w-fit"
                  style={{ color: "var(--color-muted-foreground)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--color-accent)" }}>Get in Touch</p>
            <div className="space-y-3">
              <a
                href="mailto:codewithumair867@gmail.com"
                className="block text-sm transition-colors"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                codewithumair867@gmail.com
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm transition-colors"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                Hire on Upwork →
              </a>
              <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                Based in Karachi, Pakistan
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--color-accent)" }} />
                <span className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                  Available for new projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderColor: "var(--color-border)" }}>
          <p className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>
            © {new Date().getFullYear()} Umair Amir. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>
            umairamir.com — built with Next.js & TailwindCSS v4
          </p>
        </div>
      </div>
    </footer>
  );
}
```

## components/layout/Navbar.tsx

```typescriptreact
// components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const links = [
  { href: "/#about",        label: "About" },
  { href: "/#services",     label: "Services" },
  { href: "/#projects",     label: "Work" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#skills",       label: "Stack" },
  { href: "/#contact",      label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "backdrop-blur-xl border-b"
            : "bg-transparent"
        )}
        style={scrolled ? {
          backgroundColor: "color-mix(in srgb, var(--color-background) 88%, transparent)",
          borderColor: "var(--color-border)",
        } : {}}
      >
        <div className="wrap flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading font-bold text-base tracking-tight transition-colors duration-200"
            style={{ color: "var(--color-foreground)" }}
          >
            umair<span style={{ color: "var(--color-accent)" }}>.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm rounded-lg transition-colors duration-200"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-foreground)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted-foreground)")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: theme toggle + hire me */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="mailto:codewithumair867@gmail.com"
              className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-foreground)",
              }}
            >
              Hire Me
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1 transition-colors"
              style={{ color: "var(--color-muted-foreground)" }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b md:hidden"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <nav className="wrap flex flex-col py-6 gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-base transition-colors"
                  style={{ color: "var(--color-muted-foreground)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="mailto:codewithumair867@gmail.com"
                className="mt-4 px-5 py-3 rounded-full text-sm font-medium text-center"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-accent-foreground)",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Hire Me
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

## components/sections/About.tsx

```typescriptreact
// components/sections/About.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/badge";

const highlights = [
  "Full-Stack MERN Developer",
  "Web3 & Blockchain",
  "AI Integrations",
  "Open to Remote Work",
];

export function About() {
  return (
    <section id="about" className="section-pad border-t border-border">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left: label + tags */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="section-label mb-8">About</p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <Badge key={h} variant="outline">
                    {h}
                  </Badge>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: bio */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatedSection delay={0.1}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight">
                I write code that gets used by real people, for real businesses.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.18}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                I&apos;m Umair — a full-stack developer based in Pakistan with 4+ years
                building production apps. I currently work at{" "}
                <span className="text-foreground">Decrypted Labs</span>, a Web3 and AI
                development company, where I handle everything from Next.js frontends to
                blockchain integrations to deploying on DigitalOcean.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.24}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                My work spans a pretty wide range — MERN stack applications, DeFi
                platforms, AI-powered tools, Shopify themes, and B2B SaaS products.
                I&apos;ve built MLM billing systems, defence procurement platforms,
                NFT dApps, and social scheduling tools. Not because I chase trends, but
                because clients come with real problems and I figure out how to solve them.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Outside client work, I&apos;m a CS student at Virtual University and
                actively building toward my own SaaS products. I&apos;m currently
                learning LangChain and LangGraph to add AI agent development to my stack
                — not for the resume bullet, but because I see where the market is going.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.36}>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                If you need someone who can scope a project, build it, debug it, and deploy
                it without hand-holding — I&apos;m the person.
              </p>
            </AnimatedSection>

            {/* Quick facts */}
            <AnimatedSection delay={0.42}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border">
                {[
                  { label: "Location", value: "Karachi, Pakistan" },
                  { label: "Current role", value: "Full-Stack Dev @ Decrypted Labs" },
                  { label: "Open to", value: "Remote roles & freelance" },
                ].map((fact) => (
                  <div key={fact.label}>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {fact.label}
                    </p>
                    <p className="text-sm text-foreground">{fact.value}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## components/sections/CaseStudies.tsx

```typescriptreact
// components/sections/CaseStudies.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/data/caseStudies";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function CaseStudies() {
  const [open, setOpen] = useState<string | null>(caseStudies[0].slug);

  return (
    <section
      id="case-studies"
      className="section-pad border-t border-border"
      style={{
        background:
          "linear-gradient(180deg, var(--color-background) 0%, var(--color-surface) 50%, var(--color-background) 100%)",
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Case Studies</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-xl">
              The full story behind the work that mattered most.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed">
              Not just what I built, but why it was needed, what problems I actually
              had to solve, and what the outcome looked like.
            </p>
          </AnimatedSection>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {caseStudies.map((cs, i) => {
            const isOpen = open === cs.slug;
            return (
              <AnimatedSection key={cs.slug} delay={i * 0.08}>
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-border-strong bg-card"
                      : "border-border bg-surface hover:border-border-strong hover:bg-card"
                  }`}
                >
                  {/* Trigger */}
                  <button
                    onClick={() => setOpen(isOpen ? null : cs.slug)}
                    className="w-full text-left px-7 py-6 flex items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-6 min-w-0">
                      <span
                        className="font-heading font-bold text-4xl shrink-0"
                        style={{ color: `${cs.accent}30` }}
                      >
                        {cs.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                            style={{
                              background: `${cs.accent}15`,
                              color: cs.accent,
                              border: `1px solid ${cs.accent}28`,
                            }}
                          >
                            {cs.type}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {cs.client} · {cs.year}
                          </span>
                        </div>
                        <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground truncate">
                          {cs.title}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-7 pb-8 border-t border-border pt-6">
                          {/* Summary */}
                          <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
                            {cs.summary}
                          </p>

                          {/* Three columns: problem / solution / outcome */}
                          <div className="grid md:grid-cols-3 gap-6 mb-8">
                            {[
                              {
                                label: "The Problem",
                                content: cs.problem,
                                color: "#F87171",
                              },
                              {
                                label: "The Solution",
                                content: cs.solution,
                                color: cs.accent,
                              },
                              {
                                label: "The Outcome",
                                content: cs.outcome,
                                color: "#4ADE80",
                              },
                            ].map((block) => (
                              <div
                                key={block.label}
                                className="rounded-xl p-5 bg-background border border-border"
                              >
                                <p
                                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                                  style={{ color: block.color }}
                                >
                                  {block.label}
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {block.content}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Stack + highlights row */}
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Stack */}
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                                Tech Stack
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {cs.stack.map((s) => (
                                  <span key={s} className="tag">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                            {/* Highlights */}
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                                Key Highlights
                              </p>
                              <ul className="space-y-2">
                                {cs.highlights.map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                  >
                                    <span
                                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                                      style={{ background: cs.accent }}
                                    />
                                    {h}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Footer CTA */}
        <AnimatedSection delay={0.1}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Have a project in mind?{" "}
              <span className="text-accent">Let&apos;s talk</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform text-accent"
              />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
```

## components/sections/Contact.tsx

```typescriptreact
// components/sections/Contact.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Mail, Github, Linkedin, Twitter, ArrowUpRight,
  Briefcase, Send,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { NotifyError, NotifySuccess } from "../shared/Toaster";

const socials = [
  { label: "Email", value: "codewithumair867@gmail.com", href: "mailto:codewithumair867@gmail.com", icon: Mail },
  { label: "GitHub", value: "github.com/CodeWithUmair", href: "https://github.com/CodeWithUmair", icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/umair-amir", href: "https://www.linkedin.com/in/umair-amir/", icon: Linkedin },
  { label: "Twitter / X", value: "@Umair__Amir", href: "https://x.com/Umair__Amir", icon: Twitter },
  { label: "Upwork", value: "Hire me on Upwork", href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1", icon: Briefcase },
];

const budgets = ["< $500", "$500–$2k", "$2k–$5k", "$5k–$15k", "$15k+", "Let's discuss"];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", budget: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setForm({ name: "", email: "", subject: "", budget: "", message: "" });
      NotifySuccess("Message sent! I'll get back to you within 24 hours.");
    } catch (err: unknown) {
      NotifyError(err instanceof Error ? err.message : "Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: "12px",
    padding: "13px 16px",
    fontSize: "0.9rem",
    color: "var(--color-foreground)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = "var(--color-border-strong)");
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = "var(--color-border)");

  const labelStyle: React.CSSProperties = {
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--color-muted-foreground)",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <section id="contact" className="section-pad border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Contact</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight" style={{ color: "var(--color-foreground)" }}>
              Got a project? Let&apos;s get it built.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--color-muted-foreground)" }}>
              Fill in the form and I&apos;ll get back to you within 24 hours. Or reach out
              directly via any of the channels on the right.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* ── LEFT: Form ── */}
          <div className="lg:col-span-7">
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Name *</label>
                    <input type="text" placeholder="Your name" value={form.name} onChange={set("name")} onFocus={onFocus} onBlur={onBlur} required style={inputBase} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} onFocus={onFocus} onBlur={onBlur} required style={inputBase} />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label style={labelStyle}>Subject</label>
                  <input type="text" placeholder="What's this about?" value={form.subject} onChange={set("subject")} onFocus={onFocus} onBlur={onBlur} style={inputBase} />
                </div>

                {/* Budget pills */}
                <div>
                  <label style={labelStyle}>Budget (optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? "" : b }))}
                        className="px-4 py-2 rounded-full text-sm transition-all duration-200"
                        style={{
                          border: "1px solid",
                          borderColor: form.budget === b ? "var(--color-accent)" : "var(--color-border)",
                          background: form.budget === b ? "var(--color-accent)" : "transparent",
                          color: form.budget === b ? "var(--color-accent-foreground)" : "var(--color-muted-foreground)",
                          fontWeight: form.budget === b ? 600 : 400,
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project — what you're building, what you need, and when you want to start."
                    value={form.message}
                    onChange={set("message")}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    required
                    style={{ ...inputBase, resize: "vertical", minHeight: "130px", lineHeight: "1.6" }}
                  />
                </div>

                {/* Submit */}
                <Button type="submit" size="lg" loading={loading} className="w-full rounded-full font-semibold">
                  {!loading && <Send size={17} />}
                  {loading ? "Sending…" : "Send Message"}
                </Button>
              </form>
            </AnimatedSection>
          </div>

          {/* ── RIGHT: Social cards ── */}
          <div className="lg:col-span-5">
            <div className="space-y-2.5">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <AnimatedSection key={s.label} delay={i * 0.07} direction="right">
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200"
                      style={{ background: "var(--color-card)", borderColor: "var(--color-border)" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--color-card-hover)"; e.currentTarget.style.borderColor = "var(--color-border-strong)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--color-card)"; e.currentTarget.style.borderColor = "var(--color-border)"; }}
                    >
                      <div className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)" }}>
                        <Icon size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs mb-0.5" style={{ color: "var(--color-muted-foreground)" }}>{s.label}</p>
                        <p className="text-sm font-medium truncate" style={{ color: "var(--color-foreground)" }}>{s.value}</p>
                      </div>
                      <ArrowUpRight size={14}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        style={{ color: "var(--color-muted-foreground)" }}
                      />
                    </a>
                  </AnimatedSection>
                );
              })}

              {/* Availability */}
              <AnimatedSection delay={0.42}>
                <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl border"
                  style={{ borderColor: "var(--color-border)", background: "var(--color-card)" }}>
                  <span className="w-2 h-2 rounded-full animate-pulse shrink-0" style={{ background: "var(--color-accent)" }} />
                  <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                    Currently available for new projects
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## components/sections/Experience.tsx

```typescriptreact
// components/sections/Experience.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "Decrypted Labs",
    period: "2022 — Present",
    type: "Full-time",
    description:
      "Building production apps for clients across Web3, AI, and e-commerce. Handling everything from architecture to deployment — MERN stack, blockchain integrations, Shopify, and AI-powered tooling.",
    highlights: [
      "LightNX Defence — full procurement platform (Next.js + NestJS)",
      "IAMDivinity — MLM platform with Authorize.net fiat billing",
      "Decrypted Labs website — headless WordPress + SEO pipeline",
      "Multiple NFT dApps, DeFi tools, and Shopify theme builds",
    ],
    accent: "#C4FF4D",
  },
  {
    role: "Freelance Developer",
    company: "Upwork",
    period: "2021 — Present",
    type: "Freelance",
    description:
      "Taking on client work in parallel — mostly MERN stack projects, Shopify customizations, and Web3 builds for international clients.",
    highlights: [
      "StablePal equestrian management SaaS",
      "Shopify theme builds for UAE and European clients",
      "REST API integrations and dashboard builds",
    ],
    accent: "#4FC3F7",
  },
  {
    role: "CS Student",
    company: "Virtual University of Pakistan",
    period: "2022 — Present",
    type: "Education",
    description:
      "Studying computer science alongside full-time work. Theory reinforces the practical side; the practical side keeps the theory grounded.",
    highlights: [],
    accent: "#B39DDB",
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="section-label mb-4">Experience</p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight">
                Where I&apos;ve been working.
              </h2>
            </AnimatedSection>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px hidden sm:block"
                style={{ background: "var(--color-border)" }}
              />

              <div className="space-y-10">
                {experiences.map((exp, i) => (
                  <AnimatedSection key={exp.company} delay={i * 0.1}>
                    <div className="sm:pl-10 relative">
                      {/* Dot on timeline */}
                      <div
                        className="absolute left-0 top-2 w-2 h-2 rounded-full -translate-x-[3px] hidden sm:block"
                        style={{ background: exp.accent }}
                      />

                      {/* Card */}
                      <div className="glass-card rounded-2xl p-6 hover:bg-card-hover transition-colors duration-200">
                        {/* Top row */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <h3 className="font-heading font-semibold text-lg text-foreground">
                              {exp.role}
                            </h3>
                            <p
                              className="text-sm font-medium mt-0.5"
                              style={{ color: exp.accent }}
                            >
                              {exp.company}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span
                              className="text-xs px-2.5 py-1 rounded-full border"
                              style={{
                                background: `${exp.accent}12`,
                                color: exp.accent,
                                borderColor: `${exp.accent}28`,
                              }}
                            >
                              {exp.type}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {exp.period}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        {exp.highlights.length > 0 && (
                          <ul className="space-y-1.5">
                            {exp.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2 text-xs text-muted-foreground"
                              >
                                <span
                                  className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                                  style={{ background: exp.accent }}
                                />
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## components/sections/Hero.tsx

```typescriptreact
// components/sections/Hero.tsx
"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Github, Linkedin, ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: "easeOut", delay: 0.85 } },
};

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-0 -translate-x-1/2 -translate-y-1/2 w-125 h-125 rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(196,255,77,0.028) 0%, transparent 65%)",
        transition: "left 0.18s ease-out, top 0.18s ease-out",
        top: "50%",
        left: "50%",
      }}
    />
  );
}

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      id="hero"
    >
      {/* Subtle cursor glow — desktop only */}
      <div className="hidden md:block">
        <CursorGlow />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

      {/* Static radial glows */}
      <div
        className="absolute -left-60 top-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,255,77,0.045) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute -right-80 bottom-0 w-[800px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(79,195,247,0.032) 0%, transparent 65%)",
        }}
      />

      <div className="wrap pt-28 pb-16 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-5xl"
        >
          {/* Availability + location pill row */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Available for new projects
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
              🇵🇰 Karachi · Remote-first
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="font-heading font-bold leading-[1.06] tracking-tight text-foreground mb-7"
            style={{ fontSize: "clamp(2.9rem, 6.8vw, 5.8rem)" }}
          >
            I build{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C4FF4D 0%, #8FB82A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              production-grade
            </span>
            <br />
            web apps that{" "}
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-foreground) 0%, var(--color-muted-foreground) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              actually ship.
            </em>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10 text-balance"
          >
            Full-stack developer with 4+ years building MERN apps, Web3 platforms,
            and AI-powered tools. I work at Decrypted Labs and take on select clients
            through Upwork. If it needs to be built right — I&apos;m the one to call.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium text-sm hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/10"
            >
              See My Work
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-foreground font-medium text-sm hover:border-border-strong hover:bg-card transition-all duration-200"
            >
              Let&apos;s Talk
            </Link>
            <a
              href="mailto:codewithumair867@gmail.com"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ml-1"
            >
              codewithumair867@gmail.com
              <ArrowUpRight
                size={13}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </a>
          </motion.div>

          {/* Social + location row */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-5">
            <a
              href="https://github.com/CodeWithUmair"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={15} />
              GitHub
            </a>
            <span className="w-px h-4 bg-border" />
            <a
              href="https://www.linkedin.com/in/umair-amir/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <span className="w-px h-4 bg-border" />
            <a
              href="https://upwork.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Upwork
            </a>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="mt-20 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "4+", label: "Years of experience" },
            { number: "30+", label: "Projects shipped" },
            { number: "15+", label: "Happy clients" },
            { number: "3", label: "Core domains" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading font-bold text-4xl text-foreground leading-none">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground tracking-[0.18em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-border to-transparent" />
      </motion.div>
    </section>
  );
}
```

## components/sections/Projects.tsx

```typescriptreact
// components/sections/Projects.tsx
"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { projects } from "@/lib/data/projects";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

function useIsDark() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return true;
  return theme === "dark";
}

export function Projects() {
  const isDark = useIsDark();

  return (
    <section id="projects" className="section-pad border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Work</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight max-w-md" style={{ color: "var(--color-foreground)" }}>
              Projects I&apos;ve shipped — from idea to production.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm transition-colors"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              All projects
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>

        {/* Featured — large cards */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          {featured.slice(0, 2).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1}>
              <div
                className="group relative rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight} 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--color-border-strong)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--color-border)")}
              >
                <div className="p-7 flex flex-col min-h-[280px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: `${project.accent}20`,
                          color: project.accent,
                          border: `1px solid ${project.accent}40`,
                        }}
                      >
                        {project.type}
                      </span>
                      <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)", background: "var(--color-card)" }}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-heading font-bold text-2xl mb-3" style={{ color: "var(--color-foreground)" }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-5 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* 3rd + 4th featured */}
        <div className="grid lg:grid-cols-2 gap-5 mb-14">
          {featured.slice(2, 4).map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1 + 0.2}>
              <div
                className="group relative rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${isDark ? project.bgFrom : project.bgFromLight} 0%, ${isDark ? project.bgTo : project.bgToLight} 100%)`,
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--color-border-strong)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--color-border)")}
              >
                <div className="p-7 flex flex-col min-h-[240px]">
                  <div className="flex items-start justify-between mb-auto">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: `${project.accent}20`,
                          color: project.accent,
                          border: `1px solid ${project.accent}40`,
                        }}
                      >
                        {project.type}
                      </span>
                      <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                    </div>
                    <a
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full border opacity-0 group-hover:opacity-100 transition-all duration-200"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)", background: "var(--color-card)" }}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading font-bold text-xl mb-2" style={{ color: "var(--color-foreground)" }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Rest: compact grid */}
        <AnimatedSection delay={0.1}>
          <p className="section-label mb-6">More projects</p>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.07}>
              <div
                className="group rounded-xl p-5 border transition-all duration-200 cursor-default"
                style={{
                  background: "var(--color-card)",
                  borderColor: "var(--color-border)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "var(--color-card-hover)";
                  e.currentTarget.style.borderColor = "var(--color-border-strong)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "var(--color-card)";
                  e.currentTarget.style.borderColor = "var(--color-border)";
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${project.accent}18`,
                      color: project.accent,
                      border: `1px solid ${project.accent}35`,
                    }}
                  >
                    {project.type}
                  </span>
                  <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>{project.year}</span>
                </div>
                <h3 className="font-heading font-semibold text-base mb-2" style={{ color: "var(--color-foreground)" }}>
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4 line-clamp-2" style={{ color: "var(--color-muted-foreground)" }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag text-[11px] px-2 py-0.5">{tag}</span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## components/sections/Services.tsx

```typescriptreact
// components/sections/Services.tsx
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import {
  Code2,
  Blocks,
  Bot,
  ShoppingBag,
  Rocket,
  Settings2,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Web Apps",
    description:
      "End-to-end MERN/Next.js applications. From database schema to deployed product. I handle the full stack so you don't have to coordinate between multiple devs.",
    tags: ["Next.js", "Node.js", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Blocks,
    title: "Web3 & Blockchain",
    description:
      "Smart contracts, DeFi platforms, NFT dApps, tokenization. EVM-compatible chains plus Algorand. I write the contracts and wire them to the frontend.",
    tags: ["Solidity", "Ethers.js", "Hardhat", "ERC-20"],
  },
  {
    icon: Bot,
    title: "AI Integrations",
    description:
      "LLM-powered features, automation pipelines, OpenAI integrations, and agent tooling. I build AI into your product — not as a gimmick, but where it actually helps.",
    tags: ["OpenAI", "LangChain", "LangGraph", "Automation"],
  },
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Custom Liquid sections, theme customization, metafield-driven content, and Dawn/Horizon modifications. Storefront work that doesn't break on the next theme update.",
    tags: ["Liquid", "Dawn", "Horizon", "Metafields"],
  },
  {
    icon: Rocket,
    title: "B2B SaaS Platforms",
    description:
      "Complex business applications — admin panels, multi-role auth, data workflows, and integrations. Built to scale and maintained long-term.",
    tags: ["NestJS", "Prisma", "Role-based Auth"],
  },
  {
    icon: Settings2,
    title: "DevOps & Deployment",
    description:
      "DigitalOcean, Vercel, PM2, Nginx. I deploy, configure, and maintain. Staging environments, CI/CD, domain setup — the infrastructure side of shipping.",
    tags: ["DigitalOcean", "Vercel", "PM2", "Nginx"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Services</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-md">
              What I can build for you.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              I work across the full stack. Below is what I do and what kind of
              projects I take on.
            </p>
          </AnimatedSection>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.07}>
                <div className="group glass-card rounded-2xl p-6 h-full hover:bg-card-hover hover:border-border-strong transition-all duration-200">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center mb-5 group-hover:border-border-strong transition-colors">
                    <Icon size={18} className="text-accent" />
                  </div>

                  <h3 className="font-heading font-semibold text-base text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {service.tags.map((t) => (
                      <span key={t} className="tag text-[11px] px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

## components/sections/Skills.tsx

```typescriptreact
// components/sections/Skills.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Link,
  Zap,
  Settings,
  Layout,
} from "lucide-react";
import { skillCategories } from "@/lib/data/skills";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const iconMap: Record<string, React.ElementType> = {
  monitor: Monitor,
  server: Server,
  database: Database,
  link: Link,
  zap: Zap,
  settings: Settings,
  layout: Layout,
};

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].name);

  const current = skillCategories.find((c) => c.name === active)!;

  return (
    <section id="skills" className="section-pad border-t border-border">
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Stack</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight max-w-xl">
              Tools I reach for when things need to get built.
            </h2>
          </AnimatedSection>
        </div>

        {/* Layout: category tabs on left, skills on right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Category tabs */}
          <AnimatedSection className="lg:col-span-4">
            <div className="space-y-1">
              {skillCategories.map((cat) => {
                const Icon = iconMap[cat.icon];
                const isActive = cat.name === active;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setActive(cat.name)}
                    className={`w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-card border border-border text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={`shrink-0 transition-colors ${
                        isActive ? "text-accent" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span className="text-sm font-medium">{cat.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Skills grid */}
          <div className="lg:col-span-8">
            <AnimatedSection>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3"
              >
                {current.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex items-center px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground hover:border-border-strong hover:bg-card-hover transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatedSection>

            {/* Progress bars — visual weight of each category */}
            <AnimatedSection delay={0.15} className="mt-12 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-5">
                Experience depth
              </p>
              <div className="space-y-3">
                {[
                  { label: "Frontend", pct: 92 },
                  { label: "Backend / APIs", pct: 88 },
                  { label: "Blockchain / Web3", pct: 78 },
                  { label: "AI & Automation", pct: 65 },
                  { label: "DevOps", pct: 70 },
                ].map((bar) => (
                  <div key={bar.label} className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground w-32 shrink-0">
                      {bar.label}
                    </span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## components/shared/AnimatedSection.tsx

```typescriptreact
// components/shared/AnimatedSection.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  once?: boolean;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 36,
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px 0px" });

  const offsetMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { y: 0, x: distance },
    right: { y: 0, x: -distance },
    none: { y: 0, x: 0 },
  };

  const { x, y } = offsetMap[direction];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
```

## components/shared/BackToTop.tsx

```typescriptreact
// components/shared/BackToTop.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollTop}
          aria-label="Back to top"
          className="fixed bottom-8 right-8 z-50 w-10 h-10 flex items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-border-strong hover:bg-card-hover transition-all duration-200 shadow-lg"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
```

## components/shared/Marquee.tsx

```typescriptreact
// components/shared/Marquee.tsx
"use client";

import { useRef } from "react";

const items = [
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "Solidity",
  "Ethers.js",
  "Tailwind CSS",
  "NestJS",
  "OpenAI",
  "LangChain",
  "GSAP",
  "Framer Motion",
  "Shopify Liquid",
  "DigitalOcean",
  "Vercel",
  "Hardhat",
  "Redis",
  "GraphQL",
];

// Double for seamless loop
const doubled = [...items, ...items];

export function Marquee() {
  const pausedRef = useRef(false);

  return (
    <div
      className="relative overflow-hidden py-5 border-y border-border"
      style={{ background: "var(--color-surface)" }}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
        style={{
          background:
            "linear-gradient(90deg, var(--color-surface) 0%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
        style={{
          background:
            "linear-gradient(270deg, var(--color-surface) 0%, transparent 100%)",
        }}
      />

      <div
        className="flex gap-8 w-max"
        style={{ animation: "marquee 40s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-2 shrink-0"
          >
            <span
              className="w-1 h-1 rounded-full shrink-0"
              style={{ background: "var(--color-accent)" }}
            />
            <span
              className="text-sm font-medium whitespace-nowrap"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
```

## components/shared/ScrollProgress.tsx

```typescriptreact
// components/shared/ScrollProgress.tsx
"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 100,
        transformOrigin: "0%",
        background: "var(--color-accent)",
      }}
      aria-hidden="true"
    />
  );
}
```

## components/shared/ScrollToTop.tsx

```typescriptreact
// components/shared/ScrollToTop.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-8 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-border-strong hover:bg-card-hover transition-all duration-200"
          style={{ backdropFilter: "blur(8px)" }}
        >
          <ArrowUp size={15} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
```

## components/shared/SmoothScroll.tsx

```typescriptreact
// components/shared/SmoothScroll.tsx
"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { ScrollProgress } from "./ScrollProgress";
import { ScrollToTop } from "./ScrollToTop";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      {children}
      <ScrollToTop />
    </>
  );
}
```

## components/shared/ThemeProvider.tsx

```typescriptreact
// components/shared/ThemeProvider.tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemesProvider>
  );
}
```

## components/shared/ThemeToggle.tsx

```typescriptreact
// components/shared/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });
  const [nextTheme, setNextTheme] = useState<"light" | "dark">("light");
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  const handleToggle = () => {
    if (transitioning) return;

    // Get button center position for ripple origin
    const btn = btnRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      setRipplePos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }

    const next = isDark ? "light" : "dark";
    setNextTheme(next);
    setTransitioning(true);

    // Switch theme at peak of the ripple (halfway through)
    setTimeout(() => {
      setTheme(next);
    }, 350);

    // Cleanup
    setTimeout(() => {
      setTransitioning(false);
    }, 100);
  };

  // Diagonal size needed to cover full viewport from any corner
  const maxRadius = Math.hypot(window.innerWidth, window.innerHeight) + 100;

  return (
    <>
      {/* Cinematic ripple overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            key="ripple"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25, delay: 0.5 },
            }}
            style={{
              position: "fixed",
              zIndex: 9998,
              top: ripplePos.y,
              left: ripplePos.x,
              width: maxRadius * 2,
              height: maxRadius * 2,
              borderRadius: "50%",
              marginLeft: -maxRadius,
              marginTop: -maxRadius,
              pointerEvents: "none",
              background: nextTheme === "light"
                ? "radial-gradient(circle, #F7F8FC 0%, #EFF1F8 100%)"
                : "radial-gradient(circle, #0B0F1A 0%, #07090F 100%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        ref={btnRef}
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="relative w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-200"
        style={{
          borderColor: "var(--color-border)",
          color: "var(--color-muted-foreground)",
          zIndex: 9999,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = "var(--color-foreground)";
          e.currentTarget.style.borderColor = "var(--color-border-strong)";
          e.currentTarget.style.background = "var(--color-card)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = "var(--color-muted-foreground)";
          e.currentTarget.style.borderColor = "var(--color-border)";
          e.currentTarget.style.background = "transparent";
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute flex items-center justify-center"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
```

## components/shared/Toaster.tsx

```typescriptreact
// components/shared/Toaster.tsx
import toast from 'react-hot-toast'

type Id = { current: string | null }

const successToastId: Id = { current: null }
const errorToastId: Id = { current: null }

export const NotifySuccess = (msg: string) => {
    if (successToastId.current) toast.dismiss(successToastId.current)
    successToastId.current = toast.success(msg, { duration: 5000 })
}

export const NotifyError = (msg: string, durationInMs?: number) => {
    try {
        if (errorToastId.current) toast.dismiss(errorToastId.current)
        errorToastId.current = toast.error(msg, { duration: durationInMs ?? 5000 })
    } catch (err) {
        console.log('NotifyError:', err)
    }
}
```

## components/ui/badge.tsx

```typescriptreact
// components/ui/badge.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-accent-foreground",
        secondary:
          "bg-card text-foreground border border-border",
        outline:
          "border border-border text-muted-foreground hover:text-foreground hover:border-border-strong",
        accent:
          "bg-[rgb(196_255_77_/_0.1)] border border-[rgb(196_255_77_/_0.25)] text-accent",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
```

## components/ui/button.tsx

```typescriptreact
// components/ui/button.tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "bg-accent text-accent-foreground hover:bg-accent/90 rounded-full",
        outline: "border border-border text-foreground hover:border-border-strong hover:bg-card rounded-full",
        ghost: "text-muted-foreground hover:text-foreground hover:bg-card rounded-lg",
        link: "text-accent underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {children}
        {loading && (
          <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

## components/ui/card.tsx

```typescriptreact
// components/ui/card.tsx
import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl bg-card border border-border text-foreground",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-heading font-semibold text-xl leading-none tracking-tight text-foreground",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
```

## components/ui/separator.tsx

```typescriptreact
// components/ui/separator.tsx
import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref
  ) => (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className
      )}
      {...props}
    />
  )
);
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };
```

## lib/data/caseStudies.ts

```typescript
// lib/data/caseStudies.ts
export type CaseStudy = {
  slug: string;
  number: string;
  client: string;
  title: string;
  type: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  highlights: string[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lightnx-defence",
    number: "01",
    client: "LightNX Defence",
    title: "Digitizing a Defence Procurement Workflow",
    type: "B2B SaaS Platform",
    year: "2025",
    summary:
      "A UK-based defence contractor was running procurement through email chains and spreadsheets. Built them a full-stack platform that handles the entire lifecycle — from RFQ creation to vendor selection.",
    problem:
      "Procurement was a mess. RFQs went out as PDFs via email. Vendors replied with attachments. Compliance docs got lost. Negotiations happened over phone calls with no record. There was no single source of truth, and audits were painful.",
    solution:
      "Built a full-stack platform on Next.js and NestJS. Admins create RFQs with line items, deadlines, and compliance requirements. Vendors log in, review RFQs, and submit structured proposals. A built-in chat component handles negotiations with full message history. Compliance documents are uploaded and tracked per vendor. The admin panel gives full visibility into every active procurement.",
    outcome:
      "The entire procurement cycle — from RFQ to vendor selection — now runs through the platform. Zero emails exchanged for routine procurement. Every interaction is logged. Admins can track compliance status in real time and export audit trails on demand.",
    stack: [
      "Next.js 16",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "GSAP",
      "Lenis",
      "Recharts",
      "Shadcn/UI",
      "TailwindCSS",
      "DigitalOcean",
    ],
    highlights: [
      "GSAP + Lenis powered landing page with scroll-triggered animations",
      "SVG capsule bar charts in Recharts for procurement analytics",
      "Sheet-based negotiation chat with full message persistence",
      "Compliance document tracking per vendor per RFQ",
      "Admin proposal review and approval workflows",
    ],
    accent: "#4FC3F7",
  },
  {
    slug: "imdivinity",
    number: "02",
    client: "IAMDivinity",
    title: "Fiat Payments & Subscription Billing for an MLM Platform",
    type: "FinTech / Web3 Platform",
    year: "2025",
    summary:
      "Migrated a crypto-only MLM platform to accept fiat payments via Authorize.net, fixed broken subscription billing, got rank tracking working correctly, and stood up a full staging environment.",
    problem:
      "The platform only accepted crypto. A large portion of users wanted to pay with cards. Authorize.net was partially integrated but kept throwing testRequest errors — turned out the team had mixed demo and sandbox credentials. On top of that, personalVolume wasn't tracking correctly for MLM rank calculation, and there was no safe place to test changes without risking production.",
    solution:
      "Diagnosed the Authorize.net credential mismatch — demo accounts don't work in the sandbox environment, full stop. Rebuilt the payment flow using createCustomerProfileFromTransaction so the first real charge also creates a Customer Information Manager (CIM) profile for recurring billing. Set short subscription expiry cycles in test mode to verify the billing loop. Fixed the personalVolume tracking logic in the rank calculation service. Provisioned a separate DigitalOcean droplet for staging with its own subdomain, MongoDB seed data, PM2 config, and Nginx reverse proxy.",
    outcome:
      "Fiat payment processing is live. Subscription renewals fire correctly on schedule. Rank advancement works as expected based on real volume data. The staging environment is isolated from production and used for all new feature testing before deployment.",
    stack: [
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Authorize.net SDK",
      "Solidity",
      "PM2",
      "Nginx",
      "DigitalOcean",
    ],
    highlights: [
      "createCustomerProfileFromTransaction for first-charge CIM setup",
      "Resolved demo vs sandbox Authorize.net credential mismatch",
      "Short-cycle test mode billing to verify subscription loop",
      "personalVolume rank tracking fix in MLM commission engine",
      "Full staging environment with isolated DB, PM2 cluster, and subdomain",
    ],
    accent: "#B39DDB",
  },
  {
    slug: "devpost-ai",
    number: "03",
    client: "Personal SaaS",
    title: "Automated LinkedIn Content from GitHub Commits",
    type: "AI Developer Tool",
    year: "2025",
    summary:
      "Developers do interesting work every day and never talk about it. Built a tool that reads your GitHub commits, uses OpenAI to write developer-voice LinkedIn posts, and publishes them on a schedule.",
    problem:
      "Most developers are too deep in the work to think about personal branding. Writing LinkedIn posts about what you built is time-consuming, and most people just don't do it. The knowledge stays locked in commit messages that nobody outside the repo ever sees.",
    solution:
      "Users connect GitHub and LinkedIn via OAuth (NextAuth v5). The app pulls recent commits, sends them to OpenAI with a prompt tuned for developer voice — not corporate speak — and generates post drafts. Users can review and edit before scheduling. BullMQ with Upstash Redis handles the background job queue. Posts go out at the time the user sets, adjusted for their timezone. Deployed to Vercel with a background worker running separately.",
    outcome:
      "An automated personal branding pipeline that runs on its own once connected. Users get consistent LinkedIn presence reflecting their actual work, without writing a single post manually.",
    stack: [
      "Next.js 16",
      "NextAuth v5",
      "OpenAI API",
      "BullMQ",
      "Upstash Redis",
      "LinkedIn API",
      "MongoDB",
      "Vercel",
      "TypeScript",
    ],
    highlights: [
      "NextAuth v5 with GitHub + LinkedIn OAuth provider setup",
      "OpenAI prompt engineering for developer-voice content generation",
      "BullMQ delayed job scheduling with Upstash Redis on Vercel Edge",
      "Timezone-aware scheduling with user-configurable posting windows",
      "Post draft review flow before committing to the schedule",
    ],
    accent: "#C4FF4D",
  },
];
```

## lib/data/projectDetails.ts

```typescript
// lib/data/projectDetails.ts
export type ProjectDetail = {
  slug: string;
  title: string;
  type: string;
  year: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  summary: string;
  url?: string;
  github?: string;
  tags: string[];
  role: string;
  duration: string;
  overview: string;
  challenges: string[];
  features: { title: string; description: string }[];
  stack: { category: string; items: string[] }[];
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: "lightnx-defence",
    title: "LightNX Defence",
    type: "B2B SaaS Platform",
    year: "2025",
    accent: "#4FC3F7",
    bgFrom: "#0D1B2A",
    bgTo: "#1A2E44",
    role: "Lead Full-Stack Developer",
    duration: "4 months (ongoing)",
    summary:
      "Full-stack B2B procurement platform built for a UK-based defence contractor. Replaces email-and-spreadsheet procurement with a structured digital workflow covering RFQs, vendor submissions, compliance, and real-time negotiation.",
    overview:
      "LightNX needed to modernize how they run procurement. The old process involved PDF RFQs sent over email, vendor replies buried in inboxes, compliance documents scattered across shared drives, and negotiations happening over phone calls with no paper trail. I built a platform that handles the entire lifecycle in one place — from creating an RFQ to selecting a vendor.",
    challenges: [
      "Designing a flexible RFQ schema that could accommodate line items with varying compliance requirements per item",
      "Building a real-time negotiation layer that felt like chat but retained a full auditable history",
      "Lenis and ScrollTrigger conflicting on the marketing landing page — resolved by registering Lenis RAF with GSAP's ticker",
      "SVG capsule bar charts in Recharts required a custom shape renderer to get the rounded ends right",
      "Mobile layout issues with the multi-column admin table — solved with a collapsible row pattern",
    ],
    features: [
      {
        title: "RFQ Management",
        description:
          "Admins create structured RFQs with line items, deadlines, required compliance documents, and vendor invite lists. Each RFQ has a full audit trail.",
      },
      {
        title: "Vendor Portal",
        description:
          "Vendors get their own login. They see active RFQs they've been invited to, review requirements, upload compliance docs, and submit itemized proposals.",
      },
      {
        title: "Negotiation Chat",
        description:
          "Built on a Sheet component pattern. Every RFQ has a message thread between the admin and each vendor. Full message history, timestamps, read receipts.",
      },
      {
        title: "Compliance Tracker",
        description:
          "Each vendor's compliance document status is tracked per RFQ. Admins can see at a glance who's submitted what, what's missing, and what's approved.",
      },
      {
        title: "Analytics Dashboard",
        description:
          "Admin dashboard with procurement analytics — active RFQs, proposal counts, vendor response rates, and spend breakdowns via custom Recharts visualizations.",
      },
      {
        title: "GSAP Landing Page",
        description:
          "Marketing landing page with scroll-triggered section reveals, parallax elements, and a Lenis-driven smooth scroll experience.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js 16", "TypeScript", "TailwindCSS", "Shadcn/UI", "GSAP", "Lenis", "Recharts"] },
      { category: "Backend", items: ["NestJS", "PostgreSQL", "Prisma", "REST API", "WebSockets"] },
      { category: "Auth & Infra", items: ["JWT Auth", "Role-based access", "DigitalOcean", "PM2", "Nginx"] },
    ],
    tags: ["Next.js", "NestJS", "PostgreSQL", "GSAP", "Lenis", "Recharts", "Shadcn/UI"],
  },
  {
    slug: "imdivinity",
    title: "IAMDivinity",
    type: "FinTech / Web3 Platform",
    year: "2025",
    accent: "#B39DDB",
    bgFrom: "#160D2A",
    bgTo: "#2A1645",
    role: "Full-Stack Developer",
    duration: "3 months (ongoing)",
    summary:
      "MLM platform with Authorize.net fiat payment integration, CIM-based subscription billing, smart contract rank distribution, and a complete isolated staging environment on DigitalOcean.",
    overview:
      "IAMDivinity came to me with a partially broken Authorize.net integration, a subscription billing loop that wasn't completing, inaccurate rank tracking in the MLM engine, and no way to test changes safely. Over three months I resolved all of it — diagnosed the credential mismatch killing their payments, rebuilt the billing flow properly, fixed the commission engine, and stood up a full staging environment.",
    challenges: [
      "Demo Authorize.net accounts behave differently from sandbox — credentials are not interchangeable. The original integration mixed them, causing testRequest errors on every live attempt",
      "createCustomerProfile was being called separately from the first charge, causing timing issues. Switched to createCustomerProfileFromTransaction which atomically creates the CIM profile on first successful charge",
      "personalVolume wasn't accumulating correctly across downline tiers — the recursive aggregation query had an off-by-one in how it walked the tree",
      "Staging MongoDB needed rank data seeded correctly to test rank advancement — wrote a seed script that mirrors the production tier structure",
      "PM2 cluster mode on DigitalOcean was causing socket conflicts — moved to fork mode with a proper ecosystem.config.js",
    ],
    features: [
      {
        title: "Authorize.net Fiat Payments",
        description:
          "Full card payment processing via Authorize.net. First charge creates a CIM profile atomically using createCustomerProfileFromTransaction for seamless recurring billing.",
      },
      {
        title: "Subscription Billing Engine",
        description:
          "Recurring subscription cycles with configurable expiry. Test mode supports short cycles for verification. Renewal jobs run via Node.js cron.",
      },
      {
        title: "MLM Rank Engine",
        description:
          "personalVolume and downline volume tracked correctly across tiers. Rank advancement logic fires on volume thresholds and triggers smart contract rank updates.",
      },
      {
        title: "Smart Contract Integration",
        description:
          "Rank changes are written on-chain via Solidity contract calls. Ensures rank data is tamper-proof and auditable outside the platform's database.",
      },
      {
        title: "Staging Environment",
        description:
          "Isolated DigitalOcean droplet with separate subdomain, MongoDB instance, PM2 process manager, and Nginx reverse proxy. All changes go through staging before hitting production.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS"] },
      { category: "Backend", items: ["Node.js", "Express", "MongoDB", "Mongoose", "Cron Jobs"] },
      { category: "Payments", items: ["Authorize.net SDK", "CIM Profiles", "Subscription Billing"] },
      { category: "Blockchain", items: ["Solidity", "Ethers.js", "Smart Contract Deployment"] },
      { category: "DevOps", items: ["DigitalOcean", "PM2", "Nginx", "MongoDB Atlas"] },
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "Authorize.net", "Solidity", "PM2"],
  },
  {
    slug: "devpost-ai",
    title: "DevPost AI",
    type: "AI Developer Tool",
    year: "2025",
    accent: "#C4FF4D",
    bgFrom: "#0A1A0D",
    bgTo: "#122010",
    role: "Solo Builder",
    duration: "6 weeks",
    summary:
      "Converts your GitHub commits into LinkedIn posts using OpenAI. OAuth for both platforms, BullMQ + Upstash Redis for background scheduling, timezone-aware posting, and a clean review UI before anything goes live.",
    overview:
      "I built DevPost AI as a personal SaaS project after noticing that most developers — myself included — never talk publicly about what they're building. The knowledge stays locked in commit messages. This tool reads your recent commits, writes developer-voice LinkedIn posts using OpenAI, and schedules them at whatever time you want. You review before anything goes out.",
    challenges: [
      "NextAuth v5 has a significantly different config structure from v4 — the callbacks, adapter patterns, and session handling are all different. Spent a day migrating to the new pattern",
      "BullMQ on Vercel Edge doesn't have persistent workers. Solved by running the worker as a separate long-lived process alongside the Next.js app",
      "Timezone handling for scheduled posts — storing UTC in Redis but displaying and accepting user input in their local timezone required careful conversion",
      "OpenAI prompts for developer voice kept producing corporate-sounding copy. Iterated on the system prompt heavily to get output that sounds like a developer actually wrote it",
      "LinkedIn API rate limits on post creation — implemented exponential backoff in the BullMQ job processor",
    ],
    features: [
      {
        title: "GitHub OAuth + Commit Fetching",
        description:
          "Users connect GitHub via OAuth. The app fetches their recent commits across repos, filters out merge commits and dependabot noise, and groups by date.",
      },
      {
        title: "AI Post Generation",
        description:
          "Each commit group is sent to OpenAI with a carefully tuned system prompt. Output is conversational, first-person developer voice — not corporate speak.",
      },
      {
        title: "Draft Review UI",
        description:
          "Generated posts go into a review queue. Users can edit the copy, tweak the tone, or regenerate before scheduling. Nothing posts without explicit approval.",
      },
      {
        title: "Scheduled Publishing",
        description:
          "BullMQ delayed jobs handle publishing. Users pick a date and time in their local timezone. The scheduler converts to UTC and enqueues the job.",
      },
      {
        title: "LinkedIn OAuth Publishing",
        description:
          "Approved posts go live via LinkedIn's Share API using the user's connected OAuth token. Token refresh is handled automatically.",
      },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js 16", "TypeScript", "TailwindCSS"] },
      { category: "Backend", items: ["Node.js", "BullMQ", "Upstash Redis", "MongoDB"] },
      { category: "Auth", items: ["NextAuth v5", "GitHub OAuth", "LinkedIn OAuth"] },
      { category: "AI", items: ["OpenAI GPT-4o", "Prompt Engineering"] },
      { category: "Infra", items: ["Vercel", "Background Worker", "Cron"] },
    ],
    tags: ["Next.js", "OpenAI", "BullMQ", "Redis", "NextAuth v5", "LinkedIn API"],
  },
  {
    slug: "bit-stake-property-marketplace-dapp",
    title: "BitStake RWA Platform",
    type: "Web3 / DeFi",
    year: "2024",
    accent: "#FFAB40",
    bgFrom: "#1A1200",
    bgTo: "#2A1E00",
    role: "Blockchain + Full-Stack Developer",
    duration: "5 months",
    summary:
      "Real-world asset tokenization platform on Ethereum. Investors buy fractional ERC-20 ownership of real estate properties. Includes property listing, smart contract deployment, investor dashboards, and admin workflows.",
    overview:
      "BitStake is a platform for fractional real estate investment on Ethereum. Property owners list assets, the platform deploys an ERC-20 token contract representing shares, and investors buy in. I built the smart contract layer, the Next.js frontend, and the admin workflows for managing listings and investor activity.",
    challenges: [
      "Each property needs its own ERC-20 contract deployed at listing time — built a factory pattern to handle this cleanly",
      "Hardhat deployment scripts needed to handle both testnet and mainnet with different gas configurations",
      "Investor dashboard needed to read on-chain balance data without hammering the RPC — used multicall to batch balance reads",
      "Admin panel for managing properties, reviewing KYC documents, and tracking investment targets",
    ],
    features: [
      {
        title: "Property Tokenization",
        description: "Each listed property gets its own ERC-20 contract deployed via a factory. Tokens represent fractional ownership shares with configurable supply.",
      },
      {
        title: "Investment Flow",
        description: "Investors connect wallet, review property details, and purchase tokens. Smart contract handles fund collection and token distribution atomically.",
      },
      {
        title: "Investor Dashboard",
        description: "Shows portfolio holdings, token balances read on-chain via multicall, investment history, and projected returns.",
      },
      {
        title: "Admin Panel",
        description: "Property management, KYC document review, investment progress tracking, and payout workflows for property returns.",
      },
    ],
    stack: [
      { category: "Smart Contracts", items: ["Solidity", "Hardhat", "ERC-20", "Factory Pattern", "OpenZeppelin"] },
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS", "Ethers.js", "wagmi"] },
      { category: "Backend", items: ["Node.js", "MongoDB", "Express"] },
    ],
    tags: ["Solidity", "Next.js", "Ethers.js", "Hardhat", "ERC-20", "MongoDB"],
  },
  {
    slug: "decrypted-labs",
    title: "Decrypted Labs Website",
    type: "Corporate Website",
    year: "2025",
    accent: "#4DD0E1",
    bgFrom: "#001A1C",
    bgTo: "#002B2E",
    role: "Full-Stack Developer",
    duration: "2 months",
    summary:
      "Corporate website for a Web3 and AI dev company with headless WordPress CMS, full SEO pipeline, ISR, and restructured navigation.",
    overview:
      "Rebuilt the Decrypted Labs site as a headless Next.js app pulling content from WordPress via WPGraphQL. Focus was on SEO performance and content flexibility — the team needed to publish without touching code.",
    challenges: [
      "H1 tags were rendering client-side, hurting SEO — moved to SSR with generateMetadata for all dynamic pages",
      "WPGraphQL pagination for large post archives needed cursor-based implementation",
      "Navigation dropdown structure needed a full rebuild — the old flat nav didn't reflect the service categories",
    ],
    features: [
      { title: "Headless WordPress CMS", description: "Content managed in WordPress, delivered via WPGraphQL. Writers publish without touching the codebase." },
      { title: "SEO Pipeline", description: "robots.txt, XML sitemaps, canonical URLs, Open Graph tags, and H1 server-side rendering for full crawler visibility." },
      { title: "ISR", description: "Incremental Static Regeneration keeps pages fast while staying fresh with new content." },
      { title: "Navigation Overhaul", description: "Restructured navigation with proper service category dropdowns and mobile-responsive behavior." },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "TailwindCSS"] },
      { category: "CMS", items: ["WordPress", "WPGraphQL", "ISR"] },
      { category: "SEO", items: ["robots.txt", "XML Sitemap", "Canonical URLs", "Open Graph"] },
    ],
    tags: ["Next.js", "WordPress", "WPGraphQL", "SEO", "TypeScript", "ISR"],
  },
];

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails.find((p) => p.slug === slug);
}
```

## lib/data/projects.ts

```typescript
// lib/data/projects.ts
export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github?: string;
  featured: boolean;
  year: string;
  type: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  bgFromLight: string;
  bgToLight: string;
};

export const projects: Project[] = [
  {
    slug: "lightnx-defence",
    title: "LightNX Defence",
    description:
      "Full-stack B2B procurement platform for a UK-based defence contractor. Built with Next.js and NestJS — handles RFQ management, vendor submissions, compliance tracking, and real-time negotiation via chat.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "GSAP", "Lenis", "Recharts"],
    featured: true,
    year: "2025",
    type: "B2B Platform",
    accent: "#0288D1",
    bgFrom: "#0D1B2A",
    bgTo: "#1A2E44",
    bgFromLight: "#E1F0FA",
    bgToLight: "#C8E3F5",
  },
  {
    slug: "imdivinity",
    title: "IAMDivinity",
    description:
      "MLM platform with Authorize.net fiat payment integration, CIM-based subscription billing, smart contract rank distribution, and a dedicated staging environment on DigitalOcean.",
    tags: ["Next.js", "Node.js", "MongoDB", "Authorize.net", "Solidity"],
    featured: true,
    year: "2025",
    type: "FinTech / Web3",
    accent: "#7B52AB",
    bgFrom: "#160D2A",
    bgTo: "#2A1645",
    bgFromLight: "#EDE7F6",
    bgToLight: "#D8CCF0",
  },
  {
    slug: "devpost-ai",
    title: "DevPost AI",
    description:
      "Turns your GitHub commits into LinkedIn posts using OpenAI. OAuth for both GitHub and LinkedIn, BullMQ + Upstash Redis for background scheduling, and a clean Next.js interface.",
    tags: ["Next.js", "OpenAI", "BullMQ", "Redis", "NextAuth v5"],
    featured: true,
    year: "2025",
    type: "AI SaaS Tool",
    accent: "#558B2F",
    bgFrom: "#0A1A0D",
    bgTo: "#122010",
    bgFromLight: "#E8F5E9",
    bgToLight: "#D0EBD3",
  },
  {
    slug: "bit-stake-property-marketplace-dapp",
    title: "BitStake RWA Platform",
    description:
      "Real-world asset tokenization on Ethereum. Investors buy fractional ownership of real estate properties via ERC-20 tokens. Includes admin workflows, campaign pages, and smart contract deployment.",
    tags: ["Solidity", "Next.js", "Ethers.js", "Algorand", "Hardhat"],
    featured: true,
    year: "2024",
    type: "Web3 / DeFi",
    accent: "#E65100",
    bgFrom: "#1A1200",
    bgTo: "#2A1E00",
    bgFromLight: "#FFF3E0",
    bgToLight: "#FFE0B2",
  },
  {
    slug: "decrypted-labs",
    title: "Decrypted Labs",
    description:
      "Corporate website for a Web3 and AI dev company. Headless WordPress via WPGraphQL, full SEO pipeline (sitemaps, robots.txt, canonical URLs, H1 SSR), ISR, and restructured navigation dropdowns.",
    tags: ["Next.js", "WordPress", "WPGraphQL", "SEO", "TypeScript"],
    featured: false,
    year: "2025",
    type: "Corporate Website",
    accent: "#00838F",
    bgFrom: "#001A1C",
    bgTo: "#002B2E",
    bgFromLight: "#E0F7FA",
    bgToLight: "#B2EBF2",
  },
  {
    slug: "chat-note-ai",
    title: "Chat Note AI",
    description:
      "AI-powered note-taking app with a real-time chat interface. Intelligent summarization, full CRUD for notes, and a clean, minimal UI.",
    tags: ["React", "OpenAI", "Node.js", "MongoDB"],
    featured: false,
    year: "2024",
    type: "AI Tool",
    accent: "#00695C",
    bgFrom: "#001A18",
    bgTo: "#002825",
    bgFromLight: "#E0F2F1",
    bgToLight: "#B2DFDB",
  },
  {
    slug: "alpha-network",
    title: "Alpha Network",
    description:
      "Social networking platform for crypto traders and investors. Real-time market feeds, user profiles, following system, and community posts.",
    tags: ["Next.js", "Socket.io", "MongoDB", "React"],
    featured: false,
    year: "2024",
    type: "Web Platform",
    accent: "#AD1457",
    bgFrom: "#1A001A",
    bgTo: "#2A0025",
    bgFromLight: "#FCE4EC",
    bgToLight: "#F8BBD9",
  },
  {
    slug: "stable-pal",
    title: "Stable Pal",
    description:
      "Stable management SaaS for equestrian businesses. Handles bookings, billing, horse health tracking, and client management.",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    featured: false,
    year: "2024",
    type: "SaaS",
    accent: "#2E7D32",
    bgFrom: "#001A03",
    bgTo: "#002808",
    bgFromLight: "#E8F5E9",
    bgToLight: "#C8E6C9",
  },
  {
    slug: "automation-tool",
    title: "Social Scheduler",
    description:
      "Instagram and TikTok content scheduler. Automated posting queue, media upload, DigitalOcean deployment with PM2, and CORS-hardened API.",
    tags: ["Next.js", "Node.js", "DigitalOcean", "Cron", "MongoDB"],
    featured: false,
    year: "2025",
    type: "Automation Tool",
    accent: "#6A1B9A",
    bgFrom: "#1A001A",
    bgTo: "#28002B",
    bgFromLight: "#F3E5F5",
    bgToLight: "#E1BEE7",
  },
  {
    slug: "degen-forest",
    title: "Degen Forest",
    description:
      "NFT collection minting platform with on-chain metadata, whitelist management, and animated landing page.",
    tags: ["Solidity", "Next.js", "Ethers.js", "IPFS"],
    featured: false,
    year: "2023",
    type: "Web3 / NFT",
    accent: "#1B5E20",
    bgFrom: "#001A0A",
    bgTo: "#002812",
    bgFromLight: "#E8F5E9",
    bgToLight: "#C8E6C9",
  },
  {
    slug: "nightkids-nft",
    title: "NightKids NFT",
    description:
      "NFT minting dApp with animated landing page, reveal mechanics, and smart contract integration.",
    tags: ["Solidity", "React", "Ethers.js", "GSAP"],
    featured: false,
    year: "2023",
    type: "Web3 / NFT",
    accent: "#01579B",
    bgFrom: "#00101A",
    bgTo: "#00182A",
    bgFromLight: "#E3F2FD",
    bgToLight: "#BBDEFB",
  },
  {
    slug: "crypto-on-discounts",
    title: "Crypto on Discounts",
    description:
      "Crypto cashback and discount aggregator for DeFi users. Connect wallet, browse deals, and earn.",
    tags: ["React", "Node.js", "Web3.js", "MongoDB"],
    featured: false,
    year: "2024",
    type: "DeFi Tool",
    accent: "#F57F17",
    bgFrom: "#1A1000",
    bgTo: "#281A00",
    bgFromLight: "#FFFDE7",
    bgToLight: "#FFF9C4",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
```

## lib/data/skills.ts

```typescript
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
```

## lib/utils.ts

```typescript
// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## next-env.d.ts

```typescript
// next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference path="./.next/types/routes.d.ts" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

## next.config.ts

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
};

export default nextConfig;
```

## package.json

```json
{
  "name": "umair-portfolio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slot": "^1.1.2",
    "@radix-ui/react-tabs": "^1.1.3",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "code-snapper": "^1.0.0",
    "framer-motion": "^12.0.0",
    "lenis": "^1.1.14",
    "lucide-react": "^0.479.0",
    "next": "^15.2.3",
    "next-themes": "^0.4.6",
    "nodemailer": "^8.0.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hot-toast": "^2.6.0",
    "tailwind-merge": "^2.6.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.9",
    "@types/node": "^20.17.19",
    "@types/nodemailer": "^7.0.11",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.5",
    "eslint": "^9",
    "eslint-config-next": "^15.2.3",
    "tailwindcss": "^4.0.9",
    "typescript": "^5.7.3"
  }
}
```

## tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```


---

## ℹ️ Files where path comment was NOT injected

> These file types don't support `//` comments (.json, .md, .sql, .env etc):

- `.env`
- `README.md`
- `components.json`
- `package.json`
- `tsconfig.json`
