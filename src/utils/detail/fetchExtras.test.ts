import { fetchWordExtras } from './fetchExtras'
import { afterEach, describe, expect, it, vi } from 'vitest'

const mockFetch = (body: unknown, ok = true) => {
  const fetchMock = vi.fn().mockResolvedValue({ ok, json: () => Promise.resolve(body) })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchWordExtras', () => {
  it('reads a legacy string value as a detail', async () => {
    mockFetch({ Strict: 'Long A' })
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({ Strict: { detail: 'Long A' } })
  })

  it('reads an object value with normalized examples', async () => {
    mockFetch({ strict: { detail: 'Long', examples: [{ text: ' S ', trans: ' T ' }] } })
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({
      strict: { detail: 'Long', examples: [{ text: 'S', trans: 'T' }] },
    })
  })

  it('reads a mixed map of strings and objects', async () => {
    mockFetch({ A: 'one', b: { examples: [{ text: 'two' }] } })
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({
      A: { detail: 'one' },
      b: { examples: [{ text: 'two' }] },
    })
  })

  it('skips bad entries and entries with nothing in them', async () => {
    mockFetch({ a: null, b: 5, c: [], d: {}, e: { detail: '', examples: [] } })
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({})
  })

  it('returns an empty map when the response is not ok', async () => {
    mockFetch({ a: 'x' }, false)
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({})
  })

  it('returns an empty map when the fetch rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({})
  })

  it('returns an empty map when the body is an array', async () => {
    mockFetch([{ a: 'x' }])
    expect(await fetchWordExtras('/dicts/x.json')).toEqual({})
  })
})
