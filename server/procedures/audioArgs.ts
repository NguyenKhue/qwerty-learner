import { AUDIO_EXTENSIONS, MAX_AUDIO_BYTES } from '../speaking/service'
import { ProcedureError } from './support'

/** The argument checks shared by the procedures that take a recording: speaking attempts and role-plays. */

/** Lesson, prompt, role-play and session ids: what a lesson page uses, nothing that could reach a file or a shell. */
const ID = /^[a-z0-9-]+$/
const MAX_ID_LENGTH = 100

export function bad(message: string): never {
  throw new ProcedureError('BAD_REQUEST', message)
}

export function idOf(value: unknown, name: string): string {
  if (typeof value !== 'string' || value.length === 0 || value.length > MAX_ID_LENGTH || !ID.test(value)) {
    bad(`${name} must be up to ${MAX_ID_LENGTH} lowercase letters, digits and dashes`)
  }
  return value
}

/** Standard base64, as `FileReader` and `btoa` produce it; the server must not decode spaces or other characters silently. */
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/

export function audioOf(value: unknown): string {
  if (typeof value !== 'string' || !BASE64.test(value)) bad('audioBase64 must be the recording as base64')
  const bytes = Buffer.from(value, 'base64')
  if (bytes.length === 0) bad('audioBase64 must be the recording as base64')
  if (bytes.length > MAX_AUDIO_BYTES) bad(`The recording must be at most ${MAX_AUDIO_BYTES / (1024 * 1024)} MB`)
  return value
}

export function mimeTypeOf(value: unknown): string {
  // MediaRecorder reports the codec too ("audio/webm;codecs=opus"); the type before the ';' must be one we can save
  const baseType = typeof value === 'string' ? value.split(';')[0].trim().toLowerCase() : ''
  if (typeof value !== 'string' || !Object.hasOwn(AUDIO_EXTENSIONS, baseType)) {
    bad(`mimeType must be one of ${Object.keys(AUDIO_EXTENSIONS).join(', ')}`)
  }
  return value
}

export function durationOf(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) bad('durationMs must be a whole number of milliseconds')
  return value
}
