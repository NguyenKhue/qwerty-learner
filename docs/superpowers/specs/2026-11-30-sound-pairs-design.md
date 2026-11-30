# Sound pairs drill — design

## Intent

The IPA chart (2026-11-30) shows what each sound is. This drill trains the
ear to tell apart the sounds Vietnamese speakers confuse: the app says one
word of a minimal pair ("ship" or "sheep") and the learner picks which one
they heard. Hearing the difference comes before saying it.

## Goals

- A drill at `/ipa/pairs`, reached from the IPA chart ("Practice pairs"
  button in the header) and from a "Practice" link on each hard sound's row
  that has a contrast (opens the drill with that contrast selected).
- Contrasts written for Vietnamese speakers, about 14, each with 6–10
  common minimal pairs (about 110 pairs in total), for example:
  i–ɪ (sheep/ship), æ–ɛ (bad/bed), u–ʊ (fool/full), ʌ–ɑ (cut/cot),
  θ–s (think/sink), θ–t (three/tree), ð–d (they/day), ʃ–s (ship/sip),
  tʃ–ʃ (chip/ship), r–l (right/light), final s–z (ice/eyes),
  final t–d (bet/bed), final p–b (cap/cab), final consonant–none (bike/buy).
- Setup: choose contrasts (chips, multi-select; default = all) and a length
  (10 or 20). Each chip shows the learner's recent accuracy for that
  contrast, so weak ones stand out.
- Question: the word plays automatically; two large answer buttons with the
  word and its IPA; Replay. Keys: 1/2 to answer, Space or R to replay,
  Enter for next.
- After an answer: right/wrong, and "Hear both" plays the two words one
  after the other so the learner can compare.
- Result: score, accuracy per contrast in this round, "Practice mistakes"
  (a new round of the missed pairs) and "New round".
- If a word's audio fails, the question says so and offers Skip; a skipped
  question doesn't count.

## Non-goals

- No speaking or recording, no speech recognition.
- No pairs generated from the learner's dictionaries (their phonetic
  notation is inconsistent).
- No flashcard scheduling (SRS) and no data-server tables.

## Approaches considered

- **A. A separate drill with rounds, like Quiz (picked).** Setup, run,
  result; reuses Quiz's patterns (session reducer, hotkeys, result screen).
  Gives a score and repeat-the-mistakes, which is what makes drilling work.
- **B. Pairs inline on the IPA chart rows.** Cheapest, but no rounds,
  score or repetition, so it's a demo rather than practice.
- **C. Pairs taken automatically from the dictionaries.** More words, but
  the dictionaries' IPA is inconsistent and 30% of words have none; the
  curated list is small and reliable.

## Decided

- Data: `src/resources/soundPairs.ts`: contrasts `{ id, a, b, label, tip }`
  and pairs `{ contrast, a: { word, ipa }, b: { word, ipa } }`, hand-written
  for this app.
- Audio: the existing Youdao US word audio (`generateWordSoundSrc(word,
'us')`), played through the IPA page's player (`createIpaPlayer`).
- Each question picks a pair and one side of it at random; the answer
  buttons keep the pair's order (a left, b right) so position gives nothing
  away.
- Recent accuracy per contrast (the last 20 answers) is kept in
  localStorage (`atomWithStorage`), not on the data server.
- Page chrome in English like the rest of the app; contrast tips in
  Vietnamese.

## Left to the builder

- Session logic as pure functions with tests (build round, answer, next,
  skip, summary, mistakes round), like `src/utils/quiz/session.ts`.
- Layout inside the existing `ModePage`/`Panel` patterns, mobile and dark.
