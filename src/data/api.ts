/**
 * Where the data server lives and how to reach it. The app may be served from one origin (a static host) and the data server from
 * another (`https://api.example.com`), so every `/api` path goes through `apiUrl`, and the access token the server asks for travels
 * in `apiHeaders` (or, for the event stream, in the URL).
 */

/** The key the access token is kept under in this browser only. */
export const API_TOKEN_KEY = 'qwerty.apiToken'

/** The base from the build (`VITE_API_URL`), without its trailing slashes; empty means the app's own origin. */
let base = stripTrailingSlashes(import.meta.env.VITE_API_URL ?? '')

function stripTrailingSlashes(value: string): string {
  return value.trim().replace(/\/+$/, '')
}

/** The absolute path of an `/api/...` path on the data server. */
export function apiUrl(path: string): string {
  return `${base}${path}`
}

/** The address of the data server, or `''` when the app is served from it. */
export function apiBaseLabel(): string {
  return base
}

/** The stored access token, or `null` when this browser has none (or cannot keep one). */
export function getApiToken(): string | null {
  try {
    const token = localStorage.getItem(API_TOKEN_KEY)
    return token === null || token.trim() === '' ? null : token
  } catch {
    // A browser that refuses storage simply has no token
    return null
  }
}

/** Remembers the access token in this browser; an empty value forgets it. */
export function setApiToken(token: string | null): void {
  const value = token === null ? '' : token.trim()
  try {
    if (value === '') localStorage.removeItem(API_TOKEN_KEY)
    else localStorage.setItem(API_TOKEN_KEY, value)
  } catch {
    // A browser that refuses storage simply cannot remember the token
  }
}

/** The headers of a request to the data server: the caller's own, plus the bearer token when this browser holds one. */
export function apiHeaders(extra?: Record<string, string>): Record<string, string> {
  const token = getApiToken()
  return { ...(extra ?? {}), ...(token === null ? {} : { authorization: `Bearer ${token}` }) }
}

/** The `EventSource` address of the live-update stream, carrying the token because a stream cannot send a header. */
export function eventsUrl(): string {
  const token = getApiToken()
  const url = apiUrl('/api/events')
  return token === null ? url : `${url}?access_token=${encodeURIComponent(token)}`
}

/** Test hook: points the client at another base (or at the app's own origin with `''`). */
export function __setApiBaseForTests(next: string): void {
  base = stripTrailingSlashes(next)
}
