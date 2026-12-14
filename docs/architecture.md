# Architecture

How the code is split, which part may import which, and how to add to it without breaking the rest.
The rules in this file are enforced by `.eslintrc.cjs` (`boundaries/element-types`, `boundaries/external`,
`no-restricted-imports`): breaking one is a lint error that blocks the commit. Why the code is laid out this way:
`docs/architecture-review.md`.

## 1. Layers

```
src/index.tsx, src/app/        the app: entry, providers, start-up screen (DataGate), the route table
src/features/<feature>/        one folder per feature: its screens, state, logic and server calls
src/components, hooks, store,  shared by two or more features; know no feature
  data, utils
src/resources, grammar,        content: dictionaries, grammar topics, lessons (data files the scripts,
  lessons                        the MCP server and the add-lesson skill write)
src/core/                      plain TypeScript the app and the data server both run: the RPC contract,
                                 typings, records, srs, dictation and sentence logic
server/                        the local data server (Node)
```

Imports point down only:

```
app ──► features ──► components / hooks / store / data / utils / content ──► core
                                                                   server ──► core
```

| From                                                              | May not import                                                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `server/`                                                         | anything in `src/` but `src/core`                                                    |
| `src/core`                                                        | anything outside `src/core`; React, jotai, swr, howler, Radix, Headless UI           |
| shared (`components`, `hooks`, `store`, `data`, `utils`, content) | `features`, `app`, `server`                                                          |
| `components/ui` (design system)                                   | other components, hooks, store, data                                                 |
| `utils`, `data`, `store`, content                                 | components, hooks (no React screens under the screens)                               |
| a feature                                                         | another feature, `app`, `server`; the RPC client (`@/data/rpc`) outside its `api/`   |
| a feature's `lib/`                                                | its own `ui`, `hooks`, `model`, `api`; components, hooks, store, data; React, jotai… |
| `src/index.tsx`, `src/app`                                        | a feature's insides: only `@/features/<feature>` (its `index.ts`)                    |

Tests (`*.test.ts`, `src/test/`) may cross layers to set up fixtures.

## 2. Inside a feature

```
src/features/dictation/
  index.ts       the public face: exports `routes` and nothing else unless the app needs it
  routes.tsx     <Route>s of the feature, pages loaded with lazy()
  ui/            screens and their components (sub-folders as the screen needs)
  hooks/         React hooks of the feature
  model/         jotai atoms and page state (React context stores)
  lib/           pure logic with tests: no React, no state, no server
  api/           the only place that talks to the data server: thin typed wrappers over call() and data hooks
```

Only the folders a feature needs exist. Relative imports inside a feature (`../api`, `./Run`); `@/…` imports for
everything outside it.

## 3. Adding things

**A page or feature.** Create `src/features/<name>/` with `ui/`, `routes.tsx` and `index.ts`
(`export { routes } from './routes'`), then add `{name}` to `src/app/routes.tsx`. Build the screen with the design
system (`docs/design-system.md`).

**A data-server operation.**

1. Add it to `Procedures` in `src/core/contract/index.ts` (its argument and result types next to it in `src/core/contract/`).
2. Write the handler in `server/procedures/<area>.ts`; `registry.test.ts` fails until it exists.
3. Call it from the feature's `api/` (`export const getThing = (...args: Args<'thing.get'>) => call('thing.get', ...args)`).

Only add operations. Renaming or removing one means changing every caller in the same commit.

**A database change.** Additive migrations only, with a test in `server/schema.test.ts` / `server/migration.test.ts`.

**Logic.** Anything with branches worth testing (grading, splitting sentences, scheduling) goes in the feature's `lib/`
with a test. If the server needs it too, it goes in `src/core`.

**Something a second feature needs.** Move it down, do not import across features: a component to
`src/components`, a hook to `src/hooks`, logic to `src/utils` (or `src/core` if the server needs it), atoms to
`src/store`. Use `git mv` so history follows the file.

## 4. The gate

`yarn verify` runs `yarn typecheck` (app, and server + `src/core` with the server's settings), `yarn lint` and
`yarn test` (~20 s). The pre-commit hook formats and lints the staged files, then runs the type check and the unit
tests. Fix a boundary error by moving code to the right layer; never by disabling the rule.

## 5. Known leftovers

- `utils/mixpanel.ts`, `utils/trackEvent.ts` and `@vercel/analytics` still send events to the upstream project's
  analytics; `components/DonatingCard`, `StarCard`, `EnhancedPromotionModal` and `features/friend-links` are upstream
  promotion pieces. Keep or remove is the owner's decision.
- 22 lint warnings predate this layout (`no-non-null-assertion`, `no-explicit-any`, one unused variable in a test).
