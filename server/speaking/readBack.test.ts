// @vitest-environment node
import { READ_BACK_SHARE, readBackShare } from './readBack'
import { describe, expect, it } from 'vitest'

const model =
  'I have worked with people from Japan and India, and it was a great experience. My Japanese colleagues usually shared feedback very politely, while my Indian colleagues were more direct.'

describe('readBackShare', () => {
  it('is 1 when the learner said the model answer word for word, whatever the case and punctuation', () => {
    expect(readBackShare(model.toLowerCase().replace(/[.,]/g, ''), model)).toBe(1)
  })

  it('stays above the read-back share when the recogniser or the learner changed a few words', () => {
    const spoken =
      'I have work with people from Japan and India and it was great experience. My Japanese colleague usually share feedback very polite, while my Indian colleagues was more direct.'
    expect(readBackShare(spoken, model)).toBeGreaterThanOrEqual(READ_BACK_SHARE)
  })

  it('stays above the read-back share when the learner left out one clause', () => {
    const spoken =
      'I have worked with people from Japan and India, and it was a great experience. My Japanese colleagues usually shared feedback very politely.'
    expect(readBackShare(spoken, model)).toBeGreaterThanOrEqual(READ_BACK_SHARE)
  })

  it('falls well under it for a new answer to the same question', () => {
    const spoken =
      'Last year I worked with a team in Germany. It was hard at first because we had different working hours, but we learned to plan our meetings.'
    expect(readBackShare(spoken, model)).toBeLessThan(0.5)
  })

  it('is 0 when either side has no words', () => {
    expect(readBackShare('', model)).toBe(0)
    expect(readBackShare('Hello there', '  ')).toBe(0)
  })
})
