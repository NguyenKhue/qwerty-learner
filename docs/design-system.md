# Qwerty Learner design system

The one place that says how a screen in this app is built. Read it before adding or changing UI.
Every rule here has a component or token behind it, so following it means importing, not restyling.

Feel: calm and focused. One accent colour (indigo), green only for progress and correct answers,
red only for errors and destructive actions. No gradients, no emoji as icons, no decoration that
does not help the learner.

## 1. Tokens (`src/index.css`, `tailwind.config.js`)

| Role           | Class                                         | Use for                                             |
| -------------- | --------------------------------------------- | --------------------------------------------------- |
| Page ground    | `bg-background`                               | the area behind cards                               |
| Surface        | `bg-card text-card-foreground`                | cards, panels, menus, the sidebar                   |
| Quiet surface  | `bg-muted`                                    | wells, tracks, hover rows, segmented control ground |
| Text           | `text-foreground`                             | body text, headings                                 |
| Secondary text | `text-muted-foreground`                       | subtitles, hints, metadata                          |
| Lines          | `border-border`                               | every border and divider                            |
| Accent         | `bg-primary`, `text-primary`, `bg-primary/10` | the main action, the selected item, links           |
| Success        | `text-accent`, `bg-accent`                    | mastered, correct, saved                            |
| Danger         | `text-destructive`, `bg-destructive`          | errors, wrong answers, delete                       |
| Focus          | `ring-ring`                                   | `focus-visible:ring-2` on everything interactive    |

- Never use Tailwind palette colours (`bg-indigo-500`, `text-gray-400`, `#hex`) in a page. If a
  colour is missing, add a token to both `:root` and `.dark`; `src/styles/tokens.test.ts` checks
  that every text pair keeps 4.5:1 contrast in both themes.
- Elevation: `shadow-1` (resting card), `shadow-2` (hover, raised), `shadow-3` (dialogs, popovers).
- Motion: `duration-fast` (hover, press), `duration-base` (state changes), `duration-enter`
  (entrances), `ease-out`. Animate transform and opacity only. `prefers-reduced-motion` is
  handled globally.

### Type roles

Use the role, never a raw size, for headings.

| Role                 | Class                                       | Where                                    |
| -------------------- | ------------------------------------------- | ---------------------------------------- |
| Display              | `text-display`                              | one hero number or word per screen       |
| Page title           | `text-title` (via `PageHeader`)             | the `h1`, once per page                  |
| Section / card title | `text-heading` (via `Section`, `CardTitle`) | `h2` / `h3`                              |
| Label                | `text-eyebrow`                              | small uppercase metadata ("Current set") |
| Body                 | `text-sm` / `text-base`                     | paragraphs, rows                         |
| Studied word         | `text-word`                                 | the word being learned                   |
| Numbers              | add `num`                                   | counts, timers, scores (tabular digits)  |

### Radius scale

`rounded-md` (chips, keycaps, inputs inside a group), `rounded-lg` (buttons, inputs, rows),
`rounded-xl` (cards, panels), `rounded-2xl` (sheets, dialogs), `rounded-full` (pills, dots,
avatars, switches). Nothing else.

### Spacing

4px grid. Inside a card: `gap-4`. Between sections of a page: `gap-8` (the `Page` component sets
it). Between a heading and its content: `gap-3`/`gap-4` (the `Section` component sets it).
Touch targets are at least 44px tall (`h-11` buttons, `min-h-[44px]` rows).

## 2. Page anatomy

Every route renders inside `AppShell` (sidebar on desktop, tab bar on phones) and looks like this:

```tsx
<Page width="default">
  <PageHeader title="Lessons" subtitle="Your class materials, slide by slide." actions={<Button>…</Button>} />
  <Section title="ESL Brains" description="…">
    …cards or rows…
  </Section>
</Page>
```

- `Page` (`@/components/ui/page`) owns the max width, the side padding and the vertical rhythm.
  Pages are **always top-aligned**, so the title sits in the same place on every route.
  - `narrow` (`max-w-2xl`): setup screens of a mode, forms, settings, single-column flows.
  - `default` (`max-w-4xl`): lists, reading, dashboards.
  - `wide` (`max-w-6xl`): card grids, tables, editors.
  - `full`: no max width, for practice screens that lay themselves out (Typing, a lesson deck).
- `PageHeader` is the only `h1`. A page one level down passes `back={<BackLink to="/ipa">IPA</BackLink>}`:
  the back link always sits **above the title on the left**, never as a "Back" button on the right.
- A mode's start screen uses `ModePage` (which is `Page width="narrow"` + `PageHeader`).
- Groups inside a page use `Section` (an `h2` with optional description and actions). Do not use
  pills, buttons or muted captions as group headings.

## 3. Components (`src/components/ui`)

