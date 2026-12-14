// Grammar progress is kept in the browser per topic, like lessons: key `grammar:<topic id>`, one state per exercise set.
import { exerciseResults } from './check'
import type { GrammarCheckResult } from '@/core/contract/grammar'
import type { GrammarTopic, WriteExercise } from '@/grammar/types'

export type ExerciseState = { answers: Record<string, unknown>; checked: boolean }
/** By exercise id. */
export type TopicState = Record<string, ExerciseState>
/** A writing prompt's saved answer, at `answers[promptId]` of a `write` set. */
/** `checkedText` is the text the AI result is for; the learner may have edited `text` since. */
export type WriteAnswer = { text: string; result?: GrammarCheckResult; checkedText?: string; compared?: boolean }

const storageKey = (topicId: string) => `grammar:${topicId}`

/** The saved state of a topic's sets, or {} when nothing (or nothing valid) is saved. */
export function loadTopicState(topicId: string, storage: Storage = localStorage): TopicState {
  try {
    const raw = storage.getItem(storageKey(topicId))
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed as TopicState
  } catch {
    return {}
  }
}

/** Saves one set's state; null removes it and keeps the other sets. */
export function saveExerciseState(topicId: string, exerciseId: string, state: ExerciseState | null, storage: Storage = localStorage): void {
  const all = loadTopicState(topicId, storage)
  if (state) all[exerciseId] = state
  else delete all[exerciseId]
  storage.setItem(storageKey(topicId), JSON.stringify(all))
}

function writeAnswerOf(value: unknown): WriteAnswer | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const answer = value as Partial<WriteAnswer>
  return typeof answer.text === 'string' ? (answer as WriteAnswer) : undefined
}

/** A writing set is done when every prompt has an AI result or was compared with the model answer. */
export function isWriteDone(exercise: WriteExercise, state: ExerciseState | undefined): boolean {
  return exercise.prompts.every((prompt) => {
    const answer = writeAnswerOf(state?.answers[prompt.id])
    return Boolean(answer && (answer.result || answer.compared))
  })
}

/** Sets checked out of all sets, and the right items out of all items of the checked auto-marked sets. */
export function topicProgress(
  topic: GrammarTopic,
  state: TopicState,
): { checked: number; exercises: number; right: number; total: number } {
  let checked = 0
  let right = 0
  let total = 0
  for (const exercise of topic.exercises) {
    const saved = Object.hasOwn(state, exercise.id) ? state[exercise.id] : undefined
    if (exercise.kind === 'write') {
      if (isWriteDone(exercise, saved)) checked++
      continue
    }
    if (!saved?.checked) continue
    checked++
    const results = exerciseResults(exercise, saved.answers ?? {})
    right += results.filter(Boolean).length
    total += results.length
  }
  return { checked, exercises: topic.exercises.length, right, total }
}
