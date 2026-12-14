// Small helpers of the speaking recorder; the MediaRecorder itself lives in src/features/lessons/hooks/useRecorder.ts.

/** The recording types to ask for, best first: Chrome and Firefox record WebM/Opus, Safari MP4/AAC. */
const PREFERRED_TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']

/** The first preferred type the browser can record, or '' to let the browser choose. */
export function pickMimeType(isSupported: (type: string) => boolean): string {
  return PREFERRED_TYPES.find((type) => isSupported(type)) ?? ''
}

/** 65 000 ms → '1:05'. */
export function formatDuration(ms: number): string {
  const seconds = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

/** The blob's bytes as base64 (without the `data:` prefix), as `speaking.score` expects them. */
export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const url = String(reader.result)
      resolve(url.slice(url.indexOf(',') + 1))
    }
    reader.onerror = () => reject(reader.error ?? new Error('Could not read the recording'))
    reader.readAsDataURL(blob)
  })
}

/**
 * Where a speaking prompt draws its Record controls: in place of the Try again button of the attempt it was pressed in
 * (its id), so the learner sees the recording start and can read the better answer while speaking, or at the top
 * (`null`). They go back to the top as soon as that feedback is closed, so they never disappear.
 */
export function recordControlsAt({
  retryFrom,
  shown,
  listOpen,
}: {
  /** The attempt whose Try again started the recording, if any. */
  retryFrom: string | null
  /** The attempt whose feedback is open. */
  shown: string | null
  /** Whether the list of past attempts is open. */
  listOpen: boolean
}): string | null {
  return retryFrom !== null && retryFrom === shown && listOpen ? retryFrom : null
}
