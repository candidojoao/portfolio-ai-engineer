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

## Pass 1 (polish)

**Fixes**
- Mobile layout: the page wrapper is now `lg:flex` (the mobile header was a flex sibling of `<main>`, pushing content ~160px right). At 375px the text starts at 16px and there is no horizontal overflow.
- Next.js dev indicator hidden (`devIndicators: false`).
- 3dPé problem line now reads: "A real production platform with thousands of users, and one developer to own it end to end."

**Motion and interactivity** (all respect `prefers-reduced-motion` with a static fallback)
- Lenis smooth scroll (off under reduced motion). Anchor links, side nav and the palette still jump correctly via `lib/scroll.ts`.
- Hero: `$ whoami` types itself with a caret, the name scrambles into place (~900ms), then title, tagline, counters and buttons fade up in sequence.
- Hero background: 2D canvas dot grid plus faint digits that bulge and grow near the pointer. Pauses off-screen and when the tab is hidden, DPR capped at 2, static under reduced motion, a slow ambient point on touch.
- Custom cursor (blue dot plus trailing ring that grows over links and buttons), only for `pointer: fine`. The native cursor stays in inputs and the terminal.
- Scroll reveal (fade-up 16px, staggered) on every section. Section titles scramble with a short glitch when they enter view.
- Counters start when in view and ease out.
- Project cards: pointer spotlight, 3D tilt (max 4deg), animated conic-gradient border on hover, and a case-study modal (framer-motion `layoutId`, Esc to close, focus trap, focus restored). The modal chunk is lazy-loaded and preloaded on hover or focus.
- Magnetic effect on "See the work", "CV" and the palette button. 2px blue scroll-progress bar.
- Command palette animates open and close (scale and fade). All actions are kept.
- Film grain now animates in steps (compositor-only transform), plus a soft vignette. Both are static under reduced motion.

**Characters** (original pixel art, inline SVG, no external images)
- Agent trace is now a mini control-room panel with three robot mascots: Grok (antenna and headset), Claude Code (hard hat and wrench), Codex (glasses and magnifier). Each has an idle bob and blink. On Play the active mascot hops and glows while a speech bubble types its line, a blue data packet travels along the line to the next mascot, and all three cheer at the end. A Replay button resets it. Stacks and scales down on mobile. The original task log is kept below for accessibility.
- "J" mascot in the hero corner: eyes follow the cursor, it waves on hover or click, and the bubble cycles short lines. Five clicks puts on a black-and-white striped scarf ("Santos FC, since forever.", no crest).
- Terminal: `gg` / `defuse` prints an ASCII bomb and "Bomb has been defused. Counter-Terrorists win." and the mascot cheers. `rl` prints "What a save!". Both are listed under "fun" in `help`.

**404**: full-screen field of drifting numbers. Typing `refine` wobbles a cluster of digits, bins them into a drawer with a progress bar, then shows "The work is mysterious and important." Existing commands are unchanged.

**Technical**
- New deps: `framer-motion` and `lenis`. Framer is loaded through `LazyMotion` with an async feature bundle and the `m` components.
- First-load JS is about 134 kB for `/` (previously ~107 kB), under the 180 kB budget.
- `tsc --noEmit` is clean and the build passes (checked via `~/pf-tools/build-check.sh`).
- Screenshots checked at 1440x900 and 375x812.
- The system emoji in the mascot's first line ("hi, I'm João 👋") rendered as a box in headless Chromium because that environment has no emoji font. It should show normally in a real browser.

## Pass 2 (layout & story)

- **Hero:** two columns at >=1024px. Left: huge title-card name (`João Paulo` / outlined blue `CANDIDO`, tight tracking), title, tagline, counters, buttons. Right: a CRT-style "terminal 01" card (scanlines, vignette) with the 128px J mascot at a tiny desk next to a pixel monitor, plus a status feed that types and cycles four lines (status, stack, location, currently). The mascot keeps eye-follow, wave, speech bubble and the 5-click Santos scarf; the corner version is gone. On mobile the same panel sits compact under the text.
- **No emoji:** the 👋 is now a tiny pixel hand glyph (`WaveGlyph` in `JMascot.tsx`).
- **Canvas grid:** on `pointer: coarse` it is ~70% dimmer, has no bulge or animation, and is masked out toward the bottom. A dark gradient sits behind the hero text on all devices, and on desktop it dims the area behind the headline.
- **Dividers:** one system. Sections have no borders; each starts with a `01 ———— label` hairline header. Rhythm is `pt-20` desktop / `pt-14` mobile. Footer keeps a single top hairline.
- **Tech marquee** between hero and trace: only the 14 listed technologies, pauses on hover, static and wrapped under reduced motion (`TechMarquee.tsx`).
- **Experience** section (nav, palette, `sections`): vertical line draws with scroll (framer `useScroll`), nodes light blue as they enter view. Content comes only from the supplied facts (`lib/data.ts`).
- **About** is a "personnel file": ID badge (pixel J portrait, employee / department / clearance, CSS barcode) beside the first two paragraphs, then an "Off the keyboard" row of four original pixel icons (striped jersey, crosshair, ball with boost flame, film reel) with tooltips and a single bounce on hover.
- **Contact:** huge "LET'S BUILD SOMETHING." that scrambles on reveal, magnetic "copy email" (copies `EMAIL`, shows a "copied" toast, `EMAIL_PLACEHOLDER` kept), plus GitHub / LinkedIn / CV buttons.
- **Agent trace:** the button switches to "↻ replay" as soon as the last step finishes, while the cheer pose plays for 2s; "running…" can no longer stick (timers key off a single `active` flag). Header shows `steps n/4 · elapsed`.
- **Intro:** <900ms boot cut (blue cursor blinks, `jpc://` types, hard cut). Skippable by key or click, first visit per session only (`sessionStorage`), disabled under reduced motion; gated by a tiny inline script plus a CSS failsafe, hidden without JS.
- Page container widened to `max-w-7xl`. First-load JS 145 kB. Verified with `tsc --noEmit`, `build-check.sh` and Playwright screenshots at 1440x900 and 375x812 (no horizontal overflow at 375px).
