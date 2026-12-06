# Dismas Mike · portfolio

A Next.js (App Router) site written in TypeScript, with articles in MDX. Every page is built as static HTML.

## Where things live

| Path | What it holds |
| --- | --- |
| `content/site.ts` | Name, links, email, title: the facts every page shares |
| `content/career.ts` | Jobs, education and tools for the Experience section |
| `content/posts.ts` | The writing index: title, summary, date and length of each post |
| `content/writing/*.mdx` | The article bodies, in Markdown |
| `components/home/` | The homepage sections |
| `components/` | Header, footer, post list, map gallery, copy-email button |
| `app/` | Routes: the homepage, `/writing`, each article, the RSS feed, sitemap, robots and 404 |
| `app/globals.css` | The design: one stylesheet, with colour tokens for light and dark |
| `public/assets/` | CV, maps, screenshots and the link-preview image |

The light/dark switch stores the visitor's choice in `localStorage`; without one, the site follows the system setting.

## Common changes

- **New job or a changed title:** edit `content/career.ts`.
- **New article:** write `content/writing/<slug>.mdx`, then add an entry at the top of `content/posts.ts`. The writing page, the homepage list, the RSS feed and the sitemap all pick it up.
- **CV:** replace `public/assets/Dismas_Mike_CV.pdf`. The source lives in `~/Documents/cv/`.
- **Map gallery:** `public/assets/maps/map-N.jpg` (full size), `thumb-N.jpg` and `thumb-N.webp` (600px wide), listed in `components/home/More.tsx`.
- **Social preview image:** `public/assets/og.png` (1200×630).

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Before pushing, check that it builds and type-checks:

```bash
npm run build && npm run typecheck
```

## Deploy

The Vercel project `dismas-mike-portfolio` is connected to this repo. Every push to `main` deploys to https://dismas-mike-portfolio.vercel.app, and other branches get preview URLs. `vercel.json` tells Vercel to build it as a Next.js app.
