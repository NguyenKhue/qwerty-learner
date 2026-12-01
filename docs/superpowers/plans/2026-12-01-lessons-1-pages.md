# Lessons, part 1: Lesson Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or
> superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Lessons section: lessons grouped by collection, each lesson a page of slides that look like the PDF with
exercises done and checked on the slide, embedded videos, a vocabulary set per lesson, and the two ESL Brains lessons
built. Speaking slides show their prompts; recording and scoring come in part 2.

**Architecture:** A lesson is typed data (`src/lessons/<collection>/<id>.ts`) of slides made of blocks; pure functions
in `src/utils/lessons/` parse gaps and check answers; the page renders blocks with one component per block kind;
exercise state lives in `localStorage`. Lesson vocabulary sets are generated JSON like the Irregular Verbs set.

**Tech Stack:** React 18, TypeScript, react-router, Tailwind (`Panel`, `PageHeader`), jotai `atomWithStorage` or a small
`localStorage` helper, vitest, vite-node.

**Spec:** `docs/superpowers/specs/2026-12-01-speaking-lessons-design.md` (this plan covers everything except the
"Providers" and "Speaking" sections, which are part 2: `docs/superpowers/plans/2026-12-01-lessons-2-speaking.md`).

## Global Constraints

- UI copy in English; lesson content as in the PDF; Vietnamese only in vocabulary meanings.
- Lesson pictures under `public/lesson-media/<collection slug>/<id>/` — never `public/lessons/` (it would shadow the
  route; `navItems.test.ts` checks this).
- Collections today: `ESL Brains` (slug `esl-brains`).
- Videos embed as `https://www.youtube-nocookie.com/embed/<id>`.
- Source text for the lessons: `.tmp-docs/29.11.2026_Technology skills.txt`, `.tmp-docs/30.11.2026_Working around the
world.txt`, `.tmp-docs/ESL Brains - Workplace behaviours [Working around the world].txt` and the PDFs next to them.
- `yarn test`, `yarn lint` (0 errors), `npx tsc --noEmit` (no errors beyond `mixpanel.ts`/`trackEvent.ts`) after every
  task.

## Review Focus

- **Gap answers typed with different case, spaces or a smart apostrophe** (`Turn On`, `don’t`): right. Test in Task 1.
- **A gap with two accepted answers** (`[flexible|flexi]`) and **one word bank word used twice**: each gap checked on
  its own. Test in Task 1.
- **Reload in the middle of a lesson:** typed answers and checked state come back; "Reset" clears one slide only. Test
  of the storage helper in Task 5.
- **A lesson id that does not exist** (`/lessons/nope`): "Lesson not found" with a link back, not a crash. Covered in
  Task 6.
- **Arrow keys while typing in a gap:** move the caret, not the slide. Covered in Task 6.

---

### Task 1: Lesson types and answer checking

**Files:**

- Create: `src/lessons/types.ts`, `src/utils/lessons/check.ts`
- Test: `src/utils/lessons/check.test.ts`

**Interfaces:**

- Produces, in `types.ts`: the spec's `Lesson`, `Slide`, `Block` types (copy them from the spec, with `collection`),
  plus `export type BlockKind = Block['kind']`.
- Produces, in `check.ts`:

  ```ts
  export type GapPart = { kind: 'text'; text: string } | { kind: 'gap'; answers: string[]; index: number }
  export function parseGapText(text: string): GapPart[] // "[a|b]" → gap with answers ['a','b'], indexes from 0
  export function gapCount(text: string): number
  export function normalizeAnswer(input: string): string // trim, lowercase, smart quotes → straight, inner spaces collapsed
  export function isRightGap(typed: string, answers: string[]): boolean
  export function firstLetters(answer: string): string // 'flexible' → 'f', 'deal with conflict' → 'd w c'
  export function checkTick(selected: boolean[], items: { correct: boolean }[]): boolean[] // per item right/wrong
  export function checkChoices<T>(chosen: (T | null)[], answers: T[]): boolean[] // categorize and yes-no
  ```

- [ ] **Step 1: Write the failing tests**

