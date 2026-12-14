import { copyText } from './clipboard'
import { afterEach, describe, expect, it, vi } from 'vitest'

describe('copyText', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('writes the text to the clipboard', async () => {
    const writeText = vi.fn(async () => undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    await expect(copyText('I have worked abroad.')).resolves.toBe(true)
    expect(writeText).toHaveBeenCalledWith('I have worked abroad.')
  })

  it('falls back to a hidden text area when the clipboard API is missing or refuses', async () => {
    const execCommand = vi.fn(() => true)
    document.execCommand = execCommand
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => Promise.reject(new Error('denied')) } })
    await expect(copyText('Hello.')).resolves.toBe(true)
    vi.stubGlobal('navigator', {})
    await expect(copyText('Hello.')).resolves.toBe(true)
    expect(execCommand).toHaveBeenCalledTimes(2)
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(document.querySelector('textarea')).toBeNull()
  })

  it('says so when nothing could copy', async () => {
    document.execCommand = () => false
    vi.stubGlobal('navigator', {})
    await expect(copyText('Hello.')).resolves.toBe(false)
  })
})
