import { setApiToken } from './api'
import { __resetEventsForTests, getConnectionState, subscribe } from './events'
import { DataError, REQUEST_TIMEOUT_MS, call, timeoutOf } from './rpc'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const respond = (status: number, body: unknown) =>
  Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) })

beforeEach(() => __resetEventsForTests())
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('call', () => {
  it('posts the arguments as JSON and returns the result', async () => {
    const fetchMock = vi.fn().mockReturnValue(respond(200, { result: [1, 2] }))
    vi.stubGlobal('fetch', fetchMock)
    await expect(call('cards.byDict', 'cet4')).resolves.toEqual([1, 2])
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/rpc/cards.byDict')
    expect(init.method).toBe('POST')
    expect(JSON.parse(init.body)).toEqual({ args: ['cet4'] })
  })

  it('leaves out trailing undefined arguments, so an omitted now stays omitted', async () => {
    const fetchMock = vi.fn().mockReturnValue(respond(200, { result: null }))
    vi.stubGlobal('fetch', fetchMock)
    await call('cards.reviewQuiz', 'd', 'w', true, undefined)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ args: ['d', 'w', true] })
  })

  it('maps an error body to a DataError with the same code and message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(respond(404, { error: { code: 'NOT_FOUND', message: 'no such set' } })))
    await expect(call('sets.get', 'x')).rejects.toMatchObject({ name: 'DataError', code: 'NOT_FOUND', message: 'no such set' })
  })

  it('treats an error code it does not know, or a body that is not JSON, as INTERNAL', async () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(respond(500, { error: { code: 'WHAT', message: 'boom' } })))
    await expect(call('sets.list')).rejects.toMatchObject({ code: 'INTERNAL', message: 'boom' })
    vi.stubGlobal(
      'fetch',
      vi.fn().mockReturnValue(Promise.resolve({ ok: false, status: 502, json: () => Promise.reject(new Error('not json')) })),
    )
    await expect(call('sets.list')).rejects.toMatchObject({ code: 'INTERNAL' })
  })

  it('reports UNREACHABLE when the request itself fails, and marks the connection down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    const error = await call('sets.list').catch((e) => e)
    expect(error).toBeInstanceOf(DataError)
    expect(error.code).toBe('UNREACHABLE')
    expect(getConnectionState()).toBe('down')
  })

  it('marks the connection open after a successful call', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockRejectedValueOnce(new TypeError('x'))
        .mockReturnValue(respond(200, { result: [] })),
    )
    await call('sets.list').catch(() => undefined)
    expect(getConnectionState()).toBe('down')
    await call('sets.list')
    expect(getConnectionState()).toBe('open')
  })

  it('refreshes the subscribers of the topics a write changes, and not after a read', async () => {
    const onCards = vi.fn()
    const onOther = vi.fn()
    subscribe(['cards:cet4'], onCards)
    subscribe(['customDicts'], onOther)
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(respond(200, { result: { id: 1 } })))
    await call('cards.review', 'cet4', 'w', 'good')
    await Promise.resolve()
    expect(onCards).toHaveBeenCalledTimes(1)
    expect(onOther).not.toHaveBeenCalled()
    await call('cards.byDict', 'cet4')
    await Promise.resolve()
    expect(onCards).toHaveBeenCalledTimes(1)
  })

  it('gives up on an ordinary call after the request timeout', () => {
    expect(timeoutOf('cards.byDict')).toBe(REQUEST_TIMEOUT_MS)
  })

  it('waits minutes, not seconds, for the calls that transcribe and grade', () => {
    // Whisper and the agent together can take well over a minute for a long answer
    expect(timeoutOf('speaking.score')).toBeGreaterThanOrEqual(5 * 60_000)
    expect(timeoutOf('providers.test')).toBeGreaterThanOrEqual(3 * 60_000)
    expect(timeoutOf('grammar.check')).toBeGreaterThanOrEqual(4 * 60_000)
  })

  it('waits for the role-play calls that run the AI: an opening and a reply each get one retry, a turn is transcribed first', () => {
    // Server limits: reply 60 s (asked twice at most), transcription 180 s, grading 120 s (asked twice at most)
    expect(timeoutOf('roleplay.start')).toBeGreaterThanOrEqual(2 * 60_000 + 30_000)
    expect(timeoutOf('roleplay.turn')).toBeGreaterThanOrEqual(180_000 + 2 * 60_000 + 30_000)
    expect(timeoutOf('roleplay.finish')).toBeGreaterThanOrEqual(2 * 120_000 + 30_000)
    expect(timeoutOf('roleplay.undo')).toBe(REQUEST_TIMEOUT_MS)
  })

  it('waits for the AI check of a lesson answer: one agent reply, asked twice at most', () => {
    // Server limit: 120 s per reply, asked twice at most
    expect(timeoutOf('lessons.checkAnswer')).toBeGreaterThanOrEqual(2 * 120_000 + 30_000)
  })

  it('passes the long timeout to the request: a slow score is not reported as an unreachable server', async () => {
    vi.useFakeTimers()
    try {
      let aborted = false
      vi.stubGlobal(
        'fetch',
        vi.fn((_url: string, init: { signal: AbortSignal }) => {
          init.signal.addEventListener('abort', () => (aborted = true))
          return new Promise(() => undefined)
        }),
      )
      void call('providers.test', 'agent')
      await vi.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS + 1000)
      expect(aborted).toBe(false)
      expect(getConnectionState()).not.toBe('down')
    } finally {
      vi.useRealTimers()
    }
  })
})

describe('call with an access token', () => {
  afterEach(() => setApiToken(null))

  it('sends the token of this browser as a bearer header', async () => {
    const fetchMock = vi.fn().mockReturnValue(respond(200, { result: [] }))
    vi.stubGlobal('fetch', fetchMock)
    setApiToken('secret-token')
    await call('sets.list')
    expect(fetchMock.mock.calls[0][1].headers).toMatchObject({ authorization: 'Bearer secret-token' })
  })

  it('turns a 401 into UNAUTHORIZED, and the server still counts as reachable', async () => {
    const body = { error: { code: 'UNAUTHORIZED', message: 'A valid access token is required' } }
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(respond(401, body)))
    await expect(call('sets.list')).rejects.toMatchObject({
      name: 'DataError',
      code: 'UNAUTHORIZED',
      message: 'A valid access token is required',
    })
    expect(getConnectionState()).not.toBe('down')
  })
})
