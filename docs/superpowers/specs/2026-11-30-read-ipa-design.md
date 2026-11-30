# Read IPA drill — design

## Intent

The learner wants to read the phonetic spelling in a dictionary and know the
word. The drill shows the American IPA of a word from the set they are
learning (`/θɔt/`) and they type the word ("thought"). It trains reading
IPA and reviews their vocabulary at the same time. It is the third IPA
piece after the IPA chart and the sound pairs drill.

## Goals

- A drill at `/ipa/read`, reached from the IPA chart header ("Read words")
  and working on the current set, like Quiz.
- IPA comes from CMUdict, converted to the IPA chart's notation (General
  American, `/r/`, `ər`, `eɪ`, `oʊ`, stress marks `ˈ` and `ˌ`), so what the
  learner reads matches the chart. The sets' own `usphone` is not used: it
  mixes British IPA, older American notations and typos.
- Setup: the set's name, how many of its words can be drilled (single words
  found in CMUdict), length 10 or 20, Start. When fewer than 4 words can be
  drilled, say so instead of Start.
- Question: the IPA large; a text input (autofocused, no autocorrect or
  autocapitalize); Enter checks. "Show answer" reveals it and counts as
  wrong.
- After checking: right or wrong; the word, its Vietnamese meaning from the
  set, and the word's audio plays (Youdao US, as on the chart); what the
  learner typed, when wrong. Enter goes on.
- An answer is right when it matches the word (trimmed, case-insensitive)
  or any word CMUdict pronounces the same (`/naɪt/`: night or knight).
- Result: score, the missed words with their IPA, "Practice mistakes",
  "New round", "Back to chart".

## Non-goals

- No flashcard scheduling (SRS) or typing statistics; nothing saved.
- No phrases or multi-word entries; no words missing from CMUdict.
- No British IPA.

## Approaches considered

- **A. A separate drill with rounds (picked).** Like the sound pairs drill;
  the learner must spell the whole word from the IPA alone, and the meaning
  stays hidden until the answer.
- **B. A mode of the typing screen.** Reuses chapters and stats, but its
  letter-by-letter feedback lets the learner find the word by trial, and it
  mixes results into typing stats and the review schedule.
- **C. An "IPA → word" quiz direction.** Cheapest, but choosing among four
  is much easier than spelling, so it barely trains reading.

## Decided

- **Data:** `scripts/build-cmudict-ipa.mjs` reads a downloaded copy of
  CMUdict (cmusphinx/cmudict, `cmudict.dict`, BSD-style licence) and writes
  `public/data/cmudict-ipa.json`: `{ [word]: string[] }`, lowercase keys,
  every pronunciation of the word, IPA without slashes. The licence text
  goes to `public/data/CMUDICT-LICENSE`. The source file is not committed.
  The page fetches the JSON only when the drill opens (not at app start).
  Not under `public/ipa/`, which would shadow the `/ipa` route.
- **ARPAbet → IPA:** AA ɑ, AE æ, AH ʌ (stressed) / ə (unstressed), AO ɔ,
  AW aʊ, AY aɪ, EH ɛ, ER ər, EY eɪ, IH ɪ, IY i, OW oʊ, OY ɔɪ, UH ʊ, UW u;
  B b, CH tʃ, D d, DH ð, F f, G ɡ, HH h, JH dʒ, K k, L l, M m, N n, NG ŋ,
  P p, R r, S s, SH ʃ, T t, TH θ, V v, W w, Y j, Z z, ZH ʒ. Stress 1 → `ˈ`,
  2 → `ˌ`, placed before the syllable's onset (the longest consonant cluster
  before the vowel that is a legal English onset); no mark on one-syllable
  words.
- **Words:** the set's entries whose name is a single word (letters and
  apostrophes) found in the JSON; the first pronunciation is shown.
- **Audio:** `generateWordSoundSrc(word, 'us')` through `createIpaPlayer`.
- UI copy in English; meanings as the set has them.

## Left to the builder

- Session logic as pure functions with tests (build round, check answer
  with homophones, reveal, next, summary, mistakes round), and the ARPAbet
  conversion with tests on known words (thought → θɔt, about → əˈbaʊt,
  question → ˈkwɛstʃən, water → ˈwɔtər, strong → strɔŋ).
- Layout in the `ModePage`/`Panel` patterns of the other drills, mobile and
  dark.
