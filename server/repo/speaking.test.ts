// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import { ensureSchema } from '../schema'
import { getAttempt, insertAttempt, listAttempts } from './speaking'
import type { Feedback, SpeakingAttempt } from '@/core/contract/speaking'
import { describe, expect, it } from 'vitest'

const fresh = () => {
  const db = openDb(':memory:')
  ensureSchema(db)
  return db
}

const feedback: Feedback = {
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Trả lời đúng câu hỏi.' },
    vocabulary: { score: 6, comment: 'Dùng được vài từ của bài.' },
    grammar: { score: 6, comment: 'Chú ý thì quá khứ.' },
    coherence: { score: 8, comment: 'Các ý nối với nhau tốt.' },
  },
  corrections: [{ original: 'I go there yesterday', corrected: 'I went there yesterday', why: 'Thì quá khứ đơn.' }],
  used: ['commute'],
  couldUse: ['flexible hours', 'deadline'],
  better: 'Yesterday I went there by train, which was much faster.',
}

const attempt = (id: string, createdAt = 1000, overrides: Partial<SpeakingAttempt> = {}): SpeakingAttempt => ({
  id,
  lessonId: 'working-around-the-world',
  promptId: 'warm-up-1',
  createdAt,
  durationMs: 42_000,
  audioFile: `${id}.webm`,
  transcript: 'I go there yesterday by train.',
  unclear: ['yesterday'],
  feedback,
  fluency: null,
  agentId: 'claude-cli',
  transcriberId: 'whisper-cpp:ggml-large-v3-turbo.bin',
  ...overrides,
})

describe('the speaking attempt repository', () => {
  it('reads back a saved attempt with its JSON columns', () => {
    const db: Db = fresh()
    insertAttempt(db, attempt('0123456789abcdef'))

    expect(getAttempt(db, '0123456789abcdef')).toEqual(attempt('0123456789abcdef'))
    expect(getAttempt(db, 'ffffffffffffffff')).toBeUndefined()
    db.close()
  })

  it('reads back a measured fluency', () => {
    const db = fresh()
    const fluency = { wordsPerMinute: 112, speechSeconds: 24.3, longPauses: 2, longestPauseSeconds: 2.4 }
    insertAttempt(db, attempt('0123456789abcdef', 1000, { fluency }))

    expect(getAttempt(db, '0123456789abcdef')?.fluency).toEqual(fluency)
    db.close()
  })

  it('keeps a null feedback as null', () => {
    const db = fresh()
    insertAttempt(db, attempt('0123456789abcdef', 1000, { feedback: null, transcript: '', unclear: [] }))

    const read = getAttempt(db, '0123456789abcdef')
    expect(read?.feedback).toBeNull()
    expect(read?.transcript).toBe('')
    expect(read?.unclear).toEqual([])
    db.close()
  })

  it('lists one lesson newest first and leaves other lessons out', () => {
    const db = fresh()
    insertAttempt(db, attempt('aaaaaaaaaaaaaaaa', 1000))
    insertAttempt(db, attempt('cccccccccccccccc', 3000))
    insertAttempt(db, attempt('bbbbbbbbbbbbbbbb', 2000))
    insertAttempt(db, attempt('dddddddddddddddd', 4000, { lessonId: 'technology-skills' }))

    expect(listAttempts(db, 'working-around-the-world').map((item) => item.id)).toEqual([
      'cccccccccccccccc',
      'bbbbbbbbbbbbbbbb',
      'aaaaaaaaaaaaaaaa',
    ])
    expect(listAttempts(db, 'technology-skills').map((item) => item.id)).toEqual(['dddddddddddddddd'])
    expect(listAttempts(db, 'another-lesson')).toEqual([])
    db.close()
  })

  it('refuses a second attempt with the same id', () => {
    const db = fresh()
    insertAttempt(db, attempt('0123456789abcdef'))
    expect(() => insertAttempt(db, attempt('0123456789abcdef'))).toThrow()
    db.close()
  })
})
