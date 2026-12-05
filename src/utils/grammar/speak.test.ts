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
  utterances: FakeUtterance[] = []
  getVoices = () => this.voices
  cancel = vi.fn()
  speak = (utterance: FakeUtterance) => {
    this.utterances.push(utterance)
    this.spoken.push({ text: utterance.text, voice: utterance.voice?.name ?? null })
  }
  /** The browser finishing the line it read last. */
  finish() {
    this.utterances[this.utterances.length - 1]?.onend?.()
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

/** A stand-in for Web Audio: counts the silent streams started and closed. */
class FakeAudioContext {
  static made: FakeAudioContext[] = []
  state = 'running'
  started = false
  closed = false
  destination = {}
  constructor() {
    FakeAudioContext.made.push(this)
  }
  createConstantSource() {
    return { offset: { value: 1 }, connect: vi.fn(), start: () => (this.started = true) }
  }
  resume = () => Promise.resolve()
  close = () => {
    this.closed = true
    this.state = 'closed'
    return Promise.resolve()
  }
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

  describe('waking Bluetooth speakers', () => {
    beforeEach(() => {
      FakeAudioContext.made = []
      vi.stubGlobal('AudioContext', FakeAudioContext)
      synth.voices = [ava]
    })

    it('plays silence to the speakers and reads 400 ms later after a quiet spell', () => {
      speakSentence('Wake up.', () => undefined)
      expect(FakeAudioContext.made).toHaveLength(1)
      expect(FakeAudioContext.made[0].started).toBe(true)
      expect(synth.spoken).toEqual([])
      vi.advanceTimersByTime(399)
      expect(synth.spoken).toEqual([])
      vi.advanceTimersByTime(1)
      expect(synth.spoken).toEqual([{ text: 'Wake up.', voice: 'Ava (Premium)' }])
    })

    it('reads at once while the speakers are still awake, and lets them sleep 20 s after the last line', () => {
      speakSentence('First.', () => undefined)
      vi.advanceTimersByTime(400)
      synth.finish()
      vi.advanceTimersByTime(19_000)
      speakSentence('Second.', () => undefined)
      expect(synth.spoken.map((line) => line.text)).toEqual(['First.', 'Second.'])
      expect(FakeAudioContext.made).toHaveLength(1)
      synth.finish()
      vi.advanceTimersByTime(19_999)
      expect(FakeAudioContext.made[0].closed).toBe(false)
      vi.advanceTimersByTime(1)
      expect(FakeAudioContext.made[0].closed).toBe(true)
      speakSentence('Third.', () => undefined)
      expect(FakeAudioContext.made).toHaveLength(2)
      expect(synth.spoken).toHaveLength(2)
    })

    it('keeps the speakers awake while a newer line is read, though the older one ends later', () => {
      speakSentence('Old line.', () => undefined)
      vi.advanceTimersByTime(400)
      const old = synth.utterances[0]
      speakSentence('New line.', () => undefined)
      old.onend?.()
      vi.advanceTimersByTime(60_000)
      expect(FakeAudioContext.made[0].closed).toBe(false)
    })

    it('waits for both the voice list and the speakers on the first line after a page load', () => {
      synth.voices = []
      speakSentence('First line.', () => undefined)
      synth.load([ava])
      expect(synth.spoken).toEqual([])
      vi.advanceTimersByTime(400)
      expect(synth.spoken).toEqual([{ text: 'First line.', voice: 'Ava (Premium)' }])
    })

    it('ends a line stopped while the speakers wake, reads nothing and lets them sleep at once', () => {
      const ended = vi.fn()
      speakSentence('Never read.', ended)
      stopSpeaking()
      expect(ended).toHaveBeenCalledTimes(1)
      vi.advanceTimersByTime(400)
      expect(synth.spoken).toEqual([])
      expect(FakeAudioContext.made[0].closed).toBe(true)
    })

    it('reads at once when the browser has no Web Audio', () => {
      vi.stubGlobal('AudioContext', undefined)
      speakSentence('Plain.', () => undefined)
      expect(synth.spoken).toEqual([{ text: 'Plain.', voice: 'Ava (Premium)' }])
    })
  })
})
