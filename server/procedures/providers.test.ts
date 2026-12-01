// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import type { RunTool } from '../dictation/tools'
import { defaultProviders } from '../providers/config'
import { createProviders } from '../providers/resolve'
import type { Providers } from '../providers/resolve'
import { ProviderError } from '../providers/types'
import { getAll } from '../repo/meta'
import { ensureSchema } from '../schema'
import { handlers } from './providers'
import type { Ctx } from './support'
import { ProcedureError } from './support'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const HOME = '/home/learner'

const commandTranscriber = { kind: 'command', command: '/opt/speech', args: ['--input={file}'] } as const
const commandAgent = { kind: 'command', command: '/opt/agent', args: ['run'] } as const

let db: Db
/** The fake clock: a test advances it to say how long the fake provider took. */
let clock: number

beforeEach(() => {
  db = openDb(':memory:')
  ensureSchema(db)
  clock = 1000
})

afterEach(() => {
  db.close()
})

/** Nothing in these tests runs an external command: the resolver is only used for the stored settings. */
const noTool: RunTool = async () => {
  throw new Error('no tool should run here')
}

/** The real resolver over this database: what `providers.get` and `providers.set` act on. */
const storedProviders = (): Providers => createProviders({ db, runTool: noTool, tmpDir: tmpdir(), home: HOME })

/** A providers stub whose agent and transcriber record their calls; `tookMs` is added to the fake clock. */
function fakeProviders(tookMs = 0) {
  const agentCalls: { prompt: string; timeoutMs: number }[] = []
  const transcribeCalls: { file: string; existed: boolean; language: string; timeoutMs: number }[] = []
  const providers: Providers = {
    config: () => defaultProviders(),
    agent: () => ({
      id: 'fake-agent',
      complete: async (prompt, opts) => {
        agentCalls.push({ prompt, timeoutMs: opts.timeoutMs })
        clock += tookMs
        return 'OK'
      },
    }),
    transcriber: () => ({
      id: 'fake-whisper',
      transcribe: async (file, opts) => {
        transcribeCalls.push({ file, existed: existsSync(file), language: opts.language, timeoutMs: opts.timeoutMs })
        clock += tookMs
        return { text: 'Hello, this is a test.', words: [] }
      },
    }),
  }
  return { providers, agentCalls, transcribeCalls }
}

/** Calls a handler as the HTTP layer would. */
function call(name: keyof typeof handlers, providers: Providers | undefined, args: unknown[] = []): unknown {
  const ctx: Ctx = { db, now: () => clock, providers }
  return handlers[name]!(ctx, args)
}

/** Calls a handler and returns the ProcedureError it threw (a rejected promise is awaited). */
async function errorOf(name: keyof typeof handlers, providers: Providers | undefined, args: unknown[]): Promise<ProcedureError> {
  try {
    await call(name, providers, args)
  } catch (error) {
    expect(error).toBeInstanceOf(ProcedureError)
    return error as ProcedureError
  }
  throw new Error(`${name} did not fail`)
}

