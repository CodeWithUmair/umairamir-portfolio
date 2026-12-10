# Umair Amir — Portfolio

Personal portfolio site for Umair Amir (full-stack + AI/Web3 developer). Next.js 15 (App Router), Tailwind CSS v4, Framer Motion, Lenis smooth scroll. `main` at `github.com/CodeWithUmair/umairamir-portfolio` (**public repo**) deploys to `www.umairamir.com`.

## Handoff protocol (do this every session)

| File | Holds | How to update |
| --- | --- | --- |
| `CLAUDE.md` (this file) | Things that stay true: stack, structure, rules, gotchas | Edit only when a rule or the structure changes |
| `docs/HANDOFF.md` | Current state, what's next, open items | **Rewrite** at the end of each session |
| `docs/CHANGELOG.md` | What changed, by date, with commit hashes | **Prepend** an entry for each session that changes code |
| `docs/SKILLS.md` | Skills and tools used, their sources, new-laptop setup | Edit when a skill or tool is added or removed |

- Start of session: `docs/HANDOFF.md` is imported below. Check `git log --oneline -10` against the changelog for work done elsewhere.
- Before pushing: update HANDOFF and CHANGELOG in the same push as the code.
- The repo is public. No secrets, client-confidential detail or private notes in any of these files.

@docs/HANDOFF.md

## Stack & commands

- Next.js 15 App Router, React 19, TypeScript, Tailwind v4 (CSS-based theme in `app/globals.css`, no `tailwind.config.js`)
- Fonts: Bricolage Grotesque (heading), IBM Plex Sans (body), IBM Plex Mono, via `next/font/google` in `app/layout.tsx`
- Package manager: **Yarn** (`yarn.lock` is authoritative — do not run `npm install`, it rewrites/corrupts `yarn.lock`)
- `yarn dev` / `yarn build` / `yarn start` / `yarn lint`; type check with `npx tsc --noEmit`
- Env vars (in `.env.local`, never committed): `GMAIL_USER`, `GMAIL_APP_PASSWORD` for the contact form

## Structure

```text
app/
  layout.tsx       Root layout: fonts, Navbar, Footer, SmoothScroll, WhatsAppBubble, Toaster
  page.tsx         Homepage section order (+ Person and WebSite JSON-LD)
  about/ projects/ project/[slug]/ case-studies/ blogs/ blog/what-is-account-abstraction/
  api/contact/     Contact form → nodemailer
  llms.txt/        /llms.txt for AI answer engines
components/
  layout/          Navbar, Footer
  sections/        Home, in order: Hero, Statement, Projects, Services, Process, Experience,
                   Testimonials, Contact. Also StuckPicker (in Hero), About and Skills (/about)
  shared/          Mascot, TiltTile, Marquee, AnimatedSection, PageTransition, SmoothScroll, Logo, ...
  ui/              shadcn-pattern primitives
lib/data/          Content as typed TS arrays: projects, projectDetails, caseStudies, services,
                   process, skills, chains, testimonials
lib/seo.ts         SITE_URL, social URLs, PERSON_SUMMARY, jsonLd()
```

**Content model**: project, case-study and testimonial copy is data, not JSX. Edit `lib/data/*.ts`, not the section components. One coupling to remember: the `STUCK` array in `Hero.tsx` maps chip labels to case-study slugs.

**Project pictures**: always render `components/shared/ProjectVisual.tsx`. A project with `shot` in `projects.ts` shows `public/projects/<slug>.webp` in a browser frame; otherwise it shows its illustration from `ProjectArt.tsx`. A new project needs one of the two. Capture only public pages confirmed to be that project, with no personal data; illustrations carry no invented data and don't imitate screenshots.

## Design system

