// @vitest-environment node
import { fakeTools } from './fakes'
import type { FakeYtDlp } from './fakes'
import { ToolError } from './tools'
import { DictationFailure, fetchSubtitles } from './youtube'
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const ID = 'dQw4w9WgXcQ'
const fixture = (name: string) => readFileSync(join(__dirname, '../../src/utils/dictation/fixtures', name), 'utf8')
const track = [{ ext: 'vtt' }]
const info = (extra: Record<string, unknown> = {}) => ({ title: 'A talk', channel: 'TED', duration: 612.5, language: 'en', ...extra })

const setup = (ytDlp: FakeYtDlp) => {
  const tools = fakeTools({ ytDlp })
  const tmpDir = mkdtempSync(join(tmpdir(), 'qwerty-yt-'))
  const waits: number[] = []
  const sleep = async (ms: number) => {
    waits.push(ms)
  }
  return { tools, deps: { runTool: tools.runTool, ytDlp: '/opt/bin/yt-dlp', tmpDir, sleep }, tmpDir, waits }
}
const argAfter = (args: string[], flag: string) => args[args.indexOf(flag) + 1]

describe('fetchSubtitles', () => {
  it('lists the video first, then downloads the English track and the Vietnamese track one at a time', async () => {
    const { tools, deps, tmpDir } = setup({
      info: info({ subtitles: { vi: track }, automatic_captions: { en: track, vi: track, fr: track, 'zh-CN': track } }),
      files: { 'en.vtt': fixture('auto.vtt'), 'vi.vtt': fixture('manual.vtt'), 'fr.vtt': 'x' },
    })
    const result = await fetchSubtitles(ID, deps)
    expect(result).toMatchObject({ title: 'A talk', channel: 'TED', durationSec: 612.5, kind: 'auto' })
    expect(result.en).toEqual({ text: fixture('auto.vtt'), format: 'vtt' })
    expect(result.vi).toEqual({ text: fixture('manual.vtt'), format: 'vtt' })
    expect(tools.calls).toHaveLength(3)
    expect(tools.calls[0].args).toEqual(
      expect.arrayContaining(['--dump-single-json', '--skip-download', '--', `https://www.youtube.com/watch?v=${ID}`]),
    )
    const download = tools.calls[1].args
    expect(argAfter(download, '--sub-langs')).toBe('en')
    expect(argAfter(tools.calls[2].args, '--sub-langs')).toBe('vi')
    expect(tools.calls[2].args).toContain('--write-subs')
    expect(argAfter(download, '--sub-format')).toBe('json3/vtt')
    expect(download).toEqual(expect.arrayContaining(['--skip-download', '--write-auto-subs']))
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('prefers subtitles written by people, and the original auto track over a translated one', async () => {
    const manual = setup({
      info: info({ subtitles: { 'en-US': [{ ext: 'json3' }] }, automatic_captions: { en: track } }),
      files: { 'en-US.json3': '{"events":[]}' },
    })
    const result = await fetchSubtitles(ID, manual.deps)
    expect(result.kind).toBe('manual')
    expect(result.en.format).toBe('json3')
    expect(result.vi).toBeUndefined()
    expect(argAfter(manual.tools.calls[1].args, '--sub-langs')).toBe('en-US')
    expect(manual.tools.calls[1].args).toContain('--write-subs')

    const orig = setup({
      info: info({ automatic_captions: { en: track, 'en-orig': track } }),
      files: { 'en-orig.vtt': fixture('auto.vtt') },
    })
    await fetchSubtitles(ID, orig.deps)
    expect(argAfter(orig.tools.calls[1].args, '--sub-langs')).toBe('en-orig')
  })

  it('refuses a video that is not in English: its auto English track would be a translation', async () => {
    const { tools, deps } = setup({ info: info({ language: 'vi', automatic_captions: { en: track, vi: track } }) })
    await expect(fetchSubtitles(ID, deps)).rejects.toMatchObject({
      code: 'NO_SUBTITLES',
      message: expect.stringContaining('not in English'),
    })
    expect(tools.calls).toHaveLength(1)
  })

  it('fails with NO_SUBTITLES, after listing only, when there is no English track', async () => {
    const { tools, deps } = setup({ info: info({ automatic_captions: { fr: track } }) })
    await expect(fetchSubtitles(ID, deps)).rejects.toMatchObject({ code: 'NO_SUBTITLES' })
    expect(tools.calls).toHaveLength(1)
  })

  it('downloads only the audio of an English video without subtitles and makes them with transcribe', async () => {
    const { tools, deps, tmpDir } = setup({ info: info({ duration: 112, subtitles: {}, automatic_captions: {} }) })
    const seen: { file: string; exists: boolean; durationSec: number }[] = []
    const result = await fetchSubtitles(ID, {
      ...deps,
      transcribe: async (file, durationSec) => {
        seen.push({ file, exists: existsSync(file), durationSec })
        return { text: '{"events":[]}', format: 'json3' }
      },
    })
    expect(result).toMatchObject({ title: 'A talk', durationSec: 112, kind: 'whisper', en: { text: '{"events":[]}', format: 'json3' } })
    expect(result.vi).toBeUndefined()
    expect(tools.calls).toHaveLength(2)
    const download = tools.calls[1].args
    expect(argAfter(download, '--format')).toBe('bestaudio[ext=m4a]/bestaudio/best')
    expect(download).not.toContain('--skip-download')
    expect(tools.calls[1].timeoutMs).toBeGreaterThan(150_000)
    expect(seen).toHaveLength(1)
    expect(seen[0]).toMatchObject({ exists: true, durationSec: 112 })
    expect(seen[0].file.endsWith(`${ID}.audio.m4a`)).toBe(true)
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('still refuses a video in another language, even with a transcriber', async () => {
    const { tools, deps } = setup({ info: info({ language: 'fr', automatic_captions: {} }) })
    const transcribe = async () => ({ text: '', format: 'json3' as const })
    await expect(fetchSubtitles(ID, { ...deps, transcribe })).rejects.toMatchObject({
      code: 'NO_SUBTITLES',
      message: 'This video is not in English',
    })
    expect(tools.calls).toHaveLength(1)
  })

  it('says YouTube sent no audio when the download leaves no file, and removes its folder', async () => {
    const { deps, tmpDir } = setup({ info: info({ automatic_captions: {} }), audio: false })
    const transcribe = async () => ({ text: '', format: 'json3' as const })
    await expect(fetchSubtitles(ID, { ...deps, transcribe })).rejects.toMatchObject({ code: 'FETCH_FAILED' })
    expect(readdirSync(tmpDir)).toEqual([])
  })

  it('names the missing tool, a time-out, an unavailable video and a refused download', async () => {
    await expect(fetchSubtitles(ID, setup({ fail: new ToolError('missing', 'x') }).deps)).rejects.toMatchObject({ code: 'NO_YTDLP' })
    await expect(fetchSubtitles(ID, setup({ fail: new ToolError('timeout', 'x') }).deps)).rejects.toMatchObject({ code: 'TIMEOUT' })
    const gone = fetchSubtitles(ID, setup({ code: 1, stderr: 'ERROR: [youtube] dQw4w9WgXcQ: Video unavailable\n' }).deps)
    await expect(gone).rejects.toMatchObject({ code: 'FETCH_FAILED', message: expect.stringContaining('Video unavailable') })
  })

  it('does not download a Vietnamese track YouTube translated by machine', async () => {
    const { tools, deps } = setup({
      info: info({ automatic_captions: { en: track, vi: track } }),
      files: { 'en.vtt': fixture('auto.vtt'), 'vi.vtt': fixture('manual.vtt') },
    })
    const result = await fetchSubtitles(ID, deps)
    expect(result.vi).toBeUndefined()
    expect(tools.calls).toHaveLength(2)
  })

  it('keeps the English subtitles when YouTube refuses the Vietnamese track', async () => {
    const { deps } = setup({
      info: info({ subtitles: { vi: track }, automatic_captions: { en: track, vi: track } }),
      files: { 'en.vtt': fixture('auto.vtt'), 'vi.vtt': fixture('manual.vtt') },
      rateLimited: { vi: Infinity },
    })
    const result = await fetchSubtitles(ID, deps)
    expect(result.en.format).toBe('vtt')
    expect(result.vi).toBeUndefined()
  })

  it('tries the English track again, waiting longer each time, when YouTube answers 429', async () => {
    const { tools, deps, waits } = setup({
      info: info({ automatic_captions: { en: track } }),
      files: { 'en.vtt': fixture('auto.vtt') },
      rateLimited: { en: 2 },
    })
    const result = await fetchSubtitles(ID, deps)
    expect(result.en.format).toBe('vtt')
    expect(tools.calls.filter((c) => argAfter(c.args, '--sub-langs') === 'en')).toHaveLength(3)
    expect(waits).toEqual([5000, 15000])
  })

  it('tries the listing again too when YouTube answers 429', async () => {
    const { deps, waits } = setup({
      info: info({ automatic_captions: { en: track } }),
      files: { 'en.vtt': fixture('auto.vtt') },
      listRateLimited: 1,
    })
    await expect(fetchSubtitles(ID, deps)).resolves.toMatchObject({ kind: 'auto' })
    expect(waits).toEqual([5000])
  })

  it('says YouTube is limiting requests when it keeps answering 429', async () => {
    const { tools, deps } = setup({
      info: info({ automatic_captions: { en: track } }),
      files: { 'en.vtt': fixture('auto.vtt') },
      rateLimited: { en: Infinity },
    })
    await expect(fetchSubtitles(ID, deps)).rejects.toMatchObject({ code: 'RATE_LIMITED', message: expect.stringContaining('few minutes') })
    expect(tools.calls.filter((c) => argAfter(c.args, '--sub-langs') === 'en')).toHaveLength(3)
  })

  it('does not wait and try again for an error that is not a rate limit', async () => {
    const { tools, deps, waits } = setup({
      info: info({ automatic_captions: { en: track } }),
      downloadCode: 1,
      stderr: 'ERROR: Some other failure\n',
    })
    await expect(fetchSubtitles(ID, deps)).rejects.toMatchObject({ code: 'FETCH_FAILED', message: 'Some other failure' })
    expect(waits).toEqual([])
    expect(tools.calls).toHaveLength(2)
  })

  it('never runs anything for a value that is not a video id', async () => {
    const { tools, deps } = setup({ info: info() })
    const error = await fetchSubtitles('abc; rm -rf ~', deps).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(DictationFailure)
    expect((error as DictationFailure).code).toBe('BAD_VIDEO')
    expect(tools.calls).toEqual([])
  })
})
