import { LESSONS, collectionSlug, lessonById, lessonsByCollection } from './index'
import { parseGapText } from '@/utils/lessons/check'
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const IMAGE = '/lesson-media/'

describe('LESSONS', () => {
  it('has unique lesson ids and unique slide and prompt ids inside each lesson', () => {
    const ids = LESSONS.map((lesson) => lesson.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const lesson of LESSONS) {
      const slideIds = lesson.slides.map((slide) => slide.id)
      expect(new Set(slideIds).size, lesson.id).toBe(slideIds.length)
      const promptIds = lesson.slides.flatMap((slide) =>
        slide.blocks.flatMap((block) =>
          block.kind === 'speak' ? block.prompts.map((prompt) => prompt.id) : block.kind === 'role-play' ? [block.id] : [],
        ),
      )
      expect(new Set(promptIds).size, lesson.id).toBe(promptIds.length)
      for (const id of [...slideIds, ...promptIds]) expect(id, lesson.id).toMatch(KEBAB)
    }
  })

  it('gives every lesson a date (YYYY-MM-DD), a collection and vocabulary with meaning and an example containing the word', () => {
    for (const lesson of LESSONS) {
      expect(lesson.id, lesson.title).toMatch(KEBAB)
      expect(lesson.date, lesson.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(lesson.title.trim(), lesson.id).not.toBe('')
      expect(lesson.collection.trim(), lesson.id).not.toBe('')
      expect(lesson.slides.length, lesson.id).toBeGreaterThan(0)
      expect(lesson.vocabulary.length, lesson.id).toBeGreaterThan(0)
      for (const entry of lesson.vocabulary) {
        expect(entry.text.trim(), lesson.id).not.toBe('')
        expect(entry.vi.trim(), `${lesson.id}: ${entry.text}`).not.toBe('')
        expect(entry.example.toLowerCase(), `${lesson.id}: ${entry.text}`).toContain(entry.text.toLowerCase())
      }
    }
  })

  it('only links pictures that exist under public/lesson-media/<collection slug>/<id>/', () => {
    for (const lesson of LESSONS) {
      const folder = `${IMAGE}${collectionSlug(lesson.collection)}/${lesson.id}/`
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'image') continue
          expect(block.src.startsWith(folder), block.src).toBe(true)
          expect(existsSync(`public${block.src}`), block.src).toBe(true)
          expect(block.alt.trim(), block.src).not.toBe('')
        }
      }
    }
  })

  it('has a word bank that contains every gap answer of its text', () => {
    for (const lesson of LESSONS) {
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'gap-text') continue
          const answers = parseGapText(block.text).flatMap((part) => (part.kind === 'gap' ? part.answers : []))
          expect(answers.length, `${lesson.id}: ${slide.id}`).toBeGreaterThan(0)
          if (!block.bank) continue
          const bank = block.bank.map((word) => word.toLowerCase())
          for (const answer of answers) expect(bank, `${lesson.id}: ${slide.id}`).toContain(answer.toLowerCase())
        }
      }
    }
  })

  it('gives every categorize item an answer among its categories', () => {
    for (const lesson of LESSONS) {
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'categorize') continue
          expect(block.categories.length, `${lesson.id}: ${slide.id}`).toBeGreaterThan(1)
          for (const item of block.items) expect(block.categories, `${lesson.id}: ${item.text}`).toContain(item.answer)
          for (const group of block.groups ?? []) {
            for (const index of group.items) expect(block.items[index], `${lesson.id}: ${group.label}`).toBeDefined()
          }
        }
      }
    }
  })

  it('puts every tick item in exactly one group when a tick block has groups', () => {
    for (const lesson of LESSONS) {
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'tick' || !block.groups) continue
          const grouped = block.groups.flatMap((group) => group.items).sort((a, b) => a - b)
          expect(grouped, `${lesson.id}: ${slide.id}`).toEqual(block.items.map((_, index) => index))
          for (const group of block.groups) expect(group.label.trim(), `${lesson.id}: ${slide.id}`).not.toBe('')
        }
      }
    }
  })

  it('gives every role-play block a scene, phrases and two filled-in cards, exactly one of which starts', () => {
    for (const lesson of LESSONS) {
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'role-play') continue
          const where = `${lesson.id}: ${block.id}`
          expect(block.title.trim(), where).not.toBe('')
          expect(block.scene.trim(), where).not.toBe('')
          expect(block.phrases.length, where).toBeGreaterThan(0)
          expect(block.roles.filter((role) => role.starts).length, where).toBe(1)
          for (const role of block.roles) {
            for (const text of [role.label, role.name, role.goal, role.card]) expect(text.trim(), where).not.toBe('')
            expect(role.rules.length, where).toBeGreaterThan(0)
          }
        }
      }
    }
  })

  it('embeds only YouTube ids of 11 characters', () => {
    for (const lesson of LESSONS) {
      for (const slide of lesson.slides) {
        for (const block of slide.blocks) {
          if (block.kind !== 'video') continue
          expect(block.youtubeId, `${lesson.id}: ${slide.id}`).toMatch(/^[A-Za-z0-9_-]{11}$/)
        }
      }
    }
  })
})

describe('lesson lookup', () => {
  it('finds a lesson by id', () => {
    expect(lessonById('technology-skills')?.collection).toBe('ESL Brains')
    expect(lessonById('nope')).toBeUndefined()
  })

  it('groups the lessons by collection, newest first', () => {
    expect(lessonsByCollection()[0]).toMatchObject({ collection: 'ESL Brains', slug: 'esl-brains' })
    expect(collectionSlug('ESL Brains')).toBe('esl-brains')
    expect(lessonById('working-around-the-world')?.date).toBe('2026-11-30')
    expect(lessonsByCollection()[0].lessons.map((lesson) => lesson.id)).toEqual([
      'are-we-tired-of-smartphones',
      'video-calling',
      'translation-and-tech',
      'office-software',
      'will-we-live-in-a-smart-city',
      'the-right-to-disconnect',
      'working-around-the-world',
      'technology-skills',
    ])
  })
})