- **Cream first**: cream page `#fffbf5`, ink text `#231914`, orange `#f25c18` only for mascot, buttons and accents. Ink blocks for footer, CTA/contact and marquee strip. `--color-surface #f6ecdf`, `--color-muted-foreground #6b5d54`. Tokens live in `app/globals.css` `:root`.
- Orange on cream is about 3.2:1, so use it for large text only.
- `.wrap` is the page container (`max-width:1280px; margin-inline:auto; padding-inline:1.5rem`, 3rem at `md:`). Every section wraps its content in it.
- Neo-brutalist cards and buttons: 2px ink border + offset shadow (`.card`, `.btn`, `shadow-brutal*`). `.tag` is an ink-outlined pill; `.seg` / `.seg-opt` are separate pills, checked = ink fill.
- Logo mark (`components/shared/Logo.tsx` → `LogoMark`): two overlapping triangles, viewBox `0 0 20 18`. `public/favicon.svg` mirrors it; keep them in sync.
- `Mascot` is the same two triangles with pupils that follow the pointer (`--px/--py` CSS vars). Props: `mood`, `gaze`, `onDark` (needed on ink backgrounds).

## Gotchas

- **Every responsive grid needs a base `grid-cols-1`** before its `sm:`/`md:`/`lg:` override. Without it Chromium sizes the implicit column to max-content and the page overflows silently on mobile.
- **No inline `padding` shorthand on a `.wrap` element** — it zeroes the side padding. Use `paddingTop` / `paddingBottom` / `paddingBlock`.
- The navbar is sticky and about 84px tall; the hero is `min-h-[calc(100svh-84px)]` so the marquee sits at the bottom of the first screen.
- Large nowrap text with a high `clamp()` floor gets clipped on narrow screens. Let headings wrap.
- `codebase.md` / `generate-codebase.cjs` are **gitignored and must not come back**. `generate-codebase.cjs` used to dump `.env` (including a live Gmail app password) straight into a committed markdown file on a public repo. If you need an LLM-readable repo snapshot, generate it as an ignored local scratch file, never commit one that includes `.env`.

## Motion

- Never put `initial={false}` on an `AnimatePresence` that wraps the app: it disables the first-load animation of every motion component inside it.
- Above-the-fold text uses the CSS `.blur-in` class (starts at first paint); `AnimatedSection` handles scroll reveals; `MotionConfig reducedMotion="user"` lives in `SmoothScroll.tsx`.
- To verify load motion, sample computed styles per frame inside the page; timed screenshots are unreliable.
- Motion references the owner likes: the launchfolio, junoreyes and fuzz `.framer.website` templates (favourite: fuzz, cursor-following character). Rebuild techniques in our own design; never copy their assets, copy or layout.

## SEO

- **Canonical host is `https://www.umairamir.com`** (the bare domain 307-redirects to www in the host's domain settings). `SITE_URL` in `lib/seo.ts` must match it. Search Console property: `sc-domain:umairamir.com` (verified via DNS, so `NEXT_PUBLIC_GSC_VERIFICATION` is optional and unused).
- `app/sitemap.ts` / `app/robots.ts` are generated by Next (no static files in `public/`). The sitemap lists static routes + every `projects.ts` slug, with no fake `lastModified`. A new blog post needs a sitemap entry.
- `app/layout.tsx` sets the title template (`%s — Umair Amir`), so page titles are bare. `alternates.canonical: "./"` gives each route a self-referencing canonical. Don't set `openGraph.url` at the root.
- JSON-LD: Person + WebSite on the homepage, BlogPosting on the blog post. `PERSON_SUMMARY` feeds both the Person JSON-LD and `/llms.txt`. `robots.ts` allows all crawlers, AI bots included.
- `/blog` → `/blogs` is a permanent redirect in `next.config.ts`.
- The name and role identity lives in the hero intro paragraph, page title and JSON-LD; keep it there if the headline changes.

## Verifying UI changes

`yarn build && yarn start -p 3100`, then a one-off Playwright script run from the project root (so Node resolves `playwright`), checking 320/360/390/768/1280 widths for horizontal overflow and tap targets under 40px. Don't submit the live contact form in a test; it sends a real email.
