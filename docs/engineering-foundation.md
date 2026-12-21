# GeoPulse engineering foundation

This is the working agreement for people and coding agents contributing to
GeoPulse. It is intentionally small: changes should be easy to understand,
safe to validate, and proportionate to their risk.

## Repository baseline

- Stack: React, TypeScript, Vite, Tailwind CSS, TanStack Router, and ArcGIS.
- Local setup: Node.js 24 and `npm ci --ignore-scripts`.
- Development: `npm run dev`.
- Required routine checks: `npm run lint` and `npm run build`.
- Deployment: `.github/workflows/build.yml` builds and deploys `dist/` to
  GitHub Pages on pushes to `main`.

## Human/agent work contract

People define the outcome, decide what the data means, review the result and
authorize publication. Assistants can investigate, edit, test and document
within the agreed scope. Use only permitted tools and information.

1. State the intended outcome and keep the diff focused on it.
2. Read the nearby code and existing configuration before changing behavior.
3. Preserve established naming, routing, accessibility, and formatting patterns.
4. For data-facing changes, describe the source, expected shape, units, and
   fallback behavior. A reviewable code change must not hide a data failure by
   turning missing or invalid values into plausible-looking zeros.
5. Run relevant checks and report exact commands and results. If a check cannot
   run, say why; do not claim it passed.
6. Leave unrelated work untouched and do not add generated output, credentials,
   or speculative dependencies.

## Data integrity safeguards

Before merging a data or configuration change:

- Confirm the endpoint or static file is the intended source and still returns
  the expected fields.
- Preserve IDs, field names, scenarios, thresholds, units, source labels, and
  methodology text unless the change explicitly updates that contract.
- Check a representative happy path and an unavailable/empty-data path in the
  affected view. Distinguish missing data from a measured value of zero.
- Keep data-fetch and display changes together when a shape changes, and leave
  a short explanation in the PR.

These are practical review checks, not a new approval gate. Small UI-only
changes can include a screenshot or brief interaction check alongside build results.

Compare lint and TypeScript diagnostics with the base branch. Report existing
failures separately and resolve new regressions before handoff.
