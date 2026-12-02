# Grammar — design

## Intent

The learner lacks a solid base in English grammar and feels it most when **speaking and writing**: they are not sure
the sentence they make is right. The app teaches vocabulary, typing, listening, IPA, verb forms and speaking lessons,
but nothing teaches grammar: the only grammar-related parts are the Verbs drills (irregular/regular past forms) and the
"Grammar" score in the speaking feedback, which grades without teaching.

They want a **Grammar** section where every topic has **theory, examples and exercises**, ordered from easy to hard,
from A1 to B2. Success is being able to _produce_ correct sentences, not only to recognise them, so every topic ends
with exercises where the learner writes sentences themselves, checked by the AI agent the app already uses for
speaking.

The app runs locally for this one learner, with no commercial use. That does not make copying text fair game: the
explanations, examples and exercises are written fresh; reputable sources are used to check that every rule is right
and are linked for further reading.

## Goals

- A **Grammar** item in the navigation (after Lessons, not a bottom tab), route `/grammar`: the 40 topics of the
  syllabus below in order, grouped in 6 groups, each card with its number, English title, Vietnamese title, CEFR
  level, and progress (exercises checked, score). Topics not written yet show as "Coming soon" cards, so the whole
  path is visible from day one.
- **`/grammar/:id` — the topic page**, one scrolling page in this order:
  1. **Header**: number, title (English) and Vietnamese title, level, group, a one-line summary in Vietnamese.
  2. **Theory**: short sections in Vietnamese (grammar terms with the English term in brackets), with form tables
     (e.g. affirmative / negative / question) and example lines inside the sections.
  3. **Examples**: 8–12 English sentences, each with its Vietnamese meaning and, where useful, a short note; a play
     button reads the sentence aloud, and the IPA switch shows American IPA under each sentence, as in Lessons.
  4. **Common mistakes** (_Lỗi hay gặp_): wrong sentence → right sentence → why, chosen for Vietnamese learners
     (dropping -s, tense, articles…).
  5. **Exercises**: 4–6 exercise sets, from recognising to producing, the last one always a writing set checked by
     AI. Each set has **Check** and **Reset**; Check marks every item, shows the right answer and a short Vietnamese
     explanation per item.
  6. **References**: links to the source pages used to check the topic, for further reading.
     A small table of contents at the top jumps to each part; previous / next topic links at the bottom.
- **Exercise kinds** (each item has an optional `explain`, shown after Check):
  - `choose` — a sentence with a blank and 2–4 options; click one.
  - `gap` — type the missing word(s) in a sentence, with an optional cue such as `(go)`; same `[answer|alt]` syntax as
    lesson gap texts.
  - `fix` — a sentence with one mistake; type the corrected sentence.
  - `transform` — rewrite a sentence following a cue (e.g. "make it negative", "use the present perfect"); type it.
  - `order` — put shuffled words in order by clicking them (click a placed word to send it back).
  - `write` — a task (e.g. "Write two sentences about your weekly routine using the present simple"); the learner
    writes freely, **Check with AI** returns: whether the sentence is correct, whether it uses the target structure,
    the corrected sentence, a short Vietnamese explanation and, when useful, a more natural version. A model answer
    can be shown at any time. Without an AI agent configured, the button explains that and links to **AI & speech**;
    the model answer still works.
- **Typed answers are judged fairly**: case, extra spaces, smart quotes, final punctuation and contractions do not
  matter (`isn't` = `is not`, `I'm` = `I am`, `won't` = `will not`, `can't` = `cannot` = `can not`); several right
  answers can be listed per item. `'s` is read as `is` or `has` **only after a pronoun or** `there/here/what/who/
where/how/that` (`he's`, `there's`), never after a noun, so a possessive (`John's car`) is never equal to
  `John is car`; `its` and `it's` stay different. _(Builder-check call.)_
- **Exact items.** When the contracted form is itself what is tested (question tags `isn't it?`, negative questions
  `Don't you…?`), the item, or a whole set, is marked `exact: true` and contractions are not expanded for it; case,
  spaces and final punctuation are still ignored. The validation test requires `exact` on every item of
  `question-tags` sets that ask for a tag. _(Builder-check call.)_
- **Progress** is kept in the browser per topic (`localStorage`, key `grammar:<id>`), like lessons: the answers and
  checked state of every set, and the last AI result of each writing prompt. The list and topic page show
  "n of m exercises checked" and a **score** of the checked auto-marked sets (right items / items). _(Builder-check
  call:)_ a `write` set counts as checked when every prompt has either an AI result or was compared with the model
  answer by the learner ("I compared it" after showing the model answer), so a learner without an AI agent can still
  finish a topic; `write` prompts are **not** part of the score (the AI verdict is shown on the prompt instead).