```ts
expect(parseGapText('how to [type] on a keyboard')).toEqual([
  { kind: 'text', text: 'how to ' },
  { kind: 'gap', answers: ['type'], index: 0 },
  { kind: 'text', text: ' on a keyboard' },
])
expect(
  parseGapText('a [flexible|flexi] [schedule]')
    .filter((p) => p.kind === 'gap')
    .map((p) => p.index),
).toEqual([0, 1])
expect(gapCount('[a] and [b|c]')).toBe(2)
expect(isRightGap(' Turn On ', ['turn on'])).toBe(true)
expect(isRightGap('don’t', ["don't"])).toBe(true)
expect(isRightGap('turn  on', ['turn on'])).toBe(true)
expect(isRightGap('', ['type'])).toBe(false)
expect(isRightGap('flexi', ['flexible', 'flexi'])).toBe(true)
expect(firstLetters('deal with conflict')).toBe('d w c')
expect(checkTick([true, false, true], [{ correct: true }, { correct: true }, { correct: false }])).toEqual([true, false, false])
expect(checkChoices(['the US', null, 'South Korea'], ['the US', 'not mentioned', 'South Korea'])).toEqual([true, false, true])
expect(checkChoices([true, false], [true, true])).toEqual([true, false])
```

- [ ] **Step 2: Run `yarn test src/utils/lessons`** — expected FAIL (module not found).
- [ ] **Step 3: Implement** `types.ts` and `check.ts`.
- [ ] **Step 4: Run** — expected PASS.
- [ ] **Step 5: Commit** (with the spec and both plans) — `feat: lesson types and answer checking`

---

### Task 2: The Technology skills lesson

**Files:**

- Create: `src/lessons/esl-brains/technology-skills.ts`, `src/lessons/index.ts`,
  `public/lesson-media/esl-brains/technology-skills/*` (pictures)
- Test: `src/lessons/lessons.test.ts`

**Interfaces:**

- Consumes: `Lesson`, `parseGapText`, `gapCount` (Task 1).
- Produces, in `index.ts`:

  ```ts
  export const LESSONS: Lesson[]
  export function lessonById(id: string): Lesson | undefined
  export function collectionSlug(name: string): string // 'ESL Brains' → 'esl-brains'
  export function lessonsByCollection(): { collection: string; slug: string; lessons: Lesson[] }[] // collections A→Z, lessons newest first
  ```

- [ ] **Step 1: Write the failing tests** (they hold for every lesson, so Task 3 adds no new test code):

```ts
it('has unique lesson ids and unique slide and prompt ids inside each lesson', ...)
it('gives every lesson a date (YYYY-MM-DD), a collection and vocabulary with meaning and an example containing the word', ...)
it('only links pictures that exist under public/lesson-media/<collection slug>/<id>/', ...) // existsSync
it('has a word bank that contains every gap answer of its text', ...) // gap-text with bank
it('gives every categorize item an answer among its categories', ...)
it('embeds only YouTube ids of 11 characters', ...)
expect(lessonById('technology-skills')?.collection).toBe('ESL Brains')
expect(lessonsByCollection()[0]).toMatchObject({ collection: 'ESL Brains', slug: 'esl-brains' })
expect(collectionSlug('ESL Brains')).toBe('esl-brains')
```

