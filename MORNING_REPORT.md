# Morning report

## What the site has now
A single-page, dark "Severance / Fight Club terminal" portfolio: a hero with your name, counters and a CRT panel where a pixel J sits at a tiny desk; a tech marquee; the Puffle Hub agent trace with three robot mascots you can poke and replay; four case studies with a detail modal; an experience timeline; a "personnel file" About; and a Contact section where a small J peeks in from the corner. Ctrl+K (or `/`) opens a command palette with a hidden terminal (`help`, `whoami`, `santos`, `gg`, `rl`, `refine`...). It respects reduced-motion, is keyboard friendly (skip link, focus traps, Esc), and scores 98 / 100 / 100 / 100 on Lighthouse mobile (99 / 100 / 100 / 100 desktop).

## Run it
```bash
npm install
npm run dev     # http://localhost:3000
```

## 3 TODOs
1. **Email:** replace `EMAIL_PLACEHOLDER` in `lib/data.ts`.
2. **CV:** put your PDF at `public/cv.pdf` (the CV buttons 404 until then).
3. **Domain:** set `SITE_URL` in `lib/data.ts` after deploying (OG image, sitemap, robots use it).

## Deploy on Vercel (not done for you)
Push the repo to GitHub, then on vercel.com: Add New → Project → import it → keep the Next.js preset → Deploy. After you know the final URL, update `SITE_URL`, commit and push.
