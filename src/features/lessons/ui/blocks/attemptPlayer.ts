/** The part of an audio element the player uses, so tests can pass a fake. */
export type PlayerAudio = Pick<HTMLAudioElement, 'play' | 'pause' | 'currentTime' | 'onended' | 'onerror' | 'ontimeupdate'>

export type PlayerState = {
  /** The attempt being loaded or played, or null when nothing plays. */
  id: string | null
  status: 'idle' | 'loading' | 'playing'
  /** How far the playing attempt has got, in milliseconds. */
  positionMs: number
}

export const IDLE: PlayerState = { id: null, status: 'idle', positionMs: 0 }

/**
 * Plays the saved attempts one at a time: starting one stops the one before, pressing the playing one stops it, and a
 * recording that arrives after the learner pressed something else is dropped.
 */
export class AttemptPlayer {
  private audio: PlayerAudio | null = null
  private sources = new Map<string, string>()
  /** Bumped on every toggle and stop, so a late load knows it is stale. */
  private turn = 0
  private state: PlayerState = IDLE

  constructor(
    private readonly load: (id: string) => Promise<string>,
    private readonly makeAudio: (src: string) => PlayerAudio,
    private readonly onChange: (state: PlayerState) => void,
  ) {}

  get current(): PlayerState {
    return this.state
  }

  async toggle(id: string): Promise<void> {
    const pressedCurrent = this.state.id === id && this.state.status !== 'idle'
    this.stop()
    if (pressedCurrent) return
    const turn = this.turn
    this.set({ id, status: 'loading', positionMs: 0 })
    try {
      let src = this.sources.get(id)
      if (src === undefined) {
        src = await this.load(id)
        this.sources.set(id, src)
      }
      if (turn !== this.turn) return
      const audio = this.makeAudio(src)
      this.audio = audio
      audio.onended = () => turn === this.turn && this.stop()
      audio.onerror = () => turn === this.turn && this.stop()
      audio.ontimeupdate = () => {
        if (turn === this.turn) this.set({ id, status: 'playing', positionMs: audio.currentTime * 1000 })
      }
      await audio.play()
      if (turn === this.turn) this.set({ id, status: 'playing', positionMs: audio.currentTime * 1000 })
    } catch {
      // A missing recording, or a browser that refuses to play it, only means there is nothing to hear
      if (turn === this.turn) this.stop()
    }
  }

  stop(): void {
    this.turn += 1
    const audio = this.audio
    this.audio = null
    if (audio) {
      audio.onended = audio.onerror = audio.ontimeupdate = null
      audio.pause()
    }
    if (this.state.status !== 'idle') this.set(IDLE)
  }

  private set(state: PlayerState) {
    this.state = state
    this.onChange(state)
  }
}
