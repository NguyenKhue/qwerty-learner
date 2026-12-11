# Qwerty Learner

React 18 + Vite + Tailwind + jotai; a local data server in `server/`. Routes live in `src/index.tsx`,
pages in `src/pages`, shared UI in `src/components/ui`.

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
