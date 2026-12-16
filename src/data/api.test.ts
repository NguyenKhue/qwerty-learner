import { API_TOKEN_KEY, __setApiBaseForTests, apiBaseLabel, apiHeaders, apiUrl, eventsUrl, getApiToken, setApiToken } from './api'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const API = 'https://api.example.com'

beforeEach(() => {
  localStorage.clear()
  __setApiBaseForTests('')
})

afterEach(() => {
  localStorage.clear()
  __setApiBaseForTests('')
})

describe('apiUrl', () => {
  it('leaves the path alone when the app itself is the data server', () => {
    expect(apiUrl('/api/health')).toBe('/api/health')
    expect(apiBaseLabel()).toBe('')
  })

  it('puts the path after the configured base, without doubling the slash', () => {
    __setApiBaseForTests(`${API}/`)
    expect(apiUrl('/api/rpc/meta.getAll')).toBe(`${API}/api/rpc/meta.getAll`)
    expect(apiBaseLabel()).toBe(API)

    __setApiBaseForTests(`${API}///`)
    expect(apiUrl('/api/events')).toBe(`${API}/api/events`)
  })
})

describe('the access token', () => {
  it('is kept in this browser, trimmed', () => {
    expect(getApiToken()).toBeNull()
    setApiToken('  secret-token  ')
    expect(getApiToken()).toBe('secret-token')
    expect(localStorage.getItem(API_TOKEN_KEY)).toBe('secret-token')
  })

  it('is forgotten by an empty or blank value, and by null', () => {
    setApiToken('secret-token')
    setApiToken('   ')
    expect(getApiToken()).toBeNull()
    expect(localStorage.getItem(API_TOKEN_KEY)).toBeNull()

    setApiToken('secret-token')
    setApiToken('')
    expect(getApiToken()).toBeNull()

    setApiToken('secret-token')
    setApiToken(null)
    expect(getApiToken()).toBeNull()
  })
})

describe('apiHeaders', () => {
  it('carries the caller headers and nothing else without a token', () => {
    expect(apiHeaders()).toEqual({})
    expect(apiHeaders({ 'content-type': 'application/json' })).toEqual({ 'content-type': 'application/json' })
  })

  it('adds the bearer token next to the caller headers once one is stored', () => {
    setApiToken('secret-token')
    expect(apiHeaders()).toEqual({ authorization: 'Bearer secret-token' })
    expect(apiHeaders({ 'content-type': 'application/json' })).toEqual({
      'content-type': 'application/json',
      authorization: 'Bearer secret-token',
    })
  })
})

describe('eventsUrl', () => {
  it('is the plain stream address without a token', () => {
    __setApiBaseForTests(API)
    expect(eventsUrl()).toBe(`${API}/api/events`)
  })

  it('carries the token in the query, encoded', () => {
    __setApiBaseForTests(API)
    setApiToken('a b/c')
    expect(eventsUrl()).toBe(`${API}/api/events?access_token=a%20b%2Fc`)
  })
})
