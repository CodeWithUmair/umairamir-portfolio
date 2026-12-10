# Handoff

_Rewrite this file at the end of each session. History goes in `CHANGELOG.md`._

**Last updated:** 2026-12-10

## Current state

- The cream-first redesign, SEO work and engagement features (stuck picker, tilting work tiles, reactive mascot) are pushed and live. Last code commit: `69ecc2f`, followed by a one-line fix that links the logo favicon.
- Last checks: `npx tsc --noEmit` clean; `yarn lint` has one warning (unused `Script` import in `app/layout.tsx`); no horizontal overflow on `/`, `/projects`, `/about` at 320/390/768/1280.
- Design mockups: Claude Design artifact "Umair Amir Portfolio: Hero Directions" (homepage + 4 inner pages). The mocks have orange headers; the real site is cream first and the site wins.

## Next

The owner has one big task for the next session, not yet described. Ask what it is.

## Known bugs

- `app/projects/ProjectsClient.tsx`: tile titles longer than 16 characters are cut to the first word, so two tiles read "RWA" and others read "Practice" or "Crypto".
- `/about` has no page header and a large top gap.
- The WhatsApp bubble overlaps the marquee and some buttons.
- At short desktop sizes (1440×720) the hero is taller than the screen.

## Waiting on the owner

- Final headline. `HEADLINE` in `components/sections/Hero.tsx` is a placeholder.
- Confirm testimonial content.
- Facts for an FAQ section: rates, availability, timezone.
- Screenshots for `/case-studies` (placeholders still show).
- Paths to the other project repos and the "resume builder" repo, needed for the content overhaul below.

## Not started

- **Project content overhaul**: rewrite `projects.ts`, `projectDetails.ts`, `caseStudies.ts` to represent the shipped work accurately. Journal-like and specific, no generic marketing copy, no confidential client details. Only 5 of 18 projects have detail data; the rest show a fallback page.
- Per-project JSON-LD, Lighthouse pass, mobile mockups.
- Run `/impeccable init` to write `PRODUCT.md`.

## Cleanup

- `components/sections/Chains.tsx` and `components/shared/CountUp.tsx` are unused.
- "All 18 projects →" is hardcoded in `components/sections/Projects.tsx`.

## Never verified

- A real contact-form send on the live site, and the mascot's "cheer" after it.
