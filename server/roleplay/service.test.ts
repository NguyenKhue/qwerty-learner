// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import { ProcedureError } from '../procedures/support'
import { defaultProviders } from '../providers/config'
import type { Providers } from '../providers/resolve'
import type { Transcript } from '../providers/types'
import { getSession } from '../repo/rolePlay'
import { ensureSchema } from '../schema'
import { createRolePlayService } from './service'
import type { RolePlayScenario, RolePlayStartInput, RolePlayTurnInput } from '@/core/contract/rolePlay'
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const AUDIO = Buffer.from('not really audio, but bytes').toString('base64')

const scenario = (aiStarts = true): RolePlayScenario => ({
  title: 'Role-play 1',
  scene: 'Boss asks you to work this weekend',
  phrases: ['I’m afraid I can’t…'],
  roles: [
    { label: 'Student A', name: 'Employee', goal: 'Say no', card: 'Your boss asks.', rules: ['Say no.'], starts: !aiStarts },
    { label: 'Student B', name: 'Boss', goal: 'Ask', card: 'Ask them.', rules: ['Ask three times.'], starts: aiStarts },
  ],
})

const feedbackReply = JSON.stringify({
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Từ chối rõ ràng.' },
    vocabulary: { score: 6, comment: 'Dùng thêm cụm.' },
    grammar: { score: 7, comment: 'Ổn.' },
    coherence: { score: 7, comment: 'Phản hồi đúng ý.' },
  },
  corrections: [],
  used: ['I’m afraid I can’t…'],
  couldUse: [],
  better: 'Boss: Could you come in?\nEmployee: I’m afraid I can’t.',
})

const line = (reply: string, done = false) => JSON.stringify({ reply, done })
const heard = (text: string): Transcript => ({
  text,
  words: text.split(' ').map((word) => ({ text: word, probability: 0.9 })),
  timing: { totalMs: 3000, speechMs: 2000, pausesMs: [] },
})

type Answer<T> = T | Error

function take<T>(answers: Answer<T>[]): T {
  const answer = answers.shift()
  if (answer === undefined) throw new Error('The fake provider was called more often than the test planned')
  if (answer instanceof Error) throw answer
  return answer
}

let db: Db
let root: string
let speakingDir: string
let clock: number

beforeEach(() => {
  db = openDb(':memory:')
  ensureSchema(db)
  root = mkdtempSync(join(tmpdir(), 'qwerty-roleplay-'))
  speakingDir = join(root, 'speaking')
  clock = 1000
})

afterEach(() => {
  db.close()
  rmSync(root, { recursive: true, force: true })
})

function setup(plan: { transcripts?: Answer<Transcript>[]; replies?: Answer<string>[] }) {
  const transcripts = [...(plan.transcripts ?? [])]
  const replies = [...(plan.replies ?? [])]
  const prompts: string[] = []
  const providers: Providers = {
    config: () => defaultProviders(),
    transcriber: () => ({ id: 'fake-whisper', transcribe: async () => take(transcripts) }),
    agent: () => ({
      id: 'fake-agent',
      complete: async (prompt) => {
        prompts.push(prompt)
        return take(replies)
      },
    }),
  }
  let next = 0
  const service = createRolePlayService({ db, speakingDir, providers, now: () => clock, newId: () => `s${++next}` })
  return { service, prompts, transcripts, replies }
}

const start = (aiStarts = true): RolePlayStartInput => ({
  lessonId: 'the-right-to-disconnect',
  rolePlayId: 'role-play-1',
  learnerRole: 'a',
  scenario: scenario(aiStarts),
})

const turn = (sessionId = 's1'): RolePlayTurnInput => ({
  sessionId,
  audioBase64: AUDIO,
  mimeType: 'audio/webm;codecs=opus',
  durationMs: 3000,
})

const files = () => (existsSync(speakingDir) ? readdirSync(speakingDir).sort() : [])

async function rejection(promise: Promise<unknown> | (() => unknown)): Promise<ProcedureError> {
  try {
    await (typeof promise === 'function' ? promise() : promise)
  } catch (error) {
    expect(error).toBeInstanceOf(ProcedureError)
    return error as ProcedureError
  }
  throw new Error('expected a ProcedureError')
}

describe('start', () => {
  it('saves the opening line when the AI starts', async () => {
    const { service } = setup({ replies: [line('Could you come in on Saturday?')] })
    const session = await service.start(start())
    expect(session.turns).toEqual([{ speaker: 'ai', text: 'Could you come in on Saturday?' }])
    expect(session).toMatchObject({ id: 's1', learnerRole: 'a', done: false, feedback: null, agentId: 'fake-agent', createdAt: 1000 })
    expect(getSession(db, 's1')).toEqual(session)
  })

  it('saves an empty conversation without asking the agent when the learner starts', async () => {
    const { service, prompts } = setup({})
    const session = await service.start(start(false))
    expect(session.turns).toEqual([])
    expect(prompts).toEqual([])
  })

  it('saves nothing when the agent fails', async () => {
    const { service } = setup({ replies: [new Error('offline')] })
    expect((await rejection(service.start(start()))).code).toBe('INTERNAL')
    expect(getSession(db, 's1')).toBeUndefined()
  })
})

