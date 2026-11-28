# Damon Digital

Landing page for [damondigitalsd.com](https://damondigitalsd.com). Astro (static) with one plain CSS file.

## Edit the business details

Plan names, prices, features, the 48 hour turnaround and the contact email all live in
`src/config.ts`. Change them there and the whole page updates.

## Run it locally

```
npm install
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Where things are

- `src/pages/index.astro`: the page and all copy
- `src/layouts/Layout.astro`: head tags (title, description, Open Graph, fonts), animation script
- `src/styles/global.css`: design tokens (colors, type, spacing) and all styles
- `src/assets/`: photos used on the page (Astro converts them to responsive WebP)
- `public/`: favicon, touch icon, robots.txt and the original photos (`hero.jpg` is the share image)

## Deploy

Pushes to `main` deploy automatically once the repo is connected to Vercel. Vercel detects
Astro on its own; `vercel.json` adds long cache headers for built assets.
