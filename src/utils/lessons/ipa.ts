import type { Block, Lesson } from '@/lessons/types'

/**
 * The American IPA lines of a lesson: which lines need one, and a check of each word against CMUdict. A lesson's IPA
 * is connected speech (weak forms, the flap t), so a word passes when it matches a CMUdict form up to stress marks
 * and flaps, or is one of the weak forms below.
 */

export type IpaDict = Record<string, string[]>

/** Weak forms of function words, as said inside a sentence; CMUdict mostly lists only the strong ones. */
export const WEAK_FORMS: Record<string, string[]> = {
  a: ['ə'],
  an: ['ən'],
  and: ['ən', 'ənd'],
  are: ['ər'],
  as: ['əz'],
  at: ['ət'],
  but: ['bət'],
  can: ['kən'],
  could: ['kəd'],
  do: ['də'],
  does: ['dəz'],
  for: ['fər'],
  from: ['frəm'],
  had: ['həd', 'əd'],
  has: ['həz', 'əz'],
  have: ['həv', 'əv'],
  her: ['hər', 'ər'],
  him: ['ɪm'],
  his: ['ɪz'],
  of: ['əv'],
  or: ['ər'],
  should: ['ʃəd'],
  some: ['səm'],
  than: ['ðən'],
  that: ['ðət'],
  the: ['ðə'],
  them: ['ðəm'],
  there: ['ðər'],
  to: ['tə'],
  us: ['əs'],
  was: ['wəz'],
  were: ['wər'],
  will: ['wəl'],
  would: ['wəd'],
  you: ['jə'],
  your: ['jər'],
}

/**
 * A note for the popover's whole-word recording, which says the word on its own: for a function word written in its
 * weak form, the recording's strong form is not what the line means.
 */
export function wordNote(word: string, written: string): string | null {
  const weak = Object.hasOwn(WEAK_FORMS, word) ? WEAK_FORMS[word] : []
  const form = written.replace(/[ˈˌ]/g, '')
  return weak.includes(form) ? `The recording says “${word}” on its own; in this sentence it is the weak /${form}/.` : null
}

/** Words the lessons use that CMUdict does not have (or has only in a form the lessons do not mean). */
export const EXTRA_WORDS: Record<string, string[]> = {
  // an ordinal in a line (the 21st century)
  '21st': ['ˌtwɛntiˈfərst'],
  // a dictionary abbreviation, read as the full word
  adj: ['ˈædʒɪktɪv'],
  'a.m': ['ˌeɪˈɛm'],
  // AI is read as letter names
  ai: ['ˌeɪˈaɪ'],
  cafés: ['kæˈfeɪz'],
  calc: ['kælk'],
  chatgpt: ['ˌtʃætˌdʒiˌpiˈti'],
  colchester: ['ˈkoʊlˌtʃɛstər'],
  facetime: ['ˈfeɪsˌtaɪm'],
  collocations: ['ˌkɑləˈkeɪʃənz'],
  iwork: ['ˈaɪˌwərk'],
  // IT (information technology) is read as letter names; the pronoun /ɪt/ stays first for the drafter.
  it: ['ɪt', 'ˌaɪˈti'],
  korea: ['kəˈriə'],
  korean: ['kəˈriən'],
  libreoffice: ['ˌlibrəˈɔfɪs'],
  // MP3 is read as letter names and a number
  mp3: ['ˌɛmˌpiˈθri'],
  'p.m': ['ˌpiˈɛm'],
  podcasts: ['ˈpɑdˌkæsts'],
  prezi: ['ˈprɛzi'],
  skyrim: ['ˈskaɪrɪm'],
  streetlights: ['ˈstritˌlaɪts'],
  touchscreen: ['ˈtʌtʃˌskrin'],
  touchscreens: ['ˈtʌtʃˌskrinz'],
  // "used to" (a past habit; be used to) is /just/; the plain past of "use" (/juzd/) stays first for the drafter.
  used: ['juzd', 'just'],
  webex: ['ˈwɛbˌɛks'],
  'wi-fi': ['ˈwaɪfaɪ'],
}

export const NUMBERING = /^\s*(?:\d{1,2}|[A-Za-z])[.)]\s+/
export const GAP = /\[([^\]|]*)(?:\|[^\]]*)?\]/g
const EDGE_MARKS = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu
const STRESS = /[ˈˌ]/g

/** `word` is lower case for lookups; `text` keeps the line's own case (Spain, I) for display. */
export type LineToken = { word: string; text: string; after: string }

/**
 * The words of a source line, lower case, each with the punctuation after it: numbering and bold marks dropped, gaps
 * filled with their first answer, a range such as 1-3 or A-C read as "1 to 3".
 */
