import { pickVoice } from './speak'
import { describe, expect, it } from 'vitest'

const voice = (name: string, lang: string, localService = true, isDefault = false) => ({ name, lang, localService, default: isDefault })

describe('pickVoice', () => {
  it('prefers a local American voice', () => {
    const voices = [
      voice('Daniel', 'en-GB'),
      voice('Remote US', 'en-US', false),
      voice('Samantha', 'en-US'),
      voice('Linh', 'vi-VN', true, true),
    ]
    expect(pickVoice(voices)?.name).toBe('Samantha')
  })

  it('takes any American voice, then any English one', () => {
    expect(pickVoice([voice('Remote US', 'en_US', false), voice('Daniel', 'en-GB')])?.name).toBe('Remote US')
    expect(pickVoice([voice('Linh', 'vi-VN'), voice('Daniel', 'en-GB')])?.name).toBe('Daniel')
  })

  it('prefers a Premium American voice, then an Enhanced one, over the basic ones', () => {
    const basic = [voice('Bubbles', 'en-US'), voice('Samantha', 'en-US'), voice('Daniel', 'en-GB')]
    expect(pickVoice([...basic, voice('Allison (Enhanced)', 'en-US'), voice('Ava (Premium)', 'en-US')])?.name).toBe('Ava (Premium)')
    expect(pickVoice([...basic, voice('Allison (Enhanced)', 'en-US')])?.name).toBe('Allison (Enhanced)')
  })

  it('skips the novelty and Eloquence voices of macOS when a normal one exists', () => {
    const voices = [
      voice('Bad News', 'en-US'),
      voice('Zarvox', 'en-US'),
      voice('Eddy (English (United States))', 'en-US'),
      voice('Samantha', 'en-US'),
    ]
    expect(pickVoice(voices)?.name).toBe('Samantha')
  })

  it('has none when no English voice exists', () => {
    expect(pickVoice([voice('Linh', 'vi-VN')])).toBeUndefined()
    expect(pickVoice([])).toBeUndefined()
  })
})
