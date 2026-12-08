# Typing Recall Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Recall mode at `/typing/recall`: the learner sees a studied word's meaning, types the whole word from memory,
gets a letter-by-letter verdict, retypes a miss twice, and the result feeds the flashcard schedule.

**Architecture:** All decisions (which words, masking, checking, letter diff, grading, session steps) are pure functions in
`src/utils/recall/` with unit tests. Three thin screens in `src/pages/Recall/` (setup, run, result) follow the Quiz pages.
Cards are read with `useCardProgress` and written with `reviewQuizAnswer`; no server change.

**Tech Stack:** React 18, TypeScript, Tailwind (app tokens), jotai `atomWithStorage`, react-hotkeys-hook, vitest.

**Spec:** `docs/superpowers/specs/2026-12-08-typing-recall-design.md`
**Visual reference:** `docs/superpowers/specs/2026-12-08-typing-recall-mockup.html` (open it in a browser; dark and light)

## Global Constraints

- UI copy is English, sentence case (as on Quiz); meanings and example translations are shown as stored.
- Only the app's tokens and components: `Card`, `Button`, `Keycap`, `ModeFrame`/`ModePage`, colors `primary`, `accent`
  (correct), `destructive` (wrong), `muted`, radii `rounded-lg`/`rounded-xl`, shadows `shadow-1`/`shadow-2`, font Be Vietnam Pro.
- The only bold visual element is the row of letter slots (hint and verdict). Everything else stays quiet.
- Motion: only the slot "pop" on reveal (spring, 40 ms stagger, use the existing `.stagger` + `--i` pattern) and the caret;
  none under `prefers-reduced-motion`.
- Keyboard first: the one text input keeps focus through the whole run. Enter checks / goes on, Tab hints, Esc skips the retype.
- Touch targets ≥ 44 px; visible focus rings; works at 375 px wide (slots shrink, never wrap).
- Grading rule (verbatim from the spec): wrong → Again; right without hint → Good if due (server decides); right with a
  hint → nothing written.
- Do not modify the existing Typing engine (`src/pages/Typing/components/WordPanel/**`, `src/pages/Typing/store/**`).

## Review Focus

1. **Phrases as headwords** ("carbon footprint", "look up", "follow-up"): checking keeps the inner space/hyphen; slots
   show a gap for a space and a given cell for `-`/`'`. Tests in Task 1 (`checkAnswer`, `diffLetters`, `hintCells`).
2. **Masking must not eat other words**: `art` must not mask "start"; `crucial` masks "Crucial" and "crucially". Test in Task 1.
3. **Words with no IPA or no examples** (built-in sets with Chinese meanings): the reveal shows neither empty brackets nor
   an empty example box. Test in Task 1 (`revealInfo`).
4. **Double Enter / key repeat**: a held or doubled Enter must not submit and then skip the feedback in one go. Test in
   Task 1 (`submit` on a non-answer phase returns the same session) and `e.repeat` ignored in Task 3.
5. **Saving a grade fails** (server unreachable): the run continues and the result screen names the unsaved words, as
   Quiz does with `describeSaveFailures`. Checked by hand in Task 5.

---

### Task 1: Recall logic (pure functions)

**Files:**

- Create: `src/utils/recall/words.ts` (pick, mask, meaning lines, reveal info)
- Create: `src/utils/recall/answer.ts` (normalize, check, diff, hint cells, grade)
- Create: `src/utils/recall/session.ts` (session state machine)
- Test: `src/utils/recall/words.test.ts`, `src/utils/recall/answer.test.ts`, `src/utils/recall/session.test.ts`

**Interfaces:**

- Consumes: `Word` (`@/typings`), `ICardProgress` (`@/utils/db/record`), `isDue` (`@/utils/srs/queue`),
  `shuffle`, `QuizLength` (`@/utils/quiz/questions`).
