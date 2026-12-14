import { TOPICS, entryById, neighbours, topicById } from '.'
import { GROUPS, SYLLABUS } from './syllabus'
import type { AutoExercise } from './types'
import { exerciseResults, isRightSentence, itemKey } from '@/features/grammar/lib/check'
import { parseGapText } from '@/utils/lessons/check'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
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
  'find-make-keep',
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
  it('has the 41 topics of the design, in order', () => {
    expect(SYLLABUS).toHaveLength(41)
    expect(SYLLABUS.map((entry) => entry.id)).toEqual(IDS)
    expect(SYLLABUS.map((entry) => entry.number)).toEqual(IDS.map((_, index) => index + 1))
  })

  it('uses safe, unique ids and filled titles', () => {
    expect(new Set(SYLLABUS.map((entry) => entry.id)).size).toBe(41)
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

describe.each(TOPICS.map((topic) => [topic.id, topic] as const))('topic %s', (_, topic) => {
  const scored = topic.exercises.filter((exercise): exercise is AutoExercise => exercise.kind !== 'write')

  it('has every part, in the sizes of the design', () => {
    expect(topic.summary.trim()).not.toBe('')
    expect(topic.theory.length).toBeGreaterThanOrEqual(2)
    expect(topic.theory.length).toBeLessThanOrEqual(5)
    expect(topic.examples.length).toBeGreaterThanOrEqual(8)
    expect(topic.examples.length).toBeLessThanOrEqual(12)
    expect(topic.mistakes.length).toBeGreaterThanOrEqual(3)
    expect(topic.mistakes.length).toBeLessThanOrEqual(6)
    expect(topic.exercises.length).toBeGreaterThanOrEqual(4)
    expect(topic.exercises.length).toBeLessThanOrEqual(6)
    expect(topic.references.length).toBeGreaterThanOrEqual(2)
    for (const reference of topic.references) expect(reference.url).toMatch(/^https:\/\//)
    for (const section of topic.theory) {
      expect(section.heading.trim()).not.toBe('')
      expect(section.text.trim()).not.toBe('')
      for (const row of section.table?.rows ?? []) expect(row).toHaveLength(section.table?.columns.length ?? 0)
    }
  })

  it('marks emphasis the way the text renderer reads it: **bold** or _italic_, never a lone *', () => {
    expect(JSON.stringify({ ...topic, ipa: undefined }).match(/(?<!\*)\*(?!\*)[^*]{0,40}/g) ?? []).toEqual([])
  })

  it('uses unique, safe exercise and prompt ids', () => {
    const ids = topic.exercises.map((exercise) => exercise.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
    const prompts = topic.exercises.flatMap((exercise) => (exercise.kind === 'write' ? exercise.prompts.map((p) => p.id) : []))
    expect(new Set(prompts).size).toBe(prompts.length)
  })

  it('ends with a writing set of 2 or 3 prompts', () => {
    const last = topic.exercises[topic.exercises.length - 1]
    expect(last.kind).toBe('write')
    if (last.kind === 'write') {
      expect(last.prompts.length).toBeGreaterThanOrEqual(2)
      expect(last.prompts.length).toBeLessThanOrEqual(3)
      for (const prompt of last.prompts) expect(prompt.model.trim()).not.toBe('')
    }
  })

  it('has well-formed items with one clear answer', () => {
    for (const exercise of scored) {
      expect(exercise.items.length, exercise.id).toBeGreaterThanOrEqual(6)
      expect(exercise.items.length, exercise.id).toBeLessThanOrEqual(10)
      if (exercise.kind === 'choose') {
        for (const item of exercise.items) {
          expect(item.answer, item.text).toBeGreaterThanOrEqual(0)
          expect(item.answer, item.text).toBeLessThan(item.options.length)
          expect(new Set(item.options.map((option) => option.toLowerCase())).size, item.text).toBe(item.options.length)
        }
      }
      if (exercise.kind === 'gap') {
        for (const item of exercise.items) {
          const gaps = parseGapText(item.text).filter((part) => part.kind === 'gap')
          expect(gaps.length, item.text).toBeGreaterThan(0)
          for (const gap of gaps) if (gap.kind === 'gap') expect(gap.answers.length, item.text).toBeGreaterThan(0)
        }
      }
      if (exercise.kind === 'fix') {
        for (const item of exercise.items) {
          expect(item.answers.length, item.wrong).toBeGreaterThan(0)
          expect(isRightSentence(item.wrong, item.answers, item.exact ?? exercise.exact, item.commas), item.wrong).toBe(false)
        }
      }
      if (exercise.kind === 'transform') {
        for (const item of exercise.items) {
          expect(item.answers.length, item.text).toBeGreaterThan(0)
          expect(item.cue.trim(), item.text).not.toBe('')
        }
      }
      if (exercise.kind === 'order') {
        for (const item of exercise.items) expect(item.answers[0], item.words.join(' ')).toBe(item.words.join(' '))
      }
    }
  })

  it('makes the learner produce language in at least half of the scored items', () => {
    const count = (exercise: (typeof scored)[number]) =>
      exercise.kind === 'gap'
        ? exercise.items.reduce((sum, item) => sum + parseGapText(item.text).filter((part) => part.kind === 'gap').length, 0)
        : exercise.items.length
    const all = scored.reduce((sum, exercise) => sum + count(exercise), 0)
    const produced = scored.filter((exercise) => exercise.kind !== 'choose').reduce((sum, exercise) => sum + count(exercise), 0)
    expect(produced * 2).toBeGreaterThanOrEqual(all)
  })

  if (topic.id === 'question-tags') {
    it('marks the tag items exact', () => {
      for (const exercise of scored) {
        if (exercise.kind === 'choose' || exercise.kind === 'order') continue
        for (const item of exercise.items) expect(item.exact ?? exercise.exact, JSON.stringify(item)).toBe(true)
      }
    })
  }
})

describe('content regressions from the final review', () => {
  /** Whether typing `typed` into the first gap of the gap item whose text contains `text` is marked right. */
  const gapAccepts = (topicId: string, text: string, typed: string): boolean => {
    const topic = topicById(topicId)
    for (const exercise of topic?.exercises ?? []) {
      if (exercise.kind !== 'gap') continue
      const index = exercise.items.findIndex((item) => item.text.includes(text))
      if (index >= 0) return exerciseResults(exercise, { [itemKey(index, 0)]: typed })[index]
    }
    throw new Error(`no gap item with "${text}" in ${topicId}`)
  }

  it('shows the verb sleep outside the gap', () => {
    expect(gapAccepts('conditionals-012', 'drink coffee at night', "can't")).toBe(true)
  })

  it('accepts the present continuous and will for a party plan', () => {
    expect(gapAccepts('future-forms', 'to the party on Friday', 'Are you coming')).toBe(true)
    expect(gapAccepts('future-forms', 'to the party on Friday', 'Will you come')).toBe(true)
    expect(gapAccepts('future-forms', 'to the party on Friday', 'Are you going to come')).toBe(true)
  })

  it('accepts despite and in spite of in both linker gaps', () => {
    expect(gapAccepts('advanced-linking', 'the noise, the baby slept well', 'In spite of')).toBe(true)
    expect(gapAccepts('advanced-linking', 'her headache', 'despite')).toBe(true)
  })

  it('accepts must kept in reported speech, as the theory allows', () => {
    expect(gapAccepts('reported-speech', 'Mary said she', 'must')).toBe(true)
    expect(gapAccepts('reported-speech', 'Mary said she', 'had to')).toBe(true)
  })

  it('keeps the commas of non-defining relative clauses in the transform set', () => {
    const exercise = topicById('relative-clauses-advanced')?.exercises.find((e) => e.kind === 'transform')
    if (exercise?.kind !== 'transform') throw new Error('no transform set')
    const index = exercise.items.findIndex((item) => item.answers[0].startsWith('My uncle, who'))
    expect(exerciseResults(exercise, { [itemKey(index)]: 'My uncle who lives in Da Nang is a pilot.' })[index]).toBe(false)
  })
})

describe('past simple: how -ed sounds', () => {
  const dict = JSON.parse(readFileSync(resolve(__dirname, '../../public/data/cmudict-ipa.json'), 'utf8')) as Record<string, string[]>
  /** The -ed sound of a past form's dictionary IPA. */
  const soundOf = (ipa: string) => (/[td][ɪə]d$/.test(ipa) ? '/ɪd/' : /d$/.test(ipa) ? '/d/' : /t$/.test(ipa) ? '/t/' : '?')

  it('has a listening set whose every answer matches the dictionary', () => {
    const set = topicById('past-simple')?.exercises.find((exercise) => exercise.id === 'choose-ed-sound')
    if (set?.kind !== 'choose') throw new Error('no choose-ed-sound set')
    for (const item of set.items) {
      expect(item.options, item.text).toEqual(['/t/', '/d/', '/ɪd/'])
      const word = item.say ?? ''
      expect(item.text, word).toContain(`"${word}"`)
      expect(dict[word], word).toBeDefined()
      expect(soundOf(dict[word][0]), word).toBe(item.options[item.answer])
    }
    for (const sound of ['/t/', '/d/', '/ɪd/']) {
      expect(set.items.filter((item) => item.options[item.answer] === sound).length, sound).toBeGreaterThanOrEqual(2)
    }
  })
})
