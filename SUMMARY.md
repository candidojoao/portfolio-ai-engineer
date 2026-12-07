# Portfolio v1: summary

## What was built
Single-page Next.js 15 (App Router) + TypeScript + Tailwind portfolio, plus a terminal-style 404. The old placeholder
content was removed and everything was rebuilt from the supplied facts only (all copy in English).

- **Look:** near-black background, electric blue (#3b82ff) as the only accent, JetBrains Mono headings, static film
  grain overlay, hard cuts between sections (no smooth transitions), sticky side nav on desktop, top bar on mobile.
- **Hero** with animated counters (3,000+ users · 4 client projects · 5k+ LinkedIn views). Skips animation under
  `prefers-reduced-motion`.
- **Puffle Hub agent trace:** play/replay button, steps Grok → Claude Code → Codex → done, each lit blue while running.
- **Case-study cards** (problem / built / stack / result), hover-lit with a pointer-following spotlight.
- **Command palette:** Ctrl+K and `/`, plus a button on mobile. Jump to sections and projects, copy email, open
  GitHub/LinkedIn, download CV, open the terminal.
- **Mini terminal** (inside the palette and on the 404): `help whoami ls cd cat cv contact clear refine exit`,
  Tab autocomplete, arrow-key history.
- **Footer** with links and "Built with Claude Code".

## TODO
- Replace `EMAIL_PLACEHOLDER` in `lib/data.ts` with the real email (the only intentional placeholder).
- Add the CV at `public/cv.pdf` (it doesn't exist yet, so the CV links 404 until then).
- Set `metadata` URL / OG image once the domain is known.
- Run Lighthouse on the deployed build (not measured here). The bundle is small (~107 kB first load) and uses no images.
- Check the LinkedIn URL (it contains an accent) opens correctly.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (not done)
Nothing was pushed or deployed. The site is fully static: import the repo into Vercel (or any static/Node host),
framework preset "Next.js", no environment variables needed. Work is on branch `portfolio-v1`.
