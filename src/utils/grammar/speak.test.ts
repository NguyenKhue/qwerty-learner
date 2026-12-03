import { pickVoice, speakSentence, stopSpeaking } from './speak'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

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

/** A stand-in for the browser's speech engine whose voice list loads later, as Chromium's does. */
class FakeSynth extends EventTarget {
  voices: ReturnType<typeof voice>[] = []
  spoken: { text: string; voice: string | null }[] = []
  getVoices = () => this.voices
  cancel = vi.fn()
  speak = (utterance: { text: string; voice: { name: string } | null }) => {
    this.spoken.push({ text: utterance.text, voice: utterance.voice?.name ?? null })
  }
  load(voices: ReturnType<typeof voice>[]) {
    this.voices = voices
    this.dispatchEvent(new Event('voiceschanged'))
  }
}

class FakeUtterance {
  lang = ''
  voice: { name: string } | null = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(public text: string) {}
}

describe('speakSentence', () => {
  const ava = voice('Ava (Premium)', 'en-US')
  let synth: FakeSynth

  beforeEach(() => {
    vi.useFakeTimers()
    synth = new FakeSynth()
    vi.stubGlobal('speechSynthesis', synth)
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
  })
  afterEach(() => {
    stopSpeaking()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('reads at once with the best voice when the voices are loaded', () => {
    synth.voices = [voice('Samantha', 'en-US'), ava]
    expect(speakSentence('Hello there.', () => undefined)).toBe(true)
    expect(synth.spoken).toEqual([{ text: 'Hello there.', voice: 'Ava (Premium)' }])
  })

  it('waits for the voice list on the first line after a page load, then reads with the best voice', () => {
    expect(speakSentence('First line.', () => undefined)).toBe(true)
    expect(synth.spoken).toEqual([])
    synth.load([voice('Samantha', 'en-US'), ava])
    expect(synth.spoken).toEqual([{ text: 'First line.', voice: 'Ava (Premium)' }])
  })

  it('reads with the default voice when the voice list never comes', () => {
    speakSentence('No voices here.', () => undefined)
    vi.advanceTimersByTime(1000)
    expect(synth.spoken).toEqual([{ text: 'No voices here.', voice: null }])
  })

  it('reads only the newest line when another is asked for while waiting, ending the first', () => {
    const firstEnded = vi.fn()
    speakSentence('First line.', firstEnded)
    speakSentence('Second line.', () => undefined)
    expect(firstEnded).toHaveBeenCalledTimes(1)
    synth.load([ava])
    vi.advanceTimersByTime(1000)
    expect(synth.spoken).toEqual([{ text: 'Second line.', voice: 'Ava (Premium)' }])
  })

  it('reads nothing when stopped while waiting, and ends the waiting line', () => {
    const ended = vi.fn()
    speakSentence('Never read.', ended)
    stopSpeaking()
    expect(ended).toHaveBeenCalledTimes(1)
    synth.load([ava])
    vi.advanceTimersByTime(1000)
    expect(synth.spoken).toEqual([])
  })
})
