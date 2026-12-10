# Handoff

_Rewrite this file at the end of each session. History goes in `CHANGELOG.md`._

**Last updated:** 2026-12-10

## Current state

- The cream-first redesign, SEO work and engagement features (stuck picker, tilting work tiles, reactive mascot) are pushed and live, as are the project visuals, section icons, experience timeline, testimonial avatars and phone spacing from 2026-12-10.
- All 18 projects have a picture on the home work tiles, `/projects`, `/project/[slug]` and `/case-studies`; the four home services have one too.
  - Captures of public sites (6): BitStake (penthian.com), IAMDivinity, Eye Coin, Decrypted Labs, StablePal, Degen Forest. Files in `public/projects/<slug>.webp`.
  - Illustrations (12): `components/shared/ProjectArt.tsx`.
  - Captures with parts hidden: Degen Forest (user, revenue, download and price panels). IAMDivinity shows its packages section, Eye Coin its token purchase page.
- Last checks: `npx tsc --noEmit` clean; `yarn lint` has one warning (unused `Script` import in `app/layout.tsx`); `yarn build` passes.
- Design mockups: Claude Design artifact "Umair Amir Portfolio: Hero Directions" (homepage + 4 inner pages). The mocks have orange headers; the real site is cream first and the site wins.

## Next

Owner checks the live site and answers the questions below.

## Known bugs

- `/about` has no page header.
- The WhatsApp bubble overlaps the marquee, some buttons and, on phones, some project pictures.
- At short desktop sizes (1440×720) the hero is taller than the screen.

## Waiting on the owner

- Check the picture choices: penthian.com stands for BitStake and for the three-chain RWA case study.
- Pictures that could replace illustrations:
  - TOWINTEL: the job board needs a login. Needs screenshots made with demo data (no customer details).
  - LightNX Defence: is lightnxdefense.com your build? The page says U.S.-based, the portfolio copy says UK-based.
  - RWA on Algorand, RWA on BNB Chain, DevPost AI, Alpha Network, NightKids, Medical CRM: no public URL confirmed.
  - Chat Note AI (chatnote3.vercel.app answers with a server error), Crypto on Discounts (cryptoondiscount.com no longer resolves).
- Whether to add "Live project" links (`url` in `projects.ts`) for the captured sites.
- Final headline. `HEADLINE` in `components/sections/Hero.tsx` is a placeholder.
- Confirm testimonial content. For photos, send each client's own picture, with their permission.
- Confirm the experience entries, especially the freelance start year.
- Review the wording of the RWA "three live platforms", BitStake role and Degen Forest descriptions.
- May the live Algorand app be shown, and should RagPilot or the AI SDR agent be added as projects?
- Facts for an FAQ section: rates, availability, timezone.

## Not started

- **Project content overhaul**: rewrite `projects.ts`, `projectDetails.ts`, `caseStudies.ts` to represent the shipped work accurately. Journal-like and specific, no generic marketing copy, no confidential client details. Only 5 of 18 projects have detail data; the rest show a fallback page.
- Per-project JSON-LD, Lighthouse pass, mobile mockups.
- Run `/impeccable init` to write `PRODUCT.md`.

## Cleanup

- `components/sections/Chains.tsx` and `components/shared/CountUp.tsx` are unused.
- `bgFromLight` / `bgToLight` in `projects.ts` are unused.
- "All 18 projects →" is hardcoded in `components/sections/Projects.tsx`.

## Never verified

- A real contact-form send on the live site, and the mascot's "cheer" after it.
