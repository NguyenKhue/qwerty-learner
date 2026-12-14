/** Anything that turns a prompt into text: the Claude CLI, another CLI, or (later) an HTTP API. */
export interface AgentProvider {
  readonly id: string
  /**
   * Sends `prompt` and returns the reply. `system`, when given, is the system prompt: the fixed role and rules, kept apart
   * from the data the prompt carries.
   */
  complete(prompt: string, opts: { timeoutMs: number; system?: string }): Promise<string>
}

/** What a recording says, with how sure the engine was of each word. */
export type Transcript = {
  text: string
  words: { text: string; probability: number }[]
  /** How the recording was paced, when the transcriber measured it: total length, speech, and pauses of 1 s or more. */
  timing?: { totalMs: number; speechMs: number; pausesMs: number[] }
  /**
   * The transcript as timed stretches, each with its words (punctuation kept) and when each word starts, in milliseconds from
   * the start of the audio. Only whisper.cpp gives it; dictation turns a video's audio into subtitles with it.
   */
  segments?: TimedSegment[]
}

export type TimedSegment = { startMs: number; endMs: number; words: { text: string; startMs: number }[] }

/** Anything that turns a recording into text: whisper.cpp, another CLI, or (later) an HTTP API. */
export interface Transcriber {
  readonly id: string
  transcribe(audioFile: string, opts: { language: 'en'; timeoutMs: number }): Promise<Transcript>
}

export type ProviderErrorKind = 'missing' | 'timeout' | 'failed' | 'bad-reply'

/** A provider that could not do its job, worded for the person who has to fix the setting. */
export class ProviderError extends Error {
  readonly provider: string
  readonly kind: ProviderErrorKind

  constructor(provider: string, kind: ProviderErrorKind, message: string) {
    super(message)
    this.name = 'ProviderError'
    this.provider = provider
    this.kind = kind
  }
}
