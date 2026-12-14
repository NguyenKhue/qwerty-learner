import { type SequenceState, createSequencePlayer, formsAudio } from './sequencePlayer'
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
  let state: SequenceState = { playing: null, step: 0, failed: new Set() }
  const player = createSequencePlayer(
    (s) => (state = s),
    (src) => {
      const audio = new FakeAudio(src)
      audio.rejectPlay = Boolean(options.reject)
      made.push(audio)
      return audio as unknown as HTMLAudioElement
    },
  )
  return { player, made, state: () => state }
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('createSequencePlayer', () => {
  it('plays the sources one after another and stops after the last', () => {
    const { player, made, state } = setup()
    player.play('go', ['a.mp3', 'b.mp3'])
    expect(made.map((a) => a.src)).toEqual(['a.mp3'])
    expect(state()).toMatchObject({ playing: 'go', step: 0 })
    made[0].fire('ended')
    expect(made.map((a) => a.src)).toEqual(['a.mp3', 'b.mp3'])
    expect(state()).toMatchObject({ playing: 'go', step: 1 })
    made[1].fire('ended')
    expect(state().playing).toBeNull()
    expect(made).toHaveLength(2)
  })

  it('cancels a sequence when another one starts', () => {
    const { player, made, state } = setup()
    player.play('go', ['a.mp3', 'b.mp3'])
    player.play('be', ['c.mp3'])
    expect(made[0].paused).toBe(true)
    made[0].fire('ended')
    expect(made.map((a) => a.src)).toEqual(['a.mp3', 'c.mp3'])
    expect(state()).toMatchObject({ playing: 'be', step: 0 })
  })

  it('stops on request', () => {
    const { player, made, state } = setup()
    player.play('go', ['a.mp3', 'b.mp3'])
    player.stop()
    made[0].fire('ended')
    expect(made).toHaveLength(1)
    expect(state().playing).toBeNull()
  })

  it('marks the sequence failed when a sound cannot load or play', async () => {
    const { player, made, state } = setup()
    player.play('go', ['a.mp3', 'b.mp3'])
    made[0].fire('error')
    expect(state().playing).toBeNull()
    expect(state().failed.has('go')).toBe(true)

    const rejected = setup({ reject: true })
    rejected.player.play('be', ['c.mp3'])
    await flush()
    expect(rejected.state().failed.has('be')).toBe(true)
  })

  it('never asks for CORS', () => {
    const { player, made } = setup()
    player.play('go', ['a.mp3'])
    expect(made[0].crossOrigin).toBeNull()
  })
})

describe('formsAudio', () => {
  it('reads the base form and the first variant of each past form, in American English', () => {
    const srcs = formsAudio({ base: 'be', past: ['was', 'were'], participle: ['been'], meaning: '' })
    expect(srcs).toHaveLength(3)
    expect(srcs[0]).toContain('be')
    expect(srcs[1]).toContain('was')
    expect(srcs[2]).toContain('been')
    expect(srcs.every((src) => src.endsWith('&type=2'))).toBe(true)
  })
})
