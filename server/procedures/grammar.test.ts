import type { Db } from '../adapter'
import { openDb } from '../adapter'
import type { Providers } from '../providers/resolve'
import type { AgentProvider } from '../providers/types'
import { ProviderError } from '../providers/types'
import { ensureSchema } from '../schema'
import { handlers } from './grammar'
import type { Ctx } from './support'
import { ProcedureError } from './support'
import type { GrammarCheckInput } from '@/core/contract/grammar'
import { describe, expect, it } from 'vitest'

const input = (overrides: Partial<GrammarCheckInput> = {}): GrammarCheckInput => ({
  topicTitle: 'Present simple',
  target: 'present simple',
  task: 'Viết một câu về thói quen của bạn.',
  text: 'I goes to work by bus.',
  ...overrides,
})

const reply = '{"correct": false, "usesTarget": true, "corrected": "I go to work by bus.", "why": "Chủ ngữ I đi với go."}'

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
  const handler = handlers['grammar.check']
  if (!handler) throw new Error('grammar.check has no handler')
  return handler(ctx, args)
}

describe('grammar.check', () => {
  it('returns the agent verdict', async () => {
    await expect(call(ctxWith(agentReplying(reply)), input())).resolves.toEqual({
      correct: false,
      usesTarget: true,
      corrected: 'I go to work by bus.',
      why: 'Chủ ngữ I đi với go.',
    })
  })

  it.each([
    ['a blank text', input({ text: '   ' })],
    ['a text over 1,000 characters', input({ text: 'a'.repeat(1001) })],
    ['a task over 1,000 characters', input({ task: 'a'.repeat(1001) })],
    ['a topic title over 200 characters', input({ topicTitle: 'a'.repeat(201) })],
    ['a target over 200 characters', input({ target: 'a'.repeat(201) })],
    ['a text that is not a string', { ...input(), text: 3 }],
    ['no input at all', undefined],
  ])('refuses %s', async (_, value) => {
    expect((await errorOf(() => call(ctxWith(agentReplying(reply)), value))).code).toBe('BAD_REQUEST')
  })

  it('accepts a text of exactly 1,000 characters', async () => {
    await expect(call(ctxWith(agentReplying(reply)), input({ text: 'a'.repeat(1000) }))).resolves.toMatchObject({ correct: false })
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
