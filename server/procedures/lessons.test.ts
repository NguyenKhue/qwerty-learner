import type { Db } from '../adapter'
import { openDb } from '../adapter'
import type { Providers } from '../providers/resolve'
import type { AgentProvider } from '../providers/types'
import { ProviderError } from '../providers/types'
import { ensureSchema } from '../schema'
import { handlers } from './lessons'
import type { Ctx } from './support'
import { ProcedureError } from './support'
import type { LessonAnswerInput } from '@/core/contract/lessonCheck'
import { describe, expect, it } from 'vitest'

const input = (overrides: Partial<LessonAnswerInput> = {}): LessonAnswerInput => ({
  lessonTitle: 'Will we live in a smart city?',
  instruction: 'Complete line b in the dialogues using different future forms.',
  question: "A. a: Sorry, your car isn't ready yet. We need to fix a few more things.",
  model: "OK, thanks. I'll take the bus then.",
  text: "No problems, i'll take the bus instead",
  ...overrides,
})

const reply =
  '{"correct": false, "answersTask": true, "corrected": "No problem, I\'ll take the bus instead.", "why": "No problem không có s."}'

function ctxWith(agent: AgentProvider | undefined): Ctx {
  const db: Db = openDb(':memory:')
  ensureSchema(db)
  const providers = agent
    ? ({
        agent: () => agent,
        transcriber: () => {
          throw new Error('not used')
        },
      } as unknown as Providers)
    : undefined
  return { db, now: () => 0, providers }
}

const agentReplying = (text: string): AgentProvider => ({ id: 'fake-agent', complete: () => Promise.resolve(text) })

async function errorOf(run: () => unknown): Promise<ProcedureError> {
  try {
    await run()
  } catch (error) {
    if (error instanceof ProcedureError) return error
    throw error
  }
  throw new Error('expected a ProcedureError')
}

const call = (ctx: Ctx, ...args: unknown[]) => {
  const handler = handlers['lessons.checkAnswer']
  if (!handler) throw new Error('lessons.checkAnswer has no handler')
  return handler(ctx, args)
}

describe('lessons.checkAnswer', () => {
  it('returns the agent verdict', async () => {
    await expect(call(ctxWith(agentReplying(reply)), input())).resolves.toEqual({
      correct: false,
      answersTask: true,
      corrected: "No problem, I'll take the bus instead.",
      why: 'No problem không có s.',
    })
  })

  it('accepts a slide without an instruction', async () => {
    await expect(call(ctxWith(agentReplying(reply)), input({ instruction: '' }))).resolves.toMatchObject({ answersTask: true })
  })

  it.each([
    ['a blank answer', input({ text: '   ' })],
    ['a blank question', input({ question: ' ' })],
    ['a blank lesson title', input({ lessonTitle: '' })],
    ['an answer over 1,000 characters', input({ text: 'a'.repeat(1001) })],
    ['a question over 1,000 characters', input({ question: 'a'.repeat(1001) })],
    ['a model answer over 1,000 characters', input({ model: 'a'.repeat(1001) })],
    ['an instruction over 1,000 characters', input({ instruction: 'a'.repeat(1001) })],
    ['a lesson title over 200 characters', input({ lessonTitle: 'a'.repeat(201) })],
    ['an answer that is not a string', { ...input(), text: 3 }],
    ['no input at all', undefined],
  ])('refuses %s', async (_, value) => {
    expect((await errorOf(() => call(ctxWith(agentReplying(reply)), value))).code).toBe('BAD_REQUEST')
  })

  it('says when the server has no AI providers', async () => {
    const error = await errorOf(() => call(ctxWith(undefined), input()))
    expect(error.code).toBe('INTERNAL')
    expect(error.message).toBe('AI checking is not available on this server')
  })

  it("passes the agent's own error message on", async () => {
    const failing: AgentProvider = {
      id: 'fake-agent',
      complete: () => Promise.reject(new ProviderError('fake-agent', 'missing', 'The fake-agent command was not found')),
    }
    const error = await errorOf(() => call(ctxWith(failing), input()))
    expect(error.code).toBe('INTERNAL')
    expect(error.message).toBe('The fake-agent command was not found')
  })
})
