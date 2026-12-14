import { checkLessonAnswer } from '../lessons/check'
import type { Handler } from './support'
import { ProcedureError, argObject } from './support'
import type { ProcedureName } from '@/core/contract'
import type { LessonAnswerInput } from '@/core/contract/lessonCheck'

const MAX_TEXT_LENGTH = 1000
const MAX_TITLE_LENGTH = 200

function bad(message: string): never {
  throw new ProcedureError('BAD_REQUEST', message)
}

function textOf(value: unknown, name: string, max: number, required: boolean): string {
  if (typeof value !== 'string') bad(`${name} must be a string`)
  if (required && value.trim() === '') bad(`${name} must not be empty`)
  if (value.length > max) bad(`${name} must be at most ${max} characters`)
  return value
}

function inputOf(args: unknown[]): LessonAnswerInput {
  const raw = argObject(args, 0, 'input')
  return {
    lessonTitle: textOf(raw.lessonTitle, 'lessonTitle', MAX_TITLE_LENGTH, true),
    instruction: textOf(raw.instruction, 'instruction', MAX_TEXT_LENGTH, false),
    question: textOf(raw.question, 'question', MAX_TEXT_LENGTH, true),
    model: textOf(raw.model, 'model', MAX_TEXT_LENGTH, false),
    text: textOf(raw.text, 'text', MAX_TEXT_LENGTH, true),
  }
}

export const handlers: Partial<Record<ProcedureName, Handler>> = {
  'lessons.checkAnswer': async (ctx, args) => {
    const input = inputOf(args)
    if (!ctx.providers) throw new ProcedureError('INTERNAL', 'AI checking is not available on this server')
    try {
      return await checkLessonAnswer(ctx.providers.agent(), input)
    } catch (error) {
      if (error instanceof ProcedureError) throw error
      throw new ProcedureError('INTERNAL', error instanceof Error ? error.message : String(error))
    }
  },
}
