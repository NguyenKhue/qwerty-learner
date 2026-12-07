import type { SlideState } from '@/utils/lessons/progress'
import { useMemo, useRef } from 'react'

type Update = (slideId: string, next: SlideState | null) => void

/**
 * One `onState` callback per slide that keeps its identity across renders. A new function on every render would redraw
 * every (memoized) slide each time the reader scrolls to another slide or answers on one: with IPA on that is thousands
 * of elements per change.
 */
export function useSlideCallbacks(slideIds: string[], update: Update): Record<string, (next: SlideState | null) => void> {
  // The latest update is read at call time, so the callbacks never need to change when it does
  const latest = useRef(update)
  latest.current = update
  const key = slideIds.join('\n')
  return useMemo(() => Object.fromEntries(key.split('\n').map((id) => [id, (next: SlideState | null) => latest.current(id, next)])), [key])
}
