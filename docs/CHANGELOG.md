# Changelog

Newest first. One entry per session that changes the repo; `git log` has the line-level detail.

## 2026-12-10

- Linked the logo favicon (`/favicon.svg`) in the layout metadata; browser tabs had no icon.
- Split project notes into `CLAUDE.md` (stable rules), `docs/HANDOFF.md`, this file and `docs/SKILLS.md`.
- Rewrote the out-of-date `README.md`; added `.claude/` to `.gitignore`.

## 2026-12-09

`69ecc2f` Engagement features

- Hero "stuck? Pick one" chips that link to the matching case study (`StuckPicker.tsx`).
- Work tiles tilt and spotlight under the mouse (`TiltTile.tsx`).
- Mascot on the contact form watches the focused field and cheers after a send.

`571bfba` Redesign

- Cream-first palette and mascot hero with the marquee inside the first screen.
- Homepage order: Hero, Statement, Projects, Services, Process, Experience, Testimonials, Contact. Stats and Chains removed; Skills only on `/about`.
- Restyled `/projects`, `/project/[slug]`, `/case-studies`.
- Fixed first-load animations never running (`PageTransition`), lost side padding on `.wrap`, and mobile overflow on 7 grids.
- Added `/llms.txt`, richer Person JSON-LD, larger footer tap targets.

## 2026-10-06

`5a7c75b` SEO: canonicals, JSON-LD, www canonical host, permanent `/blog` redirect.

## 2026-09-22

`20f5ec6` Removed a committed secret, fixed mobile overflow bugs and the favicon, added the project knowledge base and Playwright.

## 2026-08-23

`c0df3f0` WhatsApp contact, page transitions, corrected and expanded project copy.

## 2026-08-21

`d9167e4` Redesigned the site in a neo-brutalist warm-orange system.
