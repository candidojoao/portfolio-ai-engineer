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
- A production-platform problem line now reads: "A real production platform with thousands of users, and one developer to own it end to end."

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

## Pass 3 (delight & QA)

**Characters**
- Agent mascots (Grok, Claude Code, Codex): hover or tap while idle makes one hop and its role line appears in the trace bubble ("I split the work." / "I build it." / "I review it."). They are real buttons with aria-labels. Eyes blink on a 2-frame cycle with a different rhythm per robot. Replay always ends in "↻ replay", all three cheer for ~2s, counter reads 4/4 (verified in Playwright at 1440, 375 and 390: replay appears about 8.8s after play).
- J mascot: periodic blink kept; the little monitor now "types" code lines in a loop (only while in view); after 8s without input it says "still there? try Ctrl+K" ("tap Ctrl K" on touch). Auto-cycling lines stop after three so the idle line is not drowned out.
- Contact peek: a 48px J slides up from the bottom-right when Contact is on screen, waves, shows "let's talk", and a click scrolls to and focuses "copy email". It slides away when you leave the section, or whenever a button/link is underneath it (so it never covers buttons at 375px).
- Terminal: `whoami` also waves the hero mascot (if visible); `help` lists gg / defuse / rl / santos / refine under "fun"; `santos` prints "Santos FC. Peixe, since forever." and puts the scarf on.
- Reduced motion: static poses, no hops, no wave animation, no monitor typing, peek appears with a fade. Verified with `reducedMotion: 'reduce'`: no infinite animations, no rAF loop, no intro, no marquee.

**Mobile**: the "terminal 01" panel is compact under 640px (smaller scene, feed shows the last 3 lines, no tall empty area). Tech marquee has edge fade masks. Checked 375 and 390: no horizontal overflow; tap targets are now >= 40px (hero buttons, play, palette button, repo link, footer links; project cards are fully clickable).

**A11y / SEO / perf**
- Skip-to-content link, focus trap + focus restore in the palette (modal already trapped), Esc closes both, `aria-label`s on spans/divs removed in favour of sr-only text, palette button label now includes its visible text. Native caret and `caret-color` kept in inputs.
- Title/description, canonical, Open Graph + Twitter card, generated OG image and pixel-J favicon, `robots.ts`, `sitemap.ts`. `SITE_URL` is `https://example.com` with a TODO in `lib/data.ts`.
- Command palette (and with it the terminal) and the contact peek are lazy-loaded. Hero name no longer waits for JS to be visible (LCP 3.5s to 0.9s on mobile).
- First-load JS for `/`: 146 kB. No dead files or unused dependencies found.

**Lighthouse** (production build on :3100, headless Chromium, default throttling for mobile)

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 98 | 100 | 100 | 100 |
| Desktop | 99 | 100 | 100 | 100 |

All targets reached. First run before the fixes was mobile 86 / 96 / 100 / 100. Run against localhost, so real-network numbers will differ a little.

## Pass 4 (character likeness)
- **One shared sprite** in `lib/jSprite.ts` (palette, 24x30 large sprite, 16x18 small sprite, eye baking). Used by the hero desk scene and cursor-following mascot (`JMascot`), the personnel badge portrait, the contact peek (small sprite), the favicon (small sprite) and the OG image (large sprite, via `lib/pixelJ.tsx`).
- **Look:** short dark-brown quiff swept to one side with darker, shorter sides, fair skin, brown eyes and straight brows, a thick two-row brown mustache over a small closed mouth, charcoal suit with lapels, white collar and a royal-blue tie. No headphones or hoodie.
- **Behaviours kept:** eyes follow the cursor (brown pupils within the whites), blink, wave (suit sleeve + cuff + hand), cheer (`gg`/`defuse`), speech bubbles, idle hint, 5-click Santos scarf (now striped, worn over the suit and tie, no crest), reduced-motion static pose. New: the mouth does a 1px "talk" while a bubble is up (skipped under reduced motion).
- **Fixes:** footer has `pb-24` on mobile and the contact peek also slides away when footer text is under it, so it no longer covers text. Agent-trace replay checked with Playwright: click play, "running…" at 1.5s, "↻ replay" at about 13.5s (not stuck).
- Build: first-load JS 147 kB. Screenshots in `~/pf-tools/p4/`.


## Pass 5 (approved portrait)

Replaced the code-drawn mini João with the pixel-art portrait the owner approved.
- Sprites live in `public/characters/` (idle, blink, Santos scarf, scarf+blink), drawn at 128×123 from the approved 1024×1024 bust with the black background removed and nearest-neighbor / box sampling.
- Used in the hero TERMINAL 01 scene, the About badge, and the contact-corner peek. Favicon and Open Graph image now use the same portrait (static `app/icon.png` and `app/opengraph-image.png`).
- Kept blinking, a subtle head-tilt toward the cursor (instead of moving pupils on this denser sprite), waving, the idle hint, the 5-click / `santos` scarf, and `prefers-reduced-motion` fallbacks.


## Pass 6 (real photograph)

The owner asked to use his real photo, not pixel art of himself, and to drop the Santos scarf.

- Removed every pixel-art João: `JoaoPortrait`, `JMascot`, `ContactPeek`, the 5-click / `santos` scarf easter egg, `public/characters/joao-*`, and the unused `lib/jSprite.ts` / `lib/pixelJ.tsx` / `components/jsprite.tsx`. The Puffle Hub agent-trace robots (Grok, Claude Code, Codex) and the rest of the site's interactivity are unchanged.
- A real photograph now sits in the hero TERMINAL 01 panel and in the About personnel-file badge, framed in the black/blue Lumon look with a very light scanline. The face stays natural; a blue duotone appears only on hover (skipped under `prefers-reduced-motion`). Served through `next/image` from `public/images/joao.jpg`.
- Open Graph image: composed card with the photo, his name and title, on black/blue (`app/opengraph-image.jpg`). Favicon: a simple blue "J", not a face (`app/icon.png`).


