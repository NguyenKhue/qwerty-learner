import { SENTENCE_RATE_KEY, pickVoice, sentenceRate, speakSentence, stopSpeaking } from './speak'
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
  /** The lines read out loud. */
  spoken: { text: string; voice: string | null }[] = []
  /** Everything handed to the engine in order, the silent warm-up lines marked. */
  queue: string[] = []
  utterances: FakeUtterance[] = []
  finished = 0
  /** True while something handed to the engine is not finished yet. */
  get speaking() {
    return this.finished < this.utterances.length
  }
  getVoices = () => this.voices
  cancel = vi.fn()
  speak = (utterance: FakeUtterance) => {
    this.utterances.push(utterance)
    const silent = utterance.volume === 0
    this.queue.push(silent ? `(silent ${utterance.voice?.name ?? 'default'})` : utterance.text)
    if (!silent) this.spoken.push({ text: utterance.text, voice: utterance.voice?.name ?? null })
  }
  /** The browser finishing everything it was given, the line it read last ending. */
  finish() {
    this.finished = this.utterances.length
    this.utterances[this.utterances.length - 1]?.onend?.()
  }
  load(voices: ReturnType<typeof voice>[]) {
    this.voices = voices
    this.dispatchEvent(new Event('voiceschanged'))
  }
}

class FakeUtterance {
  lang = ''
  volume = 1
  rate = 1
  voice: { name: string } | null = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(public text: string) {}
}

describe('speakSentence', () => {
  const ava = voice('Ava (Premium)', 'en-US')
  let synth: FakeSynth
  // Every test starts an hour after the last, so the engine has gone quiet in between
  let clock = Date.now()

  beforeEach(() => {
    vi.useFakeTimers()
    clock += 3_600_000
    vi.setSystemTime(clock)
    synth = new FakeSynth()
    vi.stubGlobal('speechSynthesis', synth)
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
  })
  afterEach(() => {
    localStorage.removeItem(SENTENCE_RATE_KEY)
    stopSpeaking()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('reads at once with the best voice when the voices are loaded', () => {
    synth.voices = [voice('Samantha', 'en-US'), ava]
    expect(speakSentence('Hello there.', () => undefined)).toBe(true)
    expect(synth.spoken).toEqual([{ text: 'Hello there.', voice: 'Ava (Premium)' }])
  })

  it("reads at 0.8 of the voice's normal speed until another speed is chosen", () => {
    synth.voices = [ava]
    speakSentence('Hello there.', () => undefined)
    const line = synth.utterances.find((utterance) => utterance.text === 'Hello there.')
    expect(line?.rate).toBe(0.8)
  })

  it('reads at the speed chosen in the settings', () => {
    localStorage.setItem(SENTENCE_RATE_KEY, '0.6')
    synth.voices = [ava]
    speakSentence('Hello there.', () => undefined)
    const line = synth.utterances.find((utterance) => utterance.text === 'Hello there.')
    expect(line?.rate).toBe(0.6)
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

  describe('warming up a quiet engine', () => {
    beforeEach(() => {
      synth.voices = [ava]
    })

    it('queues a silent line in the same voice before a line read after a quiet spell', () => {
      speakSentence('Senior reporter.', () => undefined)
      expect(synth.queue).toEqual(['(silent Ava (Premium))', 'Senior reporter.'])
    })

    it('reads at once, without a warm-up, within 2 s of the last line ending', () => {
      speakSentence('First.', () => undefined)
      synth.finish()
      vi.advanceTimersByTime(1_900)
      speakSentence('Again.', () => undefined)
      expect(synth.queue).toEqual(['(silent Ava (Premium))', 'First.', 'Again.'])
    })

    it('warms up again once the engine has been quiet for more than 2 s', () => {
      speakSentence('First.', () => undefined)
      synth.finish()
      vi.advanceTimersByTime(2_100)
      speakSentence('Later.', () => undefined)
      expect(synth.queue).toEqual(['(silent Ava (Premium))', 'First.', '(silent Ava (Premium))', 'Later.'])
    })

    it('needs no warm-up when a line is asked for while another is still being read', () => {
      speakSentence('Long line.', () => undefined)
      vi.advanceTimersByTime(1_500)
      speakSentence('Interrupting line.', () => undefined)
      expect(synth.queue).toEqual(['(silent Ava (Premium))', 'Long line.', 'Interrupting line.'])
    })

    it('still warms up after a line that was stopped before the voice list let it be read', () => {
      synth.voices = []
      speakSentence('Never read.', () => undefined)
      stopSpeaking()
      synth.load([ava])
      speakSentence('Read now.', () => undefined)
      expect(synth.queue).toEqual(['(silent Ava (Premium))', 'Read now.'])
    })

    it('ends the line only when the line itself ends, not the warm-up before it', () => {
      const ended = vi.fn()
      speakSentence('Watched.', ended)
      synth.utterances[0].onend?.()
      expect(ended).not.toHaveBeenCalled()
      synth.finish()
      expect(ended).toHaveBeenCalledTimes(1)
    })
  })
})

describe('sentenceRate', () => {
  afterEach(() => localStorage.removeItem(SENTENCE_RATE_KEY))

  it('is 0.8 when no speed was chosen', () => {
    expect(sentenceRate()).toBe(0.8)
  })

  it('is the chosen speed, stored as the settings store it (JSON)', () => {
    localStorage.setItem(SENTENCE_RATE_KEY, JSON.stringify(1))
    expect(sentenceRate()).toBe(1)
  })

  it('falls back to 0.8 for a stored value that is not one of the speeds', () => {
    for (const stored of ['3', '"fast"', '{', '0']) {
      localStorage.setItem(SENTENCE_RATE_KEY, stored)
      expect(sentenceRate()).toBe(0.8)
    }
  })
})
