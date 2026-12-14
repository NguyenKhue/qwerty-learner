import type { ExerciseState } from '@/features/grammar/lib/progress'

/** One saved answer, or `fallback` when it was never written. */
export function readAnswer<T>(state: ExerciseState | undefined, key: string, fallback: T): T {
  const value = state?.answers[key]
  return value === undefined ? fallback : (value as T)
}

/** The exercise state with one answer written; the checked flag is kept as it was. */
export function writeAnswer(state: ExerciseState | undefined, key: string, value: unknown): ExerciseState {
  return { answers: { ...state?.answers, [key]: value }, checked: state?.checked ?? false }
}