## Pass 7 (voice, facts, Puffle Hub office)

Copy, project cards, about and experience were revised from the owner's own context (no invented facts). Studeo MCP is named and described as a read-and-download-only MVP. Íris is framed as a demand-management agent. A clearly labelled in-progress project covers post-live chat analysis. Agent roles in the hub are now Claude Code (orchestrator), Grok (code review) and Codex (specialized agent).

The Puffle Hub replay visual is an original pixel-art office: a penguin walks up to three round agent creatures, types commands like `@claude faz o plano`, and the addressed creature hops with a short reply. Click a creature to trigger its command. The art is original, in the site's blue/black palette, with a static frame under `prefers-reduced-motion`. No Club Penguin or Disney assets or names.

The Studeo MCP section has an original pixel-art study desk: a tired yellow smiley at an old CRT, coffee steam rising, asking Claude about deadlines and materials in Portuguese. Claude answers with short read-only replies (listing a deadline, downloading a PDF) and states it does not do the coursework. The loop cycles three exchanges, blinks, and respects `prefers-reduced-motion`.

## Pass 8 (hub office sprites)

The office animation was redrawn with larger, original pixel sprites so the pixels read clearly (`shape-rendering: crispEdges`, `image-rendering: pixelated`). The three agent creatures follow the approved round fluffy design, recolored per agent (cyan, royal blue, and a dark grey body with blue tufts). The penguin is an original drawing in the same chunky front-facing style, wearing a blue / white / navy knit beanie with a pom-pom. Idle motion adds blinking, a gentle bob, wiggling tufts and a waddling walk. `prefers-reduced-motion` still freezes the scene. The Studeo desk animation is unchanged.

## Pass 9 (about tastes, Studeo desk)

About / Off the keyboard no longer lists cult films. Severance stays. Music is just "Rock and metal".

The Studeo desk animation was redrawn to match the owner's reference: a lumpy tired yellow smiley leaning toward a chunky 3/4 CRT on a desktop case, mug and wavy steam included. The question loop, read-only Claude replies, bubbles and `prefers-reduced-motion` are unchanged. Idle motion adds wavering steam, drooping/blinking eyes, a sleepy nod and a flickering power LED. The Puffle Hub office is unchanged.

## Pass 10 (UX restructure)

The page went from a long vertical scroll (about 6,500 px at 1440 wide) to five compact sections (about 3,400 px): Hero, Projects, Experience, About, Contact. The left side rail became a sticky top bar so content uses the full width (max 1360 px). The style, colors, fonts, pixel art, cursor interactions, the interactive background, the Puffle Hub office and the Studeo desk are unchanged.

- Hero: name, title, one-line tagline and two buttons on the left; the photo terminal with a 3-line status feed on the right. Stat counters and the tech marquee were removed.
- Projects: bento grid. Puffle Hub is the featured tile with the office animation, with Studeo MCP beside a compact pipeline tile for the live-stream project, and compact tiles for Íris and the other projects. Each tile has a one-line summary, 3-4 tags and a "details" button that opens the existing dialog with the full problem/built/result text. The separate Agent trace section is gone (it lives in the Puffle Hub tile).
- Experience: two columns on a horizontal timeline, with a "Daily stack" tag list beside it. Bullets that repeated the project tiles were shortened.
- About: two columns, short text on the left and the "Off the keyboard" icon grid (now labelled) on the right. The duplicated photo badge was removed.
- Contact: big title on the left, one line, email and buttons on the right.
- Mobile stays a single column. On narrow screens the animation speech bubbles move out of the SVG into readable HTML captions.

## Pass 11 (drop a client project name from the showcase)

The client production platform is no longer a project card, and its name is gone from the site (copy, project data, modal, nav and command palette). The facts stay in Experience, under the Lughy (DB1 Group) internship, without the name: sole developer of a production client platform with 3,000+ users, from backend to frontend (Node.js, TypeScript, React, PostgreSQL).

The Projects bento was rebalanced around the remaining four: Puffle Hub stays the large featured tile, Íris and Live-stream post-analysis stack beside it, and Studeo MCP spans the full width below with the desk animation.

## Pass 12 (one project at a time)

The Projects bento came off as too much information: two animations, chips, a flow diagram and controls all on screen at once. The section is now a "one at a time" showcase.

- Desktop: a minimal list on the left (~30%) with number, name and a short label (AI office, AI agent, MCP, in progress). The right panel (~70%) shows only the selected project: its visual, one sentence, at most three tags, and repo / details links. Full write-ups stay in the details dialog.
- Puffle Hub keeps the office animation, with a single small play button. Studeo MCP keeps the desk animation. Íris and Live-stream post-analysis have quiet original pixel scenes (a board + agent, a monitor + chat), not process diagrams.
- Step chips, the steps/timer line, the flow boxes and the extra chrome labels are gone from the visible layout.
- Hover or click selects a project. Arrow keys, Home and End move through the list (tablist semantics). Transitions are a short fade/slide and respect prefers-reduced-motion.
- The section fits one viewport at 1440×900 and 1280×800. On mobile, a horizontal snap-scroll row of compact tabs sits above the selected panel.
