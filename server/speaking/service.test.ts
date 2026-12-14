// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import { ProcedureError } from '../procedures/support'
import { defaultProviders } from '../providers/config'
import type { Providers } from '../providers/resolve'
import { ProviderError } from '../providers/types'
import type { Transcript } from '../providers/types'
import { getAttempt, insertAttempt } from '../repo/speaking'
import { ensureSchema } from '../schema'
import { GRADE_SYSTEM } from './grade'
import { createSpeakingService, fluencyOf, isSilentTranscript, unclearWords } from './service'
import type { SpeakingService } from './service'
import type { Feedback, SpeakingAttempt, SpeakingScoreInput } from '@/core/contract/speaking'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const feedback: Feedback = {
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Trả lời đúng câu hỏi.' },
    vocabulary: { score: 6, comment: 'Dùng được vài từ của bài.' },
    grammar: { score: 6, comment: 'Chú ý thì quá khứ.' },
    coherence: { score: 8, comment: 'Các ý nối tốt.' },
  },
  corrections: [{ original: 'I go there yesterday', corrected: 'I went there yesterday', why: 'Thì quá khứ đơn.' }],
  used: ['commute'],
  couldUse: ['flexible hours'],
  better: 'Yesterday I went there by train.',
}

const feedbackReply = JSON.stringify({
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Trả lời đúng câu hỏi.' },
    vocabulary: { score: 6, comment: 'Dùng được vài từ của bài.' },
    grammar: { score: 6, comment: 'Chú ý thì quá khứ.' },
    coherence: { score: 8, comment: 'Các ý nối tốt.' },
  },
  corrections: [{ original: 'I go there yesterday', corrected: 'I went there yesterday', why: 'Thì quá khứ đơn.' }],
  used: ['commute'],
  couldUse: ['flexible hours'],
  better: 'Yesterday I went there by train.',
})

const AUDIO = Buffer.from('not really audio, but bytes').toString('base64')

/** A reply or an error the fake provider throws instead. */
type Answer<T> = T | Error

function take<T>(answers: Answer<T>[]): T {
  const answer = answers.shift()
  if (answer === undefined) throw new Error('The fake provider was called more often than the test planned')
  if (answer instanceof Error) throw answer
  return answer
}

/** A providers stub whose transcriber and agent answer the planned transcripts and replies and record every call. */
function fakeProviders(plan: { transcripts?: Answer<Transcript>[]; replies?: Answer<string>[] }) {
  const transcribeCalls: { file: string; existed: boolean; language: string; timeoutMs: number }[] = []
  const completeCalls: { prompt: string; timeoutMs: number; system?: string }[] = []
  const transcripts = [...(plan.transcripts ?? [])]
  const replies = [...(plan.replies ?? [])]
  const providers: Providers = {
    config: () => defaultProviders(),
    transcriber: () => ({
      id: 'fake-whisper',
      transcribe: async (file, opts) => {
        transcribeCalls.push({ file, existed: existsSync(file), language: opts.language, timeoutMs: opts.timeoutMs })
        return take(transcripts)
      },
    }),
    agent: () => ({
      id: 'fake-agent',
      complete: async (prompt, opts) => {
        completeCalls.push({ prompt, timeoutMs: opts.timeoutMs, system: opts.system })
        return take(replies)
      },
    }),
  }
  return { providers, transcribeCalls, completeCalls, transcripts, replies }
}

let db: Db
let speakingDir: string
let root: string
let clock: number

beforeEach(() => {
  db = openDb(':memory:')
  ensureSchema(db)
  root = mkdtempSync(join(tmpdir(), 'qwerty-speaking-'))
  speakingDir = join(root, 'speaking')
  clock = 1000
})

afterEach(() => {
  db.close()
  rmSync(root, { recursive: true, force: true })
})

function setup(plan: { transcripts?: Answer<Transcript>[]; replies?: Answer<string>[]; newId?: () => string }) {
  const fake = fakeProviders(plan)
  const service: SpeakingService = createSpeakingService({
    db,
    speakingDir,
    providers: fake.providers,
    now: () => clock,
    ...(plan.newId ? { newId: plan.newId } : {}),
  })
  return { service, ...fake }
}

const input = (overrides: Partial<SpeakingScoreInput> = {}): SpeakingScoreInput => ({
  lessonId: 'working-around-the-world',
  promptId: 'warm-up-1',
  prompt: 'What do you do to stay healthy?',
  targets: ['commute', 'flexible hours'],
  audioBase64: AUDIO,
  mimeType: 'audio/webm',
  durationMs: 42_000,
  ...overrides,
})

const rows = (): number => db.get<{ n: number }>('SELECT COUNT(*) AS n FROM speaking_attempts')?.n ?? 0

