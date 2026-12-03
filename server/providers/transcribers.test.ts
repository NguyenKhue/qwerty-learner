// @vitest-environment node
import { ToolError } from '../dictation/tools'
import type { RunTool, ToolResult } from '../dictation/tools'
import { createTranscriber, speechTiming, timedSegments } from './transcribers'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const fixture = fileURLToPath(new URL('./fixtures/whisper-full.json', import.meta.url))

/** What `ffmpeg -af silencedetect` prints for a 30 s recording: half a second of silence at each end and a 1.23 s pause. */
const SILENCE_STDERR = [
  '  Duration: 00:00:30.00, start: 0.000000, bitrate: 256 kb/s',
  '[silencedetect @ 0x1] silence_start: 0',
  '[silencedetect @ 0x1] silence_end: 0.5 | silence_duration: 0.5',
  '[silencedetect @ 0x1] silence_start: 10',
  '[silencedetect @ 0x1] silence_end: 11.23 | silence_duration: 1.23',
  '[silencedetect @ 0x1] silence_start: 28.5',
].join('\n')

type Call = { command: string; args: string[]; input?: string; timeoutMs: number }

/** A `RunTool` that records every call and answers with the handler registered for its command. */
function fakeRun(handlers: Record<string, (args: string[]) => ToolResult | Error>) {
  const calls: Call[] = []
  const runTool: RunTool = async (command, args, opts) => {
    calls.push({ command, args, input: opts.input, timeoutMs: opts.timeoutMs })
    const handler = handlers[command]
    if (!handler) throw new ToolError('missing', `${command} is not installed or not on the PATH`)
    const reply = handler(args)
    if (reply instanceof Error) throw reply
    return reply
  }
  return { runTool, calls }
}

const ok = (stdout = ''): ToolResult => ({ stdout, stderr: '', code: 0 })
const failed = (stderr: string, code = 1): ToolResult => ({ stdout: '', stderr, code })

/** The `-of` argument of a whisper-cli call: the base path whose `.json` file it writes. */
const outputBase = (args: string[]) => args[args.indexOf('-of') + 1]

/** Plays whisper-cli: writes the real fixture where `-of` points and exits cleanly. */
const writesFixture = (args: string[]): ToolResult => {
  copyFileSync(fixture, `${outputBase(args)}.json`)
  return ok()
}

let dir: string
let tmpDir: string
let model: string

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'qwerty-transcriber-'))
  tmpDir = join(dir, 'tmp')
  mkdirSync(tmpDir)
  model = join(dir, 'ggml-large-v3-turbo.bin')
  writeFileSync(model, '')
})

afterEach(() => rmSync(dir, { recursive: true, force: true }))

const whisper = { kind: 'whisper-cpp', command: 'whisper-cli', model: '', ffmpeg: 'ffmpeg' } as const

describe('speechTiming', () => {
  it('reads the duration, keeps the speech and lists the pauses of a second or more', () => {
    expect(speechTiming(SILENCE_STDERR)).toEqual({ totalMs: 30_000, speechMs: 28_000, pausesMs: [1230] })
  })

  it('has no timing when ffmpeg printed no Duration', () => {
    expect(
      speechTiming('[silencedetect @ 0x1] silence_start: 1\n[silencedetect @ 0x1] silence_end: 2 | silence_duration: 1'),
    ).toBeUndefined()
    expect(speechTiming('')).toBeUndefined()
  })
})

