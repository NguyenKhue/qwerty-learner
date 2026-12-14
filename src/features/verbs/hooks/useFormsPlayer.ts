import { type SequenceState, createSequencePlayer } from '@/features/verbs/lib/sequencePlayer'
import { useEffect, useMemo, useState } from 'react'

/** Plays one verb's forms at a time and stops when the screen is left. */
export function useFormsPlayer() {
  const [state, setState] = useState<SequenceState>({ playing: null, step: 0, failed: new Set() })
  const player = useMemo(() => createSequencePlayer(setState), [])
  useEffect(() => () => player.stop(), [player])
  return { state, player }
}
