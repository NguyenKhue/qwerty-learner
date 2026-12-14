import type { SpeakingService } from '../speaking/service'
import { audioOf, bad, durationOf, idOf, mimeTypeOf } from './audioArgs'
import type { Ctx, Handler } from './support'
import { ProcedureError, argObject, argString } from './support'
import type { ProcedureName } from '@/core/contract'
import type { SpeakingScoreInput } from '@/core/contract/speaking'

const MAX_PROMPT_LENGTH = 2000
const MAX_TARGETS = 50
const MAX_TARGET_LENGTH = 100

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
