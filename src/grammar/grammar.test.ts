import { TOPICS, entryById, neighbours, topicById } from '.'
import { GROUPS, SYLLABUS } from './syllabus'
import { describe, expect, it } from 'vitest'

const IDS = [
  'word-order',
  'to-be',
  'present-simple',
  'present-continuous',
  'questions-negatives',
  'there-is-are',
  'plural-countable',
  'articles',
  'pronouns-possessives',
  'quantifiers',
  'other-another',
  'past-simple',
  'past-continuous',
  'present-perfect',
  'used-to',
  'future-forms',
  'prepositions-time-place',
  'comparatives-superlatives',
  'modals',
  'gerund-infinitive',
  'linking-words',
  'time-clauses',
  'question-tags',
  'too-enough-so-such',
  'conditionals-012',
  'passive',
  'relative-clauses',
  'reported-speech',
  'past-perfect',
  'present-perfect-continuous',
  'both-either-neither',
  'conditionals-3-mixed',
  'wish-if-only',
  'modals-deduction',
  'passive-advanced',
  'relative-clauses-advanced',
  'inversion',
  'cleft-sentences',
  'future-continuous-perfect',
  'advanced-linking',
]

describe('grammar syllabus', () => {
  it('has the 40 topics of the design, in order', () => {
    expect(SYLLABUS).toHaveLength(40)
    expect(SYLLABUS.map((entry) => entry.id)).toEqual(IDS)
    expect(SYLLABUS.map((entry) => entry.number)).toEqual(IDS.map((_, index) => index + 1))
  })

  it('uses safe, unique ids and filled titles', () => {
    expect(new Set(SYLLABUS.map((entry) => entry.id)).size).toBe(40)
    for (const entry of SYLLABUS) {
      expect(entry.id).toMatch(/^[a-z0-9-]+$/)
      expect(entry.title.trim()).not.toBe('')
      expect(entry.titleVi.trim()).not.toBe('')
    }
  })

  it('puts every topic in a known group, groups in order', () => {
    const groupIds = GROUPS.map((group) => group.id)
    expect(groupIds).toEqual(['present', 'nouns', 'past-future', 'building', 'b1', 'b2'])
    const order = SYLLABUS.map((entry) => groupIds.indexOf(entry.group))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('registers only topics of the syllabus', () => {
    for (const topic of TOPICS) expect(IDS).toContain(topic.id)
    expect(new Set(TOPICS.map((topic) => topic.id)).size).toBe(TOPICS.length)
  })

  it('finds entries and topics by id', () => {
    expect(entryById('articles')?.number).toBe(8)
    expect(entryById('nope')).toBeUndefined()
    expect(topicById('nope')).toBeUndefined()
  })

  it('links to the previous and next written topic only', () => {
    const written = SYLLABUS.filter((entry) => TOPICS.some((topic) => topic.id === entry.id))
    for (const [index, entry] of written.entries()) {
      const { previous, next } = neighbours(entry.id)
      expect(previous?.id).toBe(written[index - 1]?.id)
      expect(next?.id).toBe(written[index + 1]?.id)
    }
  })
})
