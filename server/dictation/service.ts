import type { Db } from '../adapter'
import type { AgentProvider, Transcriber } from '../providers/types'
import { ProviderError } from '../providers/types'
import { getVideo, replaceSentences, saveVideo } from '../repo/videos'
import type { RunTool } from './tools'
import { translateBatches } from './translate'
import { segmentsToJson3 } from './whisperSubtitles'
import { DictationFailure, fetchSubtitles } from './youtube'
import type { SubtitleFile } from './youtube'
import { parseCues, parseSubtitles } from '@/utils/dictation/captions'
import type { Cue } from '@/utils/dictation/captions'
import { buildSentences } from '@/utils/dictation/sentences'
import type { DictationSentence, DictationStatus } from '@/utils/dictation/types'
import { isVideoId } from '@/utils/dictation/videoId'
import { tmpdir } from 'node:os'

export type DictationService = {
  /** Starts preparing a video unless it is cached (or already being prepared), and returns where it stands. */
  prepare(id: string, opts?: { refetch?: boolean }): DictationStatus
  status(id: string): DictationStatus
  /** True while a video is being prepared from YouTube: its sentences must not be edited until that job saves them. */
  preparing(id: string): boolean
  /** Translates the sentences that have no Vietnamese yet in the background, and returns where it stands. */
  retranslate(id: string): DictationStatus
  /** Resolves once no preparation is running (for tests). */
  idle(): Promise<void>
}

type Step = NonNullable<DictationStatus['step']>

/** Whisper needs well under real time on Apple silicon; this leaves room for a slower Mac and the WAV conversion. */
const TRANSCRIBE_BASE_MS = 120_000
const TRANSCRIBE_MS_PER_SECOND = 1500

const TRANSLATION_NOTE = 'Some sentences have no Vietnamese: the translation with the AI agent failed or is not available.'

/** How far apart a Vietnamese line and an English line may start and still count as shown together. */
const ALIGN_TOLERANCE_MS = 500
/** The time shifts tried against the Vietnamese track, to see whether one fits the English lines better than none. */
const MAX_SHIFT_MS = 60_000
const SHIFT_STEP_MS = 100

/** The share of the Vietnamese lines that start near an English line once moved by `shiftMs`. */
function startsMatched(enStarts: number[], viStarts: number[], shiftMs: number): number {
  let matched = 0
  for (const start of viStarts) {
    const at = start + shiftMs
    let lo = 0
    let hi = enStarts.length
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (enStarts[mid] < at) lo = mid + 1
      else hi = mid
    }
    const near = [lo - 1, lo].some((i) => i >= 0 && i < enStarts.length && Math.abs(enStarts[i] - at) <= ALIGN_TOLERANCE_MS)
    if (near) matched++
  }
  return matched / viStarts.length
}

/**
 * True when the Vietnamese track is timed like the English one. Some videos' tracks are not: the English track was retimed (an
 * intro cut or added) and the Vietnamese one was not, so time overlap hands each sentence the lines of another. A translation
 * written for the English lines starts its lines with them, so most of its lines must start near an English line as they are, and
 * no shift of the whole track may fit clearly better. The second test catches a shifted track even when the English lines are so
 * dense that many lines start near one by chance.
 */
function timedLikeEnglish(en: Cue[], vi: Cue[]): boolean {
  if (vi.length === 0 || en.length === 0) return false
  const enStarts = en.map((cue) => cue.startMs).sort((a, b) => a - b)
  const viStarts = vi.map((cue) => cue.startMs)
  const asIs = startsMatched(enStarts, viStarts, 0)
  let best = asIs
  for (let shift = -MAX_SHIFT_MS; shift <= MAX_SHIFT_MS; shift += SHIFT_STEP_MS)
    best = Math.max(best, startsMatched(enStarts, viStarts, shift))
  return asIs >= 0.5 && asIs >= 0.8 * best
}

/** How much of a Vietnamese line may fall outside its sentence (sentence times are estimates) before it counts as spanning two. */
const SPILL_MS = 300
const SPILL_SHARE = 0.2

/**
 * Gives each line of YouTube's Vietnamese track, whole, to the sentence it is spoken in, unless the track is timed differently from
 * the English one (then every sentence is left to the AI agent). A line is spoken from its start until the next line starts, not for
 * as long as it stays on screen (rolling captions keep a line up while the next one is spoken). A line that spans two sentences
 * cannot be split between them, so every sentence it spans is left to the AI agent, rather than one getting a neighbour's words and
 * the other missing its own.
 */
