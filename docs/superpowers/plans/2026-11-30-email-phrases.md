# Email Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or
> superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An Email section: phrases from the PDF by situation with Vietnamese meanings, a Write drill (meaning →
phrase), a Switch drill (formal ↔ informal), and an "Email Phrases" built-in set whose flashcards the drills
reschedule.

**Architecture:** Typed data in `src/resources/emailPhrases.ts` with a small markup for blanks and alternatives; pure
functions in `src/utils/email/` parse the markup, check answers word by word, build drill pools and generate the set;
pages under `src/pages/Email/` follow `src/pages/Verbs`. The generic drill session moves from `src/utils/verbs/` to
`src/utils/drill/` so both sections share it.

**Tech Stack:** React 18, TypeScript, react-router, Tailwind with `ModePage`/`Panel`/`PageHeader`, vitest, vite-node.

**Spec:** `docs/superpowers/specs/2026-11-30-email-phrases-design.md`

## Global Constraints

- UI copy in English; meanings and situation titles in Vietnamese where shown (`lang="vi"`).
- Built-in set id `emailPhrases`, name "Email Phrases", category "Grammar", tags `['Email']`, files
  `/dicts/email-phrases.json` and `/dicts/email-phrases.extras.json`.
- Markup: `...` blank; `(slot)` named blank, also used for optional words when written as `{x|}`; `{a|b}`
  alternatives, an option may be several words or empty. Straight apostrophes only; no `…` character and no `/`
  outside braces in `text`.
- Contractions are never expanded (`I'm` ≠ `I am`).
- Source for data entry: `.tmp-docs/Email Sentences and Phrases in different situations.txt` (local, untracked).
- `yarn test`, `yarn lint` (0 errors) and `npx tsc --noEmit` (no errors beyond the known `mixpanel.ts` /
  `trackEvent.ts` ones) pass after every task.

## Review Focus

- **Smart quotes and autocorrect** (`I’m`, `“Thanks”` typed on macOS): normalised to straight quotes and counted right.
  Test in Task 1.
- **Trailing punctuation, extra spaces, capitals** (` thanks for the update!!`): right. Test in Task 1.
- **The learner types the blank** (`I'm writing about ...`, `Could we meet on (day)?`): right. Test in Task 1.
- **A setup choice with no phrases** (a one-register situation with Register = Formal): the count reads 0 and Start is
  disabled with "No phrases match". Test of the pool in Task 4; disabled state in Task 6.
- **The review save fails:** the drill goes on and the result lists the phrases not saved. Covered in Task 6's Run.

---

### Task 1: Phrase markup and answer checking

**Files:**

- Create: `src/utils/email/markup.ts`
- Test: `src/utils/email/markup.test.ts`

**Interfaces:**

- Produces:

  ```ts
  export type PhraseToken = { kind: 'word'; text: string } | { kind: 'blank'; text: string } | { kind: 'alt'; options: string[][] }
  export function parsePhrase(text: string): PhraseToken[] // words as written (with punctuation); alt options as written words
  export function displayText(text: string): string // `{a|b}` → `a/b`, `{x|}` → `(x)`, rest unchanged
  export function normalizeWords(input: string): string[] // see below
  export function expansions(text: string): string[][] // normalised word sequences, blanks removed
  export function isRightPhrase(typed: string, text: string): boolean
  export type WordMark = { text: string; matched: boolean }
  export function diffPhrase(typed: string, text: string): { expected: WordMark[]; typed: WordMark[] }
  export function hintText(text: string): string // first letter + underscores per word, blanks as `…`, first option of alternatives
  ```

  `normalizeWords`: replace `’ ‘` with `'` and `“ ”` with `"`; remove `...`, `…` and any `(…)` group; lowercase; split
  on whitespace; strip every character except `a–z 0–9 '` from each word; drop empty words. `expansions` is the
  cartesian product of the alternatives, each normalised. `diffPhrase` picks the expansion with the longest common
  subsequence with the typed words and marks words in and out of it.

- [ ] **Step 1: Write the failing tests**

