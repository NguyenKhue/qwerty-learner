// @vitest-environment node
import { ProcedureError } from '../procedures/support'
import { claudeProfiles, defaultProviders, expandHome, parseProviders } from './config'
import type { ProvidersConfig } from './config'
import { describe, expect, it } from 'vitest'

const whisper = { kind: 'whisper-cpp', command: 'whisper-cli', model: '~/.cache/whisper/ggml-large-v3-turbo.bin', ffmpeg: 'ffmpeg' }

/** Parses an invalid configuration and returns the refusal, failing the test when it was accepted. */
function refusal(value: unknown): ProcedureError {
  try {
    parseProviders(value)
  } catch (error) {
    expect(error).toBeInstanceOf(ProcedureError)
    return error as ProcedureError
  }
  throw new Error('parseProviders accepted an invalid configuration')
}

describe('claudeProfiles', () => {
  const home = '/home/me'
  const folders: Record<string, string[]> = {
    '/home/me': ['.claude', '.claude-work-sep', '.claude-mem', '.claude-work', '.claude.json', 'Documents'],
    '/home/me/.claude-work': ['.claude.json', 'projects'],
    '/home/me/.claude-work-sep': ['.claude.json'],
    '/home/me/.claude-mem': ['settings.json'],
  }
  const fs = {
    readdir: (path: string) => folders[path] ?? [],
    exists: (path: string) => {
      const slash = path.lastIndexOf('/')
      return (folders[path.slice(0, slash)] ?? []).includes(path.slice(slash + 1))
    },
  }

  it('starts with the default profile, then every ~/.claude-* folder that holds a Claude login, A to Z', () => {
    expect(claudeProfiles(home, fs)).toEqual([null, '/home/me/.claude-work', '/home/me/.claude-work-sep'])
  })

  it('is only the default profile when there are no other ones, or the home folder cannot be read', () => {
    expect(claudeProfiles('/nowhere', fs)).toEqual([null])
    const failing = {
      ...fs,
      readdir: () => {
        throw new Error('EACCES')
      },
    }
    expect(claudeProfiles(home, failing)).toEqual([null])
  })
})

describe('defaultProviders', () => {
  it('uses the claude command on the PATH, whisper-cli and its model, and ffmpeg', () => {
    expect(defaultProviders()).toEqual({
      agent: { kind: 'claude-cli', command: 'claude' },
      transcriber: { kind: 'whisper-cpp', command: 'whisper-cli', model: '~/.cache/whisper/ggml-large-v3-turbo.bin', ffmpeg: 'ffmpeg' },
    })
  })

  it('keeps the configured claude command as the default agent', () => {
    expect(defaultProviders('/opt/bin/claude').agent).toEqual({ kind: 'claude-cli', command: '/opt/bin/claude' })
  })
})

describe('parseProviders', () => {
  it('accepts the defaults unchanged', () => {
    expect(parseProviders(defaultProviders())).toEqual(defaultProviders())
  })

  it('accepts a Claude CLI agent and a whisper.cpp transcriber, trimming the commands and paths', () => {
    const config: ProvidersConfig = {
      agent: { kind: 'claude-cli', command: '  claude  ' },
      transcriber: { kind: 'whisper-cpp', command: ' whisper-cli ', model: ' /models/ggml.bin ', ffmpeg: ' ffmpeg ' },
    }
    expect(parseProviders(config)).toEqual({
      agent: { kind: 'claude-cli', command: 'claude' },
      transcriber: { kind: 'whisper-cpp', command: 'whisper-cli', model: '/models/ggml.bin', ffmpeg: 'ffmpeg' },
    })
  })

  it('accepts a command agent and a command transcriber, keeping their arguments', () => {
    const config = parseProviders({
      agent: { kind: 'command', command: '  /opt/agent  ', args: ['run', '-m', 'fast'] },
      transcriber: { kind: 'command', command: ' /opt/speech ', args: ['-i', '{file}', '--text'] },
    })
    expect(config.agent).toEqual({ kind: 'command', command: '/opt/agent', args: ['run', '-m', 'fast'] })
    expect(config.transcriber).toEqual({ kind: 'command', command: '/opt/speech', args: ['-i', '{file}', '--text'] })
  })

  it('treats missing arguments as an empty list', () => {
    const config = parseProviders({
      agent: { kind: 'command', command: '/opt/agent' },
      transcriber: { kind: 'command', command: '/opt/speech', args: ['{file}'] },
    })
    expect(config.agent).toEqual({ kind: 'command', command: '/opt/agent', args: [] })
  })

  it('refuses an unknown agent kind', () => {
    const error = refusal({ agent: { kind: 'openai', command: 'x' }, transcriber: whisper })
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.message).toContain('agent kind')
  })

  it('refuses an unknown transcriber kind', () => {
    const error = refusal({ agent: { kind: 'claude-cli', command: 'claude' }, transcriber: { kind: 'azure', command: 'x' } })
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.message).toContain('transcriber kind')
  })

  it('refuses an empty command', () => {
    expect(refusal({ agent: { kind: 'claude-cli', command: '   ' }, transcriber: whisper }).message).toContain('agent command')
    expect(refusal({ agent: { kind: 'claude-cli', command: 'claude' }, transcriber: { ...whisper, command: '' } }).message).toContain(
      'transcriber command',
    )
  })

  it('refuses non-string arguments', () => {
    const error = refusal({
      agent: { kind: 'command', command: '/opt/agent', args: ['ok', 2] },
      transcriber: whisper,
    })
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.message).toContain('list of strings')
  })

  it('refuses arguments that are not a list', () => {
    expect(refusal({ agent: { kind: 'command', command: '/opt/agent', args: 'run' }, transcriber: whisper }).message).toContain(
      'list of strings',
    )
  })

  it('refuses a command transcriber whose arguments have no {file}', () => {
    const error = refusal({
      agent: { kind: 'claude-cli', command: 'claude' },
      transcriber: { kind: 'command', command: '/opt/speech', args: ['-i'] },
    })
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.message).toContain('{file}')
  })

  it('refuses settings that are not an object or miss a provider', () => {
    expect(refusal('claude').code).toBe('BAD_REQUEST')
    expect(refusal({ agent: { kind: 'claude-cli', command: 'claude' } }).message).toContain('transcriber')
    expect(refusal({ transcriber: whisper }).message).toContain('agent')
  })
})

describe('expandHome', () => {
  it('replaces a leading ~ with the home folder', () => {
    expect(expandHome('~/.cache/x', '/Users/a')).toBe('/Users/a/.cache/x')
    expect(expandHome('~', '/Users/a')).toBe('/Users/a')
    expect(expandHome('~/x', '/Users/a/')).toBe('/Users/a/x')
  })

  it('leaves other paths alone', () => {
    expect(expandHome('/opt/models/x.bin', '/Users/a')).toBe('/opt/models/x.bin')
    expect(expandHome('models/x.bin', '/Users/a')).toBe('models/x.bin')
    expect(expandHome('~someone/x', '/Users/a')).toBe('~someone/x')
  })
})
