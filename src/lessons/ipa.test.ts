import { LESSONS } from '.'
import { type IpaDict, checkLessonIpa } from '@/utils/lessons/ipa'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const dict = JSON.parse(readFileSync(resolve(__dirname, '../../public/data/cmudict-ipa.json'), 'utf8')) as IpaDict

describe('lesson IPA', () => {
  it.each(LESSONS.map((lesson) => [lesson.id, lesson] as const))('%s has a matching IPA line for every line', (_, lesson) => {
    expect(checkLessonIpa(lesson, lesson.ipa, dict)).toEqual([])
  })
})
