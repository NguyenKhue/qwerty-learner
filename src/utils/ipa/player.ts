export type PlayerState = { playing: string | null; failed: ReadonlySet<string> }

/**
 * Plays one sound at a time and remembers which ones failed to load. State is keyed by the caller's key,
 * not the URL, because two symbols (ʌ and ə) share one recording.
 *
 * The element never gets `crossOrigin`: the IPA recordings come from a CDN that sends no CORS headers,
 * and a CORS-mode request to it would fail.
 */
export function createIpaPlayer(
  onChange: (state: PlayerState) => void,
  makeAudio: (src: string) => HTMLAudioElement = (src) => new Audio(src),
) {
  let current: HTMLAudioElement | null = null
  let playing: string | null = null
  let failed = new Set<string>()

  const emit = () => onChange({ playing, failed })

  function fail(key: string) {
    failed = new Set(failed).add(key)
    if (playing === key) playing = null
    emit()
  }

  function stop() {
    current?.pause()
    current = null
    playing = null
    emit()
  }

  function play(key: string, src: string) {
    current?.pause()
    const audio = makeAudio(src)
    current = audio
    playing = key
    if (failed.has(key)) {
      failed = new Set(failed)
      failed.delete(key)
    }
    const isCurrent = () => current === audio
    audio.addEventListener('ended', () => {
      if (!isCurrent()) return
      current = null
      playing = null
      emit()
    })
    audio.addEventListener('error', () => {
      if (isCurrent()) fail(key)
    })
    emit()
    audio.play().catch(() => {
      if (isCurrent()) fail(key)
    })
  }

  return { play, stop }
}
