import { useSlideCallbacks } from './useSlideCallbacks'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { act } from 'react-dom/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest' // React only lets tests drive updates with act() when this flag is set

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let container: HTMLDivElement | null = null
afterEach(() => {
  container?.remove()
  container = null
})

function renderHook<P>(useHook: (props: P) => unknown, initial: P) {
  const results: unknown[] = []
  const Probe = (props: { p: P }) => {
    results.push(useHook(props.p))
    return null
  }
  container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  act(() => root.render(createElement(Probe, { p: initial })))
  return {
    results,
    rerender: (next: P) => act(() => root.render(createElement(Probe, { p: next }))),
    unmount: () => act(() => root.unmount()),
  }
}

describe('useSlideCallbacks', () => {
  it('gives each slide the same callback on every render, so a memoized slide is not redrawn', () => {
    const update = vi.fn()
    const slideIds = ['cover', 'warm-up']
    const hook = renderHook((p: { ids: string[]; other: number }) => useSlideCallbacks(p.ids, update), { ids: slideIds, other: 1 })
    hook.rerender({ ids: slideIds, other: 2 })
    const [first, second] = hook.results as Record<string, (next: null) => void>[]
    expect(second['warm-up']).toBe(first['warm-up'])
    expect(second.cover).toBe(first.cover)
    hook.unmount()
  })

  it('passes the slide id with the new state', () => {
    const update = vi.fn()
    const hook = renderHook((ids: string[]) => useSlideCallbacks(ids, update), ['cover', 'warm-up'])
    const callbacks = hook.results[0] as Record<string, (next: { answers: Record<string, unknown>; checked: boolean } | null) => void>
    callbacks['warm-up']({ answers: {}, checked: true })
    callbacks.cover(null)
    expect(update.mock.calls).toEqual([
      ['warm-up', { answers: {}, checked: true }],
      ['cover', null],
    ])
    hook.unmount()
  })
})
