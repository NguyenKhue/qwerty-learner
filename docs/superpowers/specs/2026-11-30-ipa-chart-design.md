# IPA chart page — short design

## Intent

A reference page for the sounds of American English, modeled on
vocabulary.com's IPA page: each symbol shows its example words, and a click
plays the sound on its own. The learner uses it to read the phonetics the
app already shows (`usphone`/`ukphone` on the typing screen and cards) and
to hear what each symbol sounds like.

## Goals

- One page at `/ipa` with three groups: consonants (24), vowels (15,
  including the diphthongs eɪ, oʊ, aɪ, aʊ, ɔɪ), less common sounds (2).
  41 rows in total, General American.
- Each row: the symbol, example words with the letters that make the sound
  highlighted, a play button for the sound itself.
- Clicking an example word plays the whole word through the existing
  Youdao pronunciation (US).
- Each row also has a short tip in Vietnamese for Vietnamese learners: how
  to make the sound, and the Vietnamese sound it is usually confused with.
  Sounds Vietnamese lacks or that Vietnamese speakers commonly get wrong
  (θ, ð, ʃ, ʒ, z, dʒ, tʃ, æ, ɪ, ʊ, ə, r, final consonants…) carry a "Khó"
  (hard) badge, and a toggle filters the chart to those sounds.
- If a sound fails to load, show a short inline notice on that row
  ("Couldn't load this sound"). No fallback source.
- A nav entry "IPA" in the sidebar (not in the mobile tab bar; it goes in
  the "More" list like Sentences and Dictation).

## Non-goals

- No quiz, drill, recording or scoring.
- No linking symbols to words in the learner's dictionaries (the
  dictionaries' phonetic notation is inconsistent; a later piece).
- No British IPA.
- No downloaded audio in the repo: nothing from vocabulary.com is
  committed except the links.

## Approaches considered

- **A. Chart only, word audio only** — no per-sound audio. Rejected: hearing
  the sound alone is the point of the reference page.
- **B. Wikimedia Commons per-sound audio (CC BY-SA)** — open licence, but no
  files for the 5 diphthongs and the recordings are cardinal sounds, not
  General American.
- **C. Link vocabulary.com's audio files directly (picked)** — the full
  41-sound General American set; the app stores only the URLs, the same way
  it already links Youdao. Trade-offs: needs network, links break if they
  rename a file (the learner said that's acceptable with a failure notice),
  and their terms may not allow reuse; the app runs locally for personal use.

## Decided

- Data: a static TS module `src/resources/ipa.ts` with the 41 rows
  (group, symbol, examples with highlighted spans, audio URL), extracted
  from the page on 2026-11-30. ʌ and ə share one audio file, as on the source.
- Playback: a plain `HTMLAudioElement` without `crossOrigin` (the CDN sends
  no CORS headers; Youdao's `crossOrigin = 'anonymous'` path would fail).
  One sound plays at a time; starting another stops the current one.
- Page chrome is in English like the rest of the app; the tips are in
  Vietnamese, because they are written for Vietnamese speakers. Tips and
  the "hard" flags are written for this app, not copied from the source.
- A short credit line under the chart: sounds from vocabulary.com, with a
  link.

## Left to the builder

- Layout within the existing design system (`ModePage`/`Panel`, `PageHeader`,
  `ui/table` or a card grid), mobile and dark mode.
- Unit tests for the data module (41 rows, every URL https and .mp3,
  highlighted spans parse) and for the failure notice.
