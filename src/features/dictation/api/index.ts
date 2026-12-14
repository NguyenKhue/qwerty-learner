import type { ProcedureName, Procedures } from '@/core/contract'
import { call } from '@/data/rpc'

/** The data-server calls of this feature: the only place it talks to the server. */
type Args<N extends ProcedureName> = Procedures[N]['args']

export const listVideos = (...args: Args<'dictation.videos'>) => call('dictation.videos', ...args)
export const getVideo = (...args: Args<'dictation.get'>) => call('dictation.get', ...args)
export const getVideoStatus = (...args: Args<'dictation.status'>) => call('dictation.status', ...args)
export const prepareVideo = (...args: Args<'dictation.prepare'>) => call('dictation.prepare', ...args)
export const saveVideoProgress = (...args: Args<'dictation.saveProgress'>) => call('dictation.saveProgress', ...args)
export const removeVideo = (...args: Args<'dictation.remove'>) => call('dictation.remove', ...args)