- Produces:

  ```ts
  // words.ts
  export type Segment = { text: string; match: boolean }
  export function splitOnWord(text: string, headword: string): Segment[]
  export type MeaningLine = { pos: string; segments: Segment[] } // pos: 'n.' | 'adj.' | '' …
  export function meaningLines(word: Word): MeaningLine[]
  export type RecallCounts = { due: number; studied: number }
  export function recallCounts(words: Word[], cards: ICardProgress[], now: number): RecallCounts
  export function pickRecallWords(input: {
    words: Word[]
    cards: ICardProgress[]
    now: number
    length: QuizLength
    rng?: () => number
  }): Word[]
  export function isDueWord(word: Word, cards: ICardProgress[], now: number): boolean
  export type RevealInfo = { ipa: string | null; example: { segments: Segment[]; trans: string | null } | null }
  export function revealInfo(word: Word): RevealInfo
  // answer.ts
  export function normalizeAnswer(text: string): string
  export function checkAnswer(typed: string, word: string): boolean
  export type DiffCell = { char: string; state: 'ok' | 'wrong' | 'missing' | 'given'; typed?: string; extra?: string }
  export function diffLetters(typed: string, word: string): { cells: DiffCell[]; leadingExtra: string }
  export type HintCell = { char: string | null; kind: 'given' | 'empty' | 'gap' }
  export function hintCells(word: string): HintCell[]
  export function gradeFor(correct: boolean, hinted: boolean): boolean | null // value for reviewQuizAnswer, null = no call
  // session.ts
  export type RecallPhase = 'answer' | 'correct' | 'retype'
  export type RecallResult = { word: Word; correct: boolean; hinted: boolean; typed: string }
  export type RecallSession = {
    words: Word[]
    index: number
    phase: RecallPhase
    input: string
    hinted: boolean
    retyped: number
    results: RecallResult[]
  }
  export const RETYPE_TIMES = 2
  export function createRecallSession(words: Word[]): RecallSession
  export function currentWord(s: RecallSession): Word | undefined
  export function setInput(s: RecallSession, input: string): RecallSession
  export function takeHint(s: RecallSession): RecallSession
  export function submit(s: RecallSession): RecallSession
  export function next(s: RecallSession): RecallSession
  export function skipRetype(s: RecallSession): RecallSession
  export function isComplete(s: RecallSession): boolean
  export function recallSummary(s: RecallSession): { total: number; correct: number; missed: RecallResult[] }
  ```

- [ ] **Step 1: Write the failing tests for `words.ts`**

```ts
describe('splitOnWord', () => {
  it('matches the headword and its suffixes, any case, whole words only', () => {
    expect(splitOnWord('Crucial step, crucially important', 'crucial')).toEqual([
      { text: 'Crucial', match: true },
      { text: ' step, ', match: false },
      { text: 'crucially', match: true },
      { text: ' important', match: false },
    ])
    expect(splitOnWord('start the art', 'art')).toEqual([
      { text: 'start the ', match: false },
      { text: 'art', match: true },
    ])
  })
  it('matches a phrase headword and escapes regex characters', () => {
    expect(splitOnWord('(carbon footprint) khí thải', 'carbon footprint')[1]).toEqual({ text: 'carbon footprint', match: true })
    expect(() => splitOnWord('c++ code', 'c++')).not.toThrow()
  })
})
describe('meaningLines', () => {
  it('splits the part of speech from each meaning', () => {
    const lines = meaningLines(w('footprint', 'n. dấu chân', '(digital footprint) dấu vết'))
    expect(lines[0].pos).toBe('n.')
    expect(lines[1].pos).toBe('')
    expect(lines[1].segments.some((s) => s.match)).toBe(true)
  })
})
describe('pickRecallWords', () => {
  // cards: a (due 100), b (due 50), c (due far future), d no card; now = 1000
  it('asks only words with a card, due ones first by due date, then the rest', () => {
    const picked = pickRecallWords({ words, cards, now: 1000, length: 'all', rng: seeded(1) }).map((x) => x.name)
    expect(picked.slice(0, 2)).toEqual(['b', 'a'])
    expect(picked).toContain('c')
    expect(picked).not.toContain('d')
  })
  it('honours the length and skips words without a meaning or repeated names', () => {
    /* length 10 of 25 → 10 distinct */
  })
})
describe('recallCounts', () => {
  it('counts due and studied words of the set, ignoring cards of words that left it', () => {
    expect(recallCounts(words, cards.concat(card('gone', 0)), 1000)).toEqual({ due: 2, studied: 3 })
  })
})
describe('revealInfo', () => {
  it('gives null IPA and null example when the word has none', () => {
    expect(revealInfo({ name: 'x', trans: ['取消'], usphone: '', ukphone: '' })).toEqual({ ipa: null, example: null })
  })
  it('uses usphone, then ukphone, and marks the headword in the first example', () => {
    const info = revealInfo({ ...w('footprint', 'n. x'), usphone: 'ˈfʊtˌprɪnt', examples: [{ text: 'A small footprint.', trans: 'Nhỏ.' }] })
    expect(info.ipa).toBe('ˈfʊtˌprɪnt')
    expect(info.example?.segments.find((s) => s.match)?.text).toBe('footprint')
    expect(info.example?.trans).toBe('Nhỏ.')
  })
})
```

