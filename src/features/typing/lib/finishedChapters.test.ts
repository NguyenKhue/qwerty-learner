import { finishedChapters } from './finishedChapters'
import { describe, expect, it } from 'vitest'

describe('finishedChapters', () => {
  it('collects every chapter with at least one finished run', () => {
    expect(finishedChapters([{ chapter: 2 }, { chapter: 0 }, { chapter: 2 }])).toEqual(new Set([0, 2]))
  })

  it('ignores records that are not of a chapter (reviews and other modes)', () => {
    expect(finishedChapters([{ chapter: null }, { chapter: -1 }, { chapter: 1 }])).toEqual(new Set([1]))
  })
})
