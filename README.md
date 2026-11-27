# Sachin A. – Portfolio

A cinematic, single-page portfolio for a robotics engineer. Plain HTML, CSS and JavaScript. No framework, no build step, no environment variables.

## Structure

```
index.html            page markup and copy
css/styles.css        all styling and design tokens (:root variables)
js/main.js            name animation, system diagram, scroll parallax
assets/
  Sachin_Anandharaja_Resume.pdf   linked from the Resume buttons
  images/
    original/         your untouched photos
    edited/           background-removed cutouts (transparent PNG)
    optimized/        web versions actually used by the page
```

## Run locally

Opening `index.html` by double-click works, but use a server for accurate behaviour:

```bash
npm start            # serves on http://localhost:3000 (needs Node 18+)
# or, without Node:
python3 -m http.server 3000
```

## Build

There is no build step. The folder is the production site.

## Deploy

Upload the project folder (the one containing `index.html`) to any static host.

- **GitHub Pages:** push to a repo, then Settings > Pages > deploy from the `main` branch, root folder. `.nojekyll` is included.
- **Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo. Build command: none. Publish directory: `.`
- **Vercel:** import the repo. Framework preset: Other. Build command: none. Output directory: `.`
- **Cloudflare Pages:** build command: none. Output directory: `/`

Fonts (Archivo, Instrument Serif) load from Google Fonts, so the page needs an internet connection to show them. Without it, it falls back to system fonts.

## Editing

- **Copy and projects:** edit `index.html`. The two projects marked "Add status" (Aazhiyal robot fish, moving object detection) need your real details.
- **Colours and type:** change the variables at the top of `css/styles.css`.
- **Swap a photo:** replace the file in `assets/images/optimized/` using the same filename, or change the `src` in `index.html` (each slot has an IMAGE SLOT comment).
  - `hero-portrait.webp`: formal portrait, transparent cutout (hero)
  - `portrait-crossed-arms.webp`: transparent cutout (About)
  - `portrait-technical.webp`: transparent cutout (Contact)
  - `journey-mountain.jpg`: full-bleed background (Story)
- **New cutouts:** the portraits need a transparent background so the name can sit behind you. Export as WebP with transparency, about 900px wide.
- **Resume:** replace `assets/Sachin_Anandharaja_Resume.pdf` with the same filename. The PDF contains your phone number and will be public once deployed.

## Browser support

Current Chrome, Edge, Safari and Firefox. Animations are reduced automatically for visitors who prefer reduced motion.
