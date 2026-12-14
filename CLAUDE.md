# Qwerty Learner

React 18 + Vite + Tailwind + jotai; a local data server in `server/`. Routes live in `src/index.tsx`,
pages in `src/pages`, shared UI in `src/components/ui`.

## Architecture: respect the boundaries

`docs/architecture-review.md` holds the target layout and the migration steps. `.eslintrc.cjs` enforces which part of
the app may import which (`boundaries/element-types`): the server never imports screens or browser state, `components/ui`
knows nothing of the app, `utils`/`data`/`store` never import pages, and a page never reaches into another page. Fix a
boundary error by moving the shared piece down a layer, never by disabling the rule. `yarn verify` (types, lint, unit
tests) must pass; the pre-commit hook runs the same gate.

## UI: always use the design system

Before building or changing any screen, read `docs/design-system.md` and follow it. In short:

- Every route: `Page` (`narrow` | `default` | `wide` | `full`) + `PageHeader`; a mode's start screen uses
  `ModePage`; a page one level down passes `back={<BackLink to="…">Parent</BackLink>}`. Pages are top-aligned.
- Groups inside a page: `Section`. Surfaces: `Card`. One-line rows: `List` + `ListRow`.
- Choices: `Segmented`. Booleans: `Switch` in a `SettingRow`. Empty states: `EmptyState`. Status: `Badge`.
  Finish screens: the components of `@/components/ui/result`.
- Colours only from tokens (`bg-card`, `text-muted-foreground`, `text-primary`, `text-accent`,
  `text-destructive`…), headings only from type roles (`text-title`, `text-heading`, `text-eyebrow`).
  No Tailwind palette colours, hex values or arbitrary font sizes in pages.
- If something is missing, add it once to `src/components/ui`, document it in `docs/design-system.md`,
  then use it. Do not style a one-off copy inside a page.
- Check new UI at 1440×900 and 390×844, light and dark.
