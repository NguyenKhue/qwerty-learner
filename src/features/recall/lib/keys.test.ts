import { ENTER_GUARD_MS, enterAccepted } from './keys'
import { describe, expect, it } from 'vitest'

const key = (over: Partial<{ repeat: boolean; isComposing: boolean; keyCode: number }> = {}) => ({
  repeat: false,
  isComposing: false,
  keyCode: 13,
  ...over,
})

describe('enterAccepted', () => {
  it('accepts a plain Enter once the screen has been up for the guard time', () => {
    expect(enterAccepted(key(), 1000, 1000 + ENTER_GUARD_MS)).toBe(true)
  })

  it('ignores a held key (auto-repeat)', () => {
    expect(enterAccepted(key({ repeat: true }), 0, 10_000)).toBe(false)
  })

  it('ignores the Enter that commits an IME composition (Vietnamese Telex, Japanese, …)', () => {
    expect(enterAccepted(key({ isComposing: true }), 0, 10_000)).toBe(false)
    // Safari reports the committing keydown as keyCode 229 with isComposing false
    expect(enterAccepted(key({ keyCode: 229 }), 0, 10_000)).toBe(false)
  })

  it('ignores an Enter that comes too soon after the screen appeared (a doubled press)', () => {
    expect(ENTER_GUARD_MS).toBeGreaterThanOrEqual(250)
    expect(enterAccepted(key(), 1000, 1000 + ENTER_GUARD_MS - 1)).toBe(false)
  })
})
