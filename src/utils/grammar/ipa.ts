import type { GrammarTopic } from '@/grammar/types'

/** The English lines of a topic that have IPA: the theory sections' examples, then the Examples part, once each. */
export function topicLines(topic: GrammarTopic): string[] {
  const lines = [...topic.theory.flatMap((section) => section.examples ?? []), ...topic.examples].map((example) => example.en)
  return [...new Set(lines)].filter((line) => line.trim() !== '')
}
