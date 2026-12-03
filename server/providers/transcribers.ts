import type { RunTool, ToolResult } from '../dictation/tools'
import { ToolError } from '../dictation/tools'
import type { TranscriberConfig } from './config'
import { expandHome } from './config'
import { ProviderError } from './types'
import type { TimedSegment, Transcriber, Transcript } from './types'
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'

const MAX_BYTES = 4 * 1024 * 1024
/** whisper.cpp's markers such as `[_BEG_]` and `[_TT_181]`: not words. */
const SPECIAL_TOKEN = /^\[_.*\]$/
/** A token worth keeping: at least one letter or digit (a bare `.` or `,` is punctuation, not a word). */
const WORD_CHAR = /[\p{L}\p{N}]/u
const LEADING_SPACE = /^\s/

/** ffmpeg's `silencedetect` output: the file's Duration, then each silence's start and (usually) its end. */
const DURATION = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/
const SILENCE_START = /silence_start:\s*(\d+(?:\.\d+)?)/
const SILENCE_END = /silence_end:\s*(\d+(?:\.\d+)?)/

type Word = Transcript['words'][number]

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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Runs one provider command and turns a failed exit into a provider error naming it. */
async function run(runTool: RunTool, provider: string, command: string, args: string[], timeoutMs: number): Promise<ToolResult> {
  let reply: ToolResult
  try {
    reply = await runTool(command, args, { timeoutMs, maxBytes: MAX_BYTES })
  } catch (error) {
    throw mapToolError(provider, error)
  }
  if (reply.code !== 0) {
    throw new ProviderError(provider, 'failed', firstLine(reply.stderr) ?? `${command} exited with code ${reply.code}`)
  }
  return reply
}

/**
 * Reads whisper.cpp's full JSON: a token that starts with a space begins a word, a token without one continues it, special
 * tokens are skipped and a word's probability is the lowest of its tokens.
 */
function wordsFromTokens(tokens: unknown[]): Word[] {
  const words: Word[] = []
  let word: Word | undefined
  for (const raw of tokens) {
    if (!isRecord(raw)) continue
    const text = typeof raw.text === 'string' ? raw.text : ''
    const piece = text.trim()
    if (piece === '' || SPECIAL_TOKEN.test(piece) || !WORD_CHAR.test(piece)) continue
    const probability = typeof raw.p === 'number' && Number.isFinite(raw.p) ? raw.p : 0
    if (word && !LEADING_SPACE.test(text)) {
      word.text += piece
      word.probability = Math.min(word.probability, probability)
      continue
    }
    if (word) words.push(word)
    word = { text: piece, probability }
  }
  if (word) words.push(word)
  return words
}

/** A segment whisper.cpp made up for a stretch without speech, such as "[Music]" or "(upbeat music)". */
const NOT_SPEECH = /^\s*[[(][^\])]*[\])]\s*$/

const offsetOf = (value: unknown, key: 'from' | 'to'): number | undefined => {
  if (!isRecord(value)) return undefined
  const ms = value[key]
  return typeof ms === 'number' && Number.isFinite(ms) ? ms : undefined
}

/**
 * Reads whisper.cpp's segments as timed words for subtitles: a token that starts with a space begins a word, any other token
 * (the rest of a word, or punctuation) is added to the word before it, so "law" and "." become "law.". Special tokens and
 * segments that only name a sound are left out.
 */
export function timedSegments(segments: unknown[]): TimedSegment[] {
  const out: TimedSegment[] = []
  for (const segment of segments) {
    if (!isRecord(segment) || !Array.isArray(segment.tokens)) continue
    if (typeof segment.text === 'string' && NOT_SPEECH.test(segment.text)) continue
    const startMs = offsetOf(segment.offsets, 'from')
    const endMs = offsetOf(segment.offsets, 'to')
    if (startMs === undefined || endMs === undefined) continue
    const words: TimedSegment['words'] = []
    for (const token of segment.tokens) {
      if (!isRecord(token) || typeof token.text !== 'string') continue
      const piece = token.text.trim()
      if (piece === '' || SPECIAL_TOKEN.test(piece)) continue
      const last = words[words.length - 1]
      if (last && !LEADING_SPACE.test(token.text)) {
        last.text += piece
        continue
      }
      words.push({ text: piece, startMs: offsetOf(token.offsets, 'from') ?? last?.startMs ?? startMs })
    }
    const spoken = words.filter((word) => WORD_CHAR.test(word.text))
    if (spoken.length > 0) out.push({ startMs, endMs, words: spoken })
  }
  return out
}

/** Reads the JSON that `whisper-cli -ojf` wrote, checking it has the shape the app relies on. */
function readWhisperJson(provider: string, path: string): Transcript {
  let raw: string
  try {
    raw = readFileSync(path, 'utf8')
  } catch {
    throw new ProviderError(provider, 'failed', `Whisper did not write ${path}`)
  }
  let data: unknown
  try {
    data = JSON.parse(raw) as unknown
  } catch {
    throw new ProviderError(provider, 'bad-reply', 'Whisper output is not JSON')
  }
  const segments = isRecord(data) ? data.transcription : undefined
  if (!Array.isArray(segments)) throw new ProviderError(provider, 'bad-reply', 'Whisper output has no transcription list')

  const text = segments
    .map((segment) => (isRecord(segment) && typeof segment.text === 'string' ? segment.text : ''))
    .join('')
    .trim()
  const tokens: unknown[] = []
  for (const segment of segments) if (isRecord(segment) && Array.isArray(segment.tokens)) tokens.push(...segment.tokens)
  return { text, words: wordsFromTokens(tokens), segments: timedSegments(segments) }
}

