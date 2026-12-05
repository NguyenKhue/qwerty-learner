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

/** How long the first line after a page load waits for the browser to load its voices before reading with its default. */
const VOICES_WAIT_MS = 1000

/**
 * Bluetooth speakers and headphones close their audio link after a quiet spell and drop the first part of the next
 * sound while it opens again: the first word of a line came out cut or lost, the next press was clear. So a line read
 * after a quiet spell first plays silence to the speakers for `WAKE_LEAD_MS`, and the silence goes on for
 * `KEEP_AWAKE_MS` after the last line so the next press reads at once.
 */
const WAKE_LEAD_MS = 400
const KEEP_AWAKE_MS = 20_000

type Wake = { context: AudioContext; sleepTimer: number | undefined }
let wake: Wake | null = null

/** Plays silence to the speakers if they are not getting it yet; returns how long a line should wait for them. */
function wakeSpeakers(): number {
  if (wake) {
    window.clearTimeout(wake.sleepTimer)
    wake.sleepTimer = undefined
    return 0
  }
  if (typeof AudioContext === 'undefined') return 0
  try {
    const context = new AudioContext()
    const silence = context.createConstantSource()
    silence.offset.value = 0
    silence.connect(context.destination)
    silence.start()
    void context.resume().catch(() => undefined)
    wake = { context, sleepTimer: undefined }
    return WAKE_LEAD_MS
  } catch {
    return 0
  }
}

function sleepSpeakersNow(): void {
  const current = wake
  if (!current) return
  wake = null
  window.clearTimeout(current.sleepTimer)
  void current.context.close().catch(() => undefined)
}

function sleepSpeakersLater(): void {
  if (!wake) return
  window.clearTimeout(wake.sleepTimer)
  wake.sleepTimer = window.setTimeout(sleepSpeakersNow, KEEP_AWAKE_MS)
}

/** The line waiting for the voice list or the speakers, if any: `cancel` drops it and ends it. */
let waiting: { cancel: () => void } | null = null

/** Counts the lines asked for, so a line stopped by a newer one does not put the speakers to sleep under it. */
let lineCount = 0

function cancelWaiting(): void {
  const line = waiting
  waiting = null
  line?.cancel()
}

/**
 * Reads one sentence aloud, stopping whatever was being read; `onEnd` runs when it ends, fails or is stopped. Chromium
 * loads its voice list only after the first ask, so the first line after a page load waits for it (up to a second)
 * rather than read in the browser's default voice; a line after a quiet spell also waits for the speakers to wake.
 */
export function speakSentence(text: string, onEnd: () => void): boolean {
  const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false
  cancelWaiting()
  synth.cancel()
  const line = ++lineCount
  const end = () => {
    if (line === lineCount) sleepSpeakersLater()
    onEnd()
  }
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    const voice = pickVoice(synth.getVoices())
    if (voice) utterance.voice = voice
    utterance.onend = end
    utterance.onerror = end
    synth.speak(utterance)
  }
  const lead = wakeSpeakers()
  let voicesReady = synth.getVoices().length > 0
  let speakersReady = lead === 0
  if (voicesReady && speakersReady) {
    speak()
    return true
  }
  const settle = (read: boolean) => {
    window.clearTimeout(voicesTimer)
    window.clearTimeout(speakersTimer)
    synth.removeEventListener('voiceschanged', loaded)
    waiting = null
    if (read) speak()
    else end()
  }
  const readWhenReady = () => {
    if (voicesReady && speakersReady) settle(true)
  }
  const loaded = () => {
    voicesReady = synth.getVoices().length > 0
    readWhenReady()
  }
  const voicesTimer = voicesReady
    ? undefined
    : window.setTimeout(() => {
        voicesReady = true
        readWhenReady()
      }, VOICES_WAIT_MS)
  const speakersTimer = speakersReady
    ? undefined
    : window.setTimeout(() => {
        speakersReady = true
        readWhenReady()
      }, lead)
  if (!voicesReady) synth.addEventListener('voiceschanged', loaded)
  waiting = { cancel: () => settle(false) }
  return true
}

/** Stops whatever is being read and the line waiting to be read, and lets the speakers sleep. */
export function stopSpeaking(): void {
  cancelWaiting()
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
  sleepSpeakersNow()
}
