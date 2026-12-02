# Grammar: writing a topic

The Grammar section (`/grammar`) follows a syllabus of 40 topics from A1 to B2 (`src/grammar/syllabus.ts`). Each written
topic is a page at `/grammar/<id>` with theory, examples, common mistakes, exercises and references. A topic is data,
not page code: `src/grammar/topics/<id>.ts` exports a `GrammarTopic` (`src/grammar/types.ts`), registered in `TOPICS` in
`src/grammar/index.ts`. Its American IPA is in `src/grammar/topics/<id>.ipa.ts`. `src/grammar/topics/word-order.ts` is
the model topic: new topics follow its shape and tone. The design is in
`docs/superpowers/specs/2026-12-02-grammar-design.md`.

## Content rules

- **Original text.** Explanations, examples and exercises are written for this app. Sources are read to check rules
  and are linked in `references`; nothing is copied from them: no pasted explanations, no reused exercise items.
- **Correct before complete.** Every rule, form table and exception is checked against at least two sources (below).
  When they differ, the page follows **American English** (the app's IPA and audio are American) and says so in one
  line when it matters.
- **Vietnamese explanations, English examples.** `summary`, theory `text`, notes, `why`, `instruction`, `explain` and
  `task` are in Vietnamese; examples and exercise sentences are in English. A grammar term carries the English term in
  brackets the first time: _thì hiện tại đơn (present simple)_. Short, plain sentences. Exercise and set titles are short
  English labels ("Choose the right sentence").
- **What Vietnamese learners get wrong**: each topic says where Vietnamese works differently (no verb endings, no plural,
  no articles, adjective after the noun…) and its `mistakes` are the errors Vietnamese speakers really make.
- **Shape** (checked by `src/grammar/grammar.test.ts`): 2–5 theory sections; 8–12 examples; 3–6 mistakes; 4–6 exercise
  sets of 6–10 items, ordered `choose` → `gap` → `fix` / `transform` / `order` → `write`; the last set is `write` with
  2–3 prompts; at least half of the scored items make the learner produce language (not `choose`); ≥ 2 https
  references.
- **One clear answer per item**, or every acceptable answer listed. Typed answers already ignore case, spaces, final
  punctuation and contractions (`isn't` = `is not`; `'s` = `is`/`has` only after a pronoun or there/here/what/who/where/
  how/that). When the contracted form itself is tested (question tags, negative questions), set `exact: true` on the
  item or set. A word that can sit in two places (time at the start or the end) lists both answers.
- **`choose` distractors** are plausible and test the topic, not vocabulary; each is really wrong.
- **IPA** for every example line (theory examples and the Examples part); exercise text has none.
- **Ids are stable**: exercise ids and write prompt ids key the learner's saved answers. Renaming one drops its progress.

## Sources

- British Council LearnEnglish grammar: <https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2>,
  <https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2>; LearnEnglish Teens grammar.
- Cambridge Dictionary — Grammar (English Grammar Today): <https://dictionary.cambridge.org/grammar/british-grammar/>.
- English Grammar Profile (CEFR level of a structure): <https://englishprofile.org/?menu=egp-online>.
- Oxford Learner's Dictionaries grammar, Purdue OWL (American usage), Perfect English Grammar (secondary check).

Link the exact pages used in the topic's `references`.

## The routine

1. Write `src/grammar/topics/<id>.ts` with `ipa` imported from `./<id>.ipa`, and register it in `TOPICS`. Start the IPA
   file as `export const ipa: Record<string, string> = {}`.
2. `yarn grammar:ipa <id> --force` drafts the IPA of every example line. Read every line and fix it by hand, following
   the IPA rules in `docs/lessons.md` (weak forms, the flap, `have`/`that`/`read`… by meaning).
3. `yarn test` (the shape checks and the IPA check), `yarn lint`.
4. Open `/grammar/<id>` and do every set once: right answers, wrong answers, a contraction, a missing final period.
5. Review the topic with the checklist below, then commit with the sources checked named in the message.

## Review checklist (every topic, before it is committed)

- [ ] Each rule and form table matches at least two sources, read for this topic; they are in `references`.
- [ ] American usage (spelling, words such as _apartment_, _soccer_, and grammar choices such as _Did you eat yet?_).
- [ ] Every example is natural English and its Vietnamese meaning is right.
- [ ] Every answer key is right and complete: each acceptable answer is listed, no item has two readings.
- [ ] Every `choose` distractor is really wrong; every `fix` sentence has exactly one mistake of this topic.
- [ ] `explain` / `why` say the rule in plain Vietnamese.
- [ ] Nothing is copied from a source.
- [ ] The IPA of every example line was read and fixed by hand.
