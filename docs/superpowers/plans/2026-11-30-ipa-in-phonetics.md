# Tappable IPA in Phonetics Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every chart symbol in a word's phonetic (typing screen, flashcard, set word card) can be tapped to hear the sound and read its tip in a popover.

**Architecture:** A pure splitter (`src/utils/ipa/phoneticTokens.ts`) turns a set's phonetic text into plain text and sound tokens mapped to chart symbols. One component (`src/components/IpaPhonetic`) renders the tokens as buttons with a popover and plays the sound through `createIpaPlayer`. Three call sites swap their plain phonetic text for it; `/ipa?sound=` scrolls to a row.

**Tech Stack:** React 18, Tailwind 3.3, vitest.

**Spec:** `docs/superpowers/specs/2026-11-30-ipa-in-phonetics-design.md`

## Global Constraints

- The phonetic text shown does not change; only the matched symbols become buttons.
- Symbol buttons never take focus on mouse down (Space/Enter stay with typing and card hotkeys).
- The popover closes on Esc, outside click or any key, without swallowing that key.
- "Open in IPA chart" opens `/ipa?sound=<symbol>` in a new tab.
- UI copy English, sentence case.

## Review Focus

- A phonetic that is junk (CJK notes, "NoPhoneticSymbolUS", the word itself): whole line plain, no buttons.
- Two variants in one phonetic (`ðə; ði`, `kənˈsəʊl , ˈkɒnsəʊl`): both split, separators plain.
- Pressing Space on the flashcard right after tapping a symbol: the card flips, the popover closes.
- Typing a letter while the popover is open: the letter counts, the popover closes.
- Popover near the right edge on a 375 px screen: stays inside the viewport.

---

### Task 1: Phonetic splitter (main session)

**Files:** `src/utils/ipa/phoneticTokens.ts` (+ test)

**Produces:**

```ts
export type PhoneticToken =
  | { kind: 'text'; text: string }
  | { kind: 'sound'; text: string; symbol: string; note: string | null }
export function splitPhonetic(phonetic: string, word?: string): PhoneticToken[]
```

- [ ] Tests on real set strings: `ˈkwɛstʃən`, `aɪˈdentɪfaɪ` (e→ɛ note), `rɪˈvjuː` (uː→u), `ˈstætʃɚ` (ɚ→ə, /ər/ note), `kɒstɪˈfɛktɪv` (British ɒ), `ˋpærəsaIt` (I→ɪ, aI→aɪ), `əˈproʊʧ` (ʧ), `ðə; ði`, junk → one text token.

### Task 2: Popover component and call sites (opencode)

**Files:** `src/components/IpaPhonetic/index.tsx`, `src/pages/Typing/components/WordPanel/components/Phonetic/index.tsx`, `src/pages/Study/StudySession.tsx`, `src/pages/MySets/SetDetail/WordCard.tsx`, `src/pages/Ipa/index.tsx` (`?sound=` scroll + highlight).

- [ ] `yarn test`, `yarn lint`, `npx tsc --noEmit` (4 known errors); browser check of the Review Focus lines; commit.
