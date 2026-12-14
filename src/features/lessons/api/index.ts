import type { ProcedureName, Procedures } from '@/core/contract'
import { call } from '@/data/rpc'

/** The data-server calls of this feature: the only place it talks to the server. */
type Args<N extends ProcedureName> = Procedures[N]['args']

export const checkLessonAnswer = (...args: Args<'lessons.checkAnswer'>) => call('lessons.checkAnswer', ...args)
export const getAttemptAudio = (...args: Args<'speaking.audio'>) => call('speaking.audio', ...args)
export const listAttempts = (...args: Args<'speaking.attempts'>) => call('speaking.attempts', ...args)
export const scoreAnswer = (...args: Args<'speaking.score'>) => call('speaking.score', ...args)
export const listRolePlays = (...args: Args<'roleplay.sessions'>) => call('roleplay.sessions', ...args)
export const startRolePlay = (...args: Args<'roleplay.start'>) => call('roleplay.start', ...args)
export const getRolePlayAudio = (...args: Args<'roleplay.audio'>) => call('roleplay.audio', ...args)
export const takeRolePlayTurn = (...args: Args<'roleplay.turn'>) => call('roleplay.turn', ...args)
export const undoRolePlayTurn = (...args: Args<'roleplay.undo'>) => call('roleplay.undo', ...args)
export const finishRolePlay = (...args: Args<'roleplay.finish'>) => call('roleplay.finish', ...args)
