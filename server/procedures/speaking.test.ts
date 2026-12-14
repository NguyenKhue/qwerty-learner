// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import { ensureSchema } from '../schema'
import { MAX_AUDIO_BYTES } from '../speaking/service'
import type { SpeakingService } from '../speaking/service'
import { handlers } from './speaking'
import type { Ctx } from './support'
import { ProcedureError } from './support'
import type { Feedback, SpeakingAttempt, SpeakingScoreInput } from '@/core/contract/speaking'
import { describe, expect, it } from 'vitest'

const feedback: Feedback = {
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Trả lời đúng câu hỏi.' },
    vocabulary: { score: 6, comment: 'Dùng được vài từ của bài.' },
    grammar: { score: 6, comment: 'Chú ý thì quá khứ.' },
    coherence: { score: 8, comment: 'Các ý nối tốt.' },
  },
  corrections: [],
  used: ['commute'],
  couldUse: ['flexible hours'],
  better: 'Yesterday I went there by train.',
}

const audio = Buffer.from('fake audio').toString('base64')

const input = (overrides: Partial<SpeakingScoreInput> = {}): SpeakingScoreInput => ({
  lessonId: 'working-around-the-world',
  promptId: 'warm-up-1',
  prompt: 'What do you do to stay healthy?',
  targets: ['commute', 'flexible hours'],
  audioBase64: audio,
  mimeType: 'audio/webm',
  durationMs: 42_000,
  ...overrides,
})

function setup() {
  const db: Db = openDb(':memory:')
  ensureSchema(db)
  const scored: SpeakingScoreInput[] = []
  const listed: string[] = []
  const played: string[] = []

  const attempt = (value: SpeakingScoreInput): SpeakingAttempt => ({
    id: '0123456789abcdef',
    lessonId: value.lessonId,
    promptId: value.promptId,
    createdAt: 777,
    durationMs: value.durationMs,
    audioFile: '0123456789abcdef.webm',
    transcript: 'I go to work by bike.',
    unclear: [],
    feedback,
    fluency: null,
    agentId: 'fake-agent',
    transcriberId: 'fake-whisper',
  })

  const speaking: SpeakingService = {
    score: async (value) => {
      scored.push(value)
      return attempt(value)
    },
    attempts: (lessonId) => {
      listed.push(lessonId)
      return []
    },
    audio: (attemptId) => {
      played.push(attemptId)
      return { mimeType: 'audio/webm', base64: audio }
    },
  }

  const ctx: Ctx = { db, now: () => 777, speaking }
  const call = (name: keyof typeof handlers, ...args: unknown[]) => (handlers[name] as (c: Ctx, a: unknown[]) => unknown)(ctx, args)
  return { db, ctx, call, scored, listed, played }
}

/** Calls a handler and returns the ProcedureError it threw, whether it threw or rejected. */
async function errorOf(run: () => unknown): Promise<ProcedureError> {
  try {
    await run()
  } catch (error) {
    expect(error).toBeInstanceOf(ProcedureError)
    return error as ProcedureError
  }
  throw new Error('The procedure did not fail')
}

