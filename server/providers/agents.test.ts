// @vitest-environment node
import { ToolError } from '../dictation/tools'
import type { RunTool, ToolResult } from '../dictation/tools'
import { createAgent } from './agents'
import { describe, expect, it } from 'vitest'

type Call = { command: string; args: string[]; input?: string; timeoutMs: number; maxBytes: number }

/** A `RunTool` that records every call and answers with what the test handler returns (or throws an Error). */
function fakeRun(handler: (command: string, args: string[], input: string | undefined) => ToolResult | Error) {
  const calls: Call[] = []
  const runTool: RunTool = async (command, args, opts) => {
    calls.push({ command, args, input: opts.input, timeoutMs: opts.timeoutMs, maxBytes: opts.maxBytes })
    const reply = handler(command, args, opts.input)
    if (reply instanceof Error) throw reply
    return reply
  }
  return { runTool, calls }
}

const ok = (stdout: string): ToolResult => ({ stdout, stderr: '', code: 0 })
const envelope = (result: unknown): ToolResult => ok(JSON.stringify({ type: 'result', result }))

const claude = { kind: 'claude-cli', command: '/opt/bin/claude' } as const

describe('createAgent', () => {
  it('calls the Claude CLI with its flags, sends the prompt on stdin and returns the envelope result', async () => {
    const tools = fakeRun(() => envelope('OK'))
    const agent = createAgent(claude, { runTool: tools.runTool })

    expect(agent.id).toBe('claude-cli')
    expect(await agent.complete('Reply with OK', { timeoutMs: 5000 })).toBe('OK')
    expect(tools.calls).toHaveLength(1)
    expect(tools.calls[0].command).toBe('/opt/bin/claude')
    expect(tools.calls[0].args).toEqual(['-p', '--output-format', 'json', '--tools', '', '--no-session-persistence', '--strict-mcp-config'])
    expect(tools.calls[0].input).toBe('Reply with OK')
    expect(tools.calls[0].timeoutMs).toBe(5000)
    expect(tools.calls[0].maxBytes).toBe(1024 * 1024)
  })

  it('reports an error envelope as a failed provider, keeping its message', async () => {
    const tools = fakeRun(() => ok(JSON.stringify({ is_error: true, result: 'No credit left' })))
    const agent = createAgent(claude, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({
      name: 'ProviderError',
      provider: 'claude-cli',
      kind: 'failed',
      message: 'No credit left',
    })
  })

  it('reports a reply without a result string as failed', async () => {
    const tools = fakeRun(() => ok(JSON.stringify({ type: 'result' })))
    const agent = createAgent(claude, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({ provider: 'claude-cli', kind: 'failed' })
  })

  it('reports a non-zero exit with an error envelope and no stderr with the envelope message', async () => {
    const login =
      'Failed to authenticate: this login reached its time limit and cannot be renewed. Run `claude auth login` to sign in again'
    const tools = fakeRun(() => ({ stdout: JSON.stringify({ is_error: true, result: login }), stderr: '', code: 1 }))
    const agent = createAgent(claude, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({ provider: 'claude-cli', kind: 'failed', message: login })
  })

  it('reports a non-zero exit as failed with the first line of stderr', async () => {
    const tools = fakeRun(() => ({ stdout: '', stderr: 'Credit balance is too low\nsee the dashboard\n', code: 2 }))
    const agent = createAgent(claude, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({
      provider: 'claude-cli',
      kind: 'failed',
      message: 'Credit balance is too low',
    })
  })

  it('runs a command agent with its arguments, the prompt on stdin, and returns the trimmed stdout', async () => {
    const tools = fakeRun(() => ok('  the reply  \n'))
    const agent = createAgent({ kind: 'command', command: '/opt/agent', args: ['run', '--model', 'fast'] }, { runTool: tools.runTool })

    expect(agent.id).toBe('command:/opt/agent')
    expect(await agent.complete('a prompt', { timeoutMs: 2000 })).toBe('the reply')
    expect(tools.calls[0].args).toEqual(['run', '--model', 'fast'])
    expect(tools.calls[0].input).toBe('a prompt')
  })

  it('reports a command agent that exits non-zero as failed with the first stderr line', async () => {
    const tools = fakeRun(() => ({ stdout: 'partial', stderr: '\nUnknown model "fast"\nmore\n', code: 1 }))
    const agent = createAgent({ kind: 'command', command: '/opt/agent', args: [] }, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({
      provider: 'command:/opt/agent',
      kind: 'failed',
      message: 'Unknown model "fast"',
    })
  })

  it('maps a missing command to the missing kind', async () => {
    const tools = fakeRun(() => new ToolError('missing', '/opt/agent is not installed or not on the PATH'))
    const agent = createAgent({ kind: 'command', command: '/opt/agent', args: [] }, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({
      provider: 'command:/opt/agent',
      kind: 'missing',
      message: '/opt/agent is not installed or not on the PATH',
    })
  })

  it('maps a timed out command to the timeout kind', async () => {
    const tools = fakeRun(() => new ToolError('timeout', 'claude did not finish within 1000 ms'))
    const agent = createAgent(claude, { runTool: tools.runTool })

    await expect(agent.complete('x', { timeoutMs: 1000 })).rejects.toMatchObject({ provider: 'claude-cli', kind: 'timeout' })
  })
})