describe('providers.get and providers.set', () => {
  it('returns the defaults on a fresh database', () => {
    expect(call('providers.get', storedProviders())).toEqual(defaultProviders())
  })

  it('stores the settings, trimmed, and reads them back', () => {
    const saved = call('providers.set', storedProviders(), [
      {
        agent: { kind: 'command', command: '  /opt/agent  ', args: ['run'] },
        transcriber: { ...commandTranscriber, command: ' /opt/speech ' },
      },
    ])

    expect(saved).toEqual({ agent: commandAgent, transcriber: commandTranscriber })
    expect(getAll(db).providers).toBe(JSON.stringify(saved))
    expect(call('providers.get', storedProviders())).toEqual(saved)
  })

  it('refuses a bad shape and keeps the stored settings unchanged', async () => {
    call('providers.set', storedProviders(), [{ agent: commandAgent, transcriber: commandTranscriber }])
    const cases: unknown[] = [
      { agent: { kind: 'openai', command: 'gpt' }, transcriber: commandTranscriber },
      { agent: { kind: 'command', command: '  ' }, transcriber: commandTranscriber },
      { agent: commandAgent, transcriber: { kind: 'command', command: '/opt/speech', args: ['-i'] } },
      { agent: commandAgent },
      'claude',
      null,
    ]

    for (const config of cases) {
      const error = await errorOf('providers.set', storedProviders(), [config])
      expect(error.code).toBe('BAD_REQUEST')
      expect(call('providers.get', storedProviders())).toEqual({ agent: commandAgent, transcriber: commandTranscriber })
    }
  })

  it('refuses every one of the three procedures when the server has no providers', async () => {
    const missing = 'Providers are not available on this server'
    expect((await errorOf('providers.get', undefined, [])).message).toBe(missing)
    expect((await errorOf('providers.set', undefined, [{ agent: commandAgent, transcriber: commandTranscriber }])).message).toBe(missing)
    const denied = await errorOf('providers.test', undefined, ['agent'])
    expect(denied.message).toBe(missing)
    expect(denied.code).toBe('INTERNAL')
  })
})

describe('providers.test', () => {
  it('answers the agent test with its reply and the time it took', async () => {
    const fake = fakeProviders(1200)
    expect(await call('providers.test', fake.providers, ['agent'])).toEqual({ ok: true, output: 'OK', ms: 1200 })
    expect(fake.agentCalls).toEqual([{ prompt: 'Reply with the single word OK.', timeoutMs: 60_000 }])
    expect(fake.transcribeCalls).toEqual([])
  })

  it('transcribes the test clip and answers with its text and the time it took', async () => {
    const fake = fakeProviders(500)
    expect(await call('providers.test', fake.providers, ['transcriber'])).toEqual({
      ok: true,
      output: 'Hello, this is a test.',
      ms: 500,
    })
    expect(fake.transcribeCalls).toHaveLength(1)
    const [transcribe] = fake.transcribeCalls
    // The embedded clip is written to a temporary file for the call and removed afterwards
    expect(transcribe.file.endsWith('.ogg')).toBe(true)
    expect(transcribe.existed).toBe(true)
    expect(existsSync(transcribe.file)).toBe(false)
    expect(transcribe.language).toBe('en')
    expect(transcribe.timeoutMs).toBe(120_000)
    expect(fake.agentCalls).toEqual([])
  })

  it('reports a failing agent as a readable failure, not an error', async () => {
    const fake = fakeProviders()
    const providers: Providers = {
      ...fake.providers,
      agent: () => ({
        id: 'claude-cli',
        complete: async () => {
          throw new ProviderError('claude-cli', 'missing', 'claude is not installed or not on the PATH')
        },
      }),
    }

    expect(await call('providers.test', providers, ['agent'])).toEqual({
      ok: false,
      output: 'claude is not installed or not on the PATH',
      ms: 0,
    })
  })

  it('reports a failing transcriber as a readable failure too', async () => {
    const providers: Providers = {
      ...fakeProviders().providers,
      transcriber: () => ({
        id: 'whisper-cpp:x.bin',
        transcribe: async () => {
          throw new Error('Whisper model not found: /models/x.bin')
        },
      }),
    }

    expect(await call('providers.test', providers, ['transcriber'])).toEqual({
      ok: false,
      output: 'Whisper model not found: /models/x.bin',
      ms: 0,
    })
  })

  it('refuses a provider name that is neither "agent" nor "transcriber"', async () => {
    const fake = fakeProviders()
    expect((await errorOf('providers.test', fake.providers, ['speaker'])).code).toBe('BAD_REQUEST')
    expect((await errorOf('providers.test', fake.providers, [])).code).toBe('BAD_REQUEST')
    expect(fake.agentCalls).toEqual([])
    expect(fake.transcribeCalls).toEqual([])
  })
})
