// Drafts one American IPA line (connected speech) from CMUdict, with the common weak forms and the flap t applied.
// Shared by the lesson and grammar IPA scripts and the dictation finish screen.
import { EXTRA_WORDS, type IpaDict, lineTokens } from '../lessons/ipa'

// Function words said weak inside a sentence; the rest (that, have, do, some…) depend on meaning and stay strong
const WEAK: Record<string, string> = {
  a: 'ə',
  an: 'ən',
  and: 'ən',
  are: 'ər',
  as: 'əz',
  at: 'ət',
  but: 'bət',
  can: 'kən',
  could: 'kəd',
  for: 'fər',
  from: 'frəm',
  of: 'əv',
  or: 'ər',
  should: 'ʃəd',
  than: 'ðən',
  the: 'ðə',
  them: 'ðəm',
  to: 'tə',
  was: 'wəz',
  were: 'wər',
  would: 'wəd',
  your: 'jər',
}
const VOWEL = '[iɪɛæɑɔʊuʌəaeo]'
export const startsWithVowel = (ipa: string) => new RegExp(`^${VOWEL}`).test(ipa.replace(/[ˈˌ]/g, ''))
// t between a vowel (or vowel + r) and an unstressed vowel: water, quieter, party. Not before /ən/: important and
// certain have a held t, not a flap
const flapInside = (ipa: string) => ipa.replace(new RegExp(`(?<=${VOWEL}r?)t(?=${VOWEL})(?!ən)`, 'g'), 'ɾ')

// Words whose first CMUdict form is the less common reading in learner sentences: live is a verb far more often
const PREFERRED: Record<string, string> = { live: 'lɪv' }

const NUMBERS = ['ˈzɪroʊ', 'wʌn', 'tu', 'θri', 'fɔr', 'faɪv', 'sɪks', 'ˈsɛvən', 'eɪt', 'naɪn', 'tɛn']

function strong(word: string, dict: IpaDict): string | null {
  if (/^\d+$/.test(word)) return NUMBERS[Number(word)] ?? null
  const forms = EXTRA_WORDS[word] ?? dict[word]
  if (forms) return Object.hasOwn(PREFERRED, word) && forms.includes(PREFERRED[word]) ? PREFERRED[word] : forms[0]
  if (word.includes('-')) {
    const parts = word.split('-').map((part) => dict[part]?.[0])
    if (parts.every(Boolean)) {
      // One stress mark for the whole word, on its first stressed part
      const joined = parts.map((part, index) => (index === 0 ? part : part?.replace(/[ˈˌ]/g, ''))).join('')
      return joined.includes('ˈ') ? joined : `ˈ${joined}`
    }
  }
  return null
}

/**
 * One word of a drafted line: `word` lower case for lookups, `text` as the line writes it, `ipa` without the
 * punctuation (null when CMUdict lacks the word), `after` the punctuation that follows it.
 */
export type DraftWord = { word: string; text: string; ipa: string | null; after: string }

/** The words of a line with their drafted IPA: CMUdict forms, weak function words inside the sentence, the flap t. */
export function draftWords(line: string, dict: IpaDict): DraftWord[] {
  const list = lineTokens(line)
  return list.map((token, index) => {
    let ipa = strong(token.word, dict)
    if (ipa === null) return { word: token.word, text: token.text, ipa, after: token.after }
    const ends = token.after !== '' || index === list.length - 1
    const next = list[index + 1]
    if (!ends && Object.hasOwn(WEAK, token.word)) ipa = WEAK[token.word]
    if (!ends && next) {
      const nextIpa = strong(next.word, dict) ?? ''
      if (token.word === 'the' && startsWithVowel(nextIpa)) ipa = 'ði'
      if (token.word === 'and' && startsWithVowel(nextIpa)) ipa = 'ənd'
      if (token.word === 'to' && startsWithVowel(nextIpa)) ipa = 'tu'
      // Across words: get it, what about
      if (new RegExp(`${VOWEL}r?t$`).test(ipa) && startsWithVowel(nextIpa)) ipa = `${ipa.slice(0, -1)}ɾ`
    }
    return { word: token.word, text: token.text, ipa: flapInside(ipa), after: token.after }
  })
}

/** A draft American IPA line, as `draftWords` drafts it. Words CMUdict lacks come out as ??word. */
export function draftLine(line: string, dict: IpaDict): string {
  return draftWords(line, dict)
    .map((word) => (word.ipa ?? `??${word.word}`) + word.after)
    .join(' ')
}
