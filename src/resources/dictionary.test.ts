import { dictionaries, idDictionaryMap } from './dictionary'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('built-in dictionaries', () => {
  it('gives every dictionary its own id', () => {
    const seen = new Set<string>()
    const duplicates = dictionaries.map((dict) => dict.id).filter((id) => (seen.has(id) ? true : (seen.add(id), false)))
    expect(duplicates).toEqual([])
  })

  it('looks up each dictionary by its id', () => {
    for (const dict of dictionaries) expect(idDictionaryMap[dict.id]).toBe(dict)
  })

  it('points every Overfrequency level at its own word file', () => {
    const levels = dictionaries.filter((dict) => dict.name.startsWith('Overfrequency Words level'))
    expect(levels.map((dict) => [dict.id, dict.url])).toEqual([
      ['frequently_used_words01', '/dicts/frequently_used_word01.json'],
      ['frequently_used_words02', '/dicts/frequently_used_word02.json'],
      ['frequently_used_words03', '/dicts/frequently_used_word03.json'],
    ])
    for (const dict of levels) expect(existsSync(join(__dirname, '../../public', dict.url))).toBe(true)
  })
})
