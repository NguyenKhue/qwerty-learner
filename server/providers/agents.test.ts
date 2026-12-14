// @vitest-environment node
import { ToolError } from '../dictation/tools'
import type { RunTool, ToolResult } from '../dictation/tools'
import { createAgent } from './agents'
import { describe, expect, it } from 'vitest'

type Call = {
  command: string
  args: string[]
  input?: string
  timeoutMs: number
  maxBytes: number
  env?: Record<string, string | undefined>
}

/** A `RunTool` that records every call and answers with what the test handler returns (or throws an Error). */
function fakeRun(
  handler: (command: string, args: string[], input: string | undefined, env?: Record<string, string | undefined>) => ToolResult | Error,
) {
  const calls: Call[] = []
  const runTool: RunTool = async (command, args, opts) => {
    calls.push({ command, args, input: opts.input, timeoutMs: opts.timeoutMs, maxBytes: opts.maxBytes, env: opts.env })
    const reply = handler(command, args, opts.input, opts.env)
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

  it('passes a system prompt to the Claude CLI with --system-prompt, the message still on stdin', async () => {
    const tools = fakeRun(() => envelope('OK'))
    const agent = createAgent(claude, { runTool: tools.runTool })

    expect(await agent.complete('The transcript', { timeoutMs: 5000, system: 'You are a tutor.' })).toBe('OK')
    expect(tools.calls[0].args).toEqual([
      '-p',
      '--output-format',
      'json',
      '--tools',
      '',
      '--no-session-persistence',
      '--strict-mcp-config',
      '--system-prompt',
      'You are a tutor.',
    ])
    expect(tools.calls[0].input).toBe('The transcript')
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

  it('puts the system prompt before the message on stdin for a command agent, which has no system flag', async () => {
    const tools = fakeRun(() => ok('the reply'))
    const agent = createAgent({ kind: 'command', command: '/opt/agent', args: ['run'] }, { runTool: tools.runTool })

    await agent.complete('a prompt', { timeoutMs: 2000, system: 'You are a tutor.' })
    expect(tools.calls[0].args).toEqual(['run'])
    expect(tools.calls[0].input).toBe('You are a tutor.\n\na prompt')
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

  describe('Claude profiles', () => {
    const profiles = [null, '/home/me/.claude-work', '/home/me/.claude-work-sep']
    const limit: ToolResult = {
      stdout: JSON.stringify({ type: 'result', is_error: true, result: "You've hit your 5-hour limit · resets 5:50pm" }),
      stderr: '',
      code: 1,
    }

    it('runs the default profile first, with any inherited CLAUDE_CONFIG_DIR removed', async () => {
      const tools = fakeRun(() => envelope('OK'))
      await expect(
        createAgent(claude, { runTool: tools.runTool, claudeProfiles: profiles }).complete('x', { timeoutMs: 1000 }),
      ).resolves.toBe('OK')
      expect(tools.calls).toHaveLength(1)
      expect(tools.calls[0].env).toHaveProperty('CLAUDE_CONFIG_DIR', undefined)
    })

    it('tries the next profile, in order, when one has hit its usage limit', async () => {
      const tools = fakeRun((_c, _a, _i, env) => (env?.CLAUDE_CONFIG_DIR === '/home/me/.claude-work-sep' ? envelope('OK') : limit))
      await expect(
        createAgent(claude, { runTool: tools.runTool, claudeProfiles: profiles }).complete('x', { timeoutMs: 1000 }),
      ).resolves.toBe('OK')
      expect(tools.calls.map((call) => call.env?.CLAUDE_CONFIG_DIR)).toEqual([
        undefined,
        '/home/me/.claude-work',
        '/home/me/.claude-work-sep',
      ])
      expect(tools.calls.every((call) => call.input === 'x')).toBe(true)
    })

    it('also moves on when a profile answers with an error envelope and exit code 0', async () => {
      const tools = fakeRun((_c, _a, _i, env) =>
        env?.CLAUDE_CONFIG_DIR === undefined
          ? ok(JSON.stringify({ type: 'result', is_error: true, result: 'Not logged in' }))
          : envelope('OK'),
      )
      await expect(
        createAgent(claude, { runTool: tools.runTool, claudeProfiles: profiles }).complete('x', { timeoutMs: 1000 }),
      ).resolves.toBe('OK')
      expect(tools.calls).toHaveLength(2)
    })

    it("reports every profile's reason when all of them fail, so the learner knows which login to fix", async () => {
      const reasons: Record<string, string> = {
        '/home/me/.claude-work': 'Failed to authenticate: this login reached its time limit',
        '/home/me/.claude-work-sep': 'Not logged in · Please run /login',
      }
      const tools = fakeRun((_c, _a, _i, env) => {
        const dir = env?.CLAUDE_CONFIG_DIR
        return dir ? { stdout: JSON.stringify({ is_error: true, result: reasons[dir] }), stderr: '', code: 1 } : limit
      })
      const error = await createAgent(claude, { runTool: tools.runTool, claudeProfiles: profiles })
        .complete('x', { timeoutMs: 1000 })
        .catch((cause: unknown) => cause)
      expect(tools.calls).toHaveLength(3)
      expect(error).toMatchObject({ provider: 'claude-cli', kind: 'failed' })
      expect((error as Error).message).toBe(
        "No Claude login could answer. ~/.claude: You've hit your 5-hour limit · resets 5:50pm. " +
          '~/.claude-work: Failed to authenticate: this login reached its time limit. ' +
          '~/.claude-work-sep: Not logged in · Please run /login.',
      )
    })

    it('does not try another profile after a timeout: the prompt, not the account, is the problem', async () => {
      const tools = fakeRun(() => new ToolError('timeout', 'claude did not finish within 1000 ms'))
      await expect(
        createAgent(claude, { runTool: tools.runTool, claudeProfiles: profiles }).complete('x', { timeoutMs: 1000 }),
      ).rejects.toMatchObject({ kind: 'timeout' })
      expect(tools.calls).toHaveLength(1)
    })

    it('leaves a command agent alone', async () => {
      const tools = fakeRun(() => ok('done'))
      const agent = createAgent({ kind: 'command', command: 'llm', args: [] }, { runTool: tools.runTool, claudeProfiles: profiles })
      await expect(agent.complete('x', { timeoutMs: 1000 })).resolves.toBe('done')
      expect(tools.calls[0].env).toBeUndefined()
    })
  })
})
