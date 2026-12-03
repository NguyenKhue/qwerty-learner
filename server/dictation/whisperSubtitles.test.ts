// @vitest-environment node
import { segmentsToJson3 } from './whisperSubtitles'
import { parseSubtitles } from '@/utils/dictation/captions'
import { buildSentences } from '@/utils/dictation/sentences'
import { describe, expect, it } from 'vitest'

const segments = [
  {
    startMs: 1000,
    endMs: 4000,
    words: [
      { text: 'New', startMs: 1000 },
      { text: 'laws', startMs: 1300 },
      { text: 'start', startMs: 1700 },
      { text: 'today.', startMs: 2100 },
      { text: 'Workers', startMs: 3000 },
    ],
  },
  {
    startMs: 4000,
    endMs: 6000,
    words: [
      { text: 'can', startMs: 4000 },
      { text: 'disconnect.', startMs: 4400 },
    ],
  },
]

describe('segmentsToJson3', () => {
  it('writes a json3 file whose words keep their own start times', () => {
    const file = segmentsToJson3(segments)
    expect(file.format).toBe('json3')
    const words = parseSubtitles(file.text, file.format)
    expect(words.map((w) => [w.text, w.startMs])).toEqual([
      ['New', 1000],
      ['laws', 1300],
      ['start', 1700],
      ['today.', 2100],
      ['Workers', 3000],
      ['can', 4000],
      ['disconnect.', 4400],
    ])
  })

  it('gives sentences split at the punctuation Whisper wrote, across its segments', () => {
    const file = segmentsToJson3(segments)
    const sentences = buildSentences(parseSubtitles(file.text, file.format), 7000)
    expect(sentences.map((s) => s.en)).toEqual(['New laws start today.', 'Workers can disconnect.'])
    expect(sentences[1].start).toBeLessThanOrEqual(3)
  })
})
