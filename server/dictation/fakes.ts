import type { AgentProvider } from '../providers/types'
import type { RunTool, ToolResult } from './tools'
import { ToolError } from './tools'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** Test helper: one recorded call of a fake tool. */
export type ToolCall = { command: string; args: string[]; input?: string; timeoutMs?: number }

/**
 * What the fake `yt-dlp` does: the video details it prints for `--dump-single-json`, the subtitle files it can write (by
 * `<lang>.<ext>`, written only for the languages asked for), or how it fails.
 */
export type FakeYtDlp = {
  info?: Record<string, unknown>
  files?: Record<string, string>
  code?: number
  stderr?: string
  /** Exit code of the subtitle download only (the listing still succeeds). */
  downloadCode?: number
  /** How many times YouTube answers 429 Too Many Requests for a language before sending it (Infinity: always). */
  rateLimited?: Record<string, number>
  /** How many times the listing itself answers 429 before it works. */
  listRateLimited?: number
  fail?: ToolError
  /** False: the audio download succeeds but writes no file. */
  audio?: boolean
}

/**
 * Test helper: a `RunTool` that plays `yt-dlp` (listing the video, then writing the asked subtitle files into the `--paths`
 * folder). Every call is recorded in `calls`.
 */
export function fakeTools(opts: { ytDlp?: FakeYtDlp }) {
  const calls: ToolCall[] = []
  const runTool: RunTool = async (command, args, o) => {
    calls.push({ command, args, input: o.input, timeoutMs: o.timeoutMs })
    if (!command.endsWith('yt-dlp')) throw new ToolError('missing', `${command} not found`)
    const y = opts.ytDlp ?? {}
    if (y.fail) throw y.fail
    if (y.code) return { stdout: '', stderr: y.stderr ?? '', code: y.code } as ToolResult
    if (args.indexOf('--dump-single-json') !== -1) {
      if (y.listRateLimited && y.listRateLimited > 0) {
        y.listRateLimited--
        return { stdout: '', stderr: 'ERROR: [youtube] x: HTTP Error 429: Too Many Requests\n', code: 1 }
      }
      return { stdout: JSON.stringify(y.info ?? {}), stderr: '', code: 0 }
    }
    const dir = args[args.indexOf('--paths') + 1]
    if (args.indexOf('--format') !== -1) {
      // An audio download: write a stand-in file named the way yt-dlp names it
      if (y.downloadCode) return { stdout: '', stderr: y.stderr ?? '', code: y.downloadCode }
      const audioId = new URL(args[args.length - 1]).searchParams.get('v') as string
      if (y.audio !== false) writeFileSync(join(dir, `${audioId}.audio.m4a`), 'audio')
      return { stdout: '', stderr: '', code: 0 }
    }
    const langs = args[args.indexOf('--sub-langs') + 1].split(',')
    const id = new URL(args[args.length - 1]).searchParams.get('v') as string
    let limited = false
    for (const [name, content] of Object.entries(y.files ?? {})) {
      const lang = name.slice(0, name.lastIndexOf('.'))
      if (langs.indexOf(lang) === -1) continue
      const left = y.rateLimited?.[lang] ?? 0
      if (left > 0) {
        if (y.rateLimited) y.rateLimited[lang] = left - 1
        limited = true
        continue
      }
      writeFileSync(join(dir, `${id}.${name}`), content)
    }
    if (limited) {
      return {
        stdout: '',
        stderr: `ERROR: Unable to download video subtitles for '${langs.join(',')}': HTTP Error 429: Too Many Requests\n`,
        code: 1,
      }
    }
    return { stdout: '', stderr: y.downloadCode ? y.stderr ?? '' : '', code: y.downloadCode ?? 0 } as ToolResult
  }
  return { runTool, calls }
}

/** Test helper: an `AgentProvider` that answers with `reply` (or throws the Error it returns), recording every prompt. */
export function fakeAgent(reply?: (sentences: string[], prompt: string) => string | Error) {
  const calls: { prompt: string; timeoutMs: number }[] = []
  const agent: AgentProvider = {
    id: 'fake-agent',
    complete: async (prompt, opts) => {
      calls.push({ prompt, timeoutMs: opts.timeoutMs })
      const sentences = JSON.parse(prompt.slice(prompt.indexOf('['), prompt.lastIndexOf(']') + 1)) as string[]
      const answer = reply ? reply(sentences, prompt) : JSON.stringify(sentences.map((sentence) => `VI: ${sentence}`))
      if (answer instanceof Error) throw answer
      return answer
    },
  }
  return { agent, calls }
}
