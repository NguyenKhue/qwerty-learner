import { type PlayerState, createIpaPlayer } from './player'
import { describe, expect, it } from 'vitest'

class FakeAudio extends EventTarget {
  src: string
  crossOrigin: string | null = null
  paused = true
  rejectPlay = false
  constructor(src: string) {
    super()
    this.src = src
  }
  play() {
    this.paused = false
    return this.rejectPlay ? Promise.reject(new Error('NotAllowedError')) : Promise.resolve()
  }
  pause() {
    this.paused = true
  }
  fire(type: string) {
    this.dispatchEvent(new Event(type))
  }
}

function setup(options: { reject?: boolean } = {}) {
  const made: FakeAudio[] = []
  let state: PlayerState = { playing: null, failed: new Set() }
  const player = createIpaPlayer(
    (s) => (state = s),
    (src) => {
      const a = new FakeAudio(src)
      a.rejectPlay = Boolean(options.reject)
      made.push(a)
      return a as unknown as HTMLAudioElement
    },
  )
  return { player, made, state: () => state }
}

const flush = () => new Promise((r) => setTimeout(r, 0))

describe('createIpaPlayer', () => {
  it('marks the sound it plays', () => {
    const { player, made, state } = setup()
    player.play('p', 'https://x/p.mp3')
    expect(made[0].src).toBe('https://x/p.mp3')
    expect(made[0].paused).toBe(false)
    expect(state().playing).toBe('p')
  })

  it('stops the current sound when another starts, and ignores the old one afterwards', () => {
    const { player, made, state } = setup()
    player.play('p', 'p.mp3')
    player.play('b', 'b.mp3')
    expect(made[0].paused).toBe(true)
    made[0].fire('ended')
    made[0].fire('error')
    expect(state().playing).toBe('b')
    expect(state().failed.has('p')).toBe(false)
  })

  it('keys state by sound, so two symbols sharing a recording stay apart', () => {
    const { player, state } = setup()
    player.play('ʌ', 'mid.mp3')
    player.play('ə', 'mid.mp3')
    expect(state().playing).toBe('ə')
  })

  it('clears playing when the sound ends', () => {
    const { player, made, state } = setup()
    player.play('p', 'p.mp3')
    made[0].fire('ended')
    expect(state().playing).toBe(null)
  })

  it('remembers a sound that fails to load, and forgets it on retry', () => {
    const { player, made, state } = setup()
    player.play('ʒ', 'zh.mp3')
    made[0].fire('error')
    expect(state().playing).toBe(null)
    expect(state().failed.has('ʒ')).toBe(true)
    player.play('ʒ', 'zh.mp3')
    expect(state().failed.has('ʒ')).toBe(false)
    expect(state().playing).toBe('ʒ')
    made[1].fire('error')
    expect(state().failed.has('ʒ')).toBe(true)
  })

  it('counts a refused play() as a failure', async () => {
    const { player, state } = setup({ reject: true })
    player.play('p', 'p.mp3')
    await flush()
    expect(state().failed.has('p')).toBe(true)
    expect(state().playing).toBe(null)
  })

  it('stops on request', () => {
    const { player, made, state } = setup()
    player.play('p', 'p.mp3')
    player.stop()
    expect(made[0].paused).toBe(true)
    expect(state().playing).toBe(null)
  })

  it('leaves crossOrigin unset, since the CDN sends no CORS headers', () => {
    const { player, made } = setup()
    player.play('p', 'p.mp3')
    expect(made[0].crossOrigin).toBe(null)
  })
})