describe('turn', () => {
  it('saves the recording, the learner line and the reply', async () => {
    const { service } = setup({
      replies: [line('Could you come in on Saturday?'), line('But the client is waiting.')],
      transcripts: [heard("I'm afraid I can't come in.")],
    })
    await service.start(start())
    const session = await service.turn(turn())
    expect(session.turns.map((item) => [item.speaker, item.text])).toEqual([
      ['ai', 'Could you come in on Saturday?'],
      ['learner', "I'm afraid I can't come in."],
      ['ai', 'But the client is waiting.'],
    ])
    expect(session.turns[1]).toMatchObject({ audioFile: 's1-1.webm', durationMs: 3000, unclear: [] })
    expect(session.turns[1].fluency?.speechSeconds).toBe(2)
    expect(session.transcriberId).toBe('fake-whisper')
    expect(files()).toEqual(['s1-1.webm'])
    expect(getSession(db, 's1')).toEqual(session)
  })

  it('keeps nothing of a silent recording and says to speak up', async () => {
    const { service } = setup({ replies: [line('Could you come in?')], transcripts: [heard('[BLANK_AUDIO]')] })
    const before = await service.start(start())
    const error = await rejection(service.turn(turn()))
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.message).toBe('Nothing was heard. Speak louder and closer to the microphone, then send again.')
    expect(getSession(db, 's1')).toEqual(before)
    expect(files()).toEqual([])
  })

  it('asks the agent again once when its reply is not the JSON', async () => {
    const { service, prompts } = setup({
      replies: [line('Could you come in?'), 'Sure, I will reply.', line('But the client is waiting.')],
      transcripts: [heard('No, sorry.')],
    })
    await service.start(start())
    const session = await service.turn(turn())
    expect(session.turns.at(-1)?.text).toBe('But the client is waiting.')
    expect(prompts).toHaveLength(3)
  })

  it('changes nothing when the agent fails twice to reply with the JSON', async () => {
    const { service } = setup({ replies: [line('Could you come in?'), 'no json', '{"reply": ""}'], transcripts: [heard('No, sorry.')] })
    const before = await service.start(start())
    const error = await rejection(service.turn(turn()))
    expect(error.code).toBe('INTERNAL')
    expect(error.message).toContain('fake-agent')
    expect(getSession(db, 's1')).toEqual(before)
    expect(files()).toEqual([])
  })

  it('refuses an unknown conversation and one the AI has ended', async () => {
    const { service } = setup({
      replies: [line('Could you come in?'), line('Fine, see you on Monday.', true)],
      transcripts: [heard('No, sorry.')],
    })
    expect((await rejection(service.turn(turn('nope')))).code).toBe('NOT_FOUND')
    await service.start(start())
    expect((await service.turn(turn())).done).toBe(true)
    expect((await rejection(service.turn(turn()))).code).toBe('BAD_REQUEST')
  })

  it('makes the 10th learner line the last: the agent is told to close and the conversation is done', async () => {
    const replies = [line('Could you come in?'), ...Array.from({ length: 10 }, (_, i) => line(`Reply ${i + 1}`))]
    const { service, prompts } = setup({ replies, transcripts: Array.from({ length: 10 }, () => heard('No, sorry.')) })
    await service.start(start())
    let session = await service.turn(turn())
    for (let i = 2; i <= 10; i++) {
      expect(session.done).toBe(false)
      session = await service.turn(turn())
    }
    expect(prompts.at(-1)).toContain('This is the last turn')
    expect(prompts.at(-2)).not.toContain('This is the last turn')
    expect(session.done).toBe(true)
  })
})

describe('undo', () => {
  it('removes the last learner line, the reply after it and its recording, and reopens an ended conversation', async () => {
    const { service } = setup({
      replies: [line('Could you come in?'), line('Fine, see you on Monday.', true)],
      transcripts: [heard('No, sorry.')],
    })
    const before = await service.start(start())
    await service.turn(turn())
    const session = service.undo('s1')
    expect(session.turns).toEqual(before.turns)
    expect(session.done).toBe(false)
    expect(files()).toEqual([])
    expect(getSession(db, 's1')).toEqual(session)
  })

  it('refuses a conversation with no learner line', async () => {
    const { service } = setup({ replies: [line('Could you come in?')] })
    await service.start(start())
    expect((await rejection(() => service.undo('s1'))).code).toBe('BAD_REQUEST')
  })
})

describe('finish', () => {
  it('needs a learner line, then grades the conversation and ends it; undo is refused after', async () => {
    const { service, prompts } = setup({
      replies: [line('Could you come in?'), line('But the client is waiting.'), feedbackReply],
      transcripts: [heard('No, sorry.')],
    })
    await service.start(start())
    expect((await rejection(service.finish('s1'))).code).toBe('BAD_REQUEST')
    await service.turn(turn())
    const session = await service.finish('s1')
    expect(session.done).toBe(true)
    expect(session.feedback?.overall).toBe(7)
    expect(prompts.at(-1)).toContain('Grade only the lines of the Employee')
    expect(getSession(db, 's1')).toEqual(session)
    expect((await rejection(() => service.undo('s1'))).code).toBe('BAD_REQUEST')
    expect((await rejection(service.turn(turn()))).code).toBe('BAD_REQUEST')
  })
})

describe('sessions and audio', () => {
  it("lists a lesson's conversations and plays a learner line's recording", async () => {
    const { service } = setup({
      replies: [line('Could you come in?'), line('But the client is waiting.')],
      transcripts: [heard('No, sorry.')],
    })
    await service.start(start())
    await service.turn(turn())
    expect(service.sessions('the-right-to-disconnect').map((item) => item.id)).toEqual(['s1'])
    expect(service.audio('s1', 1)).toEqual({ mimeType: 'audio/webm', base64: AUDIO })
    expect((await rejection(() => service.audio('s1', 0))).code).toBe('NOT_FOUND')
    expect((await rejection(() => service.audio('s1', 9))).code).toBe('NOT_FOUND')
    expect((await rejection(() => service.audio('nope', 1))).code).toBe('NOT_FOUND')
  })
})
