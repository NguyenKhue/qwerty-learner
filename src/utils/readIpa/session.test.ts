import type { IpaDict, ReadItem, ReadSession } from './session'
import {
  buildReadRound,
  check,
  createReadSession,
  currentReadItem,
  drillableItems,
  isReadSessionDone,
  isRightAnswer,
  nextRead,
  readSummary,
  reveal,
} from './session'
import type { Word } from '@/core/typings'
import { describe, expect, it } from 'vitest'

const word = (name: string): Word => ({ name, trans: [name], usphone: '', ukphone: '' })

const item = (name: string, ipa: string): ReadItem => ({ word: word(name), ipa })

// A plain object, as returned by JSON.parse, so Object.prototype keys are reachable without Object.hasOwn.
const dict: IpaDict = {
  read: ['ɹid', 'ɹɛd'],
  reed: ['ɹid'],
  english: ['ˈɪŋɡlɪʃ'],
  "don't": ['doʊnt'],
  water: ['ˈwɔtər'],
  constructor: ['kənˈstrʌktər'],
}

describe('drillableItems', () => {
  it('keeps single words in input order with their first pronunciation, looked up lowercase', () => {
    const items = drillableItems([word('English'), word('read'), word("don't"), word('water')], dict)
    expect(items).toEqual([
      { word: word('English'), ipa: 'ˈɪŋɡlɪʃ' },
      { word: word('read'), ipa: 'ɹid' },
      { word: word("don't"), ipa: 'doʊnt' },
      { word: word('water'), ipa: 'ˈwɔtər' },
    ])
  })

  it('drops multi-word, punctuated and numeric names', () => {
    const items = drillableItems([word('ice cream'), word('hello!'), word('123'), word('water')], dict)
    expect(items.map((entry) => entry.word.name)).toEqual(['water'])
  })

  it('drops words that are missing from the dictionary', () => {
    expect(drillableItems([word('missing')], dict)).toEqual([])
  })

  it('does not treat Object.prototype keys as dictionary entries', () => {
    expect(drillableItems([word('constructor')], {})).toEqual([])
    expect(drillableItems([word('toString')], {})).toEqual([])
  })

  it('keeps only the first occurrence of a name, compared lowercase', () => {
    const first = word('Water')
    const second = word('water')
    const items = drillableItems([first, second], dict)
    expect(items).toEqual([{ word: first, ipa: 'ˈwɔtər' }])
  })
})

describe('buildReadRound', () => {
  const items = [item('one', 'a'), item('two', 'b'), item('three', 'c')]

  it('shuffles with the given random and takes the requested length', () => {
    // A random that never swaps leaves the input order intact, so the slice is deterministic.
    expect(buildReadRound(items, 2, () => 0.999)).toEqual([items[0], items[1]])
    // A random that always swaps to index 0 reverses the list before slicing.
    expect(buildReadRound(items, 3, () => 0)).toEqual([items[1], items[2], items[0]])
  })

  it('caps the length at the number of items and never repeats one', () => {
    const round = buildReadRound(items, 10, () => 0.999)
    expect(round).toHaveLength(3)
    expect(new Set(round)).toEqual(new Set(items))
  })

  it('returns an empty round when there are no items or no length', () => {
    expect(buildReadRound([], 10)).toEqual([])
    expect(buildReadRound(items, 0, () => 0.5)).toEqual([])
  })
})

describe('isRightAnswer', () => {
  const read = item('read', 'ɹid')

  it('accepts the word itself, ignoring case and surrounding spaces', () => {
    expect(isRightAnswer('read', read, dict)).toBe(true)
    expect(isRightAnswer('  ReAd ', read, dict)).toBe(true)
  })

  it('accepts another word pronounced with the same first IPA', () => {
    expect(isRightAnswer('reed', read, dict)).toBe(true)
  })

  it('rejects a word whose pronunciation does not include the shown IPA', () => {
    expect(isRightAnswer('water', read, dict)).toBe(false)
    // "reed" is only ɹid, so it does not match the other pronunciation of "read".
    expect(isRightAnswer('reed', item('read', 'ɹɛd'), dict)).toBe(false)
  })

  it('never accepts an empty answer', () => {
    expect(isRightAnswer('', read, dict)).toBe(false)
    expect(isRightAnswer('   ', read, dict)).toBe(false)
  })

  it('never treats Object.prototype keys as right answers', () => {
    expect(isRightAnswer('toString', item('foo', 'f'), {})).toBe(false)
    expect(isRightAnswer('constructor', item('foo', 'f'), {})).toBe(false)
    expect(isRightAnswer('hasOwnProperty', item('foo', 'f'), {})).toBe(false)
  })
})

