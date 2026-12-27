# Salazar's Pro Finishes

Marketing site for Salazar's Pro Finishes — a kitchen, outdoor, and furniture refinishing business in San Diego, CA. Built with Next.js, React, and Tailwind CSS.

Live: [salazars-pro-finishes.vercel.app](https://salazars-pro-finishes.vercel.app)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS v4
- Deployed on Vercel, auto-deploys on push to `main`

## Getting started

Requires Node 20.9+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                          |
| ---------------- | -------------------------------------- |
| `npm run dev`    | Dev server with hot reload             |
| `npm run build`  | Production build                       |
| `npm run start`  | Serve the production build locally     |
| `npm run lint`   | ESLint                                 |

## Project structure

```
src/app/            Pages (App Router) — home, kitchens, outdoors, furniture, about
src/components/      Header, Footer, Gallery (lightbox), HeroSlider, PageHero, ServicePage
src/data/
  site.ts            Business info: name, owner, tagline, phone, email, hours
  photos.json         Generated photo manifest — don't hand-edit, see below
  reviews.ts          Customer reviews shown on the home page
scripts/             One-off image-processing scripts (see below)
originals/           Raw client photos — gitignored, local only
```

## Editing site content

- **Business info** (phone, email, hours, tagline): [`src/data/site.ts`](src/data/site.ts)
- **Reviews**: add entries to the `reviews` array in [`src/data/reviews.ts`](src/data/reviews.ts). The "What customers say" section on the home page only renders when the array is non-empty.
- **Photos**: don't edit `src/data/photos.json` by hand — it's generated. See below.

## Image pipeline

Raw client photos live in `originals/` (gitignored — ask for the folder if you don't have it). To add or change which photos appear on the site:

1. Drop the new `.jpeg` into `originals/`.
2. Add its filename (no extension) to the relevant group in [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs).
3. Run:
   ```bash
   node scripts/optimize-images.mjs
   ```
   This resizes/compresses each photo to WebP into `public/images/<group>/`, and regenerates `src/data/photos.json`.

Optional: hand-write alt text per photo in `scripts/alt-text.json` (keyed by original filename) before running the script.

Other one-off scripts:

- `scripts/make-logo.mjs` — converts the client's paper logo scan into transparent navy/white PNGs
- `scripts/make-icon.mjs` — generates the browser-tab icon from the white logo
- `scripts/make-og-image.mjs` — generates `public/og-image.jpg`, the preview image shown when the site link is shared (iMessage, social, Slack). Re-run after changing the hero photo or branding.

## Deployment

Connected to Vercel (`stephen-tobin-s-projects/salazars-pro-finishes`). Every push to `main` on GitHub triggers a production deploy automatically — no manual `vercel` command needed in the normal flow.
