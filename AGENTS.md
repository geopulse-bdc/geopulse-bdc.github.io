# GeoPulse contributor guide

## Project shape

- `src/routes/` contains routed views; `src/components/` contains shared UI.
- `src/config/` defines dataset contracts and external ArcGIS endpoints.
- `public/` contains static data and assets served as-is.
- `vite.config.ts` and `package.json` define the local build and checks.

## Work contract

Keep changes focused, explain user-visible or data-visible behavior, and run
the smallest relevant checks. Humans and coding agents follow the same review
standard: readable changes, evidence for validation, and no unreviewed changes
to external data meaning.

## Data integrity

Preserve dataset IDs, field names, units, thresholds, scenarios, source labels,
and the distinction between missing data and zero. Validate an upstream or
static-data change before displaying it, and do not commit secrets, local
configuration, `dist/`, or dependency-lock churn unrelated to the change.

## Before handoff

Run `npm run lint` and `npm run build` after installing with `npm ci --ignore-scripts`. Report
what was checked and any limitation (for example, an unavailable ArcGIS
service). Use the pull request template for the summary, validation, and data
impact.

Compare lint and TypeScript diagnostics with the base branch. Report existing
failures separately and resolve new regressions before handoff.
