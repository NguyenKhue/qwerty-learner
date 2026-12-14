import type { RegularVerb } from '@/resources/regularVerbs'
import type { IpaDict } from '@/utils/readIpa/session'

export type EdSound = 't' | 'd' | 'ɪd'
export type SpellingRule = 'ed' | 'e-d' | 'y-ied' | 'double'
export type RegularItem = { verb: RegularVerb; ipa: string; sound: EdSound; rule: SpellingRule }
export type RegularAnswer = { past: string; sound: EdSound }

/** The sounds in the order of their keys, 1 to 3. */
export const ED_SOUNDS: EdSound[] = ['t', 'd', 'ɪd']

// The last letter of these IPA symbols marks a voiceless sound; `tʃ` ends in ʃ and `ks` in s
const VOICELESS = new Set(['p', 'k', 'f', 'θ', 's', 'ʃ'])

/** How "-ed" sounds after a base form, from the base's IPA. */
export function edSound(baseIpa: string): EdSound {
  const last = baseIpa.replace(/[ˈˌ]/g, '').trim().slice(-1)
  if (last === 't' || last === 'd') return 'ɪd'
  return VOICELESS.has(last) ? 't' : 'd'
}

/** The spelling rule a verb's past form follows. */
export function spellingRule(verb: RegularVerb): SpellingRule {
  const { base, past } = verb
  if (past === `${base}ed`) return 'ed'
  if (base.endsWith('e') && past === `${base}d`) return 'e-d'
  if (/[^aeiou]y$/.test(base) && past === `${base.slice(0, -1)}ied`) return 'y-ied'
  if (past === `${base}${base.slice(-1)}ed`) return 'double'
  throw new Error(`No spelling rule for ${base} → ${past}`)
}

/** The past form, ignoring spaces and capitals; British English's doubled final "l" (travelled) counts too. */
export function isRightPast(typed: string, verb: RegularVerb): boolean {
  const answer = typed.trim().toLowerCase()
  if (answer === '') return false
  if (answer === verb.past) return true
  return verb.base.endsWith('l') && verb.past === `${verb.base}ed` && answer === `${verb.base}led`
}

export function isRightRegular(item: RegularItem, answer: RegularAnswer): boolean {
  return isRightPast(answer.past, item.verb) && answer.sound === item.sound
}

export function pastIpa(item: RegularItem): string {
  return `${item.ipa}${item.sound}`
}

/** Verbs CMUdict has whose past form changes spelling or whose "-ed" is /t/ or /ɪd/, in input order. */
export function trickyRegularItems(verbs: RegularVerb[], dict: IpaDict): RegularItem[] {
  const items: RegularItem[] = []
  for (const verb of verbs) {
    const key = verb.base.toLowerCase()
    const ipa = Object.hasOwn(dict, key) ? dict[key][0] : undefined
    if (ipa === undefined) continue
    const rule = spellingRule(verb)
    const sound = edSound(ipa)
    if (rule === 'double' || rule === 'y-ied' || sound !== 'd') items.push({ verb, ipa, sound, rule })
  }
  return items
}

export const RULE_TIPS: Record<SpellingRule, string> = {
  ed: 'Thêm -ed vào sau động từ: walk → walked. Động từ tận cùng bằng w, x, y (sau nguyên âm) không gấp đôi: snow → snowed, fix → fixed, play → played.',
  'e-d': 'Động từ tận cùng bằng -e chỉ thêm -d: bake → baked.',
  'y-ied': 'Phụ âm + y: đổi y thành i rồi thêm -ed: carry → carried.',
  double:
    'Động từ một âm tiết, hoặc trọng âm rơi vào âm tiết cuối, tận cùng bằng phụ âm – nguyên âm – phụ âm: gấp đôi phụ âm cuối rồi thêm -ed: stop → stopped, admit → admitted.',
}

export const SOUND_TIPS: Record<EdSound, string> = {
  t: 'Đọc /t/ sau âm vô thanh /p k f θ s ʃ tʃ/: watched, stopped, laughed.',
  d: 'Đọc /d/ sau âm hữu thanh và nguyên âm: played, opened, called.',
  ɪd: 'Đọc /ɪd/, thêm một âm tiết, sau /t/ và /d/: wanted, needed.',
}
