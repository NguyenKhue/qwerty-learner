// @vitest-environment node
import { openDb } from '../adapter'
import { ProviderError } from '../providers/types'
import type { TimedSegment, Transcriber } from '../providers/types'
import { getVideo, saveProgress, saveVideo } from '../repo/videos'
import { ensureSchema } from '../schema'
import { fakeAgent, fakeTools } from './fakes'
import type { FakeYtDlp } from './fakes'
import { createDictationService } from './service'
import { ToolError } from './tools'
import auto from '@/utils/dictation/fixtures/auto.json3.json'
import { describe, expect, it } from 'vitest'

const ID = 'dQw4w9WgXcQ'
/** YouTube's own English captions and a Vietnamese track written by people. */
const info = { title: 'Memory', channel: 'TED', duration: 20, language: 'en', automatic_captions: { en: [{}] }, subtitles: { vi: [{}] } }
/** A Vietnamese track whose only line falls inside the second sentence of the auto fixture (8 s to 10.5 s). */
const vi = { events: [{ tStartMs: 8100, dDurationMs: 1500, segs: [{ utf8: 'và tại sao chúng ta quên' }] }] }

function setup(ytDlp: FakeYtDlp, reply?: (sentences: string[]) => string | Error, transcriber?: Transcriber) {
  const db = openDb(':memory:')
  ensureSchema(db)
  const tools = fakeTools({ ytDlp })
  const agent = fakeAgent(reply)
  const published: string[][] = []
  const service = createDictationService({
    db,
    runTool: tools.runTool,
    tools: { ytDlp: 'yt-dlp' },
    agent: () => agent.agent,
    ...(transcriber ? { transcriber: () => transcriber } : {}),
    publish: (topics) => published.push(topics),
    now: () => 42,
  })
  return { db, tools, agent, service, published }
}

/** One preparation lists the video once (then downloads its tracks). */
const ytCalls = (calls: { command: string; args: string[] }[]) =>
  calls.filter((c) => c.command === 'yt-dlp' && c.args.indexOf('--dump-single-json') !== -1).length

