# Skills, tools and new-laptop setup

Sources checked on 2026-12-10.

## New laptop, in order

1. Install Node 22, Yarn 1.x, Git and Claude Code, then sign in to the same Claude account.
2. `git clone https://github.com/CodeWithUmair/umairamir-portfolio.git` and `yarn install` (never `npm install`).
3. Create `.env.local` with `GMAIL_USER` and `GMAIL_APP_PASSWORD`. Copy the values privately or from the host's environment settings; never commit them.
4. `npx playwright install chromium` for UI checks.
5. Copy `~/.claude/CLAUDE.md` from the old laptop (personal global rules; not in this repo).
6. Install the skills below, then restart Claude Code.

## Skills

### impeccable (frontend design, critique, motion)

- Source: https://github.com/pbakaus/impeccable (version used: 4.13.2)
- Scope: this project. Run from the repo root:

  ```
  npx impeccable install
  ```

- It writes skills, agents and a hook into `.claude/`, which is gitignored, so every machine installs its own.
- `npx impeccable detect app components` runs its detector without an agent.

### humanizer (strips AI-sounding writing)

- Source: https://github.com/blader/humanizer (MIT). The copy on the old laptop matched `main`.
- Scope: user. In Claude Code:

  ```
  /plugin marketplace add blader/humanizer
  /plugin install humanizer@humanizer
  ```

### ponytail (smallest-working-code mode, over-engineering reviews)

- Source: https://github.com/DietrichGebert/ponytail
- Scope: user. In Claude Code:

  ```
  /plugin marketplace add DietrichGebert/ponytail
  /plugin install ponytail@ponytail
  ```

- The old laptop uses four command files, `~/.claude/commands/ponytail-{audit,debt,help,review}.md`, which differ from the current upstream ones. Copy them across to keep the same behaviour.

### Global rules

`~/.claude/CLAUDE.md` holds the Ponytail rules plus "Karpathy additions", which appear to be adapted from https://github.com/forrestchang/andrej-karpathy-skills.

### Account skills

Document, PDF, spreadsheet and similar skills come with the Claude account. Nothing to install.

## Tools

| Tool | Status here | Notes |
| --- | --- | --- |
| [Playwright](https://playwright.dev) | Used | Dev dependency, for screenshots and overflow checks |
| Claude Design | Used | Mockups; tied to the Claude account |
| [react-bits](https://github.com/DavidHDev/react-bits) | Not used | To use: add the `@react-bits` registry to `components.json`, then `npx shadcn@latest add @react-bits/<Name>-TS-TW` |
| [oil-motion](https://github.com/oil-oil/oil-motion) | Not used | Needs AI video generation and heavy assets, which works against performance |
