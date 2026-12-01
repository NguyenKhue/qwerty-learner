import type { RunTool, ToolResult } from '../dictation/tools'
import { ToolError } from '../dictation/tools'
import type { AgentConfig } from './config'
import { ProviderError } from './types'
import type { AgentProvider } from './types'

const CLAUDE_ARGS = ['-p', '--output-format', 'json', '--tools', '', '--no-session-persistence', '--strict-mcp-config']
const MAX_BYTES = 1024 * 1024

/** The first non-empty line of a command's error output, for a short readable message. */
function firstLine(text: string): string | undefined {
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (trimmed !== '') return trimmed
  }
  return undefined
}

/** Maps a failed `runTool` call onto the provider error kinds the rest of the app knows. */
function mapToolError(provider: string, error: unknown): ProviderError {
  if (error instanceof ToolError) {
    if (error.kind === 'missing') return new ProviderError(provider, 'missing', error.message)
    if (error.kind === 'timeout') return new ProviderError(provider, 'timeout', error.message)
    return new ProviderError(provider, 'failed', error.message)
  }
  return new ProviderError(provider, 'failed', error instanceof Error ? error.message : String(error))
}

/** The `result` string of the Claude CLI's JSON envelope; an error envelope or a missing result is a failure. */
function claudeReply(provider: string, stdout: string): string {
  let envelope: { result?: unknown; is_error?: unknown }
  try {
    envelope = JSON.parse(stdout) as { result?: unknown; is_error?: unknown }
  } catch {
    throw new ProviderError(provider, 'failed', 'The Claude CLI printed something that is not JSON')
  }
  if (envelope.is_error === true) {
    throw new ProviderError(provider, 'failed', typeof envelope.result === 'string' ? envelope.result : 'The Claude CLI reported an error')
  }
  if (typeof envelope.result !== 'string') throw new ProviderError(provider, 'failed', 'The Claude CLI reply has no result')
  return envelope.result
}

/**
 * Builds the configured agent: the Claude CLI (its JSON envelope read for the reply) or any command that takes the prompt on
 * stdin and prints the reply. Both run through `runTool`, never a shell.
 */
export function createAgent(config: AgentConfig, d: { runTool: RunTool }): AgentProvider {
  const id = config.kind === 'claude-cli' ? 'claude-cli' : `command:${config.command}`

  return {
    id,
    complete: async (prompt, opts) => {
      let reply: ToolResult
      try {
        reply = await d.runTool(config.command, config.kind === 'claude-cli' ? CLAUDE_ARGS : config.args, {
          timeoutMs: opts.timeoutMs,
          maxBytes: MAX_BYTES,
          input: prompt,
        })
      } catch (error) {
        throw mapToolError(id, error)
      }
      if (reply.code !== 0) {
        throw new ProviderError(id, 'failed', firstLine(reply.stderr) ?? `${config.command} exited with code ${reply.code}`)
      }
      return config.kind === 'claude-cli' ? claudeReply(id, reply.stdout) : reply.stdout.trim()
    },
  }
}