describe('the dictation service', () => {
  const noSubs = { ...info, automatic_captions: {} }
  const spoken: TimedSegment[] = [
    {
      startMs: 500,
      endMs: 5000,
      words: [
        { text: 'New', startMs: 500 },
        { text: 'laws', startMs: 800 },
        { text: 'start.', startMs: 1200 },
        { text: 'Workers', startMs: 3000 },
        { text: 'can', startMs: 3400 },
        { text: 'disconnect.', startMs: 3800 },
      ],
    },
  ]
  const whisper = (segments: TimedSegment[] | undefined | Error) => {
    const calls: { file: string; timeoutMs: number }[] = []
    const transcriber: Transcriber = {
      id: 'whisper-cpp:test',
      transcribe: async (file, opts) => {
        calls.push({ file, timeoutMs: opts.timeoutMs })
        if (segments instanceof Error) throw segments
        return { text: '', words: [], ...(segments ? { segments } : {}) }
      },
    }
    return { transcriber, calls }
  }

  it('makes the subtitles with Whisper when the video has none, showing the transcribing step', async () => {
    const w = whisper(spoken)
    const { db, service, published } = setup({ info: noSubs }, undefined, w.transcriber)
    const steps: (string | undefined)[] = []
    published.push = (topics) => {
      steps.push(service.status(ID).step)
      return Array.prototype.push.call(published, topics)
    }
    service.prepare(ID)
    await service.idle()
    expect(service.status(ID)).toEqual({ state: 'ready' })
    expect(steps).toContain('transcribing')
    expect(w.calls).toHaveLength(1)
    expect(w.calls[0].timeoutMs).toBe(120_000 + 20 * 1500)
    const video = getVideo(db, ID)
    expect(video?.subtitleKind).toBe('whisper')
    expect(video?.sentences.map((s) => [s.en, s.viSource])).toEqual([
      ['New laws start.', 'ai'],
      ['Workers can disconnect.', 'ai'],
    ])
  })

  it('asks for whisper.cpp when the transcriber gives no timings, and names the reason when Whisper fails', async () => {
    const plain = setup({ info: noSubs }, undefined, whisper(undefined).transcriber)
    plain.service.prepare(ID)
    await plain.service.idle()
    expect(plain.service.status(ID).error).toMatchObject({ code: 'TRANSCRIBE_FAILED' })
    expect(plain.service.status(ID).error?.message).toContain('whisper.cpp on the AI & speech page')

    const broken = setup(
      { info: noSubs },
      undefined,
      whisper(new ProviderError('whisper-cpp:test', 'missing', 'Whisper model not found: /m.bin')).transcriber,
    )
    broken.service.prepare(ID)
    await broken.service.idle()
    expect(broken.service.status(ID).error?.message).toContain('Whisper model not found: /m.bin')
  })

  it('fails with NO_SUBTITLES when Whisper hears no speech, and without a transcriber', async () => {
    const silent = setup({ info: noSubs }, undefined, whisper([]).transcriber)
    silent.service.prepare(ID)
    await silent.service.idle()
    expect(silent.service.status(ID).error?.code).toBe('NO_SUBTITLES')

    const none = setup({ info: noSubs })
    none.service.prepare(ID)
    await none.service.idle()
    expect(none.service.status(ID).error).toMatchObject({ code: 'NO_SUBTITLES', message: 'This video has no English subtitles' })
  })

  it('prepares a video: sentences, Vietnamese from YouTube where it has it and from the agent for the rest', async () => {
    const { db, service, published } = setup({ info, files: { 'en.json3': JSON.stringify(auto), 'vi.json3': JSON.stringify(vi) } })
    expect(service.status(ID)).toEqual({ state: 'idle' })
    expect(service.prepare(ID).state).toBe('running')
    await service.idle()
    expect(service.status(ID)).toEqual({ state: 'ready' })
    const video = getVideo(db, ID)
    expect(video).toMatchObject({ title: 'Memory', channel: 'TED', durationSec: 20, subtitleKind: 'auto', preparedAt: 42 })
    expect(video?.sentences.map((s) => [s.en, s.viSource])).toEqual([
      ["so today we're going to talk about how memory works", 'ai'],
      ['and why we forget things', 'youtube'],
    ])
    expect(video?.sentences[1].vi).toBe('và tại sao chúng ta quên')
    expect(published).toContainEqual([`dictation:${ID}`])
    expect(published[published.length - 1]).toEqual(['dictation', `dictation:${ID}`])
  })

  it('shares one job between two calls and does not fetch a cached video again', async () => {
    const { tools, service } = setup({ info, files: { 'en.json3': JSON.stringify(auto) } })
    service.prepare(ID)
    service.prepare(ID)
    await service.idle()
    expect(ytCalls(tools.calls)).toBe(1)
    expect(service.prepare(ID)).toEqual({ state: 'ready' })
    await service.idle()
    expect(ytCalls(tools.calls)).toBe(1)
  })

  it('prepares a cached video again when asked to refetch and keeps its progress', async () => {
    const { db, tools, service } = setup({ info, files: { 'en.json3': JSON.stringify(auto) } })
    service.prepare(ID)
    await service.idle()
    saveProgress(db, ID, { position: 1, correct: 4, wrong: 1, finished: false }, 500)
    expect(service.prepare(ID, { refetch: true })).toEqual({ state: 'running', step: 'subtitles' })
    await service.idle()
    expect(ytCalls(tools.calls)).toBe(2)
    expect(getVideo(db, ID)?.progress).toMatchObject({ position: 1, correct: 4, wrong: 1, finished: false })
  })

  it('retranslates only the sentences without Vietnamese and saves them', async () => {
    const asked: string[][] = []
    const { db, service } = setup({ info, files: {} }, (sentences) => {
      asked.push(sentences)
      return JSON.stringify(sentences.map((sentence) => `VI: ${sentence}`))
    })
    saveVideo(db, {
      id: ID,
      title: 'Memory',
      channel: 'TED',
      durationSec: 8,
      subtitleKind: 'auto',
      preparedAt: 1,
      sentences: [
        { start: 0, end: 4, en: 'we walk to the river at night', vi: 'chúng ta đi dọc bờ sông', viSource: 'manual' },
        { start: 4, end: 8, en: 'the water is cold and clear' },
      ],
    })
    expect(service.retranslate(ID)).toEqual({ state: 'running', step: 'translating' })
    await service.idle()
    expect(asked).toEqual([['the water is cold and clear']])
    const sentences = getVideo(db, ID)?.sentences ?? []
    expect(sentences[0]).toMatchObject({ vi: 'chúng ta đi dọc bờ sông', viSource: 'manual' })
    expect(sentences[1]).toEqual({
      start: 4,
      end: 8,
      en: 'the water is cold and clear',
      vi: 'VI: the water is cold and clear',
      viSource: 'ai',
    })
  })

  it('keeps an edit made while the Vietnamese is being translated again', async () => {
    const base = {
      id: ID,
      title: 'Memory',
      channel: 'TED',
      durationSec: 8,
      subtitleKind: 'auto' as const,
      preparedAt: 1,
    }
    let edited = false
    const { db, service } = setup({ info, files: {} }, (sentences) => {
      // The learner fixes the second sentence while the CLI translates the first batch
      if (!edited) {
        edited = true
        saveVideo(db, {
          ...base,
          sentences: [
            { start: 0, end: 4, en: 'we walk to the river at night' },
            { start: 4, end: 8, en: 'the water is warm and clear' },
          ],
        })
      }
      return JSON.stringify(sentences.map((sentence) => `VI: ${sentence}`))
    })
    saveVideo(db, {
      ...base,
      sentences: [
        { start: 0, end: 4, en: 'we walk to the river at night' },
        { start: 4, end: 8, en: 'the water is cold and clear' },
      ],
    })
    service.retranslate(ID)
    await service.idle()
    const sentences = getVideo(db, ID)?.sentences ?? []
    expect(sentences[0]).toMatchObject({ vi: 'VI: we walk to the river at night', viSource: 'ai' })
    expect(sentences[1].en).toBe('the water is warm and clear')
    expect(sentences[1].vi).toBe('VI: the water is warm and clear')
  })

  it('does nothing when asked to retranslate a video that was never prepared', async () => {
    const { tools, service } = setup({ info, files: {} })
    expect(service.retranslate(ID)).toEqual({ state: 'idle' })
    await service.idle()
    expect(tools.calls).toEqual([])
  })

  it('ends in NO_SUBTITLES and stores nothing when the subtitles are only sound tags', async () => {
    const onlyMusic = { events: [{ tStartMs: 0, dDurationMs: 5000, segs: [{ utf8: '[Music]' }] }] }
    const { db, service } = setup({ info, files: { 'en.json3': JSON.stringify(onlyMusic) } })
    service.prepare(ID)
    await service.idle()
    expect(service.status(ID)).toMatchObject({ state: 'error', error: { code: 'NO_SUBTITLES' } })
    expect(getVideo(db, ID)).toBeNull()
  })

  it('starts again after a failure', async () => {
    const { tools, service } = setup({ fail: new ToolError('missing', 'no yt-dlp') })
    service.prepare(ID)
    await service.idle()
    expect(service.status(ID)).toMatchObject({ state: 'error', error: { code: 'NO_YTDLP' } })
    expect(service.prepare(ID).state).toBe('running')
    await service.idle()
    expect(ytCalls(tools.calls)).toBe(2)
  })

  it('keeps a usable video with a note when the translation fails', async () => {
    const { db, service } = setup(
      { info, files: { 'en.json3': JSON.stringify(auto) } },
      () => new ProviderError('claude-cli', 'missing', 'no claude'),
    )
    service.prepare(ID)
    await service.idle()
    const video = getVideo(db, ID)
    expect(video?.sentences).toHaveLength(2)
    expect(video?.sentences.every((s) => s.vi === undefined)).toBe(true)
    expect(video?.note).toMatch(/Vietnamese/)
  })

  it('asks for the agent again for each job, so a change on the settings page applies to the next one', async () => {
    const first = fakeAgent()
    const second = fakeAgent(() => JSON.stringify(['VI: from the second agent']))
    let current = first
    const db = openDb(':memory:')
    ensureSchema(db)
    const service = createDictationService({
      db,
      runTool: fakeTools({}).runTool,
      tools: { ytDlp: 'yt-dlp' },
      agent: () => current.agent,
      publish: () => undefined,
      now: () => 1,
    })
    const saved = { id: ID, title: 'Memory', channel: 'TED', durationSec: 8, subtitleKind: 'auto' as const, preparedAt: 1 }
    saveVideo(db, { ...saved, sentences: [{ start: 0, end: 4, en: 'we walk to the river at night' }] })
    service.retranslate(ID)
    await service.idle()
    expect(first.calls).toHaveLength(1)

    current = second
    saveVideo(db, { ...saved, sentences: [{ start: 0, end: 4, en: 'the water is cold and clear' }] })
    service.retranslate(ID)
    await service.idle()
    expect(second.calls).toHaveLength(1)
    expect(getVideo(db, ID)?.sentences[0].vi).toBe('VI: from the second agent')
  })

  it('refuses a value that is not a video id without running anything', async () => {
    const { tools, service } = setup({ info, files: { 'en.json3': JSON.stringify(auto) } })
    expect(service.prepare('../../etc')).toMatchObject({ state: 'error', error: { code: 'BAD_VIDEO' } })
    await service.idle()
    expect(tools.calls).toEqual([])
  })

  it('gives each Vietnamese line, whole, to the sentence it overlaps most', async () => {
    const lines = {
      events: [
        { tStartMs: 1900, dDurationMs: 4000, segs: [{ utf8: 'hôm nay ta nói về trí nhớ' }] },
        { tStartMs: 7800, dDurationMs: 2700, segs: [{ utf8: 'và vì sao ta quên' }] },
      ],
    }
    const { db, service } = setup({ info, files: { 'en.json3': JSON.stringify(auto), 'vi.json3': JSON.stringify(lines) } })
    service.prepare(ID)
    await service.idle()
    expect(getVideo(db, ID)?.sentences.map((s) => s.vi)).toEqual(['hôm nay ta nói về trí nhớ', 'và vì sao ta quên'])
  })

  describe('a Vietnamese track timed differently from the English one', () => {
    type Line = { start: number; en: string; vi: string }
    const lines = (starts: number[]): Line[] =>
      starts.map((start, i) => ({ start, en: `This is sentence number ${i + 1}.`, vi: `Đây là câu số ${i + 1}.` }))
    /** Eight spoken lines, one sentence each, at uneven times (as in a real talk). */
    const english = lines([10000, 12500, 16000, 17800, 21500, 24000, 27300, 29000])
    const track = (cues: { start: number; text: string }[]) => ({
      events: cues.map((c) => ({ tStartMs: c.start, dDurationMs: 1000, segs: [{ utf8: c.text }] })),
    })
    const prepare = async (viCues: { start: number; text: string }[], enLines: Line[] = english) => {
      const en = track(enLines.map((l) => ({ start: l.start, text: l.en })))
      const { db, service } = setup({
        info: { ...info, duration: Math.ceil(enLines[enLines.length - 1].start / 1000) + 5 },
        files: { 'en.json3': JSON.stringify(en), 'vi.json3': JSON.stringify(track(viCues)) },
      })
      service.prepare(ID)
      await service.idle()
      return getVideo(db, ID)?.sentences ?? []
    }

    it('keeps a track whose lines start with the English lines, give or take a moment and a credit line', async () => {
      const sentences = await prepare([
        { start: 0, text: 'Dịch: Ai Đó' },
        ...english.map((l, i) => ({ start: l.start + (i % 2 === 0 ? 200 : -150), text: l.vi })),
      ])
      expect(sentences.map((s) => s.viSource)).toEqual(english.map(() => 'youtube'))
      expect(sentences.map((s) => s.vi)).toEqual(english.map((l) => l.vi))
    })

    it('ignores a track shifted against the English one and translates every sentence with the CLI', async () => {
      // Each Vietnamese line starts 4.1 s before its English line, so time overlap would give sentences the wrong lines
      const sentences = await prepare(english.map((l) => ({ start: l.start - 4100, text: l.vi })))
      expect(sentences.map((s) => [s.vi, s.viSource])).toEqual(english.map((l) => [`VI: ${l.en}`, 'ai']))
    })

    it('ignores a track shifted far against dense English lines, though many of its lines start near one by chance', async () => {
      // 60 lines 1 to 1.6 s apart and a Vietnamese track 22 s early: about 70% of its lines still start near an English line
      const gaps = [1000, 1600, 1200, 1400, 1100, 1500, 1300, 1250, 1550, 1050]
      const starts = [30000]
      while (starts.length < 60) starts.push(starts[starts.length - 1] + gaps[starts.length % gaps.length])
      const dense = lines(starts)
      const sentences = await prepare(
        dense.map((l) => ({ start: l.start - 22000, text: l.vi })),
        dense,
      )
      expect(sentences).toHaveLength(60)
      expect(sentences.every((s) => s.viSource === 'ai' && s.vi === `VI: ${s.en}`)).toBe(true)
    })
  })

  describe('Vietnamese lines cut differently from the sentences', () => {
    const json3 = (lines: { start: number; duration: number; text: string }[]) =>
      JSON.stringify({ events: lines.map((l) => ({ tStartMs: l.start, dDurationMs: l.duration, segs: [{ utf8: l.text }] })) })
    const prepare = async (en: string, vi: string, extra: Record<string, unknown> = {}) => {
      const { db, tools, service } = setup({ info: { ...info, duration: 12, ...extra }, files: { 'en.json3': en, 'vi.json3': vi } })
      service.prepare(ID)
      await service.idle()
      return { sentences: (getVideo(db, ID)?.sentences ?? []).map((s) => [s.vi, s.viSource]), calls: tools.calls }
    }

    it('times a rolling line from its start to the next line, not by how long it stays on screen', async () => {
      const en = json3([
        { start: 1000, duration: 2000, text: 'We walk to the river at night.' },
        { start: 4000, duration: 2500, text: 'The water is cold and clear.' },
      ])
      // The second line is spoken before 4 s but stays on screen with the next one until 6.5 s
      const vi = json3([
        { start: 1000, duration: 1400, text: 'Chúng ta đi dạo' },
        { start: 2400, duration: 4100, text: 'dọc bờ sông lúc đêm.' },
        { start: 4000, duration: 3000, text: 'Nước lạnh và trong.' },
      ])
      const { sentences } = await prepare(en, vi)
      expect(sentences).toEqual([
        ['Chúng ta đi dạo dọc bờ sông lúc đêm.', 'youtube'],
        ['Nước lạnh và trong.', 'youtube'],
      ])
    })

    it('translates with the agent both sentences a line spans, instead of giving the line to one of them', async () => {
      const en = json3([
        { start: 1000, duration: 2000, text: 'We walk to the river.' },
        { start: 4000, duration: 2200, text: 'That is a result. It is always a result.' },
      ])
      const vi = json3([
        { start: 1000, duration: 2500, text: 'Chúng ta đi dạo ra sông.' },
        { start: 4000, duration: 2200, text: 'Đó là kết quả. Nó luôn là kết quả.' },
      ])
      const { sentences } = await prepare(en, vi)
      expect(sentences).toEqual([
        ['Chúng ta đi dạo ra sông.', 'youtube'],
        ['VI: That is a result.', 'ai'],
        ['VI: It is always a result.', 'ai'],
      ])
    })

    it('does not use a Vietnamese track YouTube translated by machine, and does not download it', async () => {
      const en = json3([{ start: 1000, duration: 2000, text: 'We walk to the river at night.' }])
      const vi = json3([{ start: 1000, duration: 2000, text: 'Chúng ta đi dạo dọc bờ sông' }])
      const { sentences, calls } = await prepare(en, vi, { automatic_captions: { en: [{}], vi: [{}] }, subtitles: {} })
      expect(sentences).toEqual([['VI: We walk to the river at night.', 'ai']])
      expect(calls.some((c) => c.args[c.args.indexOf('--sub-langs') + 1] === 'vi')).toBe(false)
    })
  })
})