function attachYoutubeVietnamese(sentences: DictationSentence[], en: SubtitleFile, vi: SubtitleFile): void {
  let cues
  try {
    cues = parseCues(vi.text, vi.format)
    if (!timedLikeEnglish(parseCues(en.text, en.format), cues)) return
  } catch {
    return
  }
  const starts = cues.map((cue) => cue.startMs).sort((a, b) => a - b)
  const parts: string[][] = sentences.map(() => [])
  const spanned = new Set<number>()
  for (const cue of cues) {
    const next = starts.find((start) => start > cue.startMs)
    const endMs = next === undefined ? cue.endMs : Math.min(cue.endMs, next)
    const overlaps = sentences
      .map((sentence, i) => ({ i, ms: Math.min(endMs, sentence.end * 1000) - Math.max(cue.startMs, sentence.start * 1000) }))
      .filter((o) => o.ms > 0)
    if (overlaps.length === 0) continue
    const best = overlaps.reduce((a, b) => (b.ms > a.ms ? b : a))
    const spill = endMs - cue.startMs - best.ms
    if (spill <= Math.max(SPILL_MS, SPILL_SHARE * (endMs - cue.startMs))) parts[best.i].push(cue.text)
    else for (const o of overlaps) if (o.ms > SPILL_MS) spanned.add(o.i)
  }
  sentences.forEach((sentence, i) => {
    if (parts[i].length === 0 || spanned.has(i)) return
    sentence.vi = parts[i].join(' ')
    sentence.viSource = 'youtube'
  })
}

/**
 * Prepares videos for dictation in the background: subtitles with yt-dlp, sentences, Vietnamese from YouTube or the AI agent,
 * then the cache. One job per video at a time; a failed job is remembered until the next `prepare`. Each step is announced on
 * `dictation:<id>`, and a finished video also on `dictation`.
 */
