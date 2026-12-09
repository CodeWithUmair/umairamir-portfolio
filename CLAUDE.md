# Umair Amir — Portfolio

Personal portfolio site for Umair Amir (full-stack + AI/Web3 developer). Built with Next.js 15 (App Router), Tailwind CSS v4, Framer Motion, and Lenis smooth scroll. Deployed from `main` at `github.com/CodeWithUmair/umairamir-portfolio` (public repo) to `umairamir.com`.

This file is the standing knowledge base for the repo — read it at the start of any session here instead of asking the user to re-explain context. Keep it updated as things change; it replaces the old `codebase.md` (deleted — see "Past incidents" below).

## Stack & commands

- Next.js 15 App Router, React 19, TypeScript, Tailwind v4 (CSS-based theme in `app/globals.css`, no `tailwind.config.js`)
- Fonts: Bricolage Grotesque (heading), IBM Plex Sans (body), IBM Plex Mono — via `next/font/google` in `app/layout.tsx`
- Package manager: **Yarn** (`yarn.lock` is authoritative — do not run `npm install`, it rewrites/corrupts `yarn.lock`)
- `yarn dev` / `yarn build` / `yarn start` / `yarn lint`
- Playwright is a dev dependency, added for headless-browser UI verification (screenshotting, overflow checks). No `chromium-cli` in this environment — use `npx playwright ...` or a one-off script run via `node` from the project root (Node resolves `playwright` from `node_modules` there).

## Structure

```
app/
  layout.tsx            Root layout: fonts, Navbar, Footer, SmoothScroll, WhatsAppBubble, Toaster
  page.tsx               Homepage — composes all sections in components/sections
  about/, projects/, project/[slug]/, case-studies/, blogs/, blog/[slug]/
  api/                    Route handlers (contact form → nodemailer, GMAIL_* env vars)
components/
  layout/                 Navbar, Footer
  sections/               Hero, Stats, Services, Chains, Projects, Process, Experience, Skills, Testimonials, Contact
  shared/                 AnimatedSection (Framer Motion scroll-in wrapper), Marquee, Logo, WhatsAppBubble, PageTransition, etc.
  ui/                     shadcn-pattern primitives (badge, button, card, segmented-control, ...)
lib/data/                 Content lives here as typed TS arrays: projects.ts, projectDetails.ts, caseStudies.ts, services.ts, skills.ts, chains.ts, process.ts, testimonials.ts
```

**Content model**: project/case-study/testimonial copy is data, not hardcoded JSX — edit `lib/data/*.ts` to change what's shown, not the section components.

## Design system

- Neo-brutalist warm-orange theme. Core tokens in `app/globals.css` `:root`: `--color-background:#fffbf5`, `--color-foreground:#231914`, `--color-accent:#f25c18` (+ `-200`/`-900` shades).
- `.wrap` is the page container utility: `max-width:1280px; margin-inline:auto; padding-inline:1.5rem` (3rem at `md:`). Every section should wrap its content in a `.wrap` div for consistent alignment — this is the site-wide container, not Tailwind's default.
- Logo mark (`components/shared/Logo.tsx` → `LogoMark`): two overlapping triangles, `--color-accent` over `--color-foreground`, viewBox `0 0 20 18`. `public/favicon.svg` mirrors this mark on a `--color-background` rounded-square tile — keep them in sync if the logo changes.
- Cards/buttons use a hard 2px ink border + offset "brutal" shadow (`shadow-brutal*` utilities, `.card`, `.btn`) — see `globals.css` for the full utility layer.

## Conventions / known gotchas

