# Sound Pairs Drill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A minimal-pairs listening drill at `/ipa/pairs` for the contrasts Vietnamese speakers confuse.

**Architecture:** Hand-written data in `src/resources/soundPairs.ts` (done). Pure session logic in `src/utils/soundPairs/session.ts`, recent per-contrast accuracy in `src/utils/soundPairs/history.ts` stored with `atomWithStorage`. Page `src/pages/Ipa/Pairs/` with Setup, Run and Result screens modeled on `src/pages/Quiz`. Audio through `createIpaPlayer` and `generateWordSoundSrc(word, 'us')`.

**Tech Stack:** React 18, jotai, react-hotkeys-hook, Tailwind 3.3 (no `/15` opacity), vitest (`.test.ts` only, jsdom).

**Spec:** `docs/superpowers/specs/2026-11-30-sound-pairs-design.md`

## Global Constraints

- UI copy in English, sentence case; contrast tips (already in the data) are Vietnamese.
- Lengths: 10 or 20 questions. Recent accuracy keeps the last 20 answers per contrast.
- Answer buttons keep the pair's order: `a` left / key 1, `b` right / key 2.
- Keys: 1/2 answer, Space or R replay, Enter next (Enter/Space on a focused button activates that button, as in `QuizRun`).
- Never set `crossOrigin` on audio; reuse `createIpaPlayer`.

## Review Focus

- Fewer pairs selected than the length (e.g. one contrast with 6 pairs, length 20): the round repeats pairs rather than coming up short, never the same pair twice in a row.
- Audio fails for the current word: "Couldn't load this word" with Skip; a skipped question is not in the score or history.
- Answering twice (double click, key repeat) records one answer.
- No contrast selected: Start is replaced by a hint "Choose at least one contrast".
- `?contrast=<id>` with an unknown id: falls back to the saved/default selection.

---

### Task 1: Session logic

**Files:** Create `src/utils/soundPairs/session.ts`, `src/utils/soundPairs/session.test.ts`

**Produces:**

```ts
export type PairQuestion = { pair: SoundPair; answer: 'a' | 'b' }
export type PairResult = { question: PairQuestion; correct: boolean }
export type PairSession = { questions: PairQuestion[]; index: number; picked: 'a' | 'b' | null; results: PairResult[] }
export function buildRound(pairs: SoundPair[], length: number, random?: () => number): PairQuestion[]
export function createPairSession(questions: PairQuestion[]): PairSession
export function currentPairQuestion(s: PairSession): PairQuestion | undefined
export function isPairSessionDone(s: PairSession): boolean
export function pick(s: PairSession, side: 'a' | 'b'): PairSession // ignored if done or already picked
export function skip(s: PairSession): PairSession // moves on without a result; ignored if already picked
export function nextPair(s: PairSession): PairSession // ignored until picked
export function pairSummary(s: PairSession): {
  total: number
  correct: number
  byContrast: Array<{ contrast: string; correct: number; total: number }>
  missed: SoundPair[]
}
```

- [ ] Tests: `buildRound` returns `length` questions; with fewer pairs than length it repeats them and never puts the same pair twice in a row (when ≥2 pairs); answer side uses `random`; empty pairs → `[]`. `pick` records once (second pick ignored); `skip` adds no result; `nextPair` before a pick does nothing; `pairSummary` counts per contrast in `SOUND_CONTRASTS` order and lists distinct missed pairs.
- [ ] `yarn vitest run src/utils/soundPairs` FAIL → implement → PASS.

### Task 2: Recent accuracy

**Files:** Create `src/utils/soundPairs/history.ts`, `history.test.ts`; Create `src/store/soundPairs.ts`

**Produces:**

```ts
export type PairHistory = Record<string, boolean[]> // newest last, at most 20 per contrast
export function recordAnswers(h: PairHistory, results: Array<{ contrast: string; correct: boolean }>): PairHistory
export function accuracy(h: PairHistory, contrast: string): number | null // null when no answers
// store
export const soundPairsHistoryAtom = atomWithStorage<PairHistory>('soundPairsHistory', {})
export const soundPairsContrastsAtom = atomWithStorage<string[] | null>('soundPairsContrasts', null) // null = all, [] = none
export const soundPairsLengthAtom = atomWithStorage<number>('soundPairsLength', 10)
```

- [ ] Tests: caps at 20 keeping the newest; accuracy rounds to a whole percent; unknown contrast → null; does not mutate input.

### Task 3: Screens, route, links

**Files:** Create `src/pages/Ipa/Pairs/index.tsx`, `Setup.tsx`, `Run.tsx`, `Result.tsx`; Modify `src/index.tsx` (lazy route `/ipa/pairs`), `src/pages/Ipa/index.tsx` (header button "Practice pairs" → `/ipa/pairs`; on rows where `contrastForSymbol(symbol)` exists, a small "Practice" link → `/ipa/pairs?contrast=<id>`).

- Setup (`ModePage` title "Sound pairs", subtitle "Hear a word, pick which one it was.", `onBack` → `/ipa`): contrast chips as `aria-pressed` buttons with `label` and recent accuracy (`—` when none; `text-destructive` under 70%), "All"/"None" ghost buttons, length 10/20 like Quiz Setup, Start.
- Run: progress like `QuizRun`; big round Replay button (plays on mount and on each new question); two answer buttons with word + `/ipa/` + `Keycap`; after a pick: correct/wrong colors like QuizRun, the line `It was "<word>"` when wrong, the contrast tip, "Hear both" (plays a then b: start b on a's `ended`), Next. Audio failure → `Couldn't load this word` + Skip button. Exit button like QuizRun (no confirm needed: nothing is saved mid-round).
- Result: `correct / total`, per-contrast rows, "Practice mistakes" (round of missed pairs, length = missed count) when any, "New round", "Back to chart". History is recorded once when the round finishes.
- [ ] `yarn test`, `yarn lint`, `npx tsc --noEmit` (4 pre-existing errors in mixpanel.ts/trackEvent.ts are known) — no new errors.
- [ ] Browser check, commit.
