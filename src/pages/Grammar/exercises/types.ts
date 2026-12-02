import type { ExerciseState } from '@/utils/grammar/progress'

/** What every exercise set component gets: its typed exercise, the saved state and a way to replace it. */
export type ExerciseProps<E> = {
  exercise: E
  state: ExerciseState | undefined
  onState: (next: ExerciseState | null) => void
}