- [ ] **Step 2: Run `yarn test src/lessons`** — expected FAIL.
- [ ] **Step 3: Extract the pictures** (`pdfimages -png` into a scratch folder, keep the ones the slides use, give them
      meaningful names such as `turn-on.png`, convert large ones to `.jpg`/`.webp` under 200 KB each) and **write the
      lesson**, slide by slide in the PDF's order:
      title (cover) → warm-up (`speak`, prompts "List three skills…", "List three devices…", with the example as `text`)
      → section "Let's work with some vocabulary!" → part 1/2 and 2/2 "find the words in the pictures" (`text` with the
      paragraph, `image`s) → part 1/2 and 2/2 "complete the gaps" (`gap-text` with `bank` = the seven verbs and answers
      type, turn on, restart / connect, update, search, enter) → "Let's think!" (`gap-text` per phrase or `questions`
      with the possible answers: connect to the internet / a printer / the camera, …) → "Let's discuss!" part 1/2, 2/2
      (`speak`) → video intro (Shirley Curry text, `speak` "say what the skill might be") → video (`video`
      `C8H2WC2e7go`, `questions` A–C with the answers) → "Let's talk!" (`speak` with the five can/can't statements) →
      "Let's play a game!" (`game`, rules, example lines, four cards, 180 s) → THANKS (cover).
      The "Let's check the answers" slides are not separate slides. Vocabulary: the seven verbs and their phrases
      (`connect to Wi-Fi`, `enter an email address`, `type on the keyboard`, `restart a laptop`, `update a browser`,
      `turn on the screen`, `search the website`) with Vietnamese meanings and an example from the lesson text.
- [ ] **Step 4: Run** — expected PASS.
- [ ] **Step 5: Commit** — `feat: the Technology skills lesson from ESL Brains`

---

### Task 3: The Working around the world lesson

**Files:**

- Create: `src/lessons/esl-brains/working-around-the-world.ts`, pictures under
  `public/lesson-media/esl-brains/working-around-the-world/`
- Modify: `src/lessons/index.ts`

- [ ] **Step 1: Add `expect(lessonById('working-around-the-world')?.date).toBe('2026-11-30')` and
      `expect(lessonsByCollection()[0].lessons.map((l) => l.id)).toEqual(['working-around-the-world', 'technology-skills'])`.**
      Run — expected FAIL.
- [ ] **Step 2: Write the lesson:** cover → warm-up (`speak`) → video intro → video `i-pJAOPVeAM` with `tick` (A–E;
      the text layer does not show which are ticked, so read the answer slide as an image, `pdftoppm -png -f 6 -l 6`,
      and set `correct` from it) → "choose the statement" (`categorize`, categories `['South Korea', 'the US',
    'not mentioned']`, items A1–C3 grouped A/B/C, answers from the answer slide) → "Let's talk!" (`speak`) → reading
      parts 1/2, 2/2 (`text` A and B with **bold** words, `categorize` "which text is which" with categories `['the US',
    'South Korea']`) → vocabulary `yes-no` A–I → "Let's think!" (`speak` tasks A, B) → "Now, we'll put it into
      practice!" with the worksheet: part 1/2, 2/2 `gap-text` with `firstLetters: true` (answers flexible schedule,
      competitive environment, share feedback, misunderstandings, deal with conflict, strict rules, show respect,
      disrespectful, feel offended) and a `link` "Open worksheet" to the Google Slides URL from page 17 → "Let's
      discuss!" (`speak`, three questions) → "Let's talk!" (`table` pros/cons × employee/employer, `speak`, `link` to the
      page-27 Google Slides) → THANKS. Vocabulary: the nine bold phrases.
- [ ] **Step 3: Run** — expected PASS.
- [ ] **Step 4: Commit** — `feat: the Working around the world lesson from ESL Brains`

---

### Task 4: Lesson vocabulary sets

**Files:**

- Create: `src/utils/lessons/dict.ts`, `scripts/build-lessons.ts`, `public/dicts/lesson-<id>.json` and
  `.extras.json` for both lessons
- Modify: `src/resources/dictionary.ts` (a `lessonSets` array built from `LESSONS`, spread after `...grammar`),
  `package.json` (`"lessons:build": "vite-node scripts/build-lessons.ts"`)
- Test: `src/resources/lessonSets.test.ts`

**Interfaces:**

- Produces:

  ```ts
  export function lessonSetId(lesson: Lesson): string // `lesson-${lesson.id}`
  export function lessonEntries(lesson: Lesson): { name: string; trans: string[]; usphone: string; ukphone: string }[]
  export function lessonExtras(lesson: Lesson): Record<string, { detail: string; examples: { text: string; trans: string }[] }>
  ```

  Entry: `name` = vocabulary `text`, `trans` = [`vi`], phonetics empty. Extras: `detail` = `` `${lesson.title} (${lesson.collection}, ${lesson.date})` ``,
  `examples` = [{ text: example, trans: '' }]. Registration: `name: 'Lesson: <title>'`, `category: 'Lessons'`,
  `tags: [lesson.collection]`, `language`/`languageCategory` `'en'`, `length` = vocabulary length.

- [ ] **Step 1: Write the failing test:** for every lesson, `idDictionaryMap[lessonSetId(l)]` matches the above and the
      committed JSON files equal `lessonEntries`/`lessonExtras`; every example passes `isPlayable` and `findTarget`
      (as `interviewEnglish.test.ts` does), so Sentences mode can use them. Run — FAIL.