export function lineTokens(line: string): LineToken[] {
  return line
    .replace(NUMBERING, '')
    .replace(GAP, '$1')
    .replace(/\*\*/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\b(\d+|[A-Z])-(\d+|[A-Z])\b/g, '$1 to $2')
    .split(/[\s/—–]+/)
    .map((raw) => ({
      word: raw.replace(EDGE_MARKS, '').toLowerCase(),
      text: raw.replace(EDGE_MARKS, ''),
      after: (/[,.?!;:]+["”)]*$/.exec(raw)?.[0] ?? '').replace(/["”)]/g, ''),
    }))
    .filter((token) => token.word !== '')
}

/** The words of a source line, as `lineTokens` reads them. */
export function lineWords(line: string): string[] {
  return lineTokens(line).map((token) => token.word)
}

/** The words of an IPA line, punctuation dropped. */
export function ipaWords(ipa: string): string[] {
  return ipa
    .split(/\s+/)
    .map((word) => word.replace(/[,.?!;:"“”()…]/g, ''))
    .filter((word) => word !== '')
}

/** True when the written IPA is one of the forms: stress marks are ignored and /ɾ/ stands for t or d. */
function matchesAny(written: string, forms: string[]): boolean {
  const target = written.replace(STRESS, '')
  return forms.some((form) => {
    const plain = form.replace(STRESS, '')
    if (plain.length !== target.length) return false
    return [...target].every((char, index) => char === plain[index] || (char === 'ɾ' && (plain[index] === 't' || plain[index] === 'd')))
  })
}

function formsOf(word: string, dict: IpaDict): string[] {
  return [...(dict[word] ?? []), ...(EXTRA_WORDS[word] ?? []), ...(Object.hasOwn(WEAK_FORMS, word) ? WEAK_FORMS[word] : [])]
}

/** Every way to say a hyphenated word: the forms of its parts, joined. */
function joinedForms(word: string, dict: IpaDict): string[] {
  return word
    .split('-')
    .reduce<string[]>((joined, part) => joined.flatMap((start) => formsOf(part, dict).map((form) => start + form)), [''])
}

/** Whether `written` is a way to say `word` (lower case, as `lineWords` gives it). */
export function matchesPronunciation(word: string, written: string, dict: IpaDict): boolean {
  // A number or a clock time (7:30) is read by meaning; its IPA is written by hand
  if (/^\d+(?::\d+)?$/.test(word)) return true
  if (matchesAny(written, formsOf(word, dict))) return true
  return word.includes('-') && matchesAny(written, joinedForms(word, dict))
}

const linesOf = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')

function blockLines(block: Block): string[] {
  switch (block.kind) {
    case 'text':
    case 'gap-text':
      return linesOf(block.text)
    case 'list':
      return block.items
    case 'yes-no':
      return block.items.map((item) => item.text)
    case 'tick':
    case 'categorize':
      return [...(block.groups ?? []).map((group) => group.label).filter((label) => label !== ''), ...block.items.map((item) => item.text)]
    case 'questions':
      return block.items.flatMap((item) => [item.text, item.answer])
    case 'speak':
      return block.prompts.map((prompt) => prompt.text)
    case 'game':
      return [...linesOf(block.rules), ...block.example, ...block.cards.flatMap((card) => [card.title, card.text])]
    case 'table':
      return [...block.columns, ...block.rows]
    case 'image':
    case 'video':
    case 'link':
    case 'role-play': // its cards are on the slide as text blocks; its other lines are written by the AI
      return []
  }
}

/** Every line of a lesson that gets an IPA line, in page order, each once. */
export function lessonLines(lesson: Lesson): string[] {
  const lines = lesson.slides.flatMap((slide) => [
    slide.heading,
    ...(slide.instruction ? [slide.instruction] : []),
    ...slide.blocks.flatMap(blockLines),
  ])
  return [...new Set(lines)].filter((line) => line.trim() !== '')
}

/** What is wrong with an IPA map for these lines; empty when every line has a matching IPA line and no entry is left over. */
export function checkIpaLines(lines: string[], ipa: Record<string, string>, dict: IpaDict): string[] {
  const known = new Set(lines)
  const problems: string[] = []
  for (const line of lines) if (!Object.hasOwn(ipa, line)) problems.push(`missing: "${line}"`)
  for (const key of Object.keys(ipa)) if (!known.has(key)) problems.push(`unused: "${key}"`)
  for (const line of lines) {
    if (!Object.hasOwn(ipa, line)) continue
    if (ipa[line].includes('??')) {
      problems.push(`unfinished draft: "${line}"`)
      continue
    }
    const words = lineWords(line)
    const written = ipaWords(ipa[line])
    if (words.length !== written.length) {
      problems.push(`word count: "${line}" has ${words.length} words, its IPA ${written.length}`)
      continue
    }
    words.forEach((word, index) => {
      if (!matchesPronunciation(word, written[index], dict)) problems.push(`${word} /${written[index]}/ in "${line}"`)
    })
  }
  return problems
}

/** What is wrong with a lesson's IPA map; empty when every line has a matching IPA line. */
export function checkLessonIpa(lesson: Lesson, ipa: Record<string, string>, dict: IpaDict): string[] {
  return checkIpaLines(lessonLines(lesson), ipa, dict)
}
