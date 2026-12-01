import { idDictionaryMap } from './dictionary'
import { LESSONS } from '@/lessons'
import { lessonEntries, lessonExtras, lessonSetId } from '@/utils/lessons/dict'
import { findTarget } from '@/utils/sentences/highlight'
import { isPlayable } from '@/utils/sentences/pool'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (file: string): unknown => JSON.parse(readFileSync(`public/dicts/${file}`, 'utf8'))

describe('Lesson vocabulary sets', () => {
  it('declares one set per lesson, named after it', () => {
    for (const lesson of LESSONS) {
      const id = lessonSetId(lesson)
      expect(id).toBe(`lesson-${lesson.id}`)
      expect(idDictionaryMap[id]).toMatchObject({
        name: `Lesson: ${lesson.title}`,
        category: 'Lessons',
        tags: [lesson.collection],
        url: `/dicts/${id}.json`,
        extrasUrl: `/dicts/${id}.extras.json`,
        length: lesson.vocabulary.length,
        language: 'en',
        languageCategory: 'en',
      })
    }
  })

  it('matches the resource, so the committed files never drift', () => {
    for (const lesson of LESSONS) {
      const id = lessonSetId(lesson)
      expect(read(`${id}.json`)).toEqual(lessonEntries(lesson))
      expect(read(`${id}.extras.json`)).toEqual(lessonExtras(lesson))
    }
  })

  it('has example sentences that Sentences mode can use: playable, and containing their word', () => {
    for (const lesson of LESSONS) {
      const extras = lessonExtras(lesson)
      for (const word of lessonEntries(lesson)) {
        const { detail, examples } = extras[word.name]
        expect(detail).toBe(`${lesson.title} (${lesson.collection}, ${lesson.date})`)
        expect(examples.length).toBeGreaterThan(0)
        examples.forEach((example) => {
          expect(isPlayable(example.text), `${word.name}: ${example.text}`).toBe(true)
          expect(findTarget(example.text, word.name), `${word.name}: ${example.text}`).not.toBeNull()
        })
      }
    }
  })
})
