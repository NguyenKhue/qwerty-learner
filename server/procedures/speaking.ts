import { AUDIO_EXTENSIONS, MAX_AUDIO_BYTES } from '../speaking/service'
import type { SpeakingService } from '../speaking/service'
import type { Ctx, Handler } from './support'
import { ProcedureError, argObject, argString } from './support'
import type { ProcedureName } from '@/data/contract'
import type { SpeakingScoreInput } from '@/data/speaking'

/** Lesson and prompt ids, and attempt ids: what a lesson page uses, nothing that could reach a file or a shell. */
const ID = /^[a-z0-9-]+$/
const MAX_ID_LENGTH = 100
const MAX_PROMPT_LENGTH = 2000
const MAX_TARGETS = 50
const MAX_TARGET_LENGTH = 100

function bad(message: string): never {
  throw new ProcedureError('BAD_REQUEST', message)
}

function idOf(value: unknown, name: string): string {
  if (typeof value !== 'string' || value.length === 0 || value.length > MAX_ID_LENGTH || !ID.test(value)) {
    bad(`${name} must be up to ${MAX_ID_LENGTH} lowercase letters, digits and dashes`)
  }
  return value
}

function promptOf(value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') bad('prompt must be the question that was answered')
  if (value.length > MAX_PROMPT_LENGTH) bad(`prompt must be at most ${MAX_PROMPT_LENGTH} characters`)
  return value
}

function targetsOf(value: unknown): string[] {
  if (!Array.isArray(value)) bad('targets must be a list of the lesson words')
  if (value.length > MAX_TARGETS) bad(`targets must have at most ${MAX_TARGETS} words`)
  return value.map((target) => {
    if (typeof target !== 'string' || target.trim() === '') bad('targets must be a list of non-empty strings')
    if (target.length > MAX_TARGET_LENGTH) bad(`every target must be at most ${MAX_TARGET_LENGTH} characters`)
    return target.trim()
  })
}

/** Standard base64, as `FileReader` and `btoa` produce it; the server must not decode spaces or other characters silently. */
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/

function audioOf(value: unknown): string {
  if (typeof value !== 'string' || !BASE64.test(value)) bad('audioBase64 must be the recording as base64')
  const bytes = Buffer.from(value, 'base64')
  if (bytes.length === 0) bad('audioBase64 must be the recording as base64')
  if (bytes.length > MAX_AUDIO_BYTES) bad(`The recording must be at most ${MAX_AUDIO_BYTES / (1024 * 1024)} MB`)
  return value
}

function mimeTypeOf(value: unknown): string {
  // MediaRecorder reports the codec too ("audio/webm;codecs=opus"); the type before the ';' must be one we can save
  const baseType = typeof value === 'string' ? value.split(';')[0].trim().toLowerCase() : ''
  if (typeof value !== 'string' || !Object.hasOwn(AUDIO_EXTENSIONS, baseType)) {
    bad(`mimeType must be one of ${Object.keys(AUDIO_EXTENSIONS).join(', ')}`)
  }
  return value
}

function durationOf(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) bad('durationMs must be a whole number of milliseconds')
  return value
}

function scoreInputOf(args: unknown[]): SpeakingScoreInput {
  const raw = argObject(args, 0, 'input')
  return {
    lessonId: idOf(raw.lessonId, 'lessonId'),
    promptId: idOf(raw.promptId, 'promptId'),
    prompt: promptOf(raw.prompt),
    targets: targetsOf(raw.targets),
    audioBase64: audioOf(raw.audioBase64),
    mimeType: mimeTypeOf(raw.mimeType),
    durationMs: durationOf(raw.durationMs),
  }
}

function serviceOf(ctx: Ctx): SpeakingService {
  if (!ctx.speaking) throw new ProcedureError('INTERNAL', 'Speaking is not available on this server')
  return ctx.speaking
}

export const handlers: Partial<Record<ProcedureName, Handler>> = {
  'speaking.score': (ctx, args) => serviceOf(ctx).score(scoreInputOf(args)),

  'speaking.attempts': (ctx, args) => serviceOf(ctx).attempts(idOf(argString(args, 0, 'lessonId'), 'lessonId')),

  'speaking.audio': (ctx, args) => serviceOf(ctx).audio(idOf(argString(args, 0, 'attemptId'), 'attemptId')),
}
