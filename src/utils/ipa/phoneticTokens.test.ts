import { type PhoneticToken, splitPhonetic, tokenWords } from './phoneticTokens'
import { describe, expect, it } from 'vitest'

// "[ˈ]k|w" style: sounds as their chart symbol, plain text in brackets
const show = (tokens: PhoneticToken[]) => tokens.map((t) => (t.kind === 'sound' ? t.symbol : `[${t.text}]`)).join('|')
const notes = (tokens: PhoneticToken[]) => tokens.flatMap((t) => (t.kind === 'sound' && t.note ? [t.note] : []))

describe('splitPhonetic', () => {
  it('splits chart symbols, keeping digraphs whole and stress marks plain', () => {
    expect(show(splitPhonetic('ˈkwɛstʃən'))).toBe('[ˈ]|k|w|ɛ|s|tʃ|ə|n')
    expect(show(splitPhonetic('ˈmeɪdʒər'))).toBe('[ˈ]|m|eɪ|dʒ|ə|r')
    expect(notes(splitPhonetic('ˈkwɛstʃən'))).toEqual([])
  })

  it('keeps the set text of each sound, length marks included', () => {
    const tokens = splitPhonetic('rɪˈvjuː')
    expect(show(tokens)).toBe('r|ɪ|[ˈ]|v|j|u')
    expect(tokens.map((t) => t.text).join('')).toBe('rɪˈvjuː')
    expect(notes(tokens)).toEqual(['This set writes /uː/; the chart writes /u/'])
  })

  it('maps other spellings to the chart symbol with a note', () => {
    expect(show(splitPhonetic('aɪˈdentɪfaɪ'))).toBe('aɪ|[ˈ]|d|ɛ|n|t|ɪ|f|aɪ')
    expect(notes(splitPhonetic('aɪˈdentɪfaɪ'))).toEqual(['This set writes /e/; the chart writes /ɛ/'])
    expect(show(splitPhonetic('ˋpærəsaIt'))).toBe('[ˋ]|p|æ|r|ə|s|aɪ|t')
    expect(show(splitPhonetic('əˈproʊʧ'))).toBe('ə|[ˈ]|p|r|oʊ|tʃ')
    expect(show(splitPhonetic("'kælkju leit"))).toBe("[']|k|æ|l|k|j|u|[ ]|l|eɪ|t")
  })

  it('maps the American flap to /t/ with a note', () => {
    const tokens = splitPhonetic('ˈkwaɪəɾər')
    expect(show(tokens)).toBe('[ˈ]|k|w|aɪ|ə|t|ə|r')
    expect(notes(tokens)).toEqual(['/ɾ/ is the American flap: a t between vowels said like a quick, soft d'])
  })

  it('says /ər/ for the r-coloured vowels', () => {
    const tokens = splitPhonetic('ˈstætʃɚ')
    expect(show(tokens)).toBe('[ˈ]|s|t|æ|tʃ|ə')
    expect(notes(tokens)).toEqual(['This set writes /ɚ/; the chart writes /ər/ (ə then r)'])
    expect(show(splitPhonetic('bɜːrst'))).toBe('b|ə|r|s|t')
  })

  it('points British symbols to the nearest American sound', () => {
    expect(show(splitPhonetic('kɒstɪˈfɛktɪv'))).toBe('k|ɑ|s|t|ɪ|[ˈ]|f|ɛ|k|t|ɪ|v')
    expect(notes(splitPhonetic('kənˈsəʊl'))).toEqual(['/əʊ/ is British; the nearest American sound is /oʊ/'])
  })

  it('adds no note for look-alike code points', () => {
    expect(show(splitPhonetic('ˈprɑɡrɛs'))).toBe('[ˈ]|p|r|ɑ|g|r|ɛ|s')
    expect(notes(splitPhonetic('ˈprɑɡrɛs'))).toEqual([])
  })

  it('splits every variant and keeps the separators plain', () => {
    expect(show(splitPhonetic('ðə; ði'))).toBe('ð|ə|[; ]|ð|i')
  })

  it('leaves text that is not a phonetic as one plain token', () => {
    const plain = (text: string) => expect(splitPhonetic(text)).toEqual([{ kind: 'text', text }])
    plain('NoPhoneticSymbolUS')
    plain('chokehold')
    plain('ˈɪmpɔːt/ n. 进口产品 /ɪmˈpɔːt')
    plain('É™ËˆfÉ”ËrdÉ™bl')
    expect(splitPhonetic('mind', 'Mind')).toEqual([{ kind: 'text', text: 'mind' }])
    expect(splitPhonetic('')).toEqual([])
  })
})

describe('splitPhonetic with notes in the phonetic', () => {
  it('keeps labels in brackets plain but splits optional sounds', () => {
    expect(show(splitPhonetic('ˈɑːnsə(r); (US) ˈænsər'))).toBe('[ˈ]|ɑ|n|s|ə|[(]|r|[); (US) ˈ]|æ|n|s|ə|r')
    expect(show(splitPhonetic("'æɡrɪɡət; (for v.) æɡrɪˌɡet"))).toBe("[']|æ|g|r|ɪ|g|ə|t|[; (for v.) ]|æ|g|r|ɪ|[ˌ]|g|ɛ|t")
  })

  it('reads older American notation', () => {
    expect(show(splitPhonetic('rɪˈvok'))).toBe('r|ɪ|[ˈ]|v|oʊ|k')
  })
})

describe('tokenWords', () => {
  it('gives each token the space-separated word it sits in, punctuation-only chunks skipped', () => {
    const phonetic = 'ˈpleɪər: ɡreɪt nuz! ... ju'
    const tokens = splitPhonetic(phonetic)
    const words = tokenWords(phonetic, tokens)
    const of = (symbolIndex: number) => words[tokens.findIndex((t, i) => t.kind === 'sound' && i >= symbolIndex)]
    expect(words.length).toBe(tokens.length)
    expect(of(0)).toBe(0) // p of player
    expect(words[tokens.findIndex((t) => t.kind === 'sound' && t.symbol === 'u')]).toBe(2) // u of nuz
    expect(words[tokens.length - 1]).toBe(3) // u of ju, after "..."
  })
})
