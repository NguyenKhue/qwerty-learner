# Tappable IPA in phonetics — design

## Intent

Connect the IPA chart to daily study. While typing or reviewing a card, the
learner taps a symbol in the word's phonetic (`[ˈkwɛstʃən]` → `tʃ`) and
hears that sound with its Vietnamese tip, without leaving the screen. It is
the fourth IPA piece after the chart, the sound pairs drill and the Read
IPA drill.

## Goals

- In the typing screen's phonetic line (AmE and BrE), the flashcard's
  phonetic and the set word card's phonetic, every symbol that matches a
  row of the IPA chart is a button. Stress marks, brackets, spaces and
  other characters stay plain text.
- Tapping a symbol plays the chart's recording and opens a small popover
  under it: the chart symbol, a replay button, the "Khó" badge when the
  sound is hard, the Vietnamese tip, the examples, and "Open in IPA chart"
  (a new tab, so the typing chapter or the card session is kept).
- When the set writes the sound differently from the chart, a line says so:
  "This set writes /iː/; the chart writes /i/". For British-only symbols
  (`ɒ`, `əʊ`): "/ɒ/ is British; the nearest American sound is /ɑ/".
- The popover closes on Esc, a click outside, or any key press. A key that
  closes it still does its normal job (the letter is typed, Space flips the
  card).
- A sound that fails to load shows "Couldn't load this sound", as on the
  chart.
- `/ipa?sound=<symbol>` scrolls to that row and highlights it briefly.

## Non-goals

- No CMUdict on these screens and no change to the phonetic text shown.
- No hotkey to open a symbol; it is a mouse/touch action.
- Not in the Read IPA drill, the dashboard or the editors.

## Approaches considered

- **A. Tappable symbols with an in-place popover (picked).** Keeps the
  set's phonetic as it is, loads nothing more, one tap to hear a sound.
- **B. A "Sounds in this word" button opening a side panel.** Shows every
  sound at once, but takes more room and two taps per sound.
- **C. Replace the phonetic by CMUdict IPA, then make it tappable.**
  Always matches the chart, but loads 3.5 MB on the typing screen, changes
  what the learner reads and drops British phonetics.

## Decided

- **Splitting a phonetic** (`src/utils/ipa/phoneticTokens.ts`, pure, tested
  on real strings from the sets): longest match first against the chart's
  symbols and these spellings: `ʧ t͡ʃ`→tʃ, `ʤ`→dʒ, `iː`→i, `uː`→u,
  `ɑː α`→ɑ, `ɔː`→ɔ, `e ε`→ɛ (but `eɪ ei` → eɪ), `ai aI`→aɪ, `au aᴜ`→aʊ,
  `ɔi`→ɔɪ, `ou`→oʊ, `I`→ɪ, `ᴜ`→ʊ, `ә` (Cyrillic)→ə, `ɡ`→g, `ɹ`→r,
  `ɚ ɝ ɜː ɜ`→ə (note: the chart writes /ər/), British `ɒ`→ɑ and
  `əʊ əu`→oʊ (note: British). Length marks `ː ˑ :` after a vowel belong to
  it; stress marks (`ˈ ˌ ' ˋ \``) are plain.
- **Garbage guard:** when a phonetic contains a letter that is neither a
  known symbol nor part of one (CJK, `c`, `q`, `y`, capitals other than
  `I`, as in "NoPhoneticSymbolUS" or a phonetic that is just the word),
  the whole phonetic stays plain text.
- **No stolen focus:** the symbol buttons do not take focus on mouse down,
  so Space and Enter keep working for typing and the card hotkeys (the
  chapter-button bug of 387256c6 came from a focused button).
- **One component** (`src/components/IpaPhonetic`) renders a phonetic
  string with its buttons and popover, used by the typing `Phonetic`,
  `StudySession` and `WordCard`. Audio through `createIpaPlayer`.
- UI copy English; tips as the chart has them.

## Left to the builder

- Popover placement (under the symbol, kept inside the viewport on mobile),
  dark mode, and the chart row highlight.
