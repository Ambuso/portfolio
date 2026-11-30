# Dismas Mike · portfolio

Static site: `index.html`, `styles.css`, `main.js` and `assets/`. No build step and no dependencies.

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321. Paths start with `/`, so open it through a server, not by double-clicking the file.

## Deploy to Vercel

Push this folder to a GitHub repo and import it in Vercel. Choose **Other** as the framework, with no build command and no output directory. Then move the `dismas-mike-portfolio.vercel.app` domain over to the new project.

Or deploy straight from this folder with the Vercel CLI:

```bash
npx vercel --prod
```

## Updating

- **CV:** replace `assets/Dismas_Mike_CV.pdf`. The source lives in `~/Documents/cv/`.
- **Map gallery:** `assets/maps/map-N.jpg` (full size) and `thumb-N.jpg` (600px wide).
- **Social preview image:** `assets/og.png` (1200×630).
