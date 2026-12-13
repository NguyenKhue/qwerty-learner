// Example sentences are read by the browser's own speech engine: the word-audio service only says single words.

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>

const langOf = (voice: VoiceLike) => voice.lang.replace('_', '-').toLowerCase()

/** macOS's joke voices and its Eloquence voices (Eddy, Flo…): robotic, never a first choice for learning. */
const NOVELTY = new Set([
  'Albert',
  'Bad News',
  'Bahh',
  'Bells',
  'Boing',
  'Bubbles',
  'Cellos',
  'Good News',
  'Jester',
  'Organ',
  'Superstar',
  'Trinoids',
  'Whisper',
  'Wobble',
  'Zarvox',
])
const ELOQUENCE = /\(English \(/

/** How good a voice sounds: a Premium (neural) voice, then an Enhanced one, then a normal one, then the robotic ones. */
function quality(voice: VoiceLike): number {
  if (/\(Premium\)/.test(voice.name)) return 3
  if (/\(Enhanced\)/.test(voice.name)) return 2
  if (NOVELTY.has(voice.name) || ELOQUENCE.test(voice.name)) return 0
  return 1
}

/**
 * The best American voice: Premium, then Enhanced, then a normal one, local before network at each level; else any
 * English voice; else none. A learner gets Premium voices from System Settings → Accessibility → Read & Speak.
 */
export function pickVoice<V extends VoiceLike>(voices: V[]): V | undefined {
  const american = voices.filter((voice) => langOf(voice) === 'en-us')
  const rank = (voice: V) => quality(voice) * 2 + (voice.localService ? 1 : 0)
  const best = american.reduce<V | undefined>((top, voice) => (top === undefined || rank(voice) > rank(top) ? voice : top), undefined)
  return best ?? voices.find((voice) => langOf(voice).startsWith('en'))
}

/**
 * How fast lines can be read, as a share of the voice's normal speed. Ava (Premium) read a 59-word passage at 183
 * words a minute at normal speed, too fast to follow while learning, and at 155 at 0.8 (pauses do not slow with the
 * rate), so 0.8 is the default.
 */
export const SENTENCE_RATES = [0.6, 0.7, 0.8, 0.9, 1] as const
export type SentenceRate = (typeof SENTENCE_RATES)[number]
export const DEFAULT_SENTENCE_RATE: SentenceRate = 0.8

/** Where Settings → AI & speech keeps the chosen speed, as JSON (the way `atomWithStorage` writes it). */
export const SENTENCE_RATE_KEY = 'sentenceRate'

/** The speed chosen in the settings, or the default when none (or something unknown) is stored. */
export function sentenceRate(): SentenceRate {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SENTENCE_RATE_KEY) ?? 'null')
    return SENTENCE_RATES.find((rate) => rate === stored) ?? DEFAULT_SENTENCE_RATE
  } catch {
    return DEFAULT_SENTENCE_RATE
  }
}

/** How long the first line after a page load waits for the browser to load its voices before reading with its default. */
const VOICES_WAIT_MS = 1000

/**
 * The macOS speech engine goes quiet about 2 s after a line ends, and the next line read from quiet loses its first
 * word while the engine starts again (measured: the first word came 100–350 ms late and was cut, a press right after
 * was clear and on time). So a line read after a quiet spell is queued behind a silent one-letter line in the same
 * voice, which takes the start-up; its silence also wakes Bluetooth speakers.
 */
const ENGINE_QUIET_AFTER_MS = 2000
const WARM_UP_TEXT = 'a'

/** When the last line read ended, as `Date.now()`. */
let lastLineEnded = Number.NEGATIVE_INFINITY

/** The line waiting for the voice list, if any: `cancel` drops it and ends it. */
let waiting: { cancel: () => void } | null = null

/** Counts the lines asked for, so only the newest line's end counts as the engine going quiet. */
let lineCount = 0

function cancelWaiting(): void {
  const line = waiting
  waiting = null
  line?.cancel()
}

/**
 * Reads one sentence aloud, stopping whatever was being read; `onEnd` runs when it ends, fails or is stopped. Chromium
 * loads its voice list only after the first ask, so the first line after a page load waits for it (up to a second)
 * rather than read in the browser's default voice. A line after a quiet spell gets a silent warm-up line before it.
 */
export function speakSentence(text: string, onEnd: () => void): boolean {
  const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false
  const engineBusy = synth.speaking
  cancelWaiting()
  synth.cancel()
  const line = ++lineCount
  let read = false
  const end = () => {
    // A line stopped by a newer one ends late, while the engine is busy with the newer one; a line stopped before it
    // was read left the engine as it was
    if (read && line === lineCount) lastLineEnded = Date.now()
    onEnd()
  }
  const speak = () => {
    read = true
    const voice = pickVoice(synth.getVoices())
    if (!engineBusy && Date.now() - lastLineEnded > ENGINE_QUIET_AFTER_MS) {
      const warmUp = new SpeechSynthesisUtterance(WARM_UP_TEXT)
      warmUp.lang = 'en-US'
      warmUp.volume = 0
      if (voice) warmUp.voice = voice
      synth.speak(warmUp)
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = sentenceRate()
    if (voice) utterance.voice = voice
    utterance.onend = end
    utterance.onerror = end
    synth.speak(utterance)
  }
  if (synth.getVoices().length > 0) {
    speak()
    return true
  }
  const settle = (readNow: boolean) => {
    window.clearTimeout(timer)
    synth.removeEventListener('voiceschanged', loaded)
    waiting = null
    if (readNow) speak()
    else end()
  }
  const loaded = () => {
    if (synth.getVoices().length > 0) settle(true)
  }
  const timer = window.setTimeout(() => settle(true), VOICES_WAIT_MS)
  synth.addEventListener('voiceschanged', loaded)
  waiting = { cancel: () => settle(false) }
  return true
}

/** Stops whatever is being read, and the line waiting for the voice list. */
export function stopSpeaking(): void {
  cancelWaiting()
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
}