- [ ] **Step 2: Run them to see them fail**

Run: `npx vitest run src/utils/recall/words.test.ts`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement `words.ts`**

`splitOnWord`: regex `(?<![\p{L}\p{N}])<escaped headword>[\p{L}]*` with flags `giu`; empty headword → one unmatched
segment. `meaningLines` reads the meanings the way `transList` in `src/utils/quiz/questions.ts` does (export and reuse it
rather than copy) and splits a leading `/^([A-Za-z]{1,6}\.)\s*/`. `pickRecallWords`: de-duplicate by name, keep words with
a meaning and a card; due (`isDue`) sorted by `due` ascending, then the others shuffled with `rng`; slice to the length
(`'all'` = every one).

- [ ] **Step 4: Run them to see them pass**

Run: `npx vitest run src/utils/recall/words.test.ts` — Expected: PASS.

- [ ] **Step 5: Write the failing tests for `answer.ts`**

```ts
it('normalizes case, outer spaces, repeated inner spaces and curly apostrophes', () => {
  expect(normalizeAnswer('  Carbon   Footprint ')).toBe('carbon footprint')
  expect(checkAnswer('don’t', "don't")).toBe(true)
  expect(checkAnswer('rigorus', 'rigorous')).toBe(false)
  expect(checkAnswer('followup', 'follow-up')).toBe(false)
})
it('diffs a missing letter, a wrong letter and an extra letter', () => {
  const { cells } = diffLetters('rigoruz', 'rigorous')
  expect(cells.map((c) => c.state)).toEqual(['ok', 'ok', 'ok', 'ok', 'ok', 'missing', 'ok', 'wrong'])
  expect(cells[7].typed).toBe('z')
  expect(diffLetters('exxhausted', 'exhausted').cells.some((c) => c.extra === 'x')).toBe(true)
  expect(diffLetters('xcat', 'cat').leadingExtra).toBe('x')
})
it('keeps spaces and punctuation of a phrase as given cells', () => {
  expect(diffLetters('carbon footprint', 'carbon footprint').cells[6]).toEqual({ char: ' ', state: 'given' })
})
it('hint shows the first letter, empty slots, and gaps for spaces', () => {
  expect(hintCells('look up').map((c) => c.kind)).toEqual(['given', 'empty', 'empty', 'empty', 'gap', 'empty', 'empty'])
  expect(hintCells('follow-up')[6]).toEqual({ char: '-', kind: 'given' })
})
it('grades: wrong → false, right → true, right with hint → null', () => {
  expect(gradeFor(false, false)).toBe(false)
  expect(gradeFor(false, true)).toBe(false)
  expect(gradeFor(true, false)).toBe(true)
  expect(gradeFor(true, true)).toBeNull()
})
```

- [ ] **Step 6: Run, see FAIL; implement `answer.ts`; run, see PASS**

Run: `npx vitest run src/utils/recall/answer.test.ts`
`diffLetters`: Levenshtein alignment on the normalized strings (substitution = `wrong` with `typed`, deletion from the
word = `missing`, insertion = `extra` on the cell before it, or `leadingExtra`); prefer substitution on ties so `rigoruz`
reads as above. Non-letter characters of the word (space, `-`, `'`) are `given` cells. Words up to ~40 letters, so the
O(n·m) table is fine.

- [ ] **Step 7: Write the failing tests for `session.ts`**

```ts
it('a right answer goes to "correct"; next moves on', () => {
  /* submit 'cat' on [cat, dog] → phase 'correct', results[0].correct; next → index 1, phase 'answer', input '' */
})
it('a wrong answer goes to "retype"; two exact retypes move on by themselves', () => {
  // submit 'dgo' → phase 'retype', input ''; setInput 'dog' → retyped 1, input ''; setInput 'dog' → index 1, phase 'answer'
})
it('the retype accepts any case and ignores a wrong partial input', () => {
  /* setInput 'DO' keeps retyped 0 */
})
it('ignores an empty submit and any submit outside the answer phase', () => {
  const s = createRecallSession([w('cat', 'x')])
  expect(submit(s)).toBe(s)
  const after = submit(setInput(s, 'cat'))
  expect(submit(after)).toBe(after)
})
it('a hint marks the answer as hinted and is recorded', () => {
  /* takeHint → hinted true; submit right → results[0].hinted */
})
it('skipRetype moves on; the last word completes the run', () => {
  /* isComplete after last next/skipRetype */
})
it('summary counts right answers and lists misses in order', () => {})
```