describe('isSilentTranscript', () => {
  it('counts an empty text and the markers whisper prints for silence as nothing', () => {
    // whisper.cpp also describes sounds between asterisks, as it did for a test tone: '*phone rings*'
    for (const text of [
      '',
      '   ',
      '[BLANK_AUDIO]',
      ' [Music] ',
      '(silence)',
      '[BLANK_AUDIO] [Music]',
      '*phone rings*',
      '* beep * [BLANK_AUDIO]',
    ]) {
      expect(isSilentTranscript(text)).toBe(true)
    }
  })

  it('keeps any real word', () => {
    expect(isSilentTranscript('Hello [Music]')).toBe(false)
    expect(isSilentTranscript('(silence) but I said something')).toBe(false)
    expect(isSilentTranscript('*sighs* I would like to work abroad')).toBe(false)
  })
})

describe('fluencyOf', () => {
  it('counts the words after the silence markers, rounded to whole words per minute and one decimal', () => {
    expect(
      fluencyOf({
        text: 'I usually go to work by bike and I sleep well every day [BLANK_AUDIO]',
        words: [],
        timing: { totalMs: 9000, speechMs: 7000, pausesMs: [1000, 2400] },
      }),
    ).toEqual({ wordsPerMinute: 111, speechSeconds: 7, longPauses: 2, longestPauseSeconds: 2.4 })
  })

  it('has no fluency without timing or with less than a second of speech', () => {
    expect(fluencyOf({ text: 'I go to work by bike.', words: [] })).toBeNull()
    expect(fluencyOf({ text: 'I go to work by bike.', words: [], timing: { totalMs: 999, speechMs: 999, pausesMs: [] } })).toBeNull()
  })

  it('reports no long pause as zero', () => {
    expect(fluencyOf({ text: 'Hello there.', words: [], timing: { totalMs: 4000, speechMs: 4000, pausesMs: [] } })).toEqual({
      wordsPerMinute: 30,
      speechSeconds: 4,
      longPauses: 0,
      longestPauseSeconds: 0,
    })
  })
})

describe('unclearWords', () => {
  it('lists the words under 0.5 in order, without duplicates', () => {
    expect(
      unclearWords([
        { text: 'I', probability: 0.9 },
        { text: 'bike', probability: 0.4 },
        { text: 'bike', probability: 0.2 },
        { text: 'well', probability: 0.49 },
        { text: 'sure', probability: 0.5 },
      ]),
    ).toEqual(['bike', 'well'])
  })
})

