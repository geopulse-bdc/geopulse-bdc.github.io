# GeoPulse

GeoPulse is a React + TypeScript web application for exploring climate hazards,
economic exposure, events, and El Niño indicators. It uses Vite, Tailwind CSS,
TanStack Router, and ArcGIS services. The production site is a static build
deployed to GitHub Pages.

## Start here

Requirements: Node.js 24 (the deployment workflow uses this version) and npm.

```bash
npm ci --ignore-scripts
npm run dev
```

Vite prints the local URL. Stop the server with `Ctrl-C`. The app reads public
static data from `public/` and queries the ArcGIS services configured in
[`src/config/datasets.ts`](src/config/datasets.ts). `VITE_BASE` controls the
deployment base path; it is normally empty locally and set by the Pages
workflow for a repository deployment.

## Useful checks

Run these before opening a pull request:

```bash
npm run lint
npm run build
```

`npm run test -- --run` is available for tests when they exist. The build output
is written to `dist/` and should not be committed. The Pages workflow audits dependencies and runs the build.
Run lint and `npx tsc -p tsconfig.app.json --noEmit` locally. Both currently
report existing issues, so compare diagnostics with the base branch.

## Finding the relevant code

- [App](src/app.tsx) sets up hash routing and shared filters. The router generates
  `src/routeTree.gen.ts` from the route files.
- [Events](src/routes/events.tsx) owns event and exposure queries.
- [Grid](src/routes/grid.tsx) and [El Niño](src/routes/elnino.tsx) use tiled imagery.
- [Compare](src/routes/compare.tsx) coordinates two [Highcharts panels](src/components/region.tsx).

## Data and change safety

- Treat `src/config/`, `public/`, ArcGIS layer URLs, field names, units,
  thresholds, scenarios, and source labels as data contracts. Do not rename or
  reinterpret them as part of a visual change.
- When changing a value or dataset, verify the upstream response, preserve the
  source/methodology citation, and test at least one affected view in the
  browser. Never silently substitute an empty, partial, or differently scaled
  dataset.
- Keep credentials and machine-local configuration out of Git. Do not commit
  `.env` values or generated `dist/` output.

See [`AGENTS.md`](AGENTS.md) for the short contributor and agent work contract,
and [`docs/engineering-foundation.md`](docs/engineering-foundation.md) for the
full engineering baseline.
