import { type SlideState, checkedCount, loadLessonState, saveSlideState } from './progress'
import type { Lesson } from '@/lessons/types'
import { describe, expect, it } from 'vitest'

class MemoryStorage {
  [key: string]: unknown
  private data = new Map<string, string>()
  get length() {
    return this.data.size
  }
  clear() {
    this.data.clear()
  }
  getItem(key: string) {
    return this.data.get(key) ?? null
  }
  key(index: number) {
    return [...this.data.keys()][index] ?? null
  }
  removeItem(key: string) {
    this.data.delete(key)
  }
  setItem(key: string, value: string) {
    this.data.set(key, value)
  }
}

const slide = (checked: boolean): SlideState => ({ answers: { 0: 'type' }, checked })

describe('lesson progress storage', () => {
  it('saves a slide and loads it back with the others', () => {
    const storage = new MemoryStorage()
    saveSlideState('technology-skills', 'gaps-1', slide(true), storage)
    saveSlideState('technology-skills', 'gaps-2', slide(false), storage)
    expect(loadLessonState('technology-skills', storage)).toEqual({ 'gaps-1': slide(true), 'gaps-2': slide(false) })
  })

  it('removes one slide with null and keeps the others', () => {
    const storage = new MemoryStorage()
    saveSlideState('technology-skills', 'gaps-1', slide(true), storage)
    saveSlideState('technology-skills', 'gaps-2', slide(false), storage)
    saveSlideState('technology-skills', 'gaps-1', null, storage)
    expect(loadLessonState('technology-skills', storage)).toEqual({ 'gaps-2': slide(false) })
  })

  it('gives {} for corrupt JSON and for a lesson with nothing saved', () => {
    const storage = new MemoryStorage()
    storage.setItem('lesson:technology-skills', '{not json')
    expect(loadLessonState('technology-skills', storage)).toEqual({})
    expect(loadLessonState('missing', storage)).toEqual({})
  })
})

describe('checkedCount', () => {
  const lesson: Lesson = {
    id: 'test',
    title: 'Test',
    date: '2026-12-01',
    collection: 'ESL Brains',
    ipa: {},
    vocabulary: [],
    slides: [
      { id: 'gaps', heading: 'Gaps', blocks: [{ kind: 'gap-text', text: '[type]' }] },
      { id: 'reading', heading: 'Reading', blocks: [{ kind: 'text', text: 'no exercise' }] },
      { id: 'tick', heading: 'Tick', blocks: [{ kind: 'tick', items: [] }] },
    ],
  }

  it('counts the slides with an exercise block, and those checked', () => {
    const state = { gaps: slide(true), reading: slide(true), tick: slide(false) }
    expect(checkedCount(lesson, state)).toEqual({ checked: 1, exercises: 2 })
  })

  it('counts none checked when nothing is saved', () => {
    expect(checkedCount(lesson, {})).toEqual({ checked: 0, exercises: 2 })
  })
})
