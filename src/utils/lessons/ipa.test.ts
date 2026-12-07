import { checkLessonIpa, ipaWords, lessonLines, lineTokens, lineWords, matchesPronunciation, wordNote } from './ipa'
import type { Lesson } from '@/lessons/types'
import { describe, expect, it } from 'vitest'

const DICT = {
  can: ['kæn'],
  leave: ['liv'],
  quieter: ['ˈkwaɪətər'],
  wi: ['waɪ'],
  fi: ['faɪ'],
  the: ['ðə', 'ði'],
  big: ['bɪɡ'],
  project: ['ˈprɑdʒɛkt'],
  projects: ['ˈprɑdʒɛkts'],
  is: ['ɪz'],
  finished: ['ˈfɪnɪʃt'],
  read: ['rɛd', 'rid'],
}

const lesson = (slides: Lesson['slides']): Lesson => ({
  id: 'x',
  title: 'X',
  date: '2026-12-01',
  collection: 'Test',
  vocabulary: [],
  slides,
  ipa: {},
})

describe('lineWords', () => {
  it('drops item numbering, bold marks and punctuation', () => {
    expect(lineWords('1. Big projects are **finished**.')).toEqual(['big', 'projects', 'are', 'finished'])
    expect(lineWords('A. working on projects')).toEqual(['working', 'on', 'projects'])
  })

  it('keeps the original case beside the lower-case word', () => {
    expect(lineTokens('In Spain, I agree.').map((token) => token.text)).toEqual(['In', 'Spain', 'I', 'agree'])
  })

  it('fills a gap with its first answer', () => {
    expect(lineWords('You [can|could] leave.')).toEqual(['you', 'can', 'leave'])
  })

  it('keeps apostrophes and hyphens inside a word', () => {
    expect(lineWords('Don’t connect to Wi-Fi!')).toEqual(["don't", 'connect', 'to', 'wi-fi'])
  })

  it('reads a range as "x to y"', () => {
    expect(lineWords('If the die shows 1-3, in each point (A-C)')).toEqual([
      'if',
      'the',
      'die',
      'shows',
      '1',
      'to',
      '3',
      'in',
      'each',
      'point',
      'a',
      'to',
      'c',
    ])
  })

  it('splits on slashes and dashes', () => {
    expect(lineWords('he/she – yes')).toEqual(['he', 'she', 'yes'])
  })
})

describe('ipaWords', () => {
  it('splits on spaces and ignores punctuation', () => {
    expect(ipaWords('ˈbɪɡ ˈprɑdʒɛkts, ɪz ˈfɪnɪʃt.')).toEqual(['ˈbɪɡ', 'ˈprɑdʒɛkts', 'ɪz', 'ˈfɪnɪʃt'])
  })
})

describe('matchesPronunciation', () => {
  it('accepts a CMUdict form, with or without stress marks', () => {
    expect(matchesPronunciation('project', 'ˈprɑdʒɛkt', DICT)).toBe(true)
    expect(matchesPronunciation('project', 'prɑdʒɛkt', DICT)).toBe(true)
    expect(matchesPronunciation('read', 'rid', DICT)).toBe(true)
  })

  it('accepts a flap where CMUdict has t or d', () => {
    expect(matchesPronunciation('quieter', 'ˈkwaɪəɾər', DICT)).toBe(true)
  })

  it('accepts a listed weak form and rejects other spellings', () => {
    expect(matchesPronunciation('can', 'kən', DICT)).toBe(true)
    expect(matchesPronunciation('leave', 'lɪv', DICT)).toBe(false)
    expect(matchesPronunciation('big', 'bɪg', DICT)).toBe(false) // a Latin g, not the IPA ɡ
  })

  it('accepts /just/ for "used" as in "used to", which CMUdict lacks', () => {
    expect(matchesPronunciation('used', 'just', { used: ['juzd'] })).toBe(true)
    expect(matchesPronunciation('used', 'juzd', { used: ['juzd'] })).toBe(true)
  })

  it('joins the parts of a hyphenated word', () => {
    expect(matchesPronunciation('wi-fi', 'ˈwaɪfaɪ', DICT)).toBe(true)
  })

  it('accepts any IPA for a number written in digits', () => {
    expect(matchesPronunciation('3', 'θri', DICT)).toBe(true)
  })
})

