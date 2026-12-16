import { apiHeaders, apiUrl } from './api'
import { notifyLocal, reportReachable, reportUnreachable } from './events'
import { topicsOf } from '@/core/contract'
import type { DataErrorCode, ProcedureName, Procedures } from '@/core/contract'

/** A request that has no answer after this long is given up: after the computer sleeps a connection can hang for good. */
export const REQUEST_TIMEOUT_MS = 15000

/** Calls that run local tools and an AI: transcribing and grading an answer, or testing a provider, takes minutes. */
const LONG_CALLS: Partial<Record<ProcedureName, number>> = {
  'speaking.score': 6 * 60_000,
  'providers.test': 4 * 60_000,
  'grammar.check': 5 * 60_000,
  // The role-play partner's line is asked again once if it is not the JSON; a turn is transcribed before that
  'roleplay.start': 3 * 60_000,
  'roleplay.turn': 6 * 60_000,
  'roleplay.finish': 5 * 60_000,
  // One agent reply (120 s), asked again once when it is not the JSON
  'lessons.checkAnswer': 5 * 60_000,
}

/** How long a call may take before it is given up. */
export function timeoutOf(name: ProcedureName): number {
  return LONG_CALLS[name] ?? REQUEST_TIMEOUT_MS
}

const KNOWN_CODES: DataErrorCode[] = ['BAD_REQUEST', 'NOT_FOUND', 'CONFLICT', 'INTERNAL', 'UNAUTHORIZED', 'UNREACHABLE']

export class DataError extends Error {
  readonly code: DataErrorCode

  constructor(code: DataErrorCode, message: string) {
    super(message)
    this.name = 'DataError'
    this.code = code
  }
}

/**
 * Calls one operation of the data server. A failure to reach the server is `UNREACHABLE`; an answer that is an error becomes a
 * `DataError` with the server's code. A successful write refreshes the screens that show the topics it changed.
 */
export async function call<N extends ProcedureName>(name: N, ...args: Procedures[N]['args']): Promise<Procedures[N]['result']> {
  const sent: unknown[] = [...args]
  // JSON turns an undefined into null: an omitted trailing argument is simply not sent
  while (sent.length > 0 && sent[sent.length - 1] === undefined) sent.pop()

  let response: Response
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutOf(name))
  try {
    response = await fetch(apiUrl(`/api/rpc/${name}`), {
      method: 'POST',
      headers: apiHeaders({ 'content-type': 'application/json' }),
      body: JSON.stringify({ args: sent }),
      signal: controller.signal,
    })
  } catch (error) {
    reportUnreachable()
    throw new DataError('UNREACHABLE', error instanceof Error ? error.message : 'The data server cannot be reached')
  } finally {
    clearTimeout(timer)
  }
  reportReachable()

  // The server answered, so it is reachable: a refusal of the token is not an outage, and the lock screen sets a new one
  if (response.status === 401) {
    const failure = (await response.json().catch(() => null)) as { error?: { message?: string } } | null
    throw new DataError('UNAUTHORIZED', failure?.error?.message ?? 'A valid access token is required')
  }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    throw new DataError('INTERNAL', `The data server answered ${response.status} without a readable body`)
  }
  if (!response.ok) {
    const failure = (body as { error?: { code?: string; message?: string } } | null)?.error
    const code = KNOWN_CODES.indexOf(failure?.code as DataErrorCode) !== -1 ? (failure?.code as DataErrorCode) : 'INTERNAL'
    throw new DataError(code, failure?.message ?? `The data server answered ${response.status}`)
  }

  const topics = topicsOf(name, sent)
  if (topics.length > 0) notifyLocal(topics)
  return (body as { result: Procedures[N]['result'] }).result
}
