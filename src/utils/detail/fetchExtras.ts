import { toExtras } from '@/core/detail/sidecar'
import type { WordExtras } from '@/core/detail/sidecar'

/**
 * Fetches an extras sidecar file. A string value is a legacy detail, an object value carries
 * `detail` and `examples`; returns an empty map when the file is missing or malformed.
 */
export async function fetchWordExtras(url: string): Promise<Record<string, WordExtras>> {
  try {
    const URL_PREFIX: string = REACT_APP_DEPLOY_ENV === 'pages' ? '/qwerty-learner' : ''

    const response = await fetch(URL_PREFIX + url)
    if (!response.ok) return {}

    const data = await response.json()
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {}

    const source = data as Record<string, unknown>
    const keys = Object.keys(source)
    const result: Record<string, WordExtras> = {}
    for (let i = 0; i < keys.length; i++) {
      const extras = toExtras(source[keys[i]])
      if (extras) result[keys[i]] = extras
    }
    return result
  } catch {
    return {}
  }
}
