import type { BlockKind, Lesson } from '@/lessons/types'

export type SlideState = { answers: Record<string, unknown>; checked: boolean }
export type LessonState = Record<string, SlideState> // by slide id

/** The blocks that count as exercises on a slide. */
export const EXERCISE_KINDS: BlockKind[] = ['gap-text', 'tick', 'categorize', 'yes-no', 'questions']

const storageKey = (lessonId: string) => `lesson:${lessonId}`

/** The saved state of a lesson's slides, or {} when nothing (or nothing valid) is saved. */
export function loadLessonState(lessonId: string, storage: Storage = localStorage): LessonState {
  try {
    const raw = storage.getItem(storageKey(lessonId))
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed as LessonState
  } catch {
    return {}
  }
}

/** Saves one slide's state; null removes it and keeps the other slides. */
export function saveSlideState(lessonId: string, slideId: string, state: SlideState | null, storage: Storage = localStorage): void {
  const all = loadLessonState(lessonId, storage)
  if (state) all[slideId] = state
  else delete all[slideId]
  storage.setItem(storageKey(lessonId), JSON.stringify(all))
}

/** How many slides with an exercise block are checked, out of how many have one. */
export function checkedCount(lesson: Lesson, state: LessonState): { checked: number; exercises: number } {
  let checked = 0
  let exercises = 0
  for (const slide of lesson.slides) {
    if (!slide.blocks.some((block) => EXERCISE_KINDS.includes(block.kind))) continue
    exercises++
    if (state[slide.id]?.checked) checked++
  }
  return { checked, exercises }
}
