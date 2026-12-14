import { exerciseResults, isRightSentence, itemKey, orderDisplay, orderSentence, sentenceForms } from './check'
import type { AutoExercise } from '@/grammar/types'
import { describe, expect, it } from 'vitest'

describe('isRightSentence', () => {
  it.each([
    ["She doesn't like it", ['She does not like it.']],
    ['she   DOES NOT like it!', ['She doesn’t like it.']],
    ["I'm here", ['I am here']],
    ["He's gone", ['He has gone']],
    ["He's tired", ['He is tired']],
    ["There's a cat", ['There is a cat']],
    ['We won’t go', ['We will not go']],
    ['I cannot swim', ["I can't swim"]],
    ['I can not swim', ['I cannot swim']],
    ["They're late", ['They are late']],
    ["We've finished", ['We have finished']],
    ["She'll come", ['She will come']],
    ["I'd left", ['I had left']],
    ["I'd like tea", ['I would like tea']],
    ['Where is it ?', ["Where's it"]],
    ['no', ['yes', 'No.']],
    ["My mother's always tired", ['My mother is always tired.']],
    ["The car's been sold", ['The car has been sold']],
  ])('accepts %j for %j', (typed, answers) => {
    expect(isRightSentence(typed, answers)).toBe(true)
  })

  it.each([
    ['John is car is red', ["John's car is red"]],
    ['John has car is red', ["John's car is red"]],
    ['its tail', ['it is tail']],
    ["it's late", ['its late']],
    ['', ['x']],
    ['   ', ['x']],
    ['She like it', ['She likes it']],
  ])('rejects %j for %j', (typed, answers) => {
    expect(isRightSentence(typed, answers)).toBe(false)
  })

  it('keeps contractions apart when the item is exact', () => {
    expect(isRightSentence("isn't it", ['is not it'], true)).toBe(false)
    expect(isRightSentence('is not it', ["isn't it"], true)).toBe(false)
    expect(isRightSentence("Isn't it?", ["isn't it"], true)).toBe(true)
    expect(isRightSentence('isn’t it', ["isn't it"], true)).toBe(true)
  })

  it('ignores a space before final punctuation and inside commas', () => {
    expect(isRightSentence('Yes , I do .', ['Yes, I do.'])).toBe(true)
  })

  it("reads a 's before been as has only, never is", () => {
    const answers = ['She has been crying.', "She's been crying."]
    expect(isRightSentence('She is been crying', answers)).toBe(false)
    expect(isRightSentence("She's been crying", answers)).toBe(true)
    expect(isRightSentence('She has been crying', ["She's been crying."])).toBe(true)
  })

  it('ignores commas inside the sentence, also in an exact item', () => {
    expect(isRightSentence('If it rains tomorrow we will stay home', ['If it rains tomorrow, we will stay home.'])).toBe(true)
    expect(isRightSentence('If it rains tomorrow, we will stay home', ['If it rains tomorrow we will stay home.'])).toBe(true)
    expect(isRightSentence("She's a teacher isn't she", ["She's a teacher, isn't she?"], true)).toBe(true)
  })

  it('keeps commas when the item marks them as the point', () => {
    const answers = ['My uncle, who lives in Da Nang, is a pilot.']
    expect(isRightSentence('My uncle who lives in Da Nang is a pilot', answers, false, true)).toBe(false)
    expect(isRightSentence('My uncle , who lives in Da Nang , is a pilot', answers, false, true)).toBe(true)
  })

  it('reads every expansion of an ambiguous contraction', () => {
    expect(sentenceForms("he's").has('he is')).toBe(true)
    expect(sentenceForms("he's").has('he has')).toBe(true)
    expect(sentenceForms("Tom's", false).has('tom is')).toBe(false)
  })
})

describe('order exercises', () => {
  const words = ['I', 'am', 'a', 'student']

  it('shows a deterministic permutation that is never the answer', () => {
    const shown = orderDisplay(words, 'x')
    expect([...shown].sort()).toEqual([0, 1, 2, 3])
    expect(shown.map((i) => words[i]).join(' ')).not.toBe(words.join(' '))
    expect(orderDisplay(words, 'x')).toEqual(shown)
    for (const seed of ['a', 'b', 'c', 'order-1:0', 'order-1:1', 'set:2']) {
      expect(
        orderDisplay(words, seed)
          .map((i) => words[i])
          .join(' '),
      ).not.toBe(words.join(' '))
    }
  })

  it('never shows the answer even when words repeat', () => {
    const repeated = ['the', 'cat', 'saw', 'the', 'dog']
    for (const seed of ['a', 'b', 'c', 'd', 'e', 'f']) {
      expect(
        orderDisplay(repeated, seed)
          .map((i) => repeated[i])
          .join(' '),
      ).not.toBe(repeated.join(' '))
    }
  })

  it('leaves one word alone', () => {
    expect(orderDisplay(['go'], 's')).toEqual([0])
  })

  it('checks the sentence, not the indices', () => {
    const repeated = ['the', 'cat', 'saw', 'the', 'dog']
    expect(orderSentence([3, 1, 2, 0, 4], repeated)).toBe('the cat saw the dog')
  })
})

