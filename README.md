# Silay Heritage Walk

Immersive landscape web-brochure prototype for a guided Silay City heritage walk. Users can click fullscreen brochure hotspots, transition into each place, follow the animated route on an OpenStreetMap/Leaflet map, and play browser text-to-speech narration.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build

```bash
npm run build
```

## Content

Tour stop copy lives in `src/data/tourStops.ts`. The data model is ready for English, Hiligaynon, and Filipino strings, with English populated for the first prototype. UI primitives live in `src/components/ui` and follow the shadcn local-component pattern.
