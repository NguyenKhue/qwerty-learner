# Verbs section — design

## Intent

The learner has two PDF lists, _List of Irregular Verbs_ (e-grammar.org,
about 160 verbs, base – past simple – past participle) and _List of Regular
Verbs_ (about 390 verbs, base – past – "will + base"), and wants to learn
them to build their English. The app is growing into their personal store of
English knowledge, so the lists become a section they can look things up in
and drill, the way the IPA section is a chart plus drills. An _Email phrases_
section follows later as a separate piece of work.

What the learner must be able to do afterwards: say or type _went_ and
_gone_ for _go_ without thinking, and spell and pronounce a regular past form
correctly (_stopped_, _carried_, _wanted_ /ɪd/).

## Goals

- A **Verbs** item in the navigation (next to IPA, not a bottom tab), route
  `/verbs`. It always works on the verb data, whatever the current set is.
- **`/verbs` — irregular verbs table**, grouped by how the three forms
  change (pattern groups, below). Each row: base – past – participle, the
  Vietnamese meaning, a play button that reads the three forms. A filter box
  narrows the table by any form or the meaning. Header actions: "Practice
  forms" and "Regular verbs".
- **`/verbs/practice` — forms drill.** Setup: which group (All or one
  group), length 10 / 20 / All, Start. Question: the base form large and its
  meaning (`go · đi`), two inputs "Past simple" and "Past participle"
  (autofocus the first, Tab or Enter moves to the second, Enter on the second
  checks; no autocorrect or autocapitalize). "Show answer" reveals and counts
  as wrong. After checking: each input marked right or wrong, the correct
  forms, the three forms played one after the other; Enter goes on. Result:
  score, the missed verbs with their forms, "Practice mistakes", "New
  round", "Back to verbs".
- **Answers:** trimmed, case-insensitive; each input is right when it equals
  any accepted variant of that form (`burned`/`burnt`, `was`/`were`,
  `forbade`/`forbad`, `got`/`gotten`). An item is right only when both
  inputs are right.
- **Review schedule:** every drill answer is recorded with
  `reviewQuizAnswer('irregularVerbs', base, correct)`, as Quiz does, so a
  missed verb comes back sooner in Flashcards for that set.
- **"Irregular Verbs" built-in set** in the Library (id `irregularVerbs`),
  so Flashcards, Quiz, Match and Typing work on it like any set. A card's
  back shows the three forms and the group.
- **`/verbs/regular` — regular verbs page.**
  - _Spelling rules_ with examples from the list: add `-ed` (_walk →
    walked_); ends in `-e`, add `-d` (_bake → baked_); consonant + `y` →
    `-ied` (_carry → carried_); one-syllable or stressed last syllable ending
    consonant–vowel–consonant doubles the consonant (_stop → stopped_,
    _admit → admitted_, _prefer → preferred_), but not `w`, `x`, `y`
    (_snow → snowed_, _fix → fixed_); American English does not double an
    unstressed final `l` (_travel → traveled_).
  - _Pronouncing -ed_ with play buttons: /ɪd/ after /t/ and /d/ (_wanted_,
    _needed_); /t/ after other voiceless sounds (_watched_, _stopped_,
    _laughed_); /d/ after voiced sounds (_played_, _opened_).
  - An action "Practice" opening the regular drill.
- **`/verbs/regular/practice` — regular drill**, drawn only from the list's
  verbs that are easy to get wrong: those whose past form changes spelling
  (doubling, `y → ied`, `-e` drop is excluded as too easy) and those whose
  `-ed` is /ɪd/ or /t/. Question: the base form; type the past form, then
  pick its `-ed` sound (/t/ /d/ /ɪd/, keys 1–3). Right when both are right.
  After checking: the past form, its IPA, the rule that applies, audio. Same
  setup lengths and result screen as the forms drill. Nothing is saved.

## Non-goals

- No set and no flashcards for the 390 regular verbs: the learner already
  knows to add `-ed`; only the rules and the tricky ones are drilled.
- The "will + base" column is dropped: it is not a form to learn.
- No British spellings shown: American English throughout, as in the IPA
  section. The regular drill still accepts the British doubled `l`
  (_travelled_, _cancelled_) as right, and shows the American form.
- No typing statistics; the forms drill records only the review schedule.
- Email phrases are not part of this design.

## Anti-goals

- Archaic or offensive verbs in the drill: they waste the learner's time on
  words they will never meet.
- A drill that can be passed without recalling the forms (multiple choice
  of forms, letter-by-letter hints).

## Approaches considered

- **A. Data only:** the lists as built-in sets in Flashcards/Quiz. Cheapest,
  but every existing mode asks one word at a time, so the three forms are
  never recalled together, and regular verbs become 390 cards of "add -ed".
