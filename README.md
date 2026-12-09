# Saathi

Saathi is a responsive, front-end prototype for planning a trip in Nepal. It brings route discovery, transparent guide requirements, stays, transport, and gear into one calm, locally grounded experience.

## Run locally

```bash
npm install
npm run dev
```

## Build for Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`

The app is static and uses local mock data only. There is no backend, database, API key, or external image dependency. Route content lives in `src/data.js`; the mountain artwork is original inline SVG.

## Demo flow

1. Filter routes by trek, hike, or culture, or sort by price, nature, variety, difficulty, or risk.
2. Open a route to see its highlights, price, and verified-review summary.
3. Add it to the trip plan, then toggle lodging, transport, gear, and guide options.
4. Protected-area treks automatically require a guide in the plan.