- [ ] **Step 8: Run, see FAIL; implement `session.ts`; run, see PASS**

Run: `npx vitest run src/utils/recall`
Immutable updates; every function returns the same object when the action does not apply (so the page can compare).

- [ ] **Step 9: Commit**

```bash
git add src/utils/recall src/utils/quiz/questions.ts
git commit -m "feat(recall): word picking, masking, answer checking and session logic"
```

---

### Task 2: Route, entry point and setup screen

**Files:**

- Create: `src/store/recall.ts` — `export const recallLengthAtom = atomWithStorage<QuizLength>('recallLength', 10)`
- Create: `src/pages/Recall/index.tsx` (route component: loads words and cards, holds stage `setup | run | result`)
- Create: `src/pages/Recall/Setup.tsx`
- Modify: `src/index.tsx` (lazy `RecallPage`, `<Route path="/typing/recall" element={<RecallPage />} />`)
- Modify: `src/pages/Typing/index.tsx` (a "Recall" link in `<Header>` after `<Switcher />`)

**Interfaces:**

- Consumes: Task 1 `recallCounts`, `pickRecallWords`; `useCurrentDictId`, `useDictionaryWords`, `useCardProgress`,
  `sanitizeQuizLength`; `ModeFrame`, `ModePage`, `PageMessage`, `InlineLoading`.
- Produces: `RecallSetup` props `{ dictName: string; counts: RecallCounts | null; length: QuizLength; onLengthChange(v: QuizLength): void; onStart(): void }`;
  the route keeps `words: Word[] | null` for the run (`pickRecallWords` at start, a fresh `now`).

- [ ] **Step 1: Build the setup screen** as mockup frame 1: title "Recall", set name, the one-line lede, two count cards
      (due in `text-primary`), the Questions segmented control (10 / 20 / All, `aria-pressed`), the note "Due words come
      first, then other studied words.", and "Start recall" (`h-12 w-full`). With `studied === 0`, show mockup frame 7
      instead (heading, one line, "Open Flashcards" linking `/study`). While cards load, the counts show `InlineLoading`.
- [ ] **Step 2: Wire the route** like `src/pages/Quiz/index.tsx` (keyed by set id). Remount the run on every start.
- [ ] **Step 3: Add the entry** in the Typing header: a `Link` to `/typing/recall` styled like the neighbouring header
      buttons, with a brain icon (`~icons/tabler/brain`) and the label "Recall", `Tooltip` "Type words from their meaning".
      The "Typing" nav item stays active (its base is `/typing`).
- [ ] **Step 4: Check** `npx tsc --noEmit -p . | grep -i recall` prints nothing, then `npx eslint src/pages/Recall src/store/recall.ts src/pages/Typing/index.tsx`.
- [ ] **Step 5: Commit** `feat(recall): setup screen and entry from Typing`.

---

### Task 3: The run screen

**Files:**

- Create: `src/pages/Recall/RecallRun.tsx` (layout, keys, grading calls)
- Create: `src/pages/Recall/MeaningCard.tsx` (pos column + segments, masked matches as a 3.2em underline)
- Create: `src/pages/Recall/LetterSlots.tsx` (renders `HintCell[]` or `DiffCell[]`; the one bold element)
- Create: `src/pages/Recall/RetypeCard.tsx` (ghost word: typed prefix `text-accent`, rest muted; a mismatching tail in `text-destructive`; two pips)
- Create: `src/pages/Recall/Reveal.tsx` (verdict line, IPA + `WordPronunciationIcon`, "You typed …" on a miss, example block)

**Interfaces:**

- Consumes: Task 1 session functions, `meaningLines`, `revealInfo`, `diffLetters`, `hintCells`, `gradeFor`, `isDueWord`;
  `reviewQuizAnswer` (`@/utils/db/card-progress`); `WordPronunciationIcon` (`autoPlay` key = word name once revealed,
  only when `pronunciationIsOpenAtom`); `Keycap`.
- Produces: `RecallRun` props `{ dictId: string; words: Word[]; cards: ICardProgress[]; onFinish(session: RecallSession, failedWords: string[]): void; onExit(): void }`.

