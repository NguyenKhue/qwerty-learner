# Typing: Recall mode

## Why

Typing today trains the fingers, not memory. In dictation mode ("Hide all") every correct letter appears as it is typed
and a wrong letter clears the word, so the learner can probe the word letter by letter. The word is spoken as soon as it
appears, the IPA is shown, and the words come in fixed chapters of 20 in set order. The learner wants Typing to make them
**recall** a word they have already studied, from its Vietnamese meaning, and type all of it from memory.

## Goals

- See only the meaning, type the whole word, then get the verdict. No letter-by-letter feedback, no audio or IPA before
  the answer.
- Ask only words the learner has studied (they have a card), the most urgent first.
- Feed the result back into the flashcard schedule, so a word missed here comes back sooner.
- Keep the typing practice: a missed word is typed correctly again.

## Non-goals

- Changing the existing Typing page or its chapter flow. Its letter-by-letter engine stays as it is.
- New words (no card yet). They belong to Flashcards.
- Accepting near misses: one wrong letter is wrong.

## Approaches considered

- **A. Patch the Typing page** (studied-words source + a "Recall" switch). Rejected: the typing engine is built around
  checking each letter; checking the whole word means deep changes that could break normal typing.
- **B. A separate Recall mode under Typing** (chosen by the learner). New screens, reuses sets, cards and the quiz grading;
  the old engine is untouched.
- **C. One preset button on Typing** (hide word, mute, hide IPA, studied words). Rejected: still letter-by-letter, so it
  does not make the learner recall.

## Design

**Where.** Route `/typing/recall`, for the current set. The Typing page gets a "Recall" button next to its switches; the
nav item "Typing" stays highlighted (its base is `/typing`). Shaped like Quiz: a setup screen, a run, a result screen.

**Setup.**

- Number of questions: 10 / 20 / All (same control as Quiz).
- Counts: "N due · M studied". Studied = the set's words that have a card (`useCardProgress`).
- Start is disabled with a hint ("study some with Flashcards first") when no word is studied.

**Which words.** Due cards first, oldest due first. Then the other studied words, in random order, until the length is
reached. Each word is asked once per run.

**A question.**

- Shows the meanings (`trans`, one per line) and the part of speech. Any occurrence of the word itself in a meaning is
  masked as `____`. Matching is case-insensitive and covers the word followed by letters (`crucial`, `crucially`), so
  "(carbon footprint)" becomes "(carbon \_\_\_\_)".
- One text field, autofocus. Enter checks.
- Optional **Hint** (button or Tab): shows the first letter and the number of letters (`f _ _ _ _ _ _ _ _`). Using it
  marks the answer as hinted.

**Checking.** Trim and ignore case; everything else must match exactly (spaces in a phrase, hyphens). Then show:

- the verdict, the word with the letters that differ marked, the learner's answer;
- the word spoken (existing pronunciation hook), US IPA, and the first example with its Vietnamese meaning if the word
  has one.

**After a miss.** The learner types the correct word twice in the same field, with the word shown, before going on
(Esc skips). This keeps the muscle-memory part of Typing.

**Grading the schedule.** Through the existing `cards.reviewQuiz`, the same rule as Quiz:

- wrong → Again (the card goes back to learning);
- right without hint on a due card → Good;
- right on a card that is not due, or right with a hint → nothing written.

**Result screen.** Score, the missed words (word + meaning), buttons "Practise misses again" (a run over the missed words)
and "New round".

**Keys.** Enter checks / goes on, Tab hint, Esc skips the retype. The field keeps focus throughout.

## Constraints

- Works for every set with meanings; built-in sets with Chinese meanings work the same way.
- No change to the data server: cards are read with `cards.byDict` and written with `cards.reviewQuiz`.
- Session logic (word order, masking, checking, diff, grading choice) lives in pure functions under `src/utils/recall/`
  with unit tests; the pages stay thin.

## Left to the builder

- Exact layout and wording of the screens, following the Quiz pages and the app's design system.
- How the letter diff is drawn.
- Whether the setup remembers the length (Quiz does, with `atomWithStorage`).
