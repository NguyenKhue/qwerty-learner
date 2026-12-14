import type { IrregularVerb } from '@/resources/irregularVerbs'
import { generateWordSoundSrc } from '@/utils/sounds/pronunciation'

export type SequenceState = { playing: string | null; step: number; failed: ReadonlySet<string> }

/**
 * Plays a list of sounds one after another, one list at a time, and remembers which lists failed. A new `play` or
 * `stop` cancels the list that is playing. Like `createIpaPlayer`, the element never gets `crossOrigin`.
 */
export function createSequencePlayer(
  onChange: (state: SequenceState) => void,
  makeAudio: (src: string) => HTMLAudioElement = (src) => new Audio(src),
) {
  let current: HTMLAudioElement | null = null
  let playing: string | null = null
  let step = 0
  let failed = new Set<string>()

  const emit = () => onChange({ playing, step, failed })

  function stop() {
    current?.pause()
    current = null
    playing = null
    step = 0
    emit()
  }

  function playStep(key: string, srcs: string[], index: number) {
    const audio = makeAudio(srcs[index])
    current = audio
    step = index
    const isCurrent = () => current === audio
    const fail = () => {
      if (!isCurrent()) return
      failed = new Set(failed).add(key)
      current = null
      playing = null
      step = 0
      emit()
    }
    audio.addEventListener('ended', () => {
      if (!isCurrent()) return
      if (index + 1 < srcs.length) {
        playStep(key, srcs, index + 1)
        return
      }
      current = null
      playing = null
      step = 0
      emit()
    })
    audio.addEventListener('error', fail)
    emit()
    audio.play().catch(fail)
  }

  function play(key: string, srcs: string[]) {
    current?.pause()
    current = null
    if (srcs.length === 0) {
      playing = null
      emit()
      return
    }
    playing = key
    if (failed.has(key)) {
      failed = new Set(failed)
      failed.delete(key)
    }
    playStep(key, srcs, 0)
  }

  return { play, stop }
}

/** American audio of the base form and the first variant of the past simple and the past participle. */
export function formsAudio(verb: IrregularVerb): string[] {
  return [verb.base, verb.past[0], verb.participle[0]].map((word) => generateWordSoundSrc(word, 'us'))
}
