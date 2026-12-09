// A grammar topic is typed data: theory, examples, common mistakes and exercises, rendered by the topic page.
// See docs/grammar.md for how a topic is written and checked.

export type GrammarLevel = 'A1' | 'A2' | 'A2–B1' | 'B1' | 'B2'

export type GrammarGroup = { id: string; title: string; titleVi: string }

/** One row of the syllabus: what the list page shows, written or not. The id keys the saved progress: keep it stable. */
export type SyllabusEntry = { id: string; number: number; group: string; level: GrammarLevel; title: string; titleVi: string }

/** An English sentence with its Vietnamese meaning; `note` (Vietnamese) says what to look at. */
export type Example = { en: string; vi: string; note?: string }

export type TheorySection = {
  heading: string
  /** Vietnamese; a blank line starts a paragraph, `**bold**` for bold */
  text: string
  table?: { columns: string[]; rows: string[][] }
  examples?: Example[]
}

type ExerciseBase = {
  /** Stable: it keys the saved answers */
  id: string
  title: string
  /** Vietnamese */
  instruction: string
  /** The contracted form is what is tested: contractions are not expanded for any item of the set */
  exact?: boolean
}

/** `say`: a word or line the learner can listen to before choosing (read by the browser's voice) */
export type ChooseItem = { text: string; options: string[]; answer: number; explain?: string; say?: string }
/** `text` holds the gaps as `[answer]` or `[answer|other answer]`; `cue` is shown after the gap, e.g. `(go)` */
export type GapItem = { text: string; cue?: string; explain?: string; exact?: boolean }
/** `commas`: the comma is what the item tests (non-defining clauses), so a missing comma is wrong */
export type FixItem = { wrong: string; answers: string[]; explain?: string; exact?: boolean; commas?: boolean }
export type TransformItem = { text: string; cue: string; answers: string[]; explain?: string; exact?: boolean; commas?: boolean }
/** `words` in the right order (shuffled for display); `answers[0]` is `words.join(' ')`, others are also right */
export type OrderItem = { words: string[]; answers: string[]; explain?: string }
/** `task` in Vietnamese; `target` names the structure to use, e.g. "present simple"; `model` is a model answer */
export type WritePrompt = { id: string; task: string; target: string; model: string }

export type Exercise = ExerciseBase &
  (
    | { kind: 'choose'; items: ChooseItem[] }
    | { kind: 'gap'; items: GapItem[] }
    | { kind: 'fix'; items: FixItem[] }
    | { kind: 'transform'; items: TransformItem[] }
    | { kind: 'order'; items: OrderItem[] }
    | { kind: 'write'; prompts: WritePrompt[] }
  )

export type ExerciseKind = Exercise['kind']

/** The exercises marked by the app; `write` is checked by the AI agent instead. */
export type AutoExercise = Exclude<Exercise, { kind: 'write' }>
export type WriteExercise = Extract<Exercise, { kind: 'write' }>

export type GrammarTopic = {
  /** One of the syllabus ids */
  id: string
  /** Vietnamese, one line */
  summary: string
  theory: TheorySection[]
  examples: Example[]
  mistakes: { wrong: string; right: string; why: string }[]
  exercises: Exercise[]
  references: { label: string; url: string }[]
  /** American IPA (connected speech) for every example line, keyed by the exact English line */
  ipa: Record<string, string>
}
