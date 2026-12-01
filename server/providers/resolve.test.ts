// @vitest-environment node
import type { Db } from '../adapter'
import { openDb } from '../adapter'
import type { RunTool, ToolResult } from '../dictation/tools'
import { set as setMeta } from '../repo/meta'
import { ensureSchema } from '../schema'
import { defaultProviders } from './config'
import { PROVIDERS_KEY, createProviders } from './resolve'
import { tmpdir } from 'node:os'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const HOME = '/home/learner'

type Call = { command: string; args: string[]; input?: string }

/** A `RunTool` that records every call and answers through the handler (a clean, empty run by default). */
function fakeRun(handler?: (command: string, args: string[]) => ToolResult) {
  const calls: Call[] = []
  const runTool: RunTool = async (command, args, opts) => {
    calls.push({ command, args, input: opts.input })
    return handler ? handler(command, args) : { stdout: '', stderr: '', code: 0 }
  }
  return { runTool, calls }
}

const envelope = (result: string): ToolResult => ({ stdout: JSON.stringify({ type: 'result', result }), stderr: '', code: 0 })

let db: Db

beforeEach(() => {
  db = openDb(':memory:')
  ensureSchema(db)
})

afterEach(() => {
  db.close()
})

function providers(runTool: RunTool, claudeCommand?: string) {
  return createProviders({ db, runTool, tmpDir: tmpdir(), claudeCommand, home: HOME })
}

const commandAgent = { kind: 'command', command: '/opt/agent', args: ['run', '--fast'] } as const
const commandTranscriber = { kind: 'command', command: '/opt/speech', args: ['--input={file}'] } as const

describe('createProviders', () => {
  it('answers with the defaults when nothing is stored, honouring the configured claude command', async () => {
    const tools = fakeRun(() => envelope('OK'))
    const p = providers(tools.runTool, '/opt/bin/claude')

    expect(p.config()).toEqual(defaultProviders('/opt/bin/claude'))
    const agent = p.agent()
    expect(agent.id).toBe('claude-cli')
    expect(await agent.complete('hello', { timeoutMs: 5000 })).toBe('OK')
    expect(tools.calls[0]).toMatchObject({ command: '/opt/bin/claude', input: 'hello' })
    expect(tools.calls[0].args).toEqual(expect.arrayContaining(['-p', '--output-format', 'json']))
  })

  it('expands the default Whisper model with the home folder it was built with', async () => {
    const p = providers(fakeRun().runTool)
    const transcriber = p.transcriber()

    expect(transcriber.id).toBe('whisper-cpp:ggml-large-v3-turbo.bin')
    await expect(transcriber.transcribe('/audio/a.webm', { language: 'en', timeoutMs: 1000 })).rejects.toMatchObject({
      kind: 'missing',
      message: `Whisper model not found: ${HOME}/.cache/whisper/ggml-large-v3-turbo.bin`,
    })
  })

  it('uses the stored settings for both providers', async () => {
    setMeta(db, PROVIDERS_KEY, JSON.stringify({ agent: commandAgent, transcriber: commandTranscriber }))
    const tools = fakeRun((command) =>
      command === '/opt/agent'
        ? { stdout: ' the reply \n', stderr: '', code: 0 }
        : { stdout: 'Hello, this is a test.\n', stderr: '', code: 0 },
    )
    const p = providers(tools.runTool)

    expect(p.config()).toEqual({ agent: commandAgent, transcriber: commandTranscriber })
    const agent = p.agent()
    expect(agent.id).toBe('command:/opt/agent')
    expect(await agent.complete('a prompt', { timeoutMs: 1000 })).toBe('the reply')
    expect(tools.calls[0].args).toEqual(['run', '--fast'])

    expect(await p.transcriber().transcribe('/audio/a.ogg', { language: 'en', timeoutMs: 5000 })).toEqual({
      text: 'Hello, this is a test.',
      words: [],
    })
    expect(tools.calls[1]).toMatchObject({ command: '/opt/speech', args: ['--input=/audio/a.ogg'] })
  })

  it('ignores a stored value that is not JSON or not a usable configuration', () => {
    setMeta(db, PROVIDERS_KEY, 'not json at all')
    expect(providers(fakeRun().runTool).config()).toEqual(defaultProviders())

    setMeta(db, PROVIDERS_KEY, JSON.stringify({ agent: { kind: 'openai', command: 'gpt' }, transcriber: commandTranscriber }))
    expect(providers(fakeRun().runTool).config()).toEqual(defaultProviders())
  })

  it('reads the settings on every call, so a saved change applies without rebuilding the providers', () => {
    const p = providers(fakeRun().runTool)
    expect(p.agent().id).toBe('claude-cli')

    setMeta(db, PROVIDERS_KEY, JSON.stringify({ agent: commandAgent, transcriber: commandTranscriber }))
    expect(p.agent().id).toBe('command:/opt/agent')
    expect(p.config()).toEqual({ agent: commandAgent, transcriber: commandTranscriber })
  })
})
