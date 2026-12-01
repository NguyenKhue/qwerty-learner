// Small helpers of the speaking recorder; the MediaRecorder itself lives in src/hooks/useRecorder.ts.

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
