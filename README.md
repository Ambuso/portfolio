# Dismas Mike · portfolio

Static site: `index.html`, `styles.css`, `main.js` and `assets/`. No build step and no dependencies.

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321. Paths start with `/`, so open it through a server, not by double-clicking the file.

## Deploy

The Vercel project `dismas-mike-portfolio` is connected to this repo. Every push to `main` deploys to https://dismas-mike-portfolio.vercel.app, and other branches get preview URLs. `vercel.json` tells Vercel to serve the files as they are, with no build step.

To deploy by hand from this folder:

```bash
npx vercel --prod
```

## Updating

- **CV:** replace `assets/Dismas_Mike_CV.pdf`. The source lives in `~/Documents/cv/`.
- **Map gallery:** `assets/maps/map-N.jpg` (full size) and `thumb-N.jpg` (600px wide).
- **Social preview image:** `assets/og.png` (1200×630).
