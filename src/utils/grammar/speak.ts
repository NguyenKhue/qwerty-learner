// Example sentences are read by the browser's own speech engine: the word-audio service only says single words.

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>

const langOf = (voice: VoiceLike) => voice.lang.replace('_', '-').toLowerCase()

/** An American voice, local first (no network, no delay); else any English voice; else none. */
export function pickVoice<V extends VoiceLike>(voices: V[]): V | undefined {
  const american = voices.filter((voice) => langOf(voice) === 'en-us')
  return american.find((voice) => voice.localService) ?? american[0] ?? voices.find((voice) => langOf(voice).startsWith('en'))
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