describe('the speaking service', () => {
  it('transcribes, grades, saves and returns an attempt with its recording', async () => {
    const { service, transcribeCalls, completeCalls } = setup({
      transcripts: [
        {
          text: 'I go to work by bike.',
          words: [
            { text: 'I', probability: 0.9 },
            { text: 'bike', probability: 0.4 },
          ],
        },
      ],
      replies: [feedbackReply],
      newId: () => '0123456789abcdef',
    })

    const attempt = await service.score(input())

    expect(attempt).toEqual({
      id: '0123456789abcdef',
      lessonId: 'working-around-the-world',
      promptId: 'warm-up-1',
      createdAt: 1000,
      durationMs: 42_000,
      audioFile: '0123456789abcdef.webm',
      transcript: 'I go to work by bike.',
      unclear: ['bike'],
      feedback,
      fluency: null,
      agentId: 'fake-agent',
      transcriberId: 'fake-whisper',
    })
    expect(getAttempt(db, attempt.id)).toEqual(attempt)
    expect(readFileSync(join(speakingDir, attempt.audioFile), 'utf8')).toBe('not really audio, but bytes')
    expect(service.audio(attempt.id)).toEqual({ mimeType: 'audio/webm', base64: AUDIO })

    expect(transcribeCalls).toEqual([{ file: join(speakingDir, attempt.audioFile), existed: true, language: 'en', timeoutMs: 180_000 }])
    expect(completeCalls).toHaveLength(1)
    expect(completeCalls[0].timeoutMs).toBe(120_000)
    expect(completeCalls[0].prompt).toContain('I go to work by bike.')
    expect(completeCalls[0].prompt).toContain('What do you do to stay healthy?')
    expect(completeCalls[0].system).toBe(GRADE_SYSTEM)
    expect(completeCalls[0].prompt).not.toContain('EARLIER_BETTER_ANSWER')
  })

  describe('the better answer of an earlier attempt', () => {
    const earlier = 'I have worked with people from Japan and India, and it was a great experience for me.'
    const replyWith = (better: string) => JSON.stringify({ ...JSON.parse(feedbackReply), better })
    const said = (text: string): Transcript => ({ text, words: [] })

    /** Saves an earlier graded attempt with this better answer, as an earlier score call would have. */
    function saveEarlier(better: string, promptId = 'warm-up-1', at = 500) {
      insertAttempt(db, {
        id: `earlier${at}`,
        lessonId: 'working-around-the-world',
        promptId,
        createdAt: at,
        durationMs: 30_000,
        audioFile: `earlier${at}.webm`,
        transcript: 'Something.',
        unclear: [],
        feedback: { ...feedback, better },
        fluency: null,
        agentId: 'fake-agent',
        transcriberId: 'fake-whisper',
      })
    }

    it('is given to the grader: the latest one of the same question only', async () => {
      saveEarlier('An older better answer.', 'warm-up-1', 100)
      saveEarlier(earlier, 'warm-up-1', 500)
      saveEarlier('The better answer of another question.', 'warm-up-2', 900)
      const { service, completeCalls } = setup({ transcripts: [said('Something new.')], replies: [feedbackReply] })

      await service.score(input())
      expect(completeCalls[0].prompt).toContain(`<<<EARLIER_BETTER_ANSWER\n${earlier}\nEARLIER_BETTER_ANSWER>>>`)
      expect(completeCalls[0].prompt).not.toContain('An older better answer.')
      expect(completeCalls[0].prompt).not.toContain('another question')
    })

    it('is kept when the learner read it back, even if the grader wrote a new one', async () => {
      saveEarlier(earlier)
      const { service } = setup({
        transcripts: [said('I have work with people from Japan and India and it was great experience for me.')],
        replies: [replyWith('A different better answer the grader made up this time.')],
      })

      const attempt = await service.score(input())
      expect(attempt.feedback?.better).toBe(earlier)
      expect(getAttempt(db, attempt.id)?.feedback?.better).toBe(earlier)
    })

    it("gives way to the grader's new one when the learner said something else", async () => {
      saveEarlier(earlier)
      const { service } = setup({
        transcripts: [said('Last year I joined a team in Germany and we planned our meetings around the time difference.')],
        replies: [replyWith('Last year I joined a team in Germany.')],
      })

      const attempt = await service.score(input())
      expect(attempt.feedback?.better).toBe('Last year I joined a team in Germany.')
    })
  })

  it('saves the measured fluency on the attempt and gives it to the grader', async () => {
    const { service, completeCalls } = setup({
      transcripts: [
        {
          text: 'I go to work by bike every day.',
          words: [],
          timing: { totalMs: 30_000, speechMs: 24_000, pausesMs: [1200, 2400] },
        },
      ],
      replies: [feedbackReply],
      newId: () => '0123456789abcdef',
    })

    const attempt = await service.score(input())

    expect(attempt.fluency).toEqual({ wordsPerMinute: 20, speechSeconds: 24, longPauses: 2, longestPauseSeconds: 2.4 })
    expect(getAttempt(db, attempt.id)?.fluency).toEqual(attempt.fluency)
    expect(completeCalls[0].prompt).toContain(
      'Measured from the recording: 20 words per minute over 24 seconds of speech, 2 pauses of 1 second or more (longest 2.4 seconds).',
    )
  })

  it('names the file after the type the browser sent', async () => {
    const cases = [
      { mimeType: 'audio/webm', file: 'webm', stored: 'audio/webm' },
      { mimeType: 'audio/mp4', file: 'm4a', stored: 'audio/mp4' },
      { mimeType: 'audio/ogg', file: 'ogg', stored: 'audio/ogg' },
      { mimeType: 'audio/wav', file: 'wav', stored: 'audio/wav' },
      // What MediaRecorder actually reports in Chrome and Safari: the type with its codec
      { mimeType: 'audio/webm;codecs=opus', file: 'webm', stored: 'audio/webm' },
      { mimeType: 'audio/mp4; codecs="mp4a.40.2"', file: 'm4a', stored: 'audio/mp4' },
      { mimeType: 'Audio/WebM', file: 'webm', stored: 'audio/webm' },
    ]
    for (const [index, item] of cases.entries()) {
      const { service } = setup({ transcripts: [{ text: '', words: [] }], newId: () => `000000000000000${index}` })
      const attempt = await service.score(input({ mimeType: item.mimeType }))
      expect(attempt.audioFile).toBe(`000000000000000${index}.${item.file}`)
      expect(service.audio(attempt.id)).toEqual({ mimeType: item.stored, base64: AUDIO })
    }
  })

  it('saves a recording with no words with a zero score, without calling the agent', async () => {
    const { service, completeCalls } = setup({
      transcripts: [{ text: ' [BLANK_AUDIO] ', words: [], timing: { totalMs: 5000, speechMs: 4000, pausesMs: [] } }],
      newId: () => '0123456789abcdef',
    })

    const attempt = await service.score(input())

    expect(attempt.feedback).toEqual({
      overall: 0,
      criteria: {
        task: { score: 0, comment: 'Không nghe thấy gì — hãy thử nói to và gần micro hơn.' },
        vocabulary: { score: 0, comment: '' },
        grammar: { score: 0, comment: '' },
        coherence: { score: 0, comment: '' },
      },
      corrections: [],
      used: [],
      couldUse: [],
      better: '',
    })
    expect(attempt.transcript).toBe(' [BLANK_AUDIO] ')
    expect(attempt.fluency).toBeNull()
    expect(completeCalls).toEqual([])
    expect(rows()).toBe(1)
    expect(existsSync(join(speakingDir, attempt.audioFile))).toBe(true)
  })

  it('retries an invalid agent reply once and keeps the attempt when the second reply is good', async () => {
    const { service, completeCalls } = setup({
      transcripts: [{ text: 'I go to work by bike.', words: [] }],
      replies: ['I cannot help with that.', feedbackReply],
      newId: () => '0123456789abcdef',
    })

    const attempt = await service.score(input())

    expect(attempt.feedback).toEqual(feedback)
    expect(completeCalls).toHaveLength(2)
    expect(completeCalls[1].prompt).toBe(completeCalls[0].prompt)
  })

  it('reports an agent that never replies with JSON, and removes the recording', async () => {
    const { service } = setup({
      transcripts: [{ text: 'I go to work by bike.', words: [] }],
      replies: ['no json here', 'still no json'],
      newId: () => '0123456789abcdef',
    })

    const error = await service.score(input()).catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(ProcedureError)
    expect((error as ProcedureError).code).toBe('INTERNAL')
    expect((error as ProcedureError).message).toContain('fake-agent')
    expect((error as ProcedureError).message).toContain('AI & speech')
    expect(readdirSync(speakingDir)).toEqual([])
    expect(rows()).toBe(0)
  })

  it('surfaces a transcriber that cannot run, without saving anything', async () => {
    const missing = new ProviderError('whisper-cpp:ggml-large-v3-turbo.bin', 'missing', 'Whisper model not found: /models/x.bin')
    const { service } = setup({
      transcripts: [missing],
      newId: () => '0123456789abcdef',
    })

    const error = await service.score(input()).catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(ProcedureError)
    expect((error as ProcedureError).code).toBe('INTERNAL')
    expect((error as ProcedureError).message).toBe('Whisper model not found: /models/x.bin')
    expect(readdirSync(speakingDir)).toEqual([])
    expect(rows()).toBe(0)
  })

  it('refuses a file type it cannot name', async () => {
    const { service } = setup({})
    await expect(service.score(input({ mimeType: 'audio/flac' }))).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    expect(rows()).toBe(0)
  })

  it('lists the attempts of a lesson newest first', async () => {
    const { service } = setup({})
    const saved = (id: string, createdAt: number, lessonId = 'working-around-the-world'): SpeakingAttempt => ({
      id,
      lessonId,
      promptId: 'warm-up-1',
      createdAt,
      durationMs: 1000,
      audioFile: `${id}.webm`,
      transcript: 'hello',
      unclear: [],
      feedback,
      fluency: null,
      agentId: 'fake-agent',
      transcriberId: 'fake-whisper',
    })
    insertAttempt(db, saved('aaaaaaaaaaaaaaaa', 1000))
    insertAttempt(db, saved('cccccccccccccccc', 3000))
    insertAttempt(db, saved('bbbbbbbbbbbbbbbb', 2000))
    insertAttempt(db, saved('dddddddddddddddd', 4000, 'technology-skills'))

    expect(service.attempts('working-around-the-world').map((attempt) => attempt.id)).toEqual([
      'cccccccccccccccc',
      'bbbbbbbbbbbbbbbb',
      'aaaaaaaaaaaaaaaa',
    ])
  })

  it('answers NOT_FOUND for an unknown attempt and for a recording that is gone', () => {
    const { service } = setup({})
    expect(() => service.audio('ffffffffffffffff')).toThrow(ProcedureError)

    insertAttempt(db, {
      id: '0123456789abcdef',
      lessonId: 'working-around-the-world',
      promptId: 'warm-up-1',
      createdAt: 1000,
      durationMs: 1000,
      audioFile: '0123456789abcdef.webm',
      transcript: 'hello',
      unclear: [],
      feedback,
      fluency: null,
      agentId: 'fake-agent',
      transcriberId: 'fake-whisper',
    })
    try {
      service.audio('0123456789abcdef')
      throw new Error('audio() did not fail')
    } catch (error) {
      expect(error).toBeInstanceOf(ProcedureError)
      expect((error as ProcedureError).code).toBe('NOT_FOUND')
    }
  })
})