```ts
expect(displayText('Thank you for your {help|time|assistance|support}.')).toBe('Thank you for your help/time/assistance/support.')
expect(displayText('I {would like to|} suggest that ...')).toBe('I (would like to) suggest that ...')
expect(normalizeWords('  Thanks for the update!! ')).toEqual(['thanks', 'for', 'the', 'update'])
expect(normalizeWords('I’m writing about ...')).toEqual(["i'm", 'writing', 'about'])
expect(normalizeWords('Could we meet on (day)?')).toEqual(['could', 'we', 'meet', 'on'])
expect(expansions('Thank you for your {help|time}.')).toEqual([
  ['thank', 'you', 'for', 'your', 'help'],
  ['thank', 'you', 'for', 'your', 'time'],
])
expect(expansions('{Firstly|secondly|finally}')).toHaveLength(3)
expect(expansions('{a|b} {c|d} {e|f|g}')).toHaveLength(12)
expect(isRightPhrase('thank you for your TIME', 'Thank you for your {help|time}.')).toBe(true)
expect(isRightPhrase('I’m writing about', "I'm writing about ...")).toBe(true)
expect(isRightPhrase("I'm writing about ...", "I'm writing about ...")).toBe(true)
expect(isRightPhrase('I am writing about', "I'm writing about ...")).toBe(false)
expect(isRightPhrase('I suggest that', 'I {would like to|} suggest that ...')).toBe(true)
expect(isRightPhrase('I would like to suggest that', 'I {would like to|} suggest that ...')).toBe(true)
expect(isRightPhrase('', 'Thanks.')).toBe(false)
expect(diffPhrase('thanks for update', 'Thanks for the update.')).toEqual({
  expected: [
    { text: 'thanks', matched: true },
    { text: 'for', matched: true },
    { text: 'the', matched: false },
    { text: 'update', matched: true },
  ],
  typed: [
    { text: 'thanks', matched: true },
    { text: 'for', matched: true },
    { text: 'update', matched: true },
  ],
})
expect(hintText("I'm writing about ...")).toBe('I__ w______ a____ …')
expect(hintText('Thank you for your {help|time}.')).toBe('T____ y__ f__ y___ h___')
```

