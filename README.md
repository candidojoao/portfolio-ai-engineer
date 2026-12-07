# João Paulo Candido: portfolio

Next.js 15 (App Router) + TypeScript + Tailwind, with framer-motion and lenis. Fully static, no environment variables.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run build && npm start
```

## Things to change

| What | Where |
| --- | --- |
| Email (currently `EMAIL_PLACEHOLDER`) | `EMAIL` in `lib/data.ts` |
| CV | drop your PDF at `public/cv.pdf` (links already point to `/cv.pdf`) |
| Domain | `SITE_URL` in `lib/data.ts` (feeds canonical URL, Open Graph, `robots.txt`, `sitemap.xml`) |
| Links, copy, projects, experience | `lib/data.ts` |
| Terminal commands | `lib/terminal.ts` |

The Open Graph image is the static file `app/opengraph-image.jpg` (photo + name). The favicon is `app/icon.png`, a simple blue J — not a face. The portrait photo lives at `public/images/joao.jpg`.

## Deploy to Vercel

1. Push the repo to GitHub.
2. On vercel.com choose **Add New → Project**, import the repo, keep the **Next.js** preset and the defaults.
3. Deploy. Then set `SITE_URL` in `lib/data.ts` to the real domain, commit and push (Vercel redeploys).
4. Optional: add your custom domain under **Settings → Domains**.
