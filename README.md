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
