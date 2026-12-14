import type { RunTool, ToolResult } from '../dictation/tools'
import { ToolError } from '../dictation/tools'
import type { AgentConfig, ClaudeProfile } from './config'
import { ProviderError } from './types'
import type { AgentProvider } from './types'
import { basename } from 'node:path'

const CLAUDE_ARGS = ['-p', '--output-format', 'json', '--tools', '', '--no-session-persistence', '--strict-mcp-config']
const MAX_BYTES = 1024 * 1024

/** A Claude login as the learner knows it: `~/.claude` for the default one, `~/.claude-work` for a profile folder. */
function profileLabel(profile: ClaudeProfile): string {
  return profile === null ? '~/.claude' : `~/${basename(profile)}`
}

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

/** The message of a Claude CLI error envelope, or undefined when stdout is not one. */
function envelopeError(stdout: string): string | undefined {
  try {
    const envelope = JSON.parse(stdout) as { result?: unknown; is_error?: unknown }
    return envelope.is_error === true && typeof envelope.result === 'string' ? envelope.result : undefined
  } catch {
    return undefined
  }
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
 *
 * The Claude CLI is tried with each of `claudeProfiles` in turn (the default login first): when one reports a failure of its
 * own (a usage limit, a lapsed login), the next one gets the same prompt. A timeout or a missing command is not the login's
 * fault, so it ends there.
 */
export function createAgent(config: AgentConfig, d: { runTool: RunTool; claudeProfiles?: ClaudeProfile[] }): AgentProvider {
  const id = config.kind === 'claude-cli' ? 'claude-cli' : `command:${config.command}`

  const runOnce = async (
    prompt: string,
    opts: { timeoutMs: number; system?: string },
    env?: Record<string, string | undefined>,
  ): Promise<string> => {
    const { timeoutMs, system } = opts
    // The Claude CLI takes the system prompt as a flag; a command agent has none, so it reads it ahead of the prompt
    const args = config.kind === 'claude-cli' ? (system ? [...CLAUDE_ARGS, '--system-prompt', system] : CLAUDE_ARGS) : config.args
    const input = config.kind === 'command' && system ? `${system}\n\n${prompt}` : prompt
    let reply: ToolResult
    try {
      reply = await d.runTool(config.command, args, {
        timeoutMs,
        maxBytes: MAX_BYTES,
        input,
        ...(env ? { env } : {}),
      })
    } catch (error) {
      throw mapToolError(id, error)
    }
    if (reply.code !== 0) {
      // The Claude CLI puts the reason (a lapsed login, no credit) in its JSON envelope on stdout, not on stderr
      const reason = (config.kind === 'claude-cli' ? envelopeError(reply.stdout) : undefined) ?? firstLine(reply.stderr)
      throw new ProviderError(id, 'failed', reason ?? `${config.command} exited with code ${reply.code}`)
    }
    return config.kind === 'claude-cli' ? claudeReply(id, reply.stdout) : reply.stdout.trim()
  }

  return {
    id,
    complete: async (prompt, opts) => {
      if (config.kind !== 'claude-cli' || !d.claudeProfiles || d.claudeProfiles.length === 0) return runOnce(prompt, opts)
      const profiles = d.claudeProfiles
      const reasons: string[] = []
      let last: ProviderError | undefined
      for (const profile of profiles) {
        try {
          // The default login is the one without CLAUDE_CONFIG_DIR, even when the server itself was started with one
          return await runOnce(prompt, opts, { CLAUDE_CONFIG_DIR: profile ?? undefined })
        } catch (error) {
          if (!(error instanceof ProviderError) || error.kind !== 'failed') throw error
          last = error
          reasons.push(`${profileLabel(profile)}: ${error.message.replace(/\.$/, '')}.`)
        }
      }
      if (profiles.length === 1 && last) throw last
      throw new ProviderError(id, 'failed', `No Claude login could answer. ${reasons.join(' ')}`)
    },
  }
}