- [ ] **Step 1: Layout** as mockup frames 2–5, column `max-w-[520px] mx-auto`:
      top row "n / total" + ghost "Exit"; 4 px progress bar; meaning card (first meaning `text-[19px] font-semibold`, others
      muted; "Due" pill top-right when `isDueWord`); answer input `text-[40px] font-semibold` centered with a 2 px primary
      underline, placeholder "Type the word" at 28 px; key hints row (`Keycap` Enter "Check", Tab "Hint").
- [ ] **Step 2: Slots.** Flex row, `gap-1.5`, each slot `flex-1 max-w-[44px] aspect-[44/56] rounded-[10px]`, font size
      `clamp(16px, 6cqw, 28px)` with the row as an inline-size container (never wraps; 375 px still fits ~10 letters).
      States: given → primary border and text; empty → dashed border; ok → accent border and 10 % accent fill; wrong →
      destructive border/fill/text with the typed letter struck through 24 px below; missing → dashed destructive border,
      letter in destructive; gap → 12 px spacer; `extra` → a 2 px destructive bar after the cell with the letter below.
      Pop animation on mount through `.stagger` (`--i` per cell).
- [ ] **Step 3: Keys and focus.** One `<input>` (autoFocus, `autoComplete="off"`, `spellCheck={false}`,
      `autoCapitalize="off"`) stays mounted in every phase and is refocused after each transition.
      Enter: answer → `submit`, correct → `next`; ignore `e.repeat`. Tab (preventDefault): `takeHint` in the answer phase.
      Esc: `skipRetype` in the retype phase. In retype the same input feeds `setInput` and drives the ghost.
- [ ] **Step 4: Grading.** On submit, `const grade = gradeFor(correct, hinted)`; when not null call
      `reviewQuizAnswer(dictId, word.name, grade)`; collect failures in state like `QuizRun`.
- [ ] **Step 5: Exit** asks `window.confirm('Leave recall? Answers so far are saved to your study schedule, but this score will be lost.')`
      once at least one answer was given, as Quiz does.
- [ ] **Step 6: Check** in the browser (Task 5 does the full pass); tsc/eslint as in Task 2.
- [ ] **Step 7: Commit** `feat(recall): the recall run with hint, letter verdict and retype`.

---

### Task 4: Result screen

**Files:**

- Create: `src/pages/Recall/Result.tsx`
- Modify: `src/pages/Recall/index.tsx` (stage `result`, "Practise the N missed" starts a run over `missed.map(r => r.word)`, "New round" picks again)

**Interfaces:**

- Consumes: `recallSummary`, `describeSaveFailures` (`@/utils/quiz/failures`).
- Produces: `RecallResultScreen` props `{ summary: ReturnType<typeof recallSummary>; failedWords: string[]; onPractiseMissed(): void; onNewRound(): void }`.

- [ ] **Step 1: Build it** as mockup frame 6: heading "N of M recalled"; line "The K you missed are back in your
      Flashcards reviews." (K = 0 → "Every word recalled."); split bar (accent / destructive, `flex` by counts, 3 px gap);
      "Missed" list in one card (word bold, first meaning one-line ellipsis, typed answer in destructive on the right; a
      hinted miss shows "hint" muted); buttons in a 2-column grid. Hide the practise button when nothing was missed. Show the
      save-failure line from `describeSaveFailures` when `failedWords` is not empty. Enter = primary action.
- [ ] **Step 2: Check** tsc/eslint as in Task 2.
- [ ] **Step 3: Commit** `feat(recall): result screen with practise missed`.

---

### Task 5: Verify and polish

- [ ] **Step 1:** `npx vitest run` (whole suite) — all pass. `yarn lint` — no new errors.
- [ ] **Step 2:** Start the `dev-full` preview; open `/typing`, click Recall.
  - With no studied words: the empty state shows.
  - Make cards by missing words in Quiz (dev data only), then: right answer; wrong answer (diff cells correct); hint
    then right (no "Due" grade, shown in result as hinted); retype twice; Esc skip; Exit confirm; result + practise missed.
  - A phrase headword and a word without IPA/example (switch to a built-in set).
  - Key repeat: hold Enter on a right answer, the feedback stays.
  - Save failure: stop the data server mid-run, answer, check the result line, restart it.
- [ ] **Step 3:** Screenshots at desktop and 375 px, dark and light; compare with the mockup; fix spacing/contrast.
- [ ] **Step 4: Commit** any polish, then `yarn stable:update` and restart stable only when the user asks.
