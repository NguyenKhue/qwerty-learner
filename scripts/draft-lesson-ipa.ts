// Usage: yarn lessons:ipa <lesson id> [--force]
// Drafts src/lessons/<collection>/<id>.ipa.ts: one American IPA line per lesson line, from CMUdict, with the common weak
// forms and the flap t applied. It is a draft: read every line and fix what depends on meaning (read, live, that, have
// as a main verb, sentence stress), then run the lesson IPA test. Words CMUdict lacks come out as ??word.
import { LESSONS, collectionSlug } from '../src/lessons'
import { EXTRA_WORDS, type IpaDict, lessonLines, lineTokens } from '../src/utils/lessons/ipa'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [id, flag] = process.argv.slice(2)
const lesson = LESSONS.find((item) => item.id === id)
if (!lesson) {
  console.error(`Usage: yarn lessons:ipa <lesson id> [--force]\nLessons: ${LESSONS.map((item) => item.id).join(', ')}`)
  process.exit(1)
}
const outFile = resolve('src/lessons', collectionSlug(lesson.collection), `${lesson.id}.ipa.ts`)
if (existsSync(outFile) && flag !== '--force') {
  console.error(`${outFile} exists; pass --force to overwrite it`)
  process.exit(1)
}

const dict = JSON.parse(readFileSync(resolve('public/data/cmudict-ipa.json'), 'utf8')) as IpaDict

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
const startsWithVowel = (ipa: string) => new RegExp(`^${VOWEL}`).test(ipa.replace(/[ˈˌ]/g, ''))
// t between a vowel (or vowel + r) and an unstressed vowel: water, quieter, party. Not before /ən/: important and
// certain have a held t, not a flap
const flapInside = (ipa: string) => ipa.replace(new RegExp(`(?<=${VOWEL}r?)t(?=${VOWEL})(?!ən)`, 'g'), 'ɾ')

const NUMBERS = ['ˈzɪroʊ', 'wʌn', 'tu', 'θri', 'fɔr', 'faɪv', 'sɪks', 'ˈsɛvən', 'eɪt', 'naɪn', 'tɛn']

function strong(word: string): string {
  if (/^\d+$/.test(word)) return NUMBERS[Number(word)] ?? `??${word}`
  const forms = EXTRA_WORDS[word] ?? dict[word]
  if (forms) return forms[0]
  if (word.includes('-')) {
    const parts = word.split('-').map((part) => dict[part]?.[0])
    if (parts.every(Boolean)) {
      // One stress mark for the whole word, on its first stressed part
      const joined = parts.map((part, index) => (index === 0 ? part : part?.replace(/[ˈˌ]/g, ''))).join('')
      return joined.includes('ˈ') ? joined : `ˈ${joined}`
    }
  }
  return `??${word}`
}

function draftLine(line: string): string {
  const list = lineTokens(line)
  const words = list.map((token, index) => {
    const ends = token.after !== '' || index === list.length - 1
    const next = list[index + 1]
    let ipa = strong(token.word)
    if (!ends && Object.hasOwn(WEAK, token.word)) ipa = WEAK[token.word]
    if (!ends && next) {
      const nextIpa = strong(next.word)
      if (token.word === 'the' && startsWithVowel(nextIpa)) ipa = 'ði'
      if (token.word === 'and' && startsWithVowel(nextIpa)) ipa = 'ənd'
      if (token.word === 'to' && startsWithVowel(nextIpa)) ipa = 'tu'
      // Across words: get it, what about
      if (new RegExp(`${VOWEL}r?t$`).test(ipa) && startsWithVowel(nextIpa)) ipa = `${ipa.slice(0, -1)}ɾ`
    }
    return flapInside(ipa) + token.after
  })
  return words.join(' ')
}

const entries = lessonLines(lesson).map((line) => `  ${JSON.stringify(line)}: ${JSON.stringify(draftLine(line))},`)
writeFileSync(
  outFile,
  `// American IPA (connected speech) for every line of "${lesson.title}", keyed by the exact source line.
// Drafted by \`yarn lessons:ipa ${lesson.id}\`, then read and corrected by hand; checked by src/lessons/ipa.test.ts.
export const ipa: Record<string, string> = {
${entries.join('\n')}
}
`,
)
console.log(`Wrote ${entries.length} lines to ${outFile}`)