| Need                     | Use                                                                                                                  | Notes                                                                                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page frame               | `Page`, `PageHeader`, `BackLink`, `Section`                                                                          | see section 2                                                                                                                                                                                                        |
| Surface                  | `Card` (`interactive` for a clickable card), `CardEyebrow`, `CardTitle`, `CardBody`                                  | one card style in the whole app                                                                                                                                                                                      |
| Action                   | `Button`                                                                                                             | `default` = the one main action of a screen; `outline` = secondary; `ghost` = toolbar/row actions; `destructive` = delete; `link` = inline. Sizes: `default` (44px), `sm` (40px), `lg` (48px, start buttons), `icon` |
| Pick one of a few        | `Segmented`                                                                                                          | 2–5 short options (10 / 20 / All, Week / Month / Year, Formal / Informal). Not for navigation                                                                                                                        |
| On / off                 | `Switch` inside `SettingRow`                                                                                         | never a bare checkbox for a setting                                                                                                                                                                                  |
| A setting with a control | `SettingRow`                                                                                                         | label + optional description on the left, control on the right                                                                                                                                                       |
| Text input               | `Input`, `Textarea`, `Select`                                                                                        | label above, hint under                                                                                                                                                                                              |
| Small status             | `Badge`                                                                                                              | `neutral`, `primary`, `success`, `danger`; counts, levels, tags                                                                                                                                                      |
| Nothing to show yet      | `EmptyState`                                                                                                         | icon, one-line title, what to do, one action                                                                                                                                                                         |
| Rows to open on one card | `List`, `ListRow`                                                                                                    | videos, phrases, words: title, one meta line, status on the right, chevron                                                                                                                                           |
| Finish screen of a round | `ResultPage`, `ResultSummary`, `ResultSection`, `StatGrid`, `NoMistakes`, `ResultActions` (`@/components/ui/result`) | the same layout in every mode                                                                                                                                                                                        |
| Start button of a mode   | `StartButton` (`@/components/ModePage`)                                                                              | large, full width, at the bottom of the setup card                                                                                                                                                                   |
| Tabs between views       | `Tabs`                                                                                                               | switching content on the same page                                                                                                                                                                                   |
| Dialog                   | `Dialog`                                                                                                             | confirmations and short forms                                                                                                                                                                                        |
| Menu                     | `DropdownMenu`                                                                                                       | row and card overflow actions (`…`)                                                                                                                                                                                  |
| Table                    | `Table`                                                                                                              | data with columns                                                                                                                                                                                                    |
| Progress of a set        | `SetProgress`                                                                                                        | the stacked bar, same everywhere                                                                                                                                                                                     |
| Copy a text              | `CopyButton`                                                                                                         | small icon button beside a line or heading; copies plain text, shows a check for a moment                                                                                                                            |
| Keyboard key             | `Keycap` / `.keycap`                                                                                                 | shortcuts                                                                                                                                                                                                            |
| Icons                    | `~icons/tabler/*` (preferred) or `lucide-react`                                                                      | 16px inline, 20px in nav and buttons; `aria-hidden` when there is a text label                                                                                                                                       |

If a screen needs something that is not in this table, build it once in `src/components/ui`,
using the tokens above, add a row here, and then use it from the page.

## 4. Patterns

- **One main action per screen**: one `Button variant="default"`; everything else is `outline` or
  `ghost`. Start buttons of a mode are `size="lg"` and full width in a narrow page.
- **Setup screens** (Quiz, Match, IPA pairs, Email, Verbs practice…): `ModePage` → one `Card` with
  `SettingRow`s (`Segmented` / `Switch` on the right) → the start button at the bottom of the card →
  `SetProgress` in its own card underneath.
- **Lists of things to open**: `Card interactive` in a responsive grid
  (`grid gap-4 sm:grid-cols-2 lg:grid-cols-3`) when each item has a few lines, or `List` + `ListRow`
  when each is one line. Metadata on one line in `text-sm text-muted-foreground`, separated by `·`.
- **Finish screens**: `ResultPage` → `ResultSummary` (score or stats) → `ResultSection` with what to
  review, or `NoMistakes` → `ResultActions` (practise mistakes first when there are any, then a new
  round, then the way back). This is the one layout that centres vertically.
- **Empty and error states**: `EmptyState` with an action that fixes it ("Start typing"). Loading
  uses `InlineLoading`; a failure line uses `PageMessage tone="error"`.
- **Feedback**: correct → `text-accent` / `bg-accent/10`; wrong → `text-destructive` /
  `bg-destructive/10`; never colour alone, add an icon or a word.
- **Copy**: sentence case for every label and heading ("Start review", not "Start Review");
  buttons are a verb plus an object; no trailing full stop in buttons and headings.
- **Responsive**: design at 390px first; one column on phones, buttons full width in setup
  cards; nothing may scroll sideways except an explicit `overflow-x-auto` strip.

## 5. Checklist for a new feature

1. The route renders `Page` + `PageHeader` (or `ModePage`), top-aligned, with the right width.
2. Sections use `Section`; surfaces use `Card`; no hand-made card classes.
3. Choices use `Segmented`, booleans use `Switch` in a `SettingRow`.
4. No raw palette colours, hex values or arbitrary font sizes; headings use the type roles.
5. One primary button; every control is reachable by keyboard and shows the focus ring.
6. Empty state, loading and error state exist.
7. Checked at 1440×900 and 390×844, in light and dark mode.