describe('read session', () => {
  const items = [item('read', 'ɹid'), item('water', 'ˈwɔtər'), item('english', 'ˈɪŋɡlɪʃ')]

  it('starts on the first item with nothing checked', () => {
    const s = createReadSession(items)
    expect(currentReadItem(s)).toBe(items[0])
    expect(s).toMatchObject({ index: 0, checked: null, results: [] })
    expect(isReadSessionDone(s)).toBe(false)
  })

  it('check stores the trimmed answer and records a correct result', () => {
    const s = check(createReadSession(items), '  Read  ', dict)
    expect(s.checked).toEqual({ item: items[0], typed: 'Read', correct: true })
    expect(s.results).toEqual([{ item: items[0], typed: 'Read', correct: true }])
    expect(currentReadItem(s)).toBe(items[0])
  })

  it('check records a wrong answer too', () => {
    const wrong = check(createReadSession(items), 'water', dict)
    expect(wrong.checked).toEqual({ item: items[0], typed: 'water', correct: false })
  })

  it('check is ignored for a blank answer', () => {
    const s = createReadSession(items)
    expect(check(s, '', dict)).toBe(s)
    expect(check(s, '   ', dict)).toBe(s)
  })

  it('check is ignored when already checked', () => {
    const answered = check(createReadSession(items), 'read', dict)
    expect(check(answered, 'water', dict)).toBe(answered)
  })

  it('check is ignored when the session is done', () => {
    let s = createReadSession([items[0]])
    s = nextRead(check(s, 'read', dict))
    expect(isReadSessionDone(s)).toBe(true)
    expect(check(s, 'read', dict)).toBe(s)
  })

  it('reveal records a wrong answer with an empty typed value', () => {
    const s = reveal(createReadSession(items))
    expect(s.checked).toEqual({ item: items[0], typed: '', correct: false })
    expect(s.results).toEqual([{ item: items[0], typed: '', correct: false }])
  })

  it('reveal is ignored when already checked or done', () => {
    const answered = check(createReadSession(items), 'read', dict)
    expect(reveal(answered)).toBe(answered)
    let done = createReadSession([items[0]])
    done = nextRead(reveal(done))
    expect(reveal(done)).toBe(done)
  })

  it('nextRead is ignored until checked, then moves on and clears checked', () => {
    const s = createReadSession(items)
    expect(nextRead(s)).toBe(s)
    const moved = nextRead(check(s, 'read', dict))
    expect(currentReadItem(moved)).toBe(items[1])
    expect(moved.checked).toBeNull()
    expect(moved.index).toBe(1)
  })

  it('completes after the last item and ignores further input', () => {
    let s: ReadSession = createReadSession([items[0]])
    s = nextRead(check(s, 'read', dict))
    expect(isReadSessionDone(s)).toBe(true)
    expect(currentReadItem(s)).toBeUndefined()
    expect(nextRead(s)).toBe(s)
    expect(check(s, 'read', dict)).toBe(s)
    expect(reveal(s)).toBe(s)
  })

  it('does not mutate the previous session', () => {
    const s = createReadSession(items)
    const before = JSON.stringify(s)
    check(s, 'read', dict)
    expect(JSON.stringify(s)).toBe(before)
  })
})

describe('readSummary', () => {
  const items = [item('read', 'ɹid'), item('water', 'ˈwɔtər'), item('English', 'ˈɪŋɡlɪʃ')]

  it('counts total and correct over the results', () => {
    let s = createReadSession(items)
    s = nextRead(check(s, 'reed', dict)) // right, shares ɹid
    s = nextRead(check(s, 'wrong', dict)) // wrong
    s = nextRead(reveal(s)) // wrong
    const summary = readSummary(s)
    expect(summary.total).toBe(3)
    expect(summary.correct).toBe(1)
  })

  it('lists missed items in order, deduped by lowercase name', () => {
    let s = createReadSession([items[0], items[1], items[0]])
    s = nextRead(check(s, 'wrong', dict))
    s = nextRead(check(s, 'nope', dict))
    s = nextRead(check(s, 'still wrong', dict))
    const summary = readSummary(s)
    expect(summary.missed).toEqual([items[0], items[1]])
  })

  it('counts revealed items as missed', () => {
    let s = createReadSession(items)
    s = nextRead(reveal(s))
    expect(readSummary(s).missed).toEqual([items[0]])
  })

  it('is empty before any answer', () => {
    expect(readSummary(createReadSession(items))).toEqual({ total: 0, correct: 0, missed: [] })
  })
})
