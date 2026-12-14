import { blobToBase64, formatDuration, pickMimeType, recordControlsAt } from './recording'
import { describe, expect, it } from 'vitest'

describe('pickMimeType', () => {
  it('prefers WebM with Opus, then MP4, then Ogg', () => {
    expect(pickMimeType(() => true)).toBe('audio/webm;codecs=opus')
    expect(pickMimeType((type) => type === 'audio/mp4')).toBe('audio/mp4')
    expect(pickMimeType((type) => type === 'audio/ogg;codecs=opus')).toBe('audio/ogg;codecs=opus')
  })

  it('leaves the choice to the browser when it supports none of them', () => {
    expect(pickMimeType(() => false)).toBe('')
  })
})

describe('formatDuration', () => {
  it('shows minutes and two-digit seconds', () => {
    expect(formatDuration(0)).toBe('0:00')
    expect(formatDuration(9_400)).toBe('0:09')
    expect(formatDuration(65_000)).toBe('1:05')
    expect(formatDuration(180_000)).toBe('3:00')
  })

  it('never shows a negative time', () => {
    expect(formatDuration(-500)).toBe('0:00')
  })
})

describe('blobToBase64', () => {
  it('returns the bytes as base64, without a data: prefix', async () => {
    const blob = new Blob([new Uint8Array([104, 105])], { type: 'audio/webm' })
    expect(await blobToBase64(blob)).toBe('aGk=')
  })
})

describe('recordControlsAt', () => {
  const open = { shown: 'a1', listOpen: true }

  it('draws the Record controls at the top when no attempt asked to try again', () => {
    expect(recordControlsAt({ retryFrom: null, ...open })).toBeNull()
  })

  it('draws them in place of Try again in the attempt it was pressed in, while that feedback is open', () => {
    expect(recordControlsAt({ retryFrom: 'a1', ...open })).toBe('a1')
  })

  it('moves them back to the top when that feedback is closed, so they never disappear', () => {
    expect(recordControlsAt({ retryFrom: 'a1', shown: null, listOpen: true })).toBeNull()
    expect(recordControlsAt({ retryFrom: 'a1', shown: 'a2', listOpen: true })).toBeNull()
    expect(recordControlsAt({ retryFrom: 'a1', shown: 'a1', listOpen: false })).toBeNull()
  })
})
