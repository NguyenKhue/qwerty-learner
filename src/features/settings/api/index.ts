import type { ProcedureName, Procedures } from '@/core/contract'
import { call } from '@/data/rpc'

/** The data-server calls of this feature: the only place it talks to the server. */
type Args<N extends ProcedureName> = Procedures[N]['args']

export const testProvider = (...args: Args<'providers.test'>) => call('providers.test', ...args)
export const getProviders = (...args: Args<'providers.get'>) => call('providers.get', ...args)
export const saveProviders = (...args: Args<'providers.set'>) => call('providers.set', ...args)