- [ ] **Step 2: Implement, register, run `yarn lessons:build`.** If an example fails `findTarget` (e.g. the phrase is
      inflected in the text), adjust the example to contain the phrase.
- [ ] **Step 3: Run `yarn test`** — PASS.
- [ ] **Step 4: Commit** — `feat: a vocabulary set for each lesson`

---

### Task 5: Navigation, the lessons list and saved exercise state

**Files:**

- Create: `src/pages/Lessons/index.tsx`, `src/utils/lessons/progress.ts`
- Modify: `navItems.ts` (`lessons` after `email`, icon `lessons`; `MORE_LINKS` after Email), `AppShell/index.tsx`
  (`lessons: IconPresentation` from `~icons/tabler/presentation`), `src/index.tsx` (lazy `/lessons`),
  `navItems.test.ts`
- Test: `src/utils/lessons/progress.test.ts`

**Interfaces:**

- Produces, in `progress.ts`:

  ```ts
  export type SlideState = { answers: Record<string, unknown>; checked: boolean }
  export type LessonState = Record<string, SlideState> // by slide id
  export function loadLessonState(lessonId: string, storage?: Storage): LessonState // key `lesson:${id}`; bad JSON → {}
  export function saveSlideState(lessonId: string, slideId: string, state: SlideState | null, storage?: Storage): void // null removes
  export function checkedCount(lesson: Lesson, state: LessonState): { checked: number; exercises: number }
  export const EXERCISE_KINDS: BlockKind[] // gap-text, tick, categorize, yes-no, questions
  ```

- [ ] **Step 1: Write the failing tests** (`progress.test.ts` with an in-memory `Storage` stub: save then load returns
      it; `null` removes one slide and keeps the others; corrupt JSON gives `{}`; `checkedCount` counts slides with an
      exercise block and `checked: true`) and update `navItems.test.ts` (`'lessons'` after `'email'`, `'/lessons'`
      after `'/email'`, `isNavActive(byId('lessons'), '/lessons/technology-skills')`). Run — FAIL.
- [ ] **Step 2: Implement `progress.ts`, the nav entry and the list page:** `PageHeader` "Lessons", subtitle "Your
      class materials, slide by slide."; collection chips when there are two or more collections
      (`?collection=<slug>`, "All" clears it); per collection a heading and cards (date as "30 Nov 2026", title, slide
      count, "3 of 9 exercises checked"); a card links to `/lessons/<id>`.
- [ ] **Step 3: Run tests** — PASS. **Check in the browser:** `/lessons` lists both lessons under ESL Brains, newest
      first.
- [ ] **Step 4: Commit** — `feat: a Lessons section listing lessons by collection`

---

### Task 6: The lesson page and the display blocks

**Files:**

- Create: `src/pages/Lessons/Lesson/index.tsx`, `src/pages/Lessons/Lesson/SlideView.tsx`,
  `src/pages/Lessons/blocks/{TextBlock,ListBlock,ImageBlock,VideoBlock,LinkBlock,TableBlock,SpeakBlock,GameBlock}.tsx`
- Modify: `src/index.tsx` (lazy `/lessons/:id`)

**Interfaces:**

- Consumes: `lessonById`, `collectionSlug` (Task 2), `loadLessonState`/`saveSlideState` (Task 5).
- Produces for Task 7 and part 2:

  ```ts
  // every block component
  type BlockProps<K extends BlockKind> = {
    block: Extract<Block, { kind: K }>
    lesson: Lesson
    slide: Slide
    blockIndex: number
    state: SlideState | undefined
    onState: (next: SlideState | null) => void
  }
  // SlideView renders `BLOCKS[block.kind]`; part 2 replaces SpeakBlock and extends GameBlock with the recorder
  export const BLOCKS: { [K in BlockKind]: (props: BlockProps<K>) => JSX.Element }
  ```

- **Page:** header with the collection (link to `/lessons?collection=<slug>`), title and date; a slide list (numbers and
  headings) as a sticky side column on `lg`, a `<select>` above the slides below `lg`; slides one after another, each
  in a `Panel`, with `aspect-ratio: 16 / 9` and `min-height` on `lg` only (content may grow); `layout: 'cover'` centres
  a big title, `'section'` a big heading. Arrow Left/Right and PageUp/PageDown scroll to the previous/next slide unless
  the focus is in an input, textarea, select or contenteditable. Unknown id → "Lesson not found" and a link to
  `/lessons`.