describe('timedSegments', () => {
  const fixture = () =>
    (
      JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures/whisper-full.json'), 'utf8')) as {
        transcription: unknown[]
      }
    ).transcription

  it("keeps each word's start and the punctuation on the word before it, and joins split words", () => {
    const [segment] = timedSegments(fixture())
    expect(segment.startMs).toBe(0)
    expect(segment.endMs).toBe(3620)
    expect(segment.words.map((w) => [w.text, w.startMs])).toEqual([
      ['We', 10],
      ['deal', 120],
      ['with', 370],
      ['conflict', 640],
      ['openly', 1150],
      ['and', 1500],
      ['try', 1690],
      ['to', 1880],
      ['avoid', 2050],
      ['misunderstandings.', 2320],
    ])
  })

  it('leaves out segments that only name a sound, and segments without offsets', () => {
    const tok = (text: string, from: number) => ({ text, offsets: { from, to: from + 100 } })
    const segments = timedSegments([
      { text: ' [Music]', offsets: { from: 0, to: 2000 }, tokens: [tok(' [', 0), tok('Music', 100), tok(']', 200)] },
      { text: ' (upbeat music)', offsets: { from: 2000, to: 3000 }, tokens: [tok(' (', 2000), tok('upbeat', 2100)] },
      { text: ' Hello.', tokens: [tok(' Hello', 3000)] },
      {
        text: ' "Right," she said.',
        offsets: { from: 4000, to: 5000 },
        tokens: [tok(' "', 4000), tok('Right', 4100), tok(',"', 4300), tok(' she', 4400), tok(' said', 4600), tok('.', 4800)],
      },
    ])
    expect(segments).toEqual([
      {
        startMs: 4000,
        endMs: 5000,
        words: [
          { text: '"Right,"', startMs: 4000 },
          { text: 'she', startMs: 4400 },
          { text: 'said.', startMs: 4600 },
        ],
      },
    ])
  })
})

