import { pickMimeType } from '@/features/lessons/lib/recording'
import { useCallback, useEffect, useRef, useState } from 'react'

export type RecorderState = 'idle' | 'asking' | 'recording' | 'recorded' | 'denied' | 'unsupported'

/**
 * Records the microphone with MediaRecorder: start asks for the microphone, stop keeps the recording as a blob and a
 * playable URL, reset forgets it. Recording stops by itself after `maxMs`. The microphone is released on stop and unmount.
 */
export function useRecorder(maxMs = 180_000) {
  const supported = typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
  const [state, setState] = useState<RecorderState>(supported ? 'idle' : 'unsupported')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [blob, setBlob] = useState<Blob | null>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [mimeType, setMimeType] = useState('')

  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const startedAt = useRef(0)
  const ticker = useRef<number>()
  const limit = useRef<number>()

  const release = useCallback(() => {
    window.clearInterval(ticker.current)
    window.clearTimeout(limit.current)
    stream.current?.getTracks().forEach((track) => track.stop())
    stream.current = null
  }, [])

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  const start = useCallback(async () => {
    if (!supported) return
    setState('asking')
    let media: MediaStream
    try {
      media = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setState('denied')
      return
    }
    stream.current = media
    const type = pickMimeType((t) => MediaRecorder.isTypeSupported(t))
    const rec = type ? new MediaRecorder(media, { mimeType: type }) : new MediaRecorder(media)
    const chunks: Blob[] = []
    rec.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data)
    }
    rec.onstop = () => {
      const recorded = new Blob(chunks, { type: rec.mimeType || type || 'audio/webm' })
      setElapsedMs(Date.now() - startedAt.current)
      setMimeType(recorded.type)
      setBlob(recorded)
      setUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous)
        return URL.createObjectURL(recorded)
      })
      setState('recorded')
      release()
    }
    recorder.current = rec
    startedAt.current = Date.now()
    setElapsedMs(0)
    rec.start()
    setState('recording')
    ticker.current = window.setInterval(() => setElapsedMs(Date.now() - startedAt.current), 250)
    limit.current = window.setTimeout(() => stop(), maxMs)
  }, [maxMs, release, stop, supported])

  const reset = useCallback(() => {
    stop()
    release()
    setBlob(null)
    setUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous)
      return null
    })
    setElapsedMs(0)
    setState(supported ? 'idle' : 'unsupported')
  }, [release, stop, supported])

  // Leaving the slide stops a recording in progress and frees the microphone and the URL
  useEffect(
    () => () => {
      if (recorder.current?.state === 'recording') {
        recorder.current.onstop = null
        recorder.current.stop()
      }
      release()
    },
    [release],
  )
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url)
    },
    [url],
  )

  return { state, elapsedMs, blob, url, mimeType, start, stop, reset }
}
