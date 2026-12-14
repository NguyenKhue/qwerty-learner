import { ProcedureError } from '../procedures/support'
import type { AgentConfig, ProvidersConfig, TranscriberConfig } from '@/core/contract/providers'
import { join } from 'node:path'

export type { AgentConfig, ProvidersConfig, TranscriberConfig } from '@/core/contract/providers'

export const DEFAULT_WHISPER_MODEL = '~/.cache/whisper/ggml-large-v3-turbo.bin'

/** The providers used when nothing is stored: the Claude CLI (honouring `--claude`) and local whisper.cpp. */
export function defaultProviders(claudeCommand?: string): ProvidersConfig {
  return {
    agent: { kind: 'claude-cli', command: claudeCommand ?? 'claude' },
    transcriber: { kind: 'whisper-cpp', command: 'whisper-cli', model: DEFAULT_WHISPER_MODEL, ffmpeg: 'ffmpeg' },
  }
}

/** A Claude CLI login: a CLAUDE_CONFIG_DIR folder, or null for the default one (~/.claude). */
export type ClaudeProfile = string | null

/**
 * The Claude logins to use, in order: the default one, then every `~/.claude-<name>` folder that holds a login (its own
 * `.claude.json`), A to Z. A folder such as ~/.claude-mem, which belongs to another tool, has no `.claude.json` and is left out.
 */
export function claudeProfiles(
  home: string,
  fs: { readdir: (path: string) => string[]; exists: (path: string) => boolean },
): ClaudeProfile[] {
  let names: string[]
  try {
    names = fs.readdir(home)
  } catch {
    return [null]
  }
  const others = names
    .filter((name) => name.startsWith('.claude-') && fs.exists(join(home, name, '.claude.json')))
    .sort()
    .map((name) => join(home, name))
  return [null, ...others]
}

/** Replaces a leading `~` with the home folder; any other path is left alone. */
export function expandHome(path: string, home: string): string {
  if (path === '~') return home
  if (path.startsWith('~/')) return join(home, path.slice(2))
  return path
}

function badShape(reason: string): never {
  throw new ProcedureError('BAD_REQUEST', reason)
}

function objectOf(value: unknown, name: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) badShape(`${name} must be an object`)
  return value as Record<string, unknown>
}

function textOf(value: unknown, name: string): string {
  if (typeof value !== 'string' || value.trim() === '') badShape(`${name} must not be empty`)
  return value.trim()
}

function argsOf(value: unknown, name: string): string[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) badShape(`${name} must be a list of strings`)
  return value.map((item, index) => {
    if (typeof item !== 'string') badShape(`${name} must be a list of strings (entry ${index} is not)`)
    return item as string
  })
}

function parseAgent(value: Record<string, unknown>): AgentConfig {
  if (value.kind === 'claude-cli') return { kind: 'claude-cli', command: textOf(value.command, 'The agent command') }
  if (value.kind === 'command') {
    return { kind: 'command', command: textOf(value.command, 'The agent command'), args: argsOf(value.args, 'The agent arguments') }
  }
  return badShape(`Unknown agent kind "${String(value.kind)}". Use "claude-cli" or "command".`)
}

function parseTranscriber(value: Record<string, unknown>): TranscriberConfig {
  if (value.kind === 'whisper-cpp') {
    return {
      kind: 'whisper-cpp',
      command: textOf(value.command, 'The transcriber command'),
      model: textOf(value.model, 'The Whisper model path'),
      ffmpeg: textOf(value.ffmpeg, 'The ffmpeg command'),
    }
  }
  if (value.kind === 'command') {
    const args = argsOf(value.args, 'The transcriber arguments')
    if (!args.some((arg) => arg.includes('{file}'))) {
      badShape('The transcriber arguments must contain {file} where the audio file path goes')
    }
    return { kind: 'command', command: textOf(value.command, 'The transcriber command'), args }
  }
  return badShape(`Unknown transcriber kind "${String(value.kind)}". Use "whisper-cpp" or "command".`)
}

/** Reads stored provider settings, rejecting anything the rest of the app could not use. */
export function parseProviders(value: unknown): ProvidersConfig {
  const config = objectOf(value, 'The provider settings')
  return {
    agent: parseAgent(objectOf(config.agent, 'The agent settings')),
    transcriber: parseTranscriber(objectOf(config.transcriber, 'The transcriber settings')),
  }
}
