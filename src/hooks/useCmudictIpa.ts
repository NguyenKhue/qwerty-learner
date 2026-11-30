import type { IpaDict } from '@/utils/readIpa/session'
import { useCallback, useEffect, useState } from 'react'

const DICT_URL = `${import.meta.env.BASE_URL}data/cmudict-ipa.json`

// Loaded once per page load. A failed load clears the cache so Retry starts over.
let pending: Promise<IpaDict> | null = null

function loadDictionary(): Promise<IpaDict> {
  if (pending === null) {
    const load = fetch(DICT_URL).then((response) => {
      if (!response.ok) throw new Error(`Couldn't load the pronunciations (${response.status}).`)
      return response.json() as Promise<IpaDict>
    })
    pending = load
    // Do not poison the cache with a rejected promise; the caller still sees the rejection.
    void load.catch(() => {
      pending = null
    })
  }
  return pending
}

export function useCmudictIpa(): { dict: IpaDict | undefined; error: unknown; retry: () => void } {
  const [dict, setDict] = useState<IpaDict>()
  const [error, setError] = useState<unknown>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setError(null)
    void loadDictionary().then(
      (data) => {
        if (active) setDict(data)
      },
      (cause) => {
        if (active) setError(cause)
      },
    )
    return () => {
      active = false
    }
  }, [attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { dict, error, retry }
}