- **Content for all 40 topics**, written to one template (below), in batches: the engine and topics 1–5 first; then
  batches of about five topics in syllabus order. One implementation plan covers the engine and the first batch; each
  later batch follows the same written routine (`docs/grammar.md`) and is committed on its own. The learner looks at
  batch 1 in the app before batch 2 is written, so any change to how a topic reads is made once, early; after that,
  batches go on without waiting. _(Builder-check call.)_
- **Who checks the content** _(builder-check call)_: Claude, the builder, checks every rule, form table, example,
  mistake and answer of a topic against at least two of the sources below, reading the source pages; the pages used
  go into the topic's `references`. `docs/grammar.md` holds the review checklist (rules, every answer key, every
  `choose` distractor really wrong, Vietnamese wording natural, American usage) that each topic passes before it is
  committed, and the commit message names the sources checked. Content drafted by another agent is never committed
  without that review. The learner reports anything that looks wrong and it is fixed the same way.
- **`docs/grammar.md`** explains how a topic is written and checked, so later topics follow the same rules.

## Syllabus (40 topics)

Ids are stable (they key the saved progress). Levels follow the British Council LearnEnglish A1–A2 / B1–B2 grouping,
checked against the English Grammar Profile where it places the structure.

| #   | id                           | Topic                                                                        | Level |
| --- | ---------------------------- | ---------------------------------------------------------------------------- | ----- |
|     |                              | **1. Sentences and the present**                                             |       |
| 1   | `word-order`                 | Word order (subject–verb–object; adjectives before nouns; adverbs)           | A1    |
| 2   | `to-be`                      | The verb _to be_                                                             | A1    |
| 3   | `present-simple`             | Present simple (-s/-es in the third person)                                  | A1    |
| 4   | `present-continuous`         | Present continuous, and present simple vs continuous                         | A1    |
| 5   | `questions-negatives`        | Questions and negatives (do/does/did, wh- questions)                         | A1    |
| 6   | `there-is-are`               | _There is / there are_                                                       | A1    |
|     |                              | **2. Nouns and determiners**                                                 |       |
| 7   | `plural-countable`           | Plurals; countable and uncountable nouns                                     | A1    |
| 8   | `articles`                   | Articles a/an/the and no article                                             | A2    |
| 9   | `pronouns-possessives`       | Pronouns and possessives (I/me/my/mine)                                      | A1    |
| 10  | `quantifiers`                | some/any, much/many, a lot of, (a) few, (a) little                           | A2    |
| 11  | `other-another`              | other / another / the other / the others / others                            | A2–B1 |
|     |                              | **3. Past and future**                                                       |       |
| 12  | `past-simple`                | Past simple (links to Verbs)                                                 | A2    |
| 13  | `past-continuous`            | Past continuous                                                              | A2    |
| 14  | `present-perfect`            | Present perfect, and present perfect vs past simple                          | A2–B1 |
| 15  | `used-to`                    | _used to_                                                                    | A2    |
| 16  | `future-forms`               | Future: will, be going to, present continuous for plans                      | A2    |
|     |                              | **4. Building sentences**                                                    |       |
| 17  | `prepositions-time-place`    | Prepositions in/on/at (time and place)                                       | A2    |
| 18  | `comparatives-superlatives`  | Comparatives and superlatives                                                | A2    |
| 19  | `modals`                     | can, must, should, have to                                                   | A2    |
| 20  | `gerund-infinitive`          | Verb + -ing or to + verb                                                     | B1    |
| 21  | `linking-words`              | and, but, because, so, although                                              | A2    |
| 22  | `time-clauses`               | Time clauses: when, while, before, after, as soon as                         | B1    |
| 23  | `question-tags`              | Question tags                                                                | B1    |
| 24  | `too-enough-so-such`         | too/enough, so/such                                                          | B1    |
|     |                              | **5. B1**                                                                    |       |
| 25  | `conditionals-012`           | Conditionals: zero, first, second                                            | B1    |
| 26  | `passive`                    | The passive                                                                  | B1    |
| 27  | `relative-clauses`           | Relative clauses: who, which, that, whose, where, when                       | B1    |
| 28  | `reported-speech`            | Reported speech                                                              | B1    |
| 29  | `past-perfect`               | Past perfect                                                                 | B1    |
| 30  | `present-perfect-continuous` | Present perfect continuous                                                   | B1    |
| 31  | `both-either-neither`        | both / either / neither                                                      | B1    |
|     |                              | **6. B2**                                                                    |       |
| 32  | `conditionals-3-mixed`       | Third and mixed conditionals                                                 | B2    |
| 33  | `wish-if-only`               | _wish_ and _if only_                                                         | B2    |
| 34  | `modals-deduction`           | Deduction: must / might / can't (have)                                       | B2    |
| 35  | `passive-advanced`           | _It is said that…_, _have something done_                                    | B2    |
| 36  | `relative-clauses-advanced`  | Non-defining and reduced relative clauses (incl. _which_ for a whole clause) | B2    |
| 37  | `inversion`                  | Inversion (_Never have I…_, _Not only…_)                                     | B2    |
| 38  | `cleft-sentences`            | Cleft sentences (_It was… that_, _What I need is…_)                          | B2    |
| 39  | `future-continuous-perfect`  | Future continuous and future perfect                                         | B2    |
| 40  | `advanced-linking`           | despite / in spite of, whereas, unless, provided that                        | B2    |

