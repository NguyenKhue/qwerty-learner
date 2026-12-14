import { AttemptPlayer, type PlayerAudio, type PlayerState } from './attemptPlayer'
import { describe, expect, it, vi } from 'vitest'

class FakeAudio implements PlayerAudio {
  currentTime = 0
  paused = true
  onended: PlayerAudio['onended'] = null
  onerror: PlayerAudio['onerror'] = null
  ontimeupdate: PlayerAudio['ontimeupdate'] = null
  /** Fires one of the handlers the way the browser would. */
  fire(name: 'onended' | 'ontimeupdate') {
    this[name]?.call(this as unknown as HTMLAudioElement, new Event(name.slice(2)))
  }
  constructor(public src: string) {}
  play() {
    this.paused = false
    return Promise.resolve()
  }
  pause() {
    this.paused = true
  }
}

function setup(load = (id: string) => Promise.resolve(`src:${id}`)) {
  const audios: FakeAudio[] = []
  const states: PlayerState[] = []
  const loader = vi.fn(load)
  const player = new AttemptPlayer(
    loader,
    (src) => {
      const audio = new FakeAudio(src)
      audios.push(audio)
      return audio
    },
    (state) => states.push(state),
  )
  return { player, audios, states, loader }
}

describe('AttemptPlayer', () => {
  it('shows loading then playing, and goes idle when the recording ends', async () => {
    const { player, audios, states } = setup()
    await player.toggle('a')
    expect(states.map((s) => s.status)).toEqual(['loading', 'playing'])
    audios[0].currentTime = 1.5
    audios[0].fire('ontimeupdate')
    expect(player.current).toEqual({ id: 'a', status: 'playing', positionMs: 1500 })
    audios[0].fire('onended')
    expect(player.current.status).toBe('idle')
  })

  it('stops the playing attempt when it is pressed again', async () => {
    const { player, audios } = setup()
    await player.toggle('a')
    await player.toggle('a')
    expect(audios).toHaveLength(1)
    expect(audios[0].paused).toBe(true)
    expect(player.current.status).toBe('idle')
  })

  it('stops the first attempt before playing another, so they never overlap', async () => {
    const { player, audios } = setup()
    await player.toggle('a')
    await player.toggle('b')
    expect(audios.map((a) => a.paused)).toEqual([true, false])
    expect(player.current.id).toBe('b')
  })

  it('drops a recording that arrives after the learner pressed something else', async () => {
    let release: (src: string) => void = () => undefined
    const { player, audios } = setup((id) => (id === 'a' ? new Promise((resolve) => (release = resolve)) : Promise.resolve('src:b')))
    const first = player.toggle('a')
    await player.toggle('b')
    release('src:a')
    await first
    expect(audios.map((a) => a.src)).toEqual(['src:b'])
    expect(player.current.id).toBe('b')
  })

  it('fetches a recording once and replays it from memory', async () => {
    const { player, loader } = setup()
    await player.toggle('a')
    await player.toggle('a')
    await player.toggle('a')
    expect(loader).toHaveBeenCalledTimes(1)
  })

  it('goes back to idle when the recording cannot be loaded', async () => {
    const { player } = setup(() => Promise.reject(new Error('missing')))
    await player.toggle('a')
    expect(player.current.status).toBe('idle')
  })
})
