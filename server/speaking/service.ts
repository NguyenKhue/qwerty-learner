import type { Db } from '../adapter'
import { ProcedureError } from '../procedures/support'
import type { Providers } from '../providers/resolve'
import { ProviderError } from '../providers/types'
import type { Transcript } from '../providers/types'
import { getAttempt, insertAttempt, listAttempts } from '../repo/speaking'
import { GRADE_SYSTEM, gradePrompt, parseFeedback } from './grade'
import { READ_BACK_SHARE, readBackShare } from './readBack'
import type { Feedback, Fluency, SpeakingAttempt, SpeakingScoreInput } from '@/core/contract/speaking'
import { randomBytes } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, extname, join } from 'node:path'

/** The largest recording `speaking.score` accepts. */
export const MAX_AUDIO_BYTES = 20 * 1024 * 1024

/** The audio types the browser may send, and the file extension each is saved with. */
export const AUDIO_EXTENSIONS: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/mp4': 'm4a',
  'audio/ogg': 'ogg',
  'audio/wav': 'wav',
}

const MIME_BY_EXTENSION: Record<string, string> = {
  webm: 'audio/webm',
  m4a: 'audio/mp4',
  ogg: 'audio/ogg',
  wav: 'audio/wav',
}

export const TRANSCRIBE_TIMEOUT_MS = 180_000
export const GRADE_TIMEOUT_MS = 120_000

/** Lesson, prompt and attempt ids: what a lesson page uses, nothing that could reach a file or a shell. */
const ID = /^[a-z0-9-]+$/

/** whisper.cpp prints these for silence or noise: a bracketed, parenthesised or *starred* marker is not words. */
const SILENCE_MARKER = /\[[^\]]*\]|\([^)]*\)|\*[^*]*\*/g

/** A token worth counting as a word: at least one letter or digit (a bare `—` or `,` is punctuation). */
const WORD_CHAR = /[\p{L}\p{N}]/u

/** True when the transcriber heard nothing: the text is empty once the silence markers are removed. */
export function isSilentTranscript(text: string): boolean {
  return text.replace(SILENCE_MARKER, '').trim() === ''
}

/** The words of a transcript: tokens with a letter or digit, silence markers removed. */
export function wordCount(text: string): number {
  return text
    .replace(SILENCE_MARKER, ' ')
    .split(/\s+/)
    .filter((word) => WORD_CHAR.test(word)).length
}

/**
 * The measured pace and pauses of a transcript, or null when the recording had no timing (an older attempt, the `command`
 * transcriber, a failed measure) or less than a second of speech. Pauses only count from 1 second up.
 */
export function fluencyOf(transcript: Transcript): Fluency | null {
  const timing = transcript.timing
  if (!timing || timing.speechMs < 1000) return null

  const words = wordCount(transcript.text)
  const pausesMs = timing.pausesMs
  return {
    wordsPerMinute: Math.round((words / timing.speechMs) * 60_000),
    speechSeconds: Math.round(timing.speechMs / 100) / 10,
    longPauses: pausesMs.length,
    longestPauseSeconds: pausesMs.length === 0 ? 0 : Math.round(Math.max(...pausesMs) / 100) / 10,
  }
}

/** The words the transcriber was unsure of, in the order spoken, without duplicates. */
export function unclearWords(words: Transcript['words']): string[] {
  const unclear: string[] = []
  for (const word of words) {
    if (word.probability >= 0.5) continue
    const text = word.text.trim()
    if (text === '' || unclear.includes(text)) continue
    unclear.push(text)
  }
  return unclear
}

