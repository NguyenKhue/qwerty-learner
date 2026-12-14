// @vitest-environment node
import { openDb } from '../adapter'
import type { RolePlayService } from '../roleplay/service'
import { ensureSchema } from '../schema'
import { handlers } from './roleplay'
import type { Ctx } from './support'
import { ProcedureError } from './support'
import type { RolePlayScenario, RolePlaySession, RolePlayStartInput, RolePlayTurnInput } from '@/core/contract/rolePlay'
import { describe, expect, it } from 'vitest'

const audio = Buffer.from('fake audio').toString('base64')

const scenario: RolePlayScenario = {
  title: 'Role-play 1',
  scene: 'Boss asks you to work this weekend',
  phrases: ['I’m afraid I can’t…'],
  roles: [
    { label: 'Student A', name: 'Employee', goal: 'Say no', card: 'Your boss asks.', rules: ['Say no.'], starts: false },
    { label: 'Student B', name: 'Boss', goal: 'Ask', card: 'Ask them.', rules: ['Ask three times.'], starts: true },
  ],
}

const startInput = (overrides: Record<string, unknown> = {}) => ({
  lessonId: 'the-right-to-disconnect',
  rolePlayId: 'role-play-1',
  learnerRole: 'a',
  scenario,
  ...overrides,
})

const turnInput = (overrides: Record<string, unknown> = {}) => ({
  sessionId: 's1',
  audioBase64: audio,
  mimeType: 'audio/webm;codecs=opus',
  durationMs: 3000,
  ...overrides,
})

function setup(withService = true) {
  const db = openDb(':memory:')
  ensureSchema(db)
  const calls: [string, ...unknown[]][] = []
  const session = { id: 's1' } as RolePlaySession
  const service: RolePlayService = {
    start: async (input: RolePlayStartInput) => (calls.push(['start', input]), session),
    turn: async (input: RolePlayTurnInput) => (calls.push(['turn', input]), session),
    undo: (id) => (calls.push(['undo', id]), session),
    finish: async (id) => (calls.push(['finish', id]), session),
    sessions: (lessonId) => (calls.push(['sessions', lessonId]), [session]),
    audio: (id, index) => (calls.push(['audio', id, index]), { mimeType: 'audio/webm', base64: audio }),
  }
  const ctx: Ctx = { db, now: () => 1, ...(withService ? { rolePlay: service } : {}) }
  const run = async (name: keyof typeof handlers, ...args: unknown[]) => handlers[name]?.(ctx, args)
  return { run, calls }
}

async function code(promise: Promise<unknown>): Promise<string> {
  try {
    await promise
  } catch (error) {
    expect(error).toBeInstanceOf(ProcedureError)
    return (error as ProcedureError).code
  }
  throw new Error('expected a ProcedureError')
}

describe('roleplay procedures', () => {
  it('pass the checked arguments to the service', async () => {
    const { run, calls } = setup()
    await run('roleplay.start', startInput())
    await run('roleplay.turn', turnInput())
    await run('roleplay.undo', 's1')
    await run('roleplay.finish', 's1')
    await run('roleplay.sessions', 'the-right-to-disconnect')
    await run('roleplay.audio', 's1', 1)
    expect(calls).toEqual([
      ['start', startInput()],
      ['turn', turnInput()],
      ['undo', 's1'],
      ['finish', 's1'],
      ['sessions', 'the-right-to-disconnect'],
      ['audio', 's1', 1],
    ])
  })

  it('refuse bad input', async () => {
    const { run, calls } = setup()
    const bothStart: RolePlayScenario = { ...scenario, roles: [{ ...scenario.roles[0], starts: true }, scenario.roles[1]] }
    expect(await code(run('roleplay.start', startInput({ scenario: bothStart })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.start', startInput({ lessonId: 'a/b' })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.start', startInput({ learnerRole: 'c' })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.start', startInput({ scenario: { ...scenario, scene: ' ' } })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.start', startInput({ scenario: { ...scenario, roles: [scenario.roles[0]] } })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.turn', turnInput({ audioBase64: 'not base64!' })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.turn', turnInput({ mimeType: 'video/mp4' })))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.audio', 's1', -1))).toBe('BAD_REQUEST')
    expect(await code(run('roleplay.audio', 's1', 1.5))).toBe('BAD_REQUEST')
    expect(calls).toEqual([])
  })

  it('need the role-play service', async () => {
    const { run } = setup(false)
    expect(await code(run('roleplay.sessions', 'the-right-to-disconnect'))).toBe('INTERNAL')
  })
})