- **Display blocks:** `text` paragraphs with `**bold**`; `list` with A./1. markers; `image` with alt, lazy loading,
  click to view large; `video` iframe (16:9, `allow="encrypted-media; picture-in-picture"`, `allowFullScreen`, title
  = slide heading); `link` an outline button with an external-link icon (`target="_blank" rel="noreferrer"`); `table`
  with its columns and rows and empty cells; `speak` the prompts as a list with a muted note "Recording comes soon"
  (replaced in part 2); `game` the rules, the example, the cards, a 3-minute countdown (Start/Pause/Reset) and a die
  button showing 1–6 and "positive"/"negative".

- [ ] **Step 1: Implement the page, `SlideView` and the display blocks, and the route.**
- [ ] **Step 2: Check in the browser** both lessons: every slide renders, pictures load, the video plays, arrow keys
      move slides but not while a gap has focus (Task 7 adds gaps — re-check then), `/lessons/nope` shows the
      not-found message, 375 px and dark mode readable.
- [ ] **Step 3: Run `yarn test && yarn lint && npx tsc --noEmit`.**
- [ ] **Step 4: Commit** — `feat: the lesson page with slides that look like the PDF`

---

### Task 7: Exercise blocks

**Files:**

- Create: `src/pages/Lessons/blocks/{GapTextBlock,TickBlock,CategorizeBlock,YesNoBlock,QuestionsBlock}.tsx`,
  `src/pages/Lessons/blocks/ExerciseActions.tsx` (Check / Reset buttons and the score line)

- **State:** answers keyed by block index and item index in `SlideState.answers`; every change saves through
  `onState`; Check sets `checked: true`; Reset calls `onState(null)`.
- **gap-text:** inline inputs sized to the answer's length (min 6 ch), the bank shown as chips above (a chip goes grey
  once the right word is placed and checked, never disables typing); with `firstLetters` the input shows the first
  letters as a placeholder (`f`, `d w c`); after Check each input is green or red with the right answer shown after a
  red one; the score line "5 / 7".
- **tick:** checkboxes; after Check right/wrong per item and the missed correct ones outlined.
- **categorize:** per item a row of radio buttons (one per category), grouped under A/B/C headings when `groups`
  exist; after Check each row marked and the right category shown.
- **yes-no:** two toggle buttons per question; after Check marked.
- **questions:** a textarea per question; Check reveals the model answer under each and two buttons "I got it" /
  "Not yet" that the learner sets (counts in the score line).
- Keyboard: Enter in a gap moves to the next gap; Enter in the last gap checks.

- [ ] **Step 1: Implement the blocks.**
- [ ] **Step 2: Check in the browser:** Technology skills gaps (right, wrong, `Turn On` accepted), Working around the
      world tick, categorize, yes-no, first-letters gaps; reload keeps answers; Reset clears one slide; arrow keys inside
      a gap move the caret; the `/lessons` card shows the checked count.
- [ ] **Step 3: Run `yarn test && yarn lint && npx tsc --noEmit`.**
- [ ] **Step 4: Commit** — `feat: exercises checked on the lesson slides`

---

### Task 8: How to add a lesson, README and final check

**Files:**

- Create: `docs/lessons.md` (the routine from the spec's "Building a new lesson": copy the PDF to `.tmp-docs/`,
  `pdftotext -layout`, `pdfinfo -url`, `pdfimages -png`, `pdftoppm -png -f N -l N` for answer slides, write
  `src/lessons/<collection>/<id>.ts`, register in `src/lessons/index.ts`, pictures under `public/lesson-media/…`,
  `yarn lessons:build`, `yarn test`, check the page; a new collection is a new folder and name)
- Modify: `README.md` (a **Lessons** row: "Your class materials as slide pages: do the exercises on the slides, watch
  the videos, and review the lesson's words.")

- [ ] **Step 1: Write the docs.**
- [ ] **Step 2: Run `yarn test && yarn lint && npx tsc --noEmit && npx prettier --check src docs README.md`.**
- [ ] **Step 3: Commit** — `docs: how to add a lesson, and Lessons in the README`
