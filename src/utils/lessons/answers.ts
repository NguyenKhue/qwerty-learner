import type { SlideState } from '@/utils/lessons/progress'

/** The answer key for one item of one block on the slide: `b3:2`. */
export function answerKey(blockIndex: number, itemIndex: number): string {
  return `b${blockIndex}:${itemIndex}`
}

/** One saved answer, or `fallback` when it was never written. */
export function readAnswer<T>(state: SlideState | undefined, key: string, fallback: T): T {
  const value = state?.answers[key]
  return value === undefined ? fallback : (value as T)
}

/** The slide state with one answer written; the checked flag is kept as it was. */
export function writeAnswer(state: SlideState | undefined, key: string, value: unknown): SlideState {
  return { answers: { ...state?.answers, [key]: value }, checked: state?.checked ?? false }
}

/** The slide state with every exercise marked. */
export function checkedState(state: SlideState | undefined): SlideState {
  return { answers: { ...state?.answers }, checked: true }
}
