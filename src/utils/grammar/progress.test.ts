import { itemKey } from './check'
import { isWriteDone, loadTopicState, saveExerciseState, topicProgress } from './progress'
import type { GrammarTopic, WriteExercise } from '@/grammar/types'
import { beforeEach, describe, expect, it } from 'vitest'

class MemoryStorage implements Storage {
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

const write: WriteExercise = {
  id: 'w',
  title: 'Write',
  instruction: '',
  kind: 'write',
  prompts: [
    { id: 'p1', task: 't', target: 'present simple', model: 'm' },
    { id: 'p2', task: 't', target: 'present simple', model: 'm' },
  ],
}

const topic: GrammarTopic = {
  id: 'present-simple',
  summary: '',
  theory: [],
  examples: [],
  mistakes: [],
  references: [],
  ipa: {},
  exercises: [
    {
      id: 'c',
      title: 'Choose',
      instruction: '',
      kind: 'choose',
      items: [
        { text: 'a', options: ['x', 'y'], answer: 0 },
        { text: 'b', options: ['x', 'y'], answer: 1 },
        { text: 'c', options: ['x', 'y'], answer: 1 },
      ],
    },
    { id: 'g', title: 'Gap', instruction: '', kind: 'gap', items: [{ text: 'He [goes].' }] },
    write,
  ],
}

const result = { correct: true, usesTarget: true, corrected: 'x', why: 'y' }

describe('grammar progress', () => {
  let storage: MemoryStorage
  beforeEach(() => {
    storage = new MemoryStorage()
  })

  it('reads nothing saved, bad JSON or a non-object as no progress', () => {
    expect(loadTopicState('present-simple', storage)).toEqual({})
    storage.setItem('grammar:present-simple', 'not json')
    expect(loadTopicState('present-simple', storage)).toEqual({})
    storage.setItem('grammar:present-simple', '[1,2]')
    expect(loadTopicState('present-simple', storage)).toEqual({})
  })

  it('saves one set and removes it again, keeping the others', () => {
    saveExerciseState('present-simple', 'c', { answers: { i0: 0 }, checked: true }, storage)
    saveExerciseState('present-simple', 'g', { answers: { 'i0:g0': 'goes' }, checked: false }, storage)
    expect(loadTopicState('present-simple', storage)).toEqual({
      c: { answers: { i0: 0 }, checked: true },
      g: { answers: { 'i0:g0': 'goes' }, checked: false },
    })
    saveExerciseState('present-simple', 'c', null, storage)
    expect(loadTopicState('present-simple', storage)).toEqual({ g: { answers: { 'i0:g0': 'goes' }, checked: false } })
  })

  it('finishes a writing set when every prompt has an AI result or was compared', () => {
    expect(isWriteDone(write, undefined)).toBe(false)
    expect(isWriteDone(write, { answers: { p1: { text: 'a', result } }, checked: false })).toBe(false)
    expect(isWriteDone(write, { answers: { p1: { text: 'a', result }, p2: { text: 'b', compared: true } }, checked: false })).toBe(true)
    expect(isWriteDone(write, { answers: { p1: { text: 'a', result }, p2: { text: 'b' } }, checked: false })).toBe(false)
    expect(isWriteDone(write, { answers: { p1: 'junk', p2: { compared: true } }, checked: false })).toBe(false)
  })

  it('counts checked sets and scores only checked auto-marked sets', () => {
    const state = {
      c: { answers: { [itemKey(0)]: 0, [itemKey(1)]: 1, [itemKey(2)]: 0 }, checked: true },
      g: { answers: { [itemKey(0, 0)]: 'goes' }, checked: false },
      w: { answers: { p1: { text: 'a', result }, p2: { text: 'b', compared: true } }, checked: false },
    }
    expect(topicProgress(topic, state)).toEqual({ checked: 2, exercises: 3, right: 2, total: 3 })
  })

  it('ignores saved sets the topic no longer has', () => {
    const state = { gone: { answers: { i0: 1 }, checked: true } }
    expect(topicProgress(topic, state)).toEqual({ checked: 0, exercises: 3, right: 0, total: 0 })
  })
})