- **Every responsive grid must declare a base `grid-cols-1`** before its `sm:`/`md:`/`lg:` override, e.g. `grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr]`. Omitting the base class leaves `grid-template-columns` unset below that breakpoint, and Chromium sizes the implicit single column to its content's **max-content** width instead of the container's available width — causing silent horizontal overflow on mobile that doesn't show up in a quick visual check (content still *looks* fine, it just extends past the container). This bit every grid in the codebase once (see session log below) — don't reintroduce it.
- Headings that include animated/rotating inline text (like `Hero.tsx`'s rotating word) must not combine `whitespace-nowrap` with a large fixed-floor `clamp()` font size — the nowrap text can't shrink to fit narrow viewports and gets clipped by an ancestor's `overflow-hidden` instead of wrapping. Let it wrap, or scale the clamp floor down aggressively for small viewports.
- `codebase.md` / `generate-codebase.cjs` are **gitignored and must not come back**. `generate-codebase.cjs` used to dump `.env` (including a live Gmail app password) straight into a committed markdown file on a public repo. If you need an LLM-readable repo snapshot, generate it as an ignored local scratch file, never commit one that includes `.env`.

## SEO

- **Canonical host is `https://www.umairamir.com`** (the bare domain 307-redirects to www in the host's domain settings). `SITE_URL` in `lib/seo.ts` must match it — the sitemap/canonicals previously pointed at the bare domain, which showed up in Search Console as "Page with redirect". Search Console property is the domain property `sc-domain:umairamir.com` (already verified).
- `lib/seo.ts` holds `SITE_URL`, social profile URLs and the `jsonLd()` helper. `app/sitemap.ts` / `app/robots.ts` are generated by Next (no static files in `public/`); the sitemap lists static routes + every `projects.ts` slug, with no fake `lastModified`.
- Root `app/layout.tsx` sets the title template (`%s — Umair Amir`), so page titles must be the bare title (don't append "— Umair Amir"), and `alternates.canonical: "./"` gives every route a self-referencing canonical. Don't set `openGraph.url` at the root — it would be inherited by every page.
- JSON-LD: Person + WebSite on the homepage, BlogPosting on the blog post. A new blog post needs an entry in `app/sitemap.ts`.
- `app/llms.txt/route.ts` serves `/llms.txt` for AI answer engines, generated from `lib/data/*` plus `PERSON_SUMMARY` in `lib/seo.ts` (the same summary feeds the homepage Person JSON-LD, so they can't disagree). `robots.ts` already allows all crawlers, AI bots included.
- `/blog` → `/blogs` is a permanent redirect in `next.config.ts`.
- `NEXT_PUBLIC_GSC_VERIFICATION` is optional and unused — the domain property is already verified via DNS.

## Ongoing work

- **Project showcase overhaul (in progress, not started as of this writing)**: the user wants the `lib/data/projects.ts` / `projectDetails.ts` / `caseStudies.ts` content rewritten to more accurately and compellingly represent the real projects he's shipped, pulling context from his other project repos (paths TBD — ask the user, or check for an updated pointer here once provided) and from a separate "resume builder" repo he maintains that already aggregates his project knowledge for AI-agent use (repo location TBD — ask the user if not yet noted here). Tone: journal-like, specific, not generic marketing copy, no confidential client details.
- Responsive/container audit (hero + all homepage sections + `/about`) was done and fixed — see session log.
- **Redesign + SEO/AEO push (started 2026-12-09)**: goals are mobile polish, top SEO, AI-answer-engine (AEO) visibility, peak performance. Three hero directions (A answer-first, B terminal, C problem ledger) are mocked up in the Claude Design artifact "Umair Amir Portfolio: Hero Directions"; **waiting on the user to pick one** before touching `Hero.tsx`. Whichever wins must keep an identity H1 ("Umair Amir, full-stack & AI engineer…") instead of the current rotating-word H1, which carries no keywords. Remaining: FAQ section with real answers (needs the user's facts: rates, availability, timezone), per-project JSON-LD, small reusable react-bits pieces only where they earn their weight.
- **Rebrand (2026-12-09)**: user chose palette "3 · Cream first" (cream page, ink text, orange only for mascot/buttons/accents; ink footer, ink CTA band, ink marquee strip) and the direction-G hero. Hero is now `Hero.tsx` (server component) + `components/shared/Mascot.tsx` (logo's two triangles, pupils follow the pointer via `--px/--py` CSS vars, blink in CSS) + ink `Marquee tone="ink"`. Headline is the `HEADLINE` constant in `Hero.tsx` (placeholder: "Hand me the hard part of your product.", the user has not picked from the 34 options yet; the name/role identity lives in the intro paragraph, page title and JSON-LD). `.tag` is now an ink-outlined pill; `--color-surface` #f6ecdf, `--color-muted-foreground` #6b5d54. Canvas mockups (inner pages, 34 headlines, 6 palettes) live in the Claude Design artifact "Umair Amir Portfolio: Hero Directions". Still to do: inner-page mobile mocks, FAQ, per-project JSON-LD, Lighthouse, testimonials authenticity check.
- **Tooling**: Impeccable is installed project-level in `.claude/` (skills, agents, hook in `settings.local.json`; do not commit `settings.local.json`). Reload the session, then run `/impeccable init` to write `PRODUCT.md`. `npx impeccable detect app components` runs the slop detector with no agent. react-bits comes via `npx shadcn@latest add @react-bits/<Name>-TS-TW` (add the `@react-bits` registry to `components.json` first). oil-motion was judged a poor fit: it needs AI video generation and heavy scroll-scrubbed assets, which fights the performance goal; revisit only for one signature hero asset.
- **Motion rules**: never put `initial={false}` on an `AnimatePresence` that wraps the app. It disables the first-load `initial` animation of every motion component inside it, so hero and section reveals silently never ran (this was the case until 2026-12-09 in `PageTransition.tsx`). Above-the-fold text animates with the CSS `.blur-in` class (starts at first paint, no hydration wait); `AnimatedSection` handles scroll reveals; `MotionConfig reducedMotion="user"` lives in `SmoothScroll.tsx`. To verify load motion, sample computed styles per frame inside the page; timed screenshots are unreliable. Motion references the user likes: launchfolio / junoreyes / fuzz `.framer.website` (favourite: fuzz, whose hero is a cursor-following character; the oil-motion repo is the AI-video route to that, hero option G in the mockups is the code-only route). Rebuild the techniques in our own design; do not copy their templates' assets, copy or layout.
- Run `yarn install` first on a fresh checkout (`node_modules` is not committed). For UI checks, `yarn build && yarn start -p 3100`, then a Playwright script across 320/360/390/768 widths (overflow + tap targets under 40px).

## Session log

Keep this short — a dated one-liner per notable session, not a full changelog (git history has that). Prune entries once they're no longer useful context.

- **2026-09-22**: Removed a leaked Gmail app password (`codebase.md` had `.env` committed in plaintext on the public repo — user was told to rotate the password; history left as-is per user's choice, only fixed going forward). Fixed real mobile overflow bugs: Hero heading's nowrap rotating word, and a systemic missing-`grid-cols-1` bug across ~10 section grids (root-caused via Playwright: Chromium sizes an unset implicit grid column to max-content, not container width). Replaced `public/favicon.svg` with the actual orange-triangle logo mark. Added Playwright (via `yarn`, not `npm`) for future UI verification. Created this file to replace `codebase.md` as the project's knowledge base.
- **2026-12-09**: Installed Impeccable, fixed hero inline `padding` shorthand that zeroed `.wrap` side padding on mobile, raised footer link tap targets (16 → 3 sub-40px targets per page), added `/llms.txt` and enriched Person JSON-LD, published hero mockups. Nothing committed yet.
- **2026-12-09 (motion)**: Fixed `PageTransition` suppressing all first-load animations; hero headline now CSS blur-in, tiles spring-settle, shared `AnimatedSection` blur-resolves, navbar hides on scroll down, Framer honours reduced motion. Mockup option G (watcher mascot) added to the canvas. Still uncommitted.
- **2026-12-09 (rebrand)**: Applied cream-first palette + G hero to the real site; fixed `/projects` and `/case-studies` headers/cards losing `.wrap` side padding (inline `padding` shorthand, same bug as the old hero) and added the missing base `grid-cols-1` on 7 grids there and in `/project/[slug]`. No horizontal overflow at 320/390/768/1280 on 6 routes. Still uncommitted.
- **2026-12-09 (full redesign build)**: Homepage now follows the FullG canvas board: `Hero` > `Statement` > `Projects` (work tiles from `caseStudies`) > `Services` (ink band) > `Process` > `Experience` (surface band) > `Testimonials` > `Contact` (ink, form kept) > Footer. `Stats`, `Chains` and the home `Skills` section were dropped from `app/page.tsx` (`Chains.tsx` is now unused; `Skills` still renders on `/about`; `CountUp` is unused). Inner pages restyled: `/projects` cards have a colour tile, `/project/[slug]` rewritten (ink facts card, ink challenges block, next-project bar), `/case-studies` hard-part block is ink, small `Mascot` in page headers. Cream-first palette kept (the canvas mocks are orange-header versions). Artifact now holds only FullG + the 4 inner-page boards. Uncommitted.
