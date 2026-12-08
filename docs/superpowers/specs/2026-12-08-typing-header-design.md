# Typing header redesign

Mockup: `2026-12-08-typing-header-mockup.html` (approved 2026-12-08).

## Why

The learner finds the Typing toolbar and its option panels not good-looking. Every option stays; only how they look and
are arranged changes. Nothing about typing itself changes.

## Approaches

- **Restyle in place** (chosen): same controls, grouped by purpose, state shown on the bar, one shared panel design.
- Restyle only the panels: leaves the bar's mixed look (plain-text set and chapter, a bare "American English" label).
- One "Options" panel for everything: tidier bar, but a quick toggle (definition, dictation) takes two clicks.

## Design

- **Set and chapter** are one button: set name small, "Chapter N of M" larger, a chevron. It opens a chapter grid
  (6 columns); the current chapter is filled, chapters with at least one finished run carry a green dot; "Change set"
  goes to the gallery. Hidden in mistake-review mode as today (the button then shows the set and "Mistake review").
- **Tools**, three groups: what you hear (pronunciation with an accent tag such as `US`, sound effects), what you see
  (definition toggle, dictation, repeat with a `3×`/`∞` tag), tools (hand guide, settings, no tray). An option that is
  on is drawn in the primary colour. Tooltips sit below the button and name it with its shortcut.
- **Panels** share one design: a title, one line on what it does, rows (label, small description, control on the
  right), hairlines between rows, segmented controls for choices, a footer for a hint or a link.
  - Pronunciation: accent (segments, only when the language has more than one), read the word, repeat it (indented,
    dimmed when reading is off), read the meaning (only when the browser can speak), show phonetics; footer with the
    read-again shortcut.
  - Sound effects: key sounds, hint sounds; footer pointing to Settings for type and volume.
  - Dictation: hide letters (switch, with its shortcut), what to hide (2 × 2 segments, dimmed when off).
  - Repeat each word: Once, 3×, 5×, 8×, ∞.
- The Recall link and Start keep their look; heights line up with the new bar.

## Left to the builder

Exact spacing and icon choice inside the app's tokens; panel placement near the window edge.