- [ ] **Step 2: Run `yarn test src/utils/email/markup.test.ts`** — expected FAIL (module not found).
- [ ] **Step 3: Implement `markup.ts`.** Hint letters count the normalised word's length (`I'm` → `I__`, keeping the
      first character as written).
- [ ] **Step 4: Run** — expected PASS.
- [ ] **Step 5: Commit** — `feat: email phrase markup and word-by-word answer checking`

---

### Task 2: Email data, part 1 (Basics, Style, Work)

**Files:**

- Create: `src/resources/emailPhrases.ts`
- Test: `src/resources/emailPhrases.test.ts`

**Interfaces:**

- Consumes: `parsePhrase`, `displayText` (Task 1).
- Produces: the spec's `EmailRegister`, `EmailSituation`, `EmailPhrase` types and `EMAIL_SITUATIONS`,
  `EMAIL_PHRASES`; also `export const EMAIL_PARTS: string[]` (part order) and
  `export function situationColumns(s: EmailSituation): { formal: string; informal: string }` (default
  `Formal` / `Informal`).

- [ ] **Step 1: Write the failing tests** (they hold for the whole data, so Task 3 reuses them unchanged):

```ts
it('lists the situations in the PDF order under known parts', () => {
  for (const s of EMAIL_SITUATIONS) expect(EMAIL_PARTS, s.id).toContain(s.part)
  expect(new Set(EMAIL_SITUATIONS.map((s) => s.id)).size).toBe(EMAIL_SITUATIONS.length)
  expect(EMAIL_SITUATIONS[0].id).toBe('beginning')
})
it('gives every phrase a known situation, a unique id, a meaning and valid markup', () => {
  const ids = new Set(EMAIL_SITUATIONS.map((s) => s.id))
  for (const p of EMAIL_PHRASES) {
    expect(ids.has(p.situation), p.id).toBe(true)
    expect(p.vi.trim(), p.id).not.toBe('')
    expect(p.function.trim(), p.id).not.toBe('')
    expect(p.text, p.id).not.toMatch(/[…’‘“”]/)
    expect(p.text.replace(/\{[^}]*\}/g, ''), p.id).not.toContain('/')
    expect(() => parsePhrase(p.text), p.id).not.toThrow()
  }
  expect(new Set(EMAIL_PHRASES.map((p) => p.id)).size).toBe(EMAIL_PHRASES.length)
})
it('has unique display texts, so each is one card', () => {
  const texts = EMAIL_PHRASES.map((p) => displayText(p.text))
  expect(new Set(texts).size).toBe(texts.length)
})
it('pairs a formal phrase with an informal one, both ways', () => {
  const byId = new Map(EMAIL_PHRASES.map((p) => [p.id, p]))
  for (const p of EMAIL_PHRASES.filter((x) => x.pair)) {
    const other = byId.get(p.pair as string)
    expect(other?.pair, p.id).toBe(p.id)
    expect([p.register, other?.register].sort(), p.id).toEqual(['formal', 'informal'])
  }
})
it('uses neutral only in one-register situations', () => {
  for (const s of EMAIL_SITUATIONS) {
    const registers = new Set(EMAIL_PHRASES.filter((p) => p.situation === s.id).map((p) => p.register))
    if (registers.has('neutral')) expect([...registers], s.id).toEqual(['neutral'])
  }
})
it('fixes the PDF typos', () => {
  const all = EMAIL_PHRASES.map((p) => p.text).join('\n')
  for (const typo of ['We can delivery', 'after hat', 'We could appreciate', 'this mater', 'not yet receive ', ' discus '])
    expect(all).not.toContain(typo)
})
```

Plus, for this task only: `expect(EMAIL_PHRASES.length).toBeGreaterThanOrEqual(120)` and the part-1 situations exist
(`beginning`, `closing`, `basics`, `writing-styles`, `formal-words`, `direct-indirect`, `negotiating`,
`checking-understanding`, `meetings`, `invitations`).

- [ ] **Step 2: Run** — expected FAIL.
- [ ] **Step 3: Enter part 1** following the spec's Data rules (splitting, markup, register, pairs, typo fixes,
      Vietnamese meanings). `EMAIL_PARTS = ['Basics', 'Style', 'Work', 'Business', 'Personal', 'Job application',
    'Reports']`. Situation `titleVi` examples: "Mở đầu email", "Kết thư", "Hẹn họp".
- [ ] **Step 4: Run** — expected PASS.
- [ ] **Step 5: Commit** — `feat: email phrases for opening, closing, style and work situations`

---

### Task 3: Email data, part 2 (Business, Personal, Job application, Reports)

**Files:**

- Modify: `src/resources/emailPhrases.ts`, `src/resources/emailPhrases.test.ts`

- [ ] **Step 1: Change the test's count to `>= 280` and add the part-2 situation ids** (`request-information`,
      `giving-information`, `making-order`, `confirming-order`, `asking-payment`, `complaints`, `apologies`,
      `being-friendly`, `asking-advice`, `giving-advice`, `suggestions`, `special-situations`, `job-application`,
      `reports`, `linking-words`, `balanced-style`). Run — expected FAIL.
- [ ] **Step 2: Enter part 2** by the same rules. Linking words: one phrase per function with alternatives
      (`{However|Nevertheless|On the other hand}`), register `neutral`.
- [ ] **Step 3: Run** — expected PASS.
- [ ] **Step 4: Commit** — `feat: email phrases for business, personal, job and report situations`

---

### Task 4: Drill pools and the Email Phrases set

**Files:**

- Create: `src/utils/email/pool.ts`, `src/utils/email/dict.ts`, `scripts/build-email-phrases.ts`,
  `public/dicts/email-phrases.json`, `public/dicts/email-phrases.extras.json`
- Modify: `src/resources/dictionary.ts` (add to the `grammar` array after `irregularVerbs`), `package.json`
  (`"email:build": "vite-node scripts/build-email-phrases.ts"`)
- Test: `src/utils/email/pool.test.ts`, `src/resources/emailPhrases.dict.test.ts`

**Interfaces:**

- Consumes: Tasks 1–3.
- Produces:

  ```ts
  // pool.ts
  export type RegisterChoice = 'both' | 'formal' | 'informal'
  export type SwitchDirection = 'to-informal' | 'to-formal' | 'both'
  export type PhraseQuestion = { phrase: EmailPhrase; source?: EmailPhrase } // source = the phrase shown in Switch
  export function writePool(phrases: EmailPhrase[], situation: string | 'all', register: RegisterChoice): PhraseQuestion[]
  export function switchPool(phrases: EmailPhrase[], direction: SwitchDirection): PhraseQuestion[]
  export function cardName(phrase: EmailPhrase): string // displayText(phrase.text)
  // dict.ts
  export function emailPhraseEntries(phrases: EmailPhrase[]): { name: string; trans: string[]; usphone: string; ukphone: string }[]
  export function emailPhraseExtras(phrases: EmailPhrase[], situations: EmailSituation[]): Record<string, { detail: string }>
  ```

  `writePool`: `both` keeps every register including neutral; `formal`/`informal` keep that register only.
  `switchPool`: `to-informal` → questions whose `source` is a paired formal phrase and `phrase` its informal partner;
  `to-formal` the reverse; `both` both. Entries: `trans: [vi]`, phonetics `''`. Detail:
  `` `${situation.title} · ${function} · ${register}` `` plus `` `\n↔ ${partner display}` `` when paired.

- [ ] **Step 1: Write the failing tests**

```ts
// pool.test.ts (on small hand-made phrases)
expect(writePool(phrases, 'all', 'both')).toHaveLength(phrases.length)
expect(writePool(phrases, 'all', 'formal').every((q) => q.phrase.register === 'formal')).toBe(true)
expect(writePool(phrases, 'linking', 'formal')).toEqual([]) // a neutral-only situation
expect(switchPool(phrases, 'to-informal').every((q) => q.source?.register === 'formal' && q.phrase.register === 'informal')).toBe(true)
expect(switchPool(phrases, 'both')).toHaveLength(2 * pairedFormalCount)
// emailPhrases.dict.test.ts
expect(idDictionaryMap.emailPhrases).toMatchObject({ name: 'Email Phrases', category: 'Grammar', url: '/dicts/email-phrases.json' })
expect(idDictionaryMap.emailPhrases.length).toBe(EMAIL_PHRASES.length)
expect(read('public/dicts/email-phrases.json')).toEqual(emailPhraseEntries(EMAIL_PHRASES))
expect(read('public/dicts/email-phrases.extras.json')).toEqual(emailPhraseExtras(EMAIL_PHRASES, EMAIL_SITUATIONS))
```

- [ ] **Step 2: Run** — expected FAIL.
- [ ] **Step 3: Implement, register, run `yarn email:build`.**
- [ ] **Step 4: Run `yarn test`** — expected PASS (whole suite: the dictionary list changed).
- [ ] **Step 5: Commit** — `feat: an Email Phrases set in the Library`

---

### Task 5: Navigation and the reference page

**Files:**

- Create: `src/pages/Email/index.tsx`
- Modify: `src/components/AppShell/navItems.ts` (`email` after `verbs`, `{ label: 'Email', to: '/email' }` after
  Verbs in `MORE_LINKS`), `src/components/AppShell/index.tsx` (`email: IconMail` from `~icons/tabler/mail`),
  `src/index.tsx` (lazy `/email`), `src/components/AppShell/navItems.test.ts`

- [ ] **Step 1: Update `navItems.test.ts`** (`'email'` after `'verbs'`, `'/email'` after `'/verbs'`,
      `isNavActive(byId('email'), '/email/write')`). Run — expected FAIL.
- [ ] **Step 2: Implement.** `PageHeader` "Email phrases", subtitle "Phrases for each situation, formal and informal.",
      actions "Write phrases" (`/email/write`), "Switch register" (`/email/switch`); filter input
      (`aria-label="Filter phrases"`) matching display text or `vi`, case-insensitive. Parts as small headings, one
      `Panel` per situation with `title` and `titleVi`; rows per function; two-register situations as two columns on
      `sm` and up (headings from `situationColumns`), stacked on phones; each phrase as its display text with `vi`
      under it. "No phrase matches" when the filter empties everything.
- [ ] **Step 3: Run nav tests** — PASS. **Check in the browser** (`/email`): situations render, the filter "appreciate"
      narrows, 375 px stacks columns.
- [ ] **Step 4: Commit** — `feat: an Email section with phrases by situation`

---

### Task 6: Shared drill screens and the Write drill

**Files:**

- Move: `src/utils/verbs/session.ts` and its test → `src/utils/drill/session.ts` (update the imports in
  `src/pages/Verbs/**` and `src/utils/verbs/*`)
- Create: `src/pages/Email/Drill/Run.tsx`, `src/pages/Email/Drill/Result.tsx`, `src/pages/Email/Write/index.tsx`,
  `src/pages/Email/Write/Setup.tsx`
- Modify: `src/index.tsx` (lazy `/email/write`)

**Interfaces:**

- Consumes: `isRightPhrase`, `diffPhrase`, `hintText`, `displayText` (Task 1); `writePool`, `cardName`,
  `PhraseQuestion` (Task 4); drill session; `reviewQuizAnswer`.
- Produces (for Task 7):

  ```ts
  // Drill/Run.tsx
  export type PhraseSession = DrillSession<PhraseQuestion, string>
  export default function PhraseRun(props: {
    items: PhraseQuestion[]
    renderPrompt: (q: PhraseQuestion) => ReactNode // what is asked above the input
    onFinish: (s: PhraseSession) => void
    onExit: () => void
    onSaveFailed: (name: string) => void
  }): JSX.Element
  // Drill/Result.tsx
  export default function PhraseResult(props: {
    title: string
    summary: { total: number; correct: number; missed: PhraseQuestion[] }
    failed: string[]
    onPracticeMistakes: () => void
    onNewRound: () => void
    onBack: () => void
  }): JSX.Element
  ```

- **Run:** progress line and Exit as the Verbs drills; `renderPrompt(question)`; one input; Enter checks (ignored while
  blank); "Hint" shows `hintText` under the input; "Show answer" reveals. After checking: Correct / "It is", the
  display text, and when wrong two lines "Expected" and "You typed" from `diffPhrase` (unmatched expected words
  underlined in the destructive colour, unmatched typed words struck through). Enter goes on. Each check or reveal calls
  `reviewQuizAnswer('emailPhrases', cardName(question.phrase), correct)`; a failure calls `onSaveFailed`. Session ref
  guards against a double Enter.
- **Write setup:** situation select (All + every situation by `title`), Register buttons Both / Formal / Informal,
  Verbs-style length buttons, the count; when the count is 0, "No phrases match" and Start disabled.
- **Write prompt:** `title · function · register` small, `vi` large (`lang="vi"`).

- [ ] **Step 1: Move the session and its test; run `yarn test src/utils`** — PASS.
- [ ] **Step 2: Implement Run, Result, Write and the route.**
- [ ] **Step 3: Check in the browser:** a right answer with a curly apostrophe; a wrong one shows the diff; Hint; a
      one-register situation with Formal shows 0 and disables Start; after a round, the network shows
      `cards.reviewQuiz` 200.
- [ ] **Step 4: Run `yarn test && yarn lint && npx tsc --noEmit`.**
- [ ] **Step 5: Commit** — `feat: a Write drill that asks for the email phrase of a meaning`

---

### Task 7: Switch drill, README and final check

**Files:**

- Create: `src/pages/Email/Switch/index.tsx`, `src/pages/Email/Switch/Setup.tsx`
- Modify: `src/index.tsx` (lazy `/email/switch`), `README.md` (an **Email** row after Verbs: "Email phrases for each
  situation with their Vietnamese meaning; write a phrase from its meaning, or switch it between formal and
  informal.")

- **Switch setup:** Direction buttons Formal → Informal / Informal → Formal / Both, length, count, Start.
- **Switch prompt:** the source phrase's display text large, `title · function` small, and "Write it informally" or
  "Write it formally"; `source.vi` small under it.

- [ ] **Step 1: Implement Switch with `PhraseRun`/`PhraseResult`, the route and the README row.**
- [ ] **Step 2: Check in the browser:** both directions; Practice mistakes; 375 px and dark mode for `/email`,
      Write and Switch.
- [ ] **Step 3: Run `yarn test && yarn lint && npx tsc --noEmit && npx prettier --check src docs README.md`.**
- [ ] **Step 4: Commit** — `feat: a Switch drill between formal and informal email phrases`
