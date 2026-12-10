# MCU Atlas

A fan-made chart of the Marvel Cinematic Universe. Theatrical films and Disney+ series are laid out in release order and story order, and picking a character draws the titles they belong to.

**Live:** [mcuinorder.vercel.app](https://mcuinorder.vercel.app/)

## What you can do

- Switch between release order and a curated story order.
- Filter by movies or series, live-action, animated, or shorts, and by phase.
- Scroll a phase timeline. Movies sit above the spine, series sit below it.
- Open a title for a short summary, then jump to a character from that title.
- Search a character and see how they connect across phases. Solid links are main appearances. Dashed links are variant or off-timeline appearances.

The catalog runs through 9 December 2026. Avengers: Doomsday is included as upcoming. Avengers: Secret Wars (2027) is not on the chart.

One-Shots, Special Presentations, Netflix shows, and Sony-only films are outside this chart.

## Stack

React 19, TypeScript, and Vite. No backend. Posters and portraits are static files in `public/`.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build
npm run preview
```

`npm run build` typechecks, then writes the site to `dist/`.

## Deploy

Vercel detects Vite. Build command is `npm run build`, output directory is `dist`. `vercel.json` sends every route back to `index.html`.

## Disclaimer

Marvel, its characters, and its artwork belong to Marvel. This fan chart is not affiliated with or endorsed by Marvel or Disney.

## Author

Made for fun by [Sourav](https://www.souravbera.in/).