- **B. Data plus a section with its own drills (picked).** Built-in set for
  the review schedule, plus a Verbs section (table, forms drill, regular
  rules and drill), on the IPA section's pattern. Trains the actual skill;
  each part is usable as soon as it lands.
- **C. A general "knowledge store" section** where any PDF becomes a page
  and a set. Most flexible, but it has to guess what later documents need,
  and verbs, situation phrases and reading texts each need different drills.
  Revisit once two or three sections exist.

## Decided

### Data

- **Source of truth:** `src/resources/irregularVerbs.ts`, typed entries:
  ```ts
  type IrregularVerb = {
    base: string
    past: string[] // accepted variants, the first is shown first
    participle: string[]
    meaning: string // Vietnamese, short, e.g. "đi"
    group: VerbGroupId
  }
  ```
  and `src/resources/regularVerbs.ts`: `{ base, past }[]` from the list
  (past form as the PDF gives it, after the fixes below).
- **The built-in set is generated** by a script
  (`scripts/build-irregular-verbs.mjs`) from the resource into
  `public/dicts/irregular-verbs.json` (`name` = base, `trans` =
  [`v. <meaning>`], `usphone`/`ukphone` from CMUdict IPA of the base where
  found, else empty) and `public/dicts/irregular-verbs.extras.json`
  (`detail`: "go – went – gone" plus the group's name). A unit test checks the
  committed JSON matches the resource, so the two never drift. Registered in
  `src/resources/dictionary.ts` with id `irregularVerbs`, name "Irregular
  Verbs", category "Grammar", tags ["Verbs"]. Ordered by group, so chapters
  (20 words each, fixed by `CHAPTER_LENGTH`) follow the groups roughly.
- **Dropped from the irregular list** (archaic, rare, offensive, or a modal
  with no participle): abide, beget, behold, bereave, beseech, bespeak,
  bestride, can, forsake, interweave, rend, shit, shrive, slay, sling, slink,
  smite, tread. About 140 verbs remain.
- **American forms:** keep the PDF's variants and add the American ones it
  lacks, American first: get – got – gotten/got. `forbad(e)` becomes `forbade`/`forbad`; `forecast(ed)` and
  `broadcast(ed)` become two variants each.
- **PDF errors fixed:** "will united" (unite), any line where the PDF's
  layout split or merged columns. The regular list's verbs that also appear
  in the irregular list (e.g. _burn_) stay out of the regular drill.
- **Meanings:** written in Vietnamese by Claude while building, the verb's
  most common sense, short (one to four words), in the style of the
  existing translated sets.

### Pattern groups

| id    | Name shown | Example               |
| ----- | ---------- | --------------------- |
| `aaa` | A – A – A  | cut – cut – cut       |
| `abb` | A – B – B  | buy – bought – bought |
| `aba` | A – B – A  | come – came – come    |
| `aab` | A – A – B  | beat – beat – beaten  |
| `abc` | A – B – C  | sing – sang – sung    |

Inside `abb` and `abc` the table orders verbs by shared ending so similar
ones sit together (-ought/-aught, -ept, -ent, -ound, i–a–u, -ew–-own,
-ore–-orn, -oke–-oken, -ode–-idden…); the sub-ordering is data, not a
separate group. A verb with variants is grouped by its first variants.

### -ed sound

Computed, not hand-entered: from the CMUdict pronunciation of the base
(`public/data/cmudict-ipa.json`, already used by Read IPA). Last sound /t/ or
/d/ → /ɪd/; another voiceless consonant (/p k f θ s ʃ tʃ/) → /t/; anything
else → /d/. Verbs missing from CMUdict are left out of the regular drill. The
past form's IPA shown after checking is the base IPA plus that ending.

### Audio and UI

- Word audio: `generateWordSoundSrc(word, 'us')` through `createIpaPlayer`,
  the three forms one after another.
- UI copy in English, meanings and rule explanations in Vietnamese (as the
  IPA tips are), mobile and dark mode like the other drills, in the
  `ModePage`/`Panel`/`PageHeader` patterns.
- Navigation: a `verbs` item in `navItems.ts` (`tab: false`) and in
  `MORE_LINKS`, an icon in `AppShell`, routes in `src/index.tsx`, lazily
  loaded. Update `navItems.test.ts`.

## Left to the builder

- Session logic as pure functions with tests, as in `src/utils/readIpa`:
  build a round from a group filter, check an answer against variants,
  reveal, next, summary, mistakes round; for the regular drill, the
  spelling-change test and the `-ed` sound classification (tests on
  _wanted_ /ɪd/, _needed_ /ɪd/, _watched_ /t/, _laughed_ /t/, _played_ /d/,
  _opened_ /d/, _stopped_ doubled, _carried_ y→ied, _snowed_ not doubled).
- Exact sub-ordering of verbs within groups, the table's filter behaviour,
  and how the play button shows which form is playing.
- Whether the README's mode table gets a Verbs row (it should).
