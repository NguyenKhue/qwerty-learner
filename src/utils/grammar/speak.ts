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

/** Reads one sentence aloud, stopping whatever was being read; `onEnd` runs when it ends, fails or is stopped. */
export function speakSentence(text: string, onEnd: () => void): boolean {
  const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  const voice = pickVoice(synth.getVoices())
  if (voice) utterance.voice = voice
  utterance.onend = onEnd
  utterance.onerror = onEnd
  synth.speak(utterance)
  return true
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
}
