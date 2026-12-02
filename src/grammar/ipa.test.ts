import { TOPICS } from '.'
import { topicLines } from '@/utils/grammar/ipa'
import { type IpaDict, checkIpaLines } from '@/utils/lessons/ipa'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const dict = JSON.parse(readFileSync(resolve(__dirname, '../../public/data/cmudict-ipa.json'), 'utf8')) as IpaDict

describe('grammar topic IPA', () => {
  it('checks the topics that are written', () => {
    expect(Array.isArray(TOPICS)).toBe(true)
  })

  it.each(TOPICS.map((topic) => [topic.id, topic] as const))('%s has a matching IPA line for every example', (_, topic) => {
    expect(checkIpaLines(topicLines(topic), topic.ipa, dict)).toEqual([])
  })
})
