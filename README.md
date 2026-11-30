# Dismas Mike · portfolio

Static site: `index.html`, `styles.css`, `main.js`, `writing/` and `assets/`. No build step and no dependencies.

- `writing/*.html` are the articles. `cleanUrls` in `vercel.json` serves them without the `.html`.
- `404.html`, `robots.txt`, `sitemap.xml` and `writing/feed.xml` (RSS) sit next to them.
- The light/dark switch stores the visitor's choice in `localStorage`; without one, the site follows the system setting.

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321. Paths start with `/`, so open it through a server, not by double-clicking the file. This simple server doesn't do clean URLs, so open articles with `.html` on the end locally.

## Deploy

The Vercel project `dismas-mike-portfolio` is connected to this repo. Every push to `main` deploys to https://dismas-mike-portfolio.vercel.app, and other branches get preview URLs. `vercel.json` tells Vercel to serve the files as they are, with no build step.

To deploy by hand from this folder:

```bash
npx vercel --prod
```

## Updating

- **CV:** replace `assets/Dismas_Mike_CV.pdf`. The source lives in `~/Documents/cv/`.
- **Map gallery:** `assets/maps/map-N.jpg` (full size), `thumb-N.jpg` and `thumb-N.webp` (600px wide).
- **New article:** copy a file in `writing/`, then add it to `writing/index.html`, the homepage `#writing` list, `writing/feed.xml` and `sitemap.xml`.
- **Social preview image:** `assets/og.png` (1200×630).
