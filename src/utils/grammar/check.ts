// Answer checking for grammar exercises. Typed sentences are judged fairly: case, spaces, smart quotes, commas, final
// punctuation and contractions do not matter, unless the item is `exact` (the contracted form is what it tests) or
// marks `commas` (the comma is what it tests).
import type { AutoExercise } from '@/grammar/types'
import { normalizeAnswer, parseGapText } from '@/utils/lessons/check'

/** Words whose `'s` is always `is` or `has`. After any other word `'s` may be a possessive: in an answer it stays as
 * written, in what the learner typed it may also be `is`/`has` ("My mother's tired"), so a full-form answer matches. */
const S_IS_HAS = new Set(['he', 'she', 'it', 'that', 'there', 'here', 'what', 'who', 'where', 'how'])

const WHOLE: Record<string, string[]> = {
  "won't": ['will not'],
  "can't": ['can not'],
  cannot: ['can not'],
  "shan't": ['shall not'],
  "let's": ['let us'],
}

const SUFFIX: Record<string, string[]> = { "'m": ['am'], "'re": ['are'], "'ve": ['have'], "'ll": ['will'], "'d": ['had', 'would'] }

/** The forms one word can stand for, its trailing punctuation kept. */
function wordForms(token: string, typed: boolean): string[] {
  const [, core, punctuation] = token.match(/^(.*?)([,;:]*)$/) ?? [token, token, '']
  const forms = (() => {
    if (Object.hasOwn(WHOLE, core)) return WHOLE[core]
    const not = core.match(/^([a-z]+)n't$/)
    if (not) return [`${not[1]} not`]
    const suffix = core.match(/^([a-z]+)('[a-z]+)$/)
    if (suffix && Object.hasOwn(SUFFIX, suffix[2])) return SUFFIX[suffix[2]].map((word) => `${suffix[1]} ${word}`)
    if (suffix && suffix[2] === "'s" && S_IS_HAS.has(suffix[1])) return [`${suffix[1]} is`, `${suffix[1]} has`]
    if (suffix && suffix[2] === "'s" && typed) return [core, `${suffix[1]} is`, `${suffix[1]} has`]
    return [core]
  })()
  return forms.map((form) => form + punctuation)
}

/** A sentence's comparable forms: normalized, without final punctuation, without commas (unless `commas`), and
 * (unless `exact`) every contraction expanded; `typed` also reads a noun's `'s` as `is`/`has`. */
export function sentenceForms(input: string, exact = false, typed = false, commas = false): Set<string> {
  const spaced = normalizeAnswer(input)
    .replace(/\s+([,.!?;:])/g, '$1')
    .replace(/[.!?]+$/, '')
  const base = (commas ? spaced : spaced.replace(/,/g, ' ')).replace(/\s+/g, ' ').trim()
  if (exact || base === '') return new Set([base])
  let forms = ['']
  const tokens = base.split(' ')
  for (const [index, token] of tokens.entries()) {
    // "is been" is never English: a `'s` before `been` can only be `has`
    const options = /'s,?$/.test(token) && tokens[index + 1] === 'been' ? [token.replace(/'s(,?)$/, ' has$1')] : wordForms(token, typed)
    forms = forms.flatMap((form) => options.map((option) => (form === '' ? option : `${form} ${option}`)))
  }
  return new Set(forms)
}

/** Whether what was typed matches any accepted answer; a blank answer is never right. */
export function isRightSentence(typed: string, answers: string[], exact = false, commas = false): boolean {
  if (typed.trim() === '') return false
  const typedForms = sentenceForms(typed, exact, true, commas)
  return answers.some((answer) => [...sentenceForms(answer, exact, false, commas)].some((form) => typedForms.has(form)))
}

/** The answer key of an item, or of one gap of a gap item: `i3`, `i3:g1`. */
export function itemKey(item: number, gap?: number): string {
  return gap === undefined ? `i${item}` : `i${item}:g${gap}`
}

/** FNV-1a: a small, stable hash of the seed. */
function hash(seed: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 0x01000193)
  return h >>> 0
}

/** The order the words are shown in: the same for the same seed, and never already the answer. */
export function orderDisplay(words: string[], seed: string): number[] {
  const order = words.map((_, index) => index)
  let state = hash(seed) || 1
  const random = () => {
    // xorshift32
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 0x100000000
  }
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const answer = words.join(' ')
  for (let turns = 0; turns < order.length && orderSentence(order, words) === answer; turns++) order.push(order.shift() as number)
  return order
}

/** The sentence the picked words make. */
export function orderSentence(picked: number[], words: string[]): string {
  return picked.map((index) => words[index]).join(' ')
}

const typedAt = (answers: Record<string, unknown>, key: string): string => {
  const value = answers[key]
  return typeof value === 'string' ? value : ''
}

/** Whether each scored item is right (one result per gap for a gap set); a missing answer is wrong. */
export function exerciseResults(exercise: AutoExercise, answers: Record<string, unknown>): boolean[] {
  switch (exercise.kind) {
    case 'choose':
      return exercise.items.map((item, i) => answers[itemKey(i)] === item.answer)
    case 'gap':
      return exercise.items.flatMap((item, i) =>
        parseGapText(item.text)
          .filter((part) => part.kind === 'gap')
          .map((part, g) =>
            part.kind === 'gap' ? isRightSentence(typedAt(answers, itemKey(i, g)), part.answers, item.exact ?? exercise.exact) : false,
          ),
      )
    case 'fix':
    case 'transform':
      return exercise.items.map((item, i) =>
        isRightSentence(typedAt(answers, itemKey(i)), item.answers, item.exact ?? exercise.exact, item.commas),
      )
    case 'order':
      return exercise.items.map((item, i) => {
        const picked = answers[itemKey(i)]
        if (!Array.isArray(picked) || picked.length !== item.words.length) return false
        if (!picked.every((index) => Number.isInteger(index) && index >= 0 && index < item.words.length)) return false
        if (new Set(picked).size !== picked.length) return false
        return isRightSentence(orderSentence(picked as number[], item.words), item.answers, exercise.exact)
      })
  }
}