describe('lessonLines', () => {
  it('lists every line a learner reads, one per text line, without answers-only chips', () => {
    const lines = lessonLines(
      lesson([
        {
          id: 's1',
          heading: 'Warm-up',
          instruction: 'Talk about it.',
          blocks: [
            { kind: 'text', text: 'First line\nSecond line\n\nNew paragraph' },
            { kind: 'image', src: '/a.png', alt: 'a picture' },
            { kind: 'link', label: 'Open slides', url: 'https://example.com' },
            { kind: 'gap-text', text: 'You [can] go.', bank: ['can'] },
            {
              kind: 'categorize',
              categories: ['Yes', 'No'],
              items: [{ text: 'Item one', answer: 'Yes' }],
              groups: [{ label: 'Group', items: [0] }],
            },
            { kind: 'questions', items: [{ text: 'Why?', answer: 'Because.' }] },
            { kind: 'game', rules: 'Rules here', example: ['Ex one'], cards: [{ title: 'Card', text: 'Card text' }], seconds: 60 },
            { kind: 'table', columns: ['', 'Notes'], rows: ['Row one'] },
            { kind: 'speak', prompts: [{ id: 'p1', text: 'Say it' }] },
            {
              kind: 'role-play',
              id: 'rp-1',
              title: 'Role-play 1',
              scene: 'Boss asks you to work this weekend',
              phrases: ['I’m afraid I can’t…'],
              roles: [
                { label: 'Student A', name: 'Employee', goal: 'Say no', card: 'Your boss asks.', rules: ['Say no.'], starts: false },
                { label: 'Student B', name: 'Boss', goal: 'Ask', card: 'Ask them.', rules: ['Ask three times.'], starts: true },
              ],
            },
          ],
        },
      ]),
    )
    expect(lines).toEqual([
      'Warm-up',
      'Talk about it.',
      'First line',
      'Second line',
      'New paragraph',
      'You [can] go.',
      'Group',
      'Item one',
      'Why?',
      'Because.',
      'Rules here',
      'Ex one',
      'Card',
      'Card text',
      'Notes',
      'Row one',
      'Say it',
    ])
  })
})

describe('checkLessonIpa', () => {
  const one = lesson([{ id: 's1', heading: 'Big projects', blocks: [{ kind: 'text', text: 'The project is finished.' }] }])

  it('finds nothing wrong in a complete, matching map', () => {
    expect(
      checkLessonIpa(one, { 'Big projects': 'ˈbɪɡ ˈprɑdʒɛkts', 'The project is finished.': 'ðə ˈprɑdʒɛkt ɪz ˈfɪnɪʃt.' }, DICT),
    ).toEqual([])
  })

  it('reports a word the draft could not transcribe, even a number', () => {
    const numbers = lesson([{ id: 's1', heading: 'Big projects', blocks: [{ kind: 'text', text: '40 projects' }] }])
    expect(checkLessonIpa(numbers, { 'Big projects': 'ˈbɪɡ ˈprɑdʒɛkts', '40 projects': '??40 ˈprɑdʒɛkts' }, DICT)).toEqual([
      'unfinished draft: "40 projects"',
    ])
  })

  it('reports missing and unused lines, word counts and wrong words', () => {
    expect(checkLessonIpa(one, { 'The project is finished.': 'ðə ˈprɑdʒɛkt ˈfɪnɪʃt', Old: 'oʊld' }, DICT)).toEqual([
      'missing: "Big projects"',
      'unused: "Old"',
      'word count: "The project is finished." has 4 words, its IPA 3',
    ])
    expect(checkLessonIpa(one, { 'Big projects': 'bɪɡ ˈprɑdʒɛks', 'The project is finished.': 'ðə ˈprɑdʒɛkt ɪz ˈfɪnɪʃt' }, DICT)).toEqual([
      'projects /ˈprɑdʒɛks/ in "Big projects"',
    ])
  })
})

describe('wordNote', () => {
  it('warns that the recording says a weak word in its strong form', () => {
    expect(wordNote('to', 'tə')).toBe('The recording says “to” on its own; in this sentence it is the weak /tə/.')
    expect(wordNote('can', 'kən')).not.toBeNull()
  })

  it('says nothing for a strong form or a content word', () => {
    expect(wordNote('to', 'tu')).toBeNull()
    expect(wordNote('quieter', 'ˈkwaɪəɾər')).toBeNull()
  })
})