The order puts first what Vietnamese learners get wrong most — tense and aspect, the -s endings and articles — since
Vietnamese marks none of them (see Sources). The order is the suggested path, not a lock: every written topic opens.

## Content rules (every topic)

- **Original text.** Explanations, examples and exercises are written for this app. Sources are used to check rules
  and are linked under References; nothing is copied from them (no pasted explanations, no reused exercise items).
- **Correct before complete.** Every rule, form table and exception is checked against at least two of the sources
  below. When sources differ (British vs American use), the page follows **American English** — the app's IPA and
  audio are American — and says so in one line when the difference matters (e.g. _Did you eat yet?_ vs _Have you
  eaten yet?_).
- **Vietnamese explanations, English examples.** Theory, notes, mistakes' "why", exercise instructions and per-item
  explanations are in Vietnamese; grammar terms carry the English term in brackets on first use, e.g. _thì hiện tại
  đơn (present simple)_. Plain words, short sentences, A2-level English in examples of A1–A2 topics.
- **Shape**: 2–5 theory sections; 8–12 examples; 3–6 common mistakes; 4–6 exercise sets of 6–10 items (the `write`
  set: 2–3 prompts), ordered `choose` → `gap` → `fix` / `transform` / `order` → `write`; at least half the items
  across the sets make the learner produce language (`gap`, `fix`, `transform`, `order`, `write`).
- **Every item has one clearly right answer** (or lists every acceptable one), and every `choose` item has
  plausible wrong options that test the topic, not vocabulary.
- **IPA** for every example line (theory examples and the Examples part), drafted with the lesson IPA tool and
  corrected by hand, held to the same test as lessons. Exercise text has no IPA (it would show the answers).

## Sources

Used to check rules and levels, and linked from topics:

- British Council **LearnEnglish** grammar, A1–A2 and B1–B2 (explanations and the level grouping):
  <https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2>,
  <https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2>.
- **Cambridge Dictionary — Grammar** (English Grammar Today): <https://dictionary.cambridge.org/grammar/british-grammar/>.
- **English Grammar Profile** (Cambridge, CEFR level of grammar structures from learner writing; free for
  non-commercial use): <https://englishprofile.org/?menu=egp-online>.
- **Oxford Learner's Dictionaries — grammar** and **Purdue OWL** (American usage), **Perfect English Grammar** as a
  secondary check.
- Vietnamese learners' typical errors (articles, tense/aspect, plural and third-person -s, from L1 transfer):
  Dao (2008), HPU TESOL Working Papers <https://www.hpu.edu/research-publications/tesol-working-papers/2008-fall/6.2-05-Dao.pdf>;
  Le Thi Kim Duc (2024), TNU Journal of Science and Technology <https://vjol.vista.gov.vn/tnu/en/article/view/104134>;
  SJSU Vietnamese–English guide <https://gcp-web.sjsu.edu/wac/docs/VietnameseEnglishGuide.pdf>.

## Approaches

- **A. A Grammar section of its own, reusing what Lessons built (chosen).** Its own list and topic page, its own
  topic data type, reusing the lesson answer checking, exercise look, Check/Reset actions, IPA lines and the AI agent.
  Fits "each topic has theory, examples and exercises", and makes room for production exercises.
- **B. Each grammar topic as a lesson in Lessons.** Almost no new code, but grammar would mix with class lessons, with
  no syllabus or per-topic progress, a slide layout made for discussion rather than reading theory, and only
  recognition exercises.
- **C. AI generates theory and exercises on demand.** Little content to write, but a learner building a base needs
  explanations that are right and stable; generated rules can be wrong and change each time, and it depends on the
  agent being up.

The learner chose A.

## Architecture

