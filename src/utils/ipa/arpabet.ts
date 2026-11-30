/**
 * Converts CMUdict's ARPAbet into the IPA notation of the app's IPA chart (General American, plain /r/,
 * "ər" for ER, "ʌ" for stressed AH and "ə" for unstressed AH). Stress marks go before the onset of the
 * stressed syllable, taken as the longest legal English onset before its vowel; one-syllable words get none.
 */

const VOWELS: Record<string, string> = {
  AA: 'ɑ',
  AE: 'æ',
  AO: 'ɔ',
  AW: 'aʊ',
  AY: 'aɪ',
  EH: 'ɛ',
  ER: 'ər',
  EY: 'eɪ',
  IH: 'ɪ',
  IY: 'i',
  OW: 'oʊ',
  OY: 'ɔɪ',
  UH: 'ʊ',
  UW: 'u',
}

const CONSONANTS: Record<string, string> = {
  B: 'b',
  CH: 'tʃ',
  D: 'd',
  DH: 'ð',
  F: 'f',
  G: 'ɡ',
  HH: 'h',
  JH: 'dʒ',
  K: 'k',
  L: 'l',
  M: 'm',
  N: 'n',
  NG: 'ŋ',
  P: 'p',
  R: 'r',
  S: 's',
  SH: 'ʃ',
  T: 't',
  TH: 'θ',
  V: 'v',
  W: 'w',
  Y: 'j',
  Z: 'z',
  ZH: 'ʒ',
}

// Consonant clusters English allows at the start of a syllable (single consonants other than NG are all allowed)
const CLUSTER_ONSETS = new Set(
  [
    'P L', 'P R', 'P Y', 'B L', 'B R', 'B Y', 'T R', 'T W', 'D R', 'D W', 'K L', 'K R', 'K W', 'K Y', 'G L', 'G R', 'G W',
    'F L', 'F R', 'F Y', 'V Y', 'TH R', 'TH W', 'SH R', 'HH Y', 'M Y', 'N Y', 'L Y',
    'S P', 'S T', 'S K', 'S M', 'S N', 'S L', 'S W', 'S F', 'S P L', 'S P R', 'S T R', 'S K R', 'S K W', 'S K Y', 'S P Y', 'S M Y',
  ], // prettier-ignore
)

const isLegalOnset = (cluster: string[]) =>
  cluster.length === 0 || (cluster.length === 1 ? cluster[0] !== 'NG' : CLUSTER_ONSETS.has(cluster.join(' ')))

const baseOf = (phone: string) => phone.replace(/[012]$/, '')
const isVowel = (phone: string) => baseOf(phone) === 'AH' || baseOf(phone) in VOWELS

function phoneToIpa(phone: string): string {
  const base = baseOf(phone)
  if (base === 'AH') return phone.endsWith('0') ? 'ə' : 'ʌ'
  return VOWELS[base] ?? CONSONANTS[base] ?? ''
}

export function arpabetToIpa(phones: string[]): string {
  const vowelAt = phones.flatMap((phone, i) => (isVowel(phone) ? [i] : []))
  // Where each stress mark goes: before the onset of its syllable
  const marks = new Map<number, string>()
  if (vowelAt.length > 1) {
    vowelAt.forEach((v, n) => {
      const stress = phones[v].slice(-1)
      if (stress !== '1' && stress !== '2') return
      const mark = stress === '1' ? 'ˈ' : 'ˌ'
      if (n === 0) {
        marks.set(0, mark)
        return
      }
      const cluster = phones.slice(vowelAt[n - 1] + 1, v)
      let start = cluster.length
      while (start > 0 && isLegalOnset(cluster.slice(start - 1))) start -= 1
      marks.set(vowelAt[n - 1] + 1 + start, mark)
    })
  }
  return phones.map((phone, i) => (marks.get(i) ?? '') + phoneToIpa(phone)).join('')
}

/** One line of cmudict.dict: `word PH ON ES`, `word(2) …` for a variant, `# comment` after the phones. */
export function parseCmudictLine(line: string): { word: string; phones: string[] } | null {
  const text = line.replace(/#.*$/, '').trim()
  if (!text || text.startsWith(';;;')) return null
  const [head, ...phones] = text.split(/\s+/)
  if (phones.length === 0) return null
  return { word: head.replace(/\(\d+\)$/, ''), phones }
}
