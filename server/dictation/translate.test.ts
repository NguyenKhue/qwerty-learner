// @vitest-environment node
import { ProviderError } from '../providers/types'
import { fakeAgent } from './fakes'
import { translateBatches } from './translate'
import { describe, expect, it } from 'vitest'

const sentences = (n: number) => Array.from({ length: n }, (_, i) => `Sentence number ${i}.`)

describe('translateBatches', () => {
  it('translates in batches of 40 with the sentences sent as a JSON array, one answer per sentence', async () => {
    const { agent, calls } = fakeAgent()
    const result = await translateBatches(sentences(85), { agent })
    expect(calls).toHaveLength(3)
    expect(calls[0].prompt).toContain(JSON.stringify(sentences(85).slice(0, 40)))
    expect(calls[0].timeoutMs).toBe(120_000)
    expect(result).toHaveLength(85)
    expect(result[84]).toBe('VI: Sentence number 84.')
  })

  it('leaves a batch untranslated when its reply has the wrong length or is not JSON, and keeps the others', async () => {
    let call = 0
    const { agent } = fakeAgent((batch) => {
      call++
      if (call === 1) return JSON.stringify(batch.slice(1).map((s) => `VI: ${s}`))
      if (call === 2) return 'Sorry, I cannot help.'
      return '```json\n' + JSON.stringify(batch.map((s) => `VI: ${s}`)) + '\n```'
    })
    const result = await translateBatches(sentences(90), { agent })
    expect(result.slice(0, 80).every((v) => v === undefined)).toBe(true)
    expect(result.slice(80)).toEqual(
      sentences(90)
        .slice(80)
        .map((s) => `VI: ${s}`),
    )
  })

  it('never rejects when the agent is missing or fails', async () => {
    const { agent } = fakeAgent(() => new ProviderError('claude-cli', 'missing', 'no claude'))
    expect(await translateBatches(sentences(3), { agent })).toEqual([undefined, undefined, undefined])
  })

  it('does not call the agent for an empty list', async () => {
    const { agent, calls } = fakeAgent()
    expect(await translateBatches([], { agent })).toEqual([])
    expect(calls).toEqual([])
  })
})
