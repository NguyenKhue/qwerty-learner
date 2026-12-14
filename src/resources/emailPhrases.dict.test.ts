import { idDictionaryMap } from './dictionary'
import { EMAIL_PHRASES, EMAIL_SITUATIONS } from './emailPhrases'
import { emailPhraseEntries, emailPhraseExtras } from '@/features/email/lib/dict'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'))

describe('Email Phrases set', () => {
  it('is declared with the number of phrases of its file', () => {
    expect(idDictionaryMap.emailPhrases).toMatchObject({
      name: 'Email Phrases',
      category: 'Grammar',
      tags: ['Email'],
      url: '/dicts/email-phrases.json',
      extrasUrl: '/dicts/email-phrases.extras.json',
    })
    expect(idDictionaryMap.emailPhrases.length).toBe(EMAIL_PHRASES.length)
  })

  it('matches the resource, so the committed files never drift', () => {
    expect(read('public/dicts/email-phrases.json')).toEqual(emailPhraseEntries(EMAIL_PHRASES))
    expect(read('public/dicts/email-phrases.extras.json')).toEqual(emailPhraseExtras(EMAIL_PHRASES, EMAIL_SITUATIONS))
  })

  it('names each card by its display text and puts the situation and partner on the back', () => {
    const formal = EMAIL_PHRASES.find((p) => p.text === 'What time would be convenient for you?')
    if (!formal) throw new Error('missing phrase')
    expect(emailPhraseEntries([formal])).toEqual([
      { name: 'What time would be convenient for you?', trans: ['Giờ nào thì tiện cho anh/chị?'], usphone: '', ukphone: '' },
    ])
    expect(emailPhraseExtras(EMAIL_PHRASES, EMAIL_SITUATIONS)[formal.text].detail).toBe(
      'Arranging meetings · Suggesting a time · formal\n↔ When would suit you?',
    )
  })
})