/**
 * Parses ffmpeg's `silencedetect` stderr into the recording's timing: its Duration, the speech left once the silence at its
 * start and end is removed, and the pauses inside it of 1 second or more. Undefined when ffmpeg printed no Duration.
 */
export function speechTiming(ffmpegStderr: string): Transcript['timing'] | undefined {
  const duration = DURATION.exec(ffmpegStderr)
  if (!duration) return undefined
  const totalSeconds = Number(duration[1]) * 3600 + Number(duration[2]) * 60 + Number(duration[3])

  const silences: { start: number; end?: number }[] = []
  let open: number | undefined
  for (const line of ffmpegStderr.split('\n')) {
    const start = SILENCE_START.exec(line)
    if (start) open = Number(start[1])
    const end = SILENCE_END.exec(line)
    if (end) {
      // ffmpeg prints the start on its own line and the end (with the duration) on a later one
      if (open !== undefined) silences.push({ start: open, end: Number(end[1]) })
      open = undefined
    }
  }
  // A start with no end is silence to the end of the file
  if (open !== undefined) silences.push({ start: open })

  let leadingSeconds = 0
  let trailingSeconds = 0
  const pausesMs: number[] = []
  for (const silence of silences) {
    if (silence.end === undefined) {
      trailingSeconds += totalSeconds - silence.start
    } else if (silence.start <= 0.05) {
      leadingSeconds += silence.end - silence.start
    } else if (silence.end >= totalSeconds - 0.05) {
      trailingSeconds += Math.min(silence.end, totalSeconds) - silence.start
    } else if (silence.end - silence.start >= 1) {
      pausesMs.push(Math.round((silence.end - silence.start) * 1000))
    }
  }

  const speechSeconds = Math.max(0, totalSeconds - leadingSeconds - trailingSeconds)
  return {
    totalMs: Math.round(totalSeconds * 1000),
    speechMs: Math.round(speechSeconds * 1000),
    pausesMs,
  }
}

/** whisper.cpp: ffmpeg turns the recording into 16 kHz mono WAV, then whisper-cli writes the full JSON we read. */
async function transcribeWhisper(
  config: Extract<TranscriberConfig, { kind: 'whisper-cpp' }>,
  model: string,
  provider: string,
  audioFile: string,
  opts: { language: 'en'; timeoutMs: number },
  d: { runTool: RunTool; tmpDir: string },
): Promise<Transcript> {
  if (!existsSync(model)) throw new ProviderError(provider, 'missing', `Whisper model not found: ${model}`)

  const base = join(d.tmpDir, `whisper-${randomBytes(8).toString('hex')}`)
  const wav = `${base}.wav`
  const json = `${base}.json`
  try {
    await run(d.runTool, provider, config.ffmpeg, ['-y', '-i', audioFile, '-ar', '16000', '-ac', '1', wav], opts.timeoutMs)
    // Measure the WAV with the ffmpeg the transcription already needs; a failed measure must never cost the transcript.
    let timing: Transcript['timing']
    try {
      const measured = await d.runTool(
        config.ffmpeg,
        ['-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-35dB:d=0.3', '-f', 'null', '-'],
        { timeoutMs: opts.timeoutMs, maxBytes: MAX_BYTES },
      )
      if (measured.code === 0) timing = speechTiming(measured.stderr)
    } catch {
      timing = undefined
    }
    await run(d.runTool, provider, config.command, ['-m', model, '-l', opts.language, '-ojf', '-of', base, '-f', wav], opts.timeoutMs)
    const transcript = readWhisperJson(provider, json)
    return timing ? { ...transcript, timing } : transcript
  } finally {
    rmSync(wav, { force: true })
    rmSync(json, { force: true })
  }
}

/** A generic speech CLI: the audio file path goes where `{file}` is written; it prints the plain text. */
async function transcribeCommand(
  config: Extract<TranscriberConfig, { kind: 'command' }>,
  provider: string,
  audioFile: string,
  opts: { language: 'en'; timeoutMs: number },
  runTool: RunTool,
): Promise<Transcript> {
  const args = config.args.map((arg) => arg.split('{file}').join(audioFile))
  const reply = await run(runTool, provider, config.command, args, opts.timeoutMs)
  return { text: reply.stdout.trim(), words: [] }
}

/**
 * Builds the configured transcriber: local whisper.cpp (with word probabilities) or any command that takes the audio path
 * and prints text. Both run through `runTool`, never a shell.
 */
export function createTranscriber(config: TranscriberConfig, d: { runTool: RunTool; tmpDir: string }): Transcriber {
  if (config.kind === 'command') {
    const commandConfig = config
    const id = `command:${commandConfig.command}`
    return { id, transcribe: (audioFile, opts) => transcribeCommand(commandConfig, id, audioFile, opts, d.runTool) }
  }
  const whisperConfig = config
  const model = expandHome(whisperConfig.model, homedir())
  const id = `whisper-cpp:${basename(model)}`
  return { id, transcribe: (audioFile, opts) => transcribeWhisper(whisperConfig, model, id, audioFile, opts, d) }
}