describe('exerciseResults', () => {
  const choose: AutoExercise = {
    id: 'c',
    title: 'Choose',
    instruction: '',
    kind: 'choose',
    items: [
      { text: 'She ___ tea.', options: ['drink', 'drinks'], answer: 1 },
      { text: 'They ___ tea.', options: ['drink', 'drinks'], answer: 0 },
    ],
  }
  const gap: AutoExercise = {
    id: 'g',
    title: 'Gap',
    instruction: '',
    kind: 'gap',
    items: [{ text: 'He [goes] to work and [does not|doesn’t] drive.', cue: '(go, not drive)' }],
  }
  const fix: AutoExercise = {
    id: 'f',
    title: 'Fix',
    instruction: '',
    kind: 'fix',
    items: [{ wrong: 'He go to work.', answers: ['He goes to work.'] }],
  }
  const order: AutoExercise = {
    id: 'o',
    title: 'Order',
    instruction: '',
    kind: 'order',
    items: [{ words: ['I', 'am', 'here'], answers: ['I am here'] }],
  }
  const tags: AutoExercise = {
    id: 't',
    title: 'Tags',
    instruction: '',
    kind: 'gap',
    exact: true,
    items: [{ text: "It's cold, [isn't it]?" }],
  }

  it('marks a choose set', () => {
    expect(exerciseResults(choose, { [itemKey(0)]: 1, [itemKey(1)]: 1 })).toEqual([true, false])
  })

  it('marks every gap of a gap item on its own', () => {
    expect(exerciseResults(gap, { [itemKey(0, 0)]: 'goes', [itemKey(0, 1)]: "don't" })).toEqual([true, false])
    expect(exerciseResults(gap, { [itemKey(0, 0)]: 'goes', [itemKey(0, 1)]: 'doesn’t' })).toEqual([true, true])
  })

  it('marks fix and order items', () => {
    expect(exerciseResults(fix, { [itemKey(0)]: 'he goes to work' })).toEqual([true])
    expect(exerciseResults(order, { [itemKey(0)]: [0, 1, 2] })).toEqual([true])
    expect(exerciseResults(order, { [itemKey(0)]: [1, 0, 2] })).toEqual([false])
  })

  it('counts missing or wrong-typed answers as wrong', () => {
    expect(exerciseResults(choose, {})).toEqual([false, false])
    expect(exerciseResults(fix, { [itemKey(0)]: 3 })).toEqual([false])
    expect(exerciseResults(order, { [itemKey(0)]: 'I am here' })).toEqual([false])
    expect(exerciseResults(order, { [itemKey(0)]: [0, 1] })).toEqual([false])
  })

  it('follows the set-wide exact flag', () => {
    expect(exerciseResults(tags, { [itemKey(0, 0)]: 'is not it' })).toEqual([false])
    expect(exerciseResults(tags, { [itemKey(0, 0)]: "isn't it" })).toEqual([true])
  })

  it('follows an item commas flag', () => {
    const relative: AutoExercise = {
      id: 'r',
      title: 'Relative',
      instruction: '',
      kind: 'transform',
      items: [
        {
          text: 'My uncle lives in Da Nang. He is a pilot.',
          cue: 'who',
          answers: ['My uncle, who lives in Da Nang, is a pilot.'],
          commas: true,
        },
      ],
    }
    expect(exerciseResults(relative, { [itemKey(0)]: 'My uncle who lives in Da Nang is a pilot.' })).toEqual([false])
    expect(exerciseResults(relative, { [itemKey(0)]: 'My uncle, who lives in Da Nang, is a pilot.' })).toEqual([true])
  })

  it('names item keys', () => {
    expect(itemKey(3)).toBe('i3')
    expect(itemKey(3, 1)).toBe('i3:g1')
  })
})