describe('createTranscriber', () => {
  it('turns the recording into 16 kHz mono WAV, runs whisper.cpp and reads its full JSON', async () => {
    const tools = fakeRun({
      ffmpeg: (args) => (args.includes('-af') ? { stdout: '', stderr: SILENCE_STDERR, code: 0 } : ok()),
      'whisper-cli': writesFixture,
    })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    expect(transcriber.id).toBe('whisper-cpp:ggml-large-v3-turbo.bin')
    const transcript = await transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })

    expect(tools.calls).toHaveLength(3)
    const [ffmpegCall, measureCall, whisperCall] = tools.calls
    const wav = ffmpegCall.args[ffmpegCall.args.length - 1]
    expect(ffmpegCall.command).toBe('ffmpeg')
    expect(ffmpegCall.args).toEqual(['-y', '-i', '/audio/answer.webm', '-ar', '16000', '-ac', '1', wav])
    expect(dirname(wav)).toBe(tmpDir)
    expect(wav).toMatch(/\.wav$/)

    expect(measureCall.command).toBe('ffmpeg')
    expect(measureCall.args).toEqual(['-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-35dB:d=0.3', '-f', 'null', '-'])

    const base = wav.slice(0, -'.wav'.length)
    expect(whisperCall.command).toBe('whisper-cli')
    expect(whisperCall.args).toEqual(['-m', model, '-l', 'en', '-ojf', '-of', base, '-f', wav])
    expect(whisperCall.timeoutMs).toBe(180_000)

    expect(transcript.text).toBe('We deal with conflict openly and try to avoid misunderstandings.')
    expect(transcript.timing).toEqual({ totalMs: 30_000, speechMs: 28_000, pausesMs: [1230] })
    expect(transcript.words).toEqual([
      { text: 'We', probability: 0.641877 },
      { text: 'deal', probability: 0.999691 },
      { text: 'with', probability: 0.999937 },
      { text: 'conflict', probability: 0.999805 },
      { text: 'openly', probability: 0.999586 },
      { text: 'and', probability: 0.975772 },
      { text: 'try', probability: 0.998862 },
      { text: 'to', probability: 0.997065 },
      { text: 'avoid', probability: 0.995712 },
      { text: 'misunderstandings', probability: 0.996049 },
    ])
  })

  it('still returns the transcript when measuring the recording fails', async () => {
    const tools = fakeRun({
      ffmpeg: (args) => {
        if (args.includes('-af')) throw new Error('silencedetect crashed')
        return ok()
      },
      'whisper-cli': writesFixture,
    })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    const transcript = await transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })

    expect(transcript.text).toBe('We deal with conflict openly and try to avoid misunderstandings.')
    expect(transcript.timing).toBeUndefined()
  })

  it('removes its temporary files after a successful run', async () => {
    const tools = fakeRun({ ffmpeg: () => ok(), 'whisper-cli': writesFixture })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    await transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('removes its temporary files when whisper.cpp fails', async () => {
    const tools = fakeRun({ ffmpeg: () => ok(), 'whisper-cli': () => failed('whisper_init_from_file_with_params_no_state: failed\nmore') })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    await expect(transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })).rejects.toMatchObject({
      name: 'ProviderError',
      provider: 'whisper-cpp:ggml-large-v3-turbo.bin',
      kind: 'failed',
      message: 'whisper_init_from_file_with_params_no_state: failed',
    })
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('stops before whisper.cpp when ffmpeg fails, and removes its temporary files', async () => {
    const tools = fakeRun({ ffmpeg: () => failed('answer.webm: Invalid data found'), 'whisper-cli': writesFixture })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    await expect(transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })).rejects.toMatchObject({
      kind: 'failed',
      message: 'answer.webm: Invalid data found',
    })
    expect(tools.calls.map((call) => call.command)).toEqual(['ffmpeg'])
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('reports a missing model file before running anything, naming the path', async () => {
    const missing = join(dir, 'no-such-model.bin')
    const tools = fakeRun({ ffmpeg: () => ok(), 'whisper-cli': writesFixture })
    const transcriber = createTranscriber({ ...whisper, model: missing }, { runTool: tools.runTool, tmpDir })

    expect(transcriber.id).toBe('whisper-cpp:no-such-model.bin')
    await expect(transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })).rejects.toMatchObject({
      kind: 'missing',
      provider: 'whisper-cpp:no-such-model.bin',
      message: `Whisper model not found: ${missing}`,
    })
    expect(tools.calls).toEqual([])
  })

  it('reports JSON of the wrong shape as a bad reply', async () => {
    const tools = fakeRun({
      ffmpeg: () => ok(),
      'whisper-cli': (args) => {
        writeFileSync(`${outputBase(args)}.json`, JSON.stringify({ transcription: 'not a list' }))
        return ok()
      },
    })
    const transcriber = createTranscriber({ ...whisper, model }, { runTool: tools.runTool, tmpDir })

    await expect(transcriber.transcribe('/audio/answer.webm', { language: 'en', timeoutMs: 180_000 })).rejects.toMatchObject({
      kind: 'bad-reply',
      provider: 'whisper-cpp:ggml-large-v3-turbo.bin',
    })
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('runs a command transcriber with {file} replaced by the audio path and returns its plain text', async () => {
    const tools = fakeRun({ '/opt/speech': () => ok('  Hello, this is a test.\n') })
    const transcriber = createTranscriber(
      { kind: 'command', command: '/opt/speech', args: ['--input={file}', '--format', 'text'] },
      { runTool: tools.runTool, tmpDir },
    )

    expect(transcriber.id).toBe('command:/opt/speech')
    expect(await transcriber.transcribe('/audio/a.ogg', { language: 'en', timeoutMs: 5000 })).toEqual({
      text: 'Hello, this is a test.',
      words: [],
    })
    expect(tools.calls[0].command).toBe('/opt/speech')
    expect(tools.calls[0].args).toEqual(['--input=/audio/a.ogg', '--format', 'text'])
    expect(tools.calls[0].timeoutMs).toBe(5000)
  })

  it('reports a command transcriber that exits non-zero as failed with the first stderr line', async () => {
    const tools = fakeRun({ '/opt/speech': () => failed('\nCannot read the audio file\nmore\n') })
    const transcriber = createTranscriber({ kind: 'command', command: '/opt/speech', args: ['{file}'] }, { runTool: tools.runTool, tmpDir })

    await expect(transcriber.transcribe('/audio/a.ogg', { language: 'en', timeoutMs: 5000 })).rejects.toMatchObject({
      kind: 'failed',
      provider: 'command:/opt/speech',
      message: 'Cannot read the audio file',
    })
  })

  it('maps a missing or timed out command to the matching kind', async () => {
    const missing = createTranscriber({ kind: 'command', command: '/opt/nope', args: ['{file}'] }, { runTool: fakeRun({}).runTool, tmpDir })
    await expect(missing.transcribe('/audio/a.ogg', { language: 'en', timeoutMs: 5000 })).rejects.toMatchObject({ kind: 'missing' })

    const timedOut = createTranscriber(
      { kind: 'command', command: '/opt/slow', args: ['{file}'] },
      { runTool: fakeRun({ '/opt/slow': () => new ToolError('timeout', '/opt/slow did not finish within 5000 ms') }).runTool, tmpDir },
    )
    await expect(timedOut.transcribe('/audio/a.ogg', { language: 'en', timeoutMs: 5000 })).rejects.toMatchObject({ kind: 'timeout' })
  })
})
