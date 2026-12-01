# American IPA under every line of a lesson

## Why

ESL Brains is a speaking course. The learner wants to read every line of a lesson aloud from its American IPA while
doing the exercises, then record the speaking answers on the same slides.

## What

- Every English line a lesson shows gets a US IPA line under it: slide headings and instructions, text, lists,
  exercise items, questions and model answers, speaking prompts, game rules, examples and cards, table headings.
  Not given IPA: picture alt text, link buttons, the category chips of a sort exercise, the lesson title.
- The IPA is **connected speech**, not dictionary forms. Weak function words (`can` /kən/, `to` /tə/, `and` /ən/)
  and the American flap t (`quieter` /ˈkwaɪəɾər/) are written as they are said. A function word at the end of a
  sentence keeps its strong form.
- One switch on the lesson page, **IPA**, shows or hides every IPA line. It is off by default and remembered in
  the browser.
- IPA never gives an answer away: a gap text's IPA (which has the missing words) shows only after Check, and a
  model answer's IPA only where the model answer is shown.
- The symbols are the app's tappable IPA (`IpaPhonetic`): a tap plays the sound and opens its tip. The flap /ɾ/
  maps to the chart's /t/ with a note.

## How

- Each lesson has a sibling file `<lesson>.ipa.ts`: a map from the exact source line to its IPA. A text with
  several lines or paragraphs has one entry per line. Item numbering (`1. `, `A. `) is not transcribed.
- `src/utils/lessons/ipa.ts` lists the lines of a lesson that need IPA (`lessonLines`), splits a line and its IPA
  into words, and checks a word's IPA against CMUdict (`public/data/cmudict-ipa.json`) plus a fixed list of weak
  forms and of words CMUdict lacks.
- A test checks every lesson that has IPA: each line has an entry, no entry is left over, word counts match, and
  each word's IPA matches CMUdict up to stress marks and flaps, or is a listed weak form.
- Claude writes the IPA when building a lesson: a script drafts it from CMUdict with weak forms and flaps applied,
  then Claude reads every line and fixes the words that depend on meaning (`read`, `live`, `that`, `the` before a
  vowel). `docs/lessons.md` gets this step.

## Approaches considered

- **Dictionary forms, generated:** no hand work and no typos, but teaches `can` /kæn/ and `to` /tu/ everywhere,
  which sounds robotic. Rejected by the learner in favour of connected speech.
- **IPA only for spoken lines:** less to write, but the learner wanted the whole document.
- **IPA inline in each block's data:** would change every block type. A separate map keyed by the line keeps the
  lesson data and the blocks unchanged apart from rendering.

## Tasks

1. `ipa.ts` helpers with tests; `/ɾ/` alias in `phoneticTokens`; the lesson check test.
2. `IpaLine` component and the lesson-wide switch; IPA lines in every block and slide header.
3. IPA for _Technology skills_ and _Working around the world_; `docs/lessons.md`.
4. Browser check, `yarn test`, lint, tsc, commit.
