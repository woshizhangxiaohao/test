# X-Agent · Curator Season 01 — Landing

A code/IDE-styled, light-themed landing page for **X-Agent** (OKX × X-Agent · Curator Season 01).
Slogan: **Speak to Build. Share to Connect.**

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript 5**
- **Tailwind CSS v4** (inline `@theme` tokens, no `tailwind.config`)
- **Geist + Geist Mono** (`next/font/google`)
- Single-page, fully client-interactive curator state — no backend yet.

## Run locally

```bash
cd web
npm install   # (already installed if you cloned with node_modules)
npm run dev   # → http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

## Project layout

```
web/
├── app/
│   ├── globals.css        # design tokens (light + brand mint), code-block chrome
│   ├── layout.tsx         # html shell, fonts, metadata, light color-scheme
│   └── page.tsx           # client page · owns curator state, assembles sections
├── components/
│   ├── Nav.tsx            # IDE-tab-bar nav
│   ├── Hero.tsx           # slogan + code-block manifesto.ts window
│   ├── OkxStrip.tsx       # season banner as a shell command
│   ├── Stats.tsx          # 4 const-style stat cells
│   ├── CuratorPath.tsx    # 3 moves wrapped in code-window chrome
│   ├── HowPointsAccrue.tsx# points spec table
│   ├── TodaysCurators.tsx # leaderboard.json table
│   ├── Manifesto.tsx      # why-curators.md + numbered rules
│   ├── WhatsNew.tsx       # CHANGELOG-style updates
│   ├── Footer.tsx         # terminal-prompt footer
│   └── ui/
│       ├── Window.tsx     # reusable code-editor chrome (dots + filename + body)
│       ├── Button.tsx     # mono-uppercase CTA with optional shell `$` prompt
│       └── Toggle.tsx     # accessible switch
└── lib/
    ├── constants.ts       # DAILY_REWARDS, SEAT_POINTS, BACK_POINTS, SEASON, SLOGAN
    ├── leaderboard.ts     # mock leaderboard rows
    ├── rules.ts           # RULES + NEWS arrays
    └── use-curator.ts     # useReducer hook · single source of truth
```

## State model

`lib/use-curator.ts` exposes `{ state, dispatch, derived }`:

```ts
state = {
  walletInit: boolean
  deposited: boolean
  checkins: boolean[7]
  backed: boolean
  autoPulse: boolean
}

derived = {
  seatDone, streakCount, streakComplete,
  dailyEarned, earned, completedMoves, pct, remaining
}
```

Five actions: `toggle-init | toggle-deposit | toggle-back | pulse-next | toggle-auto`.
`pulse-next` advances the streak by one day (flips the next `false` checkin to `true`)
and is the user-facing button on Move 03; `toggle-auto` flips all 7 days at once for the
"agent on duty" preview.

For the production hand-off, replace the local reducer with on-chain reads (the wallet
address keys all five flags) and POST endpoints for the side effects. Component contracts
do not need to change.

## Brand tokens (in `app/globals.css`)

```css
--bg: #fafaf9;           /* page · warm off-white */
--bg-1: #ffffff;         /* surfaces · code windows */
--bg-2: #f5f5f4;         /* elevated · window bars / fills */
--line: #e7e5e4;         /* hairline */
--text: #18181b;         /* primary near-black */
--text-2: #52525b;       /* secondary */

--brand:   #08f0a5;      /* X-Agent mint — for fills, borders, dots, CTAs */
--brand-2: #04a371;      /* darker mint — for TEXT (contrast on white) */

/* Syntax accents — light editor palette */
--syn-keyword: #c2410c;  /* warm orange-red */
--syn-func:    #1d4ed8;  /* deep blue */
--syn-string:  #04a371;  /* brand-aligned green */
--syn-const:   #b45309;  /* amber */
--syn-prop:    #6d28d9;  /* purple */
--syn-comment: #a8a29e;  /* warm gray */
```

Type tokens via Tailwind v4: `text-text`, `text-text-2`, `bg-bg-1`,
`border-line`, etc. (mapped from CSS vars in `globals.css`).

> **Convention** — `bg-brand` / `border-brand` use the bright mint #08f0a5
> (CTAs, dots, progress bars). `text-brand-2` uses the darker mint #04a371
> for any text accent (eyebrows, big numbers, inline highlights) so it stays
> legible on white.

## Logo assets

Bundled in `public/`:
- `xagent-mark.svg` — square X mark (avatar)
- `xagent-wordmark.svg` — horizontal lockup (kept for future use)

Original brand kit lives at `../X-Agent logo/` (svg + png).

## Reference HTML prototypes (kept for parity)

Sibling files at the workspace root:
- `../okx-agentic-wallet-campaign.html` — original quest-flavored prototype
- `../xagent-curator-season.html` — light editorial (Shift-style) variant
- `../agent-arena.html` — full AgentArena product prototype