- **Data**: `src/grammar/types.ts` (the `GrammarTopic` type), `src/grammar/syllabus.ts` (the 40 entries: id, number,
  group, level, titles — the list page reads only this), `src/grammar/topics/<id>.ts` (one written topic each) and
  `<id>.ipa.ts` beside it, registered in `src/grammar/index.ts`. A topic is data, not page code.

  ```ts
  type GrammarTopic = {
    id: string
    summary: string // vi, one line
    theory: { heading: string; text: string; table?: { columns: string[]; rows: string[][] }; examples?: Example[] }[]
    examples: Example[]
    mistakes: { wrong: string; right: string; why: string }[]
    exercises: Exercise[]
    references: { label: string; url: string }[]
    ipa: Record<string, string> // keyed by the exact English line
  }
  type Example = { en: string; vi: string; note?: string }
  type Exercise = { id: string; title: string; instruction: string; exact?: boolean } & (
    | { kind: 'choose'; items: { text: string; options: string[]; answer: number; explain?: string }[] }
    | { kind: 'gap'; items: { text: string; cue?: string; explain?: string; exact?: boolean }[] } // text holds [answer|alt]
    | { kind: 'fix'; items: { wrong: string; answers: string[]; explain?: string; exact?: boolean }[] }
    | { kind: 'transform'; items: { text: string; cue: string; answers: string[]; explain?: string; exact?: boolean }[] }
    | { kind: 'order'; items: { words: string[]; answers: string[]; explain?: string }[] } // words in the right order
    | { kind: 'write'; prompts: { id: string; task: string; target: string; model: string }[] }
  )
  ```

  `order.words` is stored in the right order and shuffled for display (deterministically per item, so a reload shows
  the same order and the first shuffle is never the answer). Exercise and prompt ids are stable (they key progress).

- **Checking**: `src/utils/grammar/check.ts` builds on `normalizeAnswer` / `isRightGap` in
  `src/utils/lessons/check.ts`, adding final-punctuation and contraction equivalence; pure functions, unit-tested.
- **Pages**: `src/pages/Grammar/index.tsx` (list), `src/pages/Grammar/Topic/…` (topic page), one component per
  exercise kind under `src/pages/Grammar/exercises/`. They reuse `Panel`, `PageHeader`, `ExerciseActions`, the gap
  input behaviour of `GapTextBlock` where it can be shared without depending on `Lesson`, the IPA switch and
  `IpaLines` from `src/pages/Lessons/ipa.tsx`, and the app's sentence audio (`usePronunciation`).
- **AI check**: a server procedure `grammar.check` (`server/procedures/grammar.ts`, logic in `server/grammar/`) takes
  `{ topicTitle, target, task, text }` (text ≤ 1,000 characters), builds a prompt in the style of `gradePrompt`
  (learner text and task fenced as data, never instructions), calls the configured agent
  (`providers.agent().complete`) with a timeout, retries once on a malformed reply, and returns
  `{ correct: boolean, usesTarget: boolean, corrected: string, why: string, better?: string }`, or a clear error when no
  agent is set up. Unit-tested with a fake agent, like speaking.
- **Progress**: `src/utils/grammar/progress.ts`, the same pattern as `src/utils/lessons/progress.ts`.
- **IPA**: the lesson IPA test and drafting script are generalised so they also cover grammar topics' example lines
  (`yarn grammar:ipa <id>` or a flag on the lessons script — the builder's call).
- **Validation test** `src/grammar/grammar.test.ts` over every written topic: ids match the syllabus and are unique;
  every gap parses with at least one answer; `choose.answer` is in range and options are distinct; `order.answers[0]`
  uses exactly `words`; every `fix.wrong` is not itself an accepted answer; at least one `write` set; tag items of `question-tags` are
  `exact`; required parts
  are non-empty; references are https links.

## Non-goals

- Linking the speaking feedback's corrections to grammar topics ("you made 3 article mistakes → practise _Articles_"):
  a good next step, not this one.
- Spaced repetition of grammar items, placement tests, C1–C2 topics, British-English variants of pages.
- Storing grammar progress on the data server (lessons keep theirs in the browser too).

## Anti-goals

- A wrong rule or a wrong "right answer": worse than no page. Accuracy beats speed of delivery.
- Copied explanations or exercises from the sources.
- Topics that only test recognition (all multiple choice).
- Right answers marked wrong for case, punctuation or contractions.

## What is left to the builder

- Exact layout and styling within the app's existing look (Lessons and Verbs pages are the reference).
- Whether the gap input is shared with `GapTextBlock` or reimplemented small.
- How the IPA tooling is generalised.
- How the writing prompt's AI result is shown (reuse `FeedbackView`'s look where it fits).
