import { checkGrammar } from '../grammar/check'
import type { Handler } from './support'
import { ProcedureError, argObject } from './support'
import type { ProcedureName } from '@/core/contract'
import type { GrammarCheckInput } from '@/core/contract/grammar'

const MAX_TEXT_LENGTH = 1000
const MAX_TASK_LENGTH = 1000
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

function inputOf(args: unknown[]): GrammarCheckInput {
  const raw = argObject(args, 0, 'input')
  return {
    topicTitle: textOf(raw.topicTitle, 'topicTitle', MAX_TITLE_LENGTH, true),
    target: textOf(raw.target, 'target', MAX_TITLE_LENGTH, true),
    task: textOf(raw.task, 'task', MAX_TASK_LENGTH, true),
    text: textOf(raw.text, 'text', MAX_TEXT_LENGTH, true),
  }
}

export const handlers: Partial<Record<ProcedureName, Handler>> = {
  'grammar.check': async (ctx, args) => {
    const input = inputOf(args)
    if (!ctx.providers) throw new ProcedureError('INTERNAL', 'AI checking is not available on this server')
    try {
      return await checkGrammar(ctx.providers.agent(), input)
    } catch (error) {
      if (error instanceof ProcedureError) throw error
      throw new ProcedureError('INTERNAL', error instanceof Error ? error.message : String(error))
    }
  },
}
