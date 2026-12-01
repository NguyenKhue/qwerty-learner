import type { Lesson } from '@/lessons/types'

export type LessonDictEntry = { name: string; trans: string[]; usphone: string; ukphone: string }
export type LessonDictExtras = Record<string, { detail: string; examples: { text: string; trans: string }[] }>

/** The dictionary id of a lesson's vocabulary set: 'technology-skills' → 'lesson-technology-skills'. */
export function lessonSetId(lesson: Lesson): string {
  return `lesson-${lesson.id}`
}

/** The lesson's cards: the phrase as shown, with its Vietnamese meaning and no phonetics. */
export function lessonEntries(lesson: Lesson): LessonDictEntry[] {
  return lesson.vocabulary.map((word) => ({ name: word.text, trans: [word.vi], usphone: '', ukphone: '' }))
}

/** The back of each card: which lesson it comes from, and the example sentence from the lesson. */
export function lessonExtras(lesson: Lesson): LessonDictExtras {
  const detail = `${lesson.title} (${lesson.collection}, ${lesson.date})`
  return Object.fromEntries(lesson.vocabulary.map((word) => [word.text, { detail, examples: [{ text: word.example, trans: '' }] }]))
}
