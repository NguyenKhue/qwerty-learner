import { SYLLABUS } from './syllabus'
import { presentContinuous } from './topics/present-continuous'
import { presentSimple } from './topics/present-simple'
import { questionsNegatives } from './topics/questions-negatives'
import { toBe } from './topics/to-be'
import { wordOrder } from './topics/word-order'
import type { GrammarTopic, SyllabusEntry } from './types'

export { GROUPS, SYLLABUS } from './syllabus'

/** The written topics; a syllabus entry without one shows as "Coming soon". */
export const TOPICS: GrammarTopic[] = [wordOrder, toBe, presentSimple, presentContinuous, questionsNegatives]

export function topicById(id: string): GrammarTopic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}

export function entryById(id: string): SyllabusEntry | undefined {
  return SYLLABUS.find((entry) => entry.id === id)
}

/** The written topics just before and after this one in the syllabus order. */
export function neighbours(id: string): { previous?: SyllabusEntry; next?: SyllabusEntry } {
  const written = SYLLABUS.filter((entry) => topicById(entry.id))
  const index = written.findIndex((entry) => entry.id === id)
  if (index < 0) return {}
  return { previous: written[index - 1], next: written[index + 1] }
}
