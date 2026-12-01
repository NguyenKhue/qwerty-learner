import { IPA_SOUNDS } from '@/resources/ipa'

/**
 * Splits a set's phonetic text into the sounds of the IPA chart and the plain text around them (stress
 * marks, brackets, separators). The sets write the same sound in several notations (`e`/`ɛ`, `iː`/`i`,
 * `I`/`ɪ`, `ʧ`/`tʃ`, British `ɒ`), so each spelling maps to the chart's symbol, with a note when it differs.
 */

export type PhoneticToken = { kind: 'text'; text: string } | { kind: 'sound'; text: string; symbol: string; note: string | null }

type Kind = 'same' | 'spelling' | 'british' | 'rhotic' | 'flap'

const CHART = new Set(IPA_SOUNDS.map((sound) => sound.symbol))

// Spellings other than the chart's own symbols. 'same' ones look like the chart's symbol (other code points)
const ALIASES: Array<[string, string, Kind]> = [
  ['t͡ʃ', 'tʃ', 'spelling'],
  ['d͡ʒ', 'dʒ', 'spelling'],
  ['ʧ', 'tʃ', 'spelling'],
  ['ʤ', 'dʒ', 'spelling'],
  ['ɡ', 'g', 'same'],
  ['ә', 'ə', 'same'],
  ['ɹ', 'r', 'spelling'],
  ['ei', 'eɪ', 'spelling'],
  ['eI', 'eɪ', 'spelling'],
  ['ai', 'aɪ', 'spelling'],
  ['aI', 'aɪ', 'spelling'],
  ['au', 'aʊ', 'spelling'],
  ['aᴜ', 'aʊ', 'spelling'],
  ['ɔi', 'ɔɪ', 'spelling'],
  ['ɔI', 'ɔɪ', 'spelling'],
  ['ou', 'oʊ', 'spelling'],
  ['əʊ', 'oʊ', 'british'],
  ['əu', 'oʊ', 'british'],
  ['ɒ', 'ɑ', 'british'],
  ['e', 'ɛ', 'spelling'],
  ['ε', 'ɛ', 'spelling'],
  ['є', 'ɛ', 'spelling'],
  ['o', 'oʊ', 'spelling'],
  ['a', 'ɑ', 'spelling'],
  ['α', 'ɑ', 'spelling'],
  ['I', 'ɪ', 'spelling'],
  ['U', 'ʊ', 'spelling'],
  ['ᴜ', 'ʊ', 'spelling'],
  ['ɾ', 't', 'flap'],
  ['ɚ', 'ə', 'rhotic'],
  ['ɝ', 'ə', 'rhotic'],
  ['ɜ', 'ə', 'rhotic'],
]

// Longest spelling first, so "eɪ" wins over "e" and "tʃ" over "t"
const SPELLINGS: Array<[string, string, Kind]> = [...[...CHART].map((s): [string, string, Kind] => [s, s, 'same']), ...ALIASES].sort(
  (a, b) => b[0].length - a[0].length,
)

// A label in brackets such as "(US)", "(for v.)" or "(adj)" is plain text; "(r)" and "(j)" are optional sounds
const LABEL = /^\([^)]*(?:[A-Z .]|[a-z]{2})[^)]*\)/

// Length marks and combining diacritics belong to the sound before them
const TRAILING = /^[ːˑ:\p{M}]/u
// A letter that is not part of any sound means the text is not a phonetic (CJK notes, "NoPhoneticSymbolUS")
const LETTER = /[\p{Ll}\p{Lu}\p{Lt}\p{Lo}]/u

function noteFor(text: string, symbol: string, kind: Kind): string | null {
  if (kind === 'british') return `/${text}/ is British; the nearest American sound is /${symbol}/`
  if (kind === 'flap') return '/ɾ/ is the American flap: a t between vowels said like a quick, soft d'
  if (kind === 'rhotic') return `This set writes /${text}/; the chart writes /ər/ (ə then r)`
  return text === symbol || (kind === 'same' && !TRAILING.test(text.slice(-1)))
    ? null
    : `This set writes /${text}/; the chart writes /${symbol}/`
}

export function splitPhonetic(phonetic: string, word?: string): PhoneticToken[] {
  const plain: PhoneticToken[] = phonetic ? [{ kind: 'text', text: phonetic }] : []
  if (word && phonetic.trim().toLowerCase() === word.trim().toLowerCase()) return plain

  const tokens: PhoneticToken[] = []
  const addText = (text: string) => {
    const last = tokens[tokens.length - 1]
    if (last?.kind === 'text') last.text += text
    else tokens.push({ kind: 'text', text })
  }

  let i = 0
  while (i < phonetic.length) {
    const label = LABEL.exec(phonetic.slice(i))
    if (label) {
      addText(label[0])
      i += label[0].length
      continue
    }
    const match = SPELLINGS.find(([spelling]) => phonetic.startsWith(spelling, i))
    if (!match) {
      const char = String.fromCodePoint(phonetic.codePointAt(i) ?? 0)
      if (LETTER.test(char)) return plain
      addText(char)
      i += char.length
      continue
    }
    const [spelling, symbol, kind] = match
    let end = i + spelling.length
    while (end < phonetic.length && TRAILING.test(phonetic[end])) end += 1
    const text = phonetic.slice(i, end)
    tokens.push({ kind: 'sound', text, symbol, note: noteFor(text, symbol, kind) })
    i = end
  }
  return tokens.some((token) => token.kind === 'sound') ? tokens : plain
}

/**
 * For each token of `splitPhonetic(phonetic)`, the index of the space-separated word it sits in. Chunks with no letter
 * ("...", "–") are not words, so the indexes line up with the words of the line the phonetic transcribes.
 */
export function tokenWords(phonetic: string, tokens: PhoneticToken[]): number[] {
  let start = 0
  return tokens.map((token) => {
    const before = phonetic.slice(0, start).split(/\s+/).slice(0, -1)
    start += token.text.length
    return before.filter((chunk) => /\p{L}/u.test(chunk)).length
  })
}