/** The feedback of a recording with no words in it: the learner has to speak louder, so no score is invented. */
function silentFeedback(): Feedback {
  return {
    overall: 0,
    criteria: {
      task: { score: 0, comment: 'Không nghe thấy gì — hãy thử nói to và gần micro hơn.' },
      vocabulary: { score: 0, comment: '' },
      grammar: { score: 0, comment: '' },
      coherence: { score: 0, comment: '' },
    },
    corrections: [],
    used: [],
    couldUse: [],
    better: '',
  }
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

export type SpeakingService = {
  /** Transcribes one recording, grades it and saves the attempt; the audio file stays with the attempt. */
  score(input: SpeakingScoreInput): Promise<SpeakingAttempt>
  /** Every attempt of a lesson, the newest first. */
  attempts(lessonId: string): SpeakingAttempt[]
  /** The recording of an attempt as base64, with the type it was saved as. */
  audio(attemptId: string): { mimeType: string; base64: string }
}

/**
 * Builds the speaking service: recordings go to `speakingDir`, the configured transcriber turns each one into text and the
 * configured agent grades it. The providers are read on every use, so a change on the settings page applies to the next
 * attempt. A failed attempt leaves no audio file and no row behind.
 */
/** The better answer of the latest graded attempt at this question, or null when it has none yet. */
function latestBetter(db: Db, lessonId: string, promptId: string): string | null {
  const earlier = listAttempts(db, lessonId).find((attempt) => attempt.promptId === promptId && attempt.feedback?.better)
  return earlier?.feedback?.better ?? null
}

export function createSpeakingService(d: {
  db: Db
  /** The data folder's `speaking/` folder, created on demand. */
  speakingDir: string
  providers: Providers
  now?: () => number
  /** The attempt id; 16 random hex characters unless a test says otherwise. */
  newId?: () => string
}): SpeakingService {
  const now = d.now ?? Date.now
  const newId = d.newId ?? (() => randomBytes(8).toString('hex'))

  return {
    async score(input) {
      // MediaRecorder reports the codec too ("audio/webm;codecs=opus"): the file type is what comes before the ';'
      const baseType = input.mimeType.split(';')[0].trim().toLowerCase()
      const extension = Object.hasOwn(AUDIO_EXTENSIONS, baseType) ? AUDIO_EXTENSIONS[baseType] : undefined
      if (!extension) throw new ProcedureError('BAD_REQUEST', `Unsupported audio type "${input.mimeType}"`)
      if (!ID.test(input.lessonId) || !ID.test(input.promptId)) {
        throw new ProcedureError('BAD_REQUEST', 'lessonId and promptId must be lowercase letters, digits and dashes')
      }
      if (!Number.isInteger(input.durationMs) || input.durationMs < 0) {
        throw new ProcedureError('BAD_REQUEST', 'durationMs must be a whole number of milliseconds')
      }
      const bytes = Buffer.from(input.audioBase64, 'base64')
      if (bytes.length === 0) throw new ProcedureError('BAD_REQUEST', 'The recording is empty')
      if (bytes.length > MAX_AUDIO_BYTES) {
        throw new ProcedureError('BAD_REQUEST', `The recording must be at most ${MAX_AUDIO_BYTES / (1024 * 1024)} MB`)
      }

      const id = newId()
      const audioFile = `${id}.${extension}`
      const path = join(d.speakingDir, audioFile)

      mkdirSync(d.speakingDir, { recursive: true })
      writeFileSync(path, bytes)
      try {
        const transcriber = d.providers.transcriber()
        const agent = d.providers.agent()
        const transcript = await transcriber.transcribe(path, { language: 'en', timeoutMs: TRANSCRIBE_TIMEOUT_MS })
        const silent = isSilentTranscript(transcript.text)
        const fluency = silent ? null : fluencyOf(transcript)

        let feedback: Feedback
        if (silent) {
          feedback = silentFeedback()
        } else {
          const previousBetter = latestBetter(d.db, input.lessonId, input.promptId)
          const prompt = gradePrompt({
            prompt: input.prompt,
            targets: input.targets,
            transcript: transcript.text,
            seconds: input.durationMs / 1000,
            fluency,
            previousBetter,
          })
          const opts = { timeoutMs: GRADE_TIMEOUT_MS, system: GRADE_SYSTEM }
          let parsed = parseFeedback(await agent.complete(prompt, opts))
          if (!parsed) parsed = parseFeedback(await agent.complete(prompt, opts))
          if (!parsed) {
            throw new ProviderError(
              agent.id,
              'bad-reply',
              `The ${agent.id} agent did not reply with the feedback JSON; test it on the AI & speech settings page, or choose another agent.`,
            )
          }
          // Reading the earlier better answer back keeps it, whatever the grader wrote this time
          feedback =
            previousBetter && readBackShare(transcript.text, previousBetter) >= READ_BACK_SHARE
              ? { ...parsed, better: previousBetter }
              : parsed
        }

        const attempt: SpeakingAttempt = {
          id,
          lessonId: input.lessonId,
          promptId: input.promptId,
          createdAt: now(),
          durationMs: input.durationMs,
          audioFile,
          transcript: transcript.text,
          unclear: unclearWords(transcript.words),
          feedback,
          fluency,
          agentId: agent.id,
          transcriberId: transcriber.id,
        }
        insertAttempt(d.db, attempt)
        return attempt
      } catch (error) {
        // Nothing is half-saved: without its row, the recording is not kept either
        rmSync(path, { force: true })
        throw error instanceof ProcedureError ? error : new ProcedureError('INTERNAL', messageOf(error))
      }
    },

    attempts: (lessonId) => listAttempts(d.db, lessonId),

    audio(attemptId) {
      const attempt = getAttempt(d.db, attemptId)
      if (!attempt) throw new ProcedureError('NOT_FOUND', `No speaking attempt ${attemptId}`)
      const file = join(d.speakingDir, basename(attempt.audioFile))
      const mimeType = MIME_BY_EXTENSION[extname(file).slice(1)] ?? 'audio/webm'
      try {
        return { mimeType, base64: readFileSync(file).toString('base64') }
      } catch {
        throw new ProcedureError('NOT_FOUND', `The audio of attempt ${attemptId} is missing`)
      }
    },
  }
}