export function createDictationService(d: {
  db: Db
  runTool: RunTool
  tools: { ytDlp: string }
  /** The agent that translates; read when a job needs it, so a change on the settings page applies to the next job. */
  agent: () => AgentProvider
  /**
   * The speech-to-text engine that makes subtitles for a video YouTube has none for; read when a job needs it. Only whisper.cpp
   * gives the word timings this needs.
   */
  transcriber?: () => Transcriber
  publish(topics: string[]): void
  now(): number
  tmpDir?: string
}): DictationService {
  const running = new Map<string, Step>()
  /** Videos whose Vietnamese is being translated again; their sentences stay editable meanwhile. */
  const translating = new Set<string>()
  const failed = new Map<string, NonNullable<DictationStatus['error']>>()
  const jobs = new Set<Promise<void>>()

  const status = (id: string): DictationStatus => {
    const step = running.get(id)
    if (step) return { state: 'running', step }
    if (translating.has(id)) return { state: 'running', step: 'translating' }
    const error = failed.get(id)
    if (error) return { state: 'error', error }
    return getVideo(d.db, id) ? { state: 'ready' } : { state: 'idle' }
  }

  const setStep = (id: string, step: Step) => {
    running.set(id, step)
    d.publish([`dictation:${id}`])
  }

  /** Makes English subtitles from a video's audio with the transcriber, worded as a dictation failure when it cannot. */
  async function transcribeVideo(id: string, audioFile: string, durationSec: number): Promise<SubtitleFile> {
    if (!d.transcriber) throw new DictationFailure('NO_SUBTITLES', 'This video has no English subtitles')
    setStep(id, 'transcribing')
    let segments
    try {
      const transcriber = d.transcriber()
      const timeoutMs = TRANSCRIBE_BASE_MS + Math.round(durationSec * TRANSCRIBE_MS_PER_SECOND)
      segments = (await transcriber.transcribe(audioFile, { language: 'en', timeoutMs })).segments
    } catch (error) {
      const reason = error instanceof ProviderError || error instanceof Error ? error.message : String(error)
      throw new DictationFailure('TRANSCRIBE_FAILED', `This video has no English subtitles, and Whisper could not make them: ${reason}`)
    }
    if (segments === undefined) {
      throw new DictationFailure(
        'TRANSCRIBE_FAILED',
        'This video has no English subtitles. To make them from the audio, choose whisper.cpp on the AI & speech page.',
      )
    }
    if (segments.length === 0) throw new DictationFailure('NO_SUBTITLES', 'Whisper heard no English speech in this video')
    setStep(id, 'sentences')
    return segmentsToJson3(segments)
  }

  async function job(id: string): Promise<void> {
    try {
      const subtitles = await fetchSubtitles(id, {
        runTool: d.runTool,
        ytDlp: d.tools.ytDlp,
        tmpDir: d.tmpDir ?? tmpdir(),
        ...(d.transcriber ? { transcribe: (file: string, durationSec: number) => transcribeVideo(id, file, durationSec) } : {}),
      })
      setStep(id, 'sentences')
      const words = parseSubtitles(subtitles.en.text, subtitles.en.format)
      const totalMs = subtitles.durationSec > 0 ? subtitles.durationSec * 1000 : (words[words.length - 1]?.startMs ?? 0) + 2000
      const sentences: DictationSentence[] = buildSentences(words, totalMs)
      if (sentences.length === 0) throw new DictationFailure('NO_SUBTITLES', 'The subtitles of this video have no sentences to type')
      if (subtitles.vi) attachYoutubeVietnamese(sentences, subtitles.en, subtitles.vi)

      let note: string | undefined
      const missing = sentences.filter((s) => s.vi === undefined)
      if (missing.length > 0) {
        setStep(id, 'translating')
        const translated = await translateBatches(
          missing.map((s) => s.en),
          { agent: d.agent() },
        )
        missing.forEach((sentence, i) => {
          const vi = translated[i]
          if (vi === undefined) return
          sentence.vi = vi
          sentence.viSource = 'ai'
        })
        if (translated.some((vi) => vi === undefined)) note = TRANSLATION_NOTE
      }

      saveVideo(d.db, {
        id,
        title: subtitles.title,
        channel: subtitles.channel,
        durationSec: subtitles.durationSec,
        subtitleKind: subtitles.kind,
        sentences,
        preparedAt: d.now(),
        ...(note ? { note } : {}),
      })
      running.delete(id)
      d.publish(['dictation', `dictation:${id}`])
    } catch (error) {
      running.delete(id)
      failed.set(
        id,
        error instanceof DictationFailure
          ? { code: error.code, message: error.message }
          : { code: 'FETCH_FAILED', message: error instanceof Error ? error.message : 'Preparing the video failed' },
      )
      d.publish([`dictation:${id}`])
    }
  }

  /**
   * Translates the sentences without Vietnamese, then gives each translation to the sentences that still have that English and
   * no Vietnamese, so edits made meanwhile are kept. It goes on while edits leave English it has not tried yet.
   */
  async function retranslateJob(id: string): Promise<void> {
    const tried = new Set<string>()
    for (;;) {
      const video = getVideo(d.db, id)
      if (!video) break
      const english = Array.from(new Set(video.sentences.filter((s) => s.vi === undefined && !tried.has(s.en)).map((s) => s.en)))
      if (english.length === 0) break
      english.forEach((en) => tried.add(en))
      let translated: (string | undefined)[]
      try {
        translated = await translateBatches(english, { agent: d.agent() })
      } catch {
        translated = english.map(() => undefined)
      }
      const viOf = new Map(english.map((en, i) => [en, translated[i]]))
      const latest = getVideo(d.db, id)
      if (!latest) break
      const sentences = latest.sentences.map((sentence) => {
        const vi = sentence.vi === undefined ? viOf.get(sentence.en) : undefined
        return vi === undefined ? sentence : { ...sentence, vi, viSource: 'ai' as const }
      })
      replaceSentences(d.db, id, sentences, sentences.some((s) => s.vi === undefined) ? TRANSLATION_NOTE : null)
      d.publish(['dictation', `dictation:${id}`])
    }
    translating.delete(id)
    d.publish([`dictation:${id}`])
  }

  return {
    prepare(id, opts) {
      if (!isVideoId(id)) return { state: 'error', error: { code: 'BAD_VIDEO', message: 'That is not a YouTube video id' } }
      if (running.has(id)) return status(id)
      if (getVideo(d.db, id) && !opts?.refetch) return status(id)
      failed.delete(id)
      setStep(id, 'subtitles')
      const promise = job(id).finally(() => jobs.delete(promise))
      jobs.add(promise)
      return status(id)
    },
    status,
    preparing: (id) => running.has(id),
    retranslate(id) {
      if (running.has(id)) return status(id)
      if (!getVideo(d.db, id)) return { state: 'idle' }
      if (translating.has(id)) return status(id)
      translating.add(id)
      d.publish([`dictation:${id}`])
      const promise = retranslateJob(id).finally(() => jobs.delete(promise))
      jobs.add(promise)
      return status(id)
    },
    async idle() {
      while (jobs.size > 0) await Promise.all(Array.from(jobs))
    },
  }
}
