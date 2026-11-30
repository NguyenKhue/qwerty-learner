# Email section — design

## Intent

The learner has a PDF, _Email Sentences and Phrases in different situations_ (11 pages, about 300 phrases), and wants
it in the app to build their English. The app is growing into their personal store of English knowledge; this is its
second reference section after Verbs. What the learner must be able to do afterwards: **given a situation, write the
right phrase**, in the right register (formal or informal), without looking it up. Recognising a phrase's meaning is
not enough.

## Goals

- An **Email** item in the navigation after Verbs (not a bottom tab), routes `/email`, `/email/write`,
  `/email/switch`. The section always works on the email data, whatever the current set is.
- **`/email` — reference.** One panel per situation, in the PDF's order, grouped under the PDF's parts. Inside a
  situation, rows by function ("Reason for writing", "Requests", …). A situation with two registers shows two columns
  (Formal / Informal, or the situation's own column names such as Direct / Indirect); one register shows one column.
  Each phrase has its Vietnamese meaning under it. A filter box narrows by English or Vietnamese text. Header actions:
  "Write phrases" and "Switch register".
- **`/email/write` — Write drill.** Setup: situation (All or one), register (Both / Formal / Informal), length 10 /
  20 / All, Start. Question: situation title, function and register as a line of context, the Vietnamese meaning large,
  one text input (autofocus, no autocorrect, autocapitalize or spellcheck). Enter checks; "Hint" shows the first letter
  of every word to type (blanks shown as "…"); "Show answer" reveals and counts as wrong. After checking: right or
  wrong, the phrase as written in the data, and when wrong a word-by-word comparison with missing words and wrong words
  marked. Enter goes on. Result: score, missed phrases with meanings, "Practice mistakes", "New round", "Back to
  phrases".
- **`/email/switch` — Switch drill.** Only phrases that have a partner in the other register. Setup: direction (Formal
  → Informal, Informal → Formal, Both), length, Start. Question: the source phrase, its situation and function, the
  target register; type the partner phrase. Checking, feedback and result as in Write.
- **Answer checking** (both drills), word by word:
  - Lowercase; curly quotes and apostrophes become straight; punctuation other than apostrophes is ignored.
  - Blanks are not typed: `...` and parenthesised slots such as `(day)`, `(+ing)`, `(date)` are skipped, and the
    learner may also type them, as "..." or the slot text, without penalty.
  - Alternatives `{a|b|c}` accept any one option; an option may be several words or empty (`{|really}` = optional).
  - Contractions are **not** expanded: _I'm_ and _I am_ are different answers, because contraction is part of what
    makes a phrase informal.
  - Right when the typed words equal one expansion of the phrase.
- **Review schedule:** an **"Email Phrases"** built-in set (id `emailPhrases`) in the Library, one card per phrase,
  so Flashcards, Quiz and Match work on it. Every drill answer is recorded with
  `reviewQuizAnswer('emailPhrases', <card name>, correct)` as Verbs does; a failed save is listed on the result
  screen.

## Non-goals

- No audio: the US word audio the app uses is for single words, not sentences.
- No free writing of whole emails and no AI feedback (approach 3 below; may come later on top of this data).
- No Typing or Sentences mode support for the set: names contain blanks and alternatives and are long.
- No phrases beyond the PDF.

## Anti-goals

- A checker so strict about punctuation or blanks that a right phrase is marked wrong.
- A checker so loose that _I am_ passes for _I'm_, or a register swap passes.

## Approaches considered

- **1. Set only:** the phrases as a Library set with Flashcards. Cheapest, but it trains phrase → meaning only, and
  Library chapters are fixed at 20 cards so situations cannot be chapters.
- **2. Email section with its own drills (picked):** reference by situation, Write and Switch drills, plus the set for
  the review schedule. Trains producing the phrase, on the Verbs section's pattern.
- **3. Write a whole email, reviewed by Claude** through the Claude Code CLI as Dictation does. Closest to the real
  skill, but slower, depends on the CLI, and needs approach 2's phrase data first.

## Decided

### Data

`src/resources/emailPhrases.ts`, typed, the single source of truth:

```ts
type EmailRegister = 'formal' | 'informal' | 'neutral'
type EmailSituation = {
  id: string // kebab-case, e.g. 'arranging-meetings'
  part: string // the PDF's part heading, e.g. 'Business'
  title: string // English, e.g. 'Arranging meetings'
  titleVi: string
  /** Column names when the situation has two registers; default 'Formal' / 'Informal'. */
  columns?: { formal: string; informal: string }
}
type EmailPhrase = {
  id: string // `${situation}-${n}`
  situation: string // EmailSituation.id
  function: string // English row label, e.g. 'Reason for writing'
  register: EmailRegister
  text: string // markup below
  vi: string // Vietnamese meaning
  /** id of the phrase that says the same thing in the other register. */
  pair?: string
}
export const EMAIL_SITUATIONS: EmailSituation[]
export const EMAIL_PHRASES: EmailPhrase[]
```

- **Markup in `text`:** `...` for a blank; `(slot)` for a named blank; `{a|b}` for alternatives (each option may be
  several words or empty). Straight apostrophes. Example: `Thank you for your {help|time|assistance|support}.`
- **Splitting:** a PDF line holding two whole phrases separated by "/" becomes two phrases (`I look forward to hearing
from you soon.` and `I look forward to meeting you next Tuesday.`); a "/" between single words or short options
  becomes `{…}`.
- **Situations, in order** (the PDF's sections; `part` in brackets): Beginning an email, Closing an email [Basics];
  Formal and informal basics, Writing styles, Formal and informal words, Direct and indirect [Style]; Negotiating a
  project, Checking understanding, Arranging meetings, Invitations [Work]; Request for information, Giving
  information, Making an order, Confirming an order, Asking for payment, Complaints, Apologies [Business]; Being
  friendly, Asking for advice, Giving advice, Suggestions, Special situations [Personal]; Job application [Job
  application]; Reports, Linking words, Careful balanced style [Reports]. "Direct and indirect" uses columns
  `{ formal: 'Indirect / polite', informal: 'Direct' }`. "Formal and informal words" holds the Latin / Anglo-Saxon word
  pairs (assistance ↔ help, obtain ↔ get, …) as paired phrases.
- **Register:** phrases from a two-column situation are `formal` (the PDF's "Formal / Neutral" column) or `informal`;
  phrases from one-column situations are `neutral`. Neutral phrases appear under Register "Both" only.
- **Pairs:** set where the PDF puts a formal and an informal phrase on the same row for the same function and they say
  the same thing; a row with several phrases per column pairs them in order when they match, and leaves the rest
  unpaired. Pairs are symmetric (a test checks it).
- **PDF errors fixed:** "We can delivery" → deliver; "Any time after hat" → that; "We could appreciate" → would;
  "this mater" → matter; "has not yet receive" → received; "discus" → discuss; "Best wishes to .." → `...`; and any
  other typo met while entering.
- **Meanings:** written in Vietnamese by Claude while building; natural Vietnamese an office worker would write, with
  "anh/chị" for "you" in formal phrases.

### The built-in set

Generated by `scripts/build-email-phrases.ts` (`yarn email:build`) from the resource into
`public/dicts/email-phrases.json` and `email-phrases.extras.json`, like the Irregular Verbs set; a test checks the
committed files match. Card `name` = the phrase's display text: blanks as `...`, slots as written, alternatives
joined with `/` (`Thank you for your help/time/assistance/support.`). `trans` = [vi]; phonetics empty. `detail` =
`<situation title> · <function> · <register>` and, when paired, `\n↔ <partner display text>`. Registered with id
`emailPhrases`, name "Email Phrases", category "Grammar", tags `['Email']`. Display texts are unique across the data
(a test checks it); a phrase the PDF repeats in two situations is entered once, in the first.

### Checking

Pure functions in `src/utils/email/`: parse the markup into tokens (word, blank, alternatives), expand to the accepted
word sequences, normalise the typed answer to words, and compare. For feedback, a word-level diff (longest common
subsequence) between the typed words and the closest expansion (most words in common), marking each expected word
right or missing and each typed word extra.

### Drills and UI

- One generic drill session as in Verbs (`src/utils/verbs/session.ts` — reuse it; move it to a shared place only if
  that is clean).
- Layout in the `ModePage` / `Panel` / `PageHeader` patterns of Verbs and IPA, mobile and dark mode; UI copy in
  English, meanings in Vietnamese (`lang="vi"`).
- Navigation: `email` item in `navItems.ts` after `verbs`, in `MORE_LINKS` after Verbs, icon `~icons/tabler/mail`;
  routes lazily loaded; `navItems.test.ts` updated.
- README: an **Email** row in the mode table.

## Left to the builder

- Exact function labels (keep the PDF's wording), the order of phrases inside a function, and which rows pair.
- How the reference page lays out a function row with several phrases per column on a phone (stacked is fine).
- How "Hint" shows alternatives (first option is fine).