describe('the speaking procedures', () => {
  it('scores a valid recording through the service', async () => {
    const { call, scored } = setup()
    const result = call('speaking.score', input({ targets: [' commute ', 'flexible hours'] }))

    expect(await result).toMatchObject({ id: '0123456789abcdef', lessonId: 'working-around-the-world' })
    expect(scored).toEqual([input({ targets: ['commute', 'flexible hours'] })])
  })

  it('refuses a lesson or prompt id that is not made of lowercase letters, digits and dashes', async () => {
    const { call, scored } = setup()
    for (const value of ['../etc/passwd', 'Working-Around', 'with space', '', 'x'.repeat(101)]) {
      expect((await errorOf(() => call('speaking.score', input({ lessonId: value })))).code).toBe('BAD_REQUEST')
      expect((await errorOf(() => call('speaking.score', input({ promptId: value })))).code).toBe('BAD_REQUEST')
    }
    expect((await errorOf(() => call('speaking.score', { ...input(), lessonId: 7 }))).code).toBe('BAD_REQUEST')
    expect(scored).toEqual([])
  })

  it('refuses a missing or empty question', async () => {
    const { call } = setup()
    expect((await errorOf(() => call('speaking.score', { ...input(), prompt: '' }))).code).toBe('BAD_REQUEST')
    expect((await errorOf(() => call('speaking.score', { ...input(), prompt: '   ' }))).code).toBe('BAD_REQUEST')
    expect((await errorOf(() => call('speaking.score', { ...input(), prompt: 42 }))).code).toBe('BAD_REQUEST')
    expect((await errorOf(() => call('speaking.score', input({ prompt: 'x'.repeat(2001) })))).code).toBe('BAD_REQUEST')
  })

  it('refuses a list of target words that is not a list of strings, or is too long', async () => {
    const { call } = setup()
    for (const targets of [undefined, 'commute', ['commute', 7], ['commute', ''], ['x'.repeat(101)]]) {
      expect((await errorOf(() => call('speaking.score', { ...input(), targets }))).code).toBe('BAD_REQUEST')
    }
    const many = Array.from({ length: 51 }, (_, index) => `word ${index}`)
    expect((await errorOf(() => call('speaking.score', input({ targets: many })))).code).toBe('BAD_REQUEST')
  })

  it('accepts the type MediaRecorder reports, codec included', async () => {
    const { call, scored } = setup()
    await call('speaking.score', input({ mimeType: 'audio/webm;codecs=opus' }))
    expect(scored.map((s) => s.mimeType)).toEqual(['audio/webm;codecs=opus'])
  })

  it('refuses an audio type the server cannot name', async () => {
    const { call, scored } = setup()
    for (const mimeType of ['audio/flac', 'audio/flac;codecs=flac', 'video/webm', '', undefined]) {
      expect((await errorOf(() => call('speaking.score', { ...input(), mimeType }))).code).toBe('BAD_REQUEST')
    }
    expect(scored).toEqual([])
  })

  it('refuses a recording that is not base64, is empty or is over the size limit', async () => {
    const { call } = setup()
    for (const value of ['', 'not base64 at all!', undefined, 42]) {
      expect((await errorOf(() => call('speaking.score', { ...input(), audioBase64: value }))).code).toBe('BAD_REQUEST')
    }
    const tooBig = Buffer.alloc(MAX_AUDIO_BYTES + 1).toString('base64')
    expect((await errorOf(() => call('speaking.score', input({ audioBase64: tooBig })))).code).toBe('BAD_REQUEST')
  })

  it('refuses a duration that is not a whole number of milliseconds', async () => {
    const { call } = setup()
    for (const durationMs of [-1, 1.5, '42000', undefined]) {
      expect((await errorOf(() => call('speaking.score', { ...input(), durationMs }))).code).toBe('BAD_REQUEST')
    }
    expect((await errorOf(() => call('speaking.score', []))).code).toBe('BAD_REQUEST')
    expect((await errorOf(() => call('speaking.score'))).code).toBe('BAD_REQUEST')
  })

  it('lists the attempts of one lesson and plays one attempt', () => {
    const { call, listed, played } = setup()
    expect(call('speaking.attempts', 'working-around-the-world')).toEqual([])
    expect(listed).toEqual(['working-around-the-world'])
    expect(call('speaking.audio', '0123456789abcdef')).toEqual({ mimeType: 'audio/webm', base64: audio })
    expect(played).toEqual(['0123456789abcdef'])
  })

  it('refuses a bad lesson or attempt id on the two read procedures', async () => {
    const { call, listed, played } = setup()
    for (const value of ['../etc', 'UPPER', '', 'x'.repeat(101), 7, undefined]) {
      expect((await errorOf(() => call('speaking.attempts', value))).code).toBe('BAD_REQUEST')
      expect((await errorOf(() => call('speaking.audio', value))).code).toBe('BAD_REQUEST')
    }
    expect(listed).toEqual([])
    expect(played).toEqual([])
  })

  it('refuses every one of the three procedures when the server has no speaking service', async () => {
    const { db } = setup()
    const ctx: Ctx = { db, now: () => 777 }
    const call = (name: keyof typeof handlers, ...args: unknown[]) => (handlers[name] as (c: Ctx, a: unknown[]) => unknown)(ctx, args)

    const message = 'Speaking is not available on this server'
    expect((await errorOf(() => call('speaking.score', input()))).message).toBe(message)
    expect((await errorOf(() => call('speaking.attempts', 'working-around-the-world'))).message).toBe(message)
    const audioError = await errorOf(() => call('speaking.audio', '0123456789abcdef'))
    expect(audioError.message).toBe(message)
    expect(audioError.code).toBe('INTERNAL')
  })
})
